/* soyorin v61 · 收尾打磨层（在 v60 之后加载）
   1) 构建期压缩：src/build.js 用 terser 压内联 JS + 轻量压 CSS，首屏 index.html gzip 423KB → ≈372KB（< 400KB 目标达成）
   2) 考研单词本 ② 位真实例句高亮命中的目标词（enHlWord → <em class="ky-hl">，样式在 xzV61Style）
   3) 版本标记：data-xz-ui=61 / window.__xzV61 / XZPatch.list 追加 ui61 */
(function () {
  "use strict";
  document.documentElement.setAttribute("data-xz-ui", "61");
  var min = document.documentElement.getAttribute("data-xz-min") === "1";
  window.__xzV61 = { ver: 61, ex2Highlight: true, buildMinified: min, hlFn: typeof enHlWord === "function" };
  try { if (window.XZPatch && XZPatch.list && !XZPatch.list.some(function (p) { return p.name === "ui61"; })) XZPatch.list.push({ name: "ui61", ok: true }); } catch (e) {}
})();