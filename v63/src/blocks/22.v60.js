/* soyorin v60 · 英语题库拆块懒加载（在 v59 懒加载层之上接管 xzLoadData）
   首屏（打开英语角）只加载：data/en-meta.js（考研词表索引 3845 词 + 各块条数，约 39KB / gzip 14KB）
                              + data/en-ky-XX.js（当前这一周 200 词，含 2 例句，gzip 23–30KB）
   切周 → 只拉那一周；切「阅读拓展」→ data/en-read.js（含六级词库，gzip 218KB）；
   测验词书若为 cet4 → data/en-cet4.js（gzip 138KB）。data/en-banks.js（2.9MB 单文件）v60 起不再使用。
   版本标记：data-xz-ui=60 / window.__xzV60 / XZPatch.list 追加 ui60 */
(function () {
  "use strict";
  var BASE = (function () { try { return location.pathname.replace(/[^/]*$/, ""); } catch (e) { return "/"; } })();
  var pending = {};
  var VER = "?v=60";
  function loadScript(key, url, ok) {
    if (ok()) return Promise.resolve(true);
    if (pending[key]) return pending[key];
    pending[key] = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = BASE + url + VER;
      s.async = true;
      s.onload = function () { if (ok()) resolve(true); else { pending[key] = null; reject(new Error("data not ready: " + key)); } };
      s.onerror = function () { pending[key] = null; reject(new Error("load failed: " + url)); };
      document.head.appendChild(s);
    });
    return pending[key];
  }
  function kyWeekNo(n) { return (n < 10 ? "0" : "") + n; }
  function loadKyWeek(wi) {
    wi = Math.max(0, parseInt(wi, 10) || 0);
    return loadScript("ky:" + wi, "data/en-ky-" + kyWeekNo(wi) + ".js", function () {
      return !!(window.__xzKyWeekLoaded && window.__xzKyWeekLoaded[wi]);
    }).then(function () {
      try { enMergeKyWeek(wi); } catch (e) {}
      return true;
    });
  }
  function loadEnBase() {
    return loadScript("en:meta", "data/en-meta.js", function () { return !!window.__xzEnMetaReady; }).then(function () {
      var wi = 0;
      try { wi = (typeof enKyWeekNo === "function") ? enKyWeekNo() : 0; } catch (e) {}
      return loadKyWeek(wi);
    }).then(function () {
      window.__xzEnDataReady = true; /* 让 v59 的 renderEnglish 包装层放行 */
      return true;
    });
  }
  window.xzLoadData = function (key) {
    if (key === "en") return loadEnBase();
    if (key === "en:read") return loadScript("en:read", "data/en-read.js", function () { return !!window.__xzEnReadReady; });
    if (key === "en:cet4") return loadScript("en:cet4", "data/en-cet4.js", function () { return !!window.__xzEnCet4Ready; });
    if (typeof key === "string" && key.indexOf("ky:") === 0) return loadKyWeek(key.slice(3));
    if (key === "desc") return loadScript("desc", "data/anime-desc.js", function () { return !!window.__xzDescReady; });
    return Promise.reject(new Error("unknown data: " + key));
  };

  /* 版本标记 */
  document.documentElement.setAttribute("data-xz-ui", "60");
  window.__xzV60 = { ver: 60, splitEn: true, kyWeeks: 20, kyPerWeek: 200, realEx2: true };
  try { if (window.XZPatch && XZPatch.list && !XZPatch.list.some(function (p) { return p.name === "ui60"; })) XZPatch.list.push({ name: "ui60", ok: true }); } catch (e) {}
})();