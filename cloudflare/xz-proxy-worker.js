/**
 * soyorin · xz-proxy（Cloudflare Worker，单文件，无依赖）
 * ------------------------------------------------------------
 * 只做一件事：把 B 站视频元数据（标题 / 封面 / 时长 / UP 主）包一层，
 * 顺带在 Cloudflare 边缘缓存 7 天，替掉前端 6 层公共代理回退。
 *
 * 唯一接口：
 *   GET /bili/view?bv=BV1xxxxxxxxx&p=1
 *   成功 200：{ ok:true, src:"api"|"og", meta:{ bvid, page, title, cover, dur, author } }
 *   失败 502：{ ok:false, error:"..." }
 *
 * 其他路径一律 404（不是开放代理）。
 * 只允许自家站点 + 本地调试 Origin 跨域访问（见 ALLOWED_ORIGIN_RE）。
 *
 * 部署：Cloudflare 控制台 → Workers & Pages → 创建 Worker → 粘贴本文件 → 部署。
 * 免费版每天 10 万次请求，10 人小站远远用不完。
 */

const ALLOWED_ORIGIN_RE = /^https:\/\/([a-z0-9-]+\.)*github\.io$|^https:\/\/([a-z0-9-]+\.)*netlify\.app$|^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const BV_RE = /^BV[0-9A-Za-z]{10}$/;
const UA_PC = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";
const UA_MOBILE = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
const TTL_API = 7 * 24 * 3600;   // B 站 view 元数据：7 天
const TTL_OG = 3 * 24 * 3600;    // OG 页兜底：3 天
const TTL_FAIL = 10 * 60;        // 抓取失败：10 分钟内不反复打上游

function corsHeaders(origin) {
  const h = {
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
    "Cache-Control": "no-store"
  };
  if (origin && ALLOWED_ORIGIN_RE.test(origin)) h["Access-Control-Allow-Origin"] = origin;
  return h;
}

function jsonResponse(obj, status, origin, extra) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({
      "content-type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }, corsHeaders(origin), extra || {})
  });
}

function normCover(u) {
  u = String(u || "").trim();
  if (!u) return "";
  if (u.startsWith("//")) u = "https:" + u;
  if (u.startsWith("http://")) u = "https://" + u.slice(7);
  return /^https:\/\//.test(u) ? u : "";
}

