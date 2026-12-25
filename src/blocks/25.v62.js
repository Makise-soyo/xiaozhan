/* soyorin v62 · 学习体验 + 手机导航 + 空状态（在 v61 之后加载）
   1) 考研词表按 wordfreq 综合词频从高到低重排（数据层在 tools/split_en.cjs，本层把标签/文案接上）
   2) 单词本：点单词发音 · 「回想模式」（先遮住释义和例句，自己回想再翻开）· 继续上次（记住周/页）
   3) 学习页「学习足迹」：近 18 周打卡热力图 + 20 周词书网格（虚线空框 = 还没开始学的周，点格直接跳过去）
   4) 社交/内容页空状态：一句话 + 行动按钮（上传/去动漫/去聊动漫…）
   5) 手机端（≤979px）底部 5 格导航：首页 / 动漫 / 音乐 / 学习 / 更多（全部入口收进「更多」抽屉）
   版本标记：data-xz-ui=62 / window.__xzV62 / XZPatch.list 追加 ui62 */
(function () {
  "use strict";
  var LS = window.localStorage;

  /* ================= 0. 学习足迹日志（热力图数据来源） ================= */
  function pad2(n) { return n < 10 ? "0" + n : "" + n; }
  function dstr(d) { d = d || new Date(); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  var LOG = {};
  try { LOG = JSON.parse(LS.getItem("xzEngLog") || "{}") || {}; } catch (e) { LOG = {}; }
  function saveLog() { try { LS.setItem("xzEngLog", JSON.stringify(LOG)); } catch (e) {} }
  function logN(n, word) {
    n = n | 0; if (n <= 0) return;
    var k = dstr(), rec = LOG[k] || (LOG[k] = { n: 0 });
    rec.n = (rec.n || 0) + n;
    if (word) { rec.w = rec.w || {}; rec.w[word] = 1; }
    saveLog();
  }
  function dayCount(k) {
    var n = (LOG[k] && LOG[k].n) ? LOG[k].n : 0;
    try {
      var rr = (typeof enCheck !== "undefined" && enCheck) ? enCheck[k] : null;
      if (rr) {
        var c = Math.max((rr.newIds || []).length + (rr.revIds || []).length, Object.keys(rr.words || {}).length, Object.keys(rr.study || {}).length);
        var done = rr.done ? 5 : 0;
        if (c < done) c = done;
        if (c > n) n = c;
      }
    } catch (e) {}
    return n;
  }

  /* ================= 1. 学习足迹面板（热力图 + 20 周网格） ================= */
  function dashHtml(curWi) {
    var now = new Date(), todayK = dstr(now);
    var weeks = [];
    try { weeks = enKyWeeks(); } catch (e) { weeks = []; }
    var learned = (typeof enLearned !== "undefined" && enLearned) ? enLearned : { has: function () { return false; } };
    var streak = 0, totalDays = 0;
    try { streak = enStreak(); totalDays = enDoneDays(); } catch (e) {}
    // 热力图：18 列 × 7 行（周日开头），最后一列到今天
    var end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - end.getDay() - 17 * 7);
    var cols = "", col = "", active = 0, day = new Date(start), totalWords = 0;
    while (day <= end) {
      var k = dstr(day), n = dayCount(k), lv = 0;
      if (n > 0) { lv = n >= 30 ? 4 : n >= 15 ? 3 : n >= 5 ? 2 : 1; active++; totalWords += n; }
      col += '<i' + (lv ? ' class="l' + lv + (k === todayK ? " today" : "") + '"' : (k === todayK ? ' class="today"' : "")) + ' title="' + k + (n ? " · 学习 " + n + " 词" : " · 未学习") + '"></i>';
      if (day.getDay() === 6 || day.getTime() === end.getTime()) { cols += '<div class="xz62-heat-col">' + col + "</div>"; col = ""; }
      day.setDate(day.getDate() + 1);
    }
    var todayN = dayCount(todayK);
    var wg = "";
    for (var i = 0; i < weeks.length; i++) {
      var arr = weeks[i], l = 0;
      for (var j = 0; j < arr.length; j++) if (learned.has(arr[j].w)) l++;
      var pct = Math.round(l / Math.max(1, arr.length) * 100);
      var cls = l === 0 ? " xz62-wg-empty" : (l >= arr.length ? " xz62-wg-done" : " xz62-wg-part");
      if (i === curWi) cls += " xz62-wg-on";
      var tag = l === 0 ? "空" : (l >= arr.length ? "✓" : pct + "%");
      wg += '<button type="button" class="xz62-wg' + cls + '" data-xz62-w="' + i + '" title="第 ' + (i + 1) + " 周：已学 " + l + " / " + arr.length + " 词" + (l === 0 ? "（还是空的，点一下去学）" : "") + '"><b>第 ' + (i + 1) + " 周</b><em>" + tag + "</em><span>" + l + "/" + arr.length + '</span><i><s style="width:' + pct + '%"></s></i></button>';
    }
    return '<div class="xz62-dash" id="xz62Dash">' +
      '<div class="xz62-dash-hd"><div><b>📊 学习足迹</b><span>近 18 周打卡热力图 · 20 周词书进度（虚线空框 = 还没开始学的周，点格子直接跳过去）</span></div>' +
      '<div class="xz62-kpi"><span>🔥 连续 <b>' + streak + "</b> 天</span><span>累计打卡 <b>" + totalDays + "</b> 天</span><span>近 18 周活跃 <b>" + active + "</b> 天</span><span>近 18 周学词 <b>" + totalWords + '</b></span><span>今日 <b>' + todayN + "</b> 词</span></div></div>" +
      '<div class="xz62-heat" role="img" aria-label="近 18 周学习热力图">' + cols + "</div>" +
      '<div class="xz62-heat-lg">少<i></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>多 · 每格一天（悬停看日期与词数）</div>' +
      '<div class="xz62-wgrid">' + wg + "</div>" +
      '<div class="xz62-wlegend"><span><i class="e"></i>空（没开学）</span><span><i class="p"></i>在学</span><span><i class="d"></i>已学完</span><span>当前所在周有金色描边</span></div>' +
      "</div>";
  }
  function bindDash(wrap, host) {
    wrap.querySelectorAll("[data-xz62-w]").forEach(function (b) {
      b.onclick = function () {
        var wi2 = parseInt(b.getAttribute("data-xz62-w"), 10) || 0;
        try { enKyWeek = wi2; enKyPage = 1; enKyQuiz = null; enKySearch = ""; } catch (e) {}
        try { LS.setItem("xzEngKyWeek", String(wi2)); } catch (e) {}
        window.drawEnKyBook(host);
      };
    });
  }

  /* ================= 2. 继续上次（记住周 + 页） ================= */
  function readPos() { try { return JSON.parse(LS.getItem("xz62KyPos") || "null"); } catch (e) { return null; } }
  function savePos() {
    try {
      var wi = (typeof enKyWeekNo === "function") ? enKyWeekNo() : 0;
      var pg = (typeof enKyPage === "number" && enKyPage > 0) ? enKyPage : 1;
      LS.setItem("xz62KyPos", JSON.stringify({ w: wi, p: pg, t: Date.now() }));
    } catch (e) {}
  }
  function agoTx(t) {
    var s = Math.max(0, Math.round((Date.now() - (t || 0)) / 1000));
    if (s < 60) return "刚刚";
    if (s < 3600) return Math.round(s / 60) + " 分钟前";
    if (s < 86400) return Math.round(s / 3600) + " 小时前";
    return Math.round(s / 86400) + " 天前";
  }
  function resumeHtml(curWi, curPage) {
    var p = readPos();
    if (!p || typeof p.w !== "number" || typeof p.p !== "number") return "";
    if (p.w === curWi && p.p === curPage) return "";
    var total = 0; try { total = enKyWeeks().length; } catch (e) {}
    if (p.w < 0 || (total && p.w >= total)) return "";
    return '<button type="button" class="xz62-resume" id="xz62Resume"><span class="xz62-rmain">▶ <b>继续上次</b>：第 ' + (p.w + 1) + " 周 · 第 " + p.p + ' 页</span><span class="xz62-rsub">' + agoTx(p.t) + " · 点这里回到上次学到的地方</span></button>";
  }

  /* ================= 3. 单词本增强（由 drawEnKyBook 包装层调用） ================= */
  var recall = false;
  try { recall = LS.getItem("xzEngKyRecall") === "1"; } catch (e) {}

  function enhanceKy(host) {
    if (!host) return;
    var wrap = host.querySelector(".ky-wrap");
    if (!wrap) return;
    var wi = enKyWeekNo(), pg = (typeof enKyPage === "number" && enKyPage > 0) ? enKyPage : 1;

    // 3.1 顶部：继续上次 + 学习足迹
    var oldDash = wrap.querySelector("#xz62Dash");
    if (oldDash) oldDash.remove();
    var oldResume = wrap.querySelector("#xz62Resume");
    if (oldResume) oldResume.remove();
    wrap.insertAdjacentHTML("afterbegin", resumeHtml(wi, pg) + dashHtml(wi));
    bindDash(wrap, host);
    var rb = wrap.querySelector("#xz62Resume");
    if (rb) rb.onclick = function () {
      var p = readPos(); if (!p) return;
      try { enKyWeek = p.w; enKyPage = p.p; enKySearch = ""; enKyQuiz = null; } catch (e) {}
      window.drawEnKyBook(host);
    };

    // 3.2 回想模式开关（放进工具栏）
    var tb = wrap.querySelector(".ky-toolbar");
    if (tb && !tb.querySelector("#kyRecallBtn")) {
      var rc = document.createElement("button");
      rc.type = "button"; rc.id = "kyRecallBtn";
      rc.className = "ky-chip" + (recall ? " on" : "");
      rc.title = "先遮住中文释义和例句，自己回想一遍再翻开";
      rc.textContent = recall ? "🙈 回想模式：开" : "🙈 回想模式";
      rc.onclick = function () {
        recall = !recall;
        try { LS.setItem("xzEngKyRecall", recall ? "1" : "0"); } catch (e) {}
        window.drawEnKyBook(host);
      };
      var anchor = tb.querySelector("#kyShuffleBtn") || tb.querySelector("#kyBlurBtn");
      if (anchor && anchor.nextSibling) tb.insertBefore(rc, anchor.nextSibling); else tb.appendChild(rc);
    }

    // 3.3 卡片：点词发音 + 回想遮罩
    wrap.querySelectorAll(".ky-card").forEach(function (card) {
      var w = card.getAttribute("data-ky-word") || "";
      var wd = card.querySelector(".ky-word");
      if (wd) { wd.title = "点一下听发音"; wd.onclick = function () { try { enSpeak(w); } catch (e) {} }; }
      if (recall) {
        card.classList.add("xz62-recall");
        var head = card.querySelector(".ky-head");
        if (head && !card.querySelector(".xz62-cover")) {
          head.insertAdjacentHTML("afterend", '<button type="button" class="xz62-cover">🙈 先自己回想：读音 → 词义 → 例句，想好了点这里翻开</button>');
          var cv = card.querySelector(".xz62-cover");
          cv.onclick = function () { card.classList.add("xz62-open"); };
        }
      }
    });

    // 3.4 位置记录：翻页 / 标记学会 / 本页全标 / 抽查（只是切周看看不算「学到哪了」，不覆盖上次位置）
    function onAct(fn) {
      return function () { setTimeout(function () { try { fn(); } catch (e) {} }, 0); };
    }
    var pv = wrap.querySelector("#kyPrev"), nx = wrap.querySelector("#kyNext");
    if (pv) pv.addEventListener("click", onAct(function () { savePos(); }));
    if (nx) nx.addEventListener("click", onAct(function () { savePos(); }));
    wrap.querySelectorAll("[data-ky-learn]").forEach(function (b) {
      b.addEventListener("click", function () {
        var w = b.getAttribute("data-ky-learn") || "";
        setTimeout(function () {
          if (w && enLearned.has(w)) logN(1, w);
          savePos();
          var w2 = wrap.querySelector(".ky-wrap") || host;
          var d = (host.querySelector("#xz62Dash")); if (d) { d.outerHTML = dashHtml(enKyWeekNo()); bindDash(host, host); }
          var bar = host.querySelector(".ky-stat"); if (bar) { try { var tl = enKyList().filter(function (it) { return enLearned.has(it.w); }).length; var wks = enKyWeeks()[enKyWeekNo()] || []; var wl = wks.filter(function (it) { return enLearned.has(it.w); }).length; var bs = bar.querySelectorAll("b"); if (bs[0]) bs[0].textContent = tl; if (bs[1]) bs[1].textContent = wl; } catch (e) {} }
        }, 0);
      });
    });
    var lp = wrap.querySelector("#kyLearnPage");
    if (lp) lp.addEventListener("click", function () {
      setTimeout(function () {
        var n = host.querySelectorAll(".ky-card").length;
        logN(n);
        savePos();
        var d = host.querySelector("#xz62Dash"); if (d) { d.outerHTML = dashHtml(enKyWeekNo()); bindDash(host, host); }
      }, 0);
    });
    var ql = wrap.querySelector("#kyQuizLearned");
    if (ql) ql.addEventListener("click", function () {
      setTimeout(function () {
        var w = "";
        try { var it = enQuiz && enQuiz.items && enQuiz.items[enQuiz.idx]; if (it) w = it.w; } catch (e) {}
        if (!w) { try { var it2 = enKyQuiz && enKyQuiz.items && enKyQuiz.items[enKyQuiz.idx]; if (it2) w = it2.w; } catch (e) {} }
        if (w && enLearned.has(w)) logN(1, w);
      }, 0);
    });

    // 3.5 「未学会」筛选下如果本周已清空，给一个跳到下一个还有没学完的周的按钮
    var emp = wrap.querySelector(".ky-empty");
    if (emp && enKyFilter === "unlearned" && !enKySearch && !emp.querySelector(".xz62-nextw")) {
      var weeksArr = [];
      try { weeksArr = enKyWeeks(); } catch (e) {}
      var nextWi = -1;
      for (var d2 = 1; d2 <= weeksArr.length; d2++) {
        var xx = (wi + d2) % weeksArr.length;
        var hasTodo = false;
        for (var q = 0; q < weeksArr[xx].length; q++) if (!enLearned.has(weeksArr[xx][q].w)) { hasTodo = true; break; }
        if (hasTodo) { nextWi = xx; break; }
      }
      if (nextWi >= 0) {
        var nb = document.createElement("button");
        nb.type = "button"; nb.className = "ky-toolbtn solid xz62-nextw";
        nb.textContent = "跳到第 " + (nextWi + 1) + " 周（还有未学会的）→";
        nb.onclick = function () {
          try { enKyWeek = nextWi; enKyPage = 1; } catch (e) {}
          try { LS.setItem("xzEngKyWeek", String(nextWi)); } catch (e) {}
          savePos();
          window.drawEnKyBook(host);
        };
        emp.appendChild(nb);
      }
    }
  }

  /* v64：英语块改为懒加载，drawEnKyBook 可能还没随内联脚本定义 → 改成「可延后安装」：
     内联加载时若已存在就立即包；否则登记 window.__xz62InstallKyBook，等 tab-english.js 加载完回调安装 */
  function xz62InstallKyBook() {
    if (xz62InstallKyBook.done) return;
    if (typeof window.drawEnKyBook !== "function") return;
    xz62InstallKyBook.done = true;
    var _drawEnKyBook = window.drawEnKyBook;
    window.drawEnKyBook = function (host) {
      try { _drawEnKyBook.apply(this, arguments); } catch (e) { console.warn("xz62 ky render:", e); }
      try { enhanceKy(host); } catch (e) { console.warn("xz62 ky enhance:", e); }
    };
  }
  window.__xz62InstallKyBook = xz62InstallKyBook;
  xz62InstallKyBook();

  /* ================= 4. 空状态：一句话 + 行动按钮 ================= */
  var EMPTY_ACT = {
    album: [["＋ 上传第一张照片", "up"], ["去动漫挑一部", "anime"]],
    rating: [["去动漫挑一部打分", "anime"]],
    topics: [["去动漫库逛逛", "anime"]],
    wall: [["去动漫库找话题", "anime"]],
    members: [["去相册传张照片", "album"]],
    feed: [["去动漫挑一部", "anime"], ["去相册", "album"]]
  };
  function enhanceEmpty() {
    var acts = EMPTY_ACT[tab];
    if (!acts) return;
    var main = document.getElementById("main");
    if (!main) return;
    if (main.querySelector(".xz62-ecta")) return; // 一页只挂一组行动按钮，避免同页重复
    var els = main.querySelectorAll(".empty, .x-empty, .hint");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.getAttribute("data-xz62") === "1") continue;
      var tx = (el.innerText || "").trim();
      if (!tx || tx.length > 140) continue;
      if (!/(还没|还空着|暂无|没有|空着|第一位)/.test(tx)) continue;
      el.setAttribute("data-xz62", "1");
      if (el.querySelector("button, a")) continue;
      var box = document.createElement("div");
      box.className = "xz62-ecta";
      acts.forEach(function (a) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = a[0];
        b.onclick = function () {
          if (a[1] === "up") {
            var up = document.getElementById("upBtn") || main.querySelector(".upload-btn");
            if (up) { up.click(); return; }
            goTab("album");
          } else goTab(a[1]);
        };
        box.appendChild(b);
      });
      el.appendChild(box);
      return;
    }
  }

  /* ================= 5. 手机端底部 5 格导航 + 更多抽屉 ================= */
  function ic(inner) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>"; }
  var MIC = {
    home: ic('<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>'),
    anime: ic('<rect x="3" y="5" width="18" height="13" rx="3"/><path d="M10 9l4.5 2.5L10 14z" fill="currentColor" stroke="none"/><path d="M8 21h8"/>'),
    music: ic('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
    study: ic('<path d="M4 5.5c2.5-.8 5.5-.8 8 .8 2.5-1.6 5.5-1.6 8-.8v13c-2.5-.8-5.5-.8-8 .8-2.5-1.6-5.5-1.6-8-.8z"/><path d="M12 6.3v13"/>'),
    more: ic('<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>')
  };
  var MTABS = [["home", "首页", "home"], ["anime", "动漫", "anime"], ["music", "音乐", "music"], ["english", "学习", "study"]];
  function moreGroups() {
    var html = "";
    try {
      BOARDS.forEach(function (bd) {
        html += '<div class="xz62-more-g"><b>' + bd.name + '</b><div class="xz62-more-gs">' + bd.tabs.map(function (t) {
          return '<button type="button" data-xz62-mg="' + t[0] + '">' + t[1] + "</button>";
        }).join("") + "</div></div>";
      });
    } catch (e) {}
    return html || '<div class="hint">导航数据还没准备好，稍后再试。</div>';
  }
  function openMore() {
    var sh = document.getElementById("xz62More"); if (!sh) return;
    sh.classList.add("on");
  }
  function closeMore() { var sh = document.getElementById("xz62More"); if (sh) sh.classList.remove("on"); }
  function buildMBar() {
    if (document.getElementById("xz62MBar")) return;
    var nav = document.createElement("nav");
    nav.id = "xz62MBar"; nav.setAttribute("aria-label", "手机底部导航");
    nav.innerHTML = MTABS.map(function (t) {
      return '<button type="button" class="xz62-mb" data-xz62-go="' + t[0] + '" aria-label="' + t[1] + '">' + MIC[t[2]] + "<span>" + t[1] + "</span></button>";
    }).join("") + '<button type="button" class="xz62-mb" data-xz62-more="1" aria-label="更多入口">' + MIC.more + "<span>更多</span></button>";
    document.body.appendChild(nav);
    var sh = document.createElement("div");
    sh.id = "xz62More"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-label", "全部入口");
    sh.innerHTML = '<div class="xz62-more-box"><div class="xz62-more-hd"><b>全部入口</b><button type="button" id="xz62MoreClose">关闭</button></div>' + moreGroups() + "</div>";
    document.body.appendChild(sh);
    nav.querySelectorAll("[data-xz62-go]").forEach(function (b) {
      b.onclick = function () { try { goTab(b.getAttribute("data-xz62-go")); } catch (e) {} };
    });
    nav.querySelector("[data-xz62-more]").onclick = openMore;
    sh.addEventListener("click", function (e) { if (e.target === sh) closeMore(); });
    sh.querySelector("#xz62MoreClose").onclick = closeMore;
    sh.querySelectorAll("[data-xz62-mg]").forEach(function (b) {
      b.onclick = function () { closeMore(); try { goTab(b.getAttribute("data-xz62-mg")); } catch (e) {} };
    });
  }
  function syncMBar() {
    var nav = document.getElementById("xz62MBar"); if (!nav) return;
    var logged = (typeof me !== "undefined") && !!me;
    nav.style.display = logged ? "" : "none";
    if (!logged) { closeMore(); return; }
    var bd = null; try { bd = boardOf(tab); } catch (e) {}
    nav.querySelectorAll("[data-xz62-go]").forEach(function (b) {
      var k = b.getAttribute("data-xz62-go"), on = false;
      if (k === "home") on = (tab === "home");
      else if (k === "english") on = (tab === "english");
      else on = !!(bd && bd.id === k);
      b.classList.toggle("on", on);
    });
    var emb = nav.querySelector("[data-xz62-more]");
    if (emb) emb.classList.toggle("on", !nav.querySelector(".xz62-mb.on"));
    var sh = document.getElementById("xz62More");
    if (sh) sh.querySelectorAll("[data-xz62-mg]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-xz62-mg") === tab); });
  }
  var xz62Obs = null, xz62EmptyT = null;
  function watchMain() {
    var main = document.getElementById("main");
    if (!main || typeof MutationObserver === "undefined") return;
    try { if (xz62Obs) xz62Obs.disconnect(); } catch (e) {}
    xz62Obs = new MutationObserver(function () {
      if (xz62EmptyT) clearTimeout(xz62EmptyT);
      xz62EmptyT = setTimeout(function () { try { enhanceEmpty(); } catch (e) {} }, 100);
    });
    xz62Obs.observe(main, { childList: true, subtree: true });
  }

  /* ================= 6. 渲染后钩子 ================= */
  function afterRender() {
    try { buildMBar(); syncMBar(); } catch (e) { console.warn("xz62 mbar:", e); }
    try { watchMain(); } catch (e) {}
    try { enhanceEmpty(); } catch (e) { console.warn("xz62 empty:", e); }
  }
  var _renderApp = window.renderApp;
  window.renderApp = function () {
    var r = _renderApp.apply(this, arguments);
    afterRender();
    return r;
  };
  try {
    var _signOut = window.signOut;
    if (typeof _signOut === "function") {
      window.signOut = function () {
        var r = _signOut.apply(this, arguments);
        try { var n = document.getElementById("xz62MBar"); if (n) n.style.display = "none"; closeMore(); } catch (e) {}
        return r;
      };
    }
  } catch (e) {}

  /* 顺手补一个老竞态：聊动漫（renderExchange）异步拉完数据时如果已经切走，#xBody 没了会抛 TypeError；这里的包装让绘制先判空 */
  ["drawWallPage", "drawReqPage", "drawScenePage", "drawFilePage"].forEach(function (nm) {
    try {
      var _f = window[nm];
      if (typeof _f !== "function") return;
      window[nm] = function () {
        if (!document.getElementById("xBody")) return;
        return _f.apply(this, arguments);
      };
    } catch (e) {}
  });

  /* ================= 7. 版本标记 ================= */
  window.addEventListener("resize", function () { try { syncMBar(); } catch (e) {} });
  document.documentElement.setAttribute("data-xz-ui", "62");
  window.__xzV62 = { ver: 62, freqSorted: true, kyResume: true, kyRecall: true, wordSpeak: true, heatmap: true, weekGrid: true, mobileBar: true, emptyStates: true };
  try { if (window.XZPatch && XZPatch.list && !XZPatch.list.some(function (p) { return p.name === "ui62"; })) XZPatch.list.push({ name: "ui62", ok: true }); } catch (e) {}
})();