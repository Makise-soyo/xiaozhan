/* soyorin v63 · KTV 式点歌台 + 放映厅点播规则（在 v62 之后加载）
   音乐（点歌台 / 一起听）：
     · 点歌不再打断正在放的歌：有人在播 / 暂停 / 放映厅在放映时，点歌只进队列；空闲时点歌才直接开播
     · 顶歌：被顶的歌挪到「顶歌位」= 下一首就放它；原来在顶歌位的那首直接被顶掉、从点歌台清除（不会播）
     · 置顶：排到最前（可多首，最新置顶的最前），不会被别人顶歌顶掉；可取消置顶（回到普通队列尾部）
     · 顺序：置顶区 → 顶歌位 → 普通队列（按点歌先后）；当前正在放的那首单独置顶展示，不参与排队
     · 切歌 / 放完自动下一首：永远取「剩下队列里优先级最高的那首」
     · 规则元数据写在 requests.body（pinAt / bumpAt），和 status=done 一样沿用现有 RLS（任何登录成员可改）
   放映厅（片单 / 放映）：
     · ▶ 点播：有人在放映时只排队（queueAt），不打断当前放映；空闲时点播才开场（有置顶/顶歌/已点播等待时先放队首）
     · 顶歌：下一部放它，原顶歌位那部被顶掉并直接从片单清除（软删标记）
     · 置顶：排最前、不会被顶掉；取消置顶回到点播队列尾部
     · 放映自然结束：主持人按 KTV 顺序自动接播下一部（置顶 → 顶歌位 → 已点播 → 原来的自动连播偏好）
     · 手动「下一部」：同样按 KTV 顺序
   版本标记：data-xz-ui=63 / window.__xzV63 / XZPatch.list 追加 ui63 */
(function () {
  "use strict";

  var V63 = { bump: 0, pin: 0, queued: 0, cleared: 0, autoNext: 0, errors: [] };
  window.__xzV63 = null;

  /* ================= 0. 小工具 ================= */
  function meId() { try { return (me && me.id) ? String(me.id) : ""; } catch (e) { return ""; } }
  /* v64：KTV 事件回流通知（顶掉/被顶/被置顶）——给「不是自己」的用户写一条 notices。失败一律静默 */
  function ktvNotify(uid, kind, text, target) {
    try {
      if (!uid || String(uid) === meId()) return;
      if (typeof notifyPeer === "function") notifyPeer(String(uid), kind, text, target);
      else if (typeof notify === "function") notify(String(uid), kind, text, target);
    } catch (e) {}
  }
  function isAdmin() { try { return !!(me && me.role === "admin"); } catch (e) { return false; } }
  function num(v) { v = Number(v); return isFinite(v) ? v : 0; }
  function nowMs() { return Date.now(); }
  function curIdNow() {
    var id = 0;
    try {
      var role = (typeof muAudioRole !== "undefined") ? muAudioRole : "idle";
      if (role === "lead" && typeof muCurReqId !== "undefined" && muCurReqId) id = muCurReqId;
      if (!id && typeof muLive !== "undefined" && muLive && muLive.state !== "stop" && muLive.reqId) id = muLive.reqId;
      if (!id && typeof muCurReqId !== "undefined" && muCurReqId) id = muCurReqId;
    } catch (e) {}
    return String(id || "");
  }
  /* 问一下服务端：现在有没有活跃的一起听会话（刚有人开播、本机轮询还没轮到时，靠它避免误判「空闲」而打断别人） */
  async function probeLive() {
    try {
      if (typeof sb === "undefined" || !sb) return { ok: false, live: null };
      var r = await muTimeout(sb.from("requests").select("id,body,created_at").eq("kind", MU_LIVE_KIND).order("created_at", { ascending: false }).limit(5), 4500);
      if (!r || r.error) return { ok: false, live: null };
      var best = null;
      (r.data || []).forEach(function (row) {
        var o = null; try { o = JSON.parse(row.body || "{}"); } catch (e) {}
        if (!o || !o.sid || !o.song) return;
        if (!best || num(o.rev) > num(best.rev)) best = o;
      });
      if (!best || best.state === "stop") return { ok: true, live: null };
      if (Date.now() - num(best.at) > 3 * 3600 * 1000) return { ok: true, live: null };   // 太久以前的残留会话不算
      return { ok: true, live: best };
    } catch (e) { return { ok: false, live: null }; }
  }
  function musicLiveNow() {
    try { return (typeof muLive !== "undefined" && muLive && muLive.state !== "stop") ? muLive : null; } catch (e) { return null; }
  }
  function cinemaLiveNow() {
    try { return (typeof ciLiveOf === "function") ? ciLiveOf() : null; } catch (e) { return null; }
  }
  /* 「正在放」：音乐有同步会话 / 本机有歌在播 / 本机 B 站音源在放 / 放映厅正在放映 — 只要有一样成立，点歌就只排队 */
  function isBusy() {
    try {
      if (musicLiveNow()) return true;
      if (typeof muAudio !== "undefined" && muAudio && muAudio.getAttribute && muAudio.getAttribute("src") && !muAudio.ended && !muAudio.error) return true;
      if (typeof muBiliStageActive === "function" && muBiliStageActive()) return true;
      if (cinemaLiveNow()) return true;
    } catch (e) {}
    return false;
  }
  function musicPosNow() {
    try {
      if (typeof muAudio !== "undefined" && muAudio && isFinite(muAudio.currentTime) && muAudio.currentTime > 0) return muAudio.currentTime;
      if (typeof muBiliApproxPos === "function") return muBiliApproxPos() || 0;
    } catch (e) {}
    try { if (typeof muLive !== "undefined" && muLive) return Number(muLive.pos) || 0; } catch (e) {}
    return 0;
  }
  /* 本机是主持人（lead）且正在放 → 把队列最新顺序随同步状态广播出去，让所有人的「接下来」立刻一致 */
  function publishIfLead() {
    try {
      if (typeof muAudioRole === "undefined" || muAudioRole !== "lead") return;
      var lv = musicLiveNow();
      if (!lv || String(lv.uid) !== meId() || !meId()) return;
      if (typeof muLivePublish !== "function") return;
      muLivePublish(lv.state === "pause" ? "pause" : "play", musicPosNow());
    } catch (e) {}
  }
  function isRid(v) { return /^\d+$/.test(String(v || "")); }

/* ================= 1. 音乐点歌台：KTV 顺序（v74：歌单整体进队列 + 顶歌即播） =================
     队列顺序：置顶（pinAt 新→旧）→ 被顶下来的（dispAt 新→旧）→ 普通（点歌先后）
     · 歌单「播放全部」= 点歌台里的一整个「歌单块」（type:plblock，body 存整张歌单 + 当前播到 idx）
     · 顶歌：把正在放的顶下来，自己立刻开播；被顶的歌（或歌单块当前那一首）排到置顶之后第一位
     · 移除歌单：歌单块上一个「✕ 移除歌单」，点了整块从点歌台移除（正在放就停掉）
     · 点歌：点歌台里没东西且没人在放 → 直接开播；否则排队 */
  function mPinned(x) { return !!(x && x.pinAt); }
  function mBlock(x) { return !!(x && x.type === "plblock" && x.songs && x.songs.length); }
  function mDisp(x) { return !!(x && x.dispAt && !x.pinAt); }
  function mCompact(s) {
    if (!s) return null;
    return { kind: s.kind, id: s.id, bv: s.bv || "", page: s.page || 1, t: s.t || "", a: s.a || "", art: s.art || "", url: s.url || "" };
  }
  function mBlockIdx(x) { return Math.max(0, Math.min((x.songs || []).length - 1, parseInt(x.idx, 10) || 0)); }
  function mCurSongOf(x) {
    if (!mBlock(x)) return x;
    var s = x.songs[mBlockIdx(x)];
    if (!s) return null;
    return Object.assign({}, s, { _reqId: x._reqId, _uid: x._uid, by: x.by, _block: true });
  }
  function mPlayable(x) { return mBlock(x) ? mCurSongOf(x) : x; }
  function mTitleOf(x) {
    if (!mBlock(x)) return (x && x.t) || "未知歌曲";
    var s = x.songs[mBlockIdx(x)] || {};
    return s.t || x.name || "歌单";
  }
  function mBlkSub(x) {
    return "歌单《" + (x.name || "未命名") + "》 · 第 " + (mBlockIdx(x) + 1) + "/" + x.songs.length + " 首";
  }

  function mSortQ() {
    var list;
    try { list = (typeof muQ !== "undefined" && Array.isArray(muQ)) ? muQ : null; } catch (e) { list = null; }
    if (!list) return;
    var i, x;
    // 兼容旧数据：老版本「顶歌位」字段 bumpAt → 当作被顶下来的 dispAt；bumpAt 清零
    for (i = 0; i < list.length; i++) {
      x = list[i];
      if (!x) continue;
      if (x.bumpAt && !x.dispAt) x.dispAt = num(x.bumpAt);
      x.bumpAt = 0;
    }
    if (list.length > 1) {
      var order = new Map();
      for (i = 0; i < list.length; i++) order.set(list[i], i);
      list.sort(function (a, b) {
        var ra = a.pinAt ? 0 : (a.dispAt ? 1 : 2);
        var rb = b.pinAt ? 0 : (b.dispAt ? 1 : 2);
        if (ra !== rb) return ra - rb;
        if (ra === 0) return num(b.pinAt) - num(a.pinAt);       // 最新置顶的排最前
        if (ra === 1) return num(b.dispAt) - num(a.dispAt);     // 最后被顶下来的排最前
        return (order.get(a) || 0) - (order.get(b) || 0);        // 普通区保持点歌先后
      });
    }
    try {
      var cid = curIdNow();
      if (cid) {
        var ci = -1;
        for (i = 0; i < list.length; i++) { if (String(list[i]._reqId) === cid) { ci = i; break; } }
        muI = ci;
      } else muI = -1;
    } catch (e) {}
  }

  function songBody(x) {
    var o;
    if (mBlock(x)) {
      o = { type: "plblock", name: x.name || "歌单", t: x.name || "歌单", idx: mBlockIdx(x), by: x.by || "", songs: (x.songs || []).map(mCompact) };
    } else {
      o = { kind: x.kind, id: x.id, bv: x.bv || "", page: x.page || 1, t: x.t, a: x.a, art: x.art, url: x.url, by: x.by };
      if (isRid(x._reqId)) {
        try { if (me && me.username) o.by = x.by || me.username; } catch (e) {}
      }
    }
    if (x.pinAt) o.pinAt = num(x.pinAt);
    if (x.dispAt) o.dispAt = num(x.dispAt);
    return o;
  }
  async function writeSongRow(x) {
    if (!x) return false;
    if (mBlock(x) && x._reqId) {
      try { mBlkLocal[String(x._reqId)] = { idx: mBlockIdx(x), at: nowMs() }; } catch (e) {}
    }
    if (!isRid(x._reqId)) return true;   // 还在乐观入队（服务器还没返回 id）：没东西可写
    try {
      if (typeof sb === "undefined" || !sb) return false;
      var r = await muTimeout(sb.from("requests").update({ body: JSON.stringify(songBody(x)) }).eq("id", x._reqId), 9000);
      if (r && r.error) throw r.error;
      return true;
    } catch (e) { return false; }
  }
  var mBlkLocal = {};
  function findQ(rid) {
    var list = (typeof muQ !== "undefined" && Array.isArray(muQ)) ? muQ : [];
    for (var i = 0; i < list.length; i++) { if (String(list[i]._reqId) === String(rid)) return list[i]; }
    return null;
  }

  /* 渲染点歌台 */
  var lastQHtml = "", lastQHost = null;
  function v63QRowHtml(x, no, mode) {
    // mode: "now" | "pin" | "disp" | "norm"
    var art = x.art || x.cover || "";
    var byTxt = esc(x.by || (typeof userName === "function" ? userName(x._uid) : "") || "某成员");
    var badge = "";
    if (mode === "now") badge = `<span class="v63-tag now">▶ 正在播放</span>`;
    else if (mode === "pin") badge = `<span class="v63-tag pin">置顶</span>`;
    else if (mode === "disp") badge = `<span class="v63-tag bump">被顶下来 · 下一位</span>`;
    var cls = "mu-q v63-q" + (mode === "now" ? " on v63-now" : mode === "pin" ? " is-pin" : mode === "disp" ? " is-bump" : "");
    var noHtml = mode === "now" ? `<span class="v63-eq"><i></i><i></i><i></i></span>` : String(no);
    var acts = "";
    var rid = esc(x._reqId || "");
    if (mode === "now") {
      acts = `<button type="button" class="v63-qbtn skip" data-xz63-skip="1" title="切歌：切到队列里下一位">切歌</button>`;
    } else if (mode === "pin") {
      acts = `<button type="button" class="v63-qbtn bump" data-xz63-bump="${rid}" title="顶歌：立刻顶掉正在放的歌，开始放这首">顶歌</button>` +
             `<button type="button" class="v63-qbtn unpin" data-xz63-unpin="${rid}" title="取消置顶：回到普通队列">取消置顶</button>`;
    } else {
      acts = `<button type="button" class="v63-qbtn bump" data-xz63-bump="${rid}" title="顶歌：立刻顶掉正在放的歌，开始放这首；被顶的排到队首">顶歌</button>` +
             `<button type="button" class="v63-qbtn pin" data-xz63-pin="${rid}" title="置顶：排到最前，不会被别人顶掉">置顶</button>`;
    }
    var mine = false;
    try { mine = !!(me && (String(x._uid) === meId() || isAdmin())); } catch (e) {}
    if (mode !== "now" && mine) acts += `<button type="button" class="v63-qbtn rm" data-xz63-rm="${rid}" title="从点歌台移除">✕</button>`;
    var chip = "";
    try { if (typeof muCountChip === "function") chip = muCountChip(x); } catch (e) {}
    var heart = "", kind = "";
    try { if (typeof muLikeBtn === "function") heart = muLikeBtn(x); } catch (e) {}
    try { if (typeof muKindTag === "function") kind = muKindTag(x.kind); } catch (e) {}
    return `<div class="${cls}" data-xz63-rid="${rid}">
      <span class="mu-no">${noHtml}</span>
      <div class="mu-art">${art ? `<img src="${esc(art)}" width="40" height="40" alt="" loading="lazy">` : "♪"}</div>
      <div class="mu-t"><b>${esc(x.t || "未知歌曲")}${badge}</b><span>${esc(x.a || "")}${x.a ? " · " : ""}${byTxt} 点的</span>${chip}</div>
      ${heart}${kind}
      <div class="v63-qacts">${acts}</div>
    </div>`;
  }
  function v63BlockRowHtml(x, no, mode) {
    var idx = mBlockIdx(x), total = x.songs.length, s = x.songs[idx] || {};
    var art = s.art || "";
    var byTxt = esc(x.by || (typeof userName === "function" ? userName(x._uid) : "") || "某成员");
    var badge = "";
    if (mode === "now") badge = `<span class="v63-tag now">▶ 正在播放</span>`;
    else if (mode === "pin") badge = `<span class="v63-tag pin">置顶</span>`;
    else if (mode === "disp") badge = `<span class="v63-tag bump">被顶下来 · 下一位</span>`;
    var prog = `<span class="v63-tag que">歌单 ${idx + 1}/${total}</span>`;
    var nxt = idx + 1 < total ? (" · 下一首：" + esc((x.songs[idx + 1] || {}).t || "")) : " · 最后一首";
    var cls = "mu-q v63-q v63-blk" + (mode === "now" ? " on v63-now" : mode === "pin" ? " is-pin" : mode === "disp" ? " is-bump" : "");
    var noHtml = mode === "now" ? `<span class="v63-eq"><i></i><i></i><i></i></span>` : String(no);
    var rid = esc(x._reqId || "");
    var acts = "";
    if (mode === "now") {
      acts += `<button type="button" class="v63-qbtn skip" data-xz63-skip="1" title="切歌：切到队列里下一位（歌单里就放下一首）">切歌</button>`;
    } else {
      acts += `<button type="button" class="v63-qbtn bump" data-xz63-bump="${rid}" title="顶歌：立刻顶掉正在放的歌，开始放这个歌单">顶歌</button>`;
      if (mode === "pin") acts += `<button type="button" class="v63-qbtn unpin" data-xz63-unpin="${rid}" title="取消置顶：回到普通队列">取消置顶</button>`;
      else acts += `<button type="button" class="v63-qbtn pin" data-xz63-pin="${rid}" title="置顶：排到最前，不会被别人顶掉">置顶</button>`;
    }
    acts += `<button type="button" class="v63-qbtn rm" data-xz63-rmpl="${rid}" title="把整个歌单从点歌台移除">✕ 移除歌单</button>`;
    return `<div class="${cls}" data-xz63-rid="${rid}">
      <span class="mu-no">${noHtml}</span>
      <div class="mu-art">${art ? `<img src="${esc(art)}" width="40" height="40" alt="" loading="lazy">` : "♪"}</div>
      <div class="mu-t"><b>${esc(s.t || "未知歌曲")}${badge}${prog}</b><span>${esc(s.a || "")}${s.a ? " · " : ""}歌单《${esc(x.name || "歌单")}》 · ${byTxt} 点的${nxt}</span></div>
      <div class="v63-qacts">${acts}</div>
    </div>`;
  }

  function musicHintHtml() {
    return '<div class="v63-ktv-hint"><b>KTV 点歌规则</b>：点歌只排队，不会打断正在放的歌 · <b>顶歌</b> = 立刻顶掉正在放的歌开始播放，被顶的排到队首（置顶在前）· <b>置顶</b> = 排最前、不会被顶掉 · 歌单「播放全部」整体按一列进点歌台，可被顶、可移除</div>';
  }
  function paintQueue() {
    mSortQ();
    var host = document.getElementById("muQ2");
    if (!host) return;
    // 页面重进 / 渲染器重建 #muQ2 后，缓存必须失效
    if (host !== lastQHost || !host.firstChild) { lastQHost = host; lastQHtml = ""; }
    var list;
    try { list = Array.isArray(muQ) ? muQ : []; } catch (e) { list = []; }
    var cnt = document.getElementById("muCnt");
    var curId = curIdNow();
    var curIdx = -1, i;
    if (curId) { for (i = 0; i < list.length; i++) { if (String(list[i]._reqId) === curId) { curIdx = i; break; } } }
    var mdNow = null;
    try { mdNow = (typeof muNowModel === "function") ? muNowModel() : null; } catch (e) { mdNow = null; }
    var hasNow = curIdx >= 0 || !!(mdNow && mdNow.song && mdNow.song.t && (!mdNow.paused || mdNow.live));
    if (cnt) cnt.textContent = list.length ? (list.length + " 项排队中") : "还没有人点歌";

    var hint = musicHintHtml();
    var html = hint;
    if (!list.length && !hasNow) {
      html += `<div class="empty">还没人点歌。上面搜一首点「点歌」——没人在放时会直接开播，有人在放就排在后面等；歌单点「播放全部」也会整张进这里。</div>`;
      if (html !== lastQHtml) { lastQHtml = html; host.innerHTML = html; }
      return;
    }
    if (curIdx >= 0) {
      html += mBlock(list[curIdx]) ? v63BlockRowHtml(list[curIdx], 0, "now") : v63QRowHtml(list[curIdx], 0, "now");
    } else if (hasNow && mdNow && mdNow.song) {
      html += v63QRowHtml(Object.assign({}, mdNow.song, { _reqId: "", _uid: "" }), 0, "now");
    }
    var n = 0;
    for (i = 0; i < list.length; i++) {
      if (i === curIdx) continue;
      n++;
      var x = list[i];
      var mode = mPinned(x) ? "pin" : (mDisp(x) ? "disp" : "norm");
      html += mBlock(x) ? v63BlockRowHtml(x, n, mode) : v63QRowHtml(x, n, mode);
    }
    if (html === lastQHtml) return;
    lastQHtml = html;
    host.innerHTML = html;
    host.querySelectorAll("[data-xz63-bump]").forEach(function (b) { b.onclick = function (ev) { ev.stopPropagation(); ktvBump(b.getAttribute("data-xz63-bump")); }; });
    host.querySelectorAll("[data-xz63-pin]").forEach(function (b) { b.onclick = function (ev) { ev.stopPropagation(); ktvPin(b.getAttribute("data-xz63-pin")); }; });
    host.querySelectorAll("[data-xz63-unpin]").forEach(function (b) { b.onclick = function (ev) { ev.stopPropagation(); ktvUnpin(b.getAttribute("data-xz63-unpin")); }; });
    host.querySelectorAll("[data-xz63-rmpl]").forEach(function (b) { b.onclick = function (ev) { ev.stopPropagation(); ktvRemoveBlock(b.getAttribute("data-xz63-rmpl")); }; });
    host.querySelectorAll("[data-xz63-rm]").forEach(function (b) { b.onclick = function (ev) { ev.stopPropagation(); if (typeof muManualDone === "function") muManualDone(b.getAttribute("data-xz63-rm")); }; });
    host.querySelectorAll("[data-xz63-skip]").forEach(function (b) { b.onclick = function (ev) { ev.stopPropagation(); try { muNext(); } catch (e) {} }; });
    try { if (typeof muBindLikes === "function") muBindLikes(host); } catch (e) {}
  }

  /* 向服务端要一份「点歌台真相」：谁被置顶 / 谁被顶下来 / 有没有歌单块 */
  async function probeSongRows() {
    try {
      if (typeof sb === "undefined" || !sb) return null;
      var r = await muTimeout(sb.from("requests").select("id,user_id,body,status").eq("kind", "song").neq("status", "done").order("created_at", { ascending: true }).limit(80), 5000);
      if (!r || r.error) return null;
      var out = [];
      (r.data || []).forEach(function (row) {
        var o = null; try { o = JSON.parse(row.body || "{}"); } catch (e) {}
        if (!o || !o.t) return;
        out.push({ rid: String(row.id), t: o.t, uid: String(row.user_id || o.uid || ""), pinAt: num(o.pinAt), dispAt: num(o.dispAt) || num(o.bumpAt), blk: o.type === "plblock" });
      });
      return out;
    } catch (e) { return null; }
  }

  /* 插入一首「被顶下来的歌」到点歌台：dispAt 让它排在置顶之后第一位 */
  async function mInsertDispSong(song) {
    if (!song || !song.t) return;
    var tmpId = "tmp-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
    var it = Object.assign({}, mCompact(song), { _reqId: tmpId, _uid: me && me.id, by: song.by || (me && me.username), dispAt: nowMs(), _pending: true });
    muQ = (Array.isArray(muQ) ? muQ : []).concat([it]);
    mSortQ(); paintQueue();
    try {
      var r = await muTimeout(sb.from("requests").insert({ user_id: me.id, kind: "song", body: JSON.stringify(songBody(it)), status: "open" }).select("id"), 9000);
      if (r && r.error) throw r.error;
      var rid = (r && r.data && r.data[0] && r.data[0].id) || 0;
      if (rid) {
        var cur = findQ(tmpId);
        if (cur) { cur._reqId = rid; cur._pending = false; }
        mSortQ(); paintQueue();
      }
    } catch (e) {}
  }

  /* ⬆ 顶歌（音乐 v74）：把正在放的顶下来，自己立刻开播；被顶下来的那首放到置顶之后第一位（歌单块只挪当前那一首，歌单接着往下放） */
  function ktvBump(rid) {
    rid = String(rid || "");
    if (!rid) return;
    if (!meId()) return toast("请先登录");
    var x = findQ(rid);
    if (!x) return toast("这首歌已经不在点歌台了");
    var curId = curIdNow();
    if (rid === curId) return toast("⏳ 这首正在放，不用顶它");
    var tName = mTitleOf(x);
    var stamp = nowMs();
    var cur = curId ? findQ(curId) : null;
    var displacedName = "", displacedUid = "";
    if (cur && cur !== x) {
      displacedUid = cur._uid || "";
      if (mBlock(cur)) {
        var s = cur.songs[mBlockIdx(cur)];
        displacedName = (s && s.t) || "";
        if (s) mInsertDispSong(Object.assign({}, s, { by: cur.by }));
        cur.idx = mBlockIdx(cur) + 1;
        cur.pinAt = 0; cur.dispAt = 0;
        if (cur.idx >= cur.songs.length) {
          try { muDoneIds.add(String(cur._reqId)); } catch (e) {}
          muQ = (muQ || []).filter(function (o) { return o !== cur; });
          if (isRid(cur._reqId)) { try { muMarkDoneServer(cur._reqId, null); } catch (e) {} }
        } else {
          writeSongRow(cur);
        }
      } else {
        displacedName = cur.t || "";
        cur.dispAt = stamp; cur.pinAt = 0; cur.bumpAt = 0;
        writeSongRow(cur);
      }
    } else if (!cur) {
      // 正在放的东西不在队列里（「上次听到」/搜索直接播/别人带听）→ 把正在放的那首也塞回队首
      var lv = musicLiveNow();
      var sg = lv && lv.song ? lv.song : null;
      if (sg && sg.t && (typeof muAudio !== "undefined" && muAudio)) {
        displacedName = sg.t;
        displacedUid = (lv && lv.uid) || "";
        mInsertDispSong(Object.assign({}, sg, { by: lv.by || "" }));
      }
    }
    // x 立刻开播：从队列优先级里摘出来
    x.pinAt = 0; x.dispAt = 0; x.bumpAt = 0;
    if (mBlock(x)) x.idx = mBlockIdx(x);
    var playIt = mPlayable(x);
    if (!playIt) return toast("这个歌单里没有可播的歌了");
    muCurReqId = x._reqId;
    mSortQ();
    muI = muQ.indexOf(x);
    paintQueue();
    try { muPlayItem(playIt, -1); } catch (e) {}
    if (isRid(x._reqId)) writeSongRow(x);
    publishIfLead();
    V63.bump++;
    if (displacedName) toast("已顶歌：正在放《" + tName + "》；被顶的《" + displacedName + "》已排到队首");
    else toast("已顶歌：正在放《" + tName + "》");
    if (displacedUid && displacedName) ktvNotify(displacedUid, "ktv_bump", "顶歌：你点的《" + displacedName + "》被《" + tName + "》顶下来，已排到队首（置顶之后）", "music");
    try { muQueue(); } catch (e) {}
  }

  /* 📌 置顶（音乐） */
  function ktvPin(rid) {
    rid = String(rid || "");
    if (!rid) return;
    if (!meId()) return toast("请先登录");
    var x = findQ(rid);
    if (!x) return;
    if (rid === curIdNow()) return toast("⏳ 这首正在放，不用置顶");
    if (mPinned(x)) return toast("《" + mTitleOf(x) + "》已经置顶了");
    x.pinAt = nowMs(); x.bumpAt = 0;
    mSortQ(); paintQueue(); publishIfLead();
    toast("已置顶：《" + mTitleOf(x) + "》排最前，不会被别人顶掉");
    ktvNotify(x._uid, "ktv_pin", "置顶：你点的《" + mTitleOf(x) + "》被置顶了，排在队列最前、不会被顶掉", "music");
    writeSongRow(x).then(function (ok) {
      if (!ok) { toast("置顶没同步上，正在刷新点歌台…"); try { muQueue(); } catch (e) {} }
      else { try { muQueue(); } catch (e) {} }
    });
  }
  function ktvUnpin(rid) {
    rid = String(rid || "");
    if (!rid) return;
    var x = findQ(rid);
    if (!x) return;
    var t = mTitleOf(x);
    x.pinAt = 0;
    mSortQ(); paintQueue(); publishIfLead();
    toast("已取消置顶：《" + t + "》回到普通队列");
    writeSongRow(x).then(function (ok) {
      if (!ok) { toast("取消置顶没同步上，正在刷新点歌台…"); try { muQueue(); } catch (e) {} }
      else { try { muQueue(); } catch (e) {} }
    });
  }

  /* ✕ 移除歌单块：整张歌单从点歌台移除；如果正在放的就是它 → 停播，队列里还有别的歌就接下一首 */
  function ktvRemoveBlock(rid) {
    rid = String(rid || "");
    if (!rid) return;
    if (!meId()) return toast("请先登录");
    var x = findQ(rid);
    if (!x) return;
    var nm = x.name || "歌单";
    var wasCur = (rid === curIdNow());
    try { muDoneIds.add(rid); } catch (e) {}
    muQ = (muQ || []).filter(function (o) { return String(o._reqId) !== rid; });
    if (String(muCurReqId) === rid) muCurReqId = 0;
    if (wasCur) {
      try { hideAudioBar(); } catch (e) {}
      try { if (typeof muBiliStageActive === "function" && muBiliStageActive()) muCloseStage(); } catch (e) {}
      try { if (muAudioRole === "lead") muLiveEndLocal(0); } catch (e) {}
    }
    mSortQ(); paintQueue();
    if (isRid(rid)) { try { if (typeof muMarkDoneServer === "function") muMarkDoneServer(rid, null); } catch (e) {} }
    if (wasCur && muQ && muQ.length) {
      var nx = muQ[0], np = mPlayable(nx);
      if (nx && np) { muCurReqId = nx._reqId; muI = 0; try { muPlayItem(np, 0); } catch (e) {} }
    } else publishIfLead();
    toast((wasCur ? "已移除歌单《" + nm + "》并停止播放" : "已从点歌台移除歌单《" + nm + "》"));
    try { muQueue(); } catch (e) {}
  }

  /* 歌单块推进到下一首（放完 / 切歌 / 被顶）；放完了自动把整块移出队列并标记 done */
  function mAdvanceBlock(x) {
    x.idx = mBlockIdx(x) + 1;
    x.pinAt = 0; x.dispAt = 0; x.bumpAt = 0;
    if (x.idx >= x.songs.length) {
      try { muDoneIds.add(String(x._reqId)); } catch (e) {}
      muQ = (muQ || []).filter(function (o) { return o !== x; });
      if (isRid(x._reqId)) { try { muMarkDoneServer(x._reqId, null); } catch (e) {} }
      return false;
    }
    writeSongRow(x);
    return true;
  }

  /* ================= 2. 接管音乐端函数 ================= */
  var _muAdd = window.muAdd, _muNext = window.muNext, _muQueue = window.muQueue, _muAdvance = window.muAdvanceQueueAfterFinish;
  var _muRoomKey = window.muRoomKey, _muPaintRoom = window.muPaintRoom;

  window.muQueuePaint = paintQueue;
  /* v63：不再按直播状态里的 qids 裁剪本地点歌台——队列只认服务端 requests（muQueue），避免并发点歌时把别人刚点的歌从视图里裁掉 */
  window.muSyncQFromLive = function () {};
  window.muMarkPlaying = function () {
    try { paintQueue(); } catch (e) {}
    try { if (typeof muPaintNowBar === "function") muPaintNowBar(); } catch (e) {}
  };

  window.muQueue = async function () {
    var r;
    try { r = await _muQueue.apply(this, arguments); } catch (e) { return; }
    try {
      var host = document.getElementById("muQ2");
      if (host && /读取点歌台失败/.test(host.innerHTML || "")) {
        lastQHtml = "";
        try { if (!host.querySelector(".v63-ktv-hint")) host.innerHTML += musicHintHtml(); } catch (e) {}
        return r;
      }
      // 歌单块刚刚推进过的进度，别被迟到的旧轮询结果倒回去
      var list = Array.isArray(muQ) ? muQ : [];
      for (var i = 0; i < list.length; i++) {
        var it = list[i];
        if (!mBlock(it)) continue;
        var loc = mBlkLocal[String(it._reqId)];
        if (loc && loc.idx > it.idx && Date.now() - loc.at < 180000) it.idx = loc.idx;
      }
      mSortQ(); paintQueue();
    } catch (e) {}
    return r;
  };

  /* 把「服务端行」按 KTV 顺序排好：置顶(新→旧) → 被顶下来的(新→旧) → 普通(点歌先后) */
  function sortRowsKtv(rows) {
    var pins = [], disp = [], rest = [];
    (rows || []).forEach(function (r) {
      if (r.pinAt) pins.push(r);
      else if (r.dispAt) disp.push(r);
      else rest.push(r);
    });
    pins.sort(function (a, b) { return b.pinAt - a.pinAt; });
    disp.sort(function (a, b) { return b.dispAt - a.dispAt; });
    return pins.concat(disp, rest);
  }

  /* 🎵 歌单「播放全部」/ 点歌单里某一首：把整张歌单作为一个「歌单块」放进点歌台，记着播到第几首 */
  window["muPlayList"] = async function (pl, start) {
    if (!pl || !pl.songs || !pl.songs.length) return toast("歌单里还没有歌");
    if (!meId()) return toast("请先登录");
    var songs = [];
    pl.songs.forEach(function (s) { var c = mCompact(s); if (c && c.t) songs.push(c); });
    if (!songs.length) return toast("歌单里还没有歌");
    var st = Math.max(0, Math.min(songs.length - 1, parseInt(start, 10) || 0));
    var nm = pl.name || "歌单";
    var tmpId = "tmp-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
    var block = { _reqId: tmpId, _uid: me && me.id, by: me && me.username, type: "plblock", name: nm, t: nm, songs: songs, idx: st, pinAt: 0, dispAt: 0, _pending: true };
    muQ = (Array.isArray(muQ) ? muQ : []).concat([block]);
    mSortQ(); paintQueue();
    var busy = isBusy();
    if (!busy) {
      var pr = await probeLive();
      if (pr && pr.live) busy = true;
      busy = busy || isBusy();
    }
    if (busy) {
      var pos = 1, k;
      for (k = 0; k < muQ.length; k++) { if (String(muQ[k]._reqId) === tmpId) break; if (String(muQ[k]._reqId) !== curIdNow()) pos++; }
      var ahead = Math.max(0, pos - 1);
      toast("🎵 歌单《" + nm + "》已整张放进点歌台" + (ahead > 0 ? "，排在第 " + pos + " 位（前面 " + ahead + " 项）" : "，下一项就轮到"));
    }
    var rid = 0;
    for (var attempt = 0; attempt < 2 && !rid; attempt++) {
      try {
        var r = await muTimeout(sb.from("requests").insert({ user_id: me.id, kind: "song", body: JSON.stringify(songBody(block)), status: "open" }).select("id"), 12000);
        if (r && r.error) throw r.error;
        rid = (r && r.data && r.data[0] && r.data[0].id) || 0;
      } catch (e) { if (attempt === 0) await new Promise(function (res) { setTimeout(res, 600); }); }
    }
    if (rid) {
      block._reqId = rid;
      if (String(muCurReqId) === tmpId) muCurReqId = rid;
      setTimeout(function () { try { block._pending = false; } catch (e) {} }, 2500);
      mSortQ(); paintQueue(); publishIfLead();
      try { muQueue(); } catch (e) {}
    } else {
      paintQueue();
      toast("歌单只在本地放进点歌台（服务器没同步上），稍后会自动重试");
    }
    if (!busy) {
      // 并发仲裁：稍等让同一瞬间别人点的歌也落库，空闲就按 KTV 顺序从头开播
      await new Promise(function (res) { setTimeout(res, 220); });
      var lv = await probeLive();
      var stillIdle = !(lv && lv.live) && !isBusy() && !cinemaLiveNow();
      if (stillIdle) {
        mSortQ();
        var head = (muQ && muQ.length) ? muQ[0] : null;
        var hp = head ? mPlayable(head) : null;
        if (head && hp) {
          muI = 0; muCurReqId = head._reqId;
          try { muPlayItem(hp, 0); } catch (e) {}
          if (head === block) toast("▶ 没人在放歌，开始播放歌单《" + nm + "》（第 " + (st + 1) + "/" + songs.length + " 首）");
        }
      }
    }
  };

  window.muAdd = async function (item, btn) {
    if (!item) return;
    if (!meId()) return toast("请先登录");
    if (btn) { btn.disabled = true; btn.textContent = "…"; }
    var payload = { kind: item.kind, id: item.id, bv: item.bv || "", page: item.page || 1, t: item.t, a: item.a, art: item.art, url: item.url, by: me && me.username };
    var tmpId = "tmp-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
    var qItem = Object.assign({}, item, { _reqId: tmpId, _uid: me && me.id, by: me && me.username, _pending: true });
    muQ = (Array.isArray(muQ) ? muQ : []).filter(function (x) { return String(x._reqId) !== tmpId; });
    muQ.push(qItem);
    mSortQ();
    paintQueue();
    // 先乐观排队（瞬发），再确认「现在到底有没有人在放」：本机已知 → 直接排队；本机看起来空闲 → 问服务端，避免刚有人开播还没轮询到就误开播打断别人
    var busy = isBusy();
    if (!busy) {
      var pr = await probeLive();
      if (pr && pr.live) busy = true;
      busy = busy || isBusy();
    }
    var cinema = !busy ? null : cinemaLiveNow();
    var tryStartIdle = !busy;
    if (!busy) {
      toast("🎤 点歌台没人在放，《" + (item.t || "这首") + "》直接开播…");
    } else {
      var pos = 1, k;
      for (k = 0; k < muQ.length; k++) { if (String(muQ[k]._reqId) === tmpId) break; if (String(muQ[k]._reqId) !== curIdNow()) pos++; }
      var ahead = Math.max(0, pos - 1);
      if (cinema) toast("🎬 放映厅正在放《" + (cinema.t || "视频") + "》，已点歌排队（前面 " + ahead + " 首），放完到点歌台点「▶ 从头连播」接着听");
      else toast("🎤 已点歌：《" + (item.t || "这首歌") + "》" + (ahead > 0 ? "排在第 " + pos + " 位（前面 " + ahead + " 首）" : "下一首就轮到") + "，不会打断正在放的歌");
    }
    publishIfLead();
    if (btn) { btn.disabled = false; btn.textContent = (btn.id === "muLinkGo") ? "点歌" : "✓ 已点"; }
    try {
      var r = await muTimeout(sb.from("requests").insert({ user_id: me.id, kind: "song", body: JSON.stringify(payload), status: "open" }).select("id"), 9000);
      if (r && r.error) throw r.error;
      var rid = (r && r.data && r.data[0] && r.data[0].id) || 0;
      if (rid) {
        var cur = findQ(tmpId);
        if (cur) { cur._reqId = rid; cur._pending = true; setTimeout(function () { try { cur._pending = false; } catch (e) {} }, 2500); }
        if (String(muCurReqId) === tmpId) muCurReqId = rid;
        mSortQ(); paintQueue(); publishIfLead();
      }
      muQueue();
      if (rid && tryStartIdle) {
        // 并发点歌仲裁：稍等一下让同一瞬间别人点的歌也落库，再按 KTV 顺序看谁是队首 —— 只有队首（最早/被置顶/被顶）才开播，其余安心排队
        await new Promise(function (res) { setTimeout(res, 220); });
        var rows = await probeSongRows();
        var lv = await probeLive();
        var stillIdle = !(lv && lv.live) && !isBusy() && !cinemaLiveNow();
        if (stillIdle) {
          var head = rows ? sortRowsKtv(rows)[0] : null;
          if (!head || head.rid === String(rid)) {
            var h = findQ(rid) || qItem;
            var hi = muQ.indexOf(h);
            if (hi < 0) { muQ.push(h); hi = muQ.length - 1; }
            try { muI = hi; muPlayItem(mPlayable(h), hi); } catch (e) {}
            if (h.t === item.t) toast("🎤 点歌台没人在放，已开播");
          } else {
            toast("🎤 已点歌：《" + (item.t || "这首歌") + "》前面还有《" + (head.t || "另一首") + "》，排队等它先放，不会打断");
          }
        }
      }
    } catch (e) {
      var cur2 = findQ(tmpId);
      if (cur2) cur2._pending = false;
      paintQueue();
      toast("点歌没同步到服务器（本机先保留），稍后会自动对齐");
    }
    try { if (onMusicTab() && muView === "rank") muRankFetch(false); } catch (e) {}
  };

  /* 切歌 / 下一首：永远取「队列里（按新顺序）第一位不是当前正在播的那项」；当前是歌单块 → 先把进度推到下一首 */
  window.muNext = function () {
    mSortQ();
    var list = Array.isArray(muQ) ? muQ : [];
    var cid = curIdNow();
    var cur = cid ? findQ(cid) : null;
    if (cur && mBlock(cur)) {
      mAdvanceBlock(cur);
      mSortQ();
      cid = "";   // 歌单块推进后，块本身（新进度）或置顶/被顶的都可以当下一项
      if (cur && muQ.indexOf(cur) >= 0 && mBlock(cur)) {
        // 它自己就是块刚推进的那项：优先直接继续放它的下一首（除非有置顶/被顶的排在前面）
      }
    }
    var n = -1;
    for (var i = 0; i < list.length; i++) {
      if (cid && String(list[i]._reqId) === cid) continue;
      if (mBlock(list[i]) && mBlockIdx(list[i]) >= list[i].songs.length) continue;
      n = i; break;
    }
    if (n < 0) { toast("点歌台没有下一首了"); return false; }
    var it = mPlayable(list[n]);
    if (!it) { toast("这项里没有可播的歌"); return false; }
    muI = n;
    muCurReqId = list[n]._reqId;
    paintQueue();
    muPlayItem(it, n);
    return true;
  };

  /* 一首歌放完：普通歌移出队列并标 done；歌单块不删行，进度 +1（放完最后一句就整块移除），接着放队列第一位（新 KTV 顺序） */
  window.muAdvanceQueueAfterFinish = function (rid, song, autoNext) {
    var ridKey = String(rid);
    var idx = -1, i, list = muQ || [];
    for (i = 0; i < list.length; i++) { if (String(list[i]._reqId) === ridKey) { idx = i; break; } }
    if (idx < 0) {
      var ck = (typeof muCurReqId !== "undefined" && muCurReqId) ? String(muCurReqId) : "";
      if (ck) { for (i = 0; i < list.length; i++) { if (String(list[i]._reqId) === ck) { idx = i; break; } } }
      if (idx < 0 && song && song.t) { for (i = 0; i < list.length; i++) { if (!mBlock(list[i]) && list[i].t === song.t) { idx = i; break; } } }
      if (idx >= 0) ridKey = String(list[idx]._reqId);
    }
    var cur = idx >= 0 ? list[idx] : null;
    if (cur && mBlock(cur)) {
      // 歌单块：不在这就标 done（块还要继续放后面的歌），只在进度推进/整块放完时由 mAdvanceBlock 处理
      mAdvanceBlock(cur);
    } else {
      var firstDone = false;
      try { firstDone = !muDoneIds.has(ridKey); muDoneIds.add(ridKey); } catch (e) {}
      if (firstDone) { try { muStatBump(song); } catch (e) {} }
      if (idx >= 0) muQ.splice(idx, 1);
      if (firstDone && isRid(ridKey)) { try { muMarkDoneServer(rid, null); } catch (e) {} }
    }
    mSortQ();
    var nextItem = (autoNext && muQ && muQ.length) ? muQ[0] : null;
    var playIt = nextItem ? mPlayable(nextItem) : null;
    if (nextItem && playIt) {
      muI = 0;
      muCurReqId = nextItem._reqId;
      paintQueue();
      muPlayItem(playIt, 0);
      return true;
    }
    muI = -1; muCurReqId = 0;
    paintQueue();
    return false;
  };

  /* 一起听房间「接下来」列表：点一行 = 顶歌（立刻播它） */
  window.muRoomKey = function () {
    var k = "";
    try { k = _muRoomKey.apply(this, arguments); } catch (e) { k = ""; }
    try {
      var list = (muQ || []).slice(0, 10);
      k += "#" + list.map(function (x) { return String(x._reqId || "") + ":" + (x.pinAt ? "p" : "") + (x.dispAt ? "d" : "") + (mBlock(x) ? ("b" + mBlockIdx(x) + "/" + x.songs.length) : ""); }).join(",");
    } catch (e) {}
    return k;
  };
  function enhanceRoomQueue() {
    var box = document.getElementById("muRoomBox");
    if (!box) return;
    box.querySelectorAll(".mu-room-qrow[data-mu-qi]").forEach(function (b) {
      var i = Number(b.getAttribute("data-mu-qi")) || 0;
      var it = (muQ || [])[i];
      if (!it) return;
      if ((it.pinAt || it.dispAt || mBlock(it)) && !b.querySelector(".v63-tag")) {
        var tg = document.createElement("span");
        tg.className = "v63-tag " + (it.pinAt ? "pin" : it.dispAt ? "bump" : "que");
        tg.textContent = it.pinAt ? "置顶" : it.dispAt ? "被顶下来" : "歌单";
        b.insertBefore(tg, b.firstChild);
      }
      b.onclick = function () {
        if (String(it._reqId) === curIdNow()) return toast("⏳ 这首正在放");
        ktvBump(String(it._reqId));
      };
    });
  }
  window.muPaintRoom = function () {
    var r = null;
    try { r = _muPaintRoom.apply(this, arguments); } catch (e) {}
    try { enhanceRoomQueue(); } catch (e) {}
    return r;
  };

  /* 点歌台队列 2.5s 轻轮询：别人的点歌 / 顶歌 / 置顶 / 歌单块进度能很快看到（仅在音乐页、页面可见时） */
  var qPollT = null;
  function qPollStart() {
    if (qPollT) return;
    qPollT = setInterval(function () {
      try {
        if (!meId() || document.hidden) return;
        if (typeof onMusicTab !== "function" || !onMusicTab()) return;
        if (!document.getElementById("muQ2") && !document.getElementById("muRoomBox")) return;
        if (typeof muQueue === "function") muQueue();
      } catch (e) {}
    }, 2500);
  }
  qPollStart();

  /* ================= 3. 放映厅（B 站视频）：KTV 点播 ================= */
  var _ciPaintSlots = window.ciPaintListSlots, _ciEndShow = window.ciEndShow, _ciNextItem = window.ciNextItem;
  var _ciLobbyGo = window.ciLobbyGo, _ciPaintSideList = window.ciPaintSideList, _ciAutoNextOn = window.ciAutoNextOn;
  var xz63SuppressAuto = false;

  /* 原版 ciListFetch 只解析 bv/page/t/a/cover/dur/by/at，会把 pinAt/bumpAt/queueAt 丢掉 →
     这里单独维护一份「服务端 KTV 元数据 map + 本机待确认覆盖」，每次片单刷新/轮询后重新贴回 ciList 条目 */
  var ciKtvSrv = {}, ciKtvPend = {}, ciKtvSyncAt = 0, ciKtvApplying = false;
  function ciKtvZeros() { return { pinAt: 0, bumpAt: 0, queueAt: 0 }; }
  function ciKtvApply() {
    var list = (typeof ciList !== "undefined" && Array.isArray(ciList)) ? ciList : [];
    list.forEach(function (x) {
      var r = String(x.rid);
      var s = ciKtvPend[r] || ciKtvSrv[r] || null;
      x.pinAt = num(s && s.pinAt); x.bumpAt = num(s && s.bumpAt); x.queueAt = num(s && s.queueAt);
    });
    kSortCi();
  }
  function ciKtvSet(x, patch) {
    var r = String(x.rid);
    var nx = Object.assign({ pinAt: num(x.pinAt), bumpAt: num(x.bumpAt), queueAt: num(x.queueAt) }, patch);
    ciKtvPend[r] = { pinAt: num(nx.pinAt), bumpAt: num(nx.bumpAt), queueAt: num(nx.queueAt), at: nowMs() };
    x.pinAt = num(nx.pinAt); x.bumpAt = num(nx.bumpAt); x.queueAt = num(nx.queueAt);
  }
  async function probeCiRows() {
    try {
      if (typeof sb === "undefined" || !sb) return null;
      var r = await muTimeout(sb.from("requests").select("id,user_id,body").eq("kind", CI_ITEM_KIND).limit(300), 6000);
      if (!r || r.error) return null;
      var out = [];
      (r.data || []).forEach(function (row) {
        var o = null; try { o = JSON.parse(row.body || "{}"); } catch (e) {}
        if (!o || !o.bv) return;
        out.push({ rid: String(row.id), bv: o.bv, page: Math.max(1, parseInt(o.page, 10) || 1), t: o.t || ("B站视频 · " + o.bv), uid: String(row.user_id || o.uid || ""), pinAt: num(o.pinAt), bumpAt: num(o.bumpAt), queueAt: num(o.queueAt) });
      });
      return out;
    } catch (e) { return null; }
  }
  async function ciKtvSync(force) {
    if (!force && nowMs() - ciKtvSyncAt < 1100) return false;
    ciKtvSyncAt = nowMs();
    var srv = await probeCiRows();
    if (!srv) return false;
    var map = {};
    srv.forEach(function (r) { map[r.rid] = { pinAt: r.pinAt, bumpAt: r.bumpAt, queueAt: r.queueAt }; });
    ciKtvSrv = map;
    Object.keys(ciKtvPend).forEach(function (rid) {
      var pd = ciKtvPend[rid], sv = map[rid];
      if (!sv || (sv.pinAt === pd.pinAt && sv.bumpAt === pd.bumpAt && sv.queueAt === pd.queueAt) || nowMs() - pd.at > 8000) delete ciKtvPend[rid];
    });
    ciKtvApply();
    return true;
  }

  (function () {
    var _f = window.ciListFetch;
    if (typeof _f !== "function") return;
    window.ciListFetch = async function () {
      var r = await _f.apply(this, arguments);
      try {
        if (!ciKtvApplying) { ciKtvApplying = true; ciKtvApply(); }
      } catch (e) {} finally { ciKtvApplying = false; }
      try {
        var ok = await ciKtvSync();
        if (ok) { kSortCi(); try { _ciPaintSlots.call(window); } catch (e) {} try { ensureCiHint(); } catch (e) {} }
      } catch (e) {}
      return r;
    };
  })();

  function cKey(x) { return String(x && x.bv || "") + "|" + (Number(x && x.page) || 1); }
  function isShowing(x) {
    var live = cinemaLiveNow();
    return !!(live && x && live.bv === x.bv && (Number(live.page) || 1) === (Number(x.page) || 1));
  }
  function kSortCi() {
    var list;
    try { list = (typeof ciList !== "undefined" && Array.isArray(ciList)) ? ciList : null; } catch (e) { list = null; }
    if (!list || !list.length) return;
    var topBump = null, i, x;
    for (i = 0; i < list.length; i++) {
      x = list[i];
      if (x && x.bumpAt && !x.pinAt && (!topBump || num(x.bumpAt) > num(topBump.bumpAt))) topBump = x;
    }
    for (i = 0; i < list.length; i++) { x = list[i]; if (x && x.bumpAt && !x.pinAt && x !== topBump) x.bumpAt = 0; }
    if (list.length < 2) return;
    var order = new Map();
    for (i = 0; i < list.length; i++) order.set(list[i], i);
    list.sort(function (a, b) {
      function rnd(v) { return v.pinAt ? 0 : (v === topBump ? 1 : (v.queueAt ? 2 : 3)); }
      var ra = rnd(a), rb = rnd(b);
      if (ra !== rb) return ra - rb;
      if (ra === 0) return num(b.pinAt) - num(a.pinAt);       // 最新置顶最前
      if (ra === 2) return num(a.queueAt) - num(b.queueAt);   // 先点播的先放
      if (ra === 3) return (order.get(a) || 0) - (order.get(b) || 0);
      return 0;
    });
  }
  /* 下一部候选：按 KTV 顺序（置顶 → 顶歌位 → 已点播 → 无）取第一首，排除正在放的 */
  function kCiQueueCandidate(excludeKey) {
    kSortCi();
    var list = (typeof ciList !== "undefined" && Array.isArray(ciList)) ? ciList : [];
    for (var i = 0; i < list.length; i++) {
      var x = list[i];
      if (!x || !x.bv) continue;
      if (excludeKey && cKey(x) === excludeKey) continue;
      if (x.pinAt || x.bumpAt || x.queueAt) return x;
    }
    return null;
  }
  function ciWriteRow(x) {
    return (async function () {
      if (!me || !x || !x.rid || String(x.rid).indexOf("local-") === 0) return true;
      try {
        var payload = { bv: x.bv, page: x.page || 1, t: x.t, a: x.a || "哔哩哔哩", cover: x.cover || "", dur: x.dur || 0, by: x.by || (me && me.username) || "某成员", uid: x.uid || String(me.id), at: x.at || Date.now() };
        if (x.pinAt) payload.pinAt = num(x.pinAt);
        if (x.bumpAt) payload.bumpAt = num(x.bumpAt);
        if (x.queueAt) payload.queueAt = num(x.queueAt);
        var r = await muTimeout(sb.from("requests").update({ body: JSON.stringify(payload) }).eq("id", x.rid).eq("kind", CI_ITEM_KIND), 9000);
        if (r && r.error) throw r.error;
        return true;
      } catch (e) { return false; }
    })();
  }
  function findCi(rid) {
    var list = (typeof ciList !== "undefined" && Array.isArray(ciList)) ? ciList : [];
    for (var i = 0; i < list.length; i++) { if (String(list[i].rid) === String(rid)) return list[i]; }
    return null;
  }
  function ensureCiHint() {
    try {
      if (!meId()) return;
      var lobby = document.getElementById("ciLobbyList");
      if (lobby && lobby.parentNode && !document.getElementById("xz63CiHint")) {
        var d = document.createElement("div");
        d.id = "xz63CiHint"; d.className = "v63-ktv-hint";
        d.innerHTML = '<b>KTV 点播规则</b>：点播只排队，不会打断正在放映的 · <b>顶歌</b> = 下一部放它（原来在顶歌位的会被顶掉、直接从片单清除）· <b>置顶</b> = 排最前、不会被顶掉 · 放完自动按顺序接播下一部';
        lobby.parentNode.insertBefore(d, lobby);
      }
    } catch (e) {}
  }

  window.ciListCardHtml = function (x) {
    var cover = x.cover ? `<img src="${esc(x.cover)}" width="320" height="180" loading="lazy" referrerpolicy="no-referrer" alt="${esc(x.t)}" onerror="this.style.display='none'">` : "";
    var dur = (typeof ciFmtDur === "function") ? ciFmtDur(x.dur) : "";
    var rid = esc(x.rid);
    var live = cinemaLiveNow();
    var showing = isShowing(x);
    var pinned = !!x.pinAt, bumped = !!x.bumpAt && !pinned, queued = !!x.queueAt && !pinned && !bumped;
    var badge = "";
    if (showing) badge = `<span class="v63-tag now">▶ 正在放映</span>`;
    else if (pinned) badge = `<span class="v63-tag pin">置顶</span>`;
    else if (bumped) badge = `<span class="v63-tag bump">顶歌位 · 下一部</span>`;
    else if (queued) badge = `<span class="v63-tag que">⏳ 已点播 · 等待</span>`;
    var mainBtn;
    if (showing) mainBtn = `<button type="button" class="ci-play-item v63-dis" disabled title="正在放映">放映中…</button>`;
    else if (queued) mainBtn = `<button type="button" class="ci-play-item v63-que" data-rid="${rid}" title="已点播，正在排队">已点播</button>`;
    else mainBtn = `<button type="button" class="ci-play-item" data-rid="${rid}" title="${live ? "点播：排队等当前放映结束，不打断" : "点播：现在没人放映，直接开场"}">▶ 点播</button>`;
    var ktvRow = "";
    if (!showing) {
      if (pinned) ktvRow += `<button type="button" class="v63-cbtn unpin" data-xz63-ci-unpin="${rid}" title="取消置顶：回到点播队列尾部">取消置顶</button>`;
      else {
        ktvRow += `<button type="button" class="v63-cbtn bump" data-xz63-ci-bump="${rid}" title="顶歌：下一部放它，原来顶歌位那部会被顶掉并从片单清除">顶歌</button>`;
        ktvRow += `<button type="button" class="v63-cbtn pin" data-xz63-ci-pin="${rid}" title="置顶：排最前，不会被别人顶掉">置顶</button>`;
      }
    }
    var cls = "ci-card v63-ci" + (pinned ? " is-pin" : bumped ? " is-bump" : queued ? " is-que" : "");
    return `<div class="${cls}" data-rid="${rid}">
    <div class="ci-cover" style="${x.cover ? "" : ((typeof ciPosterStyle === "function") ? ciPosterStyle(x.bv) : "")}">${cover}<span>${x.cover ? "" : "🎬"}</span><b>${dur ? esc(dur) : ((x.page || 1) > 1 ? "P" + (x.page || 1) : "B站")}</b>${badge}</div>
    <div class="ci-card-t"><b title="${esc(x.t)}">${esc(x.t)}</b><span>${esc(x.by || "某成员")} 添加${x.at ? " · " + esc((typeof ciDate === "function") ? ciDate(x.at) : "") : ""} · ${esc(String(x.bv))}</span></div>
    <div class="ci-card-act">${mainBtn}<button type="button" class="ci-fav-btn" data-fav-add="${rid}" title="收藏（抓取封面标题）">☆</button><button type="button" class="ci-del-item" data-rid="${rid}" title="从片单删除（所有人可删）">✕</button></div>
    ${ktvRow ? `<div class="v63-ci-row">${ktvRow}</div>` : ""}
  </div>`;
  };

  window.ciBindListActions = function (root) {
    if (!root) return;
    root.querySelectorAll(".ci-play-item").forEach(function (b) {
      b.onclick = function () {
        if (b.disabled) return;
        var it = findCi(b.dataset.rid);
        if (it) kCiPlay(it);
      };
    });
    root.querySelectorAll("[data-fav-add]").forEach(function (b) {
      b.onclick = async function () {
        var it = findCi(b.dataset.favAdd);
        if (!it) return;
        b.disabled = true;
        try { await ciFavAddFromItem(it, {}); } catch (e) {}
        b.disabled = false;
      };
    });
    root.querySelectorAll(".ci-del-item").forEach(function (b) {
      b.onclick = async function () {
        if (b.disabled) return;
        b.disabled = true;
        try { await ciListDel(b.dataset.rid); } catch (e) {}
      };
    });
    root.querySelectorAll("[data-xz63-ci-bump]").forEach(function (b) { b.onclick = function () { kCiBump(b.dataset.xz63CiBump); }; });
    root.querySelectorAll("[data-xz63-ci-pin]").forEach(function (b) { b.onclick = function () { kCiPin(b.dataset.xz63CiPin); }; });
    root.querySelectorAll("[data-xz63-ci-unpin]").forEach(function (b) { b.onclick = function () { kCiUnpin(b.dataset.xz63CiUnpin); }; });
  };

  window.ciPaintListSlots = function () {
    try { if (!ciKtvApplying) ciKtvApply(); } catch (e) {}
    var r = null;
    try { r = _ciPaintSlots.apply(this, arguments); } catch (e) {}
    try { ensureCiHint(); } catch (e) {}
    return r;
  };

  /* 问一下服务端：现在有没有正在进行的放映（本机轮询还没到时，避免误以为空闲而开场打断别人） */
  async function probeCinemaLive() {
    try {
      if (typeof sb === "undefined" || !sb) return null;
      var r = await muTimeout(sb.from("requests").select("id,body,created_at").eq("kind", CI_LIVE_KIND).order("created_at", { ascending: false }).limit(6), 4000);
      if (!r || r.error) return null;
      var best = null;
      (r.data || []).forEach(function (row) { var o = null; try { o = JSON.parse(row.body || "{}"); } catch (e) {} if (!o || !o.sid) return; if (!best || num(o.rev) > num(best.rev)) best = o; });
      if (!best || best.state === "stop") return null;
      if (Date.now() - num(best.at) > 6 * 3600 * 1000) return null;
      return best;
    } catch (e) { return null; }
  }

  /* 点播（原「▶ 开始放映」） */
  function kCiPlay(it) {
    if (!meId()) return toast("请先登录");
    if (!it || !it.bv) return;
    var live = cinemaLiveNow();
    if (!live) {
      // 本机看着空闲 → 再问服务端确认一次；确实空闲才开场，否则按「已有人在放」走点播排队
      (async function () {
        var srvLive = await probeCinemaLive();
        if (srvLive) kCiPlayBusy(it, srvLive, String(srvLive.sid || ""));
        else ciStartShow(it, {});
      })();
      return;
    }
    kCiPlayBusy(it, live, "");
  }
  function kCiPlayBusy(it, live, sidOverride) {
    var liveSid = sidOverride || String(live.sid || "");
    if (live && it && live.bv === it.bv && (Number(live.page) || 1) === (Number(it.page) || 1)) return toast("🎬《" + (it.t || it.bv) + "》正在放映中");
    if (it.pinAt) return toast("📌《" + (it.t || it.bv) + "》已置顶，下一部就放它");
    if (it.bumpAt) return toast("⬆《" + (it.t || it.bv) + "》已在顶歌位，下一部就放它");
    if (it.queueAt) return toast("⏳《" + (it.t || it.bv) + "》已经点播排队了，放完当前这部就轮到它");
    ciKtvSet(it, { queueAt: nowMs(), pinAt: 0, bumpAt: 0 });
    V63.queued++;
    kSortCi(); try { ciPaintListSlots(); } catch (e) {}
    toast("🎬 已点播：《" + (it.t || it.bv) + "》——不会打断正在放的《" + (live.t || "当前视频") + "》，放完自动接着放");
    ciWriteRow(it).then(async function (ok) {
      if (ok) {
        try { ciSend("list", { action: "update", rid: it.rid, bv: it.bv }); } catch (e) {}
        try { await ciKtvSync(true); ciListFetch(true); kSortCi(); _ciPaintSlots.call(window); ensureCiHint(); } catch (e) {}
      }
      else { toast("点播没同步上，正在刷新片单…"); try { ciListFetch(true); } catch (e) {} }
    });
  }

  /* 顶歌（放映厅）：顶到顶歌位，原来顶歌位那部被顶掉 + 从片单清除（以服务端为准，别人刚顶的也认） */
  function kCiBump(rid) {
    rid = String(rid || "");
    var x = findCi(rid);
    if (!x) return;
    if (!meId()) return toast("请先登录");
    if (isShowing(x)) return toast("⏳ 这部正在放映，不用顶它");
    if (x.pinAt) return toast("📌《" + (x.t || x.bv) + "》已经置顶，排在前面，不用再顶");
    if (x.bumpAt) return toast("⬆《" + (x.t || x.bv) + "》已经在顶歌位了，下一部就放它");
    var olds = [];
    (ciList || []).forEach(function (o) { if (o !== x && o.bumpAt && !o.pinAt && !isShowing(o)) olds.push(o); });
    ciKtvSet(x, { bumpAt: nowMs(), pinAt: 0, queueAt: 0 });
    V63.bump++;
    var cleared = [];
    olds.forEach(function (o) { cleared.push({ rid: String(o.rid), bv: o.bv, page: o.page || 1, t: o.t, uid: o.uid || "" }); try { ciListRemoveLocalBy(o, null); } catch (e) {} });
    V63.cleared += olds.length;
    kSortCi(); try { _ciPaintSlots.call(window); } catch (e) {} ensureCiHint();
    if (olds.length) toast("⬆ 已顶歌：《" + (x.t || x.bv) + "》下一部放；《" + (olds[0].t || olds[0].bv) + "》被顶掉，已从片单清除");
    else toast("⬆ 已顶歌：《" + (x.t || x.bv) + "》下一部就放");
    cleared.forEach(function (c) { ktvNotify(c.uid, "ktv_bump", "顶歌：你点播的《" + (c.t || c.bv || "那个视频") + "》被《" + (x.t || x.bv || "别的视频") + "》顶掉，已从片单清除", "cinema"); });
    (async function () {
      // ① 服务端真相：x 是否已被别人置顶 / 已在顶歌位 / 已不在片单；顺便找出服务端上的顶歌位（本地可能没同步到）
      var srv = await probeCiRows();
      if (srv) {
        var meRow = null;
        srv.forEach(function (r) { if (r.rid === rid) meRow = r; });
        if (!meRow || meRow.pinAt || meRow.bumpAt) {
          delete ciKtvPend[rid];
          if (meRow && meRow.pinAt) toast("📌《" + (x.t || x.bv) + "》已经被置顶，不用顶它");
          else toast("⬆《" + (x.t || x.bv) + "》已经在顶歌位了，下一部就放它");
          try { await ciKtvSync(true); kSortCi(); _ciPaintSlots.call(window); ensureCiHint(); } catch (e) {}
          return;
        }
        srv.forEach(function (r) {
          if (r.rid !== rid && !isShowing(r) && r.bumpAt && !r.pinAt && !cleared.some(function (c) { return c.rid === r.rid; })) {
            cleared.push({ rid: r.rid, bv: r.bv, page: r.page, t: r.t, uid: r.uid || "" });
            try { ciListRemoveLocalBy(r, null); } catch (e) {}
            ktvNotify(r.uid, "ktv_bump", "顶歌：你点播的《" + (r.t || r.bv || "那个视频") + "》被《" + (x.t || x.bv || "别的视频") + "》顶掉，已从片单清除", "cinema");
          }
        });
      }
      // ② 写 x 的顶歌位
      var ok = await ciWriteRow(x);
      if (!ok) { toast("顶歌没同步上，正在刷新片单…"); try { ciListFetch(true); } catch (e) {} return; }
      // ③ 被顶掉的软删（下次片单刷新也不会回来）
      cleared.forEach(function (c) { try { ciListSoftDel(c); } catch (e) {} V63.cleared++; });
      try { ciSend("list", { action: "update", rid: x.rid, bv: x.bv }); } catch (e) {}
      // ④ 对账：并发时可能有人更晚顶了另一部（bumpAt 更大）→ 顶歌位只认服务端 bumpAt 最大的那部
      var srv2 = await probeCiRows();
      if (srv2) {
        var top = null;
        srv2.forEach(function (r) { if (!isShowing(r) && r.bumpAt && !r.pinAt && (!top || r.bumpAt > top.bumpAt)) top = r; });
        if (top && top.rid !== rid) {
          try { ciListSoftDel({ rid: rid, bv: x.bv, page: x.page || 1, t: x.t }); } catch (e) {}
          try { ciListRemoveLocalBy(x, null); } catch (e) {}
          delete ciKtvPend[rid];
          ktvNotify(x.uid, "ktv_bump", "顶歌：你点播的《" + (x.t || x.bv || "那个视频") + "》被《" + (top.t || top.bv || "别的视频") + "》顶掉，已从片单清除", "cinema");
          toast("⬆ 你顶的《" + (x.t || x.bv) + "》被《" + (top.t || top.bv) + "》顶掉了，已清除");
        } else {
          srv2.forEach(function (r) {
            if (r.rid !== rid && !isShowing(r) && r.bumpAt && !r.pinAt && !cleared.some(function (c) { return c.rid === r.rid; })) {
              cleared.push({ rid: r.rid, bv: r.bv, page: r.page, t: r.t, uid: r.uid || "" });
              try { ciListSoftDel({ rid: r.rid, bv: r.bv, page: r.page, t: r.t }); } catch (e) {}
              try { ciListRemoveLocalBy(r, null); } catch (e) {}
              ktvNotify(r.uid, "ktv_bump", "顶歌：你点播的《" + (r.t || r.bv || "那个视频") + "》被《" + (x.t || x.bv || "别的视频") + "》顶掉，已从片单清除", "cinema");
            }
          });
        }
      }
      try { await ciKtvSync(true); try { ciListFetch(true); } catch (e) {} kSortCi(); _ciPaintSlots.call(window); ensureCiHint(); } catch (e) {}
    })();
  }
  /* 置顶（放映厅） */
  function kCiPin(rid) {
    var x = findCi(rid);
    if (!x) return;
    if (!meId()) return toast("请先登录");
    if (isShowing(x)) return toast("⏳ 这部正在放映，不用置顶");
    if (x.pinAt) return toast("📌《" + (x.t || x.bv) + "》已经置顶了");
    ciKtvSet(x, { pinAt: nowMs(), bumpAt: 0, queueAt: 0 });
    V63.pin++;
    kSortCi(); try { _ciPaintSlots.call(window); } catch (e) {} ensureCiHint();
    toast("📌 已置顶：《" + (x.t || x.bv) + "》排最前，不会被别人顶掉");
    (async function () {
      var ok = await ciWriteRow(x);
      if (!ok) { toast("置顶没同步上，正在刷新片单…"); try { ciListFetch(true); } catch (e) {} return; }
      ktvNotify(x.uid, "ktv_pin", "置顶：你点播的《" + (x.t || x.bv || "那个视频") + "》被置顶了，排在片单最前、不会被顶掉", "cinema");
      try { ciSend("list", { action: "update", rid: x.rid, bv: x.bv }); } catch (e) {}
      try { await ciKtvSync(true); try { ciListFetch(true); } catch (e) {} kSortCi(); _ciPaintSlots.call(window); ensureCiHint(); } catch (e) {}
    })();
  }
  function kCiUnpin(rid) {
    var x = findCi(rid);
    if (!x) return;
    if (!x.pinAt) return;
    ciKtvSet(x, { pinAt: 0, bumpAt: 0, queueAt: nowMs() });
    kSortCi(); try { _ciPaintSlots.call(window); } catch (e) {} ensureCiHint();
    toast("已取消置顶：《" + (x.t || x.bv) + "》排到点播队列后面");
    (async function () {
      var ok = await ciWriteRow(x);
      if (!ok) { toast("取消置顶没同步上，正在刷新片单…"); try { ciListFetch(true); } catch (e) {} return; }
      try { ciSend("list", { action: "update", rid: x.rid, bv: x.bv }); } catch (e) {}
      try { await ciKtvSync(true); try { ciListFetch(true); } catch (e) {} kSortCi(); _ciPaintSlots.call(window); ensureCiHint(); } catch (e) {}
    })();
  }

  /* 顶/置后要让「片单行 body」的其它字段（封面/时长补抓）也别把 KTV 字段冲掉 */
  window.ciPersistListRow = function (row) { return ciWriteRow(row); };

  /* 自然结束时的自动连播：主持人按 KTV 顺序接下一部（原来的 ciAutoNextOn 兜底仅在没有任何 KTV 候选时生效） */
  window.ciAutoNextOn = function () {
    if (xz63SuppressAuto) return false;
    try { return _ciAutoNextOn.apply(this, arguments); } catch (e) { return false; }
  };
  var xz63EndSyncing = false;
  window.ciEndShow = function (auto) {
    if (auto && xz63EndSyncing) return;            // 正在刷新中，忽略重复的 ended 事件
    if (auto && meId()) {
      var lv0 = null; try { lv0 = cinemaLiveNow(); } catch (e) {}
      if (lv0) {
        xz63EndSyncing = true;
        var fired = false;
        var go = function () { if (fired) return; fired = true; xz63EndSyncing = false; try { xz63EndReal(auto); } catch (e) {} };
        (async function () {
          try {
            await Promise.race([
              (async function () { try { ciListFetch(true); } catch (e) {} await ciKtvSync(true); })(),
              new Promise(function (r) { setTimeout(r, 1500); })
            ]);
          } catch (e) {}
          go();
        })();
        return;
      }
    }
    return xz63EndReal(auto);
  };
  function xz63EndReal(auto) {
    var live = null, wasLead = false, next = null;
    try { live = cinemaLiveNow(); } catch (e) {}
    try { wasLead = !!(meId() && live && (ciRole === "lead" || String(live.ownerUid || live.uid || "") === meId())); } catch (e) {}
    if (auto && live) { try { next = kCiQueueCandidate(cKey(live)); } catch (e) { next = null; } }
    xz63SuppressAuto = !!(auto && next);
    var r = null;
    try { r = _ciEndShow.apply(this, arguments); } finally { xz63SuppressAuto = false; }
    if (auto && next && wasLead) {
      V63.autoNext++;
      setTimeout(function () {
        try {
          if (!meId() || cinemaLiveNow()) return;
          var still = findCi(next.rid);
          if (!still) return;
          toast("⏭ KTV 顺序接播下一部：《" + (still.t || still.bv) + "》" + (still.pinAt ? "（置顶）" : still.bumpAt ? "（顶歌位）" : still.queueAt ? "（已点播）" : ""));
          ciStartShow(still, {});
        } catch (e) {}
      }, 460);
    } else if (auto && !next && wasLead) {
      // 没有 KTV 排队项：沿用原来的「自动连播下一部」偏好（若开）——这里 if 分支里的 next 为 null 时我们返回 false 让原逻辑自己处理更稳妥
    }
    return r;
  }
  /* 注意：若没有 KTV 候选，xz63SuppressAuto=false → 原逻辑里的 ciAutoNextOn() 会照旧生效（用户偏好不变） */

  /* 手动「下一部」：KTV 顺序里的下一首（排除当前正在放的）；先刷新一次，保证别人刚置顶/顶歌的也算数 */
  window.ciNextItem = function () {
    (async function () {
      try {
        await Promise.race([
          (async function () { try { ciListFetch(true); } catch (e) {} await ciKtvSync(true); })(),
          new Promise(function (r) { setTimeout(r, 1500); })
        ]);
      } catch (e) {}
      var cur = null;
      try { cur = cinemaLiveNow(); } catch (e) {}
      if (!cur) return;
      var key = cKey(cur);
      kSortCi();
      var list = ((typeof ciList !== "undefined" && Array.isArray(ciList)) ? ciList : []).filter(function (x) { return x && x.bv && cKey(x) !== key; });
      if (!list.length) { toast("片单里只有这一部，先加点别的吧"); return; }
      var next = list[0];
      toast("⏭ 下一部：《" + (next.t || next.bv) + "》" + (next.pinAt ? "（置顶）" : next.bumpAt ? "（顶歌位）" : next.queueAt ? "（已点播）" : ""));
      ciStartShow(next, {});
    })();
  };

  /* 片单侧栏点击 = 点播（不打断正在放的） */
  window.ciPaintSideList = function () {
    var r = null;
    try { r = _ciPaintSideList.apply(this, arguments); } catch (e) {}
    try {
      var el = document.getElementById("ciSideList");
      if (el) el.querySelectorAll("[data-ci-side]").forEach(function (b) {
        b.onclick = function () {
          var it = findCi(b.dataset.ciSide);
          if (it) kCiPlay(it);
          else { var cur = cinemaLiveNow(); if (cur) toast("当前正在放映：《" + (cur.t || cur.bv) + "》"); }
        };
      });
    } catch (e) {}
    return r;
  };

  /* 放映厅「⚡ 立即放映」：有人放映时改成点播排队 */
  window.ciLobbyGo = async function (mode) {
    if (mode !== "play") return _ciLobbyGo.apply(this, arguments);
    var q = document.getElementById("ciQ"), note = document.getElementById("ciNote");
    var res = ciParseLink(q ? q.value : "", note ? note.value : "");
    if (res && res.error) { toast("🎬 " + res.error); try { ciPreviewPaint(res.error); } catch (e) {} return; }
    var btn = document.getElementById("ciPlayNow"), old = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "接入中…"; }
    var row = null;
    try { row = await ciAddToList(res.item, { silent: true }); } catch (e) {}
    if (btn) { btn.disabled = false; btn.textContent = old || "⚡ 立即放映"; }
    if (row) { if (q) q.value = ""; if (note) note.value = ""; try { ciPreviewPaint(); } catch (e) {} kCiPlay(row); }
  };

  /* ================= 4. 版本标记 ================= */
  if (+(document.documentElement.getAttribute("data-xz-ui") || 0) < 64) document.documentElement.setAttribute("data-xz-ui", "63");
  window.__xzV63 = {
    ver: 74, ktvMusic: true, ktvCinema: true, stats: V63,
    api: {
      isBusy: isBusy, sortQ: mSortQ, bump: ktvBump, pin: ktvPin, unpin: ktvUnpin,
      removeBlock: ktvRemoveBlock, playList: function (pl, st) { return window.muPlayList(pl, st); }, block: mBlock, sortRows: sortRowsKtv,
      ciPlay: kCiPlay, ciBump: kCiBump, ciPin: kCiPin, ciUnpin: kCiUnpin, ciSort: kSortCi, ciNext: kCiQueueCandidate
    }
  };
  try { if (window.XZPatch && XZPatch.list && !XZPatch.list.some(function (p) { return p.name === "ui63"; })) XZPatch.list.push({ name: "ui63", ok: true }); } catch (e) {}
})();