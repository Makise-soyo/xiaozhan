/* soyorin v59 · 发布与加载优化层（无新功能）
   1) 英语词库 / 番剧简介改为按需加载：首屏不再下发约 2.5MB 数据
   2) 封面图加载失败统一兜底占位（第三方图床不可用时不留一片空白）
   3) 版本标记：data-xz-ui=59 / window.__xzV59 / XZPatch.list 追加 ui59 */
(function () {
  "use strict";
  var BASE = (function () { try { return location.pathname.replace(/[^/]*$/, ""); } catch (e) { return "/"; } })();
  var pending = {};
  function loadScript(key, flag, url) {
    if (window[flag]) return Promise.resolve(true);
    if (pending[key]) return pending[key];
    pending[key] = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = BASE + url + "?v=59";
      s.async = true;
      s.onload = function () { if (window[flag]) resolve(true); else { pending[key] = null; reject(new Error("data not ready: " + key)); } };
      s.onerror = function () { pending[key] = null; reject(new Error("load failed: " + url)); };
      document.head.appendChild(s);
    });
    return pending[key];
  }
  window.xzLoadData = function (key) {
    if (key === "en") return loadScript("en", "__xzEnDataReady", "data/en-banks.js");
    if (key === "desc") return loadScript("desc", "__xzDescReady", "data/anime-desc.js");
    return Promise.reject(new Error("unknown data: " + key));
  };

  /* ---- 1. 英语角：第一次进入才拉词库 ---- */
  var _renderEnglish = renderEnglish;
  function enLoading(main, err) {
    if (!main) return;
    main.innerHTML = '<div class="xz-en-loading" role="status" aria-live="polite"><div class="xz-en-loading-in' + (err ? ' xz-en-err' : '') + '">' +
      (err ? '<b>英语题库暂时没加载出来</b><span>可能是网络波动，点一下重试</span><button type="button" class="xz-en-retry" id="xzEnRetry">重试</button>'
           : '<b>正在加载英语题库…</b><span>第一次打开需要下载约 2.9MB 词库（考研 / 四级 / 六级 + 阅读 + 台词），之后走浏览器缓存</span>') +
      '</div></div>';
    if (err) { var b = document.getElementById("xzEnRetry"); if (b) b.onclick = function () { window.renderEnglish(); }; }
  }
  window.renderEnglish = function () {
    if (window.__xzEnDataReady) return _renderEnglish();
    var main = document.getElementById("main");
    if (!main) return _renderEnglish();
    enLoading(main, false);
    window.xzLoadData("en").then(function () {
      if (typeof tab === "undefined" || tab === "english") _renderEnglish();
    }, function () { if (typeof tab === "undefined" || tab === "english") enLoading(document.getElementById("main"), true); });
  };

  /* ---- 2. 番剧简介：打开详情时按需加载；进入动漫页就预取 ---- */
  var _injectExtras = injectAnimeExtras;
  var descKick = null;
  function kickDesc() {
    if (!window.__xzDescReady && !descKick) descKick = window.xzLoadData("desc").catch(function () { descKick = null; });
    return descKick;
  }
  window.injectAnimeExtras = function (rank) {
    var ret = _injectExtras(rank);
    if (!window.__xzDescReady) {
      kickDesc().then(function () {
        var el = document.getElementById("adExtra");
        if (el) el.remove();
        try { window.injectAnimeExtras(rank); } catch (e) {}
      });
    }
    return ret;
  };
  if (typeof goTab === "function") {
    var _goTab = goTab;
    window.goTab = function (k, opts) { if (k === "anime") kickDesc(); return _goTab(k, opts); };
  }

  /* ---- 3. 封面图加载失败兜底（升级主脚本的 1x1 透明占位：换成「封面暂缺」卡片） ---- */
  function svgPh(dark) {
    var c = dark ? ["#13213c", "#2a1c40", "#7386a8"] : ["#f7f1ea", "#efe3d8", "#a3968a"];
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="180" viewBox="0 0 120 180"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs><rect width="120" height="180" rx="10" fill="url(#g)"/><text x="60" y="98" text-anchor="middle" font-size="11" fill="' + c[2] + '" font-family="sans-serif">封面暂缺</text></svg>');
  }
  window.addEventListener("error", function (ev) {
    var t = ev.target;
    if (!t || t.tagName !== "IMG") return;
    if (t.getAttribute("data-xz-fb") === "1") return;
    // 主脚本的兜底监听器先执行（置 data-failed=1 / img-fail / 1x1 透明 svg），这里在它之后接手
    var appFailed = t.getAttribute("data-failed") === "1" || (t.classList && t.classList.contains("img-fail"));
    var src = t.currentSrc || t.src || "";
    if (!appFailed && (!src || src.indexOf("data:") === 0)) return;
    var ph = svgPh(document.documentElement.getAttribute("data-skin") !== "sakura");
    t.setAttribute("data-xz-fb", "1");
    try { t.onerror = null; } catch (e) {}
    try { t.classList.add("xz-imgfb"); } catch (e) {}
    t.src = ph;
    setTimeout(function () { try { if (t.style && t.style.display === "none") t.style.display = ""; } catch (e) {} }, 0);
  }, true);

  /* ---- 4. 版本标记 ---- */
  document.documentElement.setAttribute("data-xz-ui", "59");
  window.__xzV59 = { ver: 59, lazyEn: true, lazyDesc: true, imgFallback: true };
  try { if (window.XZPatch && XZPatch.list && !XZPatch.list.some(function (p) { return p.name === "ui59"; })) XZPatch.list.push({ name: "ui59", ok: true }); } catch (e) {}
})();
