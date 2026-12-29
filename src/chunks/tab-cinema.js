/* soyorin v64 · 懒加载块：放映厅（B 站一起看 / 片单 / 收藏）
   —— 由 src/blocks/10.main.js 拆出（原 9986–11968 行），依赖 tab-music.js 里的 B 站播放引擎（bili*），由 XZMod 保证顺序。 */
/* ==================== v46 假面放映厅 · 一起看 B 站（片单 / 收藏 / 协同控制） ==================== */
const CI_CHANNEL = "xz-cinema-live-v1";
const CI_LIVE_KIND = "xz_cinema_live";
const CI_ITEM_KIND = "xz_cinema_item";
const CI_DEL_KIND = "xz_cinema_del";
const CI_FAV_KIND = "xz_cinema_fav";
const CI_FAV_DEL_KIND = "xz_cinema_favdel";
const CI_META_KIND = "xz_bili_meta"; // v73：B 站元数据全站共享缓存（requests 表，status 列存 "m:bv:page"）
const CI_META_TTL = 30 * 24 * 3600 * 1000;
// v74：自建 Cloudflare Worker 元数据代理（见 cloudflare/xz-proxy-worker.js）；部署后把地址填在这里，留空则跳过这层
const CI_BILI_PROXY = "";
const CI_PRESENCE_KIND = "xz_cinema_presence";
const CI_CHAT_KIND = "xz_cinema_chat";
const CI_LIVE_TTL = 180 * 1000;
let ciLive = null, ciRole = "idle", ciSid = "";
let ciWatchLast = 0, ciLibFilterQ = "", ciFavFilterQ = "", ciKeysHooked = false;
function ciAutoNextOn(){ try{ return localStorage.getItem("ciAutoNext") === "1"; }catch(e){ return false; } }
function ciSaveWatch(live, pos){
  if (!live || !live.bv) return;
  try{ localStorage.setItem("ciLastWatch", JSON.stringify({ bv:live.bv, page:live.page || 1, t:live.t || ("B站视频 · " + live.bv), cover:live.cover || "", pos:Math.max(0, Number(pos) || 0), at:Date.now() })); }catch(e){}
}
function ciClearWatch(bv, page){
  try{
    const w = JSON.parse(localStorage.getItem("ciLastWatch") || "null");
    if (w && String(w.bv) === String(bv) && Number(w.page || 1) === Number(page || 1)) localStorage.removeItem("ciLastWatch");
  }catch(e){}
}
function ciGetWatch(){
  try{ const w = JSON.parse(localStorage.getItem("ciLastWatch") || "null"); return (w && w.bv && Number(w.pos) > 3) ? w : null; }catch(e){ return null; }
}
let ciFollow = true;
let ciSeenSid = "", ciFinishingSid = "";
let ciLiveRowId = 0, ciPollT = null, ciPollBusy = false, ciPollCoolUntil = 0, ciPollAt = 0, ciActiveAt = 0;
let ciLiveLastBody = "", ciClosedSid = "", ciNotifiedSid = "", ciBlocked = false, ciBlockedSid = "";
let ciRev = 0, ciAnchor = { sid:"", rev:0, pos:0, t:0 }, ciPubChain = Promise.resolve();
let ciChannel = null, ciChannelReady = false, ciChannelHasCh = false, ciChannelRetryAt = 0;
let ciOnline = { count:0, watching:0, people:[], watchers:[] };
let ciPresenceRows = [], ciPresenceRowId = 0, ciPresenceT = null, ciPresenceBusy = false, ciPresenceFetchBusy = false, ciPresenceLast = 0;
let ciTrackLast = 0, ciVisHooked = false, ciHbAt = 0, ciHbBusy = false;
let ciList = [], ciListReady = false, ciListBroken = false, ciListBusy = false, ciListWant = false, ciListAt = 0, ciListMut = 0;
let ciDelList = [];
let ciFav = [], ciFavDelList = [], ciFavReady = false, ciFavBroken = false;
let ciMetaCache = {};
let ciChat = [], ciChatUnread = 0;
let ciUiSid = "", ciUiBv = "", ciUiPage = 0, ciUiPaused = false, ciUiHost = false, ciUiLoadTimer = null, ciStageTickT = null, ciGlobalT = null, ciLayoutHooked = false, ciBarSig = "";

