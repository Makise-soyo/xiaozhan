
/* ===== soyorin v56：五项借鉴优化（Kavita 集数进度 / Linkwarden 失效巡检 / uHabits 热力图 / Syncplay 举手与移交 / Monica 交集） ===== */
(function(){
  const $id = (id) => document.getElementById(id);
  const _esc = (s) => (typeof esc === "function" ? esc(String(s == null ? "" : s)) : String(s == null ? "" : s));
  const _toast = (m) => { try{ if (typeof toast === "function") toast(m); }catch(e){} };
  const _sleep = (ms) => new Promise(r => setTimeout(r, ms));

  /* ============ 1) 看到第几集（Kavita 式集数进度；存 requests kind=xz_anime_ep，无需改表） ============ */
  const EP_KIND = "xz_anime_ep";
  try{ if (!XT.ep){ XT.ep = new Map(); XT.epAt = 0; } }catch(e){}

  async function xzEpLoad(){
    if (!me || typeof sb === "undefined" || !sb) return;
    try{
      const res = await sb.from("requests").select("id,body,created_at").eq("kind", EP_KIND).eq("user_id", me.id).order("created_at", { ascending:false }).limit(400);
      if (res && !res.error && Array.isArray(res.data)){
        const m = new Map();
        res.data.slice().reverse().forEach(row => {
          let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
          if (!o || !o.rank) return;
          m.set(+o.rank, { ep: Math.max(0, Number(o.ep) || 0), at: Number(o.at) || Date.parse(row.created_at) || 0, rid: row.id });
        });
        XT.ep = m;
      }
    }catch(e){}
    XT.epAt = Date.now();
  }
  const _loadXT56 = loadXT;
  loadXT = async function(force){
    const r = await _loadXT56(force);
    try{ if (me && (!XT.epAt || force || Date.now() - XT.epAt > 60000)) await xzEpLoad(); }catch(e){}
    return r;
  };

  async function xzEpSave(rank, ep){
    if (!me) return false;
    ep = Math.max(0, Math.floor(Number(ep) || 0));
    const a = ANIME.find(x => x.r === rank); const total = Number(a && a.e) || 0;
    if (total > 0) ep = Math.min(total, ep);
    const cur = XT.ep.get(rank);
    const payload = { rank: +rank, ep: ep, at: Date.now() };
    const bodyS = JSON.stringify(payload);
    let rid = cur && cur.rid, ok = false;
    try{
      if (rid){
        const r = await sb.from("requests").update({ body: bodyS }).eq("id", rid).eq("kind", EP_KIND);
        if (r && !r.error) ok = true; else rid = 0;
      }
      if (!ok){
        const r = await sb.from("requests").insert({ user_id: me.id, kind: EP_KIND, body: bodyS, status: "open" }).select("id");
        if (r && !r.error && r.data && r.data[0]){ rid = r.data[0].id; ok = true; }
      }
    }catch(e){}
    if (!ok) return false;
    if (ep <= 0) XT.ep.delete(rank); else XT.ep.set(rank, { ep: ep, at: payload.at, rid: rid });
    try{ paintCW(); }catch(e){}
    try{ xzHomeAnimePaint(); }catch(e){}
    return true;
  }
  async function xzProgSet(rank, st){
    if (!me) return false;
    try{
      const r = await sb.from("progress").upsert({ user_id: me.id, anime_rank: rank, state: st, updated_at: new Date().toISOString() });
      if (r && r.error) return false;
      XT.prog.set(rank, st);
      try{ if (Array.isArray(XT.progAll)){ XT.progAll = XT.progAll.filter(p => !(p.user_id === me.id && +p.anime_rank === +rank)); XT.progAll.push({ user_id: me.id, anime_rank: rank, state: st }); } }catch(e){}
      try{ paintCW(); }catch(e){}
      try{ xzHomeAnimePaint(); }catch(e){}
      return true;
    }catch(e){ return false; }
  }
  function xzEpHtml(rank){
    const a = ANIME.find(x => x.r === rank); const total = Number(a && a.e) || 0;
    const cur = XT.ep.get(rank); const ep = cur ? cur.ep : 0;
    const pct = total > 0 ? Math.min(100, Math.round(ep / total * 100)) : 0;
    const done = total > 0 && ep >= total;
    return `<div class="x-sec" id="adEpSec">
      <div class="x-hd"><b>看到第几集</b><span>${total ? ("共 " + total + " 集" + (ep ? " · 进度 " + pct + "%" : "")) : "集数进度云端同步"}</span></div>
      <div class="x-ep-row">
        <button type="button" data-ep-step="-1" title="减一集"${ep <= 0 ? " disabled" : ""}>−</button>
        <b id="adEpNum">${ep}</b><span style="opacity:.7">集</span>
        <button type="button" data-ep-step="1" title="加一集">＋</button>
        <button type="button" data-ep-done="1" class="${done ? "on" : ""}">✓ 看完了</button>
        <span class="x-ep-tip">${ep ? "已记录 · 首页「继续追番」会接着提醒你" : "点 ＋ 记一集，首页就会出现「继续追番」"}</span>
      </div>
    </div>`;
  }
  function xzEpBind(rank, host){
    host.querySelectorAll("[data-ep-step]").forEach(b => {
      b.onclick = async () => {
        const cur = XT.ep.get(rank); const nowEp = cur ? cur.ep : 0; const step = Number(b.dataset.epStep);
        const a = ANIME.find(x => x.r === rank); const total = Number(a && a.e) || 0;
        if (step === 1 && total > 0 && nowEp >= total) return _toast("已经到最后一集了，可以点「✓ 看完了」");
        const next = Math.max(0, nowEp + step);
        b.disabled = true;
        const ok = await xzEpSave(rank, next);
        if (!ok){ b.disabled = false; return _toast("记录失败，请稍后重试"); }
        if (next > 0 && !XT.prog.get(rank)) await xzProgSet(rank, "watching");
        _toast(next > 0 ? ("📺 已记录：看到第 " + next + " 集") : "已清空集数记录");
        try{ closeAnimeSheet(); openAnimeSheet(rank); }catch(e){}
      };
    });
    const dn = host.querySelector("[data-ep-done]");
    if (dn) dn.onclick = async () => {
      const a = ANIME.find(x => x.r === rank); const total = Number(a && a.e) || 0;
      const cur = XT.ep.get(rank); const ep = total > 0 ? total : (cur ? cur.ep : 0);
      dn.disabled = true;
      if (ep > 0) await xzEpSave(rank, ep);
      const ok = await xzProgSet(rank, "done");
      _toast(ok ? ("🎉 标记为看完" + (ep ? "（第 " + ep + " 集）" : "")) : "保存失败，请稍后再试");
      try{ closeAnimeSheet(); openAnimeSheet(rank); }catch(e){}
    };
  }
  function xzAnimeEpPaint(rank){
    const box = document.getElementById("adExtra"); if (!box || box.querySelector("#adEpSec")) return;
    try{
      const chip = box.querySelector("[data-prog]"); const sec = chip && chip.closest(".x-sec");
      if (sec) sec.insertAdjacentHTML("afterend", xzEpHtml(rank)); else box.insertAdjacentHTML("afterbegin", xzEpHtml(rank));
      const host = box.querySelector("#adEpSec"); if (host) xzEpBind(rank, host);
    }catch(e){}
  }
  const _inject56 = injectAnimeExtras;
  injectAnimeExtras = function(rank){ try{ _inject56(rank); }catch(e){} try{ xzAnimeEpPaint(rank); }catch(e){} };

  paintCW = function(){
    try{
      const list = document.getElementById("alist"); if (!list || !list.parentNode) return;
      const old = document.getElementById("xwWrap");
      const watching = [];
      XT.prog.forEach((st, r) => { if (st === "watching"){ const a = ANIME.find(x => x.r === +r); if (a) watching.push(a); } });
      if (!watching.length){ if (old) old.remove(); return; }
      watching.sort((x, y) => { const ex = XT.ep.get(x.r), ey = XT.ep.get(y.r); return ((ey && ey.at) || 0) - ((ex && ex.at) || 0) || (y.s || 0) - (x.s || 0); });
      const box = old || document.createElement("div");
      if (!old){ box.id = "xwWrap"; box.className = "cw-wrap"; list.parentNode.insertBefore(box, list); }
      box.innerHTML = `<div class="cw-hd"><b>继续追</b><span>${watching.length} 部在看 · 点进去记「看到第几集」</span></div>
        <div class="cw-row">${watching.slice(0, 14).map(a => {
          const e = XT.ep.get(a.r); const ep = e ? e.ep : 0; const total = Number(a.e) || 0; const pct = total > 0 ? Math.min(100, Math.round(ep / total * 100)) : 0;
          return `<div class="cw-card" data-r="${a.r}">
          <div class="cw-art">${a.cover ? `<img src="${_esc(a.cover)}" width="300" height="400" alt="" loading="lazy">` : `<span>${_esc((a.zh || a.t || "?").slice(0, 1))}</span>`}</div>
          <b>${_esc(a.zh || a.t)}</b><span>${ep ? ("看到第 " + ep + " 集" + (total ? " / " + total : "")) : (total ? "共 " + total + " 集" : "在看")}</span>${ep && total ? `<div class="ha-bar" style="width:86%;margin-top:4px"><i style="width:${pct}%"></i></div>` : ""}
        </div>`; }).join("")}</div>`;
      box.querySelectorAll(".cw-card").forEach(c => c.onclick = () => { try{ openAnimeSheet(+c.dataset.r); }catch(e){} });
    }catch(e){}
  };

  /* ============ 2) 首页「继续追番」卡片 ============ */
  async function xzHomeAnimePaint(){
    const host = document.getElementById("homeAnimeCard"); if (!host || !me) return;
    try{
      if (!XT.loaded){ await loadXT(); }
      if (!XT.epAt || (XT.ep.size === 0 && Date.now() - XT.epAt > 60000)) await xzEpLoad();
    }catch(e){}
    const items = [];
    try{ XT.prog.forEach((st, r) => { if (st === "watching"){ const a = ANIME.find(x => x.r === +r); if (a) items.push(a); } }); }catch(e){}
    if (!items.length){ host.style.display = "none"; return; }
    items.sort((x, y) => { const ex = XT.ep.get(x.r), ey = XT.ep.get(y.r); return ((ey && ey.at) || 0) - ((ex && ex.at) || 0) || (y.s || 0) - (x.s || 0); });
    const sig = items.slice(0, 3).map(a => a.r + ":" + ((XT.ep.get(a.r) || {}).ep || 0)).join("|") + ":" + items.length;
    if (host.dataset.sig === sig && host.innerHTML) return;
    host.dataset.sig = sig; host.style.display = "";
    host.innerHTML = `<div class="ha-box"><div class="ha-hd"><b>📺 继续追番</b><span>${items.length} 部在看 · 看到第几集都帮你记着</span><button type="button" id="haMore">去动漫库 →</button></div>
      <div class="ha-row">${items.slice(0, 3).map(a => {
        const e = XT.ep.get(a.r); const ep = e ? e.ep : 0; const total = Number(a.e) || 0; const pct = total > 0 ? Math.min(100, Math.round(ep / total * 100)) : 0;
        return `<button type="button" class="ha-item" data-ha-r="${a.r}"><div class="ha-art">${a.cover ? `<img src="${_esc(a.cover)}" width="42" height="58" alt="" loading="lazy">` : `<span>🎬</span>`}</div>
          <div class="ha-t"><b>${_esc(a.zh || a.t)}</b><span>${ep ? ("看到第 " + ep + " 集" + (total ? " / 共 " + total + " 集" : "")) : "还没记集数 · 点进去记一集"}</span>${ep && total ? `<div class="ha-bar"><i style="width:${pct}%"></i></div>` : ""}</div><em class="ha-go">▶ 继续</em></button>`;
      }).join("")}</div></div>`;
    const more = host.querySelector("#haMore"); if (more) more.onclick = () => goTab("anime");
    host.querySelectorAll("[data-ha-r]").forEach(b => b.onclick = () => { goTab("anime"); setTimeout(() => { try{ openAnimeSheet(+b.dataset.haR); }catch(e){} }, 360); });
  }
  window.xzHomeAnimePaint = xzHomeAnimePaint;
  const _renderHome56 = renderHome;
  renderHome = async function(){ const r = await _renderHome56(); try{ await xzHomeAnimePaint(); }catch(e){} return r; };

  /* ============ 3) 全年签到热力图（uHabits 风格） ============ */
  drawCheckin = async function(){
    const host = document.getElementById("ckSec"); if (!host) return;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const since = new Date(today); since.setDate(since.getDate() - 400);
    let rows = [], broken = false;
    try{
      const r = await sb.from("checkin").select("day,user_id").gte("day", dstr(since));
      if (r && r.error){
        const msg = r.error.message || "";
        if (/does not exist|42P01|schema cache|Could not find/i.test(msg)) broken = true; else throw r.error;
      } else rows = (r && r.data) || [];
    }catch(e){ broken = true; }
    if (!document.getElementById("ckSec")) return;
    const dayOf = x => String((x && x.day) || "").slice(0, 10);
    const mine = new Set(rows.filter(x => me && x.user_id === me.id).map(dayOf));
    const todayS = dstr(today);
    const signed = mine.has(todayS);
    let streak = 0; const curD = new Date(today); if (!signed) curD.setDate(curD.getDate() - 1);
    let guard = 0; while (mine.has(dstr(curD)) && guard++ < 800){ streak++; curD.setDate(curD.getDate() - 1); }
    let best = 0, run = 0; const sortedDays = Array.from(mine).sort();
    for (let i = 0; i < sortedDays.length; i++){
      if (i === 0) run = 1;
      else { const prev = new Date(sortedDays[i - 1] + "T00:00:00"), nowD = new Date(sortedDays[i] + "T00:00:00"); run = (nowD - prev === 86400000) ? run + 1 : 1; }
      if (run > best) best = run;
    }
    const ym = todayS.slice(0, 7), yS = todayS.slice(0, 4);
    let monthN = 0, yearN = 0;
    mine.forEach(d => { if (d.slice(0, 7) === ym) monthN++; if (d.slice(0, 4) === yS) yearN++; });
    const start = new Date(today); start.setDate(start.getDate() - 363); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    const cells = []; const d = new Date(start);
    while (d.getTime() <= today.getTime()){
      const ds = dstr(d); cells.push(`<i class="${mine.has(ds) ? "on" : ""}${ds === todayS ? " today" : ""}" title="${ds}${mine.has(ds) ? " · 已签到" : ""}"></i>`);
      d.setDate(d.getDate() + 1);
    }
    const allToday = new Set(rows.filter(x => dayOf(x) === todayS).map(x => x.user_id)).size;
    const hsDay = document.getElementById("hsDay"); if (hsDay) hsDay.textContent = allToday;
    host.innerHTML = `<div class="ck-wrap">
      <div class="ck-top">
        <div class="ck-l"><b>${signed ? "今天已签" : "今天还没签到"}</b>
          <span>连续 <em>${streak}</em> 天 · 全年 ${yearN} 天 · 本月 ${monthN} 天 · 今天全站 ${allToday} 人</span></div>
        <button class="ck-b" id="ckBtn"${signed ? " disabled" : ""}>${signed ? "已签 ✓" : "签到"}</button>
      </div>
      <div class="ck-heat-wrap"><div class="ck-heat" id="ckHeat" aria-label="最近一年签到热力图">${cells.join("")}</div></div>
      <div class="ck-legend"><span>少</span><i></i><i class="on"></i><span>多</span><span style="margin-left:auto">最长连续 <b>${best}</b> 天 · 累计 ${mine.size} 天</span></div>
    </div>${broken ? `<div class="wy-tip" style="margin:-8px 0 12px">签到表还没建：跑一次「每日签到」的 SQL 就能签了。</div>` : ""}`;
    try{ const hw = host.querySelector(".ck-heat-wrap"); if (hw){ const hint = document.createElement("div"); hint.className = "ck-scroll-hint"; hint.textContent = "← 左右滑动看全年 →"; hw.insertAdjacentElement("afterend", hint); hw.scrollLeft = hw.scrollWidth; } }catch(e){}
    const btn = document.getElementById("ckBtn");
    if (btn && !signed && !broken) btn.onclick = async () => {
      btn.disabled = true; btn.textContent = "…";
      const { error } = await sb.from("checkin").insert({ user_id: me.id, day: todayS });
      if (error){
        if (/duplicate|23505/i.test(error.message || "")){ _toast("今天已经签过了"); drawCheckin(); return; }
        _toast("签到失败：" + error.message); btn.disabled = false; btn.textContent = "签到"; return;
      }
      _toast("签到成功 · 连续 " + (streak + 1) + " 天"); drawCheckin();
    };
  };

  /* ============ 4) 放映厅：开播前“准备好了”举手 + 房主掉线自动移交（SyncTube / Syncplay 思路） ============ */
  let ciReadyMap = {}, ciReadySid = "", ciReadyMine = false, ciHbTakeover = 0;
  function ciReadyReset(sid){ if (ciReadySid !== sid){ ciReadySid = sid; ciReadyMap = {}; ciReadyMine = false; } }
  function ciReadyHook(ch){
    try{ if (ch && ch.__xzReadyHooked) return; ch.__xzReadyHooked = true;
      ch.on("broadcast", { event: "ready" }, e => { try{ ciReadyAccept(e && (e.payload || e)); }catch(err){} });
    }catch(e){}
  }
  function ciReadySend(ready){
    const live = ciLiveOf(); if (!me || !live) return;
    try{ ciSend("ready", { sid: String(live.sid), uid: String(me.id), name: me.username || "某成员", ready: !!ready, at: Date.now() }); }catch(e){}
  }
  function ciReadyAccept(p){
    if (!p || !p.uid) return;
    const live = ciLiveOf(); if (!live) return;
    if (p.sid && String(p.sid) !== String(live.sid)) return;
    ciReadyReset(String(live.sid));
    const uid = String(p.uid);
    if (p.ready) ciReadyMap[uid] = { name: p.name || userName(uid) || "某成员", at: Number(p.at) || Date.now() };
    else delete ciReadyMap[uid];
    if (uid === String(me.id)) ciReadyMine = !!p.ready;
    ciReadyPaint();
  }
  function ciReadyPaint(){
    const live = ciLiveOf(); if (!live || !ciStageActive()) return;
    const theater = document.querySelector("#ciStage .ci-theater"); if (!theater) return;
    ciReadyReset(String(live.sid));
    const on = ciOnlineCompute(); const watchers = on.watchers || [];
    const present = {}; watchers.forEach(p => { present[String(p.uid)] = p; });
    // 在线状态同步可能晚于“准备好了”广播：未在场者给 45 秒宽限再清理，避免刚举手就被误删
    Object.keys(ciReadyMap).forEach(uid => { const r = ciReadyMap[uid]; if (!present[uid] && Date.now() - (Number(r && r.at) || 0) > 45000) delete ciReadyMap[uid]; });
    const people = Object.keys(ciReadyMap);
    const uidSet = new Set(watchers.map(p => String(p.uid))); people.forEach(u => uidSet.add(u));
    const total = Math.max(1, uidSet.size), readyN = people.length, all = readyN >= total;
    let bar = document.getElementById("ciReadyBar");
    if (!bar){
      bar = document.createElement("div"); bar.id = "ciReadyBar"; bar.className = "ci-ready-bar";
      const top = theater.querySelector(".ci-theater-bar");
      if (top && top.parentNode) top.insertAdjacentElement("afterend", bar); else theater.insertBefore(bar, theater.firstChild);
    }
    const chips = people.map(uid => `<span class="ci-ready-chip">🙋 ${_esc((ciReadyMap[uid] && ciReadyMap[uid].name) || "成员")}</span>`).join("");
    const sig = (ciReadyMine ? "1" : "0") + "|" + readyN + "|" + total + "|" + people.join(",");
    if (bar.dataset.sig === sig && bar.querySelector("#ciReadyBtn")) return;
    bar.dataset.sig = sig;
    bar.innerHTML = `<button type="button" class="ci-ready-btn${ciReadyMine ? " on" : ""}" id="ciReadyBtn">${ciReadyMine ? "✓ 我已准备" : "🙋 我准备好了"}</button>
      <span class="ci-ready-tip${all ? " all" : ""}">${all ? "全员已准备，可以开播 / 继续啦" : ("已准备 " + readyN + " / " + total + " 人")}</span>${chips}`;
    const btn = document.getElementById("ciReadyBtn");
    if (btn) btn.onclick = () => {
      ciReadyMine = !ciReadyMine;
      const uid = String(me.id);
      if (ciReadyMine) ciReadyMap[uid] = { name: me.username || "我", at: Date.now() }; else delete ciReadyMap[uid];
      ciReadySend(ciReadyMine);
      ciReadyPaint();
    };
  }
  /* v64：放映厅块改为懒加载 → 这些「加载时就要包 ci* 函数」的代码改成可延后安装：
     内联加载时若 ci* 已存在就立即包；否则登记 window.__xz56BindCinema，等放映厅块加载完成后回调 */
  function xz56BindCinemaReady(){
    if (xz56BindCinemaReady.done) return;
    if (typeof window.ciChannelStart !== "function" || typeof window.ciStagePaint !== "function") return;
    xz56BindCinemaReady.done = true;
    const _ciChannelStart56 = window.ciChannelStart;
    window.ciChannelStart = function(){
      _ciChannelStart56();
      try{ if (typeof window.ciChannel !== "undefined" && window.ciChannel && typeof window.ciChannel.on === "function") ciReadyHook(window.ciChannel); }catch(e){}
    };
    const _ciStagePaint56 = window.ciStagePaint;
    window.ciStagePaint = function(st, host, opts){
      _ciStagePaint56(st, host, opts);
      try{ if (st && st.state !== "stop"){ ciReadyReset(String(st.sid)); ciReadyPaint(); } }catch(e){}
    };
    if (typeof window.ciPaintListSlots === "function" && !xz56BindCinemaReady.listDone){
      xz56BindCinemaReady.listDone = true;
      const _ciPaintListSlots56 = window.ciPaintListSlots;
      window.ciPaintListSlots = function(){
        _ciPaintListSlots56();
        try{ xzHealthPaintBadges(); }catch(e){}
        try{ if (tab === "cinema" || tab === "cinelib" || tab === "cinefav") setTimeout(() => { xzHealthScan(); }, 500); }catch(e){}
      };
    }
    try{ if (typeof window.ciChannel !== "undefined" && window.ciChannel) ciReadyHook(window.ciChannel); }catch(e){}
  }
  window.__xz56BindCinema = xz56BindCinemaReady;
  xz56BindCinemaReady();

  let xzHoBusy = false;
  async function xzHandoverTick(){
    if (!me || xzHoBusy) return;
    if (typeof ciLiveOf !== "function") return;   // v64：放映厅块还没加载
    const live = ciLiveOf(); if (!live) return;
    if (ciRole !== "follow") return; // 只有跟播成员会接管；发起人 / 已接管者跳过
    const ownerUid = String(live.ownerUid || live.uid || "");
    const ctrlUid = String(live.ctrlUid || ownerUid);
    if (!ownerUid || String(me.id) === ctrlUid || String(me.id) === ownerUid) return;
    const now = Date.now();
    const lastSeen = Number(live.hb) || Number(live.at) || 0;
    if (!lastSeen || now - lastSeen < 55000) return; // 控制者心跳（20s 一次）超 55s 未更新才判离线
    const on = ciOnlineCompute();
    const watcherUids = (on.watchers || []).map(p => String(p.uid)).filter(Boolean);
    const ownerOnline = (on.people || []).some(p => String(p.uid) === ownerUid);
    if (ownerOnline && now - lastSeen < 100000) return;
    const cands = watcherUids.filter(uid => uid !== ownerUid && uid !== ctrlUid).sort();
    if (!cands.length || cands[0] !== String(me.id)) return; // 只在场的“按 uid 排序第一人”负责接管，避免多人抢
    xzHoBusy = true;
    try{
      const sid = String(live.sid);
      const cur = ciLiveOf();
      if (!cur || String(cur.sid) !== sid) return;
      const pos = ciTargetPos(cur);
      ciHbTakeover = now;
      ciPublish(cur.state === "pause" ? "pause" : "play", pos, { handover: true, hb: now });
      _toast("👑 发起人已离线，由 " + (me.username || "你") + " 接管放映控制");
    }catch(e){} finally { setTimeout(() => { xzHoBusy = false; }, 4000); }
  }
  setInterval(() => { try{ if (typeof ciStageActive === "function" && ciStageActive()) ciReadyPaint(); }catch(e){} }, 3500);
  setInterval(() => { try{ xzHandoverTick(); }catch(e){} }, 5000);

  /* ============ 5) 片单 / 收藏链接失效巡检（Linkwarden 思路：客户端按 7 天 TTL 巡检 B 站稿件存活） ============ */
  const HL_KEY = "xzLinkHealthV1";
  const HL_TTL = 7 * 24 * 3600 * 1000;
  let xzHealth = {};
  try{ xzHealth = JSON.parse(localStorage.getItem(HL_KEY) || "{}") || {}; }catch(e){ xzHealth = {}; }
  function xzHealthSave(){ try{ localStorage.setItem(HL_KEY, JSON.stringify(xzHealth)); }catch(e){} try{ if (typeof window.xzHealthOnSync === "function") window.xzHealthOnSync(); }catch(e){} }
  function xzHealthProbe(bv){
    return new Promise(resolve => {
      const cb = "__xz_hl_cb_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      const sc = document.createElement("script");
      let done = false, tm = null;
      const fin = (v) => { if (done) return; done = true; try{ clearTimeout(tm); }catch(e){} try{ sc.onload = sc.onerror = null; sc.remove(); }catch(e){} try{ delete window[cb]; }catch(e){} resolve(v); };
      window[cb] = (json) => {
        if (!json || typeof json !== "object") return fin(null);
        const code = Number(json.code);
        fin({ ok: code === 0, code: isNaN(code) ? -1 : code, msg: String(json.message || "") });
      };
      sc.async = true; sc.onerror = () => fin(null);
      tm = setTimeout(() => fin(null), 9000);
      sc.src = "https://api.bilibili.com/x/web-interface/view?bvid=" + encodeURIComponent(bv) + "&jsonp=jsonp&callback=" + encodeURIComponent(cb);
      (document.head || document.documentElement).appendChild(sc);
    });
  }
  let xzHealthScanBusy = false, xzHealthScanAt = 0;
  async function xzHealthScan(){
    if (xzHealthScanBusy || !me) return;
    if (Date.now() - xzHealthScanAt < 30000) return;
    xzHealthScanAt = Date.now();
    const seen = new Set(), cands = [];
    [].concat(ciList || [], ciFav || []).forEach(x => {
      if (!x || !x.bv || seen.has(x.bv)) return; seen.add(x.bv);
      const h = xzHealth[x.bv];
      if (!h || Date.now() - (Number(h.at) || 0) > HL_TTL) cands.push(x.bv);
    });
    if (!cands.length) return;
    xzHealthScanBusy = true;
    try{
      for (const bv of cands.slice(0, 6)){
        const r = await xzHealthProbe(bv);
        if (r) xzHealth[bv] = Object.assign({ at: Date.now() }, r);
        else xzHealth[bv] = { ok: true, unknown: true, at: Date.now() - HL_TTL + 6 * 3600 * 1000 };
        xzHealthSave();
        await _sleep(350);
      }
    } finally { xzHealthScanBusy = false; }
    xzHealthPaintBadges();
  }
  function xzHealthStampCard(card, bv){
    if (!card || !bv) return;
    const h = xzHealth[bv];
    const dead = !!(h && h.ok === false);
    card.classList.toggle("ci-dead", dead);
    const old = card.querySelector(".ci-dead-badge");
    if (!dead){ if (old) old.remove(); return; }
    if (old){ old.title = "B 站返回：" + (h.msg || ("code " + h.code)); return; }
    const badge = document.createElement("span");
    badge.className = "ci-dead-badge";
    badge.textContent = "⚠ 已失效";
    badge.title = "B 站返回 " + (h.code || "") + " " + (h.msg || "") + " · 已保留标题 / 封面快照";
    const host = card.querySelector(".ci-card-t") || card.querySelector(".ci-fav-body") || card;
    try{ host.insertBefore(badge, host.firstChild); }catch(e){}
  }
  function xzHealthPaintBadges(){
    try{
      document.querySelectorAll("#ciLobbyList .ci-card, #ciLibList .ci-card").forEach(card => {
        const item = (ciList || []).find(x => String(x.rid) === String(card.dataset.rid));
        if (item) xzHealthStampCard(card, item.bv);
      });
      document.querySelectorAll("#ciFavGrid .ci-fav-card").forEach(card => {
        const item = (ciFav || []).find(x => String(x.rid) === String(card.dataset.frid));
        if (item) xzHealthStampCard(card, item.bv);
      });
    }catch(e){}
  }
  /* v64：_ciPaintListSlots56 的包装已并入上面的 xz56BindCinemaReady（等放映厅块加载后再包） */
  window.xzLinkHealth = { get: () => xzHealth, scan: xzHealthScan, repaint: xzHealthPaintBadges, save: xzHealthSave,
    setAll: (obj) => { if (obj && typeof obj === "object"){ xzHealth = obj; try{ localStorage.setItem(HL_KEY, JSON.stringify(xzHealth)); }catch(e){} } },
    load: () => { try{ xzHealth = JSON.parse(localStorage.getItem(HL_KEY) || "{}") || {}; }catch(e){ xzHealth = {}; } return xzHealth; } };

  /* ============ 6) 成员主页「你和 TA 的交集」（Monica 式关系速览，纯聚合站内现有表） ============ */
  async function xzMemberXAfter(u){
    const host = document.getElementById("memCard"); if (!host) return;
    const uid = String(u.id), my = String(me.id);
    try{ if (typeof XT !== "undefined" && !XT.loaded) await loadXT(); }catch(e){}
    try{ if (typeof ratingsReady !== "undefined" && !ratingsReady) await loadRatings(); }catch(e){}
    const myR = new Map(), taR = new Map();
    (typeof ratings !== "undefined" ? ratings : []).forEach(r => {
      if (String(r.user_id) === my) myR.set(+r.anime_rank, +r.score);
      else if (String(r.user_id) === uid) taR.set(+r.anime_rank, +r.score);
    });
    let prog = [];
    try{ prog = (typeof XT !== "undefined" && Array.isArray(XT.progAll)) ? XT.progAll : []; }catch(e){}
    const setOf = (who, st) => new Set(prog.filter(p => String(p.user_id) === who && p.state === st).map(p => +p.anime_rank));
    const myW = setOf(my, "watching"), taW = setOf(uid, "watching");
    const myD = setOf(my, "done"), taD = setOf(uid, "done");
    const bothW = [...taW].filter(r => myW.has(r));
    const doneSet = new Set([...taD].filter(r => myD.has(r)));
    // 看过标记交集
    try{
      const mr = await sb.from("marks").select("anime_rank,user_id").in("user_id", [my, uid]).limit(4000);
      if (mr && !mr.error && Array.isArray(mr.data)){
        const mm = new Set(), tm = new Set();
        mr.data.forEach(x => { if (String(x.user_id) === my) mm.add(+x.anime_rank); else if (String(x.user_id) === uid) tm.add(+x.anime_rank); });
        tm.forEach(r => { if (mm.has(r)) doneSet.add(r); });
      }
    }catch(e){}
    const common = [...taR.keys()].filter(r => myR.has(r));
    let fit = null;
    if (common.length){
      const diff = common.reduce((s, r) => s + Math.abs(myR.get(r) - taR.get(r)), 0) / common.length;
      fit = Math.max(0, Math.round(100 - diff * 10));
    }
    const high = common.filter(r => myR.get(r) >= 8 && taR.get(r) >= 8).sort((x, y) => (taR.get(y) + myR.get(y)) - (taR.get(x) + myR.get(x)));
    const titleOf = r => { const a = ANIME.find(x => x.r === +r); return a ? (a.zh || a.t) : ("#" + r); };
    let myLikesToTa = 0, taLikesToMe = 0;
    try{
      const lr = await sb.from("likes").select("user_id,target").in("user_id", [my, uid]).like("target", "photo:%").limit(2000);
      if (lr && !lr.error && Array.isArray(lr.data) && lr.data.length){
        const own = {};
        (typeof photos !== "undefined" && photos ? photos : []).forEach(ph => { if (ph && ph.id != null) own[String(ph.id)] = String(ph.owner || ""); });
        const needQuery = lr.data.some(x => own[String(x.target || "").slice(6)] === undefined);
        if (needQuery){
          const pr = await sb.from("photos").select("id,owner").in("owner", [my, uid]).limit(1000);
          if (pr && !pr.error && pr.data) pr.data.forEach(ph => { own[String(ph.id)] = String(ph.owner || ""); });
        }
        lr.data.forEach(x => {
          const pid = String(x.target || "").slice(6); const ow = own[pid];
          if (String(x.user_id) === uid && ow === my) taLikesToMe++;
          else if (String(x.user_id) === my && ow === uid) myLikesToTa++;
        });
      }
    }catch(e){}
    const bothD = [...doneSet];
    const html = `<div class="mem-x-sec" id="memXSec">
      <h4>你和 TA 的交集 <em>来自站内真实记录 · 实时聚合</em></h4>
      <div class="mem-x-grid">
        <div class="mem-x-stat"><b>${bothD.length}</b><span>共同看过</span></div>
        <div class="mem-x-stat"><b>${bothW.length}</b><span>都在追</span></div>
        <div class="mem-x-stat"><b>${common.length}</b><span>共同评分</span></div>
        <div class="mem-x-stat"><b>${fit == null ? "—" : fit + "%"}</b><span>口味契合</span></div>
        <div class="mem-x-stat"><b>${myLikesToTa + taLikesToMe}</b><span>照片互赞</span></div>
      </div>
      ${high.length ? `<div class="mem-x-list"><span class="mem-x-pill" style="opacity:.7;background:none;border-style:dashed">都打高分的番</span>${high.slice(0, 5).map(r => `<span class="mem-x-pill">⭐ ${_esc(titleOf(r))}</span>`).join("")}</div>` : ""}
      ${bothW.length ? `<div class="mem-x-list"><span class="mem-x-pill" style="opacity:.7;background:none;border-style:dashed">都在追</span>${bothW.slice(0, 5).map(r => `<span class="mem-x-pill">📺 ${_esc(titleOf(r))}</span>`).join("")}</div>` : ""}
      ${(!common.length && !bothD.length && !bothW.length) ? `<div class="hint" style="margin:8px 0 0">还没有交集记录：给番剧打打分、标个「在看」，这里就会出现你们的共同点。</div>` : ""}
    </div>`;
    const card = document.getElementById("memCard");
    if (card && card.querySelector(".mem-hd")){ const old = card.querySelector("#memXSec"); if (old) old.remove(); card.insertAdjacentHTML("beforeend", html); }
  }
  const _openMember56 = openMember;
  openMember = async function(u){
    const r = await _openMember56(u);
    try{ if (u && me && String(u.id) !== String(me.id)) await xzMemberXAfter(u); }catch(e){}
    return r;
  };
  window.openMember = openMember;

  /* 初始化：若频道已在脚本加载前建好，补挂 ready 监听 */
  try{ if (typeof ciChannel !== "undefined" && ciChannel) ciReadyHook(ciChannel); }catch(e){}
  window.__xzV56 = { ep: true, heatmap: true, homeAnime: true, ready: true, handover: true, health: true, memberX: true,
    _t: { ciReadyAccept: ciReadyAccept, ciReadyPaint: ciReadyPaint, ciReadySend: ciReadySend, getReady: () => ({ sid: ciReadySid, mine: ciReadyMine, map: Object.assign({}, ciReadyMap) }), handoverTick: xzHandoverTick, healthScan: xzHealthScan, healthProbe: xzHealthProbe, health: () => xzHealth, epSave: xzEpSave, epLoad: xzEpLoad, memberX: xzMemberXAfter, homeAnime: xzHomeAnimePaint } };
})();