function decodeEnt(s) {
  return String(s || "")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#34;/g, '"')
    .replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

/* 方案一：B 站官方 view 接口（带 Referer/UA，服务端请求不受 CORS 限制） */
async function fromApi(bv, page) {
  let r;
  try {
    r = await fetch("https://api.bilibili.com/x/web-interface/view?bvid=" + encodeURIComponent(bv), {
      headers: {
        "User-Agent": UA_PC,
        "Referer": "https://www.bilibili.com/",
        "Accept": "application/json, text/plain, */*"
      },
      cf: { cacheTtl: 1800, cacheEverything: true }
    });
  } catch (e) { return null; }
  if (!r || !r.ok) return null;
  let j;
  try { j = await r.json(); } catch (e) { return null; }
  const d = j && j.code === 0 ? j.data : null;
  if (!d || !d.bvid) return null;
  const pages = Array.isArray(d.pages) ? d.pages : [];
  const pg = pages.find(x => Number(x && x.page) === Number(page)) || pages[0] || null;
  let dur = Number(pg && pg.duration) || 0;
  if (!dur) dur = Number(d.duration) || 0;
  return {
    bvid: d.bvid,
    page: page,
    title: String(d.title || "").trim(),
    cover: normCover(d.pic || ""),
    dur: isFinite(dur) && dur > 0 ? Math.round(dur) : 0,
    author: String((d.owner && d.owner.name) || "")
  };
}

/* 方案二：抓 www.bilibili.com 视频页的 og 标签兜底 */
async function fromOg(bv, page) {
  let r;
  try {
    r = await fetch("https://www.bilibili.com/video/" + encodeURIComponent(bv) + "/", {
      headers: { "User-Agent": UA_MOBILE, "Referer": "https://www.bilibili.com/", "Accept": "text/html,*/*" }
    });
  } catch (e) { return null; }
  if (!r || !r.ok) return null;
  let html = "";
  try { html = await r.text(); } catch (e) { return null; }
  const pick = (prop) => {
    let m = html.match(new RegExp("<meta[^>]+(?:property|name)=[\\"']" + prop + "[\\"'][^>]*content=[\\"']([^\\"']+)", "i"));
    if (!m) m = html.match(new RegExp("<meta[^>]+content=[\\"']([^\\"']+)[\\"'][^>]*(?:property|name)=[\\"']" + prop + "[\\"']", "i"));
    return m ? decodeEnt(m[1]) : "";
  };
  const title = pick("og:title") || "";
  const cover = normCover(pick("og:image"));
  let dur = 0;
  try {
    const dm = html.match(/"duration"\s*:\s*"?(\d+)"?/);
    if (dm) dur = parseInt(dm[1], 10) || 0;
  } catch (e) {}
  if (!title && !cover) return null;
  return { bvid: bv, page: page, title: title.trim(), cover: cover, dur: dur, author: "" };
}

async function handleBiliView(url, ctx, origin) {
  const bv = String(url.searchParams.get("bv") || "").trim();
  const page = Math.max(1, parseInt(url.searchParams.get("p") || "1", 10) || 1);
  if (!BV_RE.test(bv)) return jsonResponse({ ok: false, error: "bad_bv" }, 400, origin);

  const cache = caches.default;
  const cacheKey = new Request("https://xz-proxy.internal/bili/view/" + bv + "/" + page, { method: "GET" });
  let hit = null;
  try { hit = await cache.match(cacheKey); } catch (e) {}
  if (hit) {
    try {
      const cached = await hit.json();
      if (cached && cached.meta) return jsonResponse({ ok: true, src: cached.src || "cache", meta: cached.meta }, 200, origin, { "X-XZ-Cache": "hit" });
      if (cached && cached.fail) return jsonResponse({ ok: false, error: "upstream_failed" }, 502, origin, { "X-XZ-Cache": "hit-fail" });
    } catch (e) {}
  }

  let meta = await fromApi(bv, page);
  let src = "api";
  if (!meta || (!meta.title && !meta.cover)) { meta = await fromOg(bv, page); src = "og"; }

  const put = (body, ttl) => {
    const res = new Response(JSON.stringify(body), {
      headers: { "content-type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=" + ttl }
    });
    try { ctx.waitUntil(cache.put(cacheKey, res)); } catch (e) {}
  };

  if (!meta) {
    put({ fail: true }, TTL_FAIL);
    return jsonResponse({ ok: false, error: "upstream_failed" }, 502, origin);
  }
  put({ src: src, meta: meta }, src === "api" ? TTL_API : TTL_OG);
  return jsonResponse({ ok: true, src: src, meta: meta }, 200, origin, { "X-XZ-Cache": "miss" });
}

export default {
  async fetch(req, ctx) {
    const url = new URL(req.url);
    const origin = req.headers.get("Origin") || "";

    if (req.method === "OPTIONS") {
      if (origin && !ALLOWED_ORIGIN_RE.test(origin)) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (req.method !== "GET") return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, origin);
    if (origin && !ALLOWED_ORIGIN_RE.test(origin)) return new Response(JSON.stringify({ ok: false, error: "origin_not_allowed" }), { status: 403, headers: { "content-type": "application/json; charset=utf-8" } });

    if (url.pathname === "/bili/view") return handleBiliView(url, ctx, origin);
    if (url.pathname === "/" || url.pathname === "/health") return jsonResponse({ ok: true, service: "xz-proxy", routes: ["/bili/view?bv=&p="] }, 200, origin);
    return jsonResponse({ ok: false, error: "not_found" }, 404, origin);
  }
};
