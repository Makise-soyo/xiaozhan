
/* ===== soyorin v57：收口与治理（首页收口 + 快捷入口 + 弹层无障碍 + 过期数据清理 + 巡检上云 + 自检面板） ===== */
(function(){
  const $id = (id) => document.getElementById(id);
  const _esc = (s) => (typeof esc === "function" ? esc(String(s == null ? "" : s)) : String(s == null ? "" : s));
  const LS = { view: "xzHomeView", guide: "xzHomeGuideOff", hk: "xzHkAt", hkStat: "xzHkStat", lhRid: "xzLhRid" };

  /* ---------- A. XZPatch：统一补丁注册表（包裹全局函数 + 自检可查） ---------- */
  const XZPatch = { ver: 57, list: [], wrap(name, factory){
      const orig = window[name];
      if (typeof orig !== "function"){ XZPatch.list.push({ name: name, ok: false, err: "missing" }); return false; }
      try{
        const fn = factory(orig);
        fn.__xzPatch = (orig.__xzPatch || 0) + 1;
        window[name] = fn;
        XZPatch.list.push({ name: name, ok: true });
        return true;
      }catch(e){ XZPatch.list.push({ name: name, ok: false, err: String((e && e.message) || e) }); return false; }
    } };
  window.XZPatch = XZPatch;

  /* ---------- B. 首页收口：快捷入口条 + 精简/完整视图（记忆到 localStorage） ---------- */
  function xzHomeViewGet(){ try{ return localStorage.getItem(LS.view) === "full" ? "full" : "lite"; }catch(e){ return "lite"; } }
  function xzHomeSetView(mode){ try{ localStorage.setItem(LS.view, mode === "full" ? "full" : "lite"); }catch(e){} xzHomeApplyView(); }
  function xzHomeApplyView(){
    const main = $id("main"); if (!main) return;
    const lite = xzHomeViewGet() === "lite";
    main.classList.toggle("xz-home-lite", lite);
    const btn = $id("xzHomeViewBtn");
    if (btn) btn.textContent = lite ? "完整首页 ▾" : "精简首页 ▴";
  }
  function xzHomeEnhance(){
    const main = $id("main"); if (!main) return;
    const isMygo = document.documentElement.getAttribute("data-look") === "mygo";
    xzA11yInit();
    // 1) 快捷入口条：MyGO 放到入口瓦片之后，让首屏 CTA / live 卡先出现
    if (!$id("xzHomeBar") && $id("homeLiveCard")){
      const bar = document.createElement("nav");
      bar.id = "xzHomeBar"; bar.className = "xz-home-bar"; bar.setAttribute("aria-label", "快捷入口");
      const guideOff = (function(){ try{ return localStorage.getItem(LS.guide) === "1"; }catch(e){ return false; } })();
      bar.innerHTML = `<div class="xz-hb-intro"${guideOff ? ' style="display:none"' : ""}><span>第一次来？这儿是 soyorin：追番资料库 + 一起看放映厅 + 一起听 + 同好相册，点下面就能进。</span><button type="button" id="xzHbAck" title="不再显示这句介绍">知道了 ✕</button></div>
        <div class="xz-hb-btns">
          <button type="button" data-xzhb="cinema">放映厅</button>
          <button type="button" data-xzhb="musicroom">一起听</button>
          <button type="button" data-xzhb="anime">动漫库</button>
          <button type="button" data-xzhb="album">相册</button>
          <button type="button" data-xzhb="help" id="xzHbHelp">？三句话看懂</button>
        </div>
        <button type="button" class="xz-hb-view" id="xzHomeViewBtn"></button>`;
      const barAnchor = (isMygo ? (main.querySelector(".home-tiles") || $id("homeAnimeCard") || $id("homeLiveCard")) : $id("homeLiveCard"));
      if (barAnchor) barAnchor.insertAdjacentElement("afterend", bar);
      bar.querySelectorAll("[data-xzhb]").forEach(b => { b.onclick = () => {
        const k = b.dataset.xzhb;
        if (k === "help"){ try{ if (typeof xzGuideOpen === "function") xzGuideOpen(); }catch(e){} return; }
        try{ goTab(k); }catch(e){}
      }; });
      const ack = $id("xzHbAck");
      if (ack) ack.onclick = () => { try{ localStorage.setItem(LS.guide, "1"); }catch(e){} const t = bar.querySelector(".xz-hb-intro"); if (t) t.style.display = "none"; };
      const vb = $id("xzHomeViewBtn");
      if (vb) vb.onclick = () => xzHomeSetView(xzHomeViewGet() === "lite" ? "full" : "lite");
    }
    // 2) MyGO：相册放到运势签 / 签到之后；首屏只留主操作
    if (isMygo){
      const gal = main.querySelector(".mygo-gallery"), cols = main.querySelector(".home-desktop-cols");
      if (gal && cols) cols.insertAdjacentElement("afterend", gal);
    }
    // 3) 精简模式底部“展开完整首页”卡片
    if (!$id("xzHomeMore")){
      const anchor = main.querySelector(".home-desktop-cols") || main.querySelector(".home-foot");
      if (anchor){
        const more = document.createElement("div"); more.id = "xzHomeMore"; more.className = "xz-home-more";
        const moreText = isMygo
          ? "收起的内容：🌸 MyGO 春日相册 · 🍀 运势签 · 🧭 资源导航 · 🏆 殿堂榜单"
          : "收起的内容：🎭 假面人偶剧场 · 🌸 MyGO 春日相册 · 🧭 资源导航 · 🏆 殿堂榜单";
        more.innerHTML = `<span>${moreText}</span><button type="button" id="xzHomeMoreBtn">展开完整首页</button>`;
        anchor.insertAdjacentElement("afterend", more);
        const mb = $id("xzHomeMoreBtn"); if (mb) mb.onclick = () => xzHomeSetView("full");
      }
    }
    xzHomeApplyView();
  }
  XZPatch.wrap("renderHome", (orig) => async function(){
    const r = await orig.apply(this, arguments);
    try{ xzHomeEnhance(); }catch(e){}
    return r;
  });

  /* ---------- C. 弹层键盘无障碍：role=dialog / Esc 关闭 / Tab 圈定 / 关闭后归还焦点 ---------- */
  const overlays = [
    { sel: "#mem", close: () => { const b = $id("memClose"); if (b) b.click(); } },
    { sel: "#adSheet", close: () => { try{ if (typeof closeAnimeSheet === "function") closeAnimeSheet(); }catch(e){} } },
    { sel: "#sheet", close: () => { const b = $id("shCancel"); if (b) b.click(); } },
    { sel: "#themeSheet", close: () => { const b = $id("tskinClose"); if (b) b.click(); } },
    { sel: "#lb", close: () => { const b = $id("lbClose"); if (b) b.click(); } }
  ];
  const xzOpenStack = [];
  function xzFocusables(el){
    return Array.from(el.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(n => {
      const r = n.getBoundingClientRect(), cs = getComputedStyle(n);
      return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none";
    });
  }
  function xzA11yOnOpen(cfg){
    const el = document.querySelector(cfg.sel); if (!el || xzOpenStack.some(x => x.el === el)) return;
    const prev = document.activeElement;
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
    const item = { el: el, cfg: cfg, prev: prev, mo: null };
    xzOpenStack.push(item);
    const focusInto = () => {
      try{
        if (!el.classList.contains("on")) return;
        const top = xzOpenStack[xzOpenStack.length - 1]; if (!top || top.el !== el) return;
        const a = document.activeElement;
        // 焦点已在弹层内不打扰；落在 body（如内容区被异步重绘、原焦点节点被移除）才拉回
        if (a && el.contains(a)) return;
        if (a && a !== document.body && document.contains(a)) return;
        const f = xzFocusables(el);
        const target = f.find(n => /close|关闭|取消/i.test((n.id || "") + " " + (n.className || "") + " " + (n.getAttribute("aria-label") || ""))) || f[0];
        if (target) target.focus({ preventScroll: true });
      }catch(e){}
    };
    setTimeout(focusInto, 80);
    // 弹层内容常为异步拉取后整块重绘（如成员主页先「加载中…」再换正式内容），
    // 内嵌的关闭按钮会被替换掉导致焦点掉回 body → 重绘后再拉回一次。
    try{
      item.mo = new MutationObserver(() => setTimeout(focusInto, 0));
      item.mo.observe(el, { childList: true, subtree: true });
    }catch(e){}
  }
  function xzA11yOnClose(el){
    const i = xzOpenStack.findIndex(x => x.el === el); if (i < 0) return;
    const item = xzOpenStack.splice(i, 1)[0];
    try{ if (item.mo) item.mo.disconnect(); }catch(e){}
    try{ el.removeAttribute("aria-modal"); }catch(e){}
    try{ if (item.prev && document.contains(item.prev) && typeof item.prev.focus === "function") item.prev.focus({ preventScroll: true }); }catch(e){}
  }
  function xzA11yInit(){
    overlays.forEach(cfg => {
      const el = document.querySelector(cfg.sel); if (!el || el.__xzA11y) return; el.__xzA11y = true;
      const check = () => { if (el.classList.contains("on")) xzA11yOnOpen(cfg); else xzA11yOnClose(el); };
      try{ new MutationObserver(check).observe(el, { attributes: true, attributeFilter: ["class"] }); }catch(e){}
      if (el.classList.contains("on")) xzA11yOnOpen(cfg);
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!xzOpenStack.length) return;
    const top = xzOpenStack[xzOpenStack.length - 1];
    if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); try{ top.cfg.close(); }catch(err){} return; }
    if (e.key === "Tab"){
      const f = xzFocusables(top.el); if (!f.length) return;
      const first = f[0], last = f[f.length - 1], a = document.activeElement;
      if (e.shiftKey && (a === first || !top.el.contains(a))){ e.preventDefault(); last.focus({ preventScroll: true }); }
      else if (!e.shiftKey && (a === last || !top.el.contains(a))){ e.preventDefault(); first.focus({ preventScroll: true }); }
    }
  }, true);

  /* ---------- D. 过期临时数据清理（只删自己的旧行：presence 6h / live 2d / chat 7d） ---------- */
  function xzAgoIso(days){ return new Date(Date.now() - days * 86400000).toISOString(); }
  async function xzHousekeep(force){
    if (typeof me === "undefined" || !me || typeof sb === "undefined" || !sb) return null;
    try{
      if (!force){
        const last = Number(localStorage.getItem(LS.hk) || 0);
        if (Date.now() - last < 12 * 3600 * 1000) return JSON.parse(localStorage.getItem(LS.hkStat) || "null");
      }
    }catch(e){}
    // v72：10 人同时用会把「只追加」的 kind 越堆越多，一并清掉自己名下的旧行（只删自己的，RLS 允许）
    const plan = [["xz_cinema_presence", 0.25], ["xz_cinema_live", 2], ["xz_cinema_chat", 7],
                  ["mu_live", 2], ["xz_music_vote", 7], ["xz_feed_react", 60],
                  // v73：B站元数据共享缓存保留 30 天（与读取 TTL 一致）；音乐搜索缓存保留 2 天兜底
                  ["xz_bili_meta", 30], ["xz_mu_search", 2]];
    const stat = {};
    for (const [kind, days] of plan){
      try{
        const r = await sb.from("requests").delete().eq("kind", kind).eq("user_id", me.id).lt("created_at", xzAgoIso(days)).select("id");
        stat[kind] = (r && !r.error && Array.isArray(r.data)) ? r.data.length : 0;
      }catch(e){ stat[kind] = -1; }
    }
    const out = { at: Date.now(), stat: stat };
    try{ localStorage.setItem(LS.hk, String(Date.now())); localStorage.setItem(LS.hkStat, JSON.stringify(out)); }catch(e){}
    return out;
  }

  /* ---------- E. 收藏/片单失效巡检上云（requests kind=xz_link_health，一用户一行，跨设备一致） ---------- */
  const LH_KIND = "xz_link_health";
  let lhRid = 0, lhSyncT = 0, lhBusy = false;
  function xzHealthMap(){ try{ return (window.xzLinkHealth && xzLinkHealth.get()) || {}; }catch(e){ return {}; } }
  async function xzHealthCloudPull(){
    if (typeof me === "undefined" || !me || !window.xzLinkHealth) return { ok: false };
    try{
      const r = await sb.from("requests").select("id,body").eq("kind", LH_KIND).eq("user_id", me.id).order("created_at", { ascending: false }).limit(1);
      if (!r || r.error || !r.data || !r.data.length) return { ok: true, merged: 0 };
      lhRid = r.data[0].id; try{ localStorage.setItem(LS.lhRid, String(lhRid)); }catch(e){}
      let o = null; try{ o = JSON.parse(r.data[0].body || "{}"); }catch(e){}
      const items = (o && o.items && typeof o.items === "object") ? o.items : null;
      if (!items) return { ok: true, merged: 0 };
      const cur = xzHealthMap(); let changed = 0;
      Object.keys(items).forEach(bv => {
        const c = items[bv], m = cur[bv];
        if (!c || typeof c !== "object") return;
        if (!m || (Number(c.at) || 0) > (Number(m.at) || 0)){ cur[bv] = c; changed++; }
      });
      if (changed) xzLinkHealth.setAll(cur);
      try{ xzLinkHealth.repaint(); }catch(e){}
      return { ok: true, merged: changed };
    }catch(e){ return { ok: false, err: String(e) }; }
  }
  function xzHealthCloudPush(){
    clearTimeout(lhSyncT);
    lhSyncT = setTimeout(async () => {
      if (typeof me === "undefined" || !me || lhBusy || !window.xzLinkHealth) return;
      lhBusy = true;
      try{
        const cur = xzHealthMap();
        const keys = Object.keys(cur).sort((a, b) => (Number(cur[b] && cur[b].at) || 0) - (Number(cur[a] && cur[a].at) || 0)).slice(0, 200);
        if (!keys.length) return;
        const items = {}; keys.forEach(k => { items[k] = cur[k]; });
        const bodyS = JSON.stringify({ v: 1, at: Date.now(), items: items });
        let ok = false;
        const rid = lhRid || Number((function(){ try{ return localStorage.getItem(LS.lhRid) || 0; }catch(e){ return 0; } })());
        if (rid){
          const r = await sb.from("requests").update({ body: bodyS }).eq("id", rid).eq("kind", LH_KIND).eq("user_id", me.id);
          if (r && !r.error) ok = true; else lhRid = 0;
        }
        if (!ok){
          const r = await sb.from("requests").insert({ user_id: me.id, kind: LH_KIND, body: bodyS, status: "open" }).select("id");
          if (r && !r.error && r.data && r.data[0]){ lhRid = r.data[0].id; try{ localStorage.setItem(LS.lhRid, String(lhRid)); }catch(e){} ok = true; }
        }
      }catch(e){} finally { lhBusy = false; }
    }, 1800);
  }
  window.xzHealthOnSync = xzHealthCloudPush;

  /* ---------- F. 自检面板（?diag=1 或首页“？三句话看懂”旁边调用 xzDiagOpen()） ---------- */
  async function xzDiagData(){
    const checks = [];
    const chk = (name, ok, info) => checks.push({ name: name, ok: !!ok, info: info === undefined ? "" : String(info) });
    chk("首页容器 #main", !!$id("main"));
    chk("v55 补丁标记", typeof window.__xzV55 !== "undefined");
    chk("v56 补丁标记", !!window.__xzV56);
    chk("renderHome 已包裹", typeof renderHome === "function" && /xzHomeEnhance|_renderHome|_renderHome57/.test(String(renderHome)));
    chk("XZPatch 全部成功", XZPatch.list.every(p => p.ok), XZPatch.list.map(p => p.name + (p.ok ? "✓" : "✗")).join(" "));
    chk("动漫库数据", typeof ANIME !== "undefined" && ANIME.length > 0, (typeof ANIME !== "undefined" ? ANIME.length : 0) + " 部");
    chk("localStorage", (function(){ try{ localStorage.setItem("xzT", "1"); localStorage.removeItem("xzT"); return true; }catch(e){ return false; } })());
    try{ const r = await sb.from("requests").select("id").limit(1); chk("Supabase 读取", !r.error, r.error ? r.error.message : "ok"); }catch(e){ chk("Supabase 读取", false, String(e)); }
    let hk = "本次会话尚未运行";
    try{ hk = localStorage.getItem(LS.hkStat) || hk; }catch(e){}
    chk("临时行清理", true, hk);
    chk("巡检上云", !!window.xzLinkHealth, (lhRid ? "行 #" + lhRid : "尚未建立") + " · 本地 " + Object.keys(xzHealthMap()).length + " 条");
    chk("首页视图", true, xzHomeViewGet());
    chk("弹层无障碍", xzOpenStack.length >= 0 && !!document.querySelector("#mem[role], #adSheet[role], #mem"), "");
    return { scripts: document.querySelectorAll("script").length, patches: XZPatch.list.slice(), checks: checks };
  }
  async function xzDiagOpen(){
    let box = $id("xzDiag"); if (box){ box.remove(); return; }
    box = document.createElement("div"); box.id = "xzDiag"; box.className = "xz-diag"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "自检面板");
    box.innerHTML = `<h4>🔎 soyorin 自检 <button type="button" id="xzDiagClose">关闭</button></h4><div id="xzDiagBody">检查中…</div>`;
    document.body.appendChild(box);
    $id("xzDiagClose").onclick = () => box.remove();
    try{
      const d = await xzDiagData();
      $id("xzDiagBody").innerHTML = d.checks.map(c => `<div class="${c.ok ? "ok" : "no"}">${c.ok ? "✓" : "✗"} ${_esc(c.name)}${c.info ? " — " + _esc(c.info) : ""}</div>`).join("")
        + `<div style="margin-top:6px;opacity:.7">版本 v57 · 脚本数 ${d.scripts} · 首页 ${xzHomeViewGet()}</div>`;
    }catch(e){ $id("xzDiagBody").textContent = "自检失败：" + e; }
  }
  window.xzDiagOpen = xzDiagOpen;

  /* ---------- G. 启动：登录后做一次（每 12 小时最多一次）清理 + 云端巡检合并；?diag=1 弹自检 ---------- */
  let xzBooted = false;
  const xzBootT = setInterval(() => {
    try{
      if (xzBooted){ clearInterval(xzBootT); return; }
      if (typeof me === "undefined" || !me || typeof sb === "undefined" || !sb) return;
      xzBooted = true; clearInterval(xzBootT);
      try{ xzA11yInit(); }catch(e){}
      setTimeout(() => {
        try{ xzHousekeep(false); }catch(e){}
        try{ xzHealthCloudPull(); }catch(e){}
        try{ if (String(location.search || "").indexOf("diag=1") >= 0) xzDiagOpen(); }catch(e){}
      }, 2600);
    }catch(e){}
  }, 1500);
  try{ xzA11yInit(); }catch(e){}

  window.__xzV57 = { home: true, a11y: true, housekeep: true, healthCloud: true, diag: true,
    _t: { homeEnhance: xzHomeEnhance, homeViewGet: xzHomeViewGet, homeSetView: xzHomeSetView, housekeep: xzHousekeep, healthPull: xzHealthCloudPull, healthPush: xzHealthCloudPush, diagData: xzDiagData, diagOpen: xzDiagOpen, a11yInit: xzA11yInit, openStack: () => xzOpenStack.map(x => x.el.id) } };
})();
