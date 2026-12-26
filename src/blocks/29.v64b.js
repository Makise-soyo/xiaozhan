/* soyorin v64b · PWA（service worker / 添加到主屏幕）+ 轻量回流通知
   —— 新代码统一挂在 window.XZ.pwa / window.XZ.notify 下，不新增全局函数（除了两个给老代码用的钩子：
      window.xzNoticeDecorate、window.xz64AfterRender —— 名字带 xz 前缀，避免和老函数撞名）。
   做完的事：
     1) 注册 sw.js（离线壳 + 静态资源 stale-while-revalidate，见仓库根 sw.js）
     2) 捕获 beforeinstallprompt → 顶栏 📲 按钮 + 首页顶部一条「装到桌面」提示（可关闭）；iOS 给 Safari 加主屏图文指引
     3) 每 40s（页面可见时）拉一次自己的 notices：有新未读 → 系统通知（需授权）+ 站内铃铛照常红点；点通知跳到对应页面
     4) 消息中心面板顶部加一行：开启桌面通知 / 已开启 / 已禁止 的状态与按钮 */
(function () {
  "use strict";

  var XZ = window.XZ = window.XZ || {};
  var LS = "xz64:";
  var POLL_MS = 40000;          /* 兜底轮询：realtime 没连上 / 被墙 / 没开表时的节奏 */
  var RT_BACKUP_MS = 120000;    /* realtime 已订阅：只留一条 2 分钟的慢速对账轮询，防漏事件 */

  function lsGet(k, d) { try { var v = localStorage.getItem(LS + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} }
  function meObj() { try { return (typeof me !== "undefined" && me) ? me : null; } catch (e) { return null; } }
  function meIdStr() { var m = meObj(); return m ? String(m.id) : ""; }
  function say(t) { try { if (typeof toast === "function") toast(t); } catch (e) {} }

  /* ============================================================
     一、Service Worker
     ============================================================ */
  var SW = { supported: !!navigator.serviceWorker, registered: false, reg: null, err: "" };
  var UPD = { shown: false, hadCtrl: false };
  try { UPD.hadCtrl = !!(navigator.serviceWorker && navigator.serviceWorker.controller); } catch (e) {}
  /* 新版本提示条（v70.9）：底部一条安静的小条「有新版本 · 点此刷新」，点一下才刷新，不自动打断正在看的东西 */
  function showUpdateBar() {
    SW.updated = true;
    if (UPD.shown) return;
    UPD.shown = true;
    try {
      var old = document.getElementById("xz64Upd");
      if (old) old.parentNode && old.parentNode.removeChild(old);
      var d = document.createElement("div");
      d.id = "xz64Upd"; d.className = "xz64-upd on"; d.setAttribute("role", "status");
      d.innerHTML = '<span>有新版本</span>' +
        '<button type="button" class="xz64-upd-go" id="xz64UpdGo">点此刷新</button>' +
        '<button type="button" class="xz64-upd-x" id="xz64UpdX" aria-label="暂不刷新">✕</button>';
      document.body.appendChild(d);
      var go = d.querySelector("#xz64UpdGo"), x = d.querySelector("#xz64UpdX");
      if (go) go.onclick = function () { try { location.reload(); } catch (e) {} };
      if (x) x.onclick = function () { UPD.shown = false; try { d.parentNode && d.parentNode.removeChild(d); } catch (e) {} };
    } catch (e) {}
  }
  try {
    navigator.serviceWorker && navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (UPD.hadCtrl) showUpdateBar();   /* 之前已有旧 SW 接管 → 现在换成新的了 */
      else UPD.hadCtrl = true;            /* 第一次安装接管：不提示 */
    });
  } catch (e) {}
  function secureCtx() {
    try {
      if (location.protocol === "https:") return true;
      var h = location.hostname || "";
      return location.protocol === "http:" && /^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$/.test(h);
    } catch (e) { return false; }
  }
  function registerSW() {
    if (!SW.supported || !secureCtx() || SW.reg) return;
    try {
      navigator.serviceWorker.register("sw.js", { scope: "./", updateViaCache: "none" }).then(function (reg) {
        SW.registered = true; SW.reg = reg;
        try {
          reg.addEventListener("updatefound", function () {
            var w = reg.installing;
            if (!w) return;
            w.addEventListener("statechange", function () {
              if (w.state === "installed" && navigator.serviceWorker.controller) { showUpdateBar(); }
            });
          });
        } catch (e) {}
        try { if (reg.waiting) reg.waiting.postMessage("XZ_SKIP_WAITING"); } catch (e) {}
      }, function (e) { SW.err = String((e && e.message) || e || "register failed"); });
    } catch (e) { SW.err = String((e && e.message) || e); }
  }
  try {
    navigator.serviceWorker && navigator.serviceWorker.addEventListener("message", function (e) {
      var d = e.data || {};
      if (d.type === "XZ_NOTIFY_CLICK") { try { if (typeof xzOpenNoticeTarget === "function") xzOpenNoticeTarget(d.target); } catch (er) {} }
    });
  } catch (e) {}

  /* ============================================================
     二、添加到主屏幕
     ============================================================ */
  var INST = { deferred: null, standalone: false, installed: false, dismissed: !!lsGet("installDismissed", false) };
  try { INST.standalone = !!(window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true; } catch (e) {}
  function isIOS() { try { var u = navigator.userAgent || ""; return /iphone|ipad|ipod/i.test(u) || (/Macintosh/i.test(u) && navigator.maxTouchPoints > 1); } catch (e) { return false; } }
  function isSafari() { try { return /Safari\//.test(navigator.userAgent || "") && !/CriOS|FxiOS|EdgiOS|Chrome|Chromium|Android/i.test(navigator.userAgent || ""); } catch (e) { return false; } }

  window.addEventListener("beforeinstallprompt", function (e) {
    try { e.preventDefault(); } catch (er) {}
    INST.deferred = e;
    paintInstall();
  });
  window.addEventListener("appinstalled", function () {
    INST.installed = true; INST.deferred = null; INST.dismissed = true; lsSet("installDismissed", true);
    say("已装到桌面 ✓ 以后从桌面图标打开 soyorin");
    paintInstall();
  });

  function showIosTip() {
    var old = document.getElementById("xz64IosTip");
    if (old) { old.classList.add("on"); return; }
    var d = document.createElement("div");
    d.id = "xz64IosTip"; d.className = "xz64-tip on"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "添加到主屏幕");
    d.innerHTML = '<div class="xz64-tip-box">' +
      '<h4>把 soyorin 加到主屏幕</h4>' +
      '<ol><li>用 <b>Safari</b> 打开本页（现在就是的话跳过）</li>' +
      '<li>点底部中间的 <b>分享</b> 按钮 <span class="xz64-tip-ico">⤴</span></li>' +
      '<li>往下找到 <b>「添加到主屏幕」</b> → 点右上角 <b>添加</b></li></ol>' +
      '<p class="xz64-tip-note">加完就是全屏的 App 样子，开屏图和图标都在；以后有新消息还能弹系统通知。</p>' +
      '<div class="xz64-tip-acts"><button type="button" class="xz64-btn ghost" id="xz64IosClose">知道了</button></div>' +
      '</div>';
    document.body.appendChild(d);
    d.addEventListener("click", function (ev) {
      if (ev.target === d || (ev.target && ev.target.id === "xz64IosClose")) {
        d.classList.remove("on");
        if (ev.target && ev.target.id === "xz64IosClose" && !lsGet("installDismissed", false)) { INST.dismissed = true; lsSet("installDismissed", true); paintInstall(); }
      }
    });
  }

  function promptInstall() {
    if (INST.deferred) {
      var dp = INST.deferred;
      INST.deferred = null;
      try { dp.prompt(); } catch (e) {}
      try {
        dp.userChoice.then(function (c) {
          if (c && c.outcome === "accepted") { say("正在装到桌面…"); }
          else { say("好，想装的时候点顶栏的 📲 就行"); }
          paintInstall();
        });
      } catch (e) { paintInstall(); }
      return true;
    }
    if (isIOS()) { showIosTip(); return true; }
    if (INST.standalone || INST.installed) { say("已经是从桌面打开的 soyorin 了 ✓"); return false; }
    say("在浏览器菜单里选「安装 soyorin」或「添加到主屏幕」就行");
    return false;
  }

  function canInstall() { return !INST.standalone && !INST.installed && (!!INST.deferred || isIOS()); }

  function paintInstall() {
    try {
      var hd = document.querySelector("header .hd");
      if (hd) {
        var btn = document.getElementById("xz64InstallBtn");
        if (!btn) {
          btn = document.createElement("button");
          btn.type = "button"; btn.id = "xz64InstallBtn"; btn.className = "bell xz64-install-btn";
          btn.title = "把 soyorin 装到桌面（像 App 一样打开）";
          btn.setAttribute("aria-label", "安装到桌面");
          btn.innerHTML = '<span aria-hidden="true">📲</span>';
          btn.onclick = function () { promptInstall(); };
          var anchor = document.getElementById("bellBtn") || hd.querySelector(".me-chip");
          if (anchor) anchor.parentNode.insertBefore(btn, anchor); else hd.appendChild(btn);
        }
        /* 窄屏（手机）顶栏会很挤：手机上的入口是首页顶部那条提示条 / iOS 指引，顶栏按钮只在宽屏出现 */
        var wide = true; try { wide = (window.innerWidth || 0) >= 720; } catch (e) {}
        btn.style.display = (canInstall() && wide) ? "" : "none";
      }
      paintHomeBar();
    } catch (e) {}
  }

  /* 首页顶部一条「装到桌面」提示：只在首页、可安装、没被关掉时出现 */
  function paintHomeBar() {
    var main = document.getElementById("main");
    if (!main) return;
    var t = ""; try { t = tab; } catch (e) { t = ""; }
    var show = t === "home" && canInstall() && !INST.dismissed && !INST.standalone;
    var cur = document.getElementById("xz64InstallBar");
    if (!show) { if (cur) cur.remove(); return; }
    if (cur) { cur.querySelector(".xz64-install-go").textContent = INST.deferred ? "安装" : "怎么装？"; return; }
    var bar = document.createElement("div");
    bar.id = "xz64InstallBar"; bar.className = "xz64-install";
    bar.innerHTML = '<div class="xz64-install-t"><b>把 soyorin 装到桌面</b><span>' +
      (INST.deferred ? "像 App 一样全屏打开，点开就是首页" : "iPhone 上用 Safari 两步加到主屏幕") + '</span></div>' +
      '<button type="button" class="xz64-install-go">' + (INST.deferred ? "安装" : "怎么装？") + '</button>' +
      '<button type="button" class="xz64-install-x" aria-label="以后再说">×</button>';
    bar.querySelector(".xz64-install-go").onclick = function () { promptInstall(); };
    bar.querySelector(".xz64-install-x").onclick = function () { INST.dismissed = true; lsSet("installDismissed", true); bar.remove(); };
    var first = main.firstElementChild;
    if (first && first.id === "xz64InstallBar") return;
    main.insertBefore(bar, main.firstChild);
  }

  /* renderApp 每次渲染完 → 首页提示条要跟着 #main 重建，所以在 #main 上挂个 MutationObserver（只重建这一条，开销可忽略） */
  function watchMain() {
    var main = document.getElementById("main");
    if (!main || main.__xz64Obs) return;
    main.__xz64Obs = true;
    try {
      var pending = false;
      var mo = new MutationObserver(function () {
        if (pending) return; pending = true;
        setTimeout(function () { pending = false; paintInstall(); }, 0);
      });
      mo.observe(main, { childList: true });
    } catch (e) {}
  }

  /* ============================================================
     三、回流通知：Realtime 秒级推送（notices INSERT）+ 轮询兜底
     —— v65：连上 Supabase Realtime 后新消息 1 秒内到（系统通知 / 铃铛 / toast），
        轮询退到 2 分钟一条对账；连不上（表没进 publication、WebSocket 被断、超时）自动回落 40s 轮询，退避重连。
     ============================================================ */
  var NT = { me: "", seeded: false, seen: [], timer: null, busy: false, fired: 0, lastAt: 0, lastErr: "", mode: "poll", pollMs: POLL_MS, rtRows: 0 };
  var RT = { state: "off", uid: "", ch: null, err: "", tries: 0, retry: null, join: null, since: 0, lastAt: 0 };

  function notifSupported() { return typeof window.Notification !== "undefined"; }
  function perm() { try { return notifSupported() ? Notification.permission : "unsupported"; } catch (e) { return "unsupported"; } }

  function seenKey(uid) { return "seen:" + uid; }

  async function fetchNotices(uid) {
    try {
      if (typeof sb === "undefined" || !sb) return null;
      var r = await sb.from("notices").select("id,kind,body,target,actor,is_read,created_at").eq("user_id", uid).order("created_at", { ascending: false }).limit(40);
      if (!r || r.error) { NT.lastErr = String((r && r.error && r.error.message) || "query failed"); return null; }
      return r.data || [];
    } catch (e) { NT.lastErr = String((e && e.message) || e); return null; }
  }

  function fire(list) {
    if (!list || !list.length) return 0;
    var n = 0;
    list.slice(0, 2).forEach(function (it) {
      var title = "soyorin · " + (it.actor || "有人");
      var body = String(it.body || "");
      var data = { target: it.target || "", nid: String(it.id), url: "./index.html" };
      if (perm() === "granted") {
        try {
          if (navigator.serviceWorker && navigator.serviceWorker.ready) {
            navigator.serviceWorker.ready.then(function (reg) {
              try { reg.showNotification(title, { body: body, icon: "icon-192.png", badge: "icon-192.png", tag: "xz64-nt-" + it.id, data: data }); }
              catch (e) { try { new Notification(title, { body: body, tag: "xz64-nt-" + it.id }); } catch (e2) {} }
            });
          } else {
            var nn = new Notification(title, { body: body, tag: "xz64-nt-" + it.id });
            nn.onclick = function () { try { window.focus(); nn.close(); if (typeof xzOpenNoticeTarget === "function") xzOpenNoticeTarget(data.target); } catch (e) {} };
          }
          n++; NT.fired++;
        } catch (e) {}
      }
    });
    if (!n) {
      /* 没授权 / 不支持：页面开着时用轻提示兜一下，不打扰（只提示第一条） */
      try { if (document.visibilityState === "visible") say("🔔 " + (list[0].actor || "有人") + " " + String(list[0].body || "").slice(0, 40)); } catch (e) {}
    }
    return n;
  }

  /* ---------- Realtime：Supabase channel('xz-nt-<uid>') 订阅 notices 的 INSERT ---------- */
  function rtClient() { try { return (typeof sb !== "undefined" && sb && typeof sb.channel === "function") ? sb : null; } catch (e) { return null; } }

  function rtDrop(reason) {
    try { clearTimeout(RT.join); } catch (e) {}
    RT.join = null;
    if (RT.ch) {
      var ch = RT.ch; RT.ch = null;
      try { var c = rtClient(); if (c && c.removeChannel) c.removeChannel(ch); } catch (e) {}
    }
    if (reason) RT.err = reason;
  }

  function rtStop() {
    try { clearTimeout(RT.retry); } catch (e) {}
    RT.retry = null;
    rtDrop("");
    RT.state = "off"; RT.uid = ""; RT.tries = 0; RT.ch = null;
    NT.mode = "poll"; NT.pollMs = POLL_MS;
  }

  function rtSchedule(uid, wait) {
    try { clearTimeout(RT.retry); } catch (e) {}
    RT.retry = setTimeout(function () {
      RT.retry = null;
      try {
        if (!meObj() || meIdStr() !== uid) return;
        if (RT.state === "subscribed" || RT.state === "connecting") return;
        rtConnect(uid);
      } catch (e) {}
    }, wait);
  }

  function rtFallback(err) {
    if (err) RT.err = String(err);
    var uid = RT.uid || meIdStr();
    rtDrop("");
    RT.state = "error";
    NT.mode = "poll"; NT.pollMs = POLL_MS; pollLoop();       /* 回到 40s 轮询 */
    var wait = Math.min(60000, 3000 * Math.pow(2, Math.min(RT.tries, 5)));
    RT.tries++;
    if (uid) rtSchedule(uid, wait);                          /* 3s → 6s → 12s → 24s → 48s → 60s 退避重连 */
  }

  function rtConnect(uid) {
    var c = rtClient();
    if (!c) { RT.state = "error"; RT.err = "no-client"; RT.uid = uid || ""; return; }
    rtDrop("");
    RT.uid = uid; RT.state = "connecting";
    var ch;
    try {
      ch = c.channel("xz-nt-" + uid).on("postgres_changes",
        { event: "INSERT", schema: "public", table: "notices", filter: "user_id=eq." + uid },
        function (payload) { rtOnRow(payload && (payload.new || payload.record)); });
    } catch (e) { rtFallback("channel: " + String((e && e.message) || e)); return; }
    RT.ch = ch;
    RT.join = setTimeout(function () {
      if (RT.ch !== ch || RT.state !== "connecting") return;
      rtFallback("join-timeout");                            /* 7s 还没 SUBSCRIBED：当成连不上，回落轮询 */
    }, 7000);
    try {
      ch.subscribe(function (status) {
        if (RT.ch !== ch) return;
        if (status === "SUBSCRIBED") {
          try { clearTimeout(RT.join); } catch (e) {}
          RT.join = null;
          RT.state = "subscribed"; RT.tries = 0; RT.since = Date.now(); RT.err = "";
          NT.mode = "realtime"; NT.pollMs = RT_BACKUP_MS; pollLoop();
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
          if (RT.state === "connecting" || RT.state === "subscribed") rtFallback(status);
        }
      });
    } catch (e) { rtFallback("subscribe: " + String((e && e.message) || e)); }
  }

  function rtEnsure(uid) {
    if (!uid) { if (RT.uid) rtStop(); return; }
    if (RT.uid !== uid) { rtStop(); rtConnect(uid); return; }
    if (RT.state === "off") rtConnect(uid);
  }

  /* 收到一条 notices INSERT（Realtime）：并进消息列表 + 铃铛 + 系统通知（同一条靠 id 去重，轮询/重连都幂等） */
  function rtOnRow(row) {
    try {
      if (!row || row.id == null) return;
      var uid = meIdStr();
      if (!uid || String(row.user_id) !== uid) return;
      if (!NT.seen || !NT.seen.length) NT.seen = lsGet(seenKey(uid), []);
      RT.lastAt = Date.now(); NT.lastAt = RT.lastAt; NT.rtRows++;
      var list = [];
      try { list = (typeof XT !== "undefined" && XT && Array.isArray(XT.notices)) ? XT.notices.slice() : []; } catch (e) { list = []; }
      var hit = false;
      for (var i = 0; i < list.length; i++) { if (String(list[i].id) === String(row.id)) { list[i] = row; hit = true; break; } }
      if (!hit) list.unshift(row);
      try { list.sort(function (a, b) { return String(b.created_at || "").localeCompare(String(a.created_at || "")); }); } catch (e) {}
      list = list.slice(0, 40);
      try { if (typeof XT !== "undefined" && XT) { XT.notices = list; if (typeof paintBell === "function") paintBell(); } } catch (e) {}
      var id = String(row.id);
      if (NT.seen.indexOf(id) >= 0) return;
      NT.seen.push(id); NT.seen = NT.seen.slice(-160); lsSet(seenKey(uid), NT.seen);
      if (!NT.seeded) return;             /* 登录后第一次拉取之前先只认领（和轮询同一套语义） */
      if (!row.is_read) fire([row]);
    } catch (e) {}
  }

  async function tick(manual) {
    var uid = meIdStr();
    if (!uid) { NT.me = ""; NT.seeded = false; rtStop(); return []; }
    if (NT.busy) return [];
    if (NT.me !== uid) { NT.me = uid; NT.seeded = false; NT.seen = lsGet(seenKey(uid), []); rtStop(); rtConnect(uid); }
    NT.busy = true;
    try {
      var rows = await fetchNotices(uid);
      if (!rows) return [];
      NT.lastAt = Date.now();
      try { if (typeof XT !== "undefined" && XT) { XT.notices = rows; if (typeof paintBell === "function") paintBell(); } } catch (e) {}
      var fresh = rows.filter(function (x) { return !x.is_read && NT.seen.indexOf(String(x.id)) < 0; });
      rows.forEach(function (x) { var id = String(x.id); if (NT.seen.indexOf(id) < 0) NT.seen.push(id); });
      NT.seen = NT.seen.slice(-160);
      lsSet(seenKey(uid), NT.seen);
      if (!NT.seeded) { NT.seeded = true; return fresh; }       /* 本次打开页面第一次只「认领」旧未读，不弹系统通知（铃铛红点已显示） */
      if (fresh.length) fire(fresh);
      return fresh;
    } finally { NT.busy = false; }
  }

  function requestPermission() {
    if (!notifSupported()) { say("当前浏览器不支持桌面通知，站内铃铛照常会用"); return Promise.resolve("unsupported"); }
    var p = perm();
    if (p === "granted") { say("桌面通知已开启 ✓ 有人回你 / 顶你歌时会弹提醒"); paintPermBar(); return Promise.resolve("granted"); }
    if (p === "denied") { say("浏览器已禁止通知：点地址栏左侧的站点图标 → 通知 → 允许"); paintPermBar(); return Promise.resolve("denied"); }
    try {
      var pr = Notification.requestPermission();
      if (pr && pr.then) return pr.then(function (r) {
        if (r === "granted") { say("桌面通知已开启 ✓ 有人回你 / 顶你歌时会弹提醒"); try { tick(false); } catch (e) {} }
        else say("好，不弹系统通知；有新消息时站内铃铛还是会亮红点");
        paintPermBar();
        return r;
      });
      say("已请求通知权限，请在弹出的提示里点「允许」");
    } catch (e) {}
    return Promise.resolve(perm());
  }

  /* 消息中心面板（openNotices 每次打开都会调这个钩子）：在标题下面插一行「桌面通知」状态/按钮 */
  window.xzNoticeDecorate = function (el) {
    try {
      if (!el) return;
      var box = el.querySelector(".nt-box");
      if (!box) return;
      paintPermBar(box);
    } catch (e) {}
  };
  function paintPermBar(box) {
    try {
      box = box || document.querySelector("#notices .nt-box");
      if (!box) return;
      var bar = box.querySelector(".xz64-ntbar");
      if (!bar) {
        bar = document.createElement("div"); bar.className = "xz64-ntbar";
        var h4 = box.querySelector("h4");
        if (h4 && h4.nextSibling) box.insertBefore(bar, h4.nextSibling); else if (h4) box.appendChild(bar); else box.insertBefore(bar, box.firstChild);
      }
      var p = perm(), html = "";
      if (p === "granted") html = '<span class="xz64-nt-ok">🔔 桌面通知已开启 · 回复 / 顶歌 / 被顶掉 会弹系统提醒</span>';
      else if (p === "denied") html = '<span class="xz64-nt-note">浏览器已禁止本页通知（地址栏左侧的站点图标 → 通知 → 允许），站内铃铛照常会用</span>';
      else if (p === "unsupported") html = '<span class="xz64-nt-note">这个浏览器不支持系统通知，站内铃铛照常会用</span>';
      else html = '<button type="button" class="xz64-nt-btn" id="xz64PermBtn">🔔 开启桌面通知</button><span class="xz64-nt-note">不开启也能在铃铛里看到新消息</span>';
      if (bar.innerHTML !== html) bar.innerHTML = html;
      var b = bar.querySelector("#xz64PermBtn");
      if (b) b.onclick = function () { requestPermission(); };
    } catch (e) {}
  }

  /* 轮询循环：按 NT.pollMs 走（realtime 连上 = 120s 对账；回落 = 40s 兜底）；每次顺带看一眼 realtime 状态 */
  function pollLoop() {
    try { clearTimeout(NT.timer); } catch (e) {}
    NT.timer = setTimeout(function () {
      try {
        if (document.visibilityState && document.visibilityState !== "visible") { pollLoop(); return; }
        if (meObj()) {
          var uid = meIdStr();
          if (RT.uid && RT.uid !== uid) rtStop();
          if (RT.state === "off" && uid) rtConnect(uid);
          tick(false);
        } else if (RT.uid) rtStop();
      } catch (e) {}
      pollLoop();
    }, NT.pollMs);
  }
  function startPoll() {
    if (NT.timer) return;
    pollLoop();
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && meObj()) { try { tick(false); } catch (e) {} }
  });

  /* 断线看门狗：supabase-js 自己会重连 socket，但「socket 已经掉了、它还在退避重试」的那段时间里
     subscribe 回调不会再来新状态 → 每 8s 看一眼连接，掉了就主动回落 40s 轮询并走我们自己的退避重连 */
  setInterval(function () {
    try {
      if (RT.state !== "subscribed") return;
      var c = rtClient();
      if (!c || !c.realtime || typeof c.realtime.isConnected !== "function") return;
      if (!c.realtime.isConnected()) rtFallback("socket-down");
    } catch (e) {}
  }, 8000);

  /* ============================================================
     四、启动
     ============================================================ */
  function boot() {
    registerSW();
    paintInstall();
    watchMain();
    startPoll();
    window.addEventListener("resize", function () { try { paintInstall(); } catch (e) {} });
    setTimeout(function () { try { tick(false); } catch (e) {} }, 1200);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  /* 登录 / 切账号 / 退出后看一眼（me 是访问器，不能 addEventListener；心跳只做字符串比较，2.5s 一次开销可忽略） */
  setInterval(function () {
    try {
      if (meObj()) { if (NT.me !== meIdStr()) tick(false); }
      else if (RT.uid) rtStop();
    } catch (e) {}
  }, 2500);

  /* ============================================================
     五、命名空间 & 版本标记
     ============================================================ */
  XZ.pwa = {
    supported: SW.supported, registered: function () { return SW.registered; }, state: SW,
    install: INST, canInstall: canInstall, promptInstall: promptInstall, showIosTip: showIosTip, paintInstall: paintInstall,
    isStandalone: function () { return INST.standalone; }, showUpdate: showUpdateBar
  };
  XZ.notify = {
    tick: tick, refresh: function () { NT.seeded = true; return tick(false); }, fire: fire,
    requestPermission: requestPermission, state: NT, perm: perm, decorate: paintPermBar,
    ensure: function () {
      /* renderApp 每次切 tab 都会调：同一账号下已经连过 / 正在退避重连就什么都不做（不额外发请求） */
      try {
        var m = meObj(); if (!m) { if (RT.uid) rtStop(); return; }
        var id = String(m.id);
        if (NT.me === id && RT.uid === id) return;
        tick(false);
      } catch (e) {}
    },
    mode: function () { return NT.mode; },
    rt: RT,
    reconnect: function () { try { var u = meIdStr(); if (!u) return; RT.uid = u; RT.state = "off"; rtConnect(u); } catch (e) {} }
  };
  try { if (INST.standalone) document.documentElement.classList.add("xz-standalone"); } catch (e) {}
  try { document.documentElement.setAttribute("data-xz-ui", "65"); } catch (e) {}
  window.__xzV64b = { ver: 65, pwa: true, notify: true, rt: true, pollMs: POLL_MS, backupMs: RT_BACKUP_MS };
  try {
    window.__xzV65 = window.__xzV65 || { ver: 65 };
    window.__xzV65.rt = true; window.__xzV65.notify = true; window.__xzV65.pollMs = POLL_MS; window.__xzV65.rtBackupMs = RT_BACKUP_MS;
    if (window.XZPatch && XZPatch.list && !XZPatch.list.some(function (p) { return p.name === "core65"; })) XZPatch.list.push({ name: "core65", ok: true });   // 09b.core.js 执行时 XZPatch 还没建，补登记到这里（?diag=1 能看到）
    if (window.XZPatch && XZPatch.list && !XZPatch.list.some(function (p) { return p.name === "rt65"; })) XZPatch.list.push({ name: "rt65", ok: true });
  } catch (e) {}
  try {
    if (!window.__xzV64) window.__xzV64 = { ver: 64 };
    window.__xzV64.pwa = true; window.__xzV64.notify = true;
    if (window.XZPatch && XZPatch.list && !XZPatch.list.some(function (p) { return p.name === "pwa64"; })) XZPatch.list.push({ name: "pwa64", ok: true });
  } catch (e) {}
})();