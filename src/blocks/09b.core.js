/* soyorin v65 · XZ.core = 基础工具 + 全局状态的唯一实现处
   —— v64 之前，esc/$/toast/when/... 和 sb、me 都直接摊在 10.main.js 顶层，块与块之间靠全局名字互相找。
      v65 起把「工具 + 全局状态」收进 window.XZ.core：
        · 实现只写在这里（XZ.core.esc / XZ.core.toast / XZ.core.$ / XZ.core.notify ...）；
        · sb / me 的读写走 window 上的 getter/setter，值落在 XZ.core.state 里——旧代码写 `me = ...`、块里读 `me`
          照样能用，但源头只有一个；
        · 10.main.js 顶部保留 `var esc = XZ.core.esc` 这类薄引用给旧代码和内联 onclick 用（不再有第二份实现）；
        · tools/arch_check.js 会在 CI 里挡住「又往 window 上挂新全局」的回退。 */
(function () {
  "use strict";

  var XZ = window.XZ = window.XZ || {};
  var state = { sb: null, me: null };

  /* ---------- DOM / 文本 ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function colorOf(name) {
    var pal = ["#e2607b", "#7b8cff", "#2f9e6f", "#c9822a", "#8f7ad6", "#3f9fb0", "#c46a8a"];
    var h = 0, s = String(name);
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
    return pal[h % pal.length];
  }
  function fmtBody(text) {
    return esc(text).replace(/@([^\s@，。,.!?！？:：]{1,12})/g, '<span class="mention">@$1</span>');
  }
  function when(iso) {
    var d = new Date(iso), diff = (Date.now() - d.getTime()) / 1000;
    if (diff < 60) return "刚刚";
    if (diff < 3600) return Math.floor(diff / 60) + " 分钟前";
    if (diff < 86400) return Math.floor(diff / 3600) + " 小时前";
    if (diff < 86400 * 7) return Math.floor(diff / 86400) + " 天前";
    return (d.getMonth() + 1) + "/" + d.getDate();
  }
  function rarityOf(s) {
    if (s >= 8.90) return "SSR";
    if (s >= 8.60) return "SR";
    if (s >= 8.30) return "R";
    return "N";
  }

  /* ---------- 错误 / 加载态 ---------- */
  function missingTable(e) {
    return !!e && (e.code === "42P01" || e.code === "PGRST205" || e.code === "42703" || e.code === "PGRST204" || /does not exist|Could not find the table|relation .* not exist/i.test(e.message || ""));
  }
  function skRow(n) {
    n = n == null ? 4 : n;
    var out = "";
    for (var i = 0; i < n; i++) out += '<div class="sk-row"></div>';
    return out;
  }
  function errBox(title, msg, retry) {
    return '<div class="err-box"><b>' + esc(title) + '</b>' + esc(msg || "") + (retry ? '<button data-retry="' + esc(retry) + '">重试</button>' : "") + '</div>';
  }
  function toast(t) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = t;
    el.classList.add("on");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("on"); }, 1900);
  }

  /* ---------- 图片压缩（相册 / 留言上传前压到 1600px JPEG） ---------- */
  function compress(file, maxSide, quality) {
    maxSide = maxSide || 1600;
    quality = quality == null ? .85 : quality;
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        URL.revokeObjectURL(url);
        var w = img.width, h = img.height;
        var scale = Math.min(1, maxSide / Math.max(w, h));
        w = Math.round(w * scale); h = Math.round(h * scale);
        var cv = document.createElement("canvas");
        cv.width = w; cv.height = h;
        cv.getContext("2d").drawImage(img, 0, 0, w, h);
        cv.toBlob(function (b) { b ? resolve(b) : reject(new Error("压缩失败")); }, "image/jpeg", quality);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("无法读取图片")); };
      img.src = url;
    });
  }

  /* ---------- 站内消息（notices）：给「别人」发一条（不给自己发，失败静默） ---------- */
  async function notify(uid, kind, body, target) {
    var m = state.me, client = state.sb;
    if (!uid || !m || !client) return;
    if (String(uid) === String(m.id)) return;
    try {
      await client.from("notices").insert({ user_id: uid, actor: m.username, kind: kind, body: body, target: target || null });
    } catch (e) {}
  }
  function notifyPeer(uid, kind, body, target) {
    try {
      if (!uid) return;
      var m = state.me;
      if (m && String(uid) === String(m.id)) return;
      notify(String(uid), kind, body, target);
    } catch (e) {}
  }

  /* ---------- 身份 / 客户端 小工具 ---------- */
  function meUser() { return state.me; }
  function sbClient() { return state.sb; }
  function meId() { return state.me ? String(state.me.id) : ""; }
  function isAdmin() { return !!(state.me && state.me.role === "admin"); }
  function ready() { return !!state.sb; }

  var core = XZ.core = {
    ver: 1,
    state: state,
    $: $, $$: $$, esc: esc, colorOf: colorOf, fmtBody: fmtBody, when: when, rarityOf: rarityOf,
    missingTable: missingTable, skRow: skRow, errBox: errBox, toast: toast, compress: compress,
    notify: notify, notifyPeer: notifyPeer,
    meUser: meUser, sbClient: sbClient, meId: meId, isAdmin: isAdmin, ready: ready
  };
  /* XZ.core.sb / XZ.core.me 只读快照（要写请用 XZ.core.state.sb = ... 或旧的 sb = ... / me = ...） */
  try {
    Object.defineProperty(core, "sb", { get: function () { return state.sb; }, enumerable: false });
    Object.defineProperty(core, "me", { get: function () { return state.me; }, enumerable: false });
  } catch (e) {}

  /* window.sb / window.me：旧代码（含懒加载块）的 `me = ...` / `sb = ...` 读写都落到 XZ.core.state */
  try {
    Object.defineProperty(window, "sb", { configurable: true, enumerable: true, get: function () { return state.sb; }, set: function (v) { state.sb = v; } });
    Object.defineProperty(window, "me", { configurable: true, enumerable: true, get: function () { return state.me; }, set: function (v) { state.me = v; } });
  } catch (e) {}

  /* 版本标记（v65） */
  window.__xzV65 = { ver: 65, core: true, state: state };
  try {
    if (!window.__xzV64) window.__xzV64 = { ver: 64 };
    window.__xzV64.core = true;
    if (window.XZPatch && XZPatch.list && !XZPatch.list.some(function (p) { return p.name === "core65"; })) XZPatch.list.push({ name: "core65", ok: true });
  } catch (e) {}
})();