function ciFmtClock(sec){ sec = Math.max(0, Math.floor(Number(sec) || 0)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return (h ? h + ":" + ("0" + m).slice(-2) : ("0" + m).slice(-2)) + ":" + ("0" + s).slice(-2); }
function ciDate(v){ if (!v) return ""; const d = new Date(typeof v === "number" ? v : v); if (isNaN(d.getTime())) return ""; return ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
function ciPosterStyle(bv){ let h = 0; const t = String(bv || "BV"); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 360; return "background:linear-gradient(145deg,hsl(" + h + " 44% 27%),hsl(" + ((h + 42) % 360) + " 52% 11%))"; }
function ciOpenUrl(bv, page){ const p = Math.max(1, parseInt(page, 10) || 1); return "https://www.bilibili.com/video/" + encodeURIComponent(bv) + (p > 1 ? ("?p=" + p) : ""); }
function ciEmbed(bv, page, pos){
  return biliEmbed(bv, page, { start: Math.max(0, Math.floor(Number(pos) || 0)) });
}
function ciDecodeEnt(s){ return String(s || "").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&#x27;/g,"'").trim(); }
function ciParseLink(str, note){
  const raw = String(str || "").trim();
  if (!raw) return { error:"先贴一个 B 站链接或 BV 号" };
  const info = biliInfoOf(raw);
  if (!info){
    if (/^https?:\/\//i.test(raw)) return { error:"只支持 B 站视频链接；其他网站暂不能投屏" };
    return { error:"没认出 B 站视频：请贴 bilibili.com/video/BV… 链接、BV 号或分享文案" };
  }
  if (info.short || !info.bv) return { error:"这是 b23.tv 短码，网页里读不到对应 BV 号；请先在浏览器打开短链，复制完整链接或 BV 号再贴进来", short:true };
  const nt = String(note || "").trim();
  const share = biliShareTitle(raw);
  const t = (nt || share || ("B站视频 · " + info.bv)).slice(0, 90);
  return { item:{ bv:info.bv, page:info.page || 1, t, a:"哔哩哔哩", cover:"", dur:0, note:nt, shareTitle:share || "" } };
}
function ciPreviewPaint(errMsg){
  const q = document.getElementById("ciQ"), note = document.getElementById("ciNote"), el = document.getElementById("ciPrev");
  if (!el) return;
  const raw = q ? q.value.trim() : "";
  if (!raw){ el.className = "ci-prev"; el.textContent = errMsg || "支持 bilibili.com/video/BV… / BV 号 / av 号 / 分享文案 · 加入片单后不会自动播放"; return; }
  const res = ciParseLink(raw, note ? note.value : "");
  if (res.error){ el.className = "ci-prev warn"; el.textContent = "⚠ " + (errMsg || res.error); }
  else { el.className = "ci-prev ok"; el.textContent = "🎞 已识别：《" + res.item.t + "》· " + res.item.bv + (res.item.page > 1 ? " · P" + res.item.page : "") + " · 加入片单不自动播放"; }
}
function ciEnsureDev(){ return (typeof muLiveEnsureDev === "function" ? muLiveEnsureDev() : ("c" + String(me && me.id))); }
function ciLiveOf(){ return (ciLive && ciLive.state !== "stop") ? ciLive : null; }
/* ---------- v52：音乐让位、同页内嵌/小窗定位、顶部全局横幅 ---------- */
function ciStopLocalMusic(){
  try{ if (typeof muBiliStageActive === "function" && muBiliStageActive()) muCloseStage(); else { const mh = document.getElementById("muStage"); if (mh && mh.classList.contains("on")) muCloseStage(); } }catch(e){}
  try{ if (typeof muStopAllMusicAudios === "function") muStopAllMusicAudios(null); }catch(e){}
  try{ if (typeof muAudio !== "undefined" && muAudio){ try{ muAudio.pause(); }catch(e){} muAudio = null; } }catch(e){}
  try{ hideAudioBar(); }catch(e){}
}
function ciStopMusicForCinema(videoState){
  if (!me) return;
  const wasLead = !!(muLive && muLive.state !== "stop" && (muAudioRole === "lead" || String(muLive.uid) === String(me.id)));
  const leadSid = wasLead ? (muLiveSid || muLive.sid) : "";
  const leadSong = wasLead ? (muLiveSong || muLive.song) : null;
  const anyLive = (muLive && muLive.state !== "stop") ? muLive : null;
  ciStopLocalMusic();
  if (wasLead && leadSid && leadSong){
    try{
      muLiveSid = leadSid; muLiveSong = leadSong;
      if (!muLive) muLive = { sid:leadSid, rev:muLiveRev || Date.now(), state:"play", song:leadSong, uid:me.id, by:me.username };
      muLiveEndLocal(0, { reason:"cinema", cinemaBy:(videoState && videoState.by) || me.username });
      muLive = null;
    }catch(e){}
  } else {
    try{ if (anyLive && anyLive.sid) muLiveClosedSid = anyLive.sid; }catch(e){}
    muLive = null; muAudioRole = "idle"; muLiveAppliedSid = ""; muLiveAppliedKey = "";
  }
  try{ muLiveRenderBanner(); muLiveDockPaint(); muLiveRefreshOnline(); }catch(e){}
}
function ciHeaderBottom(){
  try{
    const h = document.querySelector("header");
    const r = h ? h.getBoundingClientRect() : null;
    const top = Math.max(0, Math.round((r && r.height) ? r.height : 52));
    document.documentElement.style.setProperty("--ci-top", top + "px");
  }catch(e){}
}
function ciEnsureGlobalBar(){
  let b = document.getElementById("ciGlobalBar");
  if (!b){ b = document.createElement("div"); b.id = "ciGlobalBar"; b.setAttribute("role", "status"); document.body.appendChild(b); }
  return b;
}
function ciRenderGlobalBar(){
  if (!me) return;
  const live = ciLiveOf();
  const bar = ciEnsureGlobalBar();
  const h = document.getElementById("ciStage");
  const inlineShown = !!(live && tab === "cinema" && h && h.classList.contains("on") && h.dataset.mode === "inline" && ciUiSid === String(live.sid));
  if (!live || inlineShown){ bar.classList.remove("on"); bar.innerHTML = ""; ciBarSig = ""; document.documentElement.classList.toggle("ci-has-live", !!live); return; }
  const on = ciOnlineCompute();
  const by = live.ownerBy || live.by || userName(live.uid) || "某成员";
  const watching = on.watching || 1;
  const sig = [live.sid, live.state, live.t, live.bv, by, String(watching)].join("|");
  document.documentElement.classList.toggle("ci-has-live", true);
  if (sig === ciBarSig && bar.classList.contains("on")) return;
  ciBarSig = sig;
  bar.innerHTML = `<i class="cig-dot"></i><div class="cig-tx"><b><em>${esc(by)}</em> 正在看视频：《${esc(live.t || live.bv)}》</b><span>${live.state === "pause" ? "⏸ 已暂停" : "● 同步放映中"} · ${watching} 人正在看 · 点右边一起去看，别人的音乐会自动停下</span></div><button type="button" class="cig-share" id="ciGlobalShare">🔗 分享房间</button><button type="button" class="cig-go" id="ciGlobalGo">一起去看 →</button>`;
  bar.classList.add("on");
  const go = document.getElementById("ciGlobalGo"); if (go) go.onclick = () => ciGoWatch();
  const gsh = document.getElementById("ciGlobalShare"); if (gsh) gsh.onclick = () => xzShareRoom("cinema");
}
function ciGoWatch(){
  const live = ciLiveOf();
  if (!live){ toast("当前没有正在进行的放映"); return; }
  if (tab === "cinema"){ ciJoinShow(); return; }
  goTab("cinema");
  setTimeout(() => { if (ciLiveOf()) ciJoinShow(); }, 70);
}
/* v73：影院模式 —— 舞台铺满整个视口、藏掉网页外框（侧栏/顶栏/底部导航被不透明舞台盖住），
   Esc 或再点一次「退出影院」回来；偏好存 localStorage，下次放映沿用。 */
function ciImmersiveOn(){ try{ return localStorage.getItem("ciImmersive") === "1"; }catch(e){ return false; } }
function ciImmersiveSet(on){
  on = !!on;
  try{ localStorage.setItem("ciImmersive", on ? "1" : "0"); }catch(e){}
  toast(on ? "影院模式已开：只留画面、弹幕和片单，按 Esc 退出" : "已退出影院模式");
  ciPositionStage();
  try{ ciBindStageControls(ciStageActive() ? document.getElementById("ciStage") : null); }catch(e){}
  try{ ciStageTick(); }catch(e){}
  ciPositionStage();
}
function ciPositionStage(){
  const h = document.getElementById("ciStage");
  if (!h || !h.classList.contains("on")) return;
  const slot = document.getElementById("ciInlineSlot");
  if (ciImmersiveOn()){
    h.classList.add("ci-immersive"); h.classList.add("ci-inline"); h.classList.remove("ci-dock"); h.dataset.mode = "immersive";
    document.documentElement.classList.add("ci-immersive-on");
    h.style.left = "0px"; h.style.top = "0px"; h.style.width = "100vw"; h.style.right = "auto"; h.style.bottom = "auto";
    if (slot){ slot.classList.remove("on"); slot.style.height = ""; }
    return;
  }
  h.classList.remove("ci-immersive");
  document.documentElement.classList.remove("ci-immersive-on");
  if (tab === "cinema" && slot){
    slot.classList.add("on");
    h.classList.add("ci-inline"); h.classList.remove("ci-dock"); h.dataset.mode = "inline";
    const r = slot.getBoundingClientRect();
    const main = document.getElementById("main");
    const maxW = main ? Math.max(300, Math.min(940, main.clientWidth - 28)) : 940;
    const w = Math.max(300, Math.min(r.width || maxW, maxW));
    const left = Math.round((r.left || 0) + Math.max(0, ((r.width || w) - w) / 2));
    h.style.width = Math.round(w) + "px";
    h.style.left = Math.round(left + (window.scrollX || 0)) + "px";
    h.style.top = Math.round((r.top || 0) + (window.scrollY || 0)) + "px";
    h.style.right = "auto"; h.style.bottom = "auto";
    const hh = h.offsetHeight;
    if (hh > 0) slot.style.height = (hh + 10) + "px";
  } else {
    h.classList.add("ci-dock"); h.classList.remove("ci-inline"); h.dataset.mode = "dock";
    h.style.left = ""; h.style.top = ""; h.style.width = ""; h.style.right = ""; h.style.bottom = "";
    if (slot){ slot.classList.remove("on"); slot.style.height = ""; }
  }
}
function ciAfterRender(){
  ciHeaderBottom();
  if (ciStageActive()) ciPositionStage();
  else { const slot = document.getElementById("ciInlineSlot"); if (slot){ slot.classList.remove("on"); slot.style.height = ""; } }
  ciRenderGlobalBar();
}
function ciHeartbeat(){
  // 发起人/当前控制者每 20 秒给放映状态续一次心跳；若发起人直接关掉页面，其他人在 TTL 后自动收尾，避免“幽灵放映”
  const live = ciLiveOf(); if (!live || !me || ciHbBusy) return;
  const now = Date.now();
  if (now - (ciHbAt || 0) < 20000) return;
  const uid = String(me.id);
  const can = (uid === String(live.ctrlUid || live.uid)) || (uid === String(live.ownerUid || live.uid));
  if (!can) return;
  ciHbAt = now; ciHbBusy = true;
  const lv = ciLiveOf();
  if (!lv){ ciHbBusy = false; return; }
  lv.hb = now; ciLive = lv;
  const snap = JSON.parse(JSON.stringify(lv));
  ciPubChain = ciPubChain.then(async () => {
    if (!me) return;
    try{ await muTimeout(ciWrite(snap), 9000); }catch(e){}
  }).then(() => { ciHbBusy = false; }, () => { ciHbBusy = false; });
}
function ciGlobalTick(){
  if (!me) return;
  try{ xzRoomConsume(); }catch(e){}
  if (tab === "home"){ try{ xzHomeLivePaint(); }catch(e){} }
  // 即使当前没有放映，也要保持影视频道在线：在线人数、共享片单/收藏和弹幕同步都依赖它
  try{ ciEnsureChannel(); }catch(e){}
  const live = ciLiveOf();
  if (!live){
    const bar = document.getElementById("ciGlobalBar");
    if (bar && bar.classList.contains("on")){ bar.classList.remove("on"); bar.innerHTML = ""; ciBarSig = ""; }
    document.documentElement.classList.remove("ci-has-live");
    return;
  }
  try{ ciHeartbeat(); }catch(e){}
  if (tab === "cinema" && ciStageActive()) ciPositionStage();
  const pos = ciTargetPos(live);
  const dur = Math.max(0, Number(live.dur) || 0);
  if (live.state === "play" && dur > 0 && pos >= dur - 0.25){
    ciEndShow(true);
    return;
  }
  if (ciStageActive()){
    // 不重建 DOM，只刷新轻量文本，避免拖动进度条时被轮询打断
    const so = document.getElementById("ciStageOnline");
    if (so){ const on = ciOnlineCompute(); so.textContent = (on.watching || 1) + " 人正在看 · " + (on.count || 1) + " 人在线"; }
  }
}

/* ---------- B 站元数据：封面 / 标题 / 时长（多策略并行，失败优雅回退） ---------- */
function ciNormCover(u){
  u = String(u || "").trim();
  if (!u) return "";
  if (u.indexOf("//") === 0) u = "https:" + u;
  if (/^http:\/\//i.test(u)) u = "https://" + u.slice(7);
  return u;
}
function ciParseViewJson(o, page){
  if (!o || typeof o !== "object") return null;
  const d = o.data || o;
  if (!d || !d.bvid) return null;
  const pages = Array.isArray(d.pages) ? d.pages : [];
  const pg = pages.find(x => Number(x && x.page) === Number(page)) || pages[0] || {};
  const dur = Number(pg.duration || d.duration || 0);
  return { title:String(d.title || "").trim(), cover:ciNormCover(d.pic || ""), dur:isFinite(dur) && dur > 0 ? dur : 0, author:String((d.owner && d.owner.name) || "") };
}
function ciParseOgHtml(html, page){
  html = String(html || "");
  const pick = (prop) => {
    let m = html.match(new RegExp('<meta[^>]+(?:property|name)=["\']' + prop + '["\'][^>]*content=["\']([^"\']+)', "i"));
    if (!m) m = html.match(new RegExp('<meta[^>]+content=["\']([^"\']+)["\'][^>]*(?:property|name)=["\']' + prop + '["\']', "i"));
    return m ? ciDecodeEnt(m[1]) : "";
  };
  const title = pick("og:title") || pick("title") || "";
  const cover = ciNormCover(pick("og:image"));
  let dur = 0;
  try{
    const dm = html.match(/"duration"\s*:\s*"?(\d+)"?/);
    if (dm) dur = parseInt(dm[1], 10) || 0;
  }catch(e){}
  if (!title && !cover) return null;
  return { title, cover, dur, author:"" };
}
async function ciFetchText(url, ms){
  const ctrl = new AbortController();
  const tm = setTimeout(() => { try{ ctrl.abort(); }catch(e){} }, ms || 6500);
  try{
    const r = await fetch(url, { cache:"no-store", signal:ctrl.signal, credentials:"omit" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.text();
  } finally { clearTimeout(tm); }
}
function ciJsonpView(bv, page, ms){
  // B站 view 接口支持 JSONP：<script> 不受 CORS 限制，且比公共 CORS 代理稳定得多（时长/封面/标题都能拿到，播完自动删依赖真实时长）
  return new Promise(resolve => {
    const cb = "__xz_bv_cb_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const sc = document.createElement("script");
    let done = false, tm = null;
    const fin = (v, keepCb) => {
      if (done) return; done = true;
      try{ clearTimeout(tm); }catch(e){}
      try{ sc.onload = sc.onerror = null; }catch(e){}
      if (keepCb){
        // 超时不代表请求失败：B站 JSONP 偶尔要 7~10 秒才回来。保留空回调直到脚本返回，避免迟到的响应报 ReferenceError
        window[cb] = () => {};
        try{ sc.remove(); }catch(e){}
        setTimeout(() => { try{ delete window[cb]; }catch(e){ window[cb] = undefined; } }, 45000);
      } else {
        try{ delete window[cb]; }catch(e){ window[cb] = undefined; }
        try{ sc.remove(); }catch(e){}
      }
      resolve(v || null);
    };
    window[cb] = (json) => {
      let m = null;
      try{ m = ciParseViewJson(json, page); }catch(e){}
      fin((m && (m.title || m.cover || m.dur)) ? m : null, false);
    };
    sc.async = true;
    sc.onerror = () => fin(null, false);
    tm = setTimeout(() => fin(null, true), ms || 12000);
    sc.src = "https://api.bilibili.com/x/web-interface/view?bvid=" + encodeURIComponent(bv) + "&jsonp=jsonp&callback=" + encodeURIComponent(cb);
    (document.head || document.documentElement).appendChild(sc);
  });
}
async function ciMetaDbGet(bv, page){
  try{
    if (!me || !bv || String(bv).length < 8) return null;
    const r = await muTimeout(sb.from("requests").select("body,created_at").eq("kind", CI_META_KIND).eq("status", "m:" + bv + ":" + (page || 1)).order("created_at", { ascending:false }).limit(1), 3500);
    if (!r || r.error || !r.data || !r.data[0]) return null;
    let b = r.data[0].body; if (typeof b === "string"){ try{ b = JSON.parse(b); }catch(e){ b = null; } }
    if (!b || (!b.title && !b.cover)) return null;
    const at = Date.parse(r.data[0].created_at || "") || Number(b.at) || 0;
    return { meta:{ title:b.title || "", cover:b.cover || "", dur:Math.max(0, Number(b.dur) || 0), author:b.author || "" }, at };
  }catch(e){ return null; }
}
async function ciMetaDbPut(bv, page, meta){
  try{
    if (!me || !meta || !bv || String(bv).length < 8) return;
    if (!meta.title && !meta.cover && !Number(meta.dur)) return;
    const body = JSON.stringify({ bv, page:page || 1, title:meta.title || "", cover:meta.cover || "", dur:Math.max(0, Number(meta.dur) || 0), author:meta.author || "", at:Date.now() });
    await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_META_KIND, status:"m:" + bv + ":" + (page || 1), body }), 5000);
  }catch(e){}
}
async function ciFetchMeta(bv, page, force){
  page = Math.max(1, parseInt(page, 10) || 1);
  const key = bv + "|" + page;
  const hit = ciMetaCache[key];
  if (hit && (hit.meta || Date.now() - hit.at < 180000)) return hit.meta || null;
  // v73：先查全站共享缓存（别人/别的设备抓到过一次，这里就能直接用，不依赖 B 站接口此刻通不通）
  const dbHit = force ? null : await ciMetaDbGet(bv, page);
  if (dbHit && dbHit.meta && Date.now() - (dbHit.at || 0) < CI_META_TTL){ ciMetaCache[key] = { meta:dbHit.meta, at:dbHit.at || Date.now() }; return dbHit.meta; }
  const viewUrl = "https://api.bilibili.com/x/web-interface/view?bvid=" + encodeURIComponent(bv);
  const encView = encodeURIComponent(viewUrl);
  const encMobile = encodeURIComponent("https://m.bilibili.com/video/" + bv);
  let jsonpDone = false;
  const tasks = [
    // v74：自建 Worker 代理放第一优先；没配地址直接跳过，不拖慢原有回退链
    async () => {
      if (!CI_BILI_PROXY) throw new Error("no-proxy");
      const r = await ciFetchText(CI_BILI_PROXY.replace(/\/+$/, "") + "/bili/view?bv=" + encodeURIComponent(bv) + "&p=" + page, 4000);
      const j = JSON.parse(r);
      const m = j && j.ok && j.meta;
      if (!m || !(m.title || m.cover || Number(m.dur) > 0)) throw new Error("bad-proxy");
      return { title:String(m.title || "").trim(), cover:ciNormCover(m.cover || ""), dur:Math.max(0, Number(m.dur) || 0), author:String(m.author || "") };
    },
    async () => { const r = await ciFetchText(viewUrl, 4500); const m = ciParseViewJson(JSON.parse(r), page); if (m && (m.title || m.cover || m.dur)) return m; throw new Error("bad-view"); },
    // 直连在 GitHub Pages 上会被 CORS/防盗链拦住；150ms 后无果就走 JSONP（script 标签不受 CORS 限制）
    async () => { await new Promise(r => setTimeout(r, 150)); if (jsonpDone) return null; return ciJsonpView(bv, page, 12000); },
    async () => { const t = await ciFetchText("https://api.allorigins.win/get?url=" + encView, 7500); const j = JSON.parse(t); const c = j && j.contents; return ciParseViewJson(typeof c === "string" ? JSON.parse(c) : c, page); },
    async () => { const t = await ciFetchText("https://api.allorigins.win/raw?url=" + encView, 7500); return ciParseViewJson(JSON.parse(t), page); },
    async () => { const t = await ciFetchText("https://api.codetabs.com/v1/proxy?quest=" + encView, 7500); return ciParseViewJson(JSON.parse(t), page); },
    async () => { const t = await ciFetchText("https://api.allorigins.win/get?url=" + encMobile, 7500); const j = JSON.parse(t); return ciParseOgHtml(j && j.contents, page); },
    async () => { const t = await ciFetchText("https://api.allorigins.win/get?url=" + encodeURIComponent("https://www.bilibili.com/video/" + bv), 7500); const j = JSON.parse(t); return ciParseOgHtml(j && j.contents, page); }
  ];
  const meta = await new Promise(resolve => {
    let done = false, left = tasks.length, partial = null;
    const finish = (m) => {
      if (done || !m) return;
      if (m.title && Number(m.dur) > 0){
        done = true; jsonpDone = true;
        resolve(Object.assign({ }, m, { title:m.title || ("B站视频 · " + bv) }));
        return;
      }
      if (m.title || m.cover){
        partial = Object.assign({ }, partial || {}, m, {
          title:(m.title || (partial && partial.title) || ""),
          cover:(m.cover || (partial && partial.cover) || ""),
          dur:Number(m.dur) || Number(partial && partial.dur) || 0
        });
      }
    };
    tasks.forEach(fn => {
      Promise.resolve().then(fn).then(finish).catch(() => {}).finally(() => { if (--left <= 0 && !done){ done = true; jsonpDone = true; resolve(partial); } });
    });
    setTimeout(() => { if (!done){ done = true; jsonpDone = true; resolve(partial); } }, 14000);
  });
  if (meta && (meta.title || meta.cover || Number(meta.dur) > 0)){
    const m = Object.assign({ title:"", cover:"", dur:0, author:"" }, meta);
    ciMetaCache[key] = { meta:m, at:Date.now() };
    ciMetaDbPut(bv, page, m).catch(() => {});
    return m;
  }
  // v73：外网全挂时，过期缓存也先用着（总比一条“B站视频 · BV…”强）；
  // 这次失败写负缓存，180 秒内不再重复等 14 秒
  if (dbHit && dbHit.meta){ ciMetaCache[key] = { meta:dbHit.meta, at:Date.now() }; return dbHit.meta; }
  ciMetaCache[key] = { meta:null, at:Date.now() };
  return null;
}

/* ---------- 在线人数（Realtime Presence + DB 心跳降级） ---------- */
function ciPresenceMeta(){
  const live = ciLiveOf();
  return { uid:String(me.id), name:me.username || "某成员", dev:ciEnsureDev(), watching:!!(live && ciRole !== "idle"), role:ciRole, title:(live && live.t) || "", bv:(live && live.bv) || "", online_at:new Date().toISOString() };
}
function ciOnlineCompute(){
  const map = {}, now = Date.now();
  const rtOk = !!(ciChannelReady && ciChannel && typeof ciChannel.presenceState === "function");
  if (rtOk){
    let ps = {};
    try{ ps = ciChannel.presenceState() || {}; }catch(e){}
    Object.keys(ps || {}).forEach(k => {
      const list = Array.isArray(ps[k]) ? ps[k] : [ps[k]];
      list.forEach(p => {
        if (!p) return;
        const m = p.meta || p;
        const uid = String(m.uid || k || "").trim();
        if (!uid) return;
        map[uid] = { uid, name:m.name || userName(uid) || "某成员", watching:!!m.watching, title:m.title || "", bv:m.bv || "", via:"rt" };
      });
    });
  } else {
    (ciPresenceRows || []).forEach(r => {
      if (!r || !r.uid) return;
      if (now - (Number(r.ts) || 0) > 32000) return;
      const uid = String(r.uid);
      if (!map[uid]) map[uid] = { uid, name:r.name || userName(uid) || "某成员", watching:!!r.watching, title:r.title || "", bv:r.bv || "", via:"db" };
    });
  }
  if (me){
    const uid = String(me.id), live = ciLiveOf();
    const self = { uid, name:me.username || "我", watching:!!(live && ciRole !== "idle"), title:(live && live.t) || "", bv:(live && live.bv) || "", self:true, via:"self" };
    if (!map[uid]) map[uid] = self;
    else Object.assign(map[uid], { name:me.username || map[uid].name, watching:self.watching, title:self.title, bv:self.bv, self:true });
  }
  const people = Object.keys(map).map(k => map[k]).sort((a, b) => (!!b.self - !!a.self) || String(a.name).localeCompare(String(b.name), "zh"));
  const watchers = people.filter(p => p.watching);
  return { count:people.length, watching:watchers.length, people, watchers };
}
function ciRenderOnline(){
  const on = ciOnlineCompute();
  ciOnline = on;
  document.querySelectorAll("[data-ci-online-n]").forEach(el => { el.textContent = String(on.count); });
  document.querySelectorAll("[data-ci-watch-n]").forEach(el => { el.textContent = String(on.watching); });
  const so = document.getElementById("ciStageOnline");
  if (so) so.textContent = (on.watching || 1) + " 人正在看 · " + (on.count || 1) + " 人在线";
  return on;
}
function ciRefreshOnline(){ if (!me) return; ciRenderOnline(); }
function ciPresenceBody(leave){ const m = ciPresenceMeta(); m.seen = leave ? 0 : Date.now(); return m; }
async function ciPresenceWrite(leave){
  if (!me) return;
  const body = JSON.stringify(ciPresenceBody(leave));
  let rowId = ciPresenceRowId;
  if (!rowId){
    const rr = await muTimeout(sb.from("requests").select("id").eq("kind", CI_PRESENCE_KIND).eq("user_id", me.id).order("created_at", { ascending:false }).limit(1), 8000);
    if (rr && rr.error) throw rr.error;
    rowId = (rr && rr.data && rr.data[0] && rr.data[0].id) || 0;
    ciPresenceRowId = rowId || 0;
  }
  if (rowId){
    const ur = await muTimeout(sb.from("requests").update({ body }).eq("id", rowId), 8000);
    if (ur && ur.error) throw ur.error;
    return;
  }
  if (leave) return;
  const ir = await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_PRESENCE_KIND, body, status:"open" }).select("id"), 8000);
  if (ir && ir.error) throw ir.error;
  if (ir && ir.data && ir.data[0]) ciPresenceRowId = ir.data[0].id;
}
async function ciPresenceFlush(leave){
  if (!me || ciPresenceBusy) return;
  ciPresenceBusy = true; ciPresenceLast = Date.now();
  try{ await ciPresenceWrite(leave); }
  catch(e){ ciPresenceRowId = 0; }
  finally{ ciPresenceBusy = false; }
}
async function ciPresenceFetch(){
  if (!me || ciPresenceFetchBusy) return;
  ciPresenceFetchBusy = true;
  let tm = null;
  try{
    const r = await Promise.race([
      sb.from("requests").select("id,user_id,body").eq("kind", CI_PRESENCE_KIND).order("created_at", { ascending:false }).limit(200).then(x => x, e => ({ error:true })),
      new Promise(res => { tm = setTimeout(() => res({ timeout:true }), 5000); })
    ]);
    if (tm){ clearTimeout(tm); tm = null; }
    if (r && !r.error && !r.timeout && r.data){
      const now = Date.now(), rows = [];
      r.data.forEach(row => {
        let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
        if (!o || !o.uid) return;
        const seen = Number(o.seen) || 0;
        if (!seen || now - seen > 30000 || seen > now + 60000) return;
        rows.push({ uid:String(o.uid), name:o.name || "", dev:o.dev || "", watching:!!o.watching, title:o.title || "", bv:o.bv || "", ts:seen });
      });
      ciPresenceRows = rows;
    }
  }catch(e){}
  finally{
    if (tm) clearTimeout(tm);
    ciPresenceFetchBusy = false;
    ciRefreshOnline();
  }
}
function ciTrack(force){
  if (!me) return;
  if (!force && Date.now() - (ciTrackLast || 0) < 900){ ciRenderOnline(); return; }
  ciTrackLast = Date.now();
  const meta = ciPresenceMeta();
  if (ciChannelReady && ciChannel && typeof ciChannel.track === "function"){
    try{ ciChannel.track(meta); }catch(e){}
  }
  ciRenderOnline();
}
function ciSend(event, payload){
  if (ciChannelReady && ciChannel && typeof ciChannel.send === "function"){
    try{ ciChannel.send({ type:"broadcast", event:event, payload:payload }); }catch(e){}
  } else {
    // 发送时发现频道已掉线：立刻尝试重建，重连后的 hello 会让其他人刷新共享片单/收藏
    try{ ciChannelRetryAt = 0; ciEnsureChannel(); }catch(e){}
  }
}
function ciBroadcastLive(st){ if (st) ciSend("live", st); }
function ciSendHello(){ ciSend("hello", { uid:me && String(me.id) }); }
function ciChannelStart(){
  if (!me || ciChannel || !ciChannelHasCh || typeof sb.channel !== "function") return;
  try{
    const ch = sb.channel(CI_CHANNEL, { config:{ presence:{ key:String(me.id) } } });
    ciChannel = ch;
    if (ch.on){
      ch.on("broadcast", { event:"live" }, e => { ciMarkActive(); const p = e && (e.payload || e); if (p && p.sid && p.bv) ciHandleIncoming(p, "rt"); });
      ch.on("broadcast", { event:"hello" }, e => {
        ciMarkActive();
        const p = e && (e.payload || e);
        if (p && String(p.uid) === String(me.id)) return;
        if (ciRole === "lead" && ciLiveOf()) ciBroadcastLive(ciLive);
        ciTrack(true);
        // 有人（重新）连上频道时，无论当前在哪个页都刷新一次共享片单/收藏，补偿断线期间漏掉的广播
        ciListFetch(true);
        try{ if (ciStageActive()){ const lvC = ciLiveOf(); if (lvC) ciChatLoadHistory(lvC.sid, true); } }catch(e){}
      });
      ch.on("broadcast", { event:"list" }, () => { ciMarkActive(); ciListFetch(true); });
      ch.on("broadcast", { event:"fav" }, () => { ciMarkActive(); ciListFetch(true); });
      ch.on("broadcast", { event:"chat" }, e => { ciMarkActive(); ciHandleChat(e && (e.payload || e)); });
      const onP = () => { ciMarkActive(); ciRefreshOnline(); };
      ch.on("presence", { event:"sync" }, onP);
      ch.on("presence", { event:"join" }, onP);
      ch.on("presence", { event:"leave" }, onP);
    }
    ch.subscribe(status => {
      if (ciChannel !== ch) return;
      if (status === "SUBSCRIBED"){
        ciChannelReady = true; ciChannelRetryAt = 0;
        ciTrack(true); ciSendHello(); ciPresenceFetch(); ciRefreshOnline();
        try{ if (ciStageActive()){ const lvC = ciLiveOf(); if (lvC) ciChatLoadHistory(lvC.sid, true); } }catch(e){}
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED"){
        ciChannelReady = false; ciRefreshOnline();
      }
    });
  }catch(e){ ciChannel = null; ciChannelReady = false; }
}
function ciChannelStop(){
  if (ciChannel){
    try{ if (typeof ciChannel.untrack === "function") ciChannel.untrack(); }catch(e){}
    try{
      if (sb && typeof sb.removeChannel === "function") sb.removeChannel(ciChannel);
      else if (typeof ciChannel.unsubscribe === "function") ciChannel.unsubscribe();
    }catch(e){}
  }
  ciChannel = null; ciChannelReady = false;
}
function ciEnsureChannel(){
  // Realtime 频道偶发 CLOSED（休眠/切换网络/令牌刷新）时自动重建；失败期间有 1.5s 轮询兜底
  if (!me || !ciChannelHasCh || ciChannelReady) return;
  const st = ciChannel && ciChannel.state;
  if (ciChannel && st && st !== "closed" && st !== "errored") return;
  if (Date.now() < (ciChannelRetryAt || 0)) return;
  ciChannelRetryAt = Date.now() + 6000;
  try{ ciChannelStop(); }catch(e){}
  try{ ciChannelStart(); }catch(e){}
}

/* ---------- 共享片单 / 收藏区 ---------- */
function ciListFind(bv, page){ return (ciList || []).find(x => x.bv === bv && (x.page || 1) === (page || 1) && !ciIsDeleted(ciDelList, x)); }
function ciFavFind(bv, page){ return (ciFav || []).find(x => x.bv === bv && (x.page || 1) === (page || 1) && !ciIsDeleted(ciFavDelList, x)); }
function ciIsDeleted(delList, x){
  return (delList || []).some(d => {
    if (d.rid && x.rid && String(d.rid) === String(x.rid)) return true;
    if (d.bv !== x.bv || (d.page || 1) !== (x.page || 1)) return false;
    const da = Number(d.at) || 0, xa = Number(x.at) || 0;
    // 同 bv+page 的旧删除标记只屏蔽删除前加入的旧行；删除后重新加入（x.at 更新）应正常显示
    return !da || !xa || xa <= da;
  });
}
function ciFmtDur(sec){ sec = Math.max(0, Math.floor(Number(sec) || 0)); if (!sec) return ""; const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return (h ? h + ":" + ("0" + m).slice(-2) : m) + ":" + ("0" + s).slice(-2); }
async function ciListFetch(force){
  if (!me) return;
  if (ciListBusy){ ciListWant = true; return; }
  if (force) ciMarkActive();
  // v70.8：空闲时片单/删除标记的兜底刷新从 2.5s 放宽到 8s（别人增删仍走实时广播立即 force 刷新）
  if (!force && Date.now() - ciListAt < (ciIdleNow() ? 8000 : 2500)) return;
  ciListBusy = true; ciListAt = Date.now();
  const mutAt = ciListMut;
  try{
    const [rt, dt, rf, df] = await Promise.all([
      muTimeout(sb.from("requests").select("id,user_id,body,created_at").eq("kind", CI_ITEM_KIND).order("created_at", { ascending:false }).limit(300), 8000),
      muTimeout(sb.from("requests").select("id,user_id,body,created_at").eq("kind", CI_DEL_KIND).order("created_at", { ascending:false }).limit(300), 8000).catch(() => ({ data:[] })),
      muTimeout(sb.from("requests").select("id,user_id,body,created_at").eq("kind", CI_FAV_KIND).order("created_at", { ascending:false }).limit(300), 8000).catch(() => ({ data:[] })),
      muTimeout(sb.from("requests").select("id,user_id,body,created_at").eq("kind", CI_FAV_DEL_KIND).order("created_at", { ascending:false }).limit(300), 8000).catch(() => ({ data:[] }))
    ]);
    if (rt && rt.error) throw rt.error;
    // 拉取期间本页有新增/删除时丢弃旧快照并立即重拉，避免旧列表回填把刚删的条目又顶回来
    if (mutAt !== ciListMut){ ciListWant = true; return; }
    const rows = (rt && rt.data) || [];
    // 删除标记查询失败时保留上一次的标记，不能当成「没有删除」——否则刚删的条目会被旧快照顶回来
    let dels = ciDelList || [];
    if (dt && !dt.error && Array.isArray(dt.data)){
      dels = dt.data.map(row => { let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){} return o && o.bv ? Object.assign({}, o, { rid:String(o.rid || row.id || "") }) : null; }).filter(Boolean);
      ciDelList = dels;
    }
    const seen = new Set();
    const list = [];
    rows.forEach(row => {
      let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
      if (!o || !o.bv) return;
      const x = { rid:String(row.id || ""), uid:String(row.user_id || o.uid || ""), bv:o.bv, page:Math.max(1, parseInt(o.page, 10) || 1), t:o.t || ("B站视频 · " + o.bv), a:o.a || "哔哩哔哩", cover:ciNormCover(o.cover || ""), dur:Math.max(0, Number(o.dur) || 0), by:o.by || userName(o.uid) || "某成员", at:o.at || row.created_at || 0 };
      const k = x.bv + "|" + x.page;
      if (seen.has(k) || ciIsDeleted(dels, x)) return;
      seen.add(k); list.push(x);
    });
    ciList = list;
    ciListReady = true; ciListBroken = false;
    let fdels = ciFavDelList || [];
    if (df && !df.error && Array.isArray(df.data)){
      fdels = df.data.map(row => { let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){} return o && o.bv ? Object.assign({}, o, { rid:String(o.rid || row.id || "") }) : null; }).filter(Boolean);
      ciFavDelList = fdels;
    }
    if (rf && !rf.error && rf.data){
      const fseen = new Set(), favs = [];
      rf.data.forEach(row => {
        let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
        if (!o || !o.bv) return;
        const x = { rid:String(row.id || ""), uid:String(row.user_id || o.uid || ""), bv:o.bv, page:Math.max(1, parseInt(o.page, 10) || 1), t:o.t || ("B站视频 · " + o.bv), a:o.a || "哔哩哔哩", cover:ciNormCover(o.cover || ""), dur:Math.max(0, Number(o.dur) || 0), by:o.by || userName(o.uid) || "某成员", at:o.at || row.created_at || 0 };
        const k = x.bv + "|" + x.page;
        if (fseen.has(k) || ciIsDeleted(fdels, x)) return;
        fseen.add(k); favs.push(x);
      });
      ciFav = favs; ciFavReady = true; ciFavBroken = false;
    }
  }catch(e){
    if (!ciListReady) ciListBroken = true;
    if (!ciFavReady) ciFavBroken = true;
  }finally{
    ciListBusy = false;
    ciPaintListSlots();
    if (ciListWant){ ciListWant = false; setTimeout(() => { if (me) ciListFetch(true); }, 0); }
  }
}
async function ciPersistListRow(row){
  if (!me || !row || !row.rid || String(row.rid).indexOf("local-") === 0) return;
  try{
    const payload = { bv:row.bv, page:row.page || 1, t:row.t, a:row.a || "哔哩哔哩", cover:row.cover || "", dur:row.dur || 0, by:row.by || (me.username || "某成员"), uid:row.uid || String(me.id), at:row.at || Date.now() };
    const r = await muTimeout(sb.from("requests").update({ body:JSON.stringify(payload) }).eq("id", row.rid).eq("kind", CI_ITEM_KIND), 8000);
    if (r && r.error) return;
  }catch(e){}
}
async function ciPersistFavRow(row){
  if (!me || !row || !row.rid || String(row.rid).indexOf("local-") === 0) return;
  try{
    const payload = { bv:row.bv, page:row.page || 1, t:row.t, a:row.a || "哔哩哔哩", cover:row.cover || "", dur:row.dur || 0, by:row.by || (me.username || "某成员"), uid:row.uid || String(me.id), at:row.at || Date.now() };
    const r = await muTimeout(sb.from("requests").update({ body:JSON.stringify(payload) }).eq("id", row.rid).eq("kind", CI_FAV_KIND), 8000);
    if (r && r.error) return;
  }catch(e){}
}
/* v73：手动改片名（B 站接口抓不到时，至少能自己补一个好认的名字；写回片单/收藏并更新共享缓存） */
async function ciEditTitle(kind, rid){
  const arr = kind === "fav" ? ciFav : ciList;
  const row = (arr || []).find(x => String(x.rid) === String(rid));
  if (!row) return;
  const nt = await askSheet("改标题", "当前叫《" + (row.t || row.bv) + "》，想改成一个更好认的名字？");
  if (nt == null) return;
  const t = String(nt).trim().slice(0, 90);
  if (!t || t === row.t) return;
  row.t = t;
  if (kind === "fav"){ await ciPersistFavRow(row); ciSend("fav", { action:"update", rid:row.rid }); }
  else { await ciPersistListRow(row); ciSend("list", { action:"update", rid:row.rid }); }
  ciMetaDbPut(row.bv, row.page || 1, { title:t, cover:row.cover || "", dur:row.dur || 0 }).catch(() => {});
  ciPaintListSlots();
  toast("标题已改成《" + t + "》");
}
async function ciHydrateItem(item, kind){
  if (!item || !item.bv) return item;
  if (item.cover && item.dur) return item;
  const meta = await ciFetchMeta(item.bv, item.page || 1);
  if (!meta) return item;
  if (meta.title) item.t = meta.title;
  if (meta.cover && !item.cover) item.cover = meta.cover;
  if (meta.dur && !item.dur) item.dur = meta.dur;
  if (meta.author) item.a = meta.author;
  if (kind === "list"){ await ciPersistListRow(item); ciSend("list", { action:"update", rid:item.rid }); }
  else if (kind === "fav"){ await ciPersistFavRow(item); ciSend("fav", { action:"update", rid:item.rid }); }
  ciPaintListSlots();
  return item;
}
async function ciAddToList(item, opts){
  if (!me || !item || !item.bv) return null;
  ciMarkActive();
  opts = opts || {};
  const old = ciListFind(item.bv, item.page);
  if (old){ if (!opts.silent) toast("已在片单里：《" + old.t + "》"); return old; }
  const payload = { bv:item.bv, page:item.page || 1, t:item.t || ("B站视频 · " + item.bv), a:item.a || "哔哩哔哩", cover:ciNormCover(item.cover || ""), dur:Math.max(0, Number(item.dur) || 0), by:me.username || "某成员", uid:String(me.id), at:Date.now() };
  let rid = "";
  try{
    const r = await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_ITEM_KIND, body:JSON.stringify(payload), status:"open" }).select("id"), 8000);
    if (r && r.error) throw r.error;
    rid = String((r && r.data && r.data[0] && r.data[0].id) || "");
  }catch(e){
    if (!opts.silent) toast("加入片单失败，请稍后重试");
    return null;
  }
  if (!rid) rid = "local-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  ciListMut++;
  const row = Object.assign({ rid }, payload);
  if (!ciListFind(row.bv, row.page)) ciList.unshift(row);
  ciListReady = true; ciListBroken = false;
  ciSend("list", { action:"add", rid, bv:row.bv });
  if (!opts.silent) toast("已加入片单（不会自动播放），点「▶ 开始放映」才开场");
  ciPaintListSlots();
  if (!row.cover || !row.dur) ciHydrateItem(row, "list").catch(() => {});
  return row;
}
let ciLastDelErr = null;
function ciErrText(e){
  if (!e) return "";
  if (typeof e === "string") return e.slice(0, 70);
  const code = e.code != null ? "[" + e.code + "] " : "";
  const msg = e.message || e.error_description || e.msg || e.details || "";
  return (code + String(msg || "")).trim().slice(0, 80) || "未知错误";
}
async function ciWriteDelMarker(kind, marker){
  ciLastDelErr = null;
  for (let attempt = 0; attempt < 3; attempt++){
    try{
      const r = await muTimeout(sb.from("requests").insert({ user_id:me.id, kind, body:JSON.stringify(marker), status:"open" }), 8000);
      if (!r || !r.error) return true;
      ciLastDelErr = r.error;
      const msg = String((r.error && (r.error.message || r.error.code)) || "");
      if (r.error && (r.error.code === "42501" || /row-level security|permission denied/i.test(msg))) break;
    }catch(e){ ciLastDelErr = e; }
    if (attempt < 2) await new Promise(res => setTimeout(res, 600 * (attempt + 1)));
  }
  return false;
}
async function ciHardDelRow(kind, rid){
  if (!rid || String(rid).indexOf("local-") === 0) return false;
  try{
    const d = await muTimeout(sb.from("requests").delete().eq("id", rid).eq("kind", kind).select("id"), 8000);
    if (d && d.error){ ciLastDelErr = ciLastDelErr || d.error; return false; }
    if (d && Array.isArray(d.data) && !d.data.length){ ciLastDelErr = ciLastDelErr || { message:"没有删到任何行" }; return false; }
    return true;
  }catch(e){ ciLastDelErr = ciLastDelErr || e; return false; }
}
async function ciListSoftDel(row){
  if (!me || !row) return false;
  const marker = { rid:String(row.rid || ""), bv:row.bv, page:row.page || 1, by:me.username || "某成员", uid:String(me.id), at:Date.now() };
  ciListMut++;
  ciDelList.unshift(marker);
  ciList = ciList.filter(x => !((marker.rid && String(x.rid) === marker.rid) || (x.bv === marker.bv && (x.page || 1) === (marker.page || 1))));
  // 本地立即消失，但先落库再广播，避免别人收到广播后抢在落库前拉到旧片单又出现
  ciPaintListSlots();
  // v70.8：自己的条目先直接删行（RLS 允许），删得掉就不再写 xz_cinema_del 标记，
  // 避免 requests 表里「死行 + 删除标记」越积越多（列表只取最新 150 行，死行多了会把还在的片单挤出可见范围）；
  // 别人的条目删不动（requests_del 只允许本人 / 管理员），直接写删除标记
  const mine = String(row.uid || "") === String(me.id);
  let ok = mine ? await ciHardDelRow(CI_ITEM_KIND, row.rid) : false;
  if (!ok) ok = await ciWriteDelMarker(CI_DEL_KIND, marker);
  if (ok) ciSend("list", { action:"del", rid:marker.rid, bv:marker.bv, page:marker.page });
  return ok;
}
async function ciListDel(rid){
  const row = ciList.find(x => String(x.rid) === String(rid));
  if (!row) return false;
  const ok = await ciListSoftDel(row);
  if (ok){ toast("已从片单移除"); return true; }
  // 写不进服务器：本地放回原样并明确报错，避免「提示已移除、2.5 秒后又被轮询顶回来」
  ciListMut++;
  ciDelList = (ciDelList || []).filter(d => !((d.rid && String(d.rid) === String(row.rid)) || (d.bv === row.bv && (d.page || 1) === (row.page || 1))));
  if (!ciList.some(x => String(x.rid) === String(row.rid))) ciList.unshift(row);
  ciPaintListSlots();
  toast("没能删掉：" + (ciErrText(ciLastDelErr) || "移除记录没写进服务器（网络或权限）") + "，请稍后再试");
  return false;
}
function ciListRemoveLocalBy(item, toastMsg){
  if (!item) return;
  const rid = String(item.rid || "");
  ciListMut++;
  const before = ciList.length;
  ciList = ciList.filter(x => !((rid && String(x.rid) === rid) || (x.bv === item.bv && (x.page || 1) === (Number(item.page) || 1))));
  if (ciList.length !== before) ciPaintListSlots();
  if (toastMsg) toast(toastMsg);
}
async function ciRemovePlaylistForLive(live, auto){
  if (!live || !me) return;
  const row = (ciList || []).find(x => (live.rid && String(x.rid) === String(live.rid)) || (x.bv === live.bv && (x.page || 1) === (Number(live.page) || 1)));
  const target = row || { rid:String(live.rid || ""), bv:live.bv, page:live.page || 1 };
  await ciListSoftDel(target);
}
function ciFavCardHtml(x){
  const cover = x.cover ? `<img src="${esc(x.cover)}" width="320" height="180" loading="lazy" referrerpolicy="no-referrer" alt="${esc(x.t)}" onerror="this.style.display='none'">` : "";
  const dur = ciFmtDur(x.dur);
  return `<div class="ci-fav-card" data-frid="${esc(x.rid)}">
    <div class="ci-fav-thumb" style="${x.cover ? "" : ciPosterStyle(x.bv)}">${cover}<span>${x.cover ? "" : "🎬"}</span>${dur ? `<i>${esc(dur)}</i>` : ""}</div>
    <div class="ci-fav-body">
      <b title="${esc(x.t)}">${esc(x.t)}</b>
      <button type="button" class="ci-title-edit" data-ci-edit-title="fav" data-frid="${esc(x.rid)}" title="给这部片改个好认的标题" aria-label="改标题">✎</button>
      <div class="ci-fav-meta">${esc(x.by || "某成员")} 收藏${x.at ? " · " + esc(ciDate(x.at)) : ""} · ${esc(x.bv)}${(x.page || 1) > 1 ? " · P" + (x.page || 1) : ""}</div>
      <div class="ci-fav-acts">
        <button type="button" class="ci-fav-add" data-ci-fav-add="${esc(x.rid)}" title="加入共享片单（不会自动播放）">＋ 加入片单</button>
        ${!x.cover ? `<button type="button" data-ci-fav-refetch="${esc(x.rid)}" title="重新抓取封面标题">🔄</button>` : ""}
        <button type="button" class="ci-fav-rm" data-ci-fav-rm="${esc(x.rid)}" title="从收藏移除">✕</button>
      </div>
    </div>
  </div>`;
}
function ciBindFavActions(root){
  if (!root) return;
  root.querySelectorAll("[data-ci-fav-add]").forEach(b => b.onclick = async () => {
    const f = (ciFav || []).find(x => String(x.rid) === String(b.dataset.ciFavAdd));
    if (!f) return;
    b.disabled = true;
    const row = await ciAddToList(f, {});
    b.disabled = false;
    if (row) toast("已从收藏加入片单，点「开始放映」才开场");
  });
  root.querySelectorAll("[data-ci-fav-rm]").forEach(b => b.onclick = async () => {
    if (b.disabled) return; b.disabled = true;
    await ciFavDel(b.dataset.ciFavRm);
  });
  root.querySelectorAll('[data-ci-edit-title="fav"]').forEach(b => b.onclick = () => ciEditTitle("fav", b.dataset.frid));
  root.querySelectorAll("[data-ci-fav-refetch]").forEach(b => b.onclick = async () => {
    const f = (ciFav || []).find(x => String(x.rid) === String(b.dataset.ciFavRefetch));
    if (!f) return;
    b.disabled = true; b.textContent = "…";
    ciMetaCache = {};
    const meta = await ciFetchMeta(f.bv, f.page || 1, true);
    if (meta){ if (meta.title) f.t = meta.title; if (meta.cover) f.cover = meta.cover; if (meta.dur) f.dur = meta.dur; await ciPersistFavRow(f); ciSend("fav", { action:"update", rid:f.rid }); ciPaintListSlots(); toast(meta.cover || meta.title ? "已更新封面与标题" : "这个视频暂时抓不到元数据"); }
    else { b.disabled = false; b.textContent = "🔄"; toast("抓取失败，可能是 B 站风控或网络限制，稍后再试"); }
  });
}
async function ciFavAddFromItem(item, opts){
  if (!me || !item || !item.bv) return null;
  ciMarkActive();
  opts = opts || {};
  const old = ciFavFind(item.bv, item.page);
  if (old){ if (!opts.silent) toast("已在收藏区：《" + old.t + "》"); return old; }
  const it = Object.assign({}, item);
  if (!it.cover || !it.dur){
    if (opts.onStatus) try{ opts.onStatus("正在抓取 B 站封面与标题…"); }catch(e){}
    const meta = await ciFetchMeta(it.bv, it.page || 1);
    if (meta){
      if (meta.title) it.t = meta.title;
      if (meta.cover) it.cover = meta.cover;
      if (meta.dur) it.dur = meta.dur;
      if (meta.author) it.a = meta.author;
    }
  }
  const payload = { bv:it.bv, page:it.page || 1, t:it.t || ("B站视频 · " + it.bv), a:it.a || "哔哩哔哩", cover:ciNormCover(it.cover || ""), dur:Math.max(0, Number(it.dur) || 0), by:me.username || "某成员", uid:String(me.id), at:Date.now() };
  let rid = "";
  try{
    const r = await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_FAV_KIND, body:JSON.stringify(payload), status:"open" }).select("id"), 8000);
    if (r && r.error) throw r.error;
    rid = String((r && r.data && r.data[0] && r.data[0].id) || "");
  }catch(e){
    if (!opts.silent) toast("收藏失败，请稍后重试");
    return null;
  }
  if (!rid) rid = "local-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  ciListMut++;
  const row = Object.assign({ rid }, payload);
  if (!ciFavFind(row.bv, row.page)) ciFav.unshift(row);
  ciFavReady = true; ciFavBroken = false;
  ciSend("fav", { action:"add", rid, bv:row.bv });
  if (!opts.silent) toast(payload.cover ? "已收藏，封面与标题已抓取" : "已加入收藏区（暂未抓到封面，可点 🔄 重试）");
  ciPaintListSlots();
  return row;
}
async function ciFavDel(rid){
  if (!me || !rid) return false;
  const row = (ciFav || []).find(x => String(x.rid) === String(rid));
  if (!row) return false;
  const marker = { rid:String(row.rid), bv:row.bv, page:row.page || 1, by:me.username || "某成员", uid:String(me.id), at:Date.now() };
  ciListMut++;
  ciFavDelList.unshift(marker);
  ciFav = ciFav.filter(x => String(x.rid) !== String(rid));
  ciPaintListSlots();
  // 先落库再广播，避免别人收到广播后抢在落库前拉到旧收藏又出现
  // v70.8：同片单——自己的收藏先直接删行，删不掉再写 xz_cinema_favdel 标记
  let ok = (String(row.uid || "") === String(me.id)) ? await ciHardDelRow(CI_FAV_KIND, row.rid) : false;
  if (!ok) ok = await ciWriteDelMarker(CI_FAV_DEL_KIND, marker);
  if (ok){
    ciSend("fav", { action:"del", rid:marker.rid, bv:marker.bv, page:marker.page });
    toast("已从收藏移除");
    return true;
  }
  ciListMut++;
  ciFavDelList = (ciFavDelList || []).filter(d => String(d.rid || "") !== String(row.rid));
  if (!ciFav.some(x => String(x.rid) === String(row.rid))) ciFav.unshift(row);
  ciPaintListSlots();
  toast("没能删掉：" + (ciErrText(ciLastDelErr) || "移除记录没写进服务器（网络或权限）") + "，请稍后再试");
  return false;
}
function ciListCardHtml(x){
  const mine = me && String(x.uid) === String(me.id);
  const cover = x.cover ? `<img src="${esc(x.cover)}" width="320" height="180" loading="lazy" referrerpolicy="no-referrer" alt="${esc(x.t)}" onerror="this.style.display='none'">` : "";
  const dur = ciFmtDur(x.dur);
  return `<div class="ci-card" data-rid="${esc(x.rid)}">
    <div class="ci-cover" style="${x.cover ? "" : ciPosterStyle(x.bv)}">${cover}<span>${x.cover ? "" : "🎬"}</span><b>${dur ? esc(dur) : ((x.page || 1) > 1 ? "P" + (x.page || 1) : "B站")}</b></div>
    <div class="ci-card-t"><b title="${esc(x.t)}">${esc(x.t)}</b><button type="button" class="ci-title-edit" data-ci-edit-title="list" data-rid="${esc(x.rid)}" title="给这部片改个好认的标题" aria-label="改标题">✎</button><span>${esc(x.by || "某成员")} 添加${x.at ? " · " + esc(ciDate(x.at)) : ""} · ${esc(String(x.bv))}</span></div>
    <div class="ci-card-act"><button type="button" class="ci-play-item" data-rid="${esc(x.rid)}" title="由你开始放映，全场同步观看">▶ 开始放映</button><button type="button" class="ci-fav-btn" data-fav-add="${esc(x.rid)}" title="收藏（抓取封面标题）">☆</button><button type="button" class="ci-del-item" data-rid="${esc(x.rid)}" title="从片单删除（所有人可删）">✕</button></div>
  </div>`;
}
function ciBindListActions(root){
  if (!root) return;
  root.querySelectorAll(".ci-play-item").forEach(b => b.onclick = () => {
    const it = ciList.find(x => String(x.rid) === String(b.dataset.rid));
    if (it) ciStartShow(it, {});
  });
  root.querySelectorAll("[data-fav-add]").forEach(b => b.onclick = async () => {
    const it = ciList.find(x => String(x.rid) === String(b.dataset.favAdd));
    if (!it) return;
    b.disabled = true;
    await ciFavAddFromItem(it, {});
    b.disabled = false;
  });
  root.querySelectorAll(".ci-del-item").forEach(b => b.onclick = async () => {
    if (b.disabled) return; b.disabled = true;
    await ciListDel(b.dataset.rid);
  });
  root.querySelectorAll('[data-ci-edit-title="list"]').forEach(b => b.onclick = () => ciEditTitle("list", b.dataset.rid));
}
function ciPaintListSlots(){
  document.querySelectorAll("[data-ci-list-n]").forEach(el => { el.textContent = String((ciList || []).length); });
  document.querySelectorAll("[data-ci-fav-n]").forEach(el => { el.textContent = String((ciFav || []).length); });
  const lobby = document.getElementById("ciLobbyList");
  if (lobby){
    if (!ciListReady && !ciList.length) lobby.innerHTML = `<div class="ci-empty">片单同步中… <button type="button" class="ci-retry" data-ci-retry="1">没出来？点这重试</button></div>`;
    else if (ciListBroken && !ciList.length) lobby.innerHTML = `<div class="ci-empty">片单读取失败（网络不稳） <button type="button" class="ci-retry" data-ci-retry="1">重试</button></div>`;
    else if (!ciList.length) lobby.innerHTML = `<div class="ci-empty">片单还是空的，贴第一条 B 站链接加入吧（不会自动播放）。</div>`;
    else { lobby.innerHTML = ciList.slice(0, 6).map(ciListCardHtml).join(""); ciBindListActions(lobby); }
    lobby.querySelectorAll("[data-ci-retry]").forEach(b => b.onclick = () => { b.disabled = true; ciListFetch(true); setTimeout(() => { b.disabled = false; }, 2500); });
  }
  const lq = String(ciLibFilterQ || "").trim().toLowerCase();
  const listView = lq ? ciList.filter(x => ((x.t || "") + " " + (x.bv || "") + " " + (x.by || "")).toLowerCase().indexOf(lq) >= 0) : ciList;
  const lfN = document.getElementById("ciLibFilterN"); if (lfN) lfN.textContent = lq ? (listView.length + " / " + ciList.length + " 条") : "";
  const full = document.getElementById("ciLibList");
  if (full){
    if (ciListBroken && !ciListReady) full.innerHTML = `<div class="ci-empty">片单读取失败，多半是网络不稳。 <button type="button" class="ci-retry" data-ci-retry="1">重试</button></div>`;
    else if (!ciList.length) full.innerHTML = `<div class="ci-empty">还没有影片，先贴一条 B 站链接加入片单吧。加入后不会自动播放，点「▶ 开始放映」才开场。</div>`;
    else if (!listView.length) full.innerHTML = `<div class="ci-empty">没有匹配「${esc(ciLibFilterQ)}」的影片。</div>`;
    else { full.innerHTML = listView.map(ciListCardHtml).join(""); ciBindListActions(full); }
    full.querySelectorAll("[data-ci-retry]").forEach(b => b.onclick = () => { b.disabled = true; ciListFetch(true); setTimeout(() => { b.disabled = false; }, 2500); });
  }
  const fq = String(ciFavFilterQ || "").trim().toLowerCase();
  const favView = fq ? ciFav.filter(x => ((x.t || "") + " " + (x.bv || "") + " " + (x.by || "")).toLowerCase().indexOf(fq) >= 0) : ciFav;
  const ffN = document.getElementById("ciFavFilterN"); if (ffN) ffN.textContent = fq ? (favView.length + " / " + ciFav.length + " 条") : "";
  const favGrid = document.getElementById("ciFavGrid");
  if (favGrid){
    if (ciFavBroken && !ciFavReady) favGrid.innerHTML = `<div class="ci-empty">收藏读取失败，多半是网络不稳。 <button type="button" class="ci-retry" data-ci-retry="1">重试</button></div>`;
    else if (!ciFav.length) favGrid.innerHTML = `<div class="ci-empty">收藏区还是空的。贴一条 B 站链接收藏，自动抓取封面和标题；之后随时可加入片单。</div>`;
    else if (!favView.length) favGrid.innerHTML = `<div class="ci-empty">没有匹配「${esc(ciFavFilterQ)}」的收藏。</div>`;
    else { favGrid.innerHTML = favView.map(ciFavCardHtml).join(""); ciBindFavActions(favGrid); }
    favGrid.querySelectorAll("[data-ci-retry]").forEach(b => b.onclick = () => { b.disabled = true; ciListFetch(true); setTimeout(() => { b.disabled = false; }, 2500); });
  }
  ciPaintSideList();
}

