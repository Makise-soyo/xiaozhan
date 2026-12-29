/* soyorin v64 · 懒加载块：音乐（点歌台 / 一起听）
   —— 由 src/blocks/10.main.js 拆出（原 6521–9985 行），进入「音乐 / 影视」板块时由 XZMod.ensure('av') 按需加载。
   加载顺序：tab-music.js → tab-cinema.js → tab-v63.js（KTV 规则层依赖前两者）。
   注意：块内所有顶层 function / const 仍然是全局绑定，和拆分前的行为完全一致。 */
/* ===================== 动漫音乐 · 点歌台 v4（搜索即整首） ===================== */
let muAudio = null, muQ = [], muI = -1;
const MU_AUDIO_POOL = new Set();
let muAuto = localStorage.getItem("muAuto") !== "0";
let muLoop = localStorage.getItem("muLoop") === "1";
let muView = (() => { const v = localStorage.getItem("muView"); return v === "library" || v === "rank" ? v : "radio"; })();
let muLib = [], muLibReady = false, muLibLoading = false, muLibBroken = false;
let muLiked = [], muFavSyncT = null, muFavSyncing = false, muFavPending = false;
let muOpen = null, muImportSrc = "netease";
let muFrom = "queue", muPl = null, muPlI = -1;
const MU_PL_KIND = "mu_playlist";
const MU_SRC = { netease:"网易云", tencent:"QQ音乐", kugou:"酷狗", liked:"喜欢" };
const MU_LIVE_KIND = "mu_live";
const MU_STAT_KIND = "mu_stat";
let muSongPlays = {}, muStatRowId = 0, muStatLoaded = false, muCurReqId = 0;
let muStatDirty = {}, muStatInflight = {}, muStatFlushRunning = false, muStatFlushTimer = null;
let muQueueSeq = 0, muDoneIds = new Set();
let muPlaySeq = 0, muResolveFails = 0, muSearchSeq = 0;
let muSearchHist = (() => { try{ const a = JSON.parse(localStorage.getItem("muSearchHist") || "[]"); return Array.isArray(a) ? a.filter(x => typeof x === "string").slice(0, 12) : []; }catch(e){ return []; } })();
let muSearchCache = (() => { try{ const o = JSON.parse(localStorage.getItem("muSearchCache") || "{}"); return (o && typeof o === "object") ? o : {}; }catch(e){ return {}; } })();
function muCachePut(q, data, src){
  muSearchCache[String(q).toLowerCase()] = { data: data, src: src, at: Date.now() };
  const keys = Object.keys(muSearchCache);
  if (keys.length > 36){ keys.sort((a,b) => (muSearchCache[a].at || 0) - (muSearchCache[b].at || 0)); keys.slice(0, keys.length - 30).forEach(k => { delete muSearchCache[k]; }); }
  try{ localStorage.setItem("muSearchCache", JSON.stringify(muSearchCache)); }catch(e){}
}
function muHistPush(q){
  q = String(q || "").trim(); if (!q) return;
  muSearchHist = [q].concat((muSearchHist || []).filter(x => x.toLowerCase() !== q.toLowerCase())).slice(0, 10);
  try{ localStorage.setItem("muSearchHist", JSON.stringify(muSearchHist)); }catch(e){}
}
/* v73：音乐搜索结果全站共享缓存（requests kind=xz_mu_search，status="m:关键词"）。
   只存歌名/歌手/封面/时长/音源 id 等元数据；播放地址每次现解析，旧 url 失效也不影响点歌。
   本地缓存负责「同一台设备秒开」，共享缓存负责「别人搜过、你也能秒开」，外网全挂时还能兜底。 */
const MU_SEARCH_KIND = "xz_mu_search";
const MU_SEARCH_TTL = 6 * 3600 * 1000;
async function muSearchDbGet(q, allowStale){
  try{
    if (!me || !sb) return null;
    const ck = String(q || "").trim().toLowerCase();
    if (ck.length < 2) return null;
    const r = await muTimeout(sb.from("requests").select("body,created_at").eq("kind", MU_SEARCH_KIND).eq("status", "m:" + ck).order("created_at", { ascending:false }).limit(1), 3500);
    if (r && r.error) return null;
    const row = r && r.data && r.data[0];
    if (!row || !row.body) return null;
    const b = typeof row.body === "string" ? JSON.parse(row.body) : row.body;
    if (!b || !Array.isArray(b.data) || !b.data.length) return null;
    const at = Number(b.at) || (row.created_at ? new Date(row.created_at).getTime() : 0) || 0;
    if (!allowStale && Date.now() - at > MU_SEARCH_TTL) return null;
    return { data:b.data, src:b.src || "完整", at, stale:Date.now() - at > MU_SEARCH_TTL };
  }catch(e){ return null; }
}
function muSearchDbPut(q, data, src){
  try{
    if (!me || !sb || !data || !data.length) return;
    const ck = String(q || "").trim().toLowerCase();
    if (ck.length < 2) return;
    const body = JSON.stringify({ data:data.slice(0, 30), src:src || "完整", at:Date.now() });
    muTimeout(sb.from("requests").insert({ user_id:me.id, kind:MU_SEARCH_KIND, status:"m:" + ck, body }), 5000).catch(() => {});
  }catch(e){}
}
function muSugPool(){
  const seen = new Set(), out = [];
  const add = (s) => {
    if (!s || !s.t) return;
    const n = muSongNorm(s); if (!n || !n.t) return;
    const k = muSongKey(n); if (seen.has(k)) return;
    seen.add(k); out.push(n);
  };
  (muQ || []).forEach(add); (muLiked || []).forEach(add);
  (muLib || []).forEach(pl => (pl.songs || []).forEach(add));
  return out;
}
function muSugPaint(){
  const host = document.getElementById("muSug"), inp = document.getElementById("muQ");
  if (!host || !inp) return;
  const q = String(inp.value || "").trim().toLowerCase();
  const hist = (muSearchHist || []).filter(x => !q || x.toLowerCase().indexOf(q) >= 0).slice(0, 4);
  const songs = muSugPool().filter(x => !q || ((x.t || "") + " " + (x.a || "")).toLowerCase().indexOf(q) >= 0).slice(0, 8);
  if (!hist.length && !songs.length){ host.classList.remove("on"); host.innerHTML = ""; return; }
  host.innerHTML = hist.map(x => `<button type="button" class="mu-sug-row" data-sug-hist="${esc(x)}"><span>🕘</span><b>${esc(x)}</b><i>搜索</i></button>`).join("") +
    songs.map((x, i) => `<button type="button" class="mu-sug-row" data-sug-song="${i}"><span>♪</span><b>${esc(x.t || "未知歌曲")}</b><i>${esc(x.a || "")} · 直接点歌</i></button>`).join("");
  host._songs = songs;
  host.classList.add("on");
  host.querySelectorAll("[data-sug-hist]").forEach(b => b.onmousedown = (e) => {
    e.preventDefault(); inp.value = b.dataset.sugHist; host.classList.remove("on"); muSearch(b.dataset.sugHist);
  });
  host.querySelectorAll("[data-sug-song]").forEach(b => b.onmousedown = (e) => {
    e.preventDefault();
    const s = host._songs && host._songs[+b.dataset.sugSong];
    if (s){ inp.value = s.t || ""; host.classList.remove("on"); muAdd(s); }
  });
}
const MU_LISTEN_KIND = "mu_listen";
let muListenDev = "", muListenRowId = 0, muListenTotalMs = 0, muListenPendingMs = 0, muListenSaving = false, muListenLoaded = false, muListenLoading = false, muListenLastTick = 0, muListenTimer = null, muListenHooked = false;
let muRankData = { songs:[], users:[], loaded:false, loading:false, at:0, error:"" }, muRankT = null;
let muNowT = null, muRoomT = null;
let muAudioRole = "idle"; // lead 主持人 | follow 跟随 | idle
let muLive = null, muLiveRowId = 0, muLivePollT = null, muLivePollBusy = false, muLivePollCoolUntil = 0, muLiveVisHooked = false, muPollAt = 0, muActiveAt = 0;
let muLiveSid = "", muLiveSong = null, muLiveLastBody = "";
let muLiveClosedSid = "";
let muLiveAppliedSid = "", muLiveAppliedKey = "";
let muLiveFollow = (() => { try{ return localStorage.getItem("muLiveFollow") !== "0"; }catch(e){ return true; } })();
const MU_PRESENCE_KIND = "mu_presence";
const MU_LIVE_CHANNEL = "xz:listen";
let muLiveDev = "", muLiveOnline = { count:0, people:[] }, muLivePresenceRows = [];
let muLivePresenceRowId = 0, muLivePresenceT = null, muLivePresenceBusy = false, muLivePresenceFetchBusy = false, muLivePresenceLast = 0;
let muLiveChannel = null, muLiveChannelReady = false, muLiveChannelStatus = "", muLiveChannelHasCh = false, muLiveChannelRetryAt = 0;
let muLiveAutoNotifiedSid = "", muLiveUnlockHooked = false, muLiveTrackLast = 0;
let muLivePlayBlocked = false, muLiveBlockedNotified = "";
let muLivePubChain = Promise.resolve();
let muLiveRev = 0, muLiveAnchor = { sid:"", rev:0, pos:0, t:0 }, muLiveLastRefresh = 0;
let muVol  = Math.min(1, Math.max(0, parseFloat(localStorage.getItem("muVol") || "0.9")));
let muLastVol = muVol > 0 ? muVol : 0.9;

const MU_PX = ["https://api.qijieya.cn/meting/", "https://api.injahow.cn/meting/"];
const MU_PROXY = "https://meting.noome.cn/api";
function ncUrl(id, i){ const b = MU_PX[i || 0] || MU_PX[0]; return b + "?server=netease&type=url&id=" + id + "&br=320"; }
function muHardStopAudio(a, keep){
  if (!a || a === keep) return;
  try{ a.onended = null; a.onerror = null; a.onpause = null; a.onplaying = null; a.onwaiting = null; a.ontimeupdate = null; a.onloadedmetadata = null; }catch(e){}
  try{ a.pause(); }catch(e){}
  try{ a.removeAttribute("src"); a.src = ""; a.load(); }catch(e){}
  MU_AUDIO_POOL.delete(a);
}
function muStopAllMusicAudios(keep){
  Array.from(MU_AUDIO_POOL).forEach(a => { if (a !== keep) muHardStopAudio(a, keep); });
  if (muAudio && muAudio !== keep) muHardStopAudio(muAudio, keep);
}

function muBar(){
  let b = document.getElementById("mu3Bar");
  if (!b){ b = document.createElement("div"); b.id = "mu3Bar"; b.className = "mu3-bar"; document.body.appendChild(b); }
  return b;
}
function hideAudioBar(){
  muStopAllMusicAudios(null);
  muAudio = null;
  const b = document.getElementById("mu3Bar"); if (b){ b.classList.remove("on"); b.innerHTML = ""; }
}

function muJsonp(url){
  return new Promise((resolve, reject) => {
    const cb = "__mu" + Math.floor(Math.random() * 1e7);
    let s = null, done = false;
    const timer = setTimeout(() => { if (!done){ done = true; cleanup(); reject(new Error("timeout")); } }, 9000);
    function cleanup(){ clearTimeout(timer); try{ delete window[cb]; }catch(e){}; if (s && s.parentNode) s.parentNode.removeChild(s); }
    window[cb] = d => { if (done) return; done = true; resolve(d); cleanup(); };
    s = document.createElement("script");
    s.src = url + (url.indexOf("?") >= 0 ? "&" : "?") + "callback=" + cb;
    s.onerror = () => { if (done) return; done = true; cleanup(); reject(new Error("jsonp failed")); };
    document.body.appendChild(s);
  });
}

/* ---------- B 站链接识别（搜索框 / 高级贴链接共用） ---------- */
function biliInfoOf(str){
  const t = String(str || "").trim();
  if (!t) return null;
  let m = t.match(/BV[0-9A-Za-z]{10}/);
  if (!m) m = t.match(/[?&]bvid=(BV[0-9A-Za-z]{10})/i);
  let bv = m ? ("BV" + (m[1] || m[0]).slice(2)) : "";
  if (!bv){
    const a = t.match(/\/video\/av(\d{3,})/i) || t.match(/[?&]aid=(\d{3,})/i) || t.match(/\bav(\d{3,})\b/i);
    if (a) bv = "av" + a[1];
  }
  if (bv){
    const pm = t.match(/[?&](?:p|page)=(\d+)/i);
    const page = pm ? Math.max(1, Math.min(999, parseInt(pm[1], 10) || 1)) : 1;
    return { bv, page, short: false };
  }
  if (/(?:b23\.tv|bili2233\.cn)\/[0-9A-Za-z]+/i.test(t)) return { bv:"", page:1, short:true };
  return null;
}
function bvOf(str){ const b = biliInfoOf(str); return b && b.bv ? b.bv : null; }
function biliShareTitle(str){
  const m = String(str || "").match(/【([^】]{1,90})】/);
  return m ? m[1].trim() : "";
}
let BILI_HD_REV = 0;
// v51：B站双引擎。vol = 官方外链播放器（自带音量滑块 + 192K 高码率音源，匿名画面360P）；hd = html5移动播放器（免登录720P画面，仅静音/系统音量）
let biliEngine = "vol";
function biliEngineInit(){
  try{ const e = localStorage.getItem("xzBiliEngine"); if (e === "vol" || e === "hd") biliEngine = e; }catch(e){}
}
biliEngineInit();
function biliEngineSet(eng, silent){
  if (eng !== "vol" && eng !== "hd") return;
  if (biliEngine === eng) return;
  biliEngine = eng;
  try{ localStorage.setItem("xzBiliEngine", eng); }catch(e){}
  try{ if (typeof muBiliStageActive === "function" && muBiliStageActive() && typeof muBiliReloadCurrent === "function") muBiliReloadCurrent(); }catch(e){}
  try{
    if (typeof ciStageActive === "function" && ciStageActive() && ciUiBv && typeof ciLoadFrame === "function"){
      const live = ciLiveOf();
      const pos = ciTargetPos(live);
      if (ciUiPaused){ try{ if (typeof ciFrameBlank === "function") ciFrameBlank(document.getElementById("ciFrame")); }catch(e){} }
      else ciLoadFrame(pos, true);
    }
  }catch(e){}
  try{ if (typeof muBiliPaintHeader === "function") muBiliPaintHeader(); }catch(e){}
  try{ if (typeof ciStageActive === "function" && ciStageActive() && typeof ciBindStageControls === "function") ciBindStageControls(document.getElementById("ciStage")); }catch(e){}
  if (!silent){
    toast(eng === "hd" ? "🖼 已切到 720P 高清：免登录 720P 画面；移动源只有静音/系统音量" : "🔊 已切到可调音量：拖播放器右下角 🔊 调音量；音源 192K，画面 360P");
  }
}
let muBiliViewMode = "audio", muBiliMuted = false, muBiliState = null;
function muBiliInitMode(){
  try{
    const m = localStorage.getItem("xzMuBiliMode");
    if (m === "audio" || m === "video" || m === "mini") muBiliViewMode = m;
    muBiliMuted = localStorage.getItem("xzMuBiliMuted") === "1";
  }catch(e){}
}
muBiliInitMode();
function biliHdRefreshPlayers(){
  BILI_HD_REV++;
  try{ if (typeof muBiliStageActive === "function" && muBiliStageActive() && typeof muBiliReloadCurrent === "function") muBiliReloadCurrent(); }catch(e){}
  try{
    if (typeof ciStageActive === "function" && ciStageActive() && ciUiBv && typeof ciLoadFrame === "function"){
      const live = ciLiveOf();
      const pos = ciTargetPos(live);
      ciLoadFrame(pos, true);
    }
  }catch(e){}
  toast(biliEngine === "hd" ? "🔄 已刷新 720P 站内播放器；要 1080P / 4K 请点「原页看高清」" : "🔄 已刷新可调音量播放器；音量在播放器右下角 🔊");
}
function biliCurrentVideo(){
  let bv = "", page = 1;
  try{ if (typeof muBiliState !== "undefined" && muBiliState && muBiliState.bv){ bv = String(muBiliState.bv); page = Math.max(1, parseInt(muBiliState.page, 10) || 1); } }catch(e){}
  try{ if (!bv && typeof ciLive !== "undefined" && ciLive && ciLive.bv){ bv = String(ciLive.bv); page = Math.max(1, parseInt(ciLive.page, 10) || 1); } }catch(e){}
  try{ if (!bv && typeof ciUiBv !== "undefined" && ciUiBv){ bv = String(ciUiBv); page = Math.max(1, parseInt(ciUiPage, 10) || 1); } }catch(e){}
  if (!bv) return null;
  const isBv = bv.indexOf("BV") === 0;
  const url = "https://www.bilibili.com/video/" + (isBv ? encodeURIComponent(bv) : encodeURIComponent("av" + bv.replace(/^av/i, ""))) + (page > 1 ? ("?p=" + page) : "");
  return { bv, page, url };
}
function biliHdSyncModal(){
  const m = document.getElementById("biliHdMask"); if (!m) return;
  const cur = biliCurrentVideo();
  const curEl = m.querySelector("#biliHdCur"), org = m.querySelector("#biliHdOrigin");
  if (org) org.dataset.url = cur ? cur.url : "https://www.bilibili.com/";
  if (org) org.textContent = cur ? ("▶ 原页看高清 " + cur.bv + (cur.page > 1 ? (" P" + cur.page) : "") + " ↗") : "去 B 站首页 ↗";
  const engTx = biliEngine === "hd" ? "720P 高清（免登录画面，仅静音/系统音量）" : "可调音量（音源 192K / 画面 360P，播放器右下角调音量）";
  if (curEl) curEl.innerHTML = cur ? ("当前播放：<b>" + esc(cur.bv) + (cur.page > 1 ? (" · P" + cur.page) : "") + "</b> · 当前模式：<b>" + engTx + "</b>；要 1080P / 4K 点左侧到原页。") : "当前没有正在播放的 B 站视频；点下方按钮可先去 B 站登录 / 确认账号。";
}
function openBiliHdHelp(){
  let m = document.getElementById("biliHdMask");
  if (!m){
    m = document.createElement("div");
    m.id = "biliHdMask";
    m.className = "bili-hd-mask";
    m.innerHTML = `<div class="bili-hd-card" role="dialog" aria-modal="true" aria-label="B站画质与登录说明">
      <button type="button" class="bili-hd-x" id="biliHdX" aria-label="关闭">✕</button>
      <div class="bili-hd-kicker">BILIBILI · HD QUALITY</div>
      <h3>B 站画质与登录说明</h3>
      <p class="bili-hd-lead">站内现在有两套 B 站官方播放引擎，在播放器右上角可一键切换：<b>「🔊 可调音量」</b>使用官方外链播放器，自带完整控制条，<b>直接拖播放器右下角 🔊 即可调音量</b>，音源为 B 站高码率 DASH（实测 192K），免登录画面最高 360P（B 站已把 480P 也设为登录即享）。<b>「🖼 720P 高清」</b>使用 B 站官方 html5 移动播放器页并携带 <code>quality=64</code> + <code>high_quality=1</code>，<b>未登录实测也能拿到 720P</b>；但该移动源没有音量滑块，只能静音或用系统音量。<br>B 站登录 Cookie 是 SameSite=Lax，<b>跨站 iframe 不会携带登录态</b>——所以 1080P / 1080P+ / 4K 仍需到 B 站原页用你的账号看；<b>这不是登录失败，是浏览器与 B 站的跨站限制。</b></p>
      <div class="bili-hd-steps">
        <div><b>1</b><span><b>🔊 可调音量（默认，推荐听歌 / 一起看）：</b>官方外链播放器自带完整控制条，直接在播放器右下角拖音量滑块；音源是 B 站高码率 DASH（实测 192K）。免登录画面最高 360P，因为 B 站把 480P 也设为登录即享。</span></div>
        <div><b>2</b><span><b>🖼 720P 高清（推荐看画面）：</b>官方 html5 移动播放器页携带 <code>quality=64</code>，未登录实测 1280×720；但移动源没有音量滑块，只能用右上角静音或系统音量。与「可调音量」切换时会按当前进度自动重载。</span></div>
        <div><b>3</b><span><b>不能直接在本页登录 B 站账号：</b>B 站官方登录页禁止被 iframe 嵌入（X-Frame-Options），且跨站 iframe 不会携带登录态；1080P / 4K 请点「原页看高清」用账号看。本站不会收集你的 B 站账号密码。</span></div>
      </div>
      <p class="bili-hd-tip" id="biliHdCur"></p>
      <p class="bili-hd-tip">为什么不能直接在本页输入账号？B 站官方登录页禁止被 iframe 嵌入（X-Frame-Options），本站也不会收集你的 B 站账号密码。</p>
      <div class="bili-hd-btns">
        <button type="button" class="bili-hd-go" id="biliHdOrigin">▶ 原页看高清 ↗</button>
        <button type="button" class="bili-hd-ok" id="biliHdLogin">去 B 站登录 / 确认账号 ↗</button>
        <button type="button" class="bili-hd-ok" id="biliHdRefresh">刷新站内播放器</button>
        <button type="button" class="bili-hd-close" id="biliHdClose">关闭</button>
      </div>
    </div>`;
    document.body.appendChild(m);
    const close = () => m.classList.remove("on");
    document.getElementById("biliHdX").onclick = close;
    document.getElementById("biliHdClose").onclick = close;
    m.onclick = (e) => { if (e.target === m) close(); };
    document.getElementById("biliHdOrigin").onclick = () => {
      const cur = biliCurrentVideo();
      const url = cur ? cur.url : "https://www.bilibili.com/";
      try{ window.open(url, "_blank", "noopener"); }catch(e){}
      toast(cur ? ("已在 B 站原页打开 " + cur.bv + "；原页会使用你的登录账号") : "已打开 B 站首页；登录后可在原页看最高画质");
    };
    document.getElementById("biliHdLogin").onclick = () => {
      try{ window.open("https://passport.bilibili.com/login", "_blank", "noopener"); }catch(e){}
      toast("已打开 B 站官方登录页；登录后点「原页看高清」用账号看高清（站内 iframe 无法读取登录态）");
    };
    document.getElementById("biliHdRefresh").onclick = () => { close(); biliHdRefreshPlayers(); };
  }
  biliHdSyncModal();
  m.classList.add("on");
}
function biliEmbed(bv, page, opts){
  opts = opts || {};
  const pg = Math.max(1, parseInt(page, 10) || 1);
  const autoplay = opts.autoplay === false ? 0 : 1;
  const muted = !!opts.muted;
  const start = Math.max(0, Math.floor(Number(opts.start) || 0));
  const eng = (opts.engine === "hd" || opts.engine === "vol") ? opts.engine : biliEngine;
  const isBv = String(bv).indexOf("BV") === 0;
  const idParam = isBv ? ("bvid=" + encodeURIComponent(bv)) : ("aid=" + encodeURIComponent(String(bv).replace(/^av/i, "")));
  if (eng === "vol"){
    // v51：可调音量模式走官方外链播放器（NANO）。完整控制条带音量滑块/清晰度/进度；匿名音源为 B 站 DASH 最高 192K，匿名画面最高 360P（480P 以上 B 站要求登录）。
    let vq = "&page=" + pg + "&p=" + pg + "&danmaku=0&high_quality=1&as_wide=1";
    vq += autoplay ? "&autoplay=1" : "&autoplay=0";
    if (muted) vq += "&muted=1";
    if (start > 0) vq += "&t=" + start;
    if (BILI_HD_REV > 0) vq += "&_hdr=" + BILI_HD_REV;
    return "https://player.bilibili.com/player.html?" + idParam + vq;
  }
  // v50：720P 高清模式走官方 html5 移动播放器，quality=64 明确请求 720P（匿名实测 1280×720；无音量滑块）
  let q = "&quality=64&high_quality=1&danmaku=0&as_wide=1&page=" + pg + "&p=" + pg;
  if (autoplay) q += "&autoplay=1";
  if (muted) q += "&muted=1";
  if (start > 0) q += "&t=" + start;
  if (BILI_HD_REV > 0) q += "&_hdr=" + BILI_HD_REV;
  return "https://www.bilibili.com/blackboard/html5mobileplayer.html?" + idParam + q;
}
function muStage(title, sub, inner, cls, meta){
  let host = document.getElementById("muStage");
  if (!host){ host = document.createElement("div"); host.id = "muStage"; host.className = "mu-stage"; document.body.appendChild(host); }
  meta = meta || {};
  host.dataset.kind = meta.kind || "";
  host.dataset.sid = meta.sid || "";
  host.dataset.bv = meta.bv || "";
  const openLink = meta.openUrl ? `<a class="mu-bili-open" href="${esc(meta.openUrl)}" target="_blank" rel="noopener" title="去 B 站原页看 1080P / 4K（登录账号）">原页高清↗</a>` : "";
  host.innerHTML = `<div class="mu-bili-hd"><b>${esc(title)}</b><span id="muBiliSub">${esc(sub)}</span>${openLink}${meta.extraBtns || ""}
      <button id="muNextB" title="下一首">⏭</button><button id="muStageX" title="关闭">✕</button></div>
    <div class="mu-stage-body ${cls || ""}">${inner}</div>`;
  host.classList.add("on");
  document.getElementById("muStageX").onclick = () => { if (host.dataset.kind === "bili") muBiliStageClose(); else muCloseStage(); };
  document.getElementById("muNextB").onclick = muNext;
  muMarkPlaying();
  return host;
}
function muBiliApproxPos(){
  if (!muBiliState) return 0;
  if (muBiliState.paused) return Math.max(0, Number(muBiliState.startPos) || 0);
  return Math.max(0, (Number(muBiliState.startPos) || 0) + (Date.now() - (Number(muBiliState.startedAt) || Date.now())) / 1000);
}
function muBiliPaintHeader(){
  const h = document.getElementById("muStage");
  if (!h || h.dataset.kind !== "bili") return;
  h.classList.remove("bili-audio", "bili-video", "bili-mini", "engine-vol", "engine-hd");
  h.classList.add("bili-" + muBiliViewMode, "engine-" + biliEngine);
  const paused = !!(muBiliState && muBiliState.paused);
  h.classList.toggle("bili-paused", paused);
  h.querySelectorAll("[data-bili-mode]").forEach(b => {
    const on = b.dataset.biliMode === muBiliViewMode;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  h.querySelectorAll("[data-bili-engine]").forEach(b => {
    const on = b.dataset.biliEngine === biliEngine;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const sub = document.getElementById("muBiliSub");
  if (sub && muBiliState){
    const modeTx = muBiliViewMode === "audio" ? "仅音源" : (muBiliViewMode === "mini" ? "小窗播放" : "视频播放");
    const engTx = biliEngine === "hd" ? "720P 高清 · 仅静音" : "可调音量 · 高码率音源";
    sub.textContent = "B 站 · " + modeTx + " · " + engTx + ((muBiliState.page || 1) > 1 ? (" · P" + muBiliState.page) : "") + (paused ? " · 已暂停" : "");
  }
  const tg = document.getElementById("muBiliTog"); if (tg) tg.textContent = paused ? "▶" : "⏸";
  const mt = document.getElementById("muBiliMute");
  if (mt){
    mt.style.display = "";
    mt.textContent = muBiliMuted ? "🔇" : "🔊";
    mt.classList.toggle("on", muBiliMuted);
    mt.title = muBiliMuted ? "取消静音（仅自己）" : "静音（仅自己）";
  }
  const pv = document.getElementById("muBiliPauseVeil");
  if (pv) pv.classList.toggle("on", paused);
}
function muBiliSetMode(mode){
  if (mode !== "audio" && mode !== "video" && mode !== "mini") return;
  muBiliViewMode = mode;
  try{ localStorage.setItem("xzMuBiliMode", mode); }catch(e){}
  muBiliPaintHeader();
  if (mode === "audio") toast(biliEngine === "hd" ? "🎵 音源模式：视频已隐藏，音频继续播放（720P 移动源无音量滑块）" : "🎵 音源模式：底部控制条可直接拖音量 / 进度（音源 192K）");
  else if (mode === "video") toast(biliEngine === "hd" ? "🎬 已展开视频（720P 画面；音量用系统音量或切 🔊 可调音量）" : "🎬 已展开视频（360P 画面 + 可调音量；要 720P 画面切 🖼 720P）");
  else toast("⧉ 已最小化为小窗，可边听边逛");
}
function muBiliReloadCurrent(){
  const h = document.getElementById("muStage");
  if (!h || h.dataset.kind !== "bili" || !muBiliState) return;
  const fr = h.querySelector("iframe");
  if (!fr) return;
  const pos = muBiliApproxPos();
  muBiliState.startPos = pos;
  muBiliState.startedAt = Date.now();
  if (muBiliState.paused){ try{ fr.src = "about:blank"; }catch(e){} return; }
  try{ fr.src = biliEmbed(muBiliState.bv, muBiliState.page, { start:pos, autoplay:true, muted:muBiliMuted }); }catch(e){}
}
function muBiliSetPaused(paused, pos){
  const h = document.getElementById("muStage");
  if (!h || h.dataset.kind !== "bili" || !muBiliState) return;
  muBiliState.paused = !!paused;
  muBiliState.startPos = Math.max(0, Number(pos) || 0);
  muBiliState.startedAt = Date.now();
  const fr = h.querySelector("iframe");
  if (paused){
    if (fr){ try{ fr.src = "about:blank"; }catch(e){} }
  } else if (fr){
    try{ fr.src = biliEmbed(muBiliState.bv, muBiliState.page, { start:muBiliState.startPos, autoplay:true, muted:muBiliMuted }); }catch(e){}
  }
  muBiliPaintHeader();
}
function muBiliToggleMute(){
  muBiliMuted = !muBiliMuted;
  try{ localStorage.setItem("xzMuBiliMuted", muBiliMuted ? "1" : "0"); }catch(e){}
  if (muBiliState){
    const pos = muBiliApproxPos();
    muBiliState.startPos = pos;
    muBiliState.startedAt = Date.now();
    const h = document.getElementById("muStage");
    const fr = h && h.dataset.kind === "bili" ? h.querySelector("iframe") : null;
    if (fr && !muBiliState.paused){
      try{ fr.src = biliEmbed(muBiliState.bv, muBiliState.page, { start:pos, autoplay:true, muted:muBiliMuted }); }catch(e){}
    }
  }
  muBiliPaintHeader();
  toast(muBiliMuted ? "🔇 已静音（仅自己，不影响别人）" : ("🔊 已取消静音（仅自己）" + (biliEngine === "vol" ? "；音量大小可拖播放器右下角 🔊 滑块" : "")));
}
function muBiliTogglePlay(){
  const live = muLive;
  if (!live || live.state === "stop") return;
  if (live.state === "pause") muLiveResumeControl(); else muLivePauseControl();
}
function muOpenBiliStage(it, liveSt){
  const bv = it.bv || bvOf(it.t);
  if (!bv) return null;
  muBiliInitMode();
  const page = Math.max(1, parseInt(it.page, 10) || 1);
  const openUrl = "https://www.bilibili.com/video/" + encodeURIComponent(bv) + (page > 1 ? ("?p=" + page) : "");
  const title = it.t || ("B站视频 · " + bv);
  const paused = !!(liveSt && liveSt.state === "pause");
  let pos = 0;
  if (liveSt && liveSt.state !== "pause" && typeof muLiveTargetPos === "function"){
    try{ pos = Math.max(0, Math.floor(muLiveTargetPos(liveSt) || 0)); }catch(e){}
  } else if (liveSt && liveSt.pos){ pos = Math.max(0, Math.floor(Number(liveSt.pos) || 0)); }
  const mutedNow = muBiliMuted;
  muBiliState = { sid:(liveSt && liveSt.sid) || "", bv, page, startPos:pos, startedAt:Date.now(), paused, muted:mutedNow };
  const initSrc = paused ? "about:blank" : biliEmbed(bv, page, { start:pos, autoplay:true, muted:mutedNow });
  const inner = `<iframe id="muBiliFrame" src="${esc(initSrc)}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen frameborder="0" scrolling="no" referrerpolicy="no-referrer-when-downgrade" title="${esc(title)}"></iframe>
    <div class="mu-vol-deck" aria-hidden="true"><span class="mu-vol-eq"><i></i><i></i><i></i><i></i><i></i></span><div class="mu-vol-tx"><b>${esc(title)}<em>音源模式 · 高码率 192K</em></b><span>悬停右下角 <kbd>🔊</kbd> 拖动滑块调音量 · 也可切「🖼 720P」看高清画面</span></div></div>
    <span class="mu-vol-slot" aria-hidden="true"></span>
    <div class="mu-bili-veil" id="muBiliPauseVeil"><b>⏸ 全场已暂停</b><span>任何人点 ▶ 继续播放</span></div>`;
  const extraBtns = `<span class="mu-mode-seg mu-engine-seg" role="group" aria-label="B站播放引擎">
      <button type="button" class="mu-mode-b" data-bili-engine="vol" title="可调音量：官方外链播放器（音源 192K，画面 360P）">🔊<i>可调音量</i></button>
      <button type="button" class="mu-mode-b" data-bili-engine="hd" title="720P 高清：免登录 720P 画面（移动源仅静音/系统音量）">🖼<i>720P</i></button>
    </span><span class="mu-mode-seg" role="group" aria-label="B站播放视图">
      <button type="button" class="mu-mode-b" data-bili-mode="audio" title="仅音源：隐藏视频，音频继续">🎵<i>音源</i></button>
      <button type="button" class="mu-mode-b" data-bili-mode="video" title="展开视频画面">🎬<i>视频</i></button>
      <button type="button" class="mu-mode-b" data-bili-mode="mini" title="最小化为悬浮小窗">⧉<i>小窗</i></button>
    </span><button type="button" id="muBiliTog" title="暂停 / 继续全场">${paused ? "▶" : "⏸"}</button><button type="button" id="muBiliMute" title="静音（仅自己）">${muBiliMuted ? "🔇" : "🔊"}</button>`;
  const host = muStage(title, "B 站 · 完整播放" + (page > 1 ? (" · P" + page) : ""), inner, "v16", { kind:"bili", sid:(liveSt && liveSt.sid) || "", bv, openUrl, extraBtns });
  host.querySelectorAll("[data-bili-mode]").forEach(b => { b.onclick = () => muBiliSetMode(b.dataset.biliMode); });
  host.querySelectorAll("[data-bili-engine]").forEach(b => { b.onclick = () => { if (biliEngine !== b.dataset.biliEngine){ biliEngineSet(b.dataset.biliEngine); } }; });
  const tg = document.getElementById("muBiliTog"); if (tg) tg.onclick = muBiliTogglePlay;
  const mt = document.getElementById("muBiliMute"); if (mt) mt.onclick = muBiliToggleMute;
  muBiliPaintHeader();
  muMarkPlaying();
  return host;
}
function muBiliStageActive(){
  const h = document.getElementById("muStage");
  return !!(h && h.classList.contains("on") && h.dataset.kind === "bili");
}
function muCloseStage(){
  const h = document.getElementById("muStage");
  if (h){ h.classList.remove("on", "bili-audio", "bili-video", "bili-mini", "bili-paused", "engine-vol", "engine-hd"); h.removeAttribute("data-kind"); h.removeAttribute("data-sid"); h.removeAttribute("data-bv"); h.innerHTML = ""; }
  muBiliState = null;
}
function muBiliStageClose(){
  const h = document.getElementById("muStage");
  const sid = h ? h.dataset.sid : "";
  if (muAudioRole === "lead" && muLiveSong && muLiveSong.kind === "bili"){
    const reqId = muCurReqId;
    muCloseStage();
    if (reqId){ muCurReqId = 0; try{ muFinishRequest(reqId, muLiveSong); }catch(e){} }
    try{ muLiveEndLocal(0); }catch(e){}
  } else if (muAudioRole === "follow" && sid && sid === muLiveAppliedSid && muLiveFollow){
    muLiveLeave();
    muLiveRenderBanner();
    return;
  } else {
    muCloseStage();
  }
}

/* ---------- 播放条 ---------- */
function fmtT(s){ if (!isFinite(s) || s < 0) s = 0; s = Math.floor(s); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }

function muAudioPlay(a, live){
  if (!a || !a.url) return toast("这首没有可播放的地址");
  const follow = !!(live && live.follow);
  const reqId = (!follow && a._reqId && muFrom === "queue") ? a._reqId : 0;
  const startPaused = !!(follow && live.paused);
  try{ muListenFlush(true); }catch(e){}
  muCloseStage();
  const audio = new Audio();
  MU_AUDIO_POOL.add(audio);
  muStopAllMusicAudios(audio);
  muAudio = audio; audio.preload = "auto"; audio.volume = muVol; audio.src = a.url;
  try{ xzUpdateMediaSession(a); }catch(e){}
  const bar = muBar(); bar.classList.add("on");
  const bad = a.kind === "itunes";
  const subTitle = () => {
    if (follow){
      const st = (live && live.state) || {};
      const who = st.by ? " · " + st.by + " 发起" : "";
      return (a.a || "") + (st.state === "pause" ? " · 一起听 · 已暂停" : " · 一起听" + who);
    }
    if (muAudioRole === "lead") return (a.a || "") + " · 一起听 · 你发起";
    return (a.a || "") + (bad ? " · 30 秒试听" : " · 完整版");
  };
  bar.innerHTML = `<div class="mu3-top">
      <div class="mu-art">${a.art ? `<img src="${esc(a.art)}" width="40" height="40" loading="lazy" decoding="async" alt="">` : "♪"}</div>
      <div class="mu-t"><b>${esc(a.t || "播放中")}</b><span id="muSub2">${esc(subTitle())}</span></div>
      <button id="muTog">${startPaused ? "▶" : "⏸"}</button><button id="muVolB" title="静音">${muVol > 0 ? "🔊" : "🔇"}</button>
      <button id="muLoopB" title="单曲循环" style="${muLoop ? "background:rgba(226,96,123,.55)" : ""}">🔁</button>
      <button id="muWaveB" title="声浪 · 音乐可视化" onclick="event.stopPropagation();try{XZ.wave.open()}catch(e){}">声浪</button>
      <button id="muX">✕</button>
    </div>
    <div class="mu3-bot">
      <span id="muTC">0:00</span>
      <i class="mu3-seek" id="muSeek"><i id="muProg"></i></i>
      <span id="muTD">--:--</span>
      <button id="muNextA" class="mu3-nx">⏭</button>
    </div>
    <div class="mu3-vol">
      <span class="mu3-vl">音量</span>
      <input type="range" id="muVolR" min="0" max="100" step="1" value="${Math.round(muVol * 100)}" style="--p:${Math.round(muVol * 100)}%" aria-label="音量">
      <span id="muVolP">${Math.round(muVol * 100)}%</span>
    </div>`;
  const prog = document.getElementById("muProg"), tc = document.getElementById("muTC"), td = document.getElementById("muTD"), sub = document.getElementById("muSub2");
  audio.ontimeupdate = () => {
    if (muAudio !== audio) return;
    const d = audio.duration;
    if (prog && isFinite(d) && d > 0) prog.style.width = (audio.currentTime / d * 100) + "%";
    if (tc) tc.textContent = fmtT(audio.currentTime);
    if (td) td.textContent = isFinite(d) ? fmtT(d) : "--:--";
  };
  audio.onloadedmetadata = () => {
    if (muAudio !== audio) return;
    if (td) td.textContent = fmtT(audio.duration);
    const liveStillCurrent = !live || !muLive || (muLive.sid === live.sid && Number(muLive.rev) === Number(live.rev));
    if (live && live.pos > 0 && liveStillCurrent){
      const d = audio.duration;
      if (follow && isFinite(d) && d > 0 && live.pos >= d - 0.25){
        try{ audio.pause(); audio.currentTime = d; }catch(e){}
        const tg = document.getElementById("muTog"); if (tg) tg.textContent = "▶";
        if (sub) sub.textContent = (a.a ? a.a + " · " : "") + "一起听 · 等待下一首…";
      } else if (Math.abs((audio.currentTime || 0) - live.pos) > 1.2){ try{ audio.currentTime = live.pos; }catch(e){} }
    }
  };
  audio.onwaiting = () => { if (muAudio !== audio) return; if (sub) sub.textContent = (a.a || "") + " · 加载中…"; };
  audio.onplaying = () => { if (muAudio !== audio) return; if (sub) sub.textContent = subTitle(); try{ muLiveTrack(); }catch(e){} try{ if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "playing"; }catch(e){} };
  audio.onpause = () => { if (muAudio !== audio) return; try{ muListenFlush(true); }catch(e){} try{ if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "paused"; }catch(e){} };
  audio.onerror = () => {
    if (muAudio !== audio) return;
    if (a.kind === "nc"){
      const pi = (a.pi || 0) + 1;
      if (pi < MU_PX.length){ a.pi = pi; audio.src = ncUrl(a.id, pi); audio.play().catch(() => {}); return; }
    }
    if (reqId){
      toast("《" + (a.t || "这首") + "》放不出来，已从点歌台跳过");
      muQueueDropFailed(reqId);
      return;
    }
    toast("这首放不出来（可能没版权），换一首");
    if (muFrom === "pl" && muAuto && muPl && muPl.length > 1){
      setTimeout(() => { try{ muNext(); }catch(e){} }, 250);
      return;
    }
    hideAudioBar();
  };
  audio.onended = () => {
    if (muAudio !== audio) return;
    try{ muListenFlush(true); }catch(e){}
    if (muLoop){ audio.currentTime = 0; audio.play().catch(() => {}); return; }
    if (follow){ if (sub) sub.textContent = (a.a || "") + " · 一起听 · 等待下一首…"; return; }
    const finishedSong = a._song || a;
    const wasQueue = !!(reqId && muFrom === "queue");
    if (wasQueue){
      const ok = muAdvanceQueueAfterFinish(reqId, finishedSong, !!(muAuto && !muLoop));
      if (!ok){
        if (muAudioRole === "lead") muLiveEndLocal(0, { doneReq: reqId });
        hideAudioBar();
      }
      return;
    }
    if (reqId) muFinishRequest(reqId, finishedSong);
    if (muAuto){
      const ok = muNext();
      if (ok === false){
        if (muAudioRole === "lead") muLiveEndLocal(0);
        hideAudioBar();
      }
    } else {
      if (muAudioRole === "lead") muLiveEndLocal(audio.currentTime || 0);
      hideAudioBar();
    }
  };
  document.getElementById("muTog").onclick = () => {
    if (follow || muAudioRole === "follow"){
      // v46：音乐区强制全场一起听，跟随者点暂停/继续也会同步给所有人（接管为新会话）
      if (audio.paused){
        if (muLive && muLive.state === "pause"){ muLiveResumeControl(); return; }
        muLivePlayBlocked = false;
        if (muLive && muLive.sid === muLiveAppliedSid){
          const pos = muLiveTargetPos(muLive);
          const dur = (isFinite(audio.duration) && audio.duration > 0) ? audio.duration : 0;
          if (dur && pos >= dur - 0.2 && (audio.ended || (audio.currentTime || 0) >= dur - 0.25)){
            if (sub) sub.textContent = (a.a ? a.a + " · " : "") + "一起听 · 等待下一首…";
            return;
          }
          try{ audio.currentTime = pos; }catch(e){}
        }
        const p = audio.play();
        if (p && p.catch) p.catch(() => toast("点一下播放键试试"));
        document.getElementById("muTog").textContent = "⏸";
        if (sub) sub.textContent = subTitle();
      } else {
        muLivePauseControl(); return;
      }
      muLiveRenderBanner();
      muLiveDockPaint();
      try{ muLiveTrack(true); }catch(e){}
      return;
    }
    if (audio.paused){
      const p = audio.play(); if (p && p.catch) p.catch(() => {});
      document.getElementById("muTog").textContent = "⏸";
      if (muAudioRole === "lead") muLivePublish("play", audio.currentTime || 0);
    } else {
      audio.pause(); document.getElementById("muTog").textContent = "▶";
      if (muAudioRole === "lead") muLivePublish("pause", audio.currentTime || 0);
    }
  };
  document.getElementById("muX").onclick = () => {
    if (muAudioRole === "follow" && muLiveFollow && muLive && muLive.state !== "stop"){ muLiveLeave(); return; }
    hideAudioBar();
    toast("已收起播放栏，音乐继续播放；进音乐厅可重新控制");
  };
  document.getElementById("muNextA").onclick = muNext;
  document.getElementById("muLoopB").onclick = (e) => {
    muLoop = !muLoop; localStorage.setItem("muLoop", muLoop ? "1" : "0");
    e.currentTarget.style.background = muLoop ? "rgba(226,96,123,.55)" : "";
    toast(muLoop ? "单曲循环开" : "单曲循环关");
  };
  const setVol = (v) => {
    v = Math.min(1, Math.max(0, Math.round(v * 100) / 100));
    if (v > 0) muLastVol = v;
    muVol = v;
    audio.volume = v;
    try{ localStorage.setItem("muVol", String(v)); }catch(e){}
    const ico = document.getElementById("muVolB"); if (ico){ ico.textContent = v > 0 ? "🔊" : "🔇"; ico.title = v > 0 ? "静音" : "取消静音"; }
    const rg = document.getElementById("muVolR"), pct = document.getElementById("muVolP");
    if (rg){ rg.value = Math.round(v * 100); rg.style.setProperty("--p", Math.round(v * 100) + "%"); }
    if (pct) pct.textContent = Math.round(v * 100) + "%";
  };
  document.getElementById("muVolB").onclick = () => {
    setVol(audio.volume > 0 ? 0 : (muLastVol || 0.9));
    toast(muVol > 0 ? "音量 " + Math.round(muVol * 100) + "%" : "已静音");
  };
  const volR = document.getElementById("muVolR");
  if (volR){
    volR.oninput = () => setVol(+volR.value / 100);
    volR.onchange = () => { try{ volR.blur(); }catch(e){} };
  }
  const seek = document.getElementById("muSeek");
  if (seek) seek.onclick = (ev) => {
    ev.stopPropagation();
    if (follow) return toast("一起听中，进度跟着主持人走");
    const r = seek.getBoundingClientRect();
    if (!isFinite(audio.duration) || !audio.duration) return;
    const k = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
    audio.currentTime = k * audio.duration;
    if (muAudioRole === "lead") muLivePublish(audio.paused ? "pause" : "play", audio.currentTime);
  };
  if (live && live.pos > 0){ try{ audio.currentTime = live.pos; }catch(e){} }
  const bgHold = !!(muBgOff && follow && !onMusicTab());
  if (bgHold) muBgPausedByLeave = true;
  if (startPaused || bgHold){
    const t = document.getElementById("muTog"); if (t) t.textContent = "▶";
  } else {
    audio.play().then(() => {
      if (muAudio !== audio) return;
      const t = document.getElementById("muTog"); if (t) t.textContent = "⏸";
      if (sub) sub.textContent = subTitle();
    }).catch(() => {
      if (muAudio !== audio) return;
      if (follow){
        muLivePlayBlocked = true;
        const t = document.getElementById("muTog"); if (t) t.textContent = "▶";
        muLiveBlocked(live && live.state);
      } else {
        toast("浏览器拦了自动播放，点一下播放键");
        if (muAudioRole === "lead") muLivePublish("pause", audio.currentTime || 0);
      }
    });
  }
  muMarkPlaying();
  if (!follow && muAudioRole === "lead"){
    muLivePublish("play", (live && live.pos) || 0);
  }
}

function muMetingParams(url){
  try{
    const u = new URL(String(url || ""), location.href);
    if (!/meting|noome/i.test(u.hostname + u.pathname)) return null;
    return { host:u.hostname, server:u.searchParams.get("server") || "", type:u.searchParams.get("type") || "", id:u.searchParams.get("id") || "" };
  }catch(e){ return null; }
}
function muNeedsResolve(it){
  if (!it) return false;
  const p = muMetingParams(it.url);
  if (p && p.type === "url") return true;
  if (it.kind === "url" && !it.url && it.id) return true;
  return false;
}
function muMatchNorm(v){
  return String(v || "").toLowerCase()
    .replace(/[（(【\[].*?[）)】\]]/g, "")
    .replace(/[\s\-—_·.,，、\/&?？！!：:'"“”‘’]/g, "");
}
function muMatchTokens(v){
  return String(v || "").toLowerCase().split(/[\/,，、&;；|]+/).map(muMatchNorm).filter(Boolean);
}
function muPickSearchMatch(arr, titleKey, artistKey, it){
  const wt = muMatchNorm(it && it.t), wa = muMatchTokens(it && it.a);
  let best = null, bestScore = -1;
  (arr || []).forEach(x => {
    if (!x || typeof x !== "object") return;
    const xt = muMatchNorm(x[titleKey]);
    if (!xt || !wt) return;
    let score = 0;
    if (xt === wt) score += 100;
    else if (xt.length >= 2 && wt.length >= 2 && (xt.includes(wt) || wt.includes(xt))) score += 60;
    else return;
    const xa = muMatchTokens(x[artistKey]);
    if (wa.length && xa.length && wa.some(a => xa.some(b => a === b || a.includes(b) || b.includes(a)))) score += 50;
    else score += 5;
    if (score > bestScore){ bestScore = score; best = x; }
  });
  return best;
}
async function muAudioProbe(u){
  const opts = [{ method:"HEAD" }, { method:"GET", headers:{ Range:"bytes=0-2047" } }];
  for (let i = 0; i < opts.length; i++){
    const ctrl = new AbortController();
    const tm = setTimeout(() => { try{ ctrl.abort(); }catch(e){} }, 7500);
    try{
      const r = await fetch(u, Object.assign({ cache:"no-store", signal:ctrl.signal }, opts[i]));
      clearTimeout(tm);
      const ct = String(r.headers.get("content-type") || "").toLowerCase();
      if ((r.ok || r.status === 206) && (/audio|octet-stream|mpegurl/i.test(ct) || !ct)) return true;
      if (i === 0 && (r.status === 405 || r.status === 400)) continue;
      return false;
    }catch(e){ clearTimeout(tm); }
  }
  return false;
}
async function muVkeysSearch(server, word){
  const r = await fetch("https://api.vkeys.cn/v2/music/" + server + "?word=" + encodeURIComponent(word), { cache:"no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  const arr = d && d.data;
  if (Array.isArray(arr)) return arr;
  return arr && typeof arr === "object" ? [arr] : [];
}
async function muResolveImported(it){
  const p = muMetingParams(it && it.url);
  const server = p && p.server;
  const sid = (p && p.id) || (it && it.id) || "";
  if (server === "tencent" && sid){
    const u = "https://meting.noome.cn/api?server=tencent&type=url&id=" + encodeURIComponent(sid);
    if (await muAudioProbe(u)) return { kind:"url", url:u };
  }
  // 酷狗或 QQ 原链解析失败：按歌名 + 歌手匹配 QQ 曲库，再用 noome 取可播地址
  const word = [it && it.t, it && it.a].filter(Boolean).join(" ").trim();
  if (word){
    try{
      const arr = await muVkeysSearch("tencent", word);
      const best = muPickSearchMatch(arr, "song", "singer", it);
      if (best && best.mid){
        const u2 = "https://meting.noome.cn/api?server=tencent&type=url&id=" + encodeURIComponent(best.mid);
        if (await muAudioProbe(u2)) return { kind:"url", url:u2, matched:[best.song || "", best.singer || ""] };
      }
    }catch(e){}
    try{
      const arr = await muVkeysSearch("netease", word);
      const best = muPickSearchMatch(arr, "song", "singer", it);
      if (best && best.id) return { kind:"nc", id:String(best.id), pi:0, url:ncUrl(best.id, 0), matched:[best.song || "", best.singer || ""] };
    }catch(e){}
  }
  return null;
}
async function muPlayItem(it, idx, from){
  if (!it) return;
  const seq = ++muPlaySeq;
  muLivePlayBlocked = false;
  muCurReqId = from === "pl" ? 0 : (it._reqId || 0);
  muFrom = from === "pl" ? "pl" : "queue";
  try{ localStorage.setItem("muLast", JSON.stringify({ kind: it.kind, id: it.id, bv: it.bv, page: it.page || 1, t: it.t, a: it.a, art: it.art, url: it.url })); }catch(e){}
  if (from !== "pl"){
    if (typeof idx === "number" && idx >= 0) muI = idx;
    else if (!it._reqId) muI = -1;
  }
  try{ muListenFlush(true); }catch(e){}
  muStopAllMusicAudios(null);
  muAudio = null;
  if (it.kind === "bili"){
    muResolveFails = 0;
    const bv = it.bv || bvOf(it.t);
    if (!bv) return toast("这条没有 B 站号");
    const page = Math.max(1, parseInt(it.page, 10) || 1);
    it = Object.assign({}, it, { bv, page });
    muStopAllMusicAudios(null);
    muAudio = null;
    hideAudioBar();
    muCloseStage();
    muLiveNewSession(it);
    muOpenBiliStage(it, null);
    muLivePublish("play", 0);
  } else if (it.kind === "nc"){
    muResolveFails = 0;
    muLiveNewSession(it);
    muAudioPlay({ kind: "nc", id: it.id, pi: 0, t: it.t, a: it.a || "网易云", art: it.art || "", url: ncUrl(it.id, 0), _reqId: muCurReqId, _song: { kind: "nc", id: it.id, url: it.url || "", t: it.t, a: it.a || "", bv: it.bv || "" } });
  } else {
    const origin = { kind: it.kind, id: it.id, url: it.url || "", t: it.t || "", a: it.a || "", bv: it.bv || "" };
    let play = Object.assign({}, it);
    if (from === "pl") play._reqId = 0;
    if (muNeedsResolve(it)){
      toast("正在解析《" + (it.t || "歌曲") + "》…");
      let res = null;
      try{ res = await muResolveImported(it); }catch(e){}
      if (seq !== muPlaySeq) return;
      if (!res || !res.url){
        muResolveFails++;
        hideAudioBar();
        if (muAudioRole === "lead") muLiveEndLocal(0);
        const canSkip = (muFrom === "pl" && muPl && muPl.length > 1) || (muFrom === "queue" && muQ && muQ.length > 1);
        if (canSkip && muResolveFails < 6){
          toast("《" + (it.t || "这首") + "》暂时没找到可播源，自动跳下一首");
          setTimeout(() => { if (seq === muPlaySeq) muNext(); }, 350);
        } else {
          toast("这首暂时没找到可播版本，换一首试试");
        }
        return;
      }
      muResolveFails = 0;
      play = Object.assign({}, it, res);
    } else {
      muResolveFails = 0;
    }
    const audioSong = Object.assign({}, play, { _song: origin });
    muLiveNewSession(play);
    muAudioPlay(audioSong);
    if (play.matched && play.matched.length){
      const mt = play.matched[0] || it.t || "歌曲", ma = play.matched[1] || "";
      setTimeout(() => toast("已匹配可播版本：" + mt + (ma ? " - " + ma : "")), 60);
    }
  }
}

function muMarkPlaying(){
  document.querySelectorAll("#muQ2 .mu-q").forEach((el, i) => el.classList.toggle("on", i === muI));
  // v51：起播瞬间立刻刷新全局播放条，不等 450ms ticker（手感瞬发）
  try{ if (typeof muPaintNowBar === "function") muPaintNowBar(); }catch(e){}
}

function muNext(){
  if (muFrom === "pl" && muPl && muPl.length){
    let n = muPlI + 1;
    if (n >= muPl.length){
      if (muLoop) n = 0;
      else if (muQ && muQ.length){
        muFrom = "queue"; muCurReqId = 0; muI = 0;
        toast("歌单放完，接着放点歌台");
        muPlayItem(muQ[0], 0);
        return true;
      } else { toast("歌单放完了"); return false; }
    }
    muPlI = n;
    muPlayItem(muPl[n], -1, "pl");
    return true;
  }
  if (!muQ.length){ toast("点歌台还是空的"); return false; }
  let cur = -1;
  if (muCurReqId) cur = muQ.findIndex(x => String(x._reqId) === String(muCurReqId));
  else if (muI >= 0 && muI < muQ.length) cur = muI;
  let n;
  if (cur >= 0){
    n = cur + 1;
    if (n >= muQ.length){
      if (muQ.length <= 1 && !muLoop){ toast("点歌台没有下一首了"); return false; }
      n = 0;
    }
  } else n = 0;
  muI = n;
  muPlayItem(muQ[n], n);
  return true;
}

/* ---------- 搜索：vkeys 与 meting 同时查（谁快先用谁，慢的回来再补更多），都失败再 iTunes 试听 ---------- */
const MU_SEARCH_VIS = 8;
function muSearchFetch(url, ms){
  return muTimeout(fetch(url, { cache: "no-store" }), ms || 5000);
}
async function muSearchVkeys(q){
  const r = await muSearchFetch("https://api.vkeys.cn/v2/music/netease?word=" + encodeURIComponent(q), 4500);
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  const arr = (d.data || []).filter(x => x && x.id);
  if (!arr.length) throw new Error("empty");
  return arr.map(x => ({ kind: "nc", id: String(x.id), t: x.song || "", a: x.singer || "", art: String(x.cover || x.pic || "").replace(/^http:\/\//i, "https://"), alb: x.album || "" }));
}
async function muSearchMeting(q){
  const r = await muSearchFetch(MU_PROXY + "?server=netease&type=search&id=" + encodeURIComponent(q), 5000);
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  const arr = (Array.isArray(d) ? d : []).filter(x => x && x.url);
  if (!arr.length) throw new Error("empty");
  return arr.map(x => {
    const m = String(x.url).match(/[?&]id=(\d+)/);
    const id = m ? m[1] : "";
    if (!id) return null;
    return { kind: "nc", id, t: x.name || x.title || "", a: x.artist || x.author || "", art: String(x.pic || "").replace(/^http:\/\//i, "https://"), raw: x.url };
  }).filter(x => x && x.t);
}
async function muSearchItunes(q){
  const u = "https://itunes.apple.com/search?term=" + encodeURIComponent(q) + "&country=jp&media=music&limit=25";
  let d = null;
  try{ const r = await muSearchFetch(u, 5000); d = await r.json(); }
  catch(e){ d = await muJsonp(u); }
  const list = (d.results || []).filter(x => x.previewUrl && x.kind === "song");
  if (!list.length) throw new Error("empty");
  return list.map(x => ({ kind: "itunes", t: x.trackName, a: x.artistName, art: (x.artworkUrl100 || "").replace("100x100", "200x200"), url: x.previewUrl }));
}
function muSearchKey(x){
  const id = (x && (x.id || x.url)) || (((x && x.t) || "") + "|" + ((x && x.a) || ""));
  return String((x && x.kind) || "") + ":" + String(id).toLowerCase();
}
function muSearchRowHtml(x, i){
  return `<div class="mu-row${i >= MU_SEARCH_VIS ? " mu-row-x" : ""}">
        <div class="mu-art">${x.art ? `<img src="${esc(x.art)}" width="40" height="40" alt="" loading="lazy">` : "♪"}</div>
        <div class="mu-t"><b>${esc(x.t)}</b><span>${esc(x.a)}${muCountChip(x)}</span></div>
        ${muLikeBtn(x)}
        <button class="mu-play" data-i="${i}">▶</button>
        <button class="mu-add" data-i="${i}">点歌</button>
      </div>`;
}
function muBindSearchRows(box, data){
  box.querySelectorAll(".mu-play").forEach(b => b.onclick = () => muPlayItem(data[+b.dataset.i]));
  box.querySelectorAll(".mu-add").forEach(b => b.onclick = () => muAdd(data[+b.dataset.i], b));
  muBindLikes(box);
}
function muSearchMoreSync(box, n){
  if (!box) return;
  let more = box.querySelector(".mu-more");
  if (n <= MU_SEARCH_VIS){ if (more) more.remove(); return; }
  if (!more){
    more = document.createElement("button");
    more.type = "button";
    more.className = "mu-more";
    box.appendChild(more);
    more.onclick = () => {
      const on = box.classList.toggle("mu-exp");
      muSearchMoreSync(box, (window.__muData || []).length);
      if (on && more.scrollIntoView) more.scrollIntoView({ block: "nearest" });
    };
  }
  more.textContent = box.classList.contains("mu-exp") ? "收起 ▴" : `展开全部 ${n} 首 ▾`;
}
function muRenderSearchResults(data, src, cached, stale, shared){
  const box = document.getElementById("muRes");
  if (!box || !data) return;
  window.__muData = data;
  box.classList.remove("mu-exp");
  const tag = stale ? "⚠ 搜索源暂时不通 · 这是上次的结果 · " : (cached ? "⚡ 缓存结果 · " : (shared ? "⚡ 成员共享缓存 · 正在刷新 · " : ""));
  box.innerHTML = `<div class="mu3-tip">${tag}共 ${data.length} 首 · ${src === "完整" ? "点「点歌」直接放<b>整首</b>" : "点歌放 30 秒试听（搜索源降级了）"}</div>` +
    `<div class="mu-rows">` + data.map((x, i) => muSearchRowHtml(x, i)).join("") + `</div>`;
  muSearchMoreSync(box, data.length);
  muBindSearchRows(box, data);
}

async function muAddBili(bi, raw, title, btn){
  if (!bi || !bi.bv) return false;
  const item = { kind:"bili", bv:bi.bv, page:bi.page || 1, t:(title || "").trim() || biliShareTitle(raw) || ("B站视频 · " + bi.bv), a:"哔哩哔哩", art:"", url:"" };
  await muAdd(item, btn);
  return true;
}

async function muSearch(q){
  const box = document.getElementById("muRes");
  if (!box) return;
  q = String(q || "").trim();
  if (!q){ box.innerHTML = `<div class="mu-hint">输入歌名/歌手，或直接贴 B 站链接 / BV 号。</div>`; return; }
  // 直接贴链接：B 站链接 / BV / av 直接进点歌台并打开播放；普通 http 链接按直链音频处理
  if (/^https?:\/\//i.test(q) || /BV[0-9A-Za-z]{10}/.test(q) || /\bav\d{3,}\b/i.test(q) || /(?:b23\.tv|bilibili\.com)/i.test(q)){
    const bi = biliInfoOf(q);
    if (bi && bi.short){
      box.innerHTML = `<div class="mu-hint">这是 b23.tv 短码链接，网页里读不到对应的 BV 号。请先在浏览器打开一次后复制完整链接（含 <b>BV…</b>），或直接粘贴 BV 号，就能站内直开播放。</div>`;
      return;
    }
    if (bi){
      box.innerHTML = `<div class="mu-hint">识别到 B 站视频 <b>${esc(bi.bv)}</b>，正在直接点歌并打开播放…</div>`;
      await muAddBili(bi, q, "", null);
      return;
    }
    if (/^https?:\/\//i.test(q)){
      box.innerHTML = `<div class="mu-hint">识别到直链，正在直接点歌播放…</div>`;
      await muAdd({ kind:"url", url:q, t:"直链音频" }, null);
      return;
    }
  }
  const ck = q.toLowerCase();
  const cached = muSearchCache[ck];
  if (cached && cached.data && Date.now() - (cached.at || 0) < 10 * 60 * 1000){
    muRenderSearchResults(cached.data, cached.src || "完整", true);
    return;
  }
  const seq = ++muSearchSeq;
  box.innerHTML = `<div class="mu-hint">搜索中…<small>（多个音源同时查，谁快先用谁；搜过一次会缓存，下次瞬发）</small></div>`;
  // v73：别人搜过的词，先把共享缓存铺出来（不等外网），实时结果回来再替换
  const dbP = muSearchDbGet(ck);
  let sharedShown = false;
  dbP.then(db => {
    if (seq !== muSearchSeq || sharedShown || !db || !db.data || !db.data.length) return;
    sharedShown = true;
    muRenderSearchResults(db.data, db.src || "完整", false, false, true);
  }).catch(() => {});
  const vkP = muSearchVkeys(q).then(d => ({ d, src: "完整", from: "vkeys" }));
  const mtP = muSearchMeting(q).then(d => ({ d, src: "完整", from: "meting" }));
  const racers = [vkP, mtP];
  const race = new Promise((resolve, reject) => {
    let fail = 0;
    racers.forEach(p => p.then(resolve, () => { if (++fail >= racers.length) reject(new Error("all")); }));
  });
  let got = null;
  try{ got = await race; }catch(e){}
  if (seq !== muSearchSeq) return;
  if (!got){
    try{ got = { d: await muSearchItunes(q), src: "试听", from: "itunes" }; }catch(e){}
  }
  if (seq !== muSearchSeq) return;
  if (!got || !got.d || !got.d.length){
    // v73：所有音源都挂了，先给本地旧缓存，再给全站共享的过期缓存（都标清楚是旧结果）
    if (cached && cached.data && cached.data.length){
      muRenderSearchResults(cached.data, cached.src || "完整", false, true);
      toast("搜索源暂时不通，先给你看上次搜到的结果");
      return;
    }
    const dbStale = await muSearchDbGet(ck, true);
    if (dbStale && dbStale.data && dbStale.data.length){
      muRenderSearchResults(dbStale.data, dbStale.src || "完整", false, true);
      toast("搜索源暂时不通，先给你看成员之前搜到的结果");
      return;
    }
    box.innerHTML = `<div class="mu-hint">没搜到，或者搜索服务暂时不通。换个关键词（日文原名/罗马音）再试，稍后再点一次搜索。</div>`;
    return;
  }
  const data = got.d.slice();
  const src = got.src;
  sharedShown = true;
  muCachePut(q, data, src);
  muHistPush(q);
  muSearchDbPut(q, data, src);
  muRenderSearchResults(data, src, false);
  // 另一个音源稍后返回：把多出来的歌去重后补到列表尾部并更新「展开」按钮，不打断当前浏览
  const mergeExtra = r => {
    if (seq !== muSearchSeq || !r || r.from === got.from) return;
    const seen = new Set(data.map(muSearchKey));
    const before = data.length;
    (r.d || []).forEach(x => {
      if (!x) return;
      const k = muSearchKey(x);
      if (seen.has(k)) return;
      seen.add(k);
      data.push(x);
    });
    if (data.length === before) return;
    muCachePut(q, data, src);
    muSearchDbPut(q, data, src);
    const cur = document.getElementById("muRes");
    if (!cur || !cur.querySelector(".mu-rows")) return;
    const rows = cur.querySelector(".mu-rows");
    const start = rows.children.length;
    rows.insertAdjacentHTML("beforeend", data.slice(start).map((x, k) => muSearchRowHtml(x, start + k)).join(""));
    muBindSearchRows(cur, data);
    const tip = cur.querySelector(".mu3-tip");
    if (tip) tip.innerHTML = tip.innerHTML.replace(/^共 \d+ 首/, "共 " + data.length + " 首");
    muSearchMoreSync(cur, data.length);
  };
  racers.forEach(p => p.then(r => { mergeExtra(r); }, () => {}));
}

/* ---------- 点歌 ---------- */
async function muAdd(item, btn){
  if (!item) return;
  if (!me) return toast("请先登录");
  if (btn){ btn.disabled = true; btn.textContent = "…"; }
  const payload = { kind: item.kind, id: item.id, bv: item.bv || "", page: item.page || 1, t: item.t, a: item.a, art: item.art, url: item.url, by: me && me.username };
  const tmpId = "tmp-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  const qItem = Object.assign({}, item, { _reqId: tmpId, _uid: me && me.id, by: me && me.username, _pending: true });
  // v48：先乐观入队并立刻开播，不等数据库往返，手感瞬发
  muQ = (muQ || []).filter(x => String(x._reqId) !== tmpId);
  muQ.push(qItem);
  muI = muQ.length - 1;
  muQueuePaint();
  muPlayItem(qItem, -1);
  toast("已进点歌台，开始播");
  if (btn){ btn.disabled = false; btn.textContent = btn.id === "muLinkGo" ? "点歌" : "✓ 已点"; }
  try{
    const r = await muTimeout(sb.from("requests").insert({ user_id: me.id, kind: "song", body: JSON.stringify(payload), status: "open" }).select("id"), 9000);
    if (r && r.error) throw r.error;
    const rid = (r && r.data && r.data[0] && r.data[0].id) || 0;
    if (rid){
      const cur = (muQ || []).find(x => String(x._reqId) === tmpId);
      if (cur){ cur._reqId = rid; cur._pending = true; setTimeout(() => { try{ cur._pending = false; }catch(e){} }, 2500); }
      if (String(muCurReqId) === tmpId) muCurReqId = rid;
      // 把最新的真实点歌 id 同步进直播状态，避免跟随者拿到临时 id
      try{
        if (muLive && muAudioRole === "lead" && String(muLive.uid) === String(me.id) && muLive.state !== "stop"){
          const pos = (muAudio && muAudio.currentTime && isFinite(muAudio.currentTime)) ? muAudio.currentTime : (typeof muBiliApproxPos === "function" ? muBiliApproxPos() : 0);
          muLivePublish(muLive.state, pos);
        }
      }catch(e){}
      muQueuePaint();
    }
    muQueue();
  }catch(e){
    const cur = (muQ || []).find(x => String(x._reqId) === tmpId);
    if (cur) cur._pending = false;
    muQueuePaint();
    toast("点歌已在本机播放，服务器同步稍后重试");
  }
  if (onMusicTab() && muView === "rank") muRankFetch(false);
}

async function muAddLink(btn){
  const raw = (document.getElementById("muLink") || {}).value || "";
  const title = (document.getElementById("muTitle") || {}).value || "";
  const s = raw.trim();
  if (!s) return toast("先贴个链接或 BV 号");
  const bi = biliInfoOf(s);
  if (bi && bi.short){
    toast("这是 b23.tv 短码链接，站内读不到 BV 号；请在浏览器打开后复制完整链接或 BV 号");
    return;
  }
  if (bi){
    await muAddBili(bi, s, title, btn);
  } else if (/^https?:\/\//i.test(s)){
    await muAdd({ kind: "url", url: s, t: title.trim() || "直链音频" }, btn);
  } else {
    return toast("认不出：贴 B 站链接 / BV 号 / mp3 直链");
  }
  const l = document.getElementById("muLink"); if (l) l.value = "";
  const t = document.getElementById("muTitle"); if (t) t.value = "";
}

/* ---------- 点歌台 ---------- */
function muKindTag(k){
  if (k === "nc") return `<span class="mu-kind">网易云</span>`;
  if (k === "bili") return `<span class="mu-kind">B站</span>`;
  if (k === "url") return `<span class="mu-kind">直链</span>`;
  return `<span class="mu-kind tr">试听</span>`;
}

function muQueuePaint(){
  const host = document.getElementById("muQ2");
  if (!host) return;
  const cnt = document.getElementById("muCnt");
  if (cnt) cnt.textContent = muQ.length ? `${muQ.length} 首排队中` : "还没有人点歌";
  if (!muQ.length){
    host.innerHTML = `<div class="empty">还没人点歌。上面搜一首，点「点歌」就开始放；也可以在歌单里点「点歌」加入。</div>`;
    return;
  }
  host.innerHTML = muQ.map((s2, i) => {
    const mine = me && (String(s2._uid) === String(me.id) || me.role === "admin");
    return `<div class="mu-q${i === muI ? " on" : ""}">
      <span class="mu-no">${i + 1}</span>
      <div class="mu-art">${s2.art ? `<img src="${esc(s2.art)}" width="40" height="40" alt="" loading="lazy">` : "♪"}</div>
      <div class="mu-t"><b>${esc(s2.t || "未知歌曲")}</b><span>${esc(s2.a || "")}${s2.a ? " · " : ""}${esc(s2.by || userName(s2._uid))} 点的</span>${muCountChip(s2)}</div>
      ${muLikeBtn(s2)}
      ${muKindTag(s2.kind)}
      <button class="mu-qp" data-i="${i}" title="播放">▶</button>
      ${mine ? `<button class="mu-done" data-id="${s2._reqId}" title="标记已播">✓</button>` : ""}
    </div>`;
  }).join("");
  host.querySelectorAll(".mu-qp").forEach(b => b.onclick = () => { const i = +b.dataset.i; muI = i; muPlayItem(muQ[i], i); });
  host.querySelectorAll(".mu-done").forEach(b => b.onclick = () => muManualDone(b.dataset.id));
  muBindLikes(host);
}
async function muQueue(){
  const host = document.getElementById("muQ2");
  const seq = ++muQueueSeq;
  let data = null, error = null;
  try{
    const r = await muTimeout(sb.from("requests").select("id,user_id,body,status,created_at")
      .eq("kind", "song").neq("status", "done").order("created_at", { ascending: true }).limit(80), 9000);
    data = r && r.data; error = r && r.error;
  }catch(e){ error = { message: (e && e.message) === "timeout" ? "读取超时" : ((e && e.message) || "网络错误") }; }
  if (seq !== muQueueSeq) return;
  if (error){ if (host) host.innerHTML = `<div class="mu-hint">读取点歌台失败：${esc(error.message)}</div>`; return; }
  const parsed = (data || []).filter(r => r.status !== "done" && !muDoneIds.has(String(r.id))).map(r => {
    let o = {}; try{ o = JSON.parse(r.body || "{}"); }catch(e){}
    o._reqId = r.id; o._uid = r.user_id; return o;
  }).filter(o => o && o.t);
  // 保留尚未写入服务器的乐观点歌项，避免刷新时掉歌
  (muQ || []).forEach(p => {
    if (p && p._pending && !parsed.some(x => String(x._reqId) === String(p._reqId))) parsed.push(p);
  });
  muQ = parsed;
  if (muCurReqId){
    const ci = muQ.findIndex(x => String(x._reqId) === String(muCurReqId));
    muI = ci;
  } else if (muI >= muQ.length) muI = -1;
  muQueuePaint();
}
function muMarkDoneServer(rid, cb){
  if (!rid || !me || !/^\d+$/.test(String(rid))) return;
  let tries = 0, told = false;
  const run = async () => {
    tries++;
    try{
      const r = await muTimeout(sb.from("requests").update({ status:"done" }).eq("id", rid), 9000);
      if (r && r.error) throw r.error;
      if (typeof cb === "function") cb(true);
      if (document.getElementById("muQ2")) muQueue();
      return;
    }catch(e){
      // 本地保持已移除，不把歌放回队列；后台继续重试，直到服务器同步成功
      if (tries <= 30){
        if (tries >= 6 && !told){ told = true; toast("网络有点慢，正在后台同步点歌台…"); }
        setTimeout(run, tries < 6 ? 600 * tries : 5000);
      } else if (typeof cb === "function") cb(false);
    }
  };
  run();
}
function muPublishQueueChange(){
  if (!me || !muLiveSid || !muLiveSong) return;
  if (muAudioRole === "follow") return;
  try{
    if (muAudio && !muAudio.paused && !muAudio.ended) muLivePublish("play", muAudio.currentTime || 0);
    else if (muAudio && !muAudio.paused) muLivePublish("pause", muAudio.currentTime || 0);
    else muLivePublish("stop", 0);
  }catch(e){}
}
function muManualDone(rid){
  if (!rid) return;
  const ridKey = String(rid);
  if (muDoneIds.has(ridKey)) return;
  const idx = muQ.findIndex(x => String(x._reqId) === ridKey);
  const song = idx >= 0 ? muQ[idx] : null;
  muDoneIds.add(ridKey);
  if (idx >= 0) muQ.splice(idx, 1);
  if (muCurReqId && String(muCurReqId) === ridKey) muCurReqId = 0;
  if (muCurReqId){
    muI = muQ.findIndex(x => String(x._reqId) === String(muCurReqId));
  } else if (muI >= muQ.length) muI = -1;
  muQueuePaint();
  if (song) muStatBump(song);
  muPublishQueueChange();
  muMarkDoneServer(rid, null);
}
function muAdvanceQueueAfterFinish(rid, song, autoNext){
  const ridKey = String(rid);
  const idx = muQ.findIndex(x => String(x._reqId) === ridKey);
  if (idx >= 0) muQ.splice(idx, 1);
  const firstDone = !muDoneIds.has(ridKey);
  muDoneIds.add(ridKey);
  if (firstDone){
    muStatBump(song);
    muMarkDoneServer(rid, null);
  }
  let nextItem = null, n = -1;
  if (autoNext && muQ.length){
    n = idx >= 0 ? (idx < muQ.length ? idx : 0) : 0;
    nextItem = muQ[n];
  }
  if (nextItem){
    muI = n;
    muQueuePaint();
    muPlayItem(nextItem, n);
    return true;
  }
  muI = -1; muCurReqId = 0;
  muQueuePaint();
  return false;
}
function muFinishRequest(rid, song){
  if (!rid) return;
  return muAdvanceQueueAfterFinish(rid, song, false);
}
function muQueueDropFailed(rid){
  const ridKey = String(rid || "");
  if (!ridKey) return;
  const idx = muQ.findIndex(x => String(x._reqId) === ridKey);
  muDoneIds.add(ridKey);
  if (idx >= 0) muQ.splice(idx, 1);
  if (String(muCurReqId) === ridKey) muCurReqId = 0;
  const autoNext = !!(muAuto && !muLoop);
  let nextItem = null, n = -1;
  if (autoNext && muQ.length){
    n = idx >= 0 ? (idx < muQ.length ? idx : 0) : 0;
    nextItem = muQ[n];
  }
  if (nextItem){ muI = n; muQueuePaint(); muPlayItem(nextItem, n); }
  else {
    muI = -1; muCurReqId = 0;
    muQueuePaint(); hideAudioBar();
    if (muAudioRole === "lead"){ try{ muLiveEndLocal(0); }catch(e){} }
  }
  muMarkDoneServer(rid, null);
}
function muLastChip(){
  const host = document.getElementById("muLastBox");
  if (!host) return;
  let L = null;
  try{ L = JSON.parse(localStorage.getItem("muLast") || "null"); }catch(e){}
  if (!L || !L.t){ host.innerHTML = ""; return; }
  host.innerHTML = `<div class="mu-chip" id="muChip"><span>上次听到</span><b>${esc(L.t)}</b><i>▶ 继续</i></div>`;
  document.getElementById("muChip").onclick = () => muPlayItem(L, -1);
}

/* ---------- 音乐收藏：喜欢 / 导入歌单 / 互相查看 ---------- */
function muIsMe(uid){ return !!me && String(uid) === String(me.id); }
function muSongKey(s){
  s = s || {};
  return [s.kind || "url", s.id || "", s.url || "", s.t || "", s.a || "", s.bv || "", s.page || 1].join("|");
}
function muSongNorm(s){
  if (!s) return null;
  return {
    kind: s.kind || (s.url ? "url" : "nc"),
    id: s.id ? String(s.id) : "",
    t: String(s.t || s.name || "").trim(),
    a: String(s.a || s.artist || "").trim(),
    art: s.art || s.pic || "",
    url: s.url || "",
    bv: s.bv ? String(s.bv) : "",
    page: Math.max(1, parseInt(s.page, 10) || 1)
  };
}
function muLibParse(r){
  let o = {};
  try{ o = JSON.parse(r.body || "{}"); }catch(e){}
  return {
    rowId: r.id, uid: r.user_id, pid: o.pid || ("row-" + r.id),
    name: o.name || "未命名歌单", source: o.source || "netease", desc: o.desc || "",
    songs: (Array.isArray(o.songs) ? o.songs : []).map(muSongNorm).filter(x => x && x.t),
    updated: o.updated || r.created_at, createdAt: r.created_at || ""
  };
}
async function muLibFetch(force){
  if (!me) return;
  if (muLibReady && !force) return;
  if (muLibLoading) return;
  muLibLoading = true;
  try{
    await ensurePeople().catch(() => {});
    const r = await sb.from("requests").select("id,user_id,kind,body,status,created_at")
      .eq("kind", MU_PL_KIND).order("created_at", { ascending:false }).limit(500);
    if (r.error){ muLibBroken = true; return; }
    muLibBroken = false;
    const pending = !!muFavSyncT || muFavSyncing;
    muLib = (r.data || []).map(muLibParse);
    const ownFav = muLib.filter(x => muIsMe(x.uid) && x.pid === "fav")[0];
    if (pending){
      if (ownFav) ownFav.songs = muLiked.slice();
      else muLib.unshift({ rowId:0, uid:me.id, pid:"fav", name:"我喜欢的音乐", source:"liked", desc:"", songs:muLiked.slice(), updated:new Date().toISOString(), createdAt:"" });
    } else {
      muLiked = ownFav ? ownFav.songs.slice() : [];
    }
    muLibReady = true;
  }catch(e){ muLibBroken = true; }
  finally{ muLibLoading = false; }
}
async function muSyncFavNow(){
  if (!me) return;
  if (muFavSyncing){ muFavPending = true; return; }
  muFavSyncing = true;
  try{
    let own = muLib.filter(x => muIsMe(x.uid) && x.pid === "fav")[0];
    if (!own){
      own = { rowId:0, uid:me.id, pid:"fav", name:"我喜欢的音乐", source:"liked", desc:"", songs:[], updated:new Date().toISOString(), createdAt:"" };
      muLib.unshift(own);
    }
    own.songs = muLiked.slice();
    own.updated = new Date().toISOString();
    const body = JSON.stringify({ pid:"fav", name:"我喜欢的音乐", source:"liked", songs:own.songs, updated:own.updated });
    if (own.rowId){
      const r = await sb.from("requests").update({ body }).eq("id", own.rowId).eq("user_id", me.id);
      if (r.error) throw r.error;
    } else {
      const r = await sb.from("requests").insert({ user_id:me.id, kind:MU_PL_KIND, body, status:"open" }).select("id");
      if (r.error) throw r.error;
      if (r.data && r.data[0]) own.rowId = r.data[0].id;
    }
  }catch(e){ toast("喜欢同步失败：" + (e.message || e)); }
  finally{
    muFavSyncing = false;
    if (muFavPending){ muFavPending = false; muFavSchedule(); }
  }
}
function muFavSchedule(){
  clearTimeout(muFavSyncT);
  muFavSyncT = setTimeout(muSyncFavNow, 450);
}
function muIsLiked(s){
  const k = muSongKey(muSongNorm(s));
  return muLiked.some(x => muSongKey(x) === k);
}
function muLikeBtn(s){
  const n = muSongNorm(s);
  if (!n) return "";
  return `<button class="mu-heart ${muIsLiked(n) ? "on" : ""}" data-msong="${esc(encodeURIComponent(JSON.stringify(n)))}" title="喜欢 / 取消喜欢" aria-label="喜欢">${muIsLiked(n) ? "♥" : "♡"}</button>`;
}
function muBindLikes(host){
  if (!host) return;
  host.querySelectorAll("[data-msong]").forEach(b => {
    b.onclick = async (e) => {
      e.stopPropagation();
      let s = null;
      try{ s = muSongNorm(JSON.parse(decodeURIComponent(b.dataset.msong))); }catch(err){}
      if (!s) return;
      await muLibFetch();
      const k = muSongKey(s);
      const i = muLiked.findIndex(x => muSongKey(x) === k);
      if (i >= 0){ muLiked.splice(i, 1); toast("已取消喜欢"); }
      else { muLiked.unshift(s); toast("已加入我的喜欢"); }
      muFavSchedule();
      document.querySelectorAll("[data-msong]").forEach(x => {
        try{
          const ss = muSongNorm(JSON.parse(decodeURIComponent(x.dataset.msong)));
          const on = muLiked.some(y => muSongKey(y) === muSongKey(ss));
          x.classList.toggle("on", on); x.textContent = on ? "♥" : "♡";
        }catch(err){}
      });
      if (muView === "library") renderMusic();
    };
  });
}
async function muSavePlaylist(pl, existing){
  existing = existing || muLib.filter(x => muIsMe(x.uid) && x.pid === pl.pid)[0];
  const now = new Date().toISOString();
  pl.updated = now;
  const body = JSON.stringify({ pid:pl.pid, name:pl.name, source:pl.source, desc:pl.desc || "", songs:pl.songs, updated:now });
  if (existing){
    const r = await sb.from("requests").update({ body }).eq("id", existing.rowId).eq("user_id", me.id);
    if (r.error) throw r.error;
    Object.assign(existing, pl, { songs:pl.songs.slice(), updated:now });
    return existing;
  }
  const r = await sb.from("requests").insert({ user_id:me.id, kind:MU_PL_KIND, body, status:"open" }).select("id");
  if (r.error) throw r.error;
  const row = Object.assign({ rowId:(r.data && r.data[0] && r.data[0].id) || 0, uid:me.id, createdAt:now }, pl, { songs:pl.songs.slice(), updated:now });
  muLib.unshift(row);
  return row;
}
function muFavSongsOf(uid){
  if (muIsMe(uid)) return muLiked;
  const row = muLib.filter(x => String(x.uid) === String(uid) && x.pid === "fav")[0];
  return row ? row.songs : [];
}
function muFindPl(open){
  if (!open) return null;
  const uid = String(open.uid);
  if (open.pid === "fav"){
    let row = muLib.filter(x => String(x.uid) === uid && x.pid === "fav")[0];
    if (row) return row;
    if (muIsMe(uid)) return { rowId:0, uid:me.id, pid:"fav", name:"我喜欢的音乐", source:"liked", songs:muLiked, updated:"" };
    return { rowId:0, uid:uid, pid:"fav", name:userName(open.uid) + " 的喜欢", source:"liked", songs:[], updated:"" };
  }
  return muLib.filter(x => String(x.uid) === uid && x.pid === open.pid)[0] || null;
}
function muPlayList(pl, start){
  if (!pl || !pl.songs || !pl.songs.length) return toast("歌单里还没有歌");
  muPl = pl.songs.slice();
  muPlI = Math.max(0, Math.min(muPl.length - 1, start || 0));
  muFrom = "pl";
  muPlayItem(muPl[muPlI], -1, "pl");
  toast("正在播放：" + pl.name);
}
function muDetectPlaylist(raw, fallback){
  const str = String(raw || "").trim();
  if (!str) return null;
  const get = re => { const m = str.match(re); return m ? m[1] : ""; };
  let source = "", id = "";
  if (/music\.163\.com|163cn\.tv|163\.com|网易云/i.test(str)){
    source = "netease";
    id = get(/[?&#]id=(\d+)/i) || get(/playlist\/(\d+)/i) || get(/discover\/toplist\/(\d+)/i) || get(/toplist\/(\d+)/i);
  } else if (/y\.qq\.com|i\.y\.qq\.com|qq\.com|QQ音乐/i.test(str)){
    source = "tencent";
    id = get(/playlist\/(\d+)/i) || get(/[?&#](?:id|dissid)=(\d+)/i) || get(/taoge\.html\?id=(\d+)/i) || get(/[?&]id=(\d+)/i);
    if (!id && /(?:fcgi-bin\/u|__=)/i.test(str)) return { source, id:"", short:true };
  } else if (/kugou\.com|酷狗/i.test(str)){
    source = "kugou";
    id = get(/special\/single\/(\d+)/i) || get(/[?&#](?:specialid|listid|list_id|id)=(\d+)/i) || get(/playlist\/(\d+)/i) || get(/plist\/list\/(\d+)/i);
    if (!id && /(?:t\d?\.kugou\.com|m3ws\.kugou\.com|__=)/i.test(str)) return { source, id:"", short:true };
  } else if (/^\d{5,}$/.test(str)){
    source = fallback || muImportSrc || "netease";
    id = str;
  } else {
    if (/网易|netease|163/i.test(str)) source = "netease";
    else if (/QQ音乐|qq音乐|qq/i.test(str)) source = "tencent";
    else if (/酷狗|kugou/i.test(str)) source = "kugou";
    else source = fallback || muImportSrc || "netease";
    id = get(/(?:playlist|special\/single|specialid|listid|dissid)[=\/](\d{5,})/i);
    if (!id && /^\d{5,}$/.test(str)) id = str;
  }
  return { source, id };
}
function muNormMetingSong(x, source){
  const url = String(x.url || "");
  const sidm = url.match(/[?&]id=([^&]+)/);
  const sid = sidm ? decodeURIComponent(sidm[1]) : "";
  const isNc = source === "netease" && /^\d+$/.test(sid);
  let outUrl = url;
  if (source === "tencent" && sid) outUrl = "https://meting.noome.cn/api?server=tencent&type=url&id=" + encodeURIComponent(sid);
  return { kind:isNc ? "nc" : "url", id:sid, t:String(x.name || "").trim(), a:String(x.artist || "").trim(), art:x.pic || "", url:isNc ? "" : outUrl };
}
async function muFetchPlaylist(source, id){
  const bases = ["https://api.qijieya.cn/meting/", "https://api.injahow.cn/meting/"];
  const errs = [];
  for (let i = 0; i < bases.length; i++){
    if (i > 0 && source === "kugou") continue;
    try{
      const u = bases[i] + "?server=" + encodeURIComponent(source) + "&type=playlist&id=" + encodeURIComponent(id);
      const r = await fetch(u, { cache:"no-store" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const d = await r.json();
      const arr = Array.isArray(d) ? d : [];
      const songs = arr.filter(x => x && x.name).slice(0, 150).map(x => muNormMetingSong(x, source)).filter(x => x.t && (x.kind === "nc" ? x.id : x.url));
      if (!songs.length) throw new Error("歌单是空的或平台限制了访问");
      return songs;
    }catch(e){ errs.push(e.message || "失败"); }
  }
  throw new Error(errs.join("；"));
}
async function muDoImport(btn){
  const inp = document.getElementById("muImportIn"), nm = document.getElementById("muImportName"), st = document.getElementById("muImportSt");
  const raw = inp ? inp.value.trim() : "";
  if (!raw){ toast("先粘贴歌单链接或 ID"); return; }
  const det = muDetectPlaylist(raw, muImportSrc);
  if (!det || !det.id){
    if (st){
      st.className = "mu-imp-st err";
      st.innerHTML = det && det.short
        ? "这是平台短链接，网页里读不到歌单 ID。请用浏览器打开分享链接，复制地址栏里带 <b>id=数字</b> 的完整链接；或直接填歌单 ID 并选平台。"
        : "没认出歌单 ID。可以粘贴带 playlist/数字 或 special/single/数字 的链接；或直接填数字 ID 并选上面的平台。";
    }
    return;
  }
  if (det.source) muImportSrc = det.source;
  if (btn){ btn.disabled = true; btn.textContent = "读取中…"; }
  if (st){ st.className = "mu-imp-st"; st.textContent = "正在读取 " + (MU_SRC[det.source] || "") + " 歌单 " + det.id + "…"; }
  try{
    const songs = await muFetchPlaylist(det.source, det.id);
    const pid = "pl_" + det.source + "_" + det.id;
    const existing = muLib.filter(x => muIsMe(x.uid) && x.pid === pid)[0];
    const name = (nm && nm.value.trim()) || (existing && existing.name) || ((MU_SRC[det.source] || "音乐") + "歌单 · " + det.id);
    await muSavePlaylist({ pid, name, source:det.source, desc:"", songs }, existing);
    muView = "library"; try{ localStorage.setItem("muView", "library"); }catch(e){}
    muOpen = { uid:String(me.id), pid };
    toast("已导入「" + name + "」" + songs.length + " 首");
    if (tab === "musiclib") renderMusic(); else goTab("musiclib");
  }catch(e){
    if (st){ st.className = "mu-imp-st err"; st.textContent = "导入失败：" + (e.message || "网络或平台接口暂时不可用") + "。可以稍后重试，或换一个歌单链接 / ID。"; }
    if (btn){ btn.disabled = false; btn.textContent = "导入"; }
  }
}
async function muRenameOpenPl(){
  if (!muOpen) return;
  const pl = muFindPl(muOpen);
  if (!pl || !muIsMe(pl.uid) || pl.pid === "fav") return;
  const v = prompt("歌单名称", pl.name);
  if (!v || !v.trim()) return;
  const name = v.trim().slice(0, 40);
  try{
    await muSavePlaylist(Object.assign({}, pl, { name }), pl);
    toast("已改名"); renderMusic();
  }catch(e){ toast("改名失败：" + (e.message || e)); }
}
async function muDeleteOpenPl(){
  if (!muOpen) return;
  const pl = muFindPl(muOpen);
  if (!pl || !muIsMe(pl.uid) || pl.pid === "fav") return;
  if (!confirm("删除歌单「" + pl.name + "」？")) return;
  try{
    if (pl.rowId){
      const r = await sb.from("requests").delete().eq("id", pl.rowId).eq("user_id", me.id);
      if (r.error) throw r.error;
    }
    muLib = muLib.filter(x => x !== pl);
    muOpen = null; toast("已删除"); renderMusic();
  }catch(e){ toast("删除失败：" + (e.message || e)); }
}
function muSourceTag(src){
  return `<span class="mu-src ${esc(src || "")}">${esc(MU_SRC[src] || src || "歌单")}</span>`;
}
function muViewFromTab(){
  if (tab === "musiclib") muView = "library";
  else if (tab === "musicrank") muView = "rank";
  else if (tab === "musicroom") muView = "room";
  else if (tab === "music") muView = "radio";
  return muView;
}
function muTabForView(v){ return v === "library" ? "musiclib" : (v === "rank" ? "musicrank" : (v === "room" ? "musicroom" : "music")); }
function muSetView(v){
  v = (v === "library" || v === "rank" || v === "room") ? v : "radio";
  muView = v;
  try{ localStorage.setItem("muView", v); }catch(e){}
  const t = muTabForView(v);
  if (tab === t) renderMusic(); else goTab(t);
}
function muSetVol(v){
  v = Math.min(1, Math.max(0, Math.round((Number(v) || 0) * 100) / 100));
  if (v > 0) muLastVol = v;
  muVol = v;
  if (muAudio){ try{ muAudio.volume = v; }catch(e){} }
  try{ localStorage.setItem("muVol", String(v)); }catch(e){}
  const ico = document.getElementById("muVolB"); if (ico){ ico.textContent = v > 0 ? "🔊" : "🔇"; ico.title = v > 0 ? "静音" : "取消静音"; }
  const rg = document.getElementById("muVolR"), pct = document.getElementById("muVolP");
  if (rg){ rg.value = Math.round(v * 100); rg.style.setProperty("--p", Math.round(v * 100) + "%"); }
  if (pct) pct.textContent = Math.round(v * 100) + "%";
  muPaintNowBar(true);
  const rr = document.getElementById("muRoomVol"); if (rr) rr.value = String(Math.round(v * 100));
}
function muNowModel(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  let song = live && live.song ? live.song : null;
  let kind = (song && song.kind === "bili") ? "bili" : "audio";
  const hasAudio = !!(muAudio && muAudio.src && !muAudio.ended);
  const biliOn = !!(typeof muBiliStageActive === "function" && muBiliStageActive() && muBiliState);
  if (!song && !hasAudio && !biliOn) return null;
  if (!song){
    if (biliOn) kind = "bili";
    let lastSong = null;
    try{ const L = JSON.parse(localStorage.getItem("muLast") || "null"); if (L && L.t) lastSong = L; }catch(e){}
    song = lastSong || { t: "正在播放", a: "", art: "", kind: kind };
  }
  let paused = true, pos = 0, dur = 0;
  if (kind === "bili" && biliOn){
    paused = !!muBiliState.paused || (live && live.state === "pause");
    pos = (typeof muBiliApproxPos === "function") ? muBiliApproxPos() : 0;
    dur = Math.max(0, Number(song.dur) || 0);
  } else if (hasAudio){
    paused = !!muAudio.paused;
    if (live && live.state === "pause" && muAudioRole === "follow") paused = true;
    pos = Math.max(0, Number(muAudio.currentTime) || 0);
    dur = (isFinite(muAudio.duration) && muAudio.duration > 0) ? Number(muAudio.duration) : Math.max(0, Number(song.dur) || 0);
  } else if (live){
    paused = live.state === "pause";
    pos = Math.max(0, Number(live.pos) || 0);
    dur = Math.max(0, Number(song.dur) || 0);
  } else return null;
  if (live && !muLiveFollow && muAudioRole !== "lead") paused = true;
  return { live: live, song: song, kind: kind, paused: paused, pos: pos, dur: dur,
    following: muLiveFollow, role: muAudioRole, muted: kind === "bili" ? !!muBiliMuted : muVol <= 0.001, vol: muVol };
}
function muNowStatus(md){
  if (!md || !md.live) return (md && md.kind === "bili") ? "B 站音源" : "自由听";
  if (md.role === "lead") return "你正在带大家一起听";
  if (!md.following) return "已退出跟随 · 仅自己静音";
  return md.paused ? "已暂停 · 全场同步" : (md.kind === "bili" ? "B 站音源 · 同步中" : "同步播放中");
}
function muPaintNowBar(updateOnly){
  const el = document.getElementById("muNowBar");
  if (!el) return;
  const md = muNowModel();
  if (!md){
    if (el.dataset.key !== "none"){ el.dataset.key = "none"; el.innerHTML = ""; el.classList.remove("on"); }
    return;
  }
  const song = md.song || {};
  const t = song.t || "正在播放";
  const a = song.a || (md.kind === "bili" ? "哔哩哔哩" : "");
  const art = song.art || song.cover || "";
  const liveKey = md.live ? (md.live.sid + "|" + md.live.state) : "";
  const key = [md.kind, t, a, art, liveKey, md.paused ? "1" : "0", md.following ? "1" : "0", md.role, md.muted ? "1" : "0"].join("|");
  if (!updateOnly || el.dataset.key !== key){
    el.classList.add("on");
    el.dataset.key = key;
    el.innerHTML = `<div class="mu-nowbar-in">
      <div class="mu-nowbar-art">${art ? `<img src="${esc(art)}" width="42" height="42" loading="lazy" decoding="async" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : "♪"}</div>
      <div class="mu-nowbar-t"><b>${esc(t)}</b><span>${esc(a)}${a ? " · " : ""}<i id="muNowStatus">${esc(muNowStatus(md))}</i></span></div>
      <div class="mu-nowbar-prog" id="muNowProgWrap" title="点击跳转进度"><i id="muNowProg"></i></div>
      <span class="mu-nowbar-time" id="muNowTime"></span>
      <div class="mu-nowbar-acts">
        ${md.kind === "audio" ? `<input type="range" id="muNowVol" min="0" max="100" step="1" value="${Math.round(muVol * 100)}" aria-label="音量">` : ""}
        <button type="button" id="muNowMute" title="静音 / 取消静音">${md.muted ? "🔇" : "🔊"}</button>
        <button type="button" id="muNowTog" title="暂停 / 继续（全場同步）">${md.paused ? "▶" : "⏸"}</button>
        <button type="button" id="muNowNext" title="下一首">⏭</button>
        <button type="button" id="muNowWave" title="声浪 · 音乐可视化" onclick="event.stopPropagation();try{XZ.wave.open()}catch(e){}">声浪</button>
        <button type="button" id="muNowRoom" data-mutab="musicroom" title="进入一起听">一起听</button>
      </div>
    </div>`;
    const tg = el.querySelector("#muNowTog"); if (tg) tg.onclick = (e) => { e.stopPropagation(); muNowToggle(); };
    const mt = el.querySelector("#muNowMute"); if (mt) mt.onclick = (e) => {
      e.stopPropagation();
      if (md.kind === "bili") muBiliToggleMute(); else muSetVol(muVol > 0 ? 0 : (muLastVol || 0.9));
      muPaintNowBar();
    };
    const nx = el.querySelector("#muNowNext"); if (nx) nx.onclick = (e) => { e.stopPropagation(); muNext(); };
    const rm = el.querySelector("#muNowRoom"); if (rm) rm.onclick = (e) => { e.stopPropagation(); goTab("musicroom"); };
    const vr = el.querySelector("#muNowVol"); if (vr){
      vr.oninput = () => muSetVol((Number(vr.value) || 0) / 100);
      vr.onchange = () => { try{ vr.blur(); }catch(e){} };
    }
    const pw = el.querySelector("#muNowProgWrap");
    if (pw) pw.onclick = (e) => {
      const mdNow = muNowModel();
      if (!mdNow || mdNow.kind !== "audio" || !(mdNow.dur > 0)) return;
      const r = pw.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(1, r.width)));
      muSeekTo(ratio * mdNow.dur);
    };
  }
  const pEl = el.querySelector("#muNowProg"), tEl = el.querySelector("#muNowTime");
  const pct = md.dur > 0 ? Math.max(0, Math.min(100, md.pos / md.dur * 100)) : (md.kind === "bili" && !md.paused ? 100 : 0);
  if (pEl) pEl.style.width = pct.toFixed(2) + "%";
  if (tEl) tEl.textContent = md.dur > 0 ? (fmtT(md.pos) + " / " + fmtT(md.dur)) : (md.kind === "bili" ? ("B站 " + fmtT(md.pos)) : fmtT(md.pos));
  const stEl = el.querySelector("#muNowStatus"); if (stEl) stEl.textContent = muNowStatus(md);
}
function muSeekTo(pos){
  const md = muNowModel();
  if (!md) return;
  pos = Math.max(0, Number(pos) || 0);
  if (md.live){
    if (!muLiveFollow && md.role !== "lead") return toast("你已退出跟随，点「一起听」重新加入");
    muLiveSeekControl(pos);
  } else if (muAudio){
    try{ muAudio.currentTime = pos; }catch(e){}
  }
  muPaintNowBar(true);
  const box = document.getElementById("muRoomBox"); if (box) muRoomTick();
}
function muNowToggle(){
  const md = muNowModel();
  if (!md) return;
  if (md.live){
    if (!muLiveFollow && md.role !== "lead"){ toast("你已退出跟随，点「一起听」重新加入"); return; }
    if (md.live.state === "pause") muLiveResumeControl(); else muLivePauseControl();
  } else if (muAudio){
    if (muAudio.paused){ const p = muAudio.play(); if (p && p.catch) p.catch(() => {}); }
    else muAudio.pause();
  }
  muPaintNowBar();
}
function muStartNowTicker(){
  if (muNowT){ clearInterval(muNowT); muNowT = null; }
  if (muView === "room") return;
  muNowT = setInterval(() => {
    if (onMusicTab()) muPaintNowBar(true);
    else { clearInterval(muNowT); muNowT = null; }
  }, 450);
}
/* v55：一起听 · 切歌投票 / 同步歌词 / 后台播放 */
const MU_VOTE_KIND = "xz_music_vote";
let muLyricLoading = {};
let muLyricCache = {};
let muVoteRows = [], muVoteSid = "", muVoteAt = 0, muVoteBusy = false, muVoteDoneSid = {};
let muBgOff = false;
try{ muBgOff = localStorage.getItem("xzMuBgOff") === "1"; }catch(e){}
let muBgPausedByLeave = false;

function muLyricKey(song){
  if (!song) return "";
  let s = song;
  try{ if (typeof muSongNorm === "function") s = muSongNorm(song) || song; }catch(e){}
  const raw = song || {}, norm = s || {};
  if ((norm.kind === "nc" || raw.kind === "nc") && (norm.id || raw.id)) return "nc:" + String(norm.id || raw.id);
  return "";
}
function muLrcParse(raw){
  const lines = [];
  String(raw || "").split(/\r?\n/).forEach(line => {
    const re = /\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
    const times = [];
    let m;
    while ((m = re.exec(line))){
      const frac = m[3] ? Number(m[3]) / Math.pow(10, String(m[3]).length) : 0;
      times.push({ t: Number(m[1]) * 60 + Number(m[2]) + frac });
    }
    const text = line.replace(/\[[^\]]*\]/g, "").replace(/\r/g, "").trim();
    if (!text || !times.length) return;
    times.forEach(x => lines.push({ t: x.t, text }));
  });
  lines.sort((a, b) => a.t - b.t);
  return lines;
}
async function muLyricEnsure(song){
  const key = muLyricKey(song);
  if (!key || muLyricCache[key] || muLyricLoading[key]) return;
  const id = key.slice(3);
  muLyricLoading[key] = true;
  try{
    const r = await muTimeout(fetch("https://api.vkeys.cn/v2/music/netease/lyric?id=" + encodeURIComponent(id), { cache:"no-store" }), 8000);
    if (!r || !r.ok) throw new Error("HTTP " + (r ? r.status : "?"));
    const d = await r.json();
    const raw = (d && d.data && (d.data.lrc || d.data.lyric)) || "";
    muLyricCache[key] = { lines: muLrcParse(raw), raw: raw, err: false };
  }catch(e){
    muLyricCache[key] = { lines: [], raw: "", err: true };
  }finally{
    muLyricLoading[key] = false;
  }
  if (tab === "musicroom"){
    try{ muLyricPaint(song); }catch(e){}
  }
}
function muLyricPaint(song){
  const host = document.getElementById("muRoomLyric"); if (!host) return;
  const key = muLyricKey(song);
  if (!key){
    host.removeAttribute("data-key"); host.removeAttribute("data-idx");
    host.innerHTML = `<div class="mu-lrc-empty">🎵 这首歌没有匹配歌词 · 试试在点歌台搜同名歌曲点歌，会自动显示同步歌词</div>`;
    return;
  }
  const c = muLyricCache[key];
  if (!c){
    host.removeAttribute("data-key"); host.removeAttribute("data-idx");
    host.innerHTML = `<div class="mu-lrc-empty">歌词加载中…</div>`;
    try{ muLyricEnsure(song); }catch(e){}
    return;
  }
  if (!c.lines || !c.lines.length){
    host.removeAttribute("data-key"); host.removeAttribute("data-idx");
    host.innerHTML = `<div class="mu-lrc-empty">${c.err ? "歌词没加载出来，稍后再试一次" : "暂无歌词（可能是纯音乐或未收录）"}</div>`;
    return;
  }
  host.dataset.key = key; host.dataset.idx = "";
  host.innerHTML = c.lines.map(l => `<div class="mu-lrc-line" data-t="${l.t}">${esc(l.text)}</div>`).join("");
  const md = muNowModel();
  muLyricTick(md ? md.pos : 0, true);
}
function muLyricTick(pos, force){
  const host = document.getElementById("muRoomLyric");
  if (!host || !host.dataset.key) return;
  const c = muLyricCache[host.dataset.key];
  if (!c || !c.lines || !c.lines.length) return;
  const p = Number(pos) || 0;
  let idx = -1;
  for (let i = 0; i < c.lines.length; i++){ if (c.lines[i].t <= p + 0.18) idx = i; else break; }
  if (idx < 0) idx = 0;
  if (!force && host.dataset.idx === String(idx)) return;
  host.dataset.idx = String(idx);
  const rows = host.querySelectorAll(".mu-lrc-line");
  rows.forEach((el, i) => el.classList.toggle("on", i === idx));
  const on = rows[idx];
  if (on){ try{ host.scrollTop = Math.max(0, on.offsetTop - host.clientHeight / 2 + on.clientHeight / 2); }catch(e){} }
}

function muVoteThreshold(){
  let n = 1;
  try{ n = Math.max(1, Number(muLiveOnlineCompute().count) || 1); }catch(e){}
  return Math.max(1, Math.ceil(n / 2));
}
function muVoteSend(p){
  if (muLiveChannelReady && muLiveChannel && typeof muLiveChannel.send === "function"){
    try{ muLiveChannel.send({ type:"broadcast", event:"vote", payload:p }); return true; }catch(e){}
  }
  return false;
}
function muVoteAccept(p){
  if (!p || !p.sid || !p.uid) return;
  if (!muLive || muLive.state === "stop" || String(muLive.sid) !== String(p.sid)) return;
  const sid = String(p.sid);
  if (muVoteSid !== sid){ muVoteSid = sid; muVoteRows = []; }
  if (!muVoteRows.some(x => String(x.uid) === String(p.uid))){
    muVoteRows.push({ uid:String(p.uid), name:String(p.name || "某成员"), at:Number(p.at) || Date.now() });
  }
  muVotePaint();
  muVoteMaybeSkip();
}
function muVoteMergeDb(rows){
  if (!muLive || muLive.state === "stop") return;
  const sid = String(muLive.sid);
  if (muVoteSid !== sid){ muVoteSid = sid; muVoteRows = []; }
  (rows || []).forEach(p => {
    if (!p || String(p.sid) !== sid || !p.uid) return;
    if (!muVoteRows.some(x => String(x.uid) === String(p.uid))){
      muVoteRows.push({ uid:String(p.uid), name:String(p.name || "某成员"), at:Number(p.at) || 0 });
    }
  });
}
async function muVotePoll(force){
  if (!muLive || muLive.state === "stop"){ return; }
  if (!force && Date.now() - (muVoteAt || 0) < 1600) return;
  if (muVoteBusy) return;
  muVoteAt = Date.now(); muVoteBusy = true;
  try{
    const sid = String(muLive.sid);
    const r = await muTimeout(sb.from("requests").select("id,user_id,body").eq("kind", MU_VOTE_KIND).order("created_at", { ascending:false }).limit(80), 7000);
    if (r && !r.error && Array.isArray(r.data)){
      const rows = [];
      r.data.forEach(row => {
        let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
        if (o && String(o.sid) === sid) rows.push(o);
      });
      if (muLive && muLive.state !== "stop" && String(muLive.sid) === sid) muVoteMergeDb(rows);
    }
  }catch(e){}
  finally{ muVoteBusy = false; }
  muVotePaint();
  muVoteMaybeSkip();
}
function muVoteMaybeSkip(){
  if (!muLive || muLive.state === "stop" || muAudioRole !== "lead" || !muLiveFollow) return;
  const sid = String(muLive.sid);
  if (muVoteSid !== sid) return;
  const need = muVoteThreshold();
  if (muVoteRows.length < need || muVoteDoneSid[sid]) return;
  muVoteDoneSid[sid] = true;
  const names = muVoteRows.map(x => x.name).join("、");
  toast("🗳 " + muVoteRows.length + "/" + need + " 人投票切歌（" + names + "），自动跳到下一首");
  try{
    const ok = muNext();
    if (!ok) muVoteDoneSid[sid] = false;
  }catch(e){ muVoteDoneSid[sid] = false; }
}
function muVoteClick(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  if (!me || !live) return toast("现在没有正在进行的直播，先一起听一首吧");
  if (muAudioRole === "lead") return toast("你是当前发起人，直接点「⏭ 下一首」就行");
  if (!muLiveFollow) return toast("先点「重新一起听」跟上当前歌曲再投票");
  const sid = String(live.sid);
  if (muVoteSid === sid && muVoteRows.some(x => String(x.uid) === String(me.id))) return;
  const p = { sid, uid:String(me.id), name:me.username || "某成员", at:Date.now() };
  muVoteAccept(p);
  muVoteSend(p);
  (async () => { try{ await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:MU_VOTE_KIND, body:JSON.stringify(p), status:"open" }), 8000); }catch(e){} })();
  toast("🗳 已投票切歌，人数够了自动跳下一首");
}
function muVotePaint(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  const btn = document.getElementById("muRoomVote");
  const info = document.getElementById("muVoteInfo");
  if (!live || !muLiveFollow || !me){
    if (btn) btn.style.display = "none";
    if (info) info.textContent = "";
    return;
  }
  const sid = String(live.sid);
  if (muVoteSid !== sid){ muVoteSid = sid; muVoteRows = []; }
  const need = muVoteThreshold();
  const voted = muVoteRows.some(x => String(x.uid) === String(me.id));
  if (btn){
    btn.style.display = muAudioRole === "lead" ? "none" : "";
    btn.disabled = voted;
    const tx = voted ? ("已投票 ✓ " + muVoteRows.length + "/" + need) : ("🗳 投票切歌 " + muVoteRows.length + "/" + need);
    if (btn.textContent !== tx) btn.textContent = tx;
  }
  if (info){
    const tx = muVoteRows.length
      ? ("🗳 " + muVoteRows.length + "/" + need + " 人想切歌：" + muVoteRows.map(x => x.name).join("、"))
      : ("🗳 想切歌？集齐 " + need + " 票自动跳下一首");
    if (info.textContent !== tx) info.textContent = tx;
  }
}
let xzMediaBound = false;
function xzBindMediaSession(){
  if (xzMediaBound || !("mediaSession" in navigator)) return;
  xzMediaBound = true;
  try{
    navigator.mediaSession.setActionHandler("play", () => { try{ muNowToggle(); }catch(e){} });
    navigator.mediaSession.setActionHandler("pause", () => { try{ muNowToggle(); }catch(e){} });
    navigator.mediaSession.setActionHandler("nexttrack", () => { try{ muNext(); }catch(e){} });
  }catch(e){}
}
function xzUpdateMediaSession(a){
  if (!("mediaSession" in navigator)) return;
  xzBindMediaSession();
  try{
    const art = a.art || a.cover || "";
    navigator.mediaSession.metadata = new MediaMetadata({
      title:a.t || "soyorin 音乐",
      artist:a.a || "",
      album:a.alb || "",
      artwork:art ? [{ src:art, sizes:"512x512", type:"image/jpeg" }] : []
    });
    navigator.mediaSession.playbackState = a.paused ? "paused" : "playing";
  }catch(e){}
}
function muBgToggle(){
  muBgOff = !muBgOff;
  try{ localStorage.setItem("xzMuBgOff", muBgOff ? "1" : "0"); }catch(e){}
  if (!muBgOff) muBgPausedByLeave = false;
  muPaintRoom();
  toast(muBgOff ? "🎧 后台播放已关闭：切到别的页面时，跟随会自动暂停" : "🎧 后台播放已开启：切到别的页面也会继续一起听");
}
function muBgSyncTab(){
  if (!muBgOff){
    if (muBgPausedByLeave && onMusicTab() && muAudioRole === "follow" && muLiveFollow && muAudio && muAudio.paused && muLive && muLive.state !== "pause"){
      muBgPausedByLeave = false;
      try{
        const md = (typeof muNowModel === "function") ? muNowModel() : null;
        if (md && md.kind === "audio" && md.dur > 0 && md.pos < md.dur - 1 && Math.abs((muAudio.currentTime || 0) - md.pos) > 1.5) muAudio.currentTime = md.pos;
        const p = muAudio.play(); if (p && p.catch) p.catch(() => {});
      }catch(e){}
    }
    return;
  }
  if (!onMusicTab()){
    if (muAudioRole === "follow" && muAudio && !muAudio.paused){
      try{ muAudio.pause(); }catch(e){}
      muBgPausedByLeave = true;
    }
  } else if (muBgPausedByLeave && muLiveFollow && muAudio && muAudio.paused && muLive && muLive.state !== "pause"){
    muBgPausedByLeave = false;
    try{
      const md = (typeof muNowModel === "function") ? muNowModel() : null;
      if (md && md.kind === "audio" && md.dur > 0 && md.pos < md.dur - 1 && Math.abs((muAudio.currentTime || 0) - md.pos) > 1.5) muAudio.currentTime = md.pos;
      const p = muAudio.play(); if (p && p.catch) p.catch(() => {});
    }catch(e){}
  }
}
function muRoomKey(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  const md = muNowModel();
  const on = muLiveOnlineCompute();
  return [tab, live ? live.sid : "", live ? live.rev : "", live ? live.state : "", muLiveFollow ? "1" : "0", muAudioRole,
    md ? (md.kind + "|" + (md.song && md.song.t) + "|" + (md.song && md.song.a) + "|" + (md.paused ? "1" : "0")) : "",
    (muQ || []).length, on.count, (on.people || []).map(p => String(p.uid)).join(","), muBiliViewMode, muBgOff ? "1" : "0"].join("#");
}
function muPaintRoom(){
  const box = document.getElementById("muRoomBox");
  if (!box) return;
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  const md = muNowModel();
  const on = muLiveOnlineCompute();
  const song = md ? md.song : null;
  const art = song ? (song.art || song.cover || "") : "";
  const title = song ? esc(song.t || "未知歌曲") : "还没有正在播放的歌";
  const artist = song ? esc(song.a || (md.kind === "bili" ? "哔哩哔哩" : "未知歌手")) : "去点歌台搜一首，或点开下面的歌单";
  const by = live ? esc(live.by || userName(live.uid) || "某成员") : "";
  const paused = md ? md.paused : true;
  const status = !live ? (muLiveFollow ? "等待点歌 · 自动开启一起听" : "自由听歌") : (!muLiveFollow ? "已退出跟随" : (live.state === "pause" ? "已暂停" : "同步播放中"));
  const people = (on.people || []).slice(0, 16);
  const queue = (muQ || []).slice(0, 6);
  const mode = md ? md.kind : "audio";
  box.dataset.key = muRoomKey();
  box.innerHTML = `<div class="mu-room-box${live ? " on" : ""}">
    <section class="mu-room-stage">
      <div class="mu-room-cover">${art ? `<img src="${esc(art)}" width="160" height="160" loading="lazy" decoding="async" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : `<span class="mu-room-note">♪</span>`}<span class="mu-room-eq${paused ? " paused" : ""}"><i></i><i></i><i></i><i></i></span></div>
      <div class="mu-room-info">
        <div class="mu-room-k"><i class="mu-room-dot${paused ? " paused" : ""}"></i>${live ? (live.state === "pause" ? "PAUSED · 一起听" : "LIVE · 一起听") : "NOW PLAYING"}<i class="mu-room-conn" id="muRoomConn">● 同步在线</i><span>${esc(status)}</span></div>
        <h2>${title}</h2>
        <p class="mu-room-artist">${artist}${by ? ` · ${by} 点歌` : ""}</p>
        <div class="mu-room-progress" id="muRoomProgWrap" title="${md && md.kind === "bili" ? "B站音源不可拖动" : "点击跳转进度，全场同步"}"><i id="muRoomProg"></i></div>
        <div class="mu-room-time"><span id="muRoomPos">${fmtT(md ? md.pos : 0)}</span><span id="muRoomDur">${md && md.dur > 0 ? fmtT(md.dur) : (md && md.kind === "bili" ? "B站音源" : "--:--")}</span></div>
        <div class="mu-room-ctl">
          <button type="button" id="muRoomTog" class="mu-room-big${paused ? "" : " on"}" title="暂停 / 继续（全场同步）">${paused ? "▶" : "⏸"}</button>
          <button type="button" id="muRoomNext" title="下一首">⏭</button>
          <button type="button" id="muRoomMute" title="静音 / 取消静音">${md && md.muted ? "🔇" : "🔊"}</button>
          ${md && md.kind === "audio" ? `<input type="range" id="muRoomVol" min="0" max="100" step="1" value="${Math.round(muVol * 100)}" aria-label="音量">` : ""}
          ${live ? (muAudioRole === "lead" ? `<button type="button" id="muRoomFollow" class="mu-room-follow on">⏹ 停止一起听</button>` : `<button type="button" id="muRoomFollow" class="mu-room-follow${muLiveFollow ? " on" : ""}">${muLiveFollow ? "退出跟随" : "▶ 重新一起听"}</button>`) : ""}
          ${live ? `<button type="button" id="muRoomShare" class="mu-room-share" title="复制房间链接，好友点开自动加入一起听">🔗 分享房间</button>` : ""}
          ${live && muAudioRole !== "lead" ? `<button type="button" id="muRoomVote" class="mu-room-vote" title="投一票切歌，人数够了自动下一首">🗳 投票切歌</button>` : ""}
          <button type="button" id="muRoomBg" class="mu-room-bg${muBgOff ? " off" : ""}" title="切到别的页面时是否继续一起听">${muBgOff ? "后台：关" : "后台：开"}</button>
        </div>
        <div class="mu-room-sync">${live ? (muLiveFollow ? (muAudioRole === "lead" ? "你是当前发起人，暂停 / 切歌全员同步；本地可静音调音量" : `已和 ${by} 同步，暂停 / 切歌所有人一起；想安静听可以退出跟随`) : "你已退出跟随，当前仅自己安静听；其他人不受影响") : "一个人点歌，全场自动进入并同步；也可以直接贴 B 站链接开播"}</div>
        <div class="mu-vote-info" id="muVoteInfo"></div>
        ${md && md.kind === "bili" ? `<div class="mu-room-modes"><span>B站视图</span><button type="button" data-room-mode="audio" class="${muBiliViewMode === "audio" ? "on" : ""}">仅音源</button><button type="button" data-room-mode="video" class="${muBiliViewMode === "video" ? "on" : ""}">视频</button><button type="button" data-room-mode="mini" class="${muBiliViewMode === "mini" ? "on" : ""}">小窗</button></div>` : ""}
      </div>
    </section>
    <div class="mu-room-grid">
      <section class="mu-room-card">
        <div class="mu-room-card-hd"><h3>在线听众</h3><b><span data-xz-online-n>${on.count}</span> 人</b></div>
        <div class="mu-room-people">${people.length ? people.map(p => `<button type="button" class="mu-room-person" data-mu-uid="${esc(p.uid || "")}" data-mu-name="${esc(p.name || "某成员")}" title="查看 ${esc(p.name || "某成员")} 的主页"><i style="background:${colorOf(p.name || "某")}">${esc(String(p.name || "某").slice(0, 1))}</i>${esc(p.name || "某成员")}${String(p.uid) === String(me && me.id) ? " · 我" : ""}</button>`).join("") : `<span class="mu-room-empty">只有你在线</span>`}</div>
        <p class="mu-room-tip">在线人数与听众实时更新；退出跟随不会影响其他人。</p>
      </section>
      <section class="mu-room-card">
        <div class="mu-room-card-hd"><h3>📜 接下来</h3><span>${(muQ || []).length} 首</span></div>
        <div class="mu-room-q">${queue.length ? queue.map((x, i) => `<button type="button" class="mu-room-qrow${i === muI ? " on" : ""}" data-mu-qi="${i}"><b>${esc(x.t || "未知歌曲")}</b><span>${esc(x.a || "")}${x.by ? ` · ${esc(x.by)}` : ""}</span></button>`).join("") : `<div class="mu-room-empty">点歌台还没有歌，去加一首吧</div>`}</div>
        <button type="button" class="mu-room-add" data-mutab="music">＋ 去点歌台加歌</button>
      </section>
      <section class="mu-room-card mu-room-lyrics">
        <div class="mu-room-card-hd"><h3>歌词</h3><span>随进度同步</span></div>
        <div class="mu-room-lyric" id="muRoomLyric"><div class="mu-lrc-empty">歌词加载中…</div></div>
      </section>
    </div>
  </div>`;
  const tg = box.querySelector("#muRoomTog"); if (tg) tg.onclick = () => muNowToggle();
  const nx = box.querySelector("#muRoomNext"); if (nx) nx.onclick = () => muNext();
  const mt = box.querySelector("#muRoomMute"); if (mt) mt.onclick = () => {
    if (md && md.kind === "bili") muBiliToggleMute(); else muSetVol(muVol > 0 ? 0 : (muLastVol || 0.9));
    muPaintRoom();
  };
  const vr = box.querySelector("#muRoomVol"); if (vr){
    vr.oninput = () => muSetVol((Number(vr.value) || 0) / 100);
    vr.onchange = () => { try{ vr.blur(); }catch(e){} };
  }
  const rpw = box.querySelector("#muRoomProgWrap");
  if (rpw) rpw.onclick = (e) => {
    const mdNow = muNowModel();
    if (!mdNow || mdNow.kind !== "audio" || !(mdNow.dur > 0)) return;
    const r = rpw.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(1, r.width)));
    muSeekTo(ratio * mdNow.dur);
  };
  const fl = box.querySelector("#muRoomFollow"); if (fl) fl.onclick = () => {
    if (live && muAudioRole === "lead") muLiveStopSession();
    else if (muLiveFollow) muLiveLeave(); else muLiveJoin();
    muPaintRoom();
  };
  const mshr = box.querySelector("#muRoomShare"); if (mshr) mshr.onclick = () => xzShareRoom("music");
  box.querySelectorAll("[data-mu-uid]").forEach(b => b.onclick = () => {
    try{ openMember({ id:b.dataset.muUid, username:b.dataset.muName || "成员" }); }catch(err){ toast("成员主页暂时打不开"); }
  });
  const mvt = box.querySelector("#muRoomVote"); if (mvt) mvt.onclick = () => muVoteClick();
  const mbg = box.querySelector("#muRoomBg"); if (mbg) mbg.onclick = () => muBgToggle();
  box.querySelectorAll("[data-room-mode]").forEach(b => b.onclick = () => { muBiliSetMode(b.dataset.roomMode); muPaintRoom(); });
  box.querySelectorAll("[data-mu-qi]").forEach(b => b.onclick = () => {
    const i = Number(b.dataset.muQi) || 0;
    const it = (muQ || [])[i];
    if (it) muPlayItem(it, i);
  });
  box.querySelectorAll("[data-mutab]").forEach(b => b.onclick = () => goTab(b.dataset.mutab));
  try{ muLyricPaint(song); }catch(e){}
  try{ muVotePaint(); }catch(e){}
  muRoomTick();
}
function muRoomTick(){
  const box = document.getElementById("muRoomBox");
  if (!box || !box.dataset.key) return;
  if (box.dataset.key !== muRoomKey()){ muPaintRoom(); return; }
  const md = muNowModel();
  if (!md) return;
  const prog = box.querySelector("#muRoomProg");
  const posEl = box.querySelector("#muRoomPos"), durEl = box.querySelector("#muRoomDur");
  const pct = md.dur > 0 ? Math.max(0, Math.min(100, md.pos / md.dur * 100)) : (md.kind === "bili" && !md.paused ? 100 : 0);
  if (prog) prog.style.width = pct.toFixed(2) + "%";
  if (posEl) posEl.textContent = fmtT(md.pos);
  if (durEl) durEl.textContent = md.dur > 0 ? fmtT(md.dur) : (md.kind === "bili" ? "B站音源" : "--:--");
  try{ muLyricTick(md.pos); }catch(e){}
  const mc = box.querySelector("#muRoomConn");
  if (mc){
    const ok = !!(typeof muLiveChannelReady !== "undefined" && muLiveChannelReady && muLiveChannel && muLiveChannel.state === "joined");
    const tx = ok ? "● 同步在线" : "◌ 正在重连…";
    if (mc.textContent !== tx) mc.textContent = tx;
    mc.classList.toggle("off", !ok);
  }
  try{ muVotePaint(); if (Date.now() - (muVoteAt || 0) > 1800) muVotePoll(); }catch(e){}
}
function muRoomRefresh(){
  if (tab !== "musicroom") return;
  const box = document.getElementById("muRoomBox");
  if (!box || !box.dataset.key) return;
  if (box.dataset.key !== muRoomKey()) muPaintRoom();
}
function renderMusicRoom(){
  const m = $("#main");
  if (!m) return;
  if (muRoomT){ clearInterval(muRoomT); muRoomT = null; }
  if (muNowT){ clearInterval(muNowT); muNowT = null; }
  m.innerHTML = muTopHtml() + `<div id="muRoomBox" class="mu-room-wrap"><div class="mu-hint">正在进入一起听…</div></div>`;
  bindMuTabs(m);
  muPaintRoom();
  muRoomT = setInterval(() => {
    if (tab === "musicroom") muRoomTick();
    else { clearInterval(muRoomT); muRoomT = null; }
  }, 400);
  muLiveRefreshOnline();
}
function muTopHtml(){
  const metaMap = {
    radio: ["音乐厅", "搜歌名 / 歌手，或直接贴 B 站链接；点歌即刻开播"],
    library: ["歌单", "每个人的喜欢和歌单，都能互相查看"],
    rank: ["音乐榜单", "点歌最多的人气歌曲与每个人的听歌记录"],
    room: ["一起听", "同一个节拍 · 实时同步播放"]
  };
  const meta = metaMap[muView] || metaMap.radio;
  const onlineN = (muLiveOnline && muLiveOnline.count) || (me ? 1 : 0);
  return `<div class="topbar mu-topbar"><div><h2>${meta[0]}</h2><p class="cnt">${meta[1]} · <span class="mu-top-on"><i></i><b data-xz-online-n>${onlineN}</b> 人在线</span></p></div>
    <div class="mu-top-acts">${muView === "room" ? "" : `<button type="button" class="mu-top-join" data-mutab="musicroom">进一起听</button>`}<button type="button" class="mu-top-hd" id="muTopHd">B站高清</button></div></div>
    ${muView === "room" ? "" : `<div id="muNowBar" class="mu-nowbar"></div>`}
    <div id="muLiveBanner"></div>`;
}
function bindMuTabs(m){
  m.querySelectorAll("[data-mutab]").forEach(b => b.onclick = () => goTab(b.dataset.mutab));
  const hd = m.querySelector("#muTopHd");
  if (hd) hd.onclick = () => { if (typeof openBiliHdHelp === "function") openBiliHdHelp(); };
  muLiveRenderBanner();
  muPaintNowBar();
}

/* ---------- 点歌播完：移出点歌台 + 按歌曲计数 ---------- */
function muStatKey(s){
  const n = muSongNorm(s) || {};
  if (n.kind === "bili") return ["bili", (s && s.bv) || "", n.t || ""].join("|");
  return [n.kind || "", n.id || "", n.url || "", n.t || "", n.a || ""].join("|");
}
function muPlayCount(s){
  const k = muStatKey(s);
  const v = muSongPlays[k];
  const n = Number(v && (v.n != null ? v.n : v)) || 0;
  return n > 0 ? n : 0;
}
function muCountChip(s){
  let raw = "";
  try{ raw = encodeURIComponent(JSON.stringify({ kind: s && s.kind, id: s && s.id, url: s && s.url, t: s && s.t, a: s && s.a, bv: s && s.bv })); }catch(e){}
  return `<span class="mu-plays" data-mu-pcount="${raw}">已播 ${muPlayCount(s)} 次</span>`;
}
function muStatHistRender(){
  const host = document.getElementById("muStatHist");
  if (!host) return;
  const items = Object.keys(muSongPlays).map(k => Object.assign({ k }, muSongPlays[k])).filter(x => x && Number(x.n) > 0 && x.t);
  items.sort((a, b) => (Number(b.n) || 0) - (Number(a.n) || 0) || String(a.t).localeCompare(String(b.t), "zh"));
  if (!items.length){ host.innerHTML = ""; return; }
  host.innerHTML = `<div class="mu-stat-hist">
      <div class="mu-sh-hd"><b>已播计数 · 按歌曲</b><span>${items.length} 首</span></div>
      <div class="mu-sh-list">${items.map(x => `<div class="mu-sh-row"><span class="mu-sh-t">${esc(x.t)}${x.a ? ` <i>${esc(x.a)}</i>` : ""}</span><b>已播 ${Number(x.n) || 0} 次</b></div>`).join("")}</div>
    </div>`;
}
function muStatRender(){
  document.querySelectorAll("[data-mu-pcount]").forEach(el => {
    let s = null;
    try{ s = JSON.parse(decodeURIComponent(el.dataset.muPcount)); }catch(e){}
    if (s) el.textContent = "已播 " + muPlayCount(s) + " 次";
  });
  muStatHistRender();
}
function muStatAddPending(clean){
  const apply = (src) => {
    Object.keys(src).forEach(k => {
      const add = Number(src[k]) || 0; if (!add) return;
      const cur = clean[k] || { n:0, t:"", a:"" };
      cur.n = (Number(cur.n) || 0) + add;
      if (!cur.t && muSongPlays[k] && muSongPlays[k].t) cur.t = muSongPlays[k].t;
      if (!cur.a && muSongPlays[k] && muSongPlays[k].a) cur.a = muSongPlays[k].a;
      clean[k] = cur;
    });
  };
  apply(muStatDirty);
  apply(muStatInflight);
  return clean;
}
async function muStatFetch(force){
  if (!me) return;
  if (muStatLoaded && !force) return;
  try{
    // v72：全站播放次数改为「每个用户一行」，读取时把所有行按歌曲求和（不再读单行全局 blob）
    const r = await muTimeout(sb.from("requests").select("id,user_id,body").eq("kind", MU_STAT_KIND).order("created_at", { ascending:false }).limit(200), 9000);
    if (r && !r.error){
      let clean = {};
      (r.data || []).forEach(row => {
        let songs = {};
        try{ const b = JSON.parse(row.body || "{}"); if (b && b.songs && typeof b.songs === "object") songs = b.songs; }catch(e){}
        Object.keys(songs).forEach(k => {
          const v = songs[k];
          const n = Number(v && (v.n != null ? v.n : v)) || 0;
          if (n <= 0) return;
          const cur = clean[k] || { n:0, t:"", a:"" };
          cur.n += n;
          if (!cur.t) cur.t = String((v && v.t) || "");
          if (!cur.a) cur.a = String((v && v.a) || "");
          clean[k] = cur;
        });
      });
      muStatAddPending(clean);
      muSongPlays = clean;
      muStatLoaded = true;
    }
  }catch(e){}
  muStatRender();
}
function muStatScheduleFlush(delay){
  if (muStatFlushTimer) clearTimeout(muStatFlushTimer);
  muStatFlushTimer = setTimeout(() => { muStatFlushTimer = null; muStatFlush(); }, delay == null ? 120 : delay);
}
function muStatBump(song){
  if (!song) return;
  const k = muStatKey(song);
  const cur = Object.assign({ n:0, t:"", a:"" }, muSongPlays[k] || {});
  cur.n = Math.max(0, Number(cur.n) || 0) + 1;
  if (song.t) cur.t = String(song.t);
  if (song.a) cur.a = String(song.a);
  muSongPlays[k] = cur;
  muStatDirty[k] = (Number(muStatDirty[k]) || 0) + 1;
  muStatLoaded = true;
  muStatRender();
  muStatScheduleFlush(120);
}
async function muStatFlush(){
  if (muStatFlushRunning || !me) return;
  if (!Object.keys(muStatDirty).length) return;
  muStatFlushRunning = true;
  try{
    while (Object.keys(muStatDirty).length){
      const delta = muStatDirty; muStatDirty = {}; muStatInflight = delta;
      let baseSongs = {}, baseOk = false, rowId = 0;
      try{
        // v72：只读写「我自己」的 v2 行（同一时刻只有本人在写，不会和别人的写入互相覆盖）；
        // 旧版全局单行（没有 v:2）永远不再更新，读取求和时它仍然算一份，历史次数不丢也不重复
        const r = await muTimeout(sb.from("requests").select("id,body").eq("kind", MU_STAT_KIND).eq("user_id", me.id).order("created_at", { ascending:false }).limit(10), 9000);
        if (r && r.error) throw r.error;
        baseOk = true;
        (r && r.data || []).some(row => {
          let b = {};
          try{ b = JSON.parse(row.body || "{}"); }catch(e){}
          if (b && Number(b.v) === 2 && b.songs && typeof b.songs === "object"){ rowId = row.id; baseSongs = b.songs; return true; }
          return false;
        });
      }catch(e){ baseOk = false; }
      if (!baseOk){
        Object.keys(delta).forEach(k => { muStatDirty[k] = (Number(muStatDirty[k]) || 0) + (Number(delta[k]) || 0); });
        muStatInflight = {};
        muStatFlushRunning = false;
        muStatScheduleFlush(2200);
        return;
      }
      const merged = {};
      Object.keys(baseSongs).forEach(k => {
        const v = baseSongs[k];
        const n = Number(v && (v.n != null ? v.n : v)) || 0;
        if (n > 0) merged[k] = { n, t: String((v && v.t) || ""), a: String((v && v.a) || "") };
      });
      Object.keys(delta).forEach(k => {
        const add = Number(delta[k]) || 0; if (!add) return;
        const cur = merged[k] || { n:0, t:"", a:"" };
        cur.n += add;
        if (!cur.t && muSongPlays[k] && muSongPlays[k].t) cur.t = muSongPlays[k].t;
        if (!cur.a && muSongPlays[k] && muSongPlays[k].a) cur.a = muSongPlays[k].a;
        merged[k] = cur;
      });
      const body = JSON.stringify({ v: 2, uid: String(me.id), name: me.username || "", songs: merged });
      try{
        if (rowId){
          muStatRowId = rowId;
          const r = await muTimeout(sb.from("requests").update({ body }).eq("id", rowId), 9000);
          if (r && r.error) throw r.error;
        } else {
          const ir = await muTimeout(sb.from("requests").insert({ user_id: me.id, kind: MU_STAT_KIND, body, status:"open" }).select("id"), 9000);
          if (ir && ir.error) throw ir.error;
          if (ir && ir.data && ir.data[0]){ muStatRowId = ir.data[0].id; }
        }
      }catch(e){
        Object.keys(delta).forEach(k => { muStatDirty[k] = (Number(muStatDirty[k]) || 0) + (Number(delta[k]) || 0); });
        muStatInflight = {};
        muStatFlushRunning = false;
        muStatScheduleFlush(2000);
        return;
      }
      muStatInflight = {};
      // 写入成功后不再用单行结果覆盖本地的全站视图：muSongPlays 里已经带着乐观增量，其他人下次拉取时自然合入
      muStatLoaded = true;
      muStatRender();
    }
  } finally {
    muStatFlushRunning = false;
    if (Object.keys(muStatDirty).length && !muStatFlushTimer) muStatScheduleFlush(120);
  }
}

/* ---------- 听歌时间（每个设备一行，榜单按人汇总） ---------- */
function fmtListen(ms){
  ms = Math.max(0, Number(ms) || 0);
  const sec = Math.floor(ms / 1000);
  if (sec >= 3600) return Math.floor(sec / 3600) + " 小时 " + Math.floor((sec % 3600) / 60) + " 分";
  if (sec >= 60) return Math.floor(sec / 60) + " 分 " + (sec % 60) + " 秒";
  return sec + " 秒";
}
function muListenLocalMs(){ return Math.max(0, muListenTotalMs) + Math.max(0, muListenPendingMs); }
function muListenInit(){
  if (!me) return;
  if (!muListenDev){
    try{ muListenDev = localStorage.getItem("muListenDev") || ""; }catch(e){}
    if (!muListenDev){
      muListenDev = "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      try{ localStorage.setItem("muListenDev", muListenDev); }catch(e){}
    }
  }
  if (!muListenTimer){
    muListenLastTick = Date.now();
    muListenTimer = setInterval(muListenTick, 1000);
  }
  if (!muListenHooked){
    muListenHooked = true;
    document.addEventListener("visibilitychange", function(){ if (document.hidden) muListenFlush(true); });
    window.addEventListener("pagehide", function(){ muListenFlush(true); });
  }
  if (!muListenLoaded && !muListenLoading){
    muListenLoading = true;
    const myId = me.id, dev = muListenDev;
    (async () => {
      try{
        const r = await muTimeout(sb.from("requests").select("id,body").eq("kind", MU_LISTEN_KIND).eq("user_id", myId).limit(50), 9000);
        if (r && !r.error && r.data){
          let best = null, bestMs = -1;
          r.data.forEach(row => {
            let o = {}; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
            if (o.dev === dev){ const ms = Number(o.ms) || 0; if (ms > bestMs){ best = row; bestMs = ms; } }
          });
          if (best){ muListenRowId = best.id; muListenTotalMs = Math.max(muListenTotalMs, bestMs); }
        }
      }catch(e){}
      muListenLoading = false;
      muListenLoaded = true;
      if (onMusicTab() && muView === "rank") muRankRender();
    })();
  }
}
function muListenTick(){
  const now = Date.now();
  const dt = Math.min(5000, Math.max(0, now - (muListenLastTick || now)));
  muListenLastTick = now;
  if (!me || !muAudio || muAudio.paused || muAudio.ended) return;
  const played = (muAudio.currentTime || 0) > 0 || (typeof muAudio.readyState === "number" && muAudio.readyState >= 2);
  if (!played) return;
  muListenPendingMs += dt;
  if (muListenPendingMs >= 5000) muListenFlush(false);
  if (onMusicTab() && muView === "rank") muRankRender();
}
function muListenFlush(force){
  if (!me || !muListenDev || muListenSaving) return;
  const pending = muListenPendingMs;
  if (pending <= 0) return;
  if (!force && pending < 1000) return;
  muListenPendingMs = 0;
  muListenTotalMs += pending;
  muListenSaving = true;
  const dev = muListenDev, myId = me.id, myName = me.username || "";
  (async () => {
    let ok = false;
    try{
      const body = JSON.stringify({ ms: muListenTotalMs, dev, name: myName, updated: new Date().toISOString() });
      let rowId = muListenRowId;
      if (!rowId){
        const q = await muTimeout(sb.from("requests").select("id,body").eq("kind", MU_LISTEN_KIND).eq("user_id", myId).limit(50), 9000);
        if (q && q.error) throw q.error;
        (q && q.data || []).forEach(rr => {
          let o = {}; try{ o = JSON.parse(rr.body || "{}"); }catch(e){}
          if (o.dev === dev) rowId = rr.id;
        });
      }
      if (rowId){
        const r = await muTimeout(sb.from("requests").update({ body }).eq("id", rowId), 9000);
        if (r && r.error) throw r.error;
        muListenRowId = rowId;
      } else {
        const ir = await muTimeout(sb.from("requests").insert({ user_id: myId, kind: MU_LISTEN_KIND, body, status:"open" }).select("id"), 9000);
        if (ir && ir.error) throw ir.error;
        if (ir && ir.data && ir.data[0]) muListenRowId = ir.data[0].id;
      }
      ok = true;
    }catch(e){ ok = false; }
    if (!me || !muListenTimer || muListenDev !== dev){
      muListenSaving = false;
      return;
    }
    if (ok){
      muListenSaving = false;
      muListenLoaded = true;
      if (muListenPendingMs >= 1000) muListenFlush(false);
    } else {
      muListenTotalMs = Math.max(0, muListenTotalMs - pending);
      muListenPendingMs += pending;
      muListenSaving = false;
    }
  })();
}
function muListenStop(){
  try{ muListenFlush(true); }catch(e){}
  if (muListenTimer){ clearInterval(muListenTimer); muListenTimer = null; }
  muListenTotalMs = 0; muListenPendingMs = 0; muListenRowId = 0;
  muListenSaving = false; muListenLoading = false; muListenLoaded = false;
}

/* ---------- 音乐榜单：点歌 Top 10 + 每个人的点歌次数与听歌时间 ---------- */
function muRankRender(){
  const host = document.getElementById("muRankBox");
  if (!host) return;
  const d = muRankData;
  if (!d.loaded && d.loading){ host.innerHTML = `<div class="mu-hint">正在读取音乐榜单…</div>`; return; }
  if (!d.loaded && d.error){ host.innerHTML = `<div class="mu-hint">榜单读取失败：${esc(d.error)}，稍后再试。</div>`; return; }
  const songs = (d.songs || []).slice();
  const users = (d.users || []).map(u => Object.assign({}, u, { listenMs: muIsMe(u.uid) ? Math.max(Number(u.listenMs) || 0, muListenLocalMs()) : (Number(u.listenMs) || 0) }));
  users.sort((a, b) => (b.listenMs || 0) - (a.listenMs || 0) || (b.reqs || 0) - (a.reqs || 0) || String(a.name).localeCompare(String(b.name), "zh"));
  host.innerHTML = `<div class="mu-rk">
    <div class="mu-box mu-rk-sec">
      <div class="mu-lib-hd"><b>点歌最多的 10 首</b><span>按被点次数排行</span></div>
      ${songs.length ? `<div class="mu-rk-list">${songs.map((x, i) => `<div class="mu-rk-row">
        <span class="mu-rk-no${i < 3 ? " top" : ""}">${i + 1}</span>
        <div class="mu-rk-t"><b>${esc(x.t || "未知歌曲")}</b><span>${esc(x.a || "")}</span></div>
        <div class="mu-rk-b"><b>点歌 ${Number(x.req) || 0} 次</b><span>已播 ${Number(x.play) || 0} 次</span></div>
      </div>`).join("")}</div>` : `<div class="mu-imp-st">还没有人点歌，去点歌台点一首就能上榜。</div>`}
    </div>
    <div class="mu-box mu-rk-sec">
      <div class="mu-lib-hd"><b>每个人的点歌与听歌</b><span>${users.length} 位成员</span></div>
      ${users.length ? `<div class="mu-rk-users">${users.map(u => `<div class="mu-rk-u">
        <span class="mu-ava" style="background:${colorOf(u.name)}">${esc((u.name || "某").slice(0, 1))}</span>
        <div class="mu-rk-t"><b>${esc(u.name || "某成员")}${muIsMe(u.uid) ? "（我）" : ""}</b><span>点歌 ${Number(u.reqs) || 0} 次</span></div>
        <div class="mu-rk-b"><b>${esc(fmtListen(u.listenMs))}</b><span>听歌时间</span></div>
      </div>`).join("")}</div>` : `<div class="mu-imp-st">还没有成员记录，播放音乐后会自动累计听歌时间。</div>`}
    </div>
    <div class="mu-rk-note">听歌时间按实际播放的音乐自动累计；点歌次数按点歌台里的每一次点歌统计（含已播完的歌）。</div>
  </div>`;
}
async function muRankFetch(force){
  if (!me) return;
  if (muRankData.loading && Date.now() - (muRankData.loadingAt || 0) < 15000) return;
  if (!force && muRankData.loaded && Date.now() - (muRankData.at || 0) < 1500) return;
  muRankData.loading = true; muRankData.loadingAt = Date.now();
  if (onMusicTab() && muView === "rank") muRankRender();
  let errMsg = "";
  try{
    await Promise.race([ensurePeople().catch(() => {}), new Promise(res => setTimeout(res, 5000))]);
    await muTimeout(muStatFetch(true), 9000).catch(() => {});
    const [songRes, listenRes] = await muTimeout(Promise.all([
      sb.from("requests").select("id,user_id,kind,status,body,created_at").eq("kind", "song").order("created_at", { ascending: false }).limit(1000),
      sb.from("requests").select("id,user_id,kind,body,created_at").eq("kind", MU_LISTEN_KIND).limit(1000)
    ]), 12000);
    if (songRes && songRes.error) throw songRes.error;
    if (listenRes && listenRes.error) throw listenRes.error;
    const songRows = (songRes && songRes.data) || [];
    const listenRows = (listenRes && listenRes.data) || [];
    const songMap = {}, userMap = {};
    const touchUser = (uid, name) => {
      const k = String(uid || "");
      if (!k) return null;
      let u = userMap[k];
      if (!u) u = userMap[k] = { uid:k, name:"", reqs:0, listenMs:0 };
      const real = (people || []).find(x => String(x.id) === k);
      const rn = real && real.username ? real.username : "";
      const given = String(name || "");
      if (!u.name || u.name === "某成员") u.name = rn || given || (me && k === String(me.id) ? me.username : "某成员");
      if (rn) u.name = rn;
      return u;
    };
    songRows.forEach(r => {
      let o = {}; try{ o = JSON.parse(r.body || "{}"); }catch(e){}
      if (!o || !o.t) return;
      const key = muStatKey(o);
      let cur = songMap[key];
      if (!cur) cur = songMap[key] = { key, t:String(o.t), a:String(o.a || ""), req:0, play:0 };
      cur.req++;
      if (!cur.a && o.a) cur.a = String(o.a);
      const u = touchUser(r.user_id, o.by || "");
      if (u) u.reqs++;
    });
    Object.keys(muSongPlays).forEach(k => {
      const v = muSongPlays[k] || {};
      const n = Number(v.n) || 0;
      if (n <= 0) return;
      let cur = songMap[k];
      if (!cur) cur = songMap[k] = { key:k, t:String(v.t || ""), a:String(v.a || ""), req:0, play:0 };
      if (n > cur.play) cur.play = n;
      if (!cur.t && v.t) cur.t = String(v.t);
      if (!cur.a && v.a) cur.a = String(v.a);
    });
    (people || []).forEach(p => { if (p && p.id && p.status !== "banned") touchUser(p.id, p.username || ""); });
    listenRows.forEach(r => {
      let o = {}; try{ o = JSON.parse(r.body || "{}"); }catch(e){}
      const ms = Math.max(0, Number(o.ms) || 0);
      const u = touchUser(r.user_id, o.name || "");
      if (u) u.listenMs += ms;
    });
    if (me) touchUser(me.id, me.username);
    const own = userMap[String(me.id)];
    if (own) own.listenMs = Math.max(own.listenMs, muListenLocalMs());
    const songs = Object.keys(songMap).map(k => songMap[k]).filter(x => x.t && (x.req > 0 || x.play > 0))
      .sort((a, b) => (b.req - a.req) || (b.play - a.play) || String(a.t).localeCompare(String(b.t), "zh")).slice(0, 10);
    const users = Object.keys(userMap).map(k => userMap[k]);
    users.sort((a, b) => (b.listenMs || 0) - (a.listenMs || 0) || (b.reqs || 0) - (a.reqs || 0) || String(a.name).localeCompare(String(b.name), "zh"));
    muRankData = { songs, users, loaded:true, loading:false, at:Date.now(), error:"" };
  }catch(e){
    errMsg = (e && e.message) || "网络错误";
    muRankData.loading = false;
    muRankData.error = errMsg;
  }
  if (onMusicTab() && muView === "rank") muRankRender();
}
function muRefreshRadioSoon(){
  if (onMusicTab() && muView === "radio" && document.getElementById("muQ2")){
    muQueue();
    muStatFetch(true);
  } else if (onMusicTab() && muView === "rank" && document.getElementById("muRankBox")){
    muStatFetch(true).then(() => { if (onMusicTab() && muView === "rank") muRankFetch(true); });
  }
}

/* ===================== v43 · 多人同步听歌房：自动跟随 / Realtime Presence + 心跳在线人数 / 全局浮条 ===================== */
/* ---------- 一起听：多人同步听歌房 v43（自动跟随 / 在线人数 / Realtime Presence + 心跳兜底 / 全局浮条） ---------- */
function muLiveEnsureDev(){
  if (muLiveDev) return muLiveDev;
  try{ muLiveDev = sessionStorage.getItem("muLiveDev") || ""; }catch(e){}
  if (!muLiveDev){
    muLiveDev = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    try{ sessionStorage.setItem("muLiveDev", muLiveDev); }catch(e){}
  }
  return muLiveDev;
}
function muLiveNowListening(){
  if (!me || muAudioRole === "idle") return false;
  if (muAudio && !muAudio.paused && !muAudio.ended) return true;
  return !!(typeof muBiliStageActive === "function" && muBiliStageActive());
}
function muLivePresenceMeta(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  return {
    uid: String(me.id), name: me.username || "某成员", dev: muLiveEnsureDev(),
    listening: muLiveNowListening(),
    song: (live && live.song && live.song.t) || "",
    state: live ? live.state : "idle",
    online_at: new Date().toISOString()
  };
}
function muLiveOnlineCompute(){
  const map = {};
  const now = Date.now();
  const rtOk = !!(muLiveChannelReady && muLiveChannel && typeof muLiveChannel.presenceState === "function");
  if (rtOk){
    let ps = {};
    try{ ps = muLiveChannel.presenceState() || {}; }catch(e){}
    Object.keys(ps || {}).forEach(k => {
      const list = Array.isArray(ps[k]) ? ps[k] : [ps[k]];
      list.forEach(p => {
        if (!p) return;
        const m = p.meta || p;
        const uid = String(m.uid || k || "").trim();
        if (!uid) return;
        map[uid] = { uid, name: m.name || userName(uid) || "某成员", listening: !!m.listening, song: m.song || "", via: "rt" };
      });
    });
  } else {
    (muLivePresenceRows || []).forEach(r => {
      if (!r || !r.uid) return;
      if (now - (Number(r.ts) || 0) > 32000) return;
      const uid = String(r.uid);
      if (!map[uid]) map[uid] = { uid, name: r.name || userName(uid) || "某成员", listening: !!r.listening, song: r.song || "", via: "db" };
    });
  }
  if (me){
    const uid = String(me.id);
    if (!map[uid]) map[uid] = { uid, name: me.username || "我", listening: muLiveNowListening(), song: (muLive && muLive.song && muLive.song.t) || "", self: true, via: "self" };
    else { map[uid].name = me.username || map[uid].name; map[uid].self = true; }
  }
  const people = Object.keys(map).map(k => map[k]).sort((a, b) => (!!b.self - !!a.self) || String(a.name).localeCompare(String(b.name), "zh"));
  return { count: people.length, people };
}
function muLiveOnlineHtml(){
  const c = muLiveOnlineCompute();
  muLiveOnline = c;
  const names = c.people.map(p => (p.name || "某成员") + (String(p.uid) === String(me && me.id) ? "（我）" : "")).join("、");
  return { n: c.count, names: names, people: c.people };
}
function muLiveRenderOnline(){
  if (!me) return;
  const on = muLiveOnlineHtml();
  document.querySelectorAll("[data-xz-online-n]").forEach(el => { el.textContent = String(on.n); });
  document.querySelectorAll("[data-xz-online-names]").forEach(el => { el.textContent = on.names || "只有你在线"; el.title = on.names || ""; });
  const strip = document.getElementById("muOnlineStrip");
  if (strip && !strip.querySelector("[data-xz-online-n]")){
    strip.innerHTML = `<i class="mu-on-dot"></i><b><span data-xz-online-n>${on.n}</span> 人在线</b><span data-xz-online-names>${esc(on.names || "只有你在线")}</span>`;
  }
  muLiveDockPaint();
}
function muLiveRefreshOnline(){
  if (!me) return;
  muLiveOnline = muLiveOnlineCompute();
  muLiveRenderOnline();
}
function muLiveDockEnsure(){
  let d = document.getElementById("muLiveDock");
  if (!d){
    d = document.createElement("div");
    d.id = "muLiveDock"; d.setAttribute("role", "region"); d.setAttribute("aria-label", "同步听歌房");
    document.body.appendChild(d);
  }
  return d;
}
function muLiveDockPaint(){
  const host = muLiveDockEnsure();
  if (!host) return;
  const live = (me && muLive && muLive.state !== "stop") ? muLive : null;
  // v48：音乐板块自带直播条/播放器，其它页面才显示同步浮条
  const show = !!(me && live && !onMusicTab());
  host.classList.toggle("on", show);
  // 内容未变时不重建 DOM，避免 Presence 心跳反复替换按钮导致点击抖动
  if (!show){ if (host.innerHTML){ host.innerHTML = ""; host._xzHtml = ""; } return; }
  const on = muLiveOnlineHtml();
  const by = live.by || userName(live.uid) || "有人";
  const t = (live.song && live.song.t) || "播放中";
  const mine = (muAudioRole === "lead" && live.sid === muLiveSid);
  const isBili = !!(live.song && live.song.kind === "bili");
  const status = !muLiveFollow ? "已退出跟随" : (muLivePlayBlocked ? "点任意处播放" : (live.state === "pause" ? "已暂停 · 点击进入" : (isBili ? (mine ? "你正在带大家一起看 B 站" : "正在同步看 B 站") : (mine ? "你正在带大家一起听" : "正在同步播放"))));
  const btnTx = (!muLiveFollow || muLivePlayBlocked) ? "🎧 重新一起听" : "进音乐厅";
  const html = `<div class="mu-dock-live">
      <span class="mu-dock-eq"><i></i><i></i><i></i></span>
      <div class="mu-dock-t"><b>🎧 ${esc(t)}</b><span>${esc(by)} 发起 · ${esc(status)}</span></div>
      <span class="mu-dock-online"><i></i><b>${on.n}</b> 人在线</span>
      <button type="button" class="mu-dock-go" id="muDockGo">${btnTx}</button>
    </div>`;
  if (host._xzHtml === html && host.firstChild) return;
  host._xzHtml = html;
  host.innerHTML = html;
  const go = document.getElementById("muDockGo");
  if (go) go.onclick = (e) => {
    e.stopPropagation();
    if (muLivePlayBlocked || !muLiveFollow){ muLiveJoin(); goTab("musicroom"); return; }
    goTab("musicroom");
  };
  host.onclick = (e) => {
    if (e.target && e.target.closest && e.target.closest("#muDockGo")) return;
    if (muLivePlayBlocked || !muLiveFollow){ muLiveJoin(); goTab("musicroom"); return; }
    goTab("musicroom");
  };
}
function muLiveTrack(force){
  if (!me) return;
  if (!force && Date.now() - (muLiveTrackLast || 0) < 900){ muLiveDockPaint(); return; }
  muLiveTrackLast = Date.now();
  const meta = muLivePresenceMeta();
  if (muLiveChannelReady && muLiveChannel && typeof muLiveChannel.track === "function"){
    try{ muLiveChannel.track(meta); }catch(e){}
  }
  muLiveDockPaint();
}
function muLiveBroadcast(st){
  if (!st) return;
  if (muLiveChannelReady && muLiveChannel && typeof muLiveChannel.send === "function"){
    try{ muLiveChannel.send({ type: "broadcast", event: "live", payload: st }); }catch(e){}
  }
}
function muLiveSendHello(){
  if (muLiveChannelReady && muLiveChannel && typeof muLiveChannel.send === "function"){
    try{ muLiveChannel.send({ type: "broadcast", event: "hello", payload: { uid: me && me.id } }); }catch(e){}
  }
}
function muLiveChannelStart(){
  if (!me || muLiveChannel || !muLiveChannelHasCh || typeof sb.channel !== "function") return;
  try{
    const ch = sb.channel(MU_LIVE_CHANNEL, { config: { presence: { key: String(me.id) } } });
    muLiveChannel = ch;
    if (ch.on){
      ch.on("broadcast", { event: "live" }, e => {
        muMarkActive();
        const p = e && (e.payload || e);
        if (p && p.sid && p.song) muLiveHandleIncoming(p, "rt");
      });
      ch.on("broadcast", { event: "vote" }, e => {
        muMarkActive();
        const p = e && (e.payload || e);
        if (p) muVoteAccept(p);
      });
      ch.on("broadcast", { event: "hello" }, e => {
        muMarkActive();
        const p = e && (e.payload || e);
        if (p && String(p.uid) === String(me.id)) return;
        if (muAudioRole === "lead" && muLive && muLive.state !== "stop") muLiveBroadcast(muLive);
        muLiveTrack(true);
      });
      const onPresence = () => { muMarkActive(); muLiveRefreshOnline(); };
      ch.on("presence", { event: "sync" }, onPresence);
      ch.on("presence", { event: "join" }, onPresence);
      ch.on("presence", { event: "leave" }, onPresence);
    }
    ch.subscribe(status => {
      if (muLiveChannel !== ch) return;
      muLiveChannelStatus = String(status || "");
      if (status === "SUBSCRIBED"){
        muLiveChannelReady = true;
        muLiveChannelRetryAt = 0;
        muLiveTrack(true);
        muLiveSendHello();
        muLivePresenceFetch();
        muLiveRefreshOnline();
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED"){
        muLiveChannelReady = false;
        muLiveRefreshOnline();
      }
    });
  }catch(e){ muLiveChannel = null; muLiveChannelReady = false; muLiveChannelStatus = "ERROR"; }
}
function muLiveChannelStop(){
  if (muLiveChannel){
    try{ if (typeof muLiveChannel.untrack === "function") muLiveChannel.untrack(); }catch(e){}
    try{
      if (sb && typeof sb.removeChannel === "function") sb.removeChannel(muLiveChannel);
      else if (typeof muLiveChannel.unsubscribe === "function") muLiveChannel.unsubscribe();
    }catch(e){}
  }
  muLiveChannel = null; muLiveChannelReady = false; muLiveChannelStatus = "";
}
function muLiveEnsureChannel(){
  // Realtime 频道偶发 CLOSED（休眠/切换网络/后台节流）时自动重建；失败期间有 1.5s 轮询与 DB 在线兜底
  if (!me || !muLiveChannelHasCh || muLiveChannelReady) return;
  const st = muLiveChannel && muLiveChannel.state;
  if (muLiveChannel && st && st !== "closed" && st !== "errored") return;
  if (Date.now() < (muLiveChannelRetryAt || 0)) return;
  muLiveChannelRetryAt = Date.now() + 6000;
  try{ muLiveChannelStop(); }catch(e){}
  try{ muLiveChannelStart(); }catch(e){}
}
function muLivePresenceBody(leave){
  const m = muLivePresenceMeta();
  m.seen = leave ? 0 : Date.now();
  return m;
}
async function muLivePresenceWrite(leave){
  if (!me) return;
  const body = JSON.stringify(muLivePresenceBody(leave));
  let rowId = muLivePresenceRowId;
  if (!rowId){
    const rr = await muTimeout(sb.from("requests").select("id").eq("kind", MU_PRESENCE_KIND).eq("user_id", me.id).order("created_at", { ascending: false }).limit(1), 8000);
    if (rr && rr.error) throw rr.error;
    rowId = (rr && rr.data && rr.data[0] && rr.data[0].id) || 0;
    muLivePresenceRowId = rowId || 0;
  }
  if (rowId){
    const ur = await muTimeout(sb.from("requests").update({ body }).eq("id", rowId), 8000);
    if (ur && ur.error) throw ur.error;
    return;
  }
  if (leave) return;
  const ir = await muTimeout(sb.from("requests").insert({ user_id: me.id, kind: MU_PRESENCE_KIND, body, status: "open" }).select("id"), 8000);
  if (ir && ir.error) throw ir.error;
  if (ir && ir.data && ir.data[0]) muLivePresenceRowId = ir.data[0].id;
}
async function muLivePresenceFlush(leave){
  if (!me || muLivePresenceBusy) return;
  muLivePresenceBusy = true;
  muLivePresenceLast = Date.now();
  try{ await muLivePresenceWrite(leave); }
  catch(e){ muLivePresenceRowId = 0; }
  finally{ muLivePresenceBusy = false; }
}
async function muLivePresenceFetch(){
  if (!me || muLivePresenceFetchBusy) return;
  muLivePresenceFetchBusy = true;
  let tm = null;
  try{
    const r = await Promise.race([
      sb.from("requests").select("id,user_id,body").eq("kind", MU_PRESENCE_KIND).order("created_at", { ascending: false }).limit(200).then(x => x, e => ({ error: true })),
      new Promise(res => { tm = setTimeout(() => res({ timeout: true }), 5000); })
    ]);
    if (tm){ clearTimeout(tm); tm = null; }
    if (r && !r.error && !r.timeout && r.data){
      const now = Date.now(), rows = [];
      r.data.forEach(row => {
        let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
        if (!o || !o.uid) return;
        const seen = Number(o.seen) || 0;
        if (!seen || now - seen > 30000 || seen > now + 60000) return;
        rows.push({ uid: String(o.uid), name: o.name || "", dev: o.dev || "", listening: !!o.listening, song: o.song || "", ts: seen });
      });
      muLivePresenceRows = rows;
    }
  }catch(e){}
  finally{
    if (tm) clearTimeout(tm);
    muLivePresenceFetchBusy = false;
    muLiveRefreshOnline();
  }
}
function muLiveHookUnlock(){
  if (muLiveUnlockHooked) return;
  muLiveUnlockHooked = true;
  const retry = () => {
    if (!me || !muLivePlayBlocked || !muLive || muLive.state === "stop") return;
    muLivePlayBlocked = false;
    muLiveApply(muLive, true);
    muLiveTrack(true);
  };
  ["pointerdown", "keydown", "touchstart"].forEach(ev => {
    try{ document.addEventListener(ev, retry, ev === "touchstart" ? { capture: true, passive: true } : true); }catch(e){}
  });
}
function muLiveNewSession(it){
  muAudioRole = "lead";
  muLiveSid = String(me ? me.id : "u") + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
  muLiveSong = muSongNorm(it);
  muLiveAppliedSid = "";
  muLiveAppliedKey = "";
  muLivePlayBlocked = false;
}
function muLiveMakeItem(s){
  const n = muSongNorm(s);
  if (!n || !n.t) return null;
  if (n.kind === "bili"){
    if (!n.bv) return null;
    return { kind:"bili", bv:n.bv, page:n.page || 1, t:n.t, a:n.a || "哔哩哔哩", art:n.art || "", url:"" };
  }
  if (n.kind === "nc"){
    if (!n.id) return null;
    return { kind:"nc", id:n.id, pi:0, t:n.t, a:n.a || "网易云", art:n.art || "", url:ncUrl(n.id, 0) };
  }
  if (!n.url) return null;
  return n;
}
function muLiveTargetPos(st){
  if (!st) return 0;
  const base = Math.max(0, Number(st.pos) || 0);
  if (st.state === "pause") return base;
  if (muLiveAnchor && muLiveAnchor.sid === st.sid && Number(muLiveAnchor.rev) === Number(st.rev)){
    return Math.max(0, muLiveAnchor.pos + (Date.now() - muLiveAnchor.t) / 1000);
  }
  return Math.max(0, base + (Date.now() - (Number(st.at) || Date.now())) / 1000);
}
function muSyncQFromLive(st){
  if (!st || !Array.isArray(st.qids)) return;
  const set = new Set(st.qids.map(String));
  const keep = [];
  let removed = false;
  (muQ || []).forEach(x => {
    const id = String(x._reqId || "");
    // v43 fix：接手的会话可能来自本地队列尚未加载的成员，qids 只是提示；只做本地视图裁剪，绝不据此把歌永久标记为 done
    if (id && !set.has(id)) removed = true;
    else keep.push(x);
  });
  if (!removed) return;
  muQ = keep;
  if (muCurReqId && !set.has(String(muCurReqId))) muCurReqId = 0;
  if (muI >= muQ.length) muI = -1;
  muQueuePaint();
}
function muLiveSubText(st){
  if (!st || !st.song) return "";
  const a = st.song.a ? st.song.a + " · " : "";
  if (st.state === "pause") return a + "一起听 · 已暂停";
  return a + "一起听 · " + (st.by || "有人") + " 发起";
}
function muLiveWrite(st){
  const body = JSON.stringify(st);
  return (async () => {
    if (!me) return;
    if (muLiveRowId){
      const r = await sb.from("requests").update({ body }).eq("id", muLiveRowId);
      if (r && r.error) throw r.error;
      return;
    }
    const rr = await sb.from("requests").select("id").eq("kind", MU_LIVE_KIND).order("created_at", { ascending:false }).limit(1);
    if (rr && rr.error) throw rr.error;
    if (rr && rr.data && rr.data[0]) muLiveRowId = rr.data[0].id;
    if (muLiveRowId){
      const ur = await sb.from("requests").update({ body }).eq("id", muLiveRowId);
      if (ur && ur.error) throw ur.error;
    } else {
      const ir = await sb.from("requests").insert({ user_id:me.id, kind:MU_LIVE_KIND, body, status:"open" }).select("id");
      if (ir && ir.error) throw ir.error;
      if (ir && ir.data && ir.data[0]) muLiveRowId = ir.data[0].id;
    }
  })();
}
function muLiveEndLocal(pos, extra){
  if (muLiveSid) muLiveClosedSid = muLiveSid;
  try{ muLivePublish("stop", pos || 0, extra || null); }catch(e){}
  muAudioRole = "idle"; muLiveAppliedSid = ""; muLiveAppliedKey = "";
  muLive = null;
  try{ muLiveRenderBanner(); }catch(e){}
  try{ muLiveDockPaint(); }catch(e){}
  try{ muLiveTrack(true); }catch(e){}
  try{ muLiveRefreshOnline(); }catch(e){}
}
function muLivePublish(state, pos, extra){
  if (!me || !muLiveSid || !muLiveSong) return null;
  muMarkActive();
  muLiveRev = Math.max(Date.now(), muLiveRev + 1, ((muLive && Number(muLive.rev)) || 0) + 1);
  const qids = (muQ || []).map(x => String(x._reqId || "")).filter(Boolean);
  const st = Object.assign({ sid:muLiveSid, rev:muLiveRev, state, song:muLiveSong, pos:Math.max(0, Number(pos) || 0), at:Date.now(), by:me.username, uid:me.id, reqId: muCurReqId || 0, qids }, extra || {});
  muLive = st;
  muLiveLastBody = st.sid + "|" + st.rev;
  muLiveRenderBanner();
  muLiveBroadcast(st);
  muLiveTrack(true);
  muLiveDockPaint();
  muLiveRefreshOnline();
  muLivePubChain = muLivePubChain.then(async () => {
    if (!me) return;
    try{
      await muTimeout(muLiveWrite(st), 9000);
    }catch(e){
      muLiveRowId = 0;
      if (muLive && muLive.sid === st.sid && muLive.rev === st.rev){
        try{
          await new Promise(res => setTimeout(res, 600));
          if (me && muLive && muLive.sid === st.sid && muLive.rev === st.rev) await muTimeout(muLiveWrite(st), 9000);
        }catch(e2){ muLiveRowId = 0; }
      }
    }
  }).catch(() => { muLiveRowId = 0; });
  return st;
}
function muLiveBlocked(st){
  muLivePlayBlocked = true;
  const sid = (st && st.sid) || "";
  if (sid && muLiveBlockedNotified !== sid){
    muLiveBlockedNotified = sid;
    const who = (st && st.by) || "有人";
    const t = (st && st.song && st.song.t) || "新歌";
    toast("🔇 " + who + " 点了《" + t + "》，点任意处立即一起听");
  }
  muLiveRenderBanner();
  muLiveDockPaint();
}
function muLivePauseControl(){
  const live = muLive;
  if (!me || !live || live.state === "stop") return;
  if (live.song && live.song.kind === "bili"){
    const pos = muBiliStageActive() ? muBiliApproxPos() : muLiveTargetPos(live);
    muLiveNewSession(live.song);
    muLiveAnchor = { sid:muLiveSid, rev:muLiveRev, pos:pos, t:Date.now() };
    muBiliSetPaused(true, pos);
    muLivePublish("pause", pos);
    muLiveRenderBanner(); muLiveDockPaint();
    toast("⏸ 已暂停，全场同步");
    return;
  }
  const pos = muLiveTargetPos(live);
  muLiveNewSession(live.song);
  muLiveAnchor = { sid:muLiveSid, rev:muLiveRev, pos:pos, t:Date.now() };
  if (muAudio){ try{ muAudio.pause(); muAudio.currentTime = pos; }catch(e){} }
  const tg = document.getElementById("muTog"); if (tg) tg.textContent = "▶";
  muLivePublish("pause", pos);
  muLiveRenderBanner(); muLiveDockPaint();
  toast("⏸ 已暂停，全场同步");
}
function muLiveSeekControl(pos){
  const live = muLive;
  if (!me || !live || live.state === "stop") return;
  if (!muLiveFollow && muAudioRole !== "lead") return toast("你已退出跟随，点「一起听」重新加入");
  pos = Math.max(0, Number(pos) || 0);
  if (live.song && live.song.kind === "bili") return toast("B 站音源暂不支持精确拖动进度");
  muLiveNewSession(live.song);
  muLiveAnchor = { sid:muLiveSid, rev:muLiveRev, pos:pos, t:Date.now() };
  if (muAudio){
    try{ muAudio.currentTime = pos; }catch(e){}
    if (live.state !== "pause" && muAudio.paused){ const p = muAudio.play(); if (p && p.catch) p.catch(() => {}); }
  }
  if (muLiveFollow || muAudioRole === "lead") muAudioRole = "lead";
  muLivePublish(live.state === "pause" ? "pause" : "play", pos, { seek:true, forceSync:true });
  if (muAudio){ try{ muAudio.currentTime = pos; }catch(e){} }
  muLiveRenderBanner(); muLiveDockPaint();
  toast("已跳转到 " + fmtT(pos) + "，全场同步");
}
function muLiveResumeControl(){
  const live = muLive;
  if (!me || !live || live.state === "stop") return;
  const pos = live.state === "pause" ? Math.max(0, Number(live.pos) || 0) : muLiveTargetPos(live);
  if (live.song && live.song.kind === "bili"){
    muLivePlayBlocked = false;
    muLiveNewSession(live.song);
    muLiveAnchor = { sid:muLiveSid, rev:muLiveRev, pos:pos, t:Date.now() };
    if (muBiliStageActive() && muBiliState){
      muBiliSetPaused(false, pos);
    } else {
      const it = muLiveMakeItem(muLiveSong);
      if (it) muOpenBiliStage(it, Object.assign({}, live, { state:"play", pos:pos }));
    }
    muLivePublish("play", pos, { syncSeq:Date.now() });
    muLiveRenderBanner(); muLiveDockPaint();
    toast("▶ 已继续播放，全场同步");
    return;
  }
  muLivePlayBlocked = false;
  muLiveNewSession(live.song);
  muLiveAnchor = { sid:muLiveSid, rev:muLiveRev, pos:pos, t:Date.now() };
  if (muAudio){
    try{ muAudio.currentTime = pos; }catch(e){}
    if (muBgOff && muAudioRole === "follow" && !onMusicTab()){
      try{ muAudio.pause(); }catch(e){}
      muBgPausedByLeave = true;
    } else {
      const p = muAudio.play();
      if (p && p.catch) p.catch(() => { muLivePlayBlocked = true; muLiveBlocked(live); });
    }
  } else if (muLiveSong && muLiveSong.kind === "bili"){
    const it = muLiveMakeItem(muLiveSong);
    if (it) muOpenBiliStage(it, live);
  }
  const tg = document.getElementById("muTog"); if (tg) tg.textContent = "⏸";
  muLivePublish("play", pos, { syncSeq:Date.now() });
  muLiveRenderBanner(); muLiveDockPaint();
  toast("▶ 已继续播放，全场同步");
}
function muLiveSetBar(playing, st){
  const tg = document.getElementById("muTog"); if (tg) tg.textContent = playing ? "⏸" : "▶";
  const sub = document.getElementById("muSub2"); if (sub && st) sub.textContent = muLiveSubText(st);
}
function muLiveApply(st, userGesture){
  if (!st || !st.song || !me) return;
  if (!userGesture && !muLiveFollow) return;
  if (!userGesture && st.state !== "stop" && typeof ciLiveOf === "function" && ciLiveOf()) return;
  if (st.state === "stop"){
    if (st.sid) muLiveClosedSid = st.sid;
    if (muAudioRole === "follow" && muAudio){ try{ muAudio.pause(); }catch(e){} hideAudioBar(); }
    if (muAudioRole === "follow" && typeof muBiliStageActive === "function" && muBiliStageActive()) muCloseStage();
    muAudioRole = "idle"; muLiveAppliedSid = ""; muLiveAppliedKey = "";
    muLiveRenderBanner();
    muLiveDockPaint();
    muLiveTrack(true);
    return;
  }
  if (muAudioRole === "lead" && st.sid === muLiveSid && String(st.uid) === String(me.id)) return;
  const song = muSongNorm(st.song);
  const item = muLiveMakeItem(song);
  if (!song || !item) return;
  const key = muSongKey(song);
  if (userGesture) muLivePlayBlocked = false;
  if (item.kind === "bili"){
    muAudioRole = "follow";
    muLiveAppliedSid = st.sid; muLiveAppliedKey = key; muLiveSong = st.song;
    const h = document.getElementById("muStage");
    const same = !!(h && h.classList.contains("on") && h.dataset.kind === "bili" && h.dataset.sid === st.sid && h.dataset.bv === item.bv);
    if (!same){
      muStopAllMusicAudios(null); muAudio = null; hideAudioBar(); muCloseStage();
      muOpenBiliStage(item, st);
    } else if (muBiliState){
      const wantPause = st.state === "pause";
      if (!!muBiliState.paused !== wantPause){
        const spos = wantPause ? muBiliApproxPos() : muLiveTargetPos(st);
        muBiliSetPaused(wantPause, spos);
      }
    }
    muLiveRenderBanner(); muLiveDockPaint(); muLiveTrack();
    return;
  }
  if (muAudio && muAudioRole === "follow" && muLiveAppliedSid === st.sid && muLiveAppliedKey === key){
    if (muLivePlayBlocked && !userGesture){ muLiveRenderBanner(); return; }
    const pos = muLiveTargetPos(st);
    const dur = (isFinite(muAudio.duration) && muAudio.duration > 0) ? muAudio.duration : 0;
    const atEnd = !!(muAudio.ended || (dur && (muAudio.currentTime || 0) >= dur - 0.12));
    // 主持人侧播完末曲但停止状态尚未写入（或已离线）时，旧状态里的 pos 会继续增长。
    // 此时不能 seek 回结尾再 play，否则浏览器会从头放约一秒又结束，形成“卡在末尾”的一秒循环。
    if (st.state === "play" && atEnd && !(dur && pos < dur - 2)){
      if (!muAudio.paused){ try{ muAudio.pause(); }catch(e){} }
      muLiveSetBar(false, st);
      const subEl = document.getElementById("muSub2");
      if (subEl) subEl.textContent = (song.a ? song.a + " · " : "") + "一起听 · 等待下一首…";
      muLiveRenderBanner();
      return;
    }
    try{
      if (st.state === "pause"){
        if (!muAudio.paused) muAudio.pause();
        if (Math.abs((muAudio.currentTime || 0) - pos) > 1.2 || userGesture){ try{ muAudio.currentTime = pos; }catch(e){} }
        muLiveSetBar(false, st);
      } else {
        if (Math.abs((muAudio.currentTime || 0) - pos) > 1.8 || userGesture){ try{ muAudio.currentTime = pos; }catch(e){} }
        if (muAudio.paused){
          if (muBgOff && muAudioRole === "follow" && !onMusicTab()){
            muBgPausedByLeave = true;
          } else {
            const p = muAudio.play();
            if (p && p.catch) p.catch(() => muLiveBlocked(st));
          }
        }
        muLiveSetBar(true, st);
      }
    }catch(e){}
    muLiveRenderBanner();
    muLiveDockPaint();
    return;
  }
  muAudioRole = "follow";
  muLiveAppliedSid = st.sid;
  muLiveAppliedKey = key;
  muLiveSong = st.song;
  try{
    muAudioPlay(item, { follow:true, pos: muLiveTargetPos(st), paused: st.state === "pause", state: st });
  }catch(e){}
  muLiveRenderBanner();
  muLiveDockPaint();
  muLiveTrack();
}
function muLiveMaybeRefresh(){
  if (!onMusicTab()) return;
  if (muView === "radio" && document.getElementById("muQ2")){
    if (Date.now() - (muLiveLastRefresh || 0) < 6000) return;
    muLiveLastRefresh = Date.now();
    muQueue();
    muStatFetch(true);
  } else if (muView === "rank" && document.getElementById("muRankBox")){
    if (Date.now() - (muLiveLastRefresh || 0) < 6000) return;
    muLiveLastRefresh = Date.now();
    muRankFetch(false);
  }
}
function muLiveHandleIncoming(best, source){
  if (!me || !best || !best.sid || !best.song) return false;
  muMarkActive();
  if (String(best.uid) === String(me.id)) return false;
  if (best.sid === muLiveClosedSid && best.state !== "stop") return false;
  // v43 fix：任何来源的旧状态（不同 sid 或同 sid）只要 rev 更小都不能覆盖当前会话，避免快速轮换点歌时被旧广播拉回上一首
  if (muLive && (Number(best.rev) || 0) < (Number(muLive.rev) || 0)) return false;
  const bodyKey = best.sid + "|" + (best.rev || 0);
  if (bodyKey === muLiveLastBody){
    muLive = best;
    // v43 fix：同一 rev 的重复轮询不再按主持人本地的 qids 裁剪队列，避免把尚未加载该成员本地队列时的歌反复裁掉；队列以服务端 muQueue 为准
    if (best.state !== "stop" && muLiveFollow && muAudioRole === "follow" && muLiveAppliedSid === best.sid) muLiveApply(best, false);
    muLiveDockPaint();
    return false;
  }
  muLiveLastBody = bodyKey;
  muLive = best;
  // v43 fix：同步收到的 rev 水位，跨设备时钟有偏差时本地再点歌仍能拿到更大的 rev
  muLiveRev = Math.max(muLiveRev, Number(best.rev) || 0);
  muSyncQFromLive(best);
  if (best.state === "stop"){
    muLiveAnchor = { sid:"", rev:0, pos:0, t:0 };
  } else {
    muLiveAnchor = { sid:best.sid, rev:Number(best.rev) || 0, pos:Math.max(0, Number(best.pos) || 0), t:Date.now() };
  }
  muLiveRenderBanner();
  muRefreshRadioSoon();
  // v43 fix：新会话可能来自尚未拉过队列的成员（例如在别的页直接点歌），这里在音乐页立即按服务端队列校正一次
  if (onMusicTab() && document.getElementById("muQ2")) muQueue();
  setTimeout(() => {
    if (onMusicTab() && document.getElementById("muQ2")) muQueue();
    if (onMusicTab() && (muView === "radio" || muView === "rank")) muRefreshRadioSoon();
  }, 1500);
  if (best.state === "stop"){
    muLiveApply(best, false);
  // v43 fix：上一任主持人收到另一位成员的新会话时，也必须让出 lead 自动转为跟随
  } else if (muLiveFollow){
    if (muLiveAutoNotifiedSid !== best.sid){
      muLiveAutoNotifiedSid = best.sid;
      try{ toast("🎧 " + (best.by || userName(best.uid) || "有人") + " 点了《" + ((best.song && best.song.t) || "新歌") + "》，已自动进入一起听"); }catch(e){}
    }
    muLiveApply(best, false);
  }
  muLiveTrack(true);
  muLiveDockPaint();
  muLiveRefreshOnline();
  return true;
}
function muMarkActive(){ muActiveAt = Date.now(); }
function muIdleNow(){ return !(muLive && muLive.state !== "stop") && Date.now() - (muActiveAt || 0) > 30000; }
async function muLivePoll(){
  if (!me || muLivePollBusy) return;
  if (document.hidden) return;
  muLiveEnsureChannel();
  // v43：一次 5s 超时后短暂冷却，避免下一拍定时轮询立刻再次打满挂起请求
  if (Date.now() < (muLivePollCoolUntil || 0)) return;
  // v70.8：空闲（≥30s 无播放、无广播、无操作）时轮询降到 3s 一次，有歌在放或刚有动静仍 1.5s
  if (muIdleNow() && Date.now() - muPollAt < 2800) return;
  muPollAt = Date.now();
  muLivePollBusy = true;
  let tm = null;
  try{
    const r = await Promise.race([
      sb.from("requests").select("id,body").eq("kind", MU_LIVE_KIND).order("created_at", { ascending:false }).limit(5).then(x => x, e => ({ error:true, message:(e && e.message) || "网络错误" })),
      new Promise(res => { tm = setTimeout(() => res({ error:true, timeout:true }), 5000); })
    ]);
    if (tm){ clearTimeout(tm); tm = null; }
    if (!r || r.error || !r.data || !r.data.length){
      if (r && r.timeout) muLivePollCoolUntil = Date.now() + 900;
      muLiveMaybeRefresh(); return;
    }
    let best = null, bestRowId = 0;
    r.data.forEach(row => {
      let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
      if (!o || !o.sid || !o.song) return;
      if (!best || (Number(o.rev) || 0) > (Number(best.rev) || 0)){ best = o; bestRowId = row.id; }
    });
    if (!best){ muLiveMaybeRefresh(); return; }
    if (muAudioRole === "lead" && best.sid === muLiveSid && String(best.uid) === String(me.id)){
      muLiveRowId = bestRowId;
      muLiveMaybeRefresh();
      return;
    }
    if (String(best.uid) === String(me.id)){ muLiveMaybeRefresh(); return; }
    muLiveHandleIncoming(best, "poll");
    muLiveMaybeRefresh();
  }catch(e){}
  finally{
    if (tm) clearTimeout(tm);
    muLivePollBusy = false;
  }
}
function muLiveStart(){
  if (!me) return;
  muMarkActive();
  try{ muListenInit(); }catch(e){}
  muLiveEnsureDev();
  muLiveHookUnlock();
  muLiveChannelHasCh = !!(sb && typeof sb.channel === "function");
  muLiveChannelStart();
  muLiveEnsureChannel();
  muLiveRefreshOnline();
  muLiveTrack(true);
  muLivePresenceFlush();
  muLivePresenceFetch();
  setTimeout(() => { if (me) muLivePresenceFetch(); }, 700);
  if (!muLivePollT){
    muLivePoll();
    muLivePollT = setInterval(muLivePoll, 1500);
  }
  if (!muLivePresenceT){
    muLivePresenceT = setInterval(() => {
      if (!me) return;
      muLiveEnsureChannel();
      if (!document.hidden) muLivePresenceFetch();
      const now = Date.now();
      if (now - (muLivePresenceLast || 0) >= 12000){ muLivePresenceLast = now; muLivePresenceFlush(); }
    }, 5000);
  }
  if (!muLiveVisHooked){
    muLiveVisHooked = true;
    document.addEventListener("visibilitychange", function(){
      if (!me) return;
      if (!document.hidden){
        muMarkActive();
        muLiveEnsureChannel();
        muLivePoll(); muLivePresenceFetch(); muLivePresenceFlush(); muLiveTrack(true); muLiveDockPaint();
      } else {
        muLivePresenceFlush();
      }
    });
    window.addEventListener("pageshow", function(){ if (me) muLiveStart(); });
    window.addEventListener("pagehide", function(){
      if (!me) return;
      try{ muLivePresenceFlush(true); }catch(e){}
      try{ if (muLiveChannel && typeof muLiveChannel.untrack === "function") muLiveChannel.untrack(); }catch(e){}
    });
  }
  muLiveTrack();
  muLiveDockPaint();
  muLiveRenderOnline();
}
function muLiveStop(){
  try{ if (me) muLivePresenceFlush(true); }catch(e){}
  if (muLivePollT){ clearInterval(muLivePollT); muLivePollT = null; }
  if (muRankT){ clearInterval(muRankT); muRankT = null; }
  if (muLivePresenceT){ clearInterval(muLivePresenceT); muLivePresenceT = null; }
  try{ muLiveChannelStop(); }catch(e){}
  try{ muListenStop(); }catch(e){}
  muLive = null; muLiveRowId = 0; muLivePollCoolUntil = 0; muPollAt = 0; muActiveAt = 0; muAudioRole = "idle"; muLiveSid = ""; muLiveSong = null;
  muLiveAppliedSid = ""; muLiveAppliedKey = ""; muLiveLastBody = ""; muLiveClosedSid = ""; muLivePlayBlocked = false; muLiveBlockedNotified = "";
  muLiveRev = 0; muLiveAnchor = { sid:"", rev:0, pos:0, t:0 }; muLiveLastRefresh = 0;
  muLiveChannelReady = false; muLiveChannelStatus = ""; muLiveChannelRetryAt = 0; muLivePresenceRows = []; muLiveOnline = { count: me ? 1 : 0, people: [] };
  muLivePresenceRowId = 0; muLivePresenceBusy = false; muLivePresenceFetchBusy = false; muLivePresenceLast = 0;
  muLiveAutoNotifiedSid = ""; muLiveTrackLast = 0;
  try{ if (muAudio) muAudio.pause(); }catch(e){}
  hideAudioBar();
  muLiveRenderBanner();
  muLiveRenderOnline();
  muLiveDockPaint();
}
function muLiveJoin(){
  muLiveFollow = true;
  try{ localStorage.setItem("muLiveFollow", "1"); }catch(e){}
  muLivePlayBlocked = false;
  if (muLive && muLive.state !== "stop") muLiveApply(muLive, true);
  else muLivePoll();
  muLiveRenderBanner();
  muLiveDockPaint();
  muLiveTrack(true);
  muLiveRefreshOnline();
}
function muLiveStopSession(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  if (!me || !live) return;
  if (muAudioRole !== "lead" && String(live.uid) !== String(me.id)) return toast("只有发起人可以停止本次一起听");
  let endPos = 0;
  try{ endPos = (typeof muBiliApproxPos === "function" && typeof muBiliStageActive === "function" && muBiliStageActive()) ? muBiliApproxPos() : ((muAudio && muAudio.currentTime) || 0); }catch(e){}
  try{ if (muAudio) muAudio.pause(); }catch(e){}
  hideAudioBar();
  try{ if (typeof muBiliStageActive === "function" && muBiliStageActive()) muCloseStage(); }catch(e){}
  muStopAllMusicAudios(null); muAudio = null;
  muLiveEndLocal(endPos);
  muLive = null;
  muLiveRenderBanner(); muLiveDockPaint(); muLiveRefreshOnline();
  toast("⏹ 已结束本次一起听，大家转为自由听歌");
}
function muLiveLeave(){
  if (!muLiveFollow) return muLiveJoin();
  muLiveFollow = false;
  try{ localStorage.setItem("muLiveFollow", "0"); }catch(e){}
  if (muAudioRole === "lead"){
    muLiveFollow = true; try{ localStorage.setItem("muLiveFollow", "1"); }catch(e){}
    return toast("你是当前发起人，正在带大家一起听；可点「停止」结束本次一起听");
  }
  if (muAudioRole === "follow"){
    try{ if (muAudio) muAudio.pause(); }catch(e){}
    try{ if (typeof muBiliStageActive === "function" && muBiliStageActive()) muCloseStage(); }catch(e){}
    hideAudioBar();
    muAudioRole = "idle"; muLiveAppliedSid = ""; muLiveAppliedKey = "";
  }
  muLiveRenderBanner(); muLiveDockPaint(); muLiveTrack(true); muLiveRefreshOnline();
  toast("🎧 已退出跟随，可随时点「重新一起听」；其他人不受影响");
}
function muLiveToggleFollow(){
  if (muLiveFollow) muLiveLeave(); else muLiveJoin();
}
function muLiveRenderBanner(){
  const host = document.getElementById("muLiveBanner");
  if (!host) return;
  if (typeof ciLiveOf === "function" && ciLiveOf()){ host.innerHTML = ""; return; }
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  const on = muLiveOnlineHtml();
  const strip = `<div class="mu-online-strip" id="muOnlineStrip"><i class="mu-on-dot"></i><b><span data-xz-online-n>${on.n}</span> 人在线</b><span data-xz-online-names>${esc(on.names || "只有你在线")}</span></div>`;
  let html = "";
  if (!live){
    html = `<div class="mu-live on">
      <span class="mu-live-ic">🎧</span>
      <div class="mu-live-t"><b>一起听 · 自由开合</b><span>有人点歌自动同步全场；想自己安静听也可以随时退出跟随，随时重新加入</span></div>
      <button class="mu-live-btn" id="muLiveToggle" type="button">${muLiveFollow ? "跟随中 ✓" : "已退出 · 重新跟随"}</button>
    </div>`;
  } else {
    const mineLead = (muAudioRole === "lead" && live.sid === muLiveSid);
    const byHtml = esc(live.by || userName(live.uid) || "有人");
    const songHtml = esc((live.song && live.song.t) || "");
    const isFollow = (muLiveFollow && muAudioRole === "follow");
    const isBili = !!(live.song && live.song.kind === "bili");
    let cls = "mu-live", ic = "🔴", title = "", sub = "", btns = "";
    if (mineLead){
      cls += " on"; title = isBili ? "你正在带大家一起看 B 站" : "你正在带大家一起听"; sub = "《" + songHtml + "》 · " + (isBili ? "其他人会自动同步打开播放" : "其他人会自动同步") + " · 可本地静音调音量";
      btns = `<button class="mu-live-btn danger" id="muLiveStop" type="button">⏹ 停止</button>`;
    } else if (!muLiveFollow){
      cls += " off"; ic = "🎧";
      title = byHtml + " 正在一起听";
      sub = "《" + songHtml + "》" + (live.state === "pause" ? " · 已暂停" : " · 正在播放") + " · 你已退出跟随";
      btns = `<button class="mu-live-btn go" id="muLiveJoin" type="button">▶ 重新一起听</button>`;
    } else if (isFollow && !muLivePlayBlocked){
      cls += " on"; ic = live.state === "pause" ? "⏸" : "👥";
      title = "和 " + byHtml + " 一起听";
      sub = "《" + songHtml + "》" + (live.state === "pause" ? " · 已暂停" : (isBili ? " · 同步看 B 站" : " · 同步播放中"));
      btns = `<button class="mu-live-btn" id="muLiveLeave" type="button">退出跟随</button>`;
    } else if (muLiveFollow && (isFollow || muAudioRole === "follow")){
      cls += " on"; ic = "🔇";
      title = byHtml + " 正在一起听";
      sub = "《" + songHtml + "》 · 浏览器拦了自动播放，点任意处继续";
      btns = `<button class="mu-live-btn go" id="muLiveJoin" type="button">▶ 一起听</button><button class="mu-live-btn" id="muLiveLeave" type="button">退出跟随</button>`;
    } else {
      cls += " off";
      title = byHtml + " 正在一起听";
      sub = "《" + songHtml + "》" + (live.state === "pause" ? " · 已暂停" : " · 正在同步等待播放");
      btns = `<button class="mu-live-btn go" id="muLiveJoin" type="button">▶ 一起听</button>`;
    }
    html = `<div class="${cls}">
      <span class="mu-live-ic">${ic}</span>
      <div class="mu-live-t"><b>${title}</b><span>${sub}</span></div>
      ${btns}
    </div>`;
  }
  host.innerHTML = html + strip;
  const tg = document.getElementById("muLiveToggle"); if (tg) tg.onclick = () => muLiveToggleFollow();
  const jn = document.getElementById("muLiveJoin"); if (jn) jn.onclick = () => muLiveJoin();
  const lv = document.getElementById("muLiveLeave"); if (lv) lv.onclick = () => muLiveLeave();
  const stp = document.getElementById("muLiveStop"); if (stp) stp.onclick = () => muLiveStopSession();
  muLiveDockPaint();
  if (typeof muRoomRefresh === "function") muRoomRefresh();
}

function muDetailHtml(pl){
  const owner = muIsMe(pl.uid) ? me.username : (pl.uid && muLib.some(x => String(x.uid) === String(pl.uid)) ? userName(pl.uid) : userName(pl.uid));
  const isFav = pl.pid === "fav", own = muIsMe(pl.uid);
  return `<div class="mu-lib">
    <div class="mu-detail-top">
      <button class="mu-back" id="muBack">← 返回收藏</button>
      <div class="mu-detail-acts">
        ${(!isFav && own) ? `<button class="mu-btn-link" id="muRename">改名</button><button class="mu-btn-link danger" id="muDel">删除</button>` : ""}
      </div>
    </div>
    <div class="mu-box mu-detail-hd">
      <div class="mu-detail-ic">${isFav ? "❤" : "♪"}</div>
      <div class="mu-detail-t"><h3>${esc(pl.name)}${isFav ? "" : " " + muSourceTag(pl.source)}</h3>
        <p>${esc(owner)}${isFav ? " 的喜欢" : " 的歌单"} · ${pl.songs.length} 首${pl.updated ? " · 更新于 " + esc(String(pl.updated).slice(0, 10)) : ""}</p></div>
      <button class="mu-playall" id="muPlPlayAll" ${pl.songs.length ? "" : "disabled"}>▶ 播放全部</button>
    </div>
    <div class="mu-pl-songs" id="muPlSongs">
      ${pl.songs.length ? pl.songs.map((song, i) => `<div class="mu-q mu-plsong">
        <span class="mu-no">${i + 1}</span>
        <div class="mu-art">${song.art ? `<img src="${esc(song.art)}" width="40" height="40" alt="" loading="lazy">` : "♪"}</div>
        <div class="mu-t"><b>${esc(song.t)}</b><span>${esc(song.a || "")}</span></div>
        ${muLikeBtn(song)}
        <button class="mu-qp" data-plsong="${i}" title="播放">▶</button>
        <button class="mu-pladd" data-pladd="${i}" title="加入点歌台并播放">＋点歌</button>
      </div>`).join("") : `<div class="hint">这里还没有歌曲。</div>`}
    </div>
    ${(!isFav && own) ? `<div class="mu-imp-st">重新导入同一个链接会更新这个歌单的歌曲；也可以在上面改名或删除。</div>` : ""}
  </div>`;
}
function bindMuDetail(m, pl){
  const back = m.querySelector("#muBack"); if (back) back.onclick = () => { muOpen = null; renderMusic(); };
  const playAll = m.querySelector("#muPlPlayAll"); if (playAll) playAll.onclick = () => muPlayList(pl, 0);
  m.querySelectorAll("[data-plsong]").forEach(b => b.onclick = () => muPlayList(pl, +b.dataset.plsong));
  m.querySelectorAll("[data-pladd]").forEach(b => b.onclick = async () => {
    if (b.disabled) return;
    const song = pl.songs[+b.dataset.pladd];
    if (!song) return;
    await muAdd(song, b);
    setTimeout(() => { if (b.isConnected){ b.disabled = false; b.textContent = "＋点歌"; } }, 1500);
  });
  const ren = m.querySelector("#muRename"); if (ren) ren.onclick = () => muRenameOpenPl();
  const del = m.querySelector("#muDel"); if (del) del.onclick = () => muDeleteOpenPl();
  muBindLikes(m);
}
function muPlCardHtml(pl, showOwner){
  const owner = muIsMe(pl.uid) ? me.username : userName(pl.uid);
  return `<div class="mu-plc" data-plcard="1" data-uid="${esc(String(pl.uid))}" data-pid="${esc(pl.pid)}">
    <div class="mu-plc-ic">${pl.pid === "fav" ? "❤" : "♪"}</div>
    <div class="mu-plc-t"><b>${esc(pl.name)}</b><span>${showOwner ? esc(owner) + " · " : ""}${pl.songs.length} 首</span></div>
    ${muSourceTag(pl.source)}
    <button class="mu-plc-play" data-plplay="1" data-uid="${esc(String(pl.uid))}" data-pid="${esc(pl.pid)}" title="播放">▶</button>
  </div>`;
}
function muLibMainHtml(){
  const map = new Map();
  const getU = (uid, name) => {
    const k = String(uid);
    if (!map.has(k)) map.set(k, { uid:k, name:name || userName(uid), favs:[], pls:[] });
    return map.get(k);
  };
  const myU = getU(me.id, me.username);
  myU.favs = muLiked.slice();
  muLib.forEach(r => {
    const u = getU(r.uid, muIsMe(r.uid) ? me.username : userName(r.uid));
    if (r.pid === "fav"){ if (!muIsMe(r.uid)) u.favs = r.songs.slice(); }
    else u.pls.push(r);
  });
  const users = Array.from(map.values());
  const myPls = muLib.filter(r => muIsMe(r.uid) && r.pid !== "fav");
  const otherPls = muLib.filter(r => !muIsMe(r.uid) && r.pid !== "fav");
  const myFavCount = muLiked.length;
  return `<div class="mu-lib">
    <div class="mu-box">
      <div class="mu-lib-hd"><b>导入音乐平台歌单</b><span>QQ音乐 / 网易云 / 酷狗</span></div>
      <div class="mu-src-chips" id="muSrcChips">
        ${["netease", "tencent", "kugou"].map(k => `<button class="mu-src-chip ${muImportSrc === k ? "on" : ""}" data-msrc="${k}">${MU_SRC[k]}</button>`).join("")}
      </div>
      <div class="mu-imp-row"><input id="muImportIn" placeholder="粘贴歌单链接或数字 ID…" autocomplete="off"><button id="muImportGo">导入</button></div>
      <div class="mu-imp-row"><input id="muImportName" placeholder="给歌单起个名字（可留空）" maxlength="40" autocomplete="off"></div>
      <div class="mu-imp-st" id="muImportSt">粘贴 QQ音乐 / 网易云 / 酷狗 的歌单分享链接会自动识别平台；只填数字 ID 时按上面选中的平台读取。</div>
    </div>

    <div class="mu-box">
      <div class="mu-lib-hd"><b>我的喜欢</b><span>${myFavCount} 首</span></div>
      <div class="mu-myfav">
        <button class="mu-myfav-play" id="muPlayMyFav" ${myFavCount ? "" : "disabled"}>▶ 播放我的喜欢</button>
        <button class="mu-btn-link" id="muOpenMyFav">查看列表 →</button>
      </div>
    </div>

    <div class="mu-box">
      <div class="mu-lib-hd"><b>我的歌单</b><span>${myPls.length} 个</span></div>
      ${myPls.length ? myPls.map(pl => muPlCardHtml(pl, false)).join("") : `<div class="mu-imp-st">还没有导入歌单，上面粘贴一个链接试试。</div>`}
    </div>

    <div class="mu-box">
      <div class="mu-lib-hd"><b>每个人的喜欢</b><span>${users.length} 位成员</span></div>
      <div class="mu-user-grid">${users.map(u => `<div class="mu-ucard" data-userfav="${esc(u.uid)}">
        <span class="mu-ava" style="background:${colorOf(u.name)}">${esc((u.name || "某").slice(0, 1))}</span>
        <div class="mu-uc-t"><b>${esc(u.name)}${muIsMe(u.uid) ? "（我）" : ""}</b><span>❤ ${u.favs.length} 首 · ${u.pls.length} 个歌单</span></div>
        <i>${u.favs.length ? "▶" : ""}</i>
      </div>`).join("")}</div>
    </div>

    <div class="mu-box">
      <div class="mu-lib-hd"><b>大家的歌单</b><span>${otherPls.length} 个</span></div>
      ${otherPls.length ? otherPls.map(pl => muPlCardHtml(pl, true)).join("") : `<div class="mu-imp-st">其他成员还没有导入歌单。等 TA 们导入后，这里就能直接点开听、看到 TA 们的喜欢的歌。</div>`}
    </div>
  </div>`;
}
function bindMuLibrary(m){
  m.querySelectorAll("[data-msrc]").forEach(b => b.onclick = () => {
    muImportSrc = b.dataset.msrc;
    m.querySelectorAll("[data-msrc]").forEach(x => x.classList.toggle("on", x === b));
  });
  const go = m.querySelector("#muImportGo"); if (go) go.onclick = () => muDoImport(go);
  const inp = m.querySelector("#muImportIn"); if (inp) inp.onkeydown = e => { if (e.key === "Enter") muDoImport(go); };
  const nm = m.querySelector("#muImportName"); if (nm) nm.onkeydown = e => { if (e.key === "Enter") muDoImport(go); };
  const playMyFav = m.querySelector("#muPlayMyFav"); if (playMyFav) playMyFav.onclick = () => muPlayList({ name:"我喜欢的音乐", songs:muLiked }, 0);
  const openMyFav = m.querySelector("#muOpenMyFav"); if (openMyFav) openMyFav.onclick = () => { muOpen = { uid:String(me.id), pid:"fav" }; renderMusic(); };
  m.querySelectorAll("[data-plcard]").forEach(el => {
    el.onclick = e => {
      if (e.target.closest("[data-plplay]")) return;
      muOpen = { uid:el.dataset.uid, pid:el.dataset.pid }; renderMusic();
    };
  });
  m.querySelectorAll("[data-plplay]").forEach(el => el.onclick = e => {
    e.stopPropagation();
    const pl = muFindPl({ uid:el.dataset.uid, pid:el.dataset.pid });
    if (pl) muPlayList(pl, 0);
  });
  m.querySelectorAll("[data-userfav]").forEach(el => el.onclick = () => {
    muOpen = { uid:el.dataset.userfav, pid:"fav" }; renderMusic();
  });
  muBindLikes(m);
}
