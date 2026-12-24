
/* ===== soyorin v58：视觉打磨层（仅样式增强，不动任何功能逻辑） ===== */
(function(){
  try{
    document.documentElement.setAttribute("data-xz-ui", "58");
    window.__xzV58 = { ver: 58, ui: true, css: !!document.getElementById("xzV58Style") };
    if (window.XZPatch && typeof XZPatch.list !== "undefined" && !XZPatch.list.some(p => p.name === "ui58")){
      XZPatch.list.push({ name: "ui58", ok: !!document.getElementById("xzV58Style") });
    }
  }catch(e){}
})();