/* ---------- 实时弹幕 ---------- */
/* v55：影厅弹幕本机屏蔽 + 快捷表情 + 房间连接状态 */
let ciChatMuted = false;
try{ ciChatMuted = localStorage.getItem("ciChatMuted") === "1"; }catch(e){}
let ciChatNoEmoji = false;
try{ ciChatNoEmoji = localStorage.getItem("ciChatNoEmoji") === "1"; }catch(e){}
function ciChatIsEmojiOnly(text){
  const s = String(text || "");
  const stripped = s.replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, "").replace(/[\s\p{P}\p{S}]/gu, "");
  return stripped.length === 0;
}
function ciChatEmojiToggle(){
  ciChatNoEmoji = !ciChatNoEmoji;
  try{ localStorage.setItem("ciChatNoEmoji", ciChatNoEmoji ? "1" : "0"); }catch(e){}
  ciPaintChat();
  toast(ciChatNoEmoji ? "😵 已隐藏纯表情弹幕（文字弹幕保留）" : "😆 已恢复纯表情弹幕");
}
function ciChatMuteApply(){
  const btn = document.getElementById("ciChatMute");
  if (btn){ btn.textContent = ciChatMuted ? "💬 显示" : "🙈 屏蔽"; btn.classList.toggle("on", !!ciChatMuted); }
  ciPaintChat();
}
function ciChatMuteToggle(){
  ciChatMuted = !ciChatMuted;
  try{ localStorage.setItem("ciChatMuted", ciChatMuted ? "1" : "0"); }catch(e){}
  ciChatMuteApply();
  toast(ciChatMuted ? "🙈 已屏蔽本场弹幕（仅本机隐藏，可随时恢复）" : "💬 已恢复显示弹幕");
}
function ciQuickEmoji(em){
  const inp = document.getElementById("ciChatInput");
  if (!inp) return;
  inp.value = (inp.value || "") + em;
  try{ inp.focus(); }catch(e){}
}
let ciChatHistorySid = "";
async function ciChatLoadHistory(sid, force){
  sid = String(sid || "");
  if (!me || !sid || (!force && ciChatHistorySid === sid)) return false;
  try{
    const r = await muTimeout(sb.from("requests").select("id,user_id,body,created_at").eq("kind", CI_CHAT_KIND).order("created_at", { ascending:false }).limit(120), 8000);
    if (!r || r.error || !Array.isArray(r.data)) throw (r && r.error) || new Error("chat history fail");
    const live = ciLiveOf();
    if (!live || String(live.sid) !== sid) return false;
    const rows = r.data.slice().reverse();
    const map = new Map();
    rows.forEach(row => {
      let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
      if (!o || !o.mid || !o.text) return;
      if (o.sid && String(o.sid) !== sid) return;
      map.set(String(o.mid), { mid:String(o.mid), uid:String(o.uid || row.user_id || ""), name:o.name || "某成员", text:String(o.text).slice(0, 120), at:Number(o.at) || Date.parse(row.created_at) || Date.now() });
    });
    ciChat.forEach(x => map.set(String(x.mid), x));
    const merged = Array.from(map.values()).sort((a, b) => (a.at || 0) - (b.at || 0)).slice(-160);
    ciChat = merged;
    ciChatHistorySid = sid;
    ciPaintChat();
    return true;
  }catch(e){ return false; }
}
function ciHandleChat(m){
  if (!m || !m.mid || !m.text) return;
  if (!ciStageActive()) return;
  const liveC = (typeof ciLiveOf === "function") ? ciLiveOf() : null;
  if (liveC && m.sid && String(m.sid) !== String(liveC.sid)) return;
  if (ciChatMuted) return;
  if (ciChat.some(x => x.mid === String(m.mid))) return;
  ciChat.push({ mid:String(m.mid), uid:String(m.uid || ""), name:m.name || "某成员", text:String(m.text).slice(0, 120), at:Number(m.at) || Date.now() });
  if (ciChat.length > 160) ciChat = ciChat.slice(-160);
  ciChatUnread++;
  ciPaintChat();
}
function ciSendChat(text){
  if (!me) return;
  const t = String(text || "").trim().slice(0, 120);
  if (!t) return;
  if (ciChatMuted){ ciChatMuted = false; try{ localStorage.setItem("ciChatMuted", "0"); }catch(e){} }
  const live = (typeof ciLiveOf === "function") ? ciLiveOf() : null;
  const msg = { mid:String(me.id) + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 5), uid:String(me.id), sid:live ? String(live.sid) : "", name:me.username || "我", text:t, at:Date.now() };
  ciChat.push(msg);
  if (ciChat.length > 160) ciChat = ciChat.slice(-160);
  ciSend("chat", msg);
  ciPaintChat();
  // v54：弹幕落库，断线/收起重开/新成员加入时能补拉最近记录
  try{
    if (live) muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_CHAT_KIND, body:JSON.stringify(msg), status:"open" }), 8000).catch(() => {});
  }catch(e){}
}
function ciPaintChat(){
  const list = document.getElementById("ciChatList"); if (!list) return;
  const cnt = document.getElementById("ciChatCnt");
  const muteBtn = document.getElementById("ciChatMute");
  if (muteBtn){ muteBtn.textContent = ciChatMuted ? "💬 显示" : "🙈 屏蔽"; muteBtn.classList.toggle("on", !!ciChatMuted); }
  const emojiBtn = document.getElementById("ciEmojiFilter");
  if (emojiBtn){ emojiBtn.textContent = ciChatNoEmoji ? "😵 表情已隐" : "😆 表情"; emojiBtn.classList.toggle("on", !!ciChatNoEmoji); }
  if (ciChatMuted){
    if (cnt) cnt.textContent = "已屏蔽";
    list.innerHTML = `<div class="ci-chat-muted-note">🙈 弹幕已屏蔽<br><small>仅本机隐藏，不影响其他人；点右上角「显示」恢复</small></div>`;
    return;
  }
  const visible = ciChat.filter(m => !ciChatNoEmoji || !ciChatIsEmojiOnly(m.text));
  if (cnt) cnt.textContent = visible.length + " 条" + (ciChatNoEmoji && visible.length !== ciChat.length ? ` / ${ciChat.length}` : "");
  if (!visible.length){ list.innerHTML = `<div class="ci-chat-empty">${ciChatNoEmoji ? "纯表情弹幕已隐藏<br>发一条文字弹幕，和大家一起看吧" : "影厅里还没有弹幕<br>发一条，和大家一起看吧"}</div>`; return; }
  const nearBottom = list.scrollHeight - list.scrollTop - list.clientHeight < 80;
  list.innerHTML = visible.map(m => `<div class="ci-msg${me && String(m.uid) === String(me.id) ? " mine" : ""}"><b>${esc(m.name || "某成员")}</b><span>${esc(m.text)}</span></div>`).join("");
  if (nearBottom) list.scrollTop = list.scrollHeight;
}

/* ---------- 同步状态锚点与写入（任意成员都能控制） ---------- */
function ciTargetPos(st){
  if (!st) return 0;
  const base = Math.max(0, Number(st.pos) || 0);
  if (st.state === "pause") return base;
  if (ciAnchor && ciAnchor.sid === st.sid && Number(ciAnchor.rev) === Number(st.rev)){
    return Math.max(0, ciAnchor.pos + (Date.now() - ciAnchor.t) / 1000);
  }
  return Math.max(0, base + (Date.now() - (Number(st.at) || Date.now())) / 1000);
}
function ciEstPos(){ return ciTargetPos(ciLive); }
function ciWrite(st){
  const body = JSON.stringify(st);
  return (async () => {
    if (!me) return;
    const upd = async (id) => {
      const r = await sb.from("requests").update({ body }).eq("id", id).select("id");
      if (r && r.error) throw r.error;
      if (!r || !Array.isArray(r.data) || !r.data.length) return false; // 行不存在/被清掉：交给调用方换行
      return true;
    };
    if (ciLiveRowId){
      if (await upd(ciLiveRowId)) return;
      ciLiveRowId = 0;
    }
    const rr = await sb.from("requests").select("id").eq("kind", CI_LIVE_KIND).order("created_at", { ascending:false }).limit(1);
    if (rr && rr.error) throw rr.error;
    if (rr && rr.data && rr.data[0]){
      ciLiveRowId = rr.data[0].id;
      if (await upd(ciLiveRowId)) return;
      ciLiveRowId = 0;
    }
    const ir = await sb.from("requests").insert({ user_id:me.id, kind:CI_LIVE_KIND, body, status:"open" }).select("id");
    if (ir && ir.error) throw ir.error;
    if (ir && ir.data && ir.data[0]) ciLiveRowId = ir.data[0].id;
  })();
}
let ciPubErrAt = 0;
function ciPubFailNotice(st, e){
  const now = Date.now(); if (now - ciPubErrAt < 3000) return; ciPubErrAt = now;
  const why = ciErrText(e);
  try{
    if (st && st.state === "stop") toast("⚠ 结束没写进服务器" + (why ? "（" + why + "）" : "") + "，刷新后可能又回到放映中");
    else toast("⚠ 放映状态没同步到服务器" + (why ? "（" + why + "）" : ""));
  }catch(_e){}
}
function ciPublish(state, pos, extra){
  const base = ciLive;
  if (!me || !base || !base.bv) return null;
  ciMarkActive();
  const sid = base.sid || ciSid;
  if (!sid) return null;
  ciRev = Math.max(Date.now(), ciRev + 1, Number(base.rev || 0) + 1);
  const ownerUid = String(base.ownerUid || base.uid || me.id);
  const ownerBy = base.ownerBy || base.by || me.username || "某成员";
  const st = Object.assign({
    sid:sid, rev:ciRev, state:state, bv:base.bv, page:base.page || 1, rid:base.rid || "",
    t:base.t || ("B站视频 · " + base.bv), a:base.a || "哔哩哔哩", cover:base.cover || "", dur:Math.max(0, Number(base.dur) || 0),
    pos:Math.max(0, Number(pos) || 0), at:Date.now(), by:me.username || "某成员", ctrlBy:me.username || "某成员",
    uid:ownerUid, ownerUid:ownerUid, ownerBy:ownerBy, ctrlUid:String(me.id)
  }, extra || {});
  ciLive = st; ciLiveLastBody = st.sid + "|" + st.rev;
  ciAnchor = { sid:st.sid, rev:st.rev, pos:st.pos, t:Date.now() };
  ciBroadcastLive(st); ciTrack(true); ciPaintNow();
  try{ ciRenderGlobalBar(); }catch(e){}
  if (ciStageActive() && st.state !== "stop") ciStagePaint(st, true, { force: !!(extra && (extra.seek || extra.forceResync)) });
  ciPubChain = ciPubChain.then(async () => {
    if (!me) return;
    let lastErr = null;
    try{
      await muTimeout(ciWrite(st), 9000);
    }catch(e){
      lastErr = e; ciLiveRowId = 0;
      if (ciLive && ciLive.sid === st.sid && ciLive.rev === st.rev){
        try{
          await new Promise(res => setTimeout(res, 600));
          if (me && ciLive && ciLive.sid === st.sid && ciLive.rev === st.rev){ await muTimeout(ciWrite(st), 9000); lastErr = null; }
        }catch(e2){ ciLiveRowId = 0; lastErr = e2 || lastErr; }
      }
    }
    if (lastErr) ciPubFailNotice(st, lastErr);
  }).catch(() => { ciLiveRowId = 0; });
  return st;
}
function ciStartShow(item, opts){
  if (!me) return toast("请先登录");
  if (!item || !item.bv) return;
  opts = opts || {};
  ciRole = "lead"; ciFollow = true;
  ciSid = String(me.id) + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
  ciClosedSid = ""; ciBlocked = false; ciNotifiedSid = ciSid; ciSeenSid = ciSid; ciFinishingSid = "";
  ciRev = Math.max(Date.now(), ciRev + 1);
  const page = Math.max(1, parseInt(item.page, 10) || 1);
  const by = me.username || "某成员";
  const startPos = Math.max(0, Number(opts.pos) || 0);
  const st = {
    sid:ciSid, rev:ciRev, state:"play", bv:item.bv, page:page, rid:item.rid || "",
    t:item.t || ("B站视频 · " + item.bv), a:item.a || "哔哩哔哩", cover:ciNormCover(item.cover || ""), dur:Math.max(0, Number(item.dur) || 0),
    pos:startPos, at:Date.now(), by:by, ctrlBy:by, uid:String(me.id), ownerUid:String(me.id), ownerBy:by, ctrlUid:String(me.id)
  };
  ciLive = st; ciLiveLastBody = st.sid + "|" + st.rev;
  ciAnchor = { sid:st.sid, rev:st.rev, pos:startPos, t:Date.now() };
  ciChat = []; ciChatUnread = 0; ciChatHistorySid = "";
  try{ localStorage.removeItem("ciLastWatch"); }catch(e){}
  // 有人开始放视频：本机音乐立刻停；若本机是音乐发起人，同时广播停止，让所有人的音乐一起结束
  ciStopMusicForCinema(st);
  ciOpenStage(st, true, { force:true });
  ciPublish("play", startPos);
  ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
  setTimeout(() => { try{ const s = document.getElementById("ciInlineSlot"); if (s && s.classList.contains("on")) s.scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){} }, 40);
  toast((startPos > 0 ? ("▶ 从 " + ciFmtClock(startPos) + " 继续放映：" ) : "🎬 开始放映：") + "《" + st.t + "》" + (startPos > 0 ? "" : " · 全场同步开始 · 音乐已自动暂停"));
  if (!st.dur || !st.cover){
    ciHydrateItem(st, "live").then(() => {
      const lv = ciLiveOf();
      if (!lv || lv.sid !== st.sid) return;
      if (lv.cover || lv.dur){
        lv.cover = lv.cover || st.cover; lv.dur = lv.dur || st.dur;
        ciLive = lv;
        try{ ciWrite(lv); }catch(e){}
        ciBroadcastLive(lv);
        if (ciStageActive()) ciStagePaint(lv, true, {});
        ciGlobalTick();
      }
    }).catch(() => {});
  }
}
function ciControl(kind, value){
  const live = ciLiveOf();
  if (!me || !live) return;
  if (!ciSid) ciSid = live.sid;
  if (kind === "pause"){
    if (live.state === "pause") return;
    ciPublish("pause", ciEstPos(), {});
    toast("⏸ 已暂停，全场同步");
  } else if (kind === "play"){
    if (live.state !== "pause") return;
    const pos = Math.max(0, Number(live.pos) || 0);
    ciPublish("play", pos, { forceResync:true });
    toast("▶ 继续放映，全场同步");
  } else if (kind === "seek"){
    const p = Math.max(0, Number(value) || 0);
    ciPublish(live.state === "pause" ? "pause" : "play", p, { seek:true, forceResync:true });
    toast("已跳转到 " + ciFmtClock(p) + "，全场同步");
  } else if (kind === "recal"){
    ciPublish(live.state === "pause" ? "pause" : "play", ciEstPos(), { seek:true, forceResync:true });
    toast("🔁 已校准全场进度");
  }
}
function ciPauseShow(){ ciControl("pause"); }
function ciResumeShow(){ ciControl("play"); }
function ciRecalibrateShow(){ ciControl("recal"); }
function ciMarkClosedSid(sid){
  if (!sid) return;
  try{ localStorage.setItem("ciClosedSid", String(sid) + "|" + Date.now()); }catch(e){}
}
function ciIsClosedSid(sid){
  if (!sid) return false;
  if (sid === ciClosedSid) return true;
  try{ if (String(localStorage.getItem("ciClosedSid") || "").split("|")[0] === String(sid)) return true; }catch(e){}
  return false;
}
function ciEndShow(auto){
  const live = ciLiveOf();
  if (!me) return;
  ciMarkActive();
  if (!live){
    // 兜底：本地已经丢掉了 live 状态但播放器还开着——至少把播放器关掉，不让「结束」点不动
    try{ if (typeof ciStageActive === "function" && ciStageActive()) ciStageCloseUi(); }catch(e){}
    try{ ciRenderGlobalBar(); }catch(e){}
    return;
  }
  const sid = live.sid;
  if (auto){
    if (ciFinishingSid === sid) return;
    ciFinishingSid = sid;
  }
  const endPos = ciEstPos();
  ciSid = sid;
  if (auto) ciRemovePlaylistForLive(live, true).catch(() => {});
  else ciSaveWatch(live, endPos);
  ciPublish("stop", 0, { auto:!!auto });
  ciClosedSid = sid;
  ciMarkClosedSid(sid);
  ciLive = null; ciRole = "idle"; ciSid = "";
  ciAnchor = { sid:"", rev:0, pos:0, t:0 };
  ciStageCloseUi();
  ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
  try{ if (typeof ciPaintResume === "function") ciPaintResume(); }catch(e){}
  try{ if (typeof muLiveRenderBanner === "function") muLiveRenderBanner(); }catch(e){}
  if (auto){
    ciClearWatch(live.bv, live.page);
    ciListRemoveLocalBy(live, null);
  }
  toast(auto ? "🎬 放映结束，已自动从片单移除" : "放映结束");
  if (auto && ciAutoNextOn()){
    setTimeout(() => {
      if (!me || ciLiveOf()) return;
      const next = (ciList || [])[0];
      if (next){ toast("⏭ 自动连播下一部：《" + (next.t || next.bv) + "》"); ciStartShow(next, {}); }
    }, 420);
  }
}
function ciLeaveShow(){
  if (ciRole === "follow"){
    ciFollow = false;
    ciRole = "idle";
  }
  // 发起人/观看者收起画面都不结束放映；发起人身份保留，只是把播放器收起来
  ciStageCloseUi();
  ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
  try{ if (typeof ciPaintResume === "function") ciPaintResume(); }catch(e){}
  toast("已收起播放画面，可在顶部横幅或「现在放映」重新进入；放映仍在继续");
}
function ciJoinShow(){
  const live = ciLiveOf();
  if (!me || !live){ ciPoll(); return toast("当前没有正在进行的放映"); }
  ciFollow = true; ciBlocked = false;
  if (!ciSid) ciSid = live.sid;
  const owner = String(live.ownerUid || live.uid) === String(me.id);
  ciRole = owner ? "lead" : "follow";
  if (tab !== "cinema"){
    goTab("cinema");
    setTimeout(() => { const l = ciLiveOf(); if (l) ciJoinShow(); else { ciPaintNow(); } }, 70);
    return;
  }
  const h = document.getElementById("ciStage");
  const already = !!(h && h.classList.contains("on") && ciUiSid === String(live.sid));
  if (already){ ciPositionStage(); }
  else ciOpenStage(live, owner, { force:true });
  ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
  setTimeout(() => { try{ const s = document.getElementById("ciInlineSlot"); if (s && s.classList.contains("on")) s.scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){} }, 40);
}
function ciNextItem(){
  const cur = ciLiveOf();
  if (!cur) return;
  let idx = (ciList || []).findIndex(x => x.bv === cur.bv && (x.page || 1) === (cur.page || 1));
  let next = null;
  if (ciList && ciList.length > 1) next = ciList[(idx + 1 + ciList.length) % ciList.length];
  if (!next || (next.bv === cur.bv && (next.page || 1) === (cur.page || 1))){
    if (idx < 0 && ciList.length) next = ciList[0]; else { toast("片单里只有这一部，先加点别的吧"); return; }
  }
  ciStartShow(next, {});
}

/* ---------- 放映厅舞台 UI ---------- */
function ciToggleFullscreen(){
  const el = document.querySelector("#ciStage .ci-theater") || document.getElementById("ciStage");
  if (!el) return;
  try{
    if (document.fullscreenElement || document.webkitFullscreenElement){
      const ex = document.exitFullscreen || document.webkitExitFullscreen;
      if (ex) ex.call(document);
    } else {
      const rq = el.requestFullscreen || el.webkitRequestFullscreen;
      if (rq){ const p = rq.call(el); if (p && p.catch) p.catch(() => toast("全屏被浏览器拦截了")); }
      else toast("当前浏览器不支持全屏");
    }
  }catch(e){ toast("全屏切换失败"); }
}
function ciHookKeys(){
  if (ciKeysHooked) return;
  ciKeysHooked = true;
  window.addEventListener("keydown", (e) => {
    if (!ciStageActive() || !me) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target || {};
    const tag = String(t.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || t.isContentEditable) return;
    if (e.key === "Escape" && ciImmersiveOn()){ e.preventDefault(); ciImmersiveSet(false); return; }
    const live = ciLiveOf();
    if (!live) return;
    if (e.code === "Space"){ e.preventDefault(); if (live.state === "pause") ciResumeShow(); else ciPauseShow(); }
    else if (e.key === "ArrowLeft"){ e.preventDefault(); ciControl("seek", Math.max(0, ciEstPos() - 10)); }
    else if (e.key === "ArrowRight"){ e.preventDefault(); ciControl("seek", ciEstPos() + 10); }
    else if (e.key === "f" || e.key === "F"){ e.preventDefault(); ciToggleFullscreen(); }
    else if (e.key === "n" || e.key === "N"){ e.preventDefault(); ciNextItem(); }
  });
}
function ciStageActive(){ const h = document.getElementById("ciStage"); return !!(h && h.classList.contains("on")); }
function ciStageEl(){ let h = document.getElementById("ciStage"); if (!h){ h = document.createElement("div"); h.id = "ciStage"; h.className = "ci-stage"; document.body.appendChild(h); } return h; }
function ciFrameBlank(frame){
  if (!frame) return;
  frame.dataset.src = "about:blank"; frame.dataset.loaded = "";
  try{ frame.onload = null; frame.src = "about:blank"; }catch(e){}
  try{ ciFailShow(false); }catch(e){}
  const w = document.getElementById("ciWaitMask"); if (w) w.classList.remove("on");
}
/* v55：播放器加载失败占位（超时/错误时给重试、切换引擎、去原页） */
function ciFailShow(on){
  const el = document.getElementById("ciLoadFail"); if (!el) return;
  el.classList.toggle("on", !!on);
  if (on){ const w = document.getElementById("ciWaitMask"); if (w) w.classList.remove("on"); }
}
function ciFailRetry(){
  const lv = ciLiveOf(); if (!lv) return;
  ciFailShow(false);
  const frame = document.getElementById("ciFrame");
  if (frame){ frame.dataset.src = ""; frame.dataset.loaded = ""; try{ frame.src = "about:blank"; }catch(e){} }
  ciLoadFrame(ciTargetPos(lv), true);
}
function ciLoadFrame(pos, showWait){
  const frame = document.getElementById("ciFrame"); if (!frame) return;
  try{ ciFailShow(false); }catch(e){}
  const src = ciEmbed(ciUiBv, ciUiPage, pos);
  frame.dataset.src = src; frame.dataset.loaded = "";
  const wait = document.getElementById("ciWaitMask");
  if (wait){ if (showWait && !ciUiPaused) wait.classList.add("on"); else wait.classList.remove("on"); }
  clearTimeout(ciUiLoadTimer);
  frame.onload = function(){
    if (frame.dataset.src !== src) return;
    frame.dataset.loaded = "1";
    try{ ciFailShow(false); }catch(e){}
    if (!ciUiPaused){ const w = document.getElementById("ciWaitMask"); if (w) w.classList.remove("on"); }
  };
  try{ frame.src = src; }catch(e){}
  ciUiLoadTimer = setTimeout(() => {
    if (frame.dataset.src === src && !frame.dataset.loaded && !ciUiPaused){
      const w = document.getElementById("ciWaitMask"); if (w) w.classList.remove("on");
      try{ ciFailShow(true); }catch(e){}
    }
  }, 9500);
}
function ciStageTick(){
  if (!ciStageActive()) return;
  const live = ciLiveOf();
  if (!live) return;
  const connEl = document.getElementById("ciStageConn");
  if (connEl){
    const ok = !!(typeof ciChannelReady !== "undefined" && ciChannelReady && ciChannel && ciChannel.state === "joined");
    const tx = ok ? "● 同步在线" : "◌ 正在重连…";
    if (connEl.textContent !== tx) connEl.textContent = tx;
    connEl.classList.toggle("off", !ok);
  }
  const pos = ciTargetPos(live);
  const el = document.getElementById("ciClock");
  if (el) el.textContent = ciFmtClock(pos);
  const slider = document.getElementById("ciSeek");
  if (slider && document.activeElement !== slider){
    const max = Math.max(1, Math.round(Number(live.dur) || 3600));
    slider.max = String(max);
    slider.value = String(Math.min(max, Math.round(pos)));
    const lab = document.getElementById("ciSeekT");
    if (lab) lab.textContent = ciFmtClock(pos) + " / " + (live.dur ? ciFmtClock(live.dur) : "时长未知");
  }
  const sub = document.getElementById("ciStageSub");
  if (sub){
    const p = live.page || 1;
    sub.textContent = (live.ownerBy || live.by || "某成员") + " 发起 · 由 " + (live.ctrlBy || live.by || "某成员") + " 控制 · " + (live.state === "pause" ? "暂停中" : "同步放映中") + (p > 1 ? " · P" + p : "") + " · " + (biliEngine === "hd" ? "720P 画面（仅静音）" : "可调音量（360P）");
  }
  if (live.state === "play" && pos > 1 && Date.now() - ciWatchLast > 1200 && !(live.dur > 0 && pos >= live.dur - 0.6)){
    ciWatchLast = Date.now();
    ciSaveWatch(live, pos);
  }
  if (live.state === "play" && live.dur > 0 && pos >= live.dur - 0.25){
    ciEndShow(true);
  }
}
function ciStageTickStart(){ if (ciStageTickT) return; ciStageTickT = setInterval(ciStageTick, 500); }
function ciStageTickStop(){ if (ciStageTickT){ clearInterval(ciStageTickT); ciStageTickT = null; } }
function ciStageCloseUi(){
  const h = document.getElementById("ciStage");
  if (h){ h.classList.remove("on", "ci-inline", "ci-dock", "ci-immersive"); h.innerHTML = ""; h.removeAttribute("data-sid"); h.removeAttribute("data-bv"); h.removeAttribute("data-page"); h.removeAttribute("data-mode"); h.style.left = ""; h.style.top = ""; h.style.width = ""; h.style.right = ""; h.style.bottom = ""; }
  document.documentElement.classList.remove("ci-lock", "ci-immersive-on");
  const slot = document.getElementById("ciInlineSlot"); if (slot){ slot.classList.remove("on"); slot.style.height = ""; }
  ciStageTickStop();
  ciUiSid = ""; ciUiBv = ""; ciUiPage = 0; ciUiPaused = false; ciUiHost = false;
  clearTimeout(ciUiLoadTimer); ciUiLoadTimer = null;
  try{ ciRenderGlobalBar(); }catch(e){}
}
function ciBindStageControls(host){
  const ctl = document.getElementById("ciCtl"); if (!ctl) return;
  const live = ciLiveOf(); if (!live) return;
  const state = live.state || "play";
  const pos = Math.round(ciTargetPos(live));
  const max = Math.max(1, Math.round(Number(live.dur) || 3600));
  ctl.innerHTML = `<div class="ci-ctl-row">
      <span class="ci-clock" id="ciClock">${ciFmtClock(pos)}</span>
      ${state === "pause" ? `<button type="button" class="ci-btn go" id="ciCtlResume">▶ 继续放映</button>` : `<button type="button" class="ci-btn" id="ciCtlPause">⏸ 暂停全场</button>`}
      <button type="button" class="ci-btn" id="ciCtlBack10" title="全场后退 10 秒">⏪ 10s</button>
      <button type="button" class="ci-btn" id="ciCtlFwd10" title="全场前进 10 秒">⏩ 10s</button>
      <div class="ci-seek"><input type="range" id="ciSeek" min="0" max="${max}" step="1" value="${Math.min(max, pos)}" aria-label="全场进度"><span class="ci-seek-t" id="ciSeekT">${ciFmtClock(pos)} / ${live.dur ? ciFmtClock(live.dur) : "时长未知"}</span></div>
      <button type="button" class="ci-btn" id="ciCtlRecal" title="把所有人重新对齐到当前进度">🔁 校准</button>
      <button type="button" class="ci-btn" id="ciCtlNext" title="下一部（N）">⏭ 下一部</button>
      <button type="button" class="ci-btn" id="ciCtlFull" title="全屏放映（F）">⛶ 全屏</button>
      <button type="button" class="ci-btn" id="ciCtlImm" title="影院模式：藏掉网页外框，只留画面、弹幕和片单（Esc 退出）">${ciImmersiveOn() ? "⤡ 退出影院" : "⤢ 影院模式"}</button>
      <span class="ci-engine-seg" role="group" aria-label="B站播放引擎"><button type="button" class="ci-engine-b${biliEngine==='vol'?' on':''}" data-ci-engine="vol" title="可调音量：官方外链播放器（音源 192K，画面 360P）">🔊 <i>可调音量</i></button><button type="button" class="ci-engine-b${biliEngine==='hd'?' on':''}" data-ci-engine="hd" title="720P 高清：免登录 720P 画面（移动源仅静音/系统音量）">🖼 <i>720P</i></button></span>
      <button type="button" class="ci-btn danger" id="ciCtlEnd">■ 结束放映</button>
    </div>
    <div class="ci-ctl-row ci-ctl-tips"><span class="ci-ctl-tip">👑 ${esc(live.ownerBy || live.by || "某成员")} 发起 · 由 ${esc(live.ctrlBy || live.by || "某成员")} 控制 · 任何人都能暂停 / 调进度，全场实时同步；放完自动移出片单</span><label class="ci-auto-ck" title="放完当前视频后自动接着放映片单下一部"><input type="checkbox" id="ciCtlAuto" ${ciAutoNextOn() ? "checked" : ""}> 自动连播</label></div>`;
  const bP = document.getElementById("ciCtlPause"); if (bP) bP.onclick = () => ciPauseShow();
  const bR = document.getElementById("ciCtlResume"); if (bR) bR.onclick = () => ciResumeShow();
  const bC = document.getElementById("ciCtlRecal"); if (bC) bC.onclick = () => ciRecalibrateShow();
  const bN = document.getElementById("ciCtlNext"); if (bN) bN.onclick = () => ciNextItem();
  const bE = document.getElementById("ciCtlEnd"); if (bE) bE.onclick = () => ciEndShow(false);
  const bFull = document.getElementById("ciCtlFull"); if (bFull) bFull.onclick = () => ciToggleFullscreen();
  const bImm = document.getElementById("ciCtlImm"); if (bImm) bImm.onclick = () => ciImmersiveSet(!ciImmersiveOn());
  ctl.querySelectorAll("[data-ci-engine]").forEach(b => b.onclick = () => { if (biliEngine !== b.dataset.ciEngine) biliEngineSet(b.dataset.ciEngine); });
  const ack = document.getElementById("ciCtlAuto"); if (ack) ack.onchange = () => {
    try{ localStorage.setItem("ciAutoNext", ack.checked ? "1" : "0"); }catch(e){}
    toast(ack.checked ? "▶ 自动连播已开启：放完自动接片单下一部" : "自动连播已关闭");
    const lk = document.getElementById("ciAutoNext"); if (lk) lk.checked = ack.checked;
  };
  const bB = document.getElementById("ciCtlBack10"); if (bB) bB.onclick = () => ciControl("seek", Math.max(0, ciEstPos() - 10));
  const bF = document.getElementById("ciCtlFwd10"); if (bF) bF.onclick = () => ciControl("seek", ciEstPos() + 10);
  const sk = document.getElementById("ciSeek");
  if (sk){
    sk.oninput = () => { const lab = document.getElementById("ciSeekT"); if (lab) lab.textContent = ciFmtClock(Number(sk.value)) + " / " + (live.dur ? ciFmtClock(live.dur) : "时长未知"); };
    sk.onchange = () => ciControl("seek", Number(sk.value) || 0);
  }
}
function ciStagePaint(st, host, opts){
  if (!st || st.state === "stop" || !ciStageActive()) return;
  opts = opts || {};
  const h = document.getElementById("ciStage"); if (!h) return;
  ciUiHost = !!host;
  const page = Math.max(1, parseInt(st.page, 10) || 1);
  h.dataset.bv = String(st.bv); h.dataset.page = String(page);
  const ti = document.getElementById("ciStageTitle"); if (ti) ti.textContent = st.t || ("B站视频 · " + st.bv);
  const org = document.getElementById("ciStageOrigin"); if (org) org.href = ciOpenUrl(st.bv, page);
  const fo0 = document.getElementById("ciFailOrigin"); if (fo0) fo0.href = ciOpenUrl(st.bv, page);
  const changed = ciUiSid !== String(st.sid) || ciUiBv !== String(st.bv) || ciUiPage !== page;
  ciUiSid = String(st.sid); ciUiBv = String(st.bv); ciUiPage = page;
  const frame = document.getElementById("ciFrame");
  const pausedMask = document.getElementById("ciPausedMask");
  const waitMask = document.getElementById("ciWaitMask");
  if (st.state === "pause"){
    if (!ciUiPaused || changed || opts.force){
      ciUiPaused = true;
      ciFrameBlank(frame);
      if (pausedMask) pausedMask.classList.add("on");
      if (waitMask) waitMask.classList.remove("on");
      try{ ciFailShow(false); }catch(e){}
      const byEl = document.getElementById("ciPausedBy");
      if (byEl) byEl.textContent = (st.ctrlBy || st.by || "某成员") + " 暂停了全场 · 任何人点下方「继续放映」即可恢复（当前 " + ciFmtClock(ciTargetPos(st)) + "）";
    }
  } else {
    const wasPaused = ciUiPaused;
    ciUiPaused = false;
    if (pausedMask) pausedMask.classList.remove("on");
    const srcNow = frame ? (frame.dataset.src || "") : "";
    const need = wasPaused || changed || opts.force || opts.seek || !srcNow || srcNow === "about:blank";
    if (need) ciLoadFrame(ciTargetPos(st), true);
    else if (waitMask) waitMask.classList.remove("on");
  }
  ciRenderOnline();
  ciBindStageControls(host);
  ciPaintChat();
  ciPaintSideList();
  ciPositionStage();
  ciStageTick();
}
function ciOpenStage(st, host, opts){
  if (!st || !st.bv || st.state === "stop" || !me) return;
  const h = ciStageEl();
  const same = !!(h.classList.contains("on") && h.dataset.bv === String(st.bv) && Number(h.dataset.page || 1) === Math.max(1, parseInt(st.page, 10) || 1) && h.dataset.sid === String(st.sid));
  if (!same){
    ciUiSid = ""; ciUiBv = ""; ciUiPage = 0; ciUiPaused = false;
    ciChat = []; ciChatUnread = 0; ciChatHistorySid = "";
    h.dataset.sid = String(st.sid); h.dataset.bv = String(st.bv);
    h.innerHTML = `<div class="ci-theater">
      <div class="ci-theater-bar">
        <span class="ci-live-tag"><i></i>LIVE</span>
        <div class="ci-theater-tt"><b id="ciStageTitle"></b><span id="ciStageSub"></span></div>
        <span class="ci-stage-online" id="ciStageOnline"></span>
        <button type="button" class="ci-stage-share" id="ciStageShare" title="复制放映厅链接，好友点开自动加入">🔗 分享</button>
        <button type="button" class="ci-stage-reload" id="ciStageReload" title="重新加载播放器（不影响房间同步）">🔄 重载</button>
        <a class="ci-stage-origin" id="ciStageOrigin" target="_blank" rel="noopener" title="去 B 站原页看 1080P / 4K（登录账号）">原页高清 ↗</a>
        <button type="button" class="ci-stage-x" id="ciStageX" title="收起播放画面（放映继续，可随时从顶部横幅重新进入）">✕</button>
      </div>
      <div class="ci-theater-body">
        <div class="ci-screen-wrap">
          <div class="ci-screen">
            <iframe id="ciFrame" class="ci-frame" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen frameborder="0" scrolling="no" referrerpolicy="no-referrer-when-downgrade" title="B 站一起看播放器"></iframe>
            <div class="ci-mask ci-wait" id="ciWaitMask"><span class="ci-spin"></span>正在接入 B 站放映机…<small>首次加载稍等几秒；若未自动播放，点一下画面</small></div>
            <div class="ci-mask ci-paused" id="ciPausedMask"><b>⏸ 全场已暂停</b><span id="ciPausedBy">等待任何人继续放映…</span></div>
            <div class="ci-mask ci-fail" id="ciLoadFail"><b>⏳ 播放器加载有点慢</b><span>可能被网络或浏览器插件拦住了：可以重新加载、切换引擎，或直接去 B 站原页看</span><div class="ci-fail-acts"><button type="button" id="ciFailRetry">🔄 重新加载</button><button type="button" id="ciFailEngine">切换引擎</button><a id="ciFailOrigin" href="#" target="_blank" rel="noopener">去原页看 ↗</a></div></div>
          </div>
          <div class="ci-ctl" id="ciCtl"></div>
        </div>
        <aside class="ci-side">
          <div class="ci-side-hd"><b>💬 影厅弹幕 <i class="ci-conn" id="ciStageConn">● 同步在线</i></b><span id="ciChatCnt">0 条</span><button type="button" class="ci-chat-emoji-filter" id="ciEmojiFilter" title="只隐藏纯表情弹幕，文字弹幕保留">😆 表情</button><button type="button" class="ci-chat-mute" id="ciChatMute" title="本机屏蔽 / 显示弹幕">🙈 屏蔽</button></div>
          <div class="ci-chat-list" id="ciChatList"></div>
          <div class="ci-emoji-row" id="ciEmojiRow"><button type="button" data-ci-emoji="😂">😂</button><button type="button" data-ci-emoji="😭">😭</button><button type="button" data-ci-emoji="😍">😍</button><button type="button" data-ci-emoji="🔥">🔥</button><button type="button" data-ci-emoji="👍">👍</button><button type="button" data-ci-emoji="❤️">❤️</button><button type="button" data-ci-emoji="🎉">🎉</button><button type="button" data-ci-emoji="👀">👀</button></div>
          <form class="ci-chat-form" id="ciChatForm"><input id="ciChatInput" maxlength="80" placeholder="发条弹幕，和大家一起看…" autocomplete="off"><button type="submit">发送</button></form>
          <div class="ci-side-q"><div class="ci-side-qh"><b>放映片单 · 点选开始放映</b></div><div class="ci-side-list" id="ciSideList"></div></div>
        </aside>
      </div>
    </div>`;
    h.classList.add("on");
    const x = document.getElementById("ciStageX");
    if (x) x.onclick = () => ciLeaveShow();
    const ssh = document.getElementById("ciStageShare");
    if (ssh) ssh.onclick = () => xzShareRoom("cinema");
    const srl = document.getElementById("ciStageReload");
    if (srl) srl.onclick = () => { try{ ciFailRetry(); }catch(e){} };
    const cm = document.getElementById("ciChatMute");
    if (cm) cm.onclick = () => ciChatMuteToggle();
    const ef = document.getElementById("ciEmojiFilter");
    if (ef) ef.onclick = () => ciChatEmojiToggle();
    const emoRow = document.getElementById("ciEmojiRow");
    if (emoRow) emoRow.querySelectorAll("[data-ci-emoji]").forEach(b => { b.onclick = () => ciQuickEmoji(b.dataset.ciEmoji); });
    const fr = document.getElementById("ciFailRetry");
    if (fr) fr.onclick = () => ciFailRetry();
    const fe = document.getElementById("ciFailEngine");
    if (fe) fe.onclick = () => { try{ biliEngineSet(biliEngine === "hd" ? "vol" : "hd"); }catch(e){} };
    const form = document.getElementById("ciChatForm");
    if (form) form.onsubmit = (e) => { e.preventDefault(); const inp = document.getElementById("ciChatInput"); if (inp){ ciSendChat(inp.value); inp.value = ""; } };
    ciStagePaint(st, host, Object.assign({ force:true }, opts || {}));
    try{ ciChatMuteApply(); }catch(e){}
    try{ ciChatLoadHistory(st.sid); }catch(e){}
  } else {
    h.dataset.sid = String(st.sid);
    h.dataset.bv = String(st.bv);
    ciStagePaint(st, host, opts || {});
  }
  ciHookKeys();
  ciStageTickStart();
  ciStageTick();
  ciPositionStage();
  ciRenderGlobalBar();
}
function ciPaintSideList(){
  const el = document.getElementById("ciSideList"); if (!el) return;
  const cur = ciLiveOf();
  let rows = (ciList || []).slice(0, 8);
  if (!rows.length && cur) rows = [{ rid:"cur", bv:cur.bv, page:cur.page, t:cur.t, by:cur.by }];
  if (!rows.length){ el.innerHTML = `<div class="ci-side-empty">片单里还没有影片</div>`; return; }
  el.innerHTML = rows.map(x => `<button type="button" class="ci-side-item${cur && cur.bv === x.bv && (cur.page || 1) === (x.page || 1) ? " on" : ""}" data-ci-side="${esc(x.rid || "")}"><span>${cur && cur.bv === x.bv && (cur.page || 1) === (x.page || 1) ? "▶" : "🎬"}</span><b>${esc(x.t || ("B站视频 · " + x.bv))}</b></button>`).join("");
  el.querySelectorAll("[data-ci-side]").forEach(b => b.onclick = () => {
    const it = (ciList || []).find(x => String(x.rid) === String(b.dataset.ciSide)) || (cur ? { bv:cur.bv, page:cur.page, t:cur.t } : null);
    if (it) ciStartShow(it, {});
  });
}

/* ---------- 放映厅页 / 片单页 / 收藏页 ---------- */
function ciPaintNow(){
  const box = document.getElementById("ciNowBox"); if (!box) return;
  const on = ciRenderOnline();
  const live = ciLiveOf();
  if (!live){
    box.innerHTML = `<div class="ci-now-empty"><div class="ci-now-ico">🎞</div><div><b>现在没有正在进行的放映</b><span>先把想看的 B 站视频加入片单（不会自动播放）；片单里有人点「▶ 开始放映」后，全场同步开始，这里会直接内嵌播放，不用离开当前页面。</span></div></div>`;
    try{ ciRenderGlobalBar(); }catch(err){}
    return;
  }
  const owner = String(live.ownerUid || live.uid) === String(me.id);
  const watching = on.watching || 1;
  const dur = ciFmtDur(live.dur);
  box.innerHTML = `<div class="ci-now-live">
    <div class="ci-now-poster" style="${live.cover ? "" : ciPosterStyle(live.bv)}">${live.cover ? `<img src="${esc(live.cover)}" width="160" height="100" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'"><i style="position:relative;z-index:2">${live.state === "pause" ? "⏸ PAUSE" : "● LIVE"}</i>` : `<span>🎬</span><i>${live.state === "pause" ? "⏸ PAUSE" : "● LIVE"}</i>`}</div>
    <div class="ci-now-t">
      <span class="ci-now-kicker">${owner ? "你发起的放映" : "正在放映"} · ${esc(live.ownerBy || live.by || userName(live.uid) || "某成员")} 发起${live.ctrlBy && live.ctrlBy !== live.ownerBy ? " · 由 " + esc(live.ctrlBy) + " 控制" : ""}</span>
      <b title="${esc(live.t)}">${esc(live.t || "B站视频")}</b>
      <span>${esc(live.bv)}${(live.page || 1) > 1 ? " · P" + (live.page || 1) : ""}${dur ? " · " + esc(dur) : ""} · ${live.state === "pause" ? "已暂停" : "同步播放中"} · <i data-ci-watch-n>${watching}</i> 人正在看</span>
      <div class="ci-now-people">${(on.watchers || []).slice(0, 10).map(p => `<button type="button" class="ci-person-btn" data-ci-uid="${esc(p.uid || "")}" data-ci-name="${esc(p.name || "成员")}" title="查看 ${esc(p.name || "成员")} 的主页"><i style="background:${colorOf((p.name || "某").slice(0, 1))}">${esc((p.name || "某").slice(0, 1))}</i>${esc(p.name || "成员")}</button>`).join("")}</div>
    </div>
    <div class="ci-now-acts">
      <button type="button" class="ci-now-join" id="ciNowJoin">${(ciStageActive() && ciUiSid === String(live.sid)) ? "放映画面已展开 ✓" : "进入一起看 · 同页播放"}</button>
      <button type="button" class="ci-now-share" id="ciNowShare">🔗 分享房间</button>
      <button type="button" class="ci-now-end" id="ciNowEnd">■ 结束放映</button>
    </div>
  </div>`;
  const j = document.getElementById("ciNowJoin");
  if (j) j.onclick = () => ciJoinShow();
  const nsh = document.getElementById("ciNowShare"); if (nsh) nsh.onclick = () => xzShareRoom("cinema");
  const e = document.getElementById("ciNowEnd"); if (e) e.onclick = () => ciEndShow(false);
  box.querySelectorAll("[data-ci-uid]").forEach(b => {
    b.onclick = () => { try{ openMember({ id:b.dataset.ciUid, username:b.dataset.ciName || "成员" }); }catch(err){ toast("成员主页暂时打不开"); } };
  });
  try{ ciRenderGlobalBar(); }catch(err){}
}
function renderCinema(){
  const m = $("#main"); if (!m) return;
  if (me){ ciStart(); try{ ciListFetch(); }catch(e){} }
  m.innerHTML = `<div class="ci-page">
    <section class="ci-hero">
      <div class="ci-hero-deco"><i>✦</i><i>❖</i><i>✦</i></div>
      <div class="ci-hero-in">
        <div class="ci-hero-k">
          <span class="ci-hero-tag">${siteSkin === "mygo" ? "CINEMA · MyGO 放映厅" : "CINEMA · 假面放映厅"}</span>
          <h1>一起看 B 站</h1>
          <p>把链接加入片单（不会自动播放）→ 任何人在片单点「开始放映」全场同步开始 → 任何人在当前页面直接内嵌一起看（可收起成小窗边看边逛）→ 暂停 / 调进度实时同步 → 放完自动从片单删除；有人开始看视频时，全场正在放的音乐会自动停下。</p>
        </div>
        <div class="ci-hero-on"><span class="ci-pulse"></span><b><span data-ci-online-n>1</span></b> 人在线<span class="ci-hero-sep">·</span><b><span data-ci-watch-n>0</span></b> 人正在看</div>
      </div>
    </section>
    <section class="ci-now" id="ciNowBox"></section>
    <div id="ciInlineSlot"></div>
    <div id="ciResumeBox"></div>
    <section class="ci-start">
      <div class="ci-start-hd"><b>投链接入片单</b><span>先加入片单，不会立即播放；点「开始放映」才开场 · 也可一键收藏</span></div>
      <div class="ci-start-row">
        <input id="ciQ" class="ci-q" placeholder="例如：https://www.bilibili.com/video/BV… 或分享文案【标题】+ 链接" autocomplete="off" spellcheck="false">
        <button type="button" class="ci-paste" id="ciPasteBtn" title="从剪贴板读取 B 站链接">粘贴</button>
        <button type="button" class="ci-add" id="ciAddOnly">＋ 加入片单</button>
        <button type="button" class="ci-go ci-go-now" id="ciPlayNow" title="加入片单后立即开始全场放映">立即放映</button>
        <button type="button" class="ci-go" id="ciFavQuick">收藏并抓封面</button>
      </div>
      <div class="ci-start-row2">
        <input id="ciNote" class="ci-note" placeholder="给这部起个名字（可选）" maxlength="60" autocomplete="off">
        <div class="ci-prev" id="ciPrev">支持 bilibili.com/video/BV… / BV 号 / av 号 / 分享文案 · 加入片单后不会自动播放</div>
      </div>
    </section>
    <section class="ci-lobby">
      <div class="ci-lobby-hd"><b>共享片单</b><span><i data-ci-list-n>0</i> 部 · 点「▶ 开始放映」才开场，放完自动删除</span><label class="ci-auto-ck ci-auto-lobby" title="放完当前视频后自动接着放映片单下一部"><input type="checkbox" id="ciAutoNext" ${ciAutoNextOn() ? "checked" : ""}> 自动连播</label><button type="button" class="ci-more" id="ciMoreFav">收藏区 →</button><button type="button" class="ci-more" id="ciMoreLib">管理片单 →</button></div>
      <div class="ci-lobby-list" id="ciLobbyList"></div>
    </section>
    <section class="ci-guide">
      <div class="ci-guide-item"><b>① 投链接入片单</b><span>任何人贴出 B 站链接只能「加入片单」，不会立即播放；想放时由任意一人在片单里点「▶ 开始放映」。</span></div>
      <div class="ci-guide-item"><b>② 全场同步开始 / 暂停 / 调进度</b><span>有人点开始放映，所有人同步开始；放映中任何人暂停、继续、拖动进度或跳转，全场实时同步。</span></div>
      <div class="ci-guide-item"><b>③ 放完立即移出片单</b><span>视频播放结束会自动从片单删除；想反复看的视频先收藏到「收藏区」，收藏卡片旁可随时一键加入片单。</span></div>
    </section>
  </div>`;
  const q = document.getElementById("ciQ"), note = document.getElementById("ciNote");
  if (q){ q.addEventListener("input", () => ciPreviewPaint()); q.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); ciLobbyGo("add"); } }); }
  if (note) note.addEventListener("input", () => ciPreviewPaint());
  const pasteBtn = document.getElementById("ciPasteBtn");
  if (pasteBtn) pasteBtn.onclick = async () => {
    try{
      const txt = await navigator.clipboard.readText();
      if (!txt || !txt.trim()) return toast("剪贴板是空的，先复制一个 B 站链接");
      if (q){ q.value = txt.trim(); ciPreviewPaint(); try{ q.focus(); }catch(e){} }
      toast("📋 已粘贴，选择「加入片单」或「立即放映」");
    }catch(e){
      toast("浏览器没给剪贴板权限，点一下输入框按 Ctrl+V 粘贴");
      if (q){ try{ q.focus(); }catch(err){} }
    }
  };
  const add = document.getElementById("ciAddOnly"); if (add) add.onclick = () => ciLobbyGo("add");
  const playNow = document.getElementById("ciPlayNow"); if (playNow) playNow.onclick = () => ciLobbyGo("play");
  const fav = document.getElementById("ciFavQuick"); if (fav) fav.onclick = () => ciLobbyGo("fav");
  const ack = document.getElementById("ciAutoNext"); if (ack) ack.onchange = () => {
    try{ localStorage.setItem("ciAutoNext", ack.checked ? "1" : "0"); }catch(e){}
    const ck = document.getElementById("ciCtlAuto"); if (ck) ck.checked = ack.checked;
    toast(ack.checked ? "▶ 自动连播已开启：放完自动接片单下一部" : "自动连播已关闭");
  };
  const more = document.getElementById("ciMoreLib"); if (more) more.onclick = () => goTab("cinelib");
  const moreFav = document.getElementById("ciMoreFav"); if (moreFav) moreFav.onclick = () => goTab("cinefav");
  ciPaintNow(); ciPaintListSlots(); ciPreviewPaint(); ciRenderOnline(); ciPaintResume();
  try{ ciHeaderBottom(); if (ciStageActive()) ciPositionStage(); ciRenderGlobalBar(); }catch(e){}
}
function ciPaintResume(){
  const host = document.getElementById("ciResumeBox"); if (!host) return;
  const w = ciGetWatch(); const live = ciLiveOf();
  if (!w || (live && live.bv === w.bv && Number(live.page || 1) === Number(w.page || 1))){ host.innerHTML = ""; return; }
  const cover = w.cover ? `<img src="${esc(w.cover)}" width="168" height="104" loading="lazy" decoding="async" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : `<span>🎞</span>`;
  host.innerHTML = `<div class="ci-resume"><div class="ci-resume-cover">${cover}</div>
    <div class="ci-resume-t"><b>继续看《${esc(w.t || w.bv)}》</b><span>上次看到 ${ciFmtClock(w.pos)} · 点一下从上次进度继续，全场同步</span></div>
    <button type="button" class="ci-resume-go" id="ciResumeGo">▶ 继续放映</button>
    <button type="button" class="ci-resume-x" id="ciResumeX" title="清除观看记录">✕</button></div>`;
  const go = document.getElementById("ciResumeGo"); if (go) go.onclick = () => { ciStartShow(w, { pos:w.pos }); ciPaintResume(); };
  const x = document.getElementById("ciResumeX"); if (x) x.onclick = () => { ciClearWatch(w.bv, w.page); ciPaintResume(); };
}
async function ciLobbyGo(mode){
  const q = document.getElementById("ciQ"), note = document.getElementById("ciNote");
  const res = ciParseLink(q ? q.value : "", note ? note.value : "");
  if (res.error){ toast("🎬 " + res.error); ciPreviewPaint(res.error); return; }
  const item = res.item;
  if (mode === "fav"){
    const btn = document.getElementById("ciFavQuick");
    const old = btn ? btn.textContent : "";
    if (btn){ btn.disabled = true; btn.textContent = "抓取封面中…"; }
    const row = await ciFavAddFromItem(item, { onStatus: (s) => { if (btn) btn.textContent = "抓取封面中…"; } });
    if (btn){ btn.disabled = false; btn.textContent = old || "收藏并抓封面"; }
    if (row && q){ q.value = ""; if (note) note.value = ""; ciPreviewPaint(); }
  } else if (mode === "play"){
    const btn = document.getElementById("ciPlayNow");
    const old = btn ? btn.textContent : "";
    if (btn){ btn.disabled = true; btn.textContent = "接入中…"; }
    const row = await ciAddToList(item, { silent:true });
    if (btn){ btn.disabled = false; btn.textContent = old || "立即放映"; }
    if (row){ if (q) q.value = ""; if (note) note.value = ""; ciPreviewPaint(); ciStartShow(row, {}); }
  } else {
    const row = await ciAddToList(item, {});
    if (row){ if (q) q.value = ""; if (note) note.value = ""; ciPreviewPaint(); }
  }
}
function renderCinemaLib(){
  const m = $("#main"); if (!m) return;
  if (me){ ciStart(); try{ ciListFetch(true); }catch(e){} }
  m.innerHTML = `<div class="ci-page ci-libpage">
    <section class="ci-lib-top">
      <div>
        <span class="ci-hero-tag">PLAYLIST · 放映片单</span>
        <h1>想一起看的，都放在这里</h1>
        <p>全站共享片单：任何人都能添加 B 站视频，但加入不会自动播放；有人点「▶ 开始放映」才全场同步开始。放映中任何人都能暂停 / 调进度；放完立即从片单删除。</p>
      </div>
      <button type="button" class="ci-back-lobby" id="ciBackLobby">← 回放映厅</button>
    </section>
    <section class="ci-start ci-libadd">
      <div class="ci-start-row">
        <input id="ciQ2" class="ci-q" placeholder="粘贴 B 站链接 / BV 号 / 分享文案，加入共享片单（不自动播放）" autocomplete="off" spellcheck="false">
        <button type="button" class="ci-add" id="ciAdd2">＋ 加入片单</button>
        <button type="button" class="ci-go" id="ciFav2">收藏</button>
      </div>
      <div class="ci-start-row2">
        <input id="ciNote2" class="ci-note" placeholder="给这部起个名字（可选）" maxlength="60" autocomplete="off">
        <div class="ci-prev" id="ciPrev2">加入片单后所有人都能看到；不会立即播放，点「开始放映」才开场</div>
      </div>
    </section>
    <div class="ci-libfilter"><input id="ciLibFilter" placeholder="筛选片单：标题 / BV / 添加人" value="${esc(ciLibFilterQ)}" autocomplete="off"><span id="ciLibFilterN"></span><button type="button" id="ciLibFilterX">清除</button></div>
    <section class="ci-lib-list" id="ciLibList"></section>
  </div>`;
  const back = document.getElementById("ciBackLobby"); if (back) back.onclick = () => goTab("cinema");
  const lf = document.getElementById("ciLibFilter");
  if (lf){ lf.oninput = () => { ciLibFilterQ = lf.value || ""; ciPaintListSlots(); }; }
  const lfx = document.getElementById("ciLibFilterX"); if (lfx) lfx.onclick = () => { ciLibFilterQ = ""; if (lf) lf.value = ""; ciPaintListSlots(); };
  const q2 = document.getElementById("ciQ2"), note2 = document.getElementById("ciNote2"), prev2 = document.getElementById("ciPrev2");
  const paint = () => {
    if (!prev2) return;
    const raw = q2 ? q2.value.trim() : "";
    if (!raw){ prev2.className = "ci-prev"; prev2.textContent = "加入片单后所有人都能看到；不会立即播放，点「开始放映」才开场"; return; }
    const res = ciParseLink(raw, note2 ? note2.value : "");
    if (res.error){ prev2.className = "ci-prev warn"; prev2.textContent = "⚠ " + res.error; }
    else { prev2.className = "ci-prev ok"; prev2.textContent = "🎞 已识别：《" + res.item.t + "》· " + res.item.bv + (res.item.page > 1 ? " · P" + res.item.page : "") + " · 加入片单不自动播放"; }
  };
  if (q2){ q2.addEventListener("input", paint); q2.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); add2(false); } }); }
  if (note2) note2.addEventListener("input", paint);
  const add2 = async (favMode) => {
    const res = ciParseLink(q2 ? q2.value : "", note2 ? note2.value : "");
    if (res.error){ toast("🎬 " + res.error); paint(); return; }
    let row = null;
    if (favMode){
      const btn = document.getElementById("ciFav2"); const old = btn ? btn.textContent : "";
      if (btn){ btn.disabled = true; btn.textContent = "抓取中…"; }
      row = await ciFavAddFromItem(res.item, {});
      if (btn){ btn.disabled = false; btn.textContent = old || "☆ 收藏"; }
    } else row = await ciAddToList(res.item, {});
    if (row && q2){ q2.value = ""; if (note2) note2.value = ""; paint(); }
  };
  const b2 = document.getElementById("ciAdd2"); if (b2) b2.onclick = () => add2(false);
  const f2 = document.getElementById("ciFav2"); if (f2) f2.onclick = () => add2(true);
  ciPaintListSlots(); ciRenderOnline();
  try{ ciHeaderBottom(); if (ciStageActive()) ciPositionStage(); ciRenderGlobalBar(); }catch(e){}
}
function renderCinemaFav(){
  const m = $("#main"); if (!m) return;
  if (me){ ciStart(); try{ ciListFetch(true); }catch(e){} }
  m.innerHTML = `<div class="ci-page ci-libpage">
    <section class="ci-lib-top">
      <div>
        <span class="ci-hero-tag">FAVORITES · 视频收藏区</span>
        <h1>收藏想反复看的 B 站视频</h1>
        <p>贴 B 站链接收藏，自动抓取封面与标题并展示在这里；收藏卡片旁可随时「＋ 加入片单」，加入片单不会自动播放，仍需在片单点「开始放映」。收藏不会因放映结束被删除。</p>
      </div>
      <button type="button" class="ci-back-lobby" id="ciBackLobbyFav">← 回放映厅</button>
    </section>
    <section class="ci-start ci-libadd">
      <div class="ci-start-row">
        <input id="ciFavQ" class="ci-q" placeholder="粘贴 B 站链接 / BV 号 / 分享文案，收藏并抓取封面标题" autocomplete="off" spellcheck="false">
        <button type="button" class="ci-go" id="ciFavGo">收藏</button>
        <button type="button" class="ci-add" id="ciFavGoPl">＋ 收藏并加入片单</button>
      </div>
      <div class="ci-start-row2">
        <input id="ciFavNote" class="ci-note" placeholder="自定义标题（可选；默认抓取 B 站真实标题）" maxlength="60" autocomplete="off">
        <div class="ci-prev" id="ciFavPrev">收藏时自动抓取 B 站封面、标题与时长；若网络受限抓取失败可点卡片上的 🔄 重试</div>
      </div>
    </section>
    <div class="ci-libfilter"><input id="ciFavFilter" placeholder="筛选收藏：标题 / BV / 收藏人" value="${esc(ciFavFilterQ)}" autocomplete="off"><span id="ciFavFilterN"></span><button type="button" id="ciFavFilterX">清除</button></div>
    <section class="ci-lib-list ci-fav-list" id="ciFavWrap"><div class="ci-fav-grid" id="ciFavGrid"></div></section>
  </div>`;
  const back = document.getElementById("ciBackLobbyFav"); if (back) back.onclick = () => goTab("cinema");
  const ff = document.getElementById("ciFavFilter");
  if (ff){ ff.oninput = () => { ciFavFilterQ = ff.value || ""; ciPaintListSlots(); }; }
  const ffx = document.getElementById("ciFavFilterX"); if (ffx) ffx.onclick = () => { ciFavFilterQ = ""; if (ff) ff.value = ""; ciPaintListSlots(); };
  const q = document.getElementById("ciFavQ"), note = document.getElementById("ciFavNote"), prev = document.getElementById("ciFavPrev");
  const paint = () => {
    if (!prev) return;
    const raw = q ? q.value.trim() : "";
    if (!raw){ prev.className = "ci-prev"; prev.textContent = "收藏时自动抓取 B 站封面、标题与时长；若网络受限抓取失败可点卡片上的 🔄 重试"; return; }
    const res = ciParseLink(raw, note ? note.value : "");
    if (res.error){ prev.className = "ci-prev warn"; prev.textContent = "⚠ " + res.error; }
    else { prev.className = "ci-prev ok"; prev.textContent = "🎞 已识别：《" + res.item.t + "》· " + res.item.bv + " · 点击收藏后抓取封面与真实标题"; }
  };
  if (q){ q.addEventListener("input", paint); q.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); go(false); } }); }
  if (note) note.addEventListener("input", paint);
  const go = async (alsoList) => {
    const res = ciParseLink(q ? q.value : "", note ? note.value : "");
    if (res.error){ toast("🎬 " + res.error); paint(); return; }
    const btn = document.getElementById(alsoList ? "ciFavGoPl" : "ciFavGo");
    const old = btn ? btn.textContent : "";
    if (btn){ btn.disabled = true; btn.textContent = "抓取中…"; }
    const row = await ciFavAddFromItem(res.item, {});
    if (row && alsoList) await ciAddToList(row, { silent:false });
    if (btn){ btn.disabled = false; btn.textContent = old; }
    if (row && q){ q.value = ""; if (note) note.value = ""; paint(); }
  };
  const b1 = document.getElementById("ciFavGo"); if (b1) b1.onclick = () => go(false);
  const b2 = document.getElementById("ciFavGoPl"); if (b2) b2.onclick = () => go(true);
  ciPaintListSlots(); ciRenderOnline();
  try{ ciHeaderBottom(); if (ciStageActive()) ciPositionStage(); ciRenderGlobalBar(); }catch(e){}
}

/* ---------- 实时同步：广播 + DB 轮询 ---------- */
function ciHandleIncoming(best, source){
  if (!me || !best || !best.sid || !best.bv) return false;
  ciMarkActive();
  if (String(best.ctrlUid || best.uid) === String(me.id)) return false;
  if (ciIsClosedSid(best.sid) && best.state !== "stop") return false;
  if (ciLive && (Number(best.rev) || 0) < (Number(ciLive.rev) || 0)) return false;
  const key = best.sid + "|" + (Number(best.rev) || 0);
  if (key === ciLiveLastBody){
    ciLive = best;
    if (best.state !== "stop"){
      // 轮询重复拿到同一状态：只更新在线人数/横幅，绝不重绘播放器控件，避免打断拖动和闪退
      if (typeof ciStopMusicForCinema === "function"){ try{ ciStopMusicForCinema(best); }catch(e){} }
      ciRefreshOnline();
      ciRenderGlobalBar();
    }
    return false;
  }
  ciLiveLastBody = key;
  ciLive = best;
  ciRev = Math.max(ciRev, Number(best.rev) || 0);
  if (best.state === "stop"){
    const wasSid = String(best.sid);
    ciClosedSid = best.sid;
    ciAnchor = { sid:"", rev:0, pos:0, t:0 };
    if (best.auto){
      ciListRemoveLocalBy(best, null);
      ciRemovePlaylistForLive(best, true).catch(() => {});
    }
    const h = document.getElementById("ciStage");
    const stageWasThis = !!(h && h.classList.contains("on") && (!ciUiSid || ciUiSid === wasSid));
    const wasMine = (ciRole === "follow") || (ciRole === "lead" && best.sid === ciSid) || stageWasThis;
    if (wasMine){
      ciRole = "idle"; ciSid = ""; ciStageCloseUi();
      try{ toast(best.auto ? "🎬 放映结束，已自动从片单移除" : "🎬 放映结束"); }catch(e){}
    }
    ciLive = null;
    ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
    try{ if (typeof ciPaintResume === "function") ciPaintResume(); }catch(e){}
    try{ if (typeof muLiveRenderBanner === "function") muLiveRenderBanner(); }catch(e){}
    return true;
  }
  if (!ciSid || ciRole !== "lead") ciSid = best.sid;
  // v52 关键修复：把“收到状态的瞬间”作为锚点，并把主持人 at→现在 的已播放时间算进去；
  // 之前直接存 best.pos（通常是 0），导致后来加入的人进度条和画面都从 0 开始。
  const now = Date.now();
  const basePos = Math.max(0, Number(best.pos) || 0);
  const elapsed = best.state === "pause" ? 0 : Math.max(0, (now - (Number(best.at) || now)) / 1000);
  ciAnchor = { sid:best.sid, rev:Number(best.rev) || 0, pos:basePos + elapsed, t:now };
  const isNewSid = best.sid !== ciSeenSid;
  if (isNewSid){ ciSeenSid = best.sid; ciFollow = true; ciBlocked = false; ciFinishingSid = ""; }
  // 有人开始/进行视频放映：任何客户端收到后都立即结束本地音乐；若本机是音乐发起人会把停止广播给所有人
  try{ ciStopMusicForCinema(best); }catch(e){}
  const hStage = document.getElementById("ciStage");
  const watching = !!(hStage && hStage.classList.contains("on"));
  const wasHost = (ciRole === "lead" && best.sid === ciSid);
  if (ciRole === "lead" && best.sid !== ciSid){ ciRole = "idle"; ciStageCloseUi(); ciSid = best.sid; }
  if (wasHost){
    // 原发起人收到别人的暂停/继续/调进度，保留 lead 身份并立即跟随
    ciLive = best; ciSid = best.sid;
    if (ciStageActive()) ciStagePaint(best, true, { force: best.state === "play" || !!best.seek, seek:!!best.seek });
  } else if (ciFollow){
    ciRole = "follow";
    if (watching){
      // 已经在看（同页内嵌或小窗）：自动切到新状态/新片，不打断页面浏览
      ciOpenStage(best, false, { force: best.state === "play" || !!best.seek, seek:!!best.seek });
    } else if (ciNotifiedSid !== best.sid){
      ciNotifiedSid = best.sid;
      try{ toast("🎬 " + (best.ownerBy || best.by || userName(best.uid) || "有人") + " 正在看视频：《" + (best.t || "B站视频") + "》· 点顶部横幅一起去看"); }catch(e){}
    }
  }
  ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
  ciGlobalTick();
  return true;
}
function ciMarkActive(){ ciActiveAt = Date.now(); }
function ciIdleNow(){ return !ciLiveOf() && Date.now() - (ciActiveAt || 0) > 30000; }
async function ciPoll(){
  if (!me || ciPollBusy) return;
  if (document.hidden) return;
  if (Date.now() < (ciPollCoolUntil || 0)) return;
  // v70.8：空闲（≥30s 无放映、无广播、无操作）时轮询降到 3s 一次，有放映或刚有动静仍 1.5s
  if (ciIdleNow() && Date.now() - ciPollAt < 2800) return;
  ciPollAt = Date.now();
  ciPollBusy = true;
  let tm = null;
  try{
    const r = await Promise.race([
      sb.from("requests").select("id,body").eq("kind", CI_LIVE_KIND).order("created_at", { ascending:false }).limit(6).then(x => x, e => ({ error:true, message:(e && e.message) || "网络错误" })),
      new Promise(res => { tm = setTimeout(() => res({ error:true, timeout:true }), 5000); })
    ]);
    if (tm){ clearTimeout(tm); tm = null; }
    if (!r || r.error || !r.data || !r.data.length){
      if (r && r.timeout) ciPollCoolUntil = Date.now() + 900;
      return;
    }
    let best = null, bestRowId = 0;
    r.data.forEach(row => {
      let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
      if (!o || !o.sid || !o.bv) return;
      if (o.state !== "stop" && Date.now() - (Number(o.hb) || Number(o.at) || 0) > CI_LIVE_TTL) o.state = "stop";
      if (!best || (Number(o.rev) || 0) > (Number(best.rev) || 0)){ best = o; bestRowId = row.id; }
    });
    if (!best) return;
    const actor = String(best.ctrlUid || best.uid);
    // 自己发出的最新状态：维持行号；如果本地没有 live（刷新 / 重连），恢复自己的放映
    if (actor === String(me.id) && ciRole === "lead" && best.sid === ciSid){ ciLiveRowId = bestRowId; return; }
    if (String(best.uid) === String(me.id) && best.sid !== ciSid){
      if (best.state !== "stop" && !ciLiveOf() && !ciIsClosedSid(best.sid)){
        ciLiveRowId = bestRowId;
        ciLiveLastBody = best.sid + "|" + best.rev;
        ciLive = best; ciSid = best.sid; ciRole = "lead";
        ciRev = Math.max(ciRev, Number(best.rev) || 0);
        ciClosedSid = ""; ciNotifiedSid = best.sid; ciSeenSid = best.sid;
        const nowR = Date.now();
        const elR = best.state === "pause" ? 0 : Math.max(0, (nowR - (Number(best.at) || nowR)) / 1000);
        ciAnchor = { sid:best.sid, rev:Number(best.rev) || 0, pos:Math.max(0, Number(best.pos) || 0) + elR, t:nowR };
        ciPaintNow(); ciTrack(true); ciRefreshOnline();
        if (ciStageActive()) ciStagePaint(best, true, {});
        ciRenderGlobalBar(); ciGlobalTick();
      }
      return;
    }
    if (actor === String(me.id)) return;
    ciHandleIncoming(best, "poll");
  }catch(e){}
  finally{
    if (tm) clearTimeout(tm);
    ciPollBusy = false;
    if ((tab === "cinema" || tab === "cinelib" || tab === "cinefav") && !document.hidden) ciListFetch(false);
  }
}
function ciStart(){
  if (!me) return;
  ciMarkActive();
  ciEnsureDev();
  ciChannelHasCh = !!(sb && typeof sb.channel === "function");
  ciChannelStart();
  ciRefreshOnline(); ciTrack(true);
  ciPresenceFlush(); ciPresenceFetch();
  setTimeout(() => { if (me) ciPresenceFetch(); }, 700);
  if (!ciPollT){
    ciPoll();
    ciPollT = setInterval(ciPoll, 1500);
  }
  if (!ciGlobalT){
    ciGlobalTick();
    ciGlobalT = setInterval(ciGlobalTick, 1000);
  }
  if (!ciLayoutHooked){
    ciLayoutHooked = true;
    window.addEventListener("scroll", () => { try{ if (ciStageActive() && tab === "cinema") ciPositionStage(); }catch(e){} }, { passive:true });
    window.addEventListener("resize", () => { try{ ciHeaderBottom(); if (ciStageActive()) ciPositionStage(); ciRenderGlobalBar(); }catch(e){} });
  }
  if (!ciPresenceT){
    ciPresenceT = setInterval(() => {
      if (!me) return;
      try{ ciEnsureChannel(); }catch(e){}
      if (!document.hidden) ciPresenceFetch();
      const now = Date.now();
      if (now - (ciPresenceLast || 0) >= 12000){ ciPresenceLast = now; ciPresenceFlush(); }
      if ((tab === "cinema" || tab === "cinelib" || tab === "cinefav") && !document.hidden) ciListFetch(false);
    }, 5000);
  }
  if (!ciVisHooked){
    ciVisHooked = true;
    document.addEventListener("visibilitychange", function(){
      if (!me) return;
      if (!document.hidden){ ciMarkActive(); try{ ciEnsureChannel(); }catch(e){} ciPoll(); ciPresenceFetch(); ciPresenceFlush(); ciTrack(true); if (tab === "cinema" || tab === "cinelib" || tab === "cinefav") ciListFetch(true); }
      else ciPresenceFlush();
    });
    window.addEventListener("pageshow", function(){ if (me) ciStart(); });
    window.addEventListener("pagehide", function(){
      if (!me) return;
      try{ ciPresenceFlush(true); }catch(e){}
      try{ if (ciChannel && typeof ciChannel.untrack === "function") ciChannel.untrack(); }catch(e){}
    });
  }
  ciTrack(); ciRenderOnline();
}
function ciStop(){
  try{ if (me) ciPresenceFlush(true); }catch(e){}
  if (ciGlobalT){ clearInterval(ciGlobalT); ciGlobalT = null; }
  if (ciPollT){ clearInterval(ciPollT); ciPollT = null; }
  if (ciPresenceT){ clearInterval(ciPresenceT); ciPresenceT = null; }
  try{ ciChannelStop(); }catch(e){}
  try{ ciStageCloseUi(); }catch(e){}
  ciLive = null; ciRole = "idle"; ciSid = ""; ciLiveRowId = 0; ciPollBusy = false; ciPollCoolUntil = 0; ciPollAt = 0; ciActiveAt = 0;
  ciLiveLastBody = ""; ciClosedSid = ""; ciNotifiedSid = ""; ciBlocked = false; ciBlockedSid = ""; ciSeenSid = ""; ciFinishingSid = "";
  ciRev = 0; ciAnchor = { sid:"", rev:0, pos:0, t:0 }; ciPubChain = Promise.resolve();
  ciList = []; ciListReady = false; ciListBroken = false; ciListBusy = false; ciListWant = false; ciListAt = 0; ciListMut++; ciDelList = [];
  ciFav = []; ciFavDelList = []; ciFavReady = false; ciFavBroken = false;
  ciChat = []; ciChatUnread = 0; ciChatHistorySid = ""; ciOnline = { count:me ? 1 : 0, watching:0, people:[], watchers:[] };
  ciPresenceRows = []; ciPresenceRowId = 0; ciPresenceBusy = false; ciPresenceFetchBusy = false; ciPresenceLast = 0; ciTrackLast = 0;
  ciChannelReady = false; ciChannelHasCh = false;
  ciGlobalT = null; ciBarSig = "";
  const gb = document.getElementById("ciGlobalBar"); if (gb){ gb.classList.remove("on"); gb.innerHTML = ""; }
  document.documentElement.classList.remove("ci-has-live");
  const sl = document.getElementById("ciInlineSlot"); if (sl){ sl.classList.remove("on"); sl.style.height = ""; }
  try{ ciPaintNow(); ciRenderOnline(); }catch(e){}
}

function renderMusic(){
  const m = $("#main");
  if (!m) return;
  muViewFromTab();
  if (muRankT){ clearInterval(muRankT); muRankT = null; }
  if (muRoomT){ clearInterval(muRoomT); muRoomT = null; }
  if (me) muListenInit();
  if (muView === "room"){ renderMusicRoom(); return; }
  if (muView === "rank"){
    m.innerHTML = muTopHtml() + `<div id="muRankBox"><div class="mu-hint">正在读取音乐榜单…</div></div>`;
    bindMuTabs(m);
    muRankRender();
    muRankFetch(true);
    muRankT = setInterval(() => { if (onMusicTab() && muView === "rank") muRankFetch(false); }, 8000);
    muStartNowTicker();
    return;
  }
  if (muView === "library"){
    if (!muLibReady && !muLibBroken){
      m.innerHTML = muTopHtml() + `<div class="mu-hint">正在读取大家的音乐收藏…</div>`;
      bindMuTabs(m);
      muStartNowTicker();
      muLibFetch().then(() => { if (onMusicTab() && muView === "library") renderMusic(); });
      return;
    }
    if (muLibBroken && !muLibReady){
      m.innerHTML = muTopHtml() + `<div class="mu-hint">音乐收藏读取失败：它和求片板共用 <b>requests</b> 表，请确认表已启用，或稍后重新进入音乐区再试。</div>`;
      bindMuTabs(m);
      muStartNowTicker();
      return;
    }
    if (muOpen){
      const pl = muFindPl(muOpen);
      if (pl){
        m.innerHTML = muTopHtml() + muDetailHtml(pl);
        bindMuTabs(m); bindMuDetail(m, pl); muStartNowTicker();
        return;
      }
      muOpen = null;
    }
    m.innerHTML = muTopHtml() + muLibMainHtml();
    bindMuTabs(m); bindMuLibrary(m); muStartNowTicker();
    return;
  }

  const chips = ["LiSA", "Aimer", "YOASOBI", "結束バンド", "MYGO", "米津玄師", "宇多田ヒカル", "Ado"];
  m.innerHTML = muTopHtml() + `
    <div id="muLastBox"></div>
    <div class="mu-search"><input id="muQ" placeholder="搜歌名或歌手，或直接贴 B 站链接 / BV 号" autocomplete="off"><button id="muGo">搜索</button><div id="muSug" class="mu-sug" role="listbox"></div></div>
    <div class="mu3-chips" id="muChips">${chips.map(x => `<button data-q="${x}">${x}</button>`).join("")}</div>
    <div id="muRes" class="mu-res"><div class="mu-hint">搜歌名/歌手点「点歌」即可整首播放；也可以<b>直接粘贴 B 站链接 / BV 号</b>，识别后直接打开播放；点 ♡ 收藏。</div></div>
    <div class="mu-sec"><div class="mu-hd"><b>点歌台</b><span id="muCnt">加载中…</span></div>
      <div class="mu3-qbar">
        <button id="muPlayAll">▶ 从头连播</button>
        <label class="mu3-ck"><input type="checkbox" id="muAutoCk" ${muAuto ? "checked" : ""}>自动下一首</label>
      </div>
      <div id="muQ2"></div>
      <div id="muStatHist"></div>
    </div>
    <details class="mu3-adv"><summary>高级：贴链接放（B 站 / 直链）</summary>
      <div class="mu-link" style="margin-top:9px">
        <input id="muLink" placeholder="B 站视频链接 / BV 号 / .mp3 直链（粘贴后直接播放）">
        <div style="display:flex;gap:8px">
          <input id="muTitle" placeholder="歌名（可留空）" style="flex:1;min-width:0">
          <button id="muLinkGo">点歌</button>
        </div>
      </div>
    </details>`;
  bindMuTabs(m);
  muLastChip();
  muStatFetch(true);
  const muQInput = document.getElementById("muQ");
  document.getElementById("muGo").onclick = () => { const sg = document.getElementById("muSug"); if (sg) sg.classList.remove("on"); muSearch(muQInput.value); };
  muQInput.onkeydown = e => { if (e.key === "Enter"){ const sg = document.getElementById("muSug"); if (sg) sg.classList.remove("on"); muSearch(e.target.value); } };
  muQInput.oninput = () => muSugPaint();
  muQInput.onfocus = () => muSugPaint();
  muQInput.onblur = () => setTimeout(() => { const sg = document.getElementById("muSug"); if (sg) sg.classList.remove("on"); }, 130);
  document.getElementById("muChips").querySelectorAll("button").forEach(b => b.onclick = () => {
    document.getElementById("muQ").value = b.dataset.q; muSearch(b.dataset.q);
  });
  document.getElementById("muLinkGo").onclick = e => muAddLink(e.target);
  document.getElementById("muLink").onkeydown = e => { if (e.key === "Enter") muAddLink(document.getElementById("muLinkGo")); };
  document.getElementById("muPlayAll").onclick = () => { if (!muQ.length) return toast("点歌台还是空的"); muI = -1; muNext(); };
  document.getElementById("muAutoCk").onchange = e => { muAuto = e.target.checked; localStorage.setItem("muAuto", muAuto ? "1" : "0"); };
  muStartNowTicker();
  muQueue();
}
