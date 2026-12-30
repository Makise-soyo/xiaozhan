/* soyorin v76 · 声浪（Butterchurn WebGL 音乐可视化）
   - 懒加载 assets/js/butterchurn.min.js + assets/js/butterchurn-presets.min.js（不进首屏）
   - 音源二选一：① 小站正在播的 muAudio（Chromium 走 captureStream 不碰播放链路；其它浏览器先测 CORS 再 createMediaElementSource，
     跨域不通就只提示、绝不动播放）；② 本地音频文件（blob，不离开本机，永远可可视化）
   - 不新增 window 全局：统一挂 XZ.wave（open / close / toggle / nextPreset / state） */
(function () {
  "use strict";
  var XZ = window.XZ = window.XZ || {};
  if (XZ.wave) return;
  var LIB = "assets/js/butterchurn.min.js?v=76";
  var PRE = "assets/js/butterchurn-presets.min.js?v=76";
  var srcMap = (typeof WeakMap === "function") ? new WeakMap() : null;
  var st = {
    open: false, ready: false, loading: null, ctx: null, viz: null, analyser: null,
    canvas: null, wrap: null, source: null, hooked: null, hookedFrom: "", hookT: 0,
    raf: 0, auto: true, rotT: 0, presets: null, names: [], pi: -1,
    local: { audio: null, files: [], i: 0, url: "", live: false },
    rec: null, recUrl: "", err: ""
  };

  function byId(id) { return document.getElementById(id); }
  function setHint(t) { var e = byId("xzWaveHint"); if (e) e.textContent = t || ""; }
  function setInfo(t) { var e = byId("xzWaveInfo"); if (e) e.textContent = t || ""; }
  function setMsg(t) { var e = byId("xzWaveMsg"); if (e) e.textContent = t || ""; }
  function setSrcLabel(t) { var e = byId("xzWaveSrc"); if (e) e.textContent = t || ""; }

  /* butterchurn.min.js 是 webpack UMD：导出挂在 .default 上（有的构建直接是本身），两种都兼容 */
  function bcLib() {
    var b = window.butterchurn;
    if (b && typeof b.createVisualizer === "function") return b;
    if (b && b.default && typeof b.default.createVisualizer === "function") return b.default;
    return null;
  }

  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.async = true; s.dataset.xzWave = "1";
      s.onload = function () { res(); };
      s.onerror = function () { rej(new Error("load fail " + src)); };
      (document.head || document.body).appendChild(s);
    });
  }
  function ensureLib() {
    if (st.ready) return Promise.resolve(true);
    if (st.loading) return st.loading;
    st.loading = loadScript(LIB).then(function () {
      if (!bcLib()) throw new Error("butterchurn missing");
      if (window.butterchurnPresetsMinimal || window.butterchurnPresets) return null;
      return loadScript(PRE);
    }).then(function () {
      var P = window.butterchurnPresetsMinimal || window.butterchurnPresets;
      if (!P || !P.getPresets) throw new Error("presets missing");
      st.presets = P.getPresets();
      /* $$$ Royal - Mashup 两套在 2.6.7 + WebGL2 下是黑屏，先滤掉 */
      st.names = Object.keys(st.presets).filter(function (n) { return !/^\$\$\$/.test(n); });
      st.ready = true;
      return true;
    }).catch(function (e) { st.loading = null; throw e; });
    return st.loading;
  }

  function buildUI() {
    if (st.wrap) return;
    var w = document.createElement("div");
    w.id = "xzWave"; w.className = "xzw"; w.setAttribute("aria-hidden", "true");
    w.innerHTML = '<canvas id="xzWaveCanvas"></canvas>'
      + '<div class="xzw-msg" id="xzWaveMsg"></div>'
      + '<div class="xzw-top"><div class="xzw-title"><b>声浪</b><span id="xzWaveInfo"></span></div>'
      + '<div class="xzw-acts">'
      + '<button type="button" id="xzWaveTog" title="播放 / 暂停">⏸</button>'
      + '<button type="button" id="xzWaveFile" title="选本地音频（不上传、不离开本机）">本地音频</button>'
      + '<input type="file" id="xzWaveFileIn" accept="audio/*" multiple hidden>'
      + '<button type="button" id="xzWavePreset" title="换一套画面预设">下一套</button>'
      + '<button type="button" id="xzWaveAuto" title="每 40 秒自动换预设">自动轮播</button>'
      + '<button type="button" id="xzWaveRec" title="录 15 秒画面 + 声音">录 15s</button>'
      + '<button type="button" id="xzWaveFull" title="全屏">全屏</button>'
      + '<button type="button" id="xzWaveClose" title="退出声浪">退出</button>'
      + '</div></div>'
      + '<div class="xzw-bar"><span id="xzWaveSrc">未连接音源</span><span id="xzWaveHint"></span></div>';
    document.body.appendChild(w);
    st.wrap = w; st.canvas = byId("xzWaveCanvas");
    byId("xzWaveClose").onclick = function () { close(); };
    byId("xzWavePreset").onclick = function () { nextPreset(); };
    byId("xzWaveAuto").onclick = function () {
      st.auto = !st.auto;
      this.classList.toggle("on", st.auto);
      setHint(st.auto ? "每 40 秒自动换一套画面" : "自动轮播已关");
    };
    byId("xzWaveFull").onclick = function () {
      try { if (document.fullscreenElement) document.exitFullscreen(); else w.requestFullscreen(); } catch (e) {}
    };
    byId("xzWaveFile").onclick = function () { var f = byId("xzWaveFileIn"); f.value = ""; f.click(); };
    byId("xzWaveFileIn").onchange = function () {
      var fs = [].slice.call(this.files || []);
      if (fs.length) loadLocal(fs);
    };
    byId("xzWaveTog").onclick = function () { togglePlay(); };
    byId("xzWaveRec").onclick = function () { recStart(); };
    if (st.auto) byId("xzWaveAuto").classList.add("on");
  }

  function initCtx() {
    if (st.ctx) return st.ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { st.ctx = new AC(); } catch (e) { return null; }
    st.analyser = st.ctx.createAnalyser();
    st.analyser.fftSize = 1024;
    return st.ctx;
  }

  /* 画布绘制缓冲 = 视口 × 像素比（上限 1.5，低端机省 GPU）；butterchurn 只按传入的 width/height 渲染，canvas 属性要自己对上 */
  function fitCanvas() {
    var w = st.wrap.clientWidth || window.innerWidth;
    var h = st.wrap.clientHeight || window.innerHeight;
    var r = Math.min(window.devicePixelRatio || 1, 1.5);
    st.canvas.width = Math.round(w * r);
    st.canvas.height = Math.round(h * r);
    return { w: w, h: h, r: r };
  }

  function initViz() {
    if (st.viz) {
      /* 关闭后再打开：渲染循环在 close() 里被停了，这里要重新起起来（否则画面冻在最后一帧）；
         顺带按当前视口重新对齐一次画布尺寸（关着的时候可能转过屏 / 改过窗口大小） */
      try { var d0 = fitCanvas(); st.viz.setRendererSize(d0.w, d0.h, { pixelRatio: d0.r }); } catch (e) {}
      startLoop();
      return true;
    }
    if (!st.ready) return false;
    var ctx = initCtx();
    if (!ctx) { st.err = "这个浏览器不支持 Web Audio"; return false; }
    var d = fitCanvas();
    try {
      st.viz = bcLib().createVisualizer(ctx, st.canvas, {
        width: d.w, height: d.h, pixelRatio: d.r, textureRatio: 1
      });
    } catch (e) { st.err = "可视化初始化失败：" + ((e && e.message) || e); return false; }
    try { st.viz.connectAudio(st.analyser); } catch (e) {}
    var pick = defaultPreset();
    try {
      var saved = localStorage.getItem("xzWavePreset");
      var si = st.names.indexOf(saved);
      if (si >= 0) pick = si;
    } catch (e) {}
    setPreset(pick, 0);
    startLoop();
    return true;
  }

  /* 首次打开的默认预设：挑几套画面稳、出效果快的（没有就退回第一套） */
  var PREF = ["mindblob", "tokamak", "Paint Spill", "Star Of Annon", "alien fish pond", "Reaction Diffusion", "fata morgana", "Wormhole", "mandelbox"];
  function defaultPreset() {
    for (var p = 0; p < PREF.length; p++) {
      for (var i = 0; i < st.names.length; i++) {
        if (st.names[i].indexOf(PREF[p]) >= 0) return i;
      }
    }
    return 0;
  }

  function shortName(n) {
    var m = String(n).split(" - ");
    return (m[m.length - 1] || String(n)).replace(/^\d+\s+/, "").slice(0, 14);
  }
  function setPreset(i, blend) {
    if (!st.viz || !st.names.length) return;
    i = ((i % st.names.length) + st.names.length) % st.names.length;
    st.pi = i;
    var name = st.names[i];
    try { st.viz.loadPreset(st.presets[name], blend === undefined ? 2.7 : blend); } catch (e) {}
    var btn = byId("xzWavePreset");
    if (btn) btn.textContent = "下一套 · " + shortName(name);
    try { localStorage.setItem("xzWavePreset", name); } catch (e) {}
  }
  function nextPreset() {
    if (!st.names.length) return;
    var n = Math.floor(Math.random() * st.names.length);
    if (n === st.pi) n = (n + 1) % st.names.length;
    setPreset(n);
    st.rotT = Date.now();
  }

  function currentMuAudio() {
    try {
      if (typeof muAudio !== "undefined" && muAudio && (muAudio.src || muAudio.currentSrc)) return muAudio;
    } catch (e) {}
    return null;
  }

  function corsOk(url) {
    if (!url) return Promise.resolve(false);
    try {
      var u = new URL(url, location.href);
      if (u.origin === location.origin) return Promise.resolve(true);
    } catch (e) { return Promise.resolve(false); }
    if (!window.fetch) return Promise.resolve(false);
    return fetch(url, { method: "GET", mode: "cors", credentials: "omit", headers: { Range: "bytes=0-0" } })
      .then(function (r) { return !!r && (r.ok || r.status === 206); })
      .catch(function () { return false; });
  }

  function attachNode(node, from) {
    if (!st.analyser || !node) return false;
    if (st.source && st.source !== node) { try { st.source.disconnect(); } catch (e) {} }
    try { node.connect(st.analyser); } catch (e) { return false; }
    st.source = node;
    st.hookedFrom = from || "";
    setInfo(from || "");
    setHint("");
    setMsg("");
    return true;
  }

  /* 把某个 <audio> 的元素接到 analyser 上（不碰 CSS / 播放状态） */
  function hookAudioElement(audio, from) {
    if (!audio || !st.ctx) return;
    if (st.ctx.state === "suspended") { try { st.ctx.resume(); } catch (e) {} }
    /* ① Chromium：captureStream 拿到实时流，原播放链路完全不动，也不受跨域限制 */
    if (typeof audio.captureStream === "function") {
      try {
        var ms = audio.captureStream();
        if (ms && ms.getAudioTracks && ms.getAudioTracks().length) {
          var msNode = st.ctx.createMediaStreamSource(ms);
          if (attachNode(msNode, (from || "") + " · 实时流")) return;
        }
      } catch (e) {}
    }
    /* ② 其它浏览器：先验证 CORS，通了才 createMediaElementSource（否则会把音频变静音） */
    var url = audio.currentSrc || audio.src || "";
    corsOk(url).then(function (ok) {
      if (st.hooked !== audio) return;
      if (!ok) { setHint("这首歌的音源是跨域的，接不了可视化（换一首，或点「本地音频」）"); return; }
      try {
        var node = srcMap ? srcMap.get(audio) : null;
        if (!node) {
          node = st.ctx.createMediaElementSource(audio);
          if (srcMap) srcMap.set(audio, node);
        }
        /* createMediaElementSource 之后声音只走 AudioContext，必须再接回扬声器，否则无声 */
        try { node.connect(st.ctx.destination); } catch (e) {}
        attachNode(node, from);
      } catch (e) { setHint("音源挂接失败：" + ((e && e.message) || e)); }
    });
  }

  function followMuAudio() {
    if (st.local.live) return;
    var a = currentMuAudio();
    if (!a || a === st.hooked) return;
    var from = "站内正在播放";
    try {
      var md = (typeof muNowModel === "function") ? muNowModel() : null;
      if (md && md.kind === "bili") { st.hooked = a; setHint("B 站视频接不了可视化，点「本地音频」试试"); return; }
      if (md && md.song) from = (md.song.t || "正在播放") + (md.song.a ? " · " + md.song.a : "");
    } catch (e) {}
    st.hooked = a;
    setSrcLabel("站内 · " + from);
    hookAudioElement(a, from);
  }

  function startLoop() {
    if (st.raf) return;
    var tick = function () {
      if (!st.open) { st.raf = 0; return; }
      try { if (st.viz) st.viz.render(); } catch (e) {}
      var now = Date.now();
      if (st.auto && st.rotT && now - st.rotT > 40000) nextPreset();
      if (now - st.hookT > 1200) { st.hookT = now; followMuAudio(); }
      st.raf = window.requestAnimationFrame(tick);
    };
    st.raf = window.requestAnimationFrame(tick);
  }

  function loadLocal(files) {
    var ok = files.filter(function (f) {
      return /^audio\//.test(f.type || "") || /\.(mp3|m4a|aac|ogg|oga|wav|flac|opus)$/i.test(f.name || "");
    });
    if (!ok.length) { setHint("这些文件不是音频"); return; }
    try { var a0 = currentMuAudio(); if (a0 && !a0.paused) a0.pause(); } catch (e) {}
    var L = st.local;
    L.files = ok; L.i = 0; L.live = true;
    if (!L.audio) {
      var la = new Audio();
      la.preload = "auto";
      L.audio = la;
      la.onended = function () { if (L.i + 1 < L.files.length) playLocal(L.i + 1); else setHint("播放完了 · 点「本地音频」再选"); };
    }
    playLocal(0);
  }
  function playLocal(i) {
    var L = st.local;
    if (!L.files.length) return;
    L.i = i;
    var f = L.files[i];
    if (L.url) { try { URL.revokeObjectURL(L.url); } catch (e) {} }
    L.url = URL.createObjectURL(f);
    st.hooked = null;
    L.audio.src = L.url;
    setSrcLabel("本地 · " + f.name);
    setInfo("本地 · " + f.name);
    var p = L.audio.play();
    if (p && p.catch) p.catch(function () { setHint("点一下「⏸ / ▶」开始播放"); });
    ensureLib().then(function () {
      if (!st.open) return;
      if (!initViz()) { setMsg(st.err || "可视化初始化失败"); return; }
      hookAudioElement(L.audio, "本地音频");
    }).catch(function () { setMsg("声浪资源加载失败（assets/js/butterchurn.min.js）"); });
  }

  function togglePlay() {
    var L = st.local;
    if (L.live && L.audio) {
      if (L.audio.paused) { var p = L.audio.play(); if (p && p.catch) p.catch(function () {}); }
      else L.audio.pause();
      return;
    }
    try { if (typeof muNowToggle === "function") { muNowToggle(); return; } } catch (e) {}
    var a = currentMuAudio();
    if (!a) return;
    if (a.paused) { var q = a.play(); if (q && q.catch) q.catch(function () {}); } else a.pause();
  }

  function recStart() {
    if (st.rec) { setHint("正在录……"); return; }
    if (!window.MediaRecorder || !st.canvas || !st.ctx) { setHint("这个浏览器不支持录制"); return; }
    try {
      var stream = st.canvas.captureStream(30);
      var dest = st.ctx.createMediaStreamDestination();
      if (st.analyser) st.analyser.connect(dest);
      var ats = dest.stream.getAudioTracks ? dest.stream.getAudioTracks() : [];
      for (var k = 0; k < ats.length; k++) stream.addTrack(ats[k]);
      var cands = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
      var mime = "";
      for (var c = 0; c < cands.length; c++) { if (window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(cands[c])) { mime = cands[c]; break; } }
      var mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      var chunks = [];
      st.rec = mr;
      mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = function () {
        try { if (st.analyser) st.analyser.disconnect(dest); } catch (e) {}
        if (st.recUrl) { try { URL.revokeObjectURL(st.recUrl); } catch (e) {} }
        st.recUrl = URL.createObjectURL(new Blob(chunks, { type: "video/webm" }));
        var btn = byId("xzWaveRec");
        btn.textContent = "保存 15s"; btn.classList.add("on");
        btn.onclick = function () {
          var a = document.createElement("a");
          a.href = st.recUrl; a.download = "shenglang-15s.webm";
          document.body.appendChild(a); a.click(); a.remove();
          btn.textContent = "录 15s"; btn.classList.remove("on"); btn.onclick = function () { recStart(); };
        };
        st.rec = null;
        setHint("已录好 · 点「保存 15s」下载");
      };
      mr.start();
      var btn = byId("xzWaveRec"), left = 15;
      btn.textContent = "录 15s… " + left;
      var iv = setInterval(function () {
        left--;
        if (left <= 0 || !st.rec) { clearInterval(iv); return; }
        btn.textContent = "录 15s… " + left;
      }, 1000);
      st.recTimer = setTimeout(function () { try { if (st.rec && st.rec.state !== "inactive") st.rec.stop(); } catch (e) {} }, 15000);
      setHint("正在录 15 秒画面 + 声音…");
    } catch (e) { setHint("录制失败：" + ((e && e.message) || e)); st.rec = null; }
  }

  function open() {
    buildUI();
    st.open = true;
    st.wrap.classList.add("on");
    st.wrap.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("xzw-lock");
    initCtx();
    if (st.ctx && st.ctx.state === "suspended") { try { st.ctx.resume(); } catch (e) {} }
    setMsg("声浪加载中…");
    ensureLib().then(function () {
      if (!st.open) return;
      if (!initViz()) { setMsg(st.err || "可视化初始化失败"); return; }
      setMsg("");
      st.rotT = Date.now();
      if (st.local.live && st.local.audio) {
        hookAudioElement(st.local.audio, "本地音频");
      } else {
        var a = currentMuAudio();
        if (a) { st.hooked = null; followMuAudio(); }
        else setHint("站内没有在播的歌 · 点「本地音频」选一首，或回音乐区点歌");
      }
    }).catch(function () { setMsg("声浪资源加载失败（assets/js/butterchurn.min.js）"); });
  }
  function close() {
    st.open = false;
    if (st.wrap) { st.wrap.classList.remove("on"); st.wrap.setAttribute("aria-hidden", "true"); }
    document.documentElement.classList.remove("xzw-lock");
    if (st.raf) { window.cancelAnimationFrame(st.raf); st.raf = 0; }
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
  }

  XZ.wave = {
    open: open,
    close: close,
    toggle: function () { if (st.open) close(); else open(); },
    nextPreset: nextPreset,
    state: function () {
      return {
        open: st.open, ready: st.ready, built: !!st.wrap, presets: st.names.length, pi: st.pi,
        local: !!st.local.live, ctx: st.ctx ? st.ctx.state : "", src: st.hookedFrom, err: st.err || "",
        hooked: !!st.source, canvasW: st.canvas ? st.canvas.width : 0, canvasH: st.canvas ? st.canvas.height : 0
      };
    }
  };

  window.addEventListener("resize", function () {
    if (st.viz && st.open && st.wrap) {
      try { var d = fitCanvas(); st.viz.setRendererSize(d.w, d.h, { pixelRatio: d.r }); } catch (e) {}
    }
  });
  document.addEventListener("keydown", function (e) {
    if (!st.open) return;
    var tag = (e.target && e.target.tagName) || "";
    if (e.key === "Escape") { close(); }
    else if (e.key === "n" || e.key === "N") { nextPreset(); }
    else if (e.key === " " && !/INPUT|TEXTAREA|SELECT/.test(tag)) { e.preventDefault(); togglePlay(); }
  });
})();