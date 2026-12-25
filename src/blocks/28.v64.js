/* soyorin v64 · 命名空间 + 分块加载器（XZMod）
   背景：v55→v63 一直是「单文件 + 逐层包全局函数」。到 v63 时 index.html 已经 1.4MB，且每个 tab 的大块代码
   不管用不用得到都得先下载、先解析。
   v64 起：
     1) 音乐（点歌台/一起听）、放映厅、英语学习/爱素文区 三块从 index.html 拆到 data/tab-*.js，进入对应 tab 才下载（XZMod.ensure）
     2) 新功能统一挂在 window.XZ 命名空间下（XZ.mod / XZ.pwa / XZ.notify ...），不再在加载时层层包全局函数
     3) goTab / renderApp 在这层包一次：目标 tab 的块没加载就先占位、加载完再渲染；失败给重试
   —— 占位与报错文案不依赖懒加载块，写在下面的 loader UI 里。 */
(function () {
  "use strict";

  var BASE = (function () { try { return location.pathname.replace(/[^/]*$/, ""); } catch (e) { return "/"; } })();
  var VER = "64";

  /* 分块清单（按数组顺序依次加载，后面的块可以依赖前面的块） */
  var FILES = {
    av: ["data/tab-music.js", "data/tab-cinema.js", "data/tab-v63.js"],
    english: ["data/tab-english.js"]
  };
  var TAB2CHUNK = {
    music: "av", musiclib: "av", musicrank: "av", musicroom: "av",
    cinema: "av", cinelib: "av", cinefav: "av",
    english: "english", ansy: "english"
  };
  var TAB_LABEL = {
    music: "音乐 · 点歌台", musiclib: "音乐 · 歌单", musicrank: "音乐 · 榜单", musicroom: "音乐 · 一起听",
    cinema: "影视 · 一起看", cinelib: "影视 · 片单", cinefav: "影视 · 收藏",
    english: "学习 · 英语角", ansy: "动漫 · 爱素文区"
  };

  var STATE = {};          /* name -> { status: "loading" | "done" | "error", promise } */
  var STAT = { loads: 0, fails: 0, bytesHint: 0, lastMs: 0 };

  function loadOne(url, tries) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = url;
      s.async = true;
      s.charset = "utf-8";
      s.setAttribute("data-xz-chunk", "1");
      s.onload = function () { resolve(true); };
      s.onerror = function () {
        try { s.remove(); } catch (e) {}
        if ((tries || 0) < 1) { setTimeout(function () { loadOne(url + (url.indexOf("?") < 0 ? "?" : "&") + "r=" + Date.now(), (tries || 0) + 1).then(resolve, reject); }, 400); return; }
        reject(new Error("分块加载失败：" + url));
      };
      document.head.appendChild(s);
    });
  }

  function isLoaded(name) { return !!(STATE[name] && STATE[name].status === "done"); }
  function chunkOfTab(k) { return TAB2CHUNK[k] || ""; }

  function ensure(name, force) {
    var files = FILES[name];
    if (!files) return Promise.resolve(true);
    var st = STATE[name];
    if (st && st.status === "done") return Promise.resolve(true);
    if (st && st.status === "loading" && !force) return st.promise;
    var t0 = Date.now();
    STATE[name] = { status: "loading" };
    var p = (function () {
      var chain = Promise.resolve();
      files.forEach(function (f) { chain = chain.then(function () { return loadOne(BASE + f + "?v=" + VER, 0); }); });
      return chain;
    })();
    p.then(function () {
      STATE[name].status = "done";
      STAT.loads++; STAT.lastMs = Date.now() - t0;
      afterLoad(name);
    }, function (e) {
      STATE[name].status = "error";
      STATE[name].error = String((e && e.message) || e || "load error");
      STAT.fails++;
    });
    STATE[name].promise = p;
    return p;
  }

  /* 分块加载后要补做的几件小事（内联层在块加载前是「先跳过」的） */
  function afterLoad(name) {
    if (name === "av") {
      try { if (typeof window.__xz56BindCinema === "function") window.__xz56BindCinema(); } catch (e) {}
      try {
        if (typeof me !== "undefined" && me) {
          if (typeof muLiveStart === "function") muLiveStart();
          if (typeof ciStart === "function") ciStart();
        }
      } catch (e) {}
      try { if (tab === "home" && typeof xzHomeLivePaint === "function") xzHomeLivePaint(); } catch (e) {}
    }
    try {
      var cbs = AFTER[name] || [];
      for (var i = 0; i < cbs.length; i++) { try { cbs[i](); } catch (e) {} }
      AFTER[name] = [];
    } catch (e) {}
  }
  var AFTER = {};
  function onReady(name, cb) { if (isLoaded(name)) { try { cb(); } catch (e) {} return; } (AFTER[name] = AFTER[name] || []).push(cb); }

  /* ---------- 加载占位 / 失败重试 UI（独立于懒加载块，自己带内联样式变量） ---------- */
  function loadHtml(label, isSplash) {
    return '<div class="xz64-load' + (isSplash ? ' xz64-splash' : '') + '" role="status" aria-live="polite">' +
      '<div class="xz64-load-in"><i class="xz64-spin" aria-hidden="true"></i>' +
      '<b>正在加载「' + label + '」…</b>' +
      '<span>这块内容第一次进来才下载，之后切回来就不用等了</span></div></div>';
  }
  function errHtml(label, msg) {
    return '<div class="xz64-load xz64-splash" role="alert">' +
      '<div class="xz64-load-in xz64-err"><b>「' + label + '」没加载出来</b>' +
      '<span>' + (msg || '可能是网络波动，点一下重试') + '</span>' +
      '<button type="button" class="xz64-retry" id="xz64Retry">重试</button></div></div>';
  }
  function showLoading(k) {
    var label = TAB_LABEL[k] || "内容";
    var main = document.getElementById("main");
    if (main) { main.innerHTML = loadHtml(label, false); return; }
    var root = document.getElementById("root");
    if (root && !document.querySelector("header")) root.innerHTML = loadHtml(label, true);
  }
  function showError(k, msg) {
    var label = TAB_LABEL[k] || "内容";
    var host = document.getElementById("main") || document.getElementById("root");
    if (!host) return;
    host.innerHTML = errHtml(label, msg);
    var b = document.getElementById("xz64Retry");
    if (b) b.onclick = function () {
      var ch = chunkOfTab(tab) || chunkOfTab(k);
      if (!ch) return;
      STATE[ch] = null;
      showLoading(tab || k);
      ensure(ch, true).then(function () { if (typeof window.renderApp === "function") window.renderApp(); }, function (e) { showError(tab || k, String((e && e.message) || "")); });
    };
  }

  /* ---------- 包 goTab / renderApp：目标 tab 的块没加载就先占位 ---------- */
  var _goTab = window.goTab;
  window.goTab = function (k, opts) {
    opts = opts || {};
    var ch = chunkOfTab(k);
    if (!ch || isLoaded(ch)) return _goTab(k, opts);
    try { if (document.getElementById("adSheet")) closeAnimeSheet(); } catch (e) {}
    showLoading(k);
    ensure(ch).then(function () { _goTab(k, opts); }, function (e) {
      /* 失败时把 tab 状态也切过去，重试按钮才知道重试哪块 */
      tab = k;
      showError(k, String((e && e.message) || ""));
    });
    return undefined;
  };

  var _renderApp = window.renderApp;
  window.renderApp = function () {
    var k = tab, ch = chunkOfTab(k);
    if (ch && !isLoaded(ch)) {
      showLoading(k);
      if (!ensure.__pending) { ensure.__pending = true; }
      ensure(ch).then(function () {
        ensure.__pending = false;
        if (tab === k && typeof window.renderApp === "function") window.renderApp();
      }, function (e) {
        ensure.__pending = false;
        showError(k, String((e && e.message) || ""));
      });
      return undefined;
    }
    return _renderApp.apply(this, arguments);
  };

  /* 首页登录后：空闲时把影音块偷偷预取下（首页「正在放映 / 一起听」在线卡用得到，也让你点音乐/影视时是秒开） */
  var prefetched = false;
  function prefetchAv() {
    if (prefetched) return;
    prefetched = true;
    ensure("av", false).then(function () { try { if (tab === "home" && typeof xzHomeLivePaint === "function") xzHomeLivePaint(); } catch (e) {} }, function () { prefetched = false; });
  }
  window.XZMod = {
    BASE: BASE, VER: VER, FILES: FILES, TAB2CHUNK: TAB2CHUNK, STATE: STATE, STAT: STAT,
    ensure: ensure, isLoaded: isLoaded, chunkOfTab: chunkOfTab, onReady: onReady,
    prefetchAv: prefetchAv, showLoading: showLoading, showError: showError
  };

  /* 命名空间：v64 起新功能都挂这里（XZ.mod / XZ.pwa / XZ.notify ...） */
  window.XZ = window.XZ || {};
  window.XZ.mod = window.XZMod;

  /* 登录完成后（renderApp 被调用且已有 me）→ 空闲预取影音块。每次 renderApp 进来检查一次，代价可忽略 */
  var mark = window.renderApp;
  window.renderApp = function () {
    var r = mark.apply(this, arguments);
    if (typeof me !== "undefined" && me) {
      try { if (window.XZ && XZ.notify && XZ.notify.ensure) XZ.notify.ensure(); } catch (e) {}
      if (window.requestIdleCallback) { try { requestIdleCallback(function () { prefetchAv(); }, { timeout: 2500 }); } catch (e) { setTimeout(prefetchAv, 600); } }
      else setTimeout(prefetchAv, 600);
    }
    return r;
  };

  /* 版本标记 */
  document.documentElement.setAttribute("data-xz-ui", "64");
  window.__xzV64 = { ver: 64, lazy: true, chunks: Object.keys(FILES), stats: STAT };
  try { if (window.XZPatch && XZPatch.list && !XZPatch.list.some(function (p) { return p.name === "ui64"; })) XZPatch.list.push({ name: "ui64", ok: true }); } catch (e) {}
})();