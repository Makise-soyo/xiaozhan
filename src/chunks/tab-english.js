/* soyorin v64 · 懒加载块：英语学习区 / 爱素文区（含全部内联文本数据）
   —— 由 src/blocks/10.main.js 拆出（原 11969–15388 行），进入「学习」或「爱素文区」tab 时由 XZMod.ensure('english') 加载。
   末尾附带：v59 的英语词库按需加载包装 + v62 的单词本增强钩子（原先在各自补丁层里，加载时就会引用本块函数）。 */
/* ===================== 二次元英语学习区 ===================== */
const EN_CATS = [["all","全部"],["band","乐队"],["school","校园"],["feel","情绪"],["life","人生"],["battle","战斗"]];

let EN_WORDS = [];
let EN_PHRASES = [];
let EN_MYGO = [];
let enSub = "checkin", enCat = "all", enQ = "", enLearned = new Set(), enQuiz = null;
let enW6 = "all";
let enZone = "home", enReadSub = "reading", enShowList = false, enShowPhr = false, enShowFav = false, enShowBooks = false;
/* ---- 每日一句 · 动漫口语 ---- */
const EN_DAILY_SAY = [
 {
  "en": "Long time no see! How have you been?",
  "zh": "好久不见！你最近怎么样？",
  "note": "How have you been? 是问近况的常用问候，比 How are you 更关心「这段时间过得怎样」。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "Don't worry. Take your time.",
  "zh": "别着急，慢慢来。",
  "note": "take one's time：从容地慢慢做，用来安慰催促中的人。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "I'm not sure whether I can make it.",
  "zh": "我不确定自己能不能赶到 / 能不能做到。",
  "note": "make it：赶上；做到；成功，口语超高频。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "It's up to you.",
  "zh": "由你决定。",
  "note": "be up to sb.：由某人决定，例：The choice is up to you.",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "I can't help laughing when I watch this scene.",
  "zh": "看到这一幕我忍不住笑了。",
  "note": "can't help doing sth.：忍不住做某事；注意后面接 doing。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "What do you think of the ending?",
  "zh": "你觉得这个结局怎么样？",
  "note": "What do you think of ...? 问看法最常用的句型，of 后接名词或 doing。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "Let's give it a try!",
  "zh": "我们试一试吧！",
  "note": "give it a try 比 try 更口语化，语气轻松。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "I've been looking forward to this concert for months.",
  "zh": "我期待这场演唱会好几个月了。",
  "note": "have been doing：现在完成进行时，表示从过去一直持续到现在；look forward to 后接名词或 doing。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "No wonder everyone loves her.",
  "zh": "难怪大家都喜欢她。",
  "note": "No wonder + 陈述句：难怪……（wonder 后不加 that 也可以）。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "It reminds me of my first live.",
  "zh": "这让我想起我的第一场 live。",
  "note": "remind sb. of sth.：使某人想起某事。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "I'm really into this song lately.",
  "zh": "我最近真的很迷这首歌。",
  "note": "be into sth.：对……很感兴趣、很着迷（口语）。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "Never mind. It's not a big deal.",
  "zh": "没关系，没什么大不了的。",
  "note": "It's not a big deal：没什么大不了；Never mind 用来回应道歉。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "Could you say that again a little slower?",
  "zh": "你能再慢一点说一遍吗？",
  "note": "请对方重复时用 Could you ...? 比 Can you 更礼貌；a little slower 更委婉。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "I couldn't agree more.",
  "zh": "我再同意不过了。",
  "note": "couldn't agree more：用否定形式表达「最同意」，语气很强。",
  "src": "日常口语 · 二次元例句"
 }
];

/* ---- 收藏夹（localStorage: xzEngFav） ---- */
let enFav = new Set();
try{ enFav = new Set(JSON.parse(localStorage.getItem("xzEngFav") || "[]")); }catch(e){ enFav = new Set(); }
function enFavSave(){ try{ localStorage.setItem("xzEngFav", JSON.stringify([...enFav])); }catch(e){} }
function enFavToggle(w){ if (enFav.has(w)) enFav.delete(w); else enFav.add(w); enFavSave(); }
function enDailySay(){
  const d = new Date();
  const seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
  return EN_DAILY_SAY[seed % EN_DAILY_SAY.length];
}

try{ enLearned = new Set(JSON.parse(localStorage.getItem("xzEngLearned") || "[]")); }catch(e){ enLearned = new Set(); }

function enSaveLearned(){ try{ localStorage.setItem("xzEngLearned", JSON.stringify([...enLearned])); }catch(e){} }

let enSayAudio = null;
function enSpeakSystem(txt){
  try{
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return toast("这个浏览器不支持朗读");
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = "en-US"; u.rate = 0.9;
    try{
      const vs = window.speechSynthesis.getVoices ? (window.speechSynthesis.getVoices() || []) : [];
      const en = vs.find(v => /^en([-_]|$)/i.test(v.lang || ""));
      if (en) u.voice = en;
    }catch(e){}
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }catch(e){ toast("朗读失败"); }
}
function enSpeakOnline(txt, fallback){
  try{
    if (!enSayAudio){
      enSayAudio = new Audio();
      enSayAudio.preload = "auto";
      enSayAudio.onerror = () => {
        if (enSayAudio && enSayAudio._fb){
          enSayAudio._fb = false;
          enSpeakSystem(enSayAudio._txt || "");
        }
      };
    }
    enSayAudio._txt = txt;
    enSayAudio._fb = !!fallback;
    try{ if (window.speechSynthesis) window.speechSynthesis.cancel(); }catch(e){}
    enSayAudio.pause();
    enSayAudio.src = "https://dict.youdao.com/dictvoice?type=2&audio=" + encodeURIComponent(txt);
    const pr = enSayAudio.play();
    if (pr && pr.catch) pr.catch(() => {
      if (enSayAudio._fb){ enSayAudio._fb = false; if (fallback) enSpeakSystem(txt); }
    });
  }catch(e){ if (fallback) enSpeakSystem(txt); }
}
function enSpeak(txt){
  txt = String(txt == null ? "" : txt).trim();
  if (!txt) return;
  const plain = txt.replace(/[.!?。！？]+$/g, "");
  const words = plain.split(/\s+/).filter(Boolean).length;
  const canOnline = txt.length <= 36 && words <= 6 && !/[.!?。！？]/.test(txt.slice(0, -1));
  // 单词/短语优先走在线真人发音（夸克等国产浏览器 Web Speech 常常没有英文语音）；长句用系统朗读，失败再回退
  if (canOnline){ enSpeakOnline(txt, true); return; }
  if (window.speechSynthesis && window.SpeechSynthesisUtterance){ enSpeakSystem(txt); return; }
  enSpeakOnline(txt, false);
}

function enDaily(){
  const all = EN_WORDS.concat(EN_PHRASES.map(p => Object.assign({}, p, { w: p.p, pos: "" })), EN_CET6.filter(c => c.work && c.work !== "other"));
  const d = new Date();
  const seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
  return all[seed % all.length];
}

function enTagCls(t){ return t === "官方" ? " o" : t === "名句" ? " m" : ""; }

/* ---- 英语区 v21：学习大厅 · 等级 / 成就 / 阅读进度 ---- */
function enHubWordN(){ return Math.max(enSrsCount(), enLearned.size); }
function enHubLevel(){
  const n = enHubWordN();
  const L = [
    { min: 0, t: "围观路人" },
    { min: 10, t: "番剧萌新" },
    { min: 60, t: "台词学徒" },
    { min: 200, t: "生肉勇者" },
    { min: 450, t: "台词猎人" },
    { min: 900, t: "字幕组候补" },
    { min: 2000, t: "二次元英语大师" }
  ];
  let i = 0; for (let j = 0; j < L.length; j++) if (n >= L[j].min) i = j;
  const cur = L[i], next = L[i + 1];
  const pct = next ? Math.min(100, Math.max(0, Math.round((n - cur.min) / (next.min - cur.min) * 100))) : 100;
  return { n: n, idx: i, cur: cur, next: next, pct: pct, remain: next ? Math.max(0, next.min - n) : 0 };
}
function enHubReadN(){ const rd = enRdDoneSet(); return EN_READING.filter(x => rd[x.id]).length; }
function enHubCultureN(){ const rd = enRdDoneSet(); return EN_CULTURE.filter(x => rd[x.id]).length; }
function enHubBadges(){
  const srsN = enSrsCount(), streak = enStreak(), doneDays = enDoneDays();
  const readN = enHubReadN(), cultN = enHubCultureN();
  const best = Math.max(enQuizBest(), enListenBest(), enSpellBest());
  return [
    { i: "🌱", t: "第一次打卡", d: "完成 1 天学习", ok: doneDays >= 1 },
    { i: "🔥", t: "连续 3 天", d: "连续打卡 3 天", ok: streak >= 3 },
    { i: "📚", t: "连续 7 天", d: "连续打卡 7 天", ok: streak >= 7 },
    { i: "💯", t: "百词斩", d: "学会 100 词", ok: srsN >= 100 },
    { i: "🏆", t: "五百词", d: "学会 500 词", ok: srsN >= 500 },
    { i: "📖", t: "阅读新星", d: "读完 5 篇文章", ok: readN >= 5 },
    { i: "📺", t: "番剧考古", d: "读完 3 篇季度档案", ok: cultN >= 3 },
    { i: "🎯", t: "小测达人", d: "任意测验答对 8 题", ok: best >= 8 }
  ];
}

let enKyWeek = 0, enKyFilter = "all", enKyBlur = true, enKyShuffle = false, enKyPage = 1, enKySearch = "", enKyQuiz = null;
try{
  enKyWeek = Math.max(0, parseInt(localStorage.getItem("xzEngKyWeek") || "0", 10) || 0);
  const f = localStorage.getItem("xzEngKyFilter"); if (f === "unlearned" || f === "learned" || f === "all") enKyFilter = f;
  enKyBlur = localStorage.getItem("xzEngKyBlur") !== "0";
  enKyShuffle = localStorage.getItem("xzEngKyShuffle") === "1";
}catch(e){}

function enKyList(){ return EN_BOOKS.kaoyan.list; }
function enKyWeeks(){ const L = enKyList(), out = []; for (let i = 0; i < L.length; i += 200) out.push(L.slice(i, i + 200)); return out; }
function enKyWeekNo(){ const n = enKyWeeks().length; return Math.min(Math.max(0, enKyWeek || 0), Math.max(0, n - 1)); }
function enKyHash(s){ let h = 2166136261; s = String(s || ""); for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function enKyEx2(it){
  /* v60: 优先用真实双语例句（词库里的 en2 / zh2，来自词典语料，按考研阅读风格挑选）；只有缺失时才退回模板 */
  if (it && it.en2) return { en: it.en2, zh: it.zh2 || "", real: true };
  const w = it.w || "", cn = it.cn || "";
  const templates = [
    ["The passage uses the word \"" + w + "\" to support its main argument.", "这篇文章用“" + w + "”一词来支持它的中心论点。"],
    ["Our teacher asked us to explain \"" + w + "\" in our own words after class.", "老师让我们课后用自己的话解释“" + w + "”。"],
    ["In the reading comprehension test, \"" + w + "\" appeared in the second paragraph.", "在阅读理解测试中，“" + w + "”出现在第二段。"],
    ["Try to use \"" + w + "\" in a sentence about your own study plan.", "试着用“" + w + "”造一个关于你学习计划的句子。"],
    ["The word \"" + w + "\" is marked as an important item in the exam outline.", "“" + w + "”一词在考试大纲中被标注为重点。"],
    ["After class, she wrote \"" + w + "\" in her vocabulary notebook and reviewed it twice.", "课后，她把“" + w + "”写进单词本并复习了两遍。"],
    ["The word \"" + w + "\" often appears in reading passages about education and technology.", "“" + w + "”常出现在有关教育与科技的阅读文章中。"],
    ["When you meet \"" + w + "\" in an exam, try to guess its meaning from the context first.", "考试中遇到“" + w + "”时，先试着根据上下文猜测词义。"]
  ];
  const t = templates[enKyHash(w + "|" + cn) % templates.length];
  return { en:t[0], zh:t[1] };
}
/* v61: 例句里的目标词高亮（真实例句 ② 位用；词形含 s/es/ed/d/ing/ly 屈折，找不到时退回词干前缀） */
function enHlWord(text, word){
  const w = String(word || "").trim().toLowerCase();
  const src = esc(text || "");
  if (w.length < 3) return src;
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let hit = null;
  try {
    const base = escRe(w);
    let re = new RegExp("\\b" + base + "(?:s|es|ed|d|ing|ly)?\\b", "i");
    let m = src.match(re);
    if (!m && w.length >= 5) { re = new RegExp("\\b" + escRe(w.slice(0, Math.max(4, w.length - 3))) + "[a-z]*\\b", "i"); m = src.match(re); }
    if (m) hit = m[0];
  } catch (e) { hit = null; }
  if (!hit) return src;
  let n = 0;
  const gre = new RegExp("\\b" + escRe(hit) + "\\b", "gi");
  return src.replace(gre, function (s, off, whole) { n++; return n <= 2 ? '<em class="ky-hl">' + s + "</em>" : s; });
}
function enKyExampleHtml(en, zh, word, isFirst){
  const enHtml = isFirst ? esc(en || "") : enHlWord(en || "", word);
  return `<div class="ky-ex"><button type="button" class="ky-ex-say" data-ky-say="${esc(en)}" title="朗读例句">🔊</button><div><b>${isFirst ? "① " : "② "}${enHtml}</b><span>${esc(zh || "")}</span></div></div>`;
}
function enKyCardHtml(it){
  const w = it.w || "", learned = enLearned.has(w);
  const ex2 = enKyEx2(it);
  const cnHtml = `<div class="ky-cn${enKyBlur ? " blur" : ""}" data-ky-cn title="${enKyBlur ? "点击显示中文释义" : "中文释义"}">${esc(it.cn || "")}</div>`;
  return `<div class="ky-card${learned ? " learned" : ""}" data-ky-word="${esc(w)}">
    <div class="ky-head">
      <span class="ky-word">${esc(w)}</span>
      <span class="ky-ipa">${esc(it.ipa || "")}</span>
      <span class="ky-pos">${esc(it.pos || "")}</span>
      ${it.freq ? `<span class="ky-freq">${esc(it.freq)}</span>` : ""}
    </div>
    ${cnHtml}
    ${enKyExampleHtml(it.en || "The word \"" + w + "\" is an important word in the postgraduate exam.", it.zh || "“" + w + "”是考研英语中的重要词汇。", w, true)}
    ${enKyExampleHtml(ex2.en, ex2.zh, w, false)}
    <div class="ky-acts">
      <button type="button" class="ky-learn${learned ? " on" : ""}" data-ky-learn="${esc(w)}">${learned ? "已学会 ✓" : "学会了"}</button>
      <button type="button" class="ky-say" data-ky-say="${esc(w)}">🔊 读单词</button>
      ${it.src ? `<span class="ky-freq" title="${esc(it.src)}">${esc(String(it.src).slice(0, 16))}</span>` : ""}
    </div>
  </div>`;
}
function enKyQuizPick(week){
  const pool = week.filter(it => !enLearned.has(it.w));
  const rest = week.filter(it => enLearned.has(it.w));
  const all = pool.concat(rest).slice().sort((a, b) => enKyHash(a.w + "q" + Date.now()) - enKyHash(b.w + "q" + Date.now()));
  return all.slice(0, Math.min(10, all.length));
}
function enKyQuizHtml(){
  const q = enKyQuiz; if (!q || !q.items || !q.items.length) return "";
  const it = q.items[q.idx];
  if (!it) return "";
  return `<div class="ky-quiz" id="kyQuizBox">
    <div class="ky-quiz-hd"><b>🎲 本周随机抽查 · 第 ${q.idx + 1} / ${q.items.length} 词</b><button type="button" class="ky-toolbtn" id="kyQuizExit">退出抽查</button></div>
    <div class="ky-quiz-word">${esc(it.w)} <span class="ky-ipa" style="font-size:12px">${esc(it.ipa || "")}</span></div>
    <div class="ky-quiz-cn">${q.show ? esc((it.pos ? it.pos + " " : "") + (it.cn || "")) : "先在心里想一想它的中文意思，再点「显示释义」"}</div>
    <div class="ky-quiz-acts">
      ${q.show ? "" : `<button type="button" class="ky-toolbtn solid" id="kyQuizShow">👁 显示释义</button>`}
      ${q.show ? `<button type="button" class="ky-toolbtn" id="kyQuizLearned">${enLearned.has(it.w) ? "已学会 ✓" : "标记学会了"}</button><button type="button" class="ky-toolbtn solid" id="kyQuizNext">${q.idx + 1 >= q.items.length ? "完成抽查 ✓" : "下一个 →"}</button>` : ""}
    </div>
  </div>`;
}
function drawEnKyBook(host){
  if (!host) return;
  const weeks = enKyWeeks();
  let wi = enKyWeekNo(); enKyWeek = wi;
  /* v60: 考研词库按周拆块懒加载 —— 当前周还没下载时先出占位，load 完 enMergeKyWeek 再重画 */
  const fullWeek = (EN_KY_WEEKS && EN_KY_WEEKS[wi]) || null;
  if (!fullWeek){
    if (!window.xzLoadData){ host.innerHTML = ""; return; }
    host.innerHTML = '<div class="xz-en-loading" role="status" aria-live="polite"><div class="xz-en-loading-in"><b>正在加载第 ' + (wi + 1) + ' 周词库…</b><span>每周约 200 词（含 2 条例句），下载一次后会缓存在浏览器里</span></div></div>';
    window.xzLoadData("ky:" + wi).then(function () {
      if (typeof tab === "undefined" || tab !== "english" || enZone !== "words") return;
      const h = document.getElementById("enBody"); if (h) drawEnKyBook(h);
    }, function () {
      if (typeof tab === "undefined" || tab !== "english" || enZone !== "words") return;
      const h = document.getElementById("enBody"); if (!h) return;
      h.innerHTML = '<div class="xz-en-loading" role="status" aria-live="polite"><div class="xz-en-loading-in xz-en-err"><b>第 ' + (wi + 1) + ' 周词库没加载出来</b><span>可能是网络波动，点一下重试</span><button type="button" class="xz-en-retry" id="xzKyRetry">重试</button></div></div>';
      const b = document.getElementById("xzKyRetry"); if (b) b.onclick = function () { drawEnKyBook(h); };
    });
    return;
  }
  const week = fullWeek;
  const total = enKyList().length;
  const totalLearned = enKyList().filter(it => enLearned.has(it.w)).length;
  const weekLearned = week.filter(it => enLearned.has(it.w)).length;
  const weekStart = wi * 200 + 1, weekEnd = wi * 200 + week.length;
  let list = week.slice();
  if (enKyFilter === "unlearned") list = list.filter(it => !enLearned.has(it.w));
  else if (enKyFilter === "learned") list = list.filter(it => enLearned.has(it.w));
  const kw = String(enKySearch || "").trim().toLowerCase();
  if (kw) list = list.filter(it => ((it.w || "") + " " + (it.cn || "") + " " + (it.pos || "")).toLowerCase().indexOf(kw) >= 0);
  if (enKyShuffle) list = list.slice().sort((a, b) => enKyHash(a.w + "|" + wi) - enKyHash(b.w + "|" + wi));
  const perPage = 24;
  const pages = Math.max(1, Math.ceil(list.length / perPage));
  if (enKyPage > pages) enKyPage = pages;
  if (enKyPage < 1) enKyPage = 1;
  const pageList = list.slice((enKyPage - 1) * perPage, enKyPage * perPage);
  const weekBtns = weeks.map((arr, i) => {
    const l = arr.filter(it => enLearned.has(it.w)).length;
    return `<button type="button" class="ky-week${i === wi ? " on" : ""}" data-ky-week="${i}"><b>第 ${i + 1} 周</b><span>${i * 200 + 1}–${i * 200 + arr.length} · 已学 ${l}/${arr.length}</span></button>`;
  }).join("");
  const pct = Math.round((weekLearned / Math.max(1, week.length)) * 100);
  const quizHtml = enKyQuizHtml();
  const gridHtml = pageList.length ? pageList.map(enKyCardHtml).join("") : `<div class="ky-empty">${kw ? "本周没有匹配「" + esc(kw) + "」的单词，试试清空搜索或切换筛选。" : (enKyFilter === "learned" ? "本周还没有标记为「学会了」的单词。" : enKyFilter === "unlearned" ? "本周单词已全部标记为「学会了」，太强了 🎉" : "本周暂无单词。")}</div>`;
  host.innerHTML = `<div class="ky-wrap">
    <div class="ky-top">
      <div><h3 class="serif">考研英语单词本</h3><p>每周 200 词一组，共 ${weeks.length} 周 · 共 ${total} 词 · 可模糊中文释义、标记学会并筛选 · 每词 2 个例句</p></div>
      <div class="ky-stat"><span>总学会 <b>${totalLearned}</b> / ${total}</span><span>本周学会 <b>${weekLearned}</b> / ${week.length}</span></div>
    </div>
    <div class="ky-bar"><i style="width:${pct}%"></i></div>
    <div class="ky-weeks" id="kyWeeks">${weekBtns}</div>
    <div class="ky-toolbar">
      <span class="ky-week on" style="cursor:default;padding:6px 11px"><b>第 ${wi + 1} 周</b><span>${weekStart}–${weekEnd} · ${week.length} 词</span></span>
      <input id="kySearch" class="ky-search" value="${esc(enKySearch)}" placeholder="在本周搜索单词 / 中文 / 词性…" autocomplete="off" spellcheck="false">
      <button type="button" class="ky-chip${enKyFilter === "all" ? " on" : ""}" data-ky-filter="all">全部</button>
      <button type="button" class="ky-chip${enKyFilter === "unlearned" ? " on" : ""}" data-ky-filter="unlearned">未学会</button>
      <button type="button" class="ky-chip${enKyFilter === "learned" ? " on" : ""}" data-ky-filter="learned">已学会</button>
      <button type="button" class="ky-chip${enKyBlur ? " on" : ""}" id="kyBlurBtn">${enKyBlur ? "🙈 中文已模糊" : "👁 中文已显示"}</button>
      <button type="button" class="ky-chip${enKyShuffle ? " on" : ""}" id="kyShuffleBtn">${enKyShuffle ? "🔀 乱序中" : "🔀 乱序"}</button>
      <button type="button" class="ky-toolbtn" id="kyQuizBtn">🎲 随机抽查 10 词</button>
      <button type="button" class="ky-toolbtn" id="kyLearnPage" ${pageList.length ? "" : "disabled"}>✓ 本页全标学会</button>
    </div>
    ${quizHtml}
    <div class="ky-grid" id="kyGrid">${gridHtml}</div>
    <div class="ky-pager">
      <button type="button" id="kyPrev" ${enKyPage <= 1 ? "disabled" : ""}>← 上一页</button>
      <span>第 ${enKyPage} / ${pages} 页 · 当前筛选 ${list.length} 词</span>
      <button type="button" id="kyNext" ${enKyPage >= pages ? "disabled" : ""}>下一页 →</button>
    </div>
  </div>`;
  const redraw = () => drawEnKyBook(host);
  host.querySelectorAll("[data-ky-week]").forEach(b => b.onclick = () => {
    enKyWeek = parseInt(b.dataset.kyWeek, 10) || 0; enKyPage = 1; enKyQuiz = null; enKySearch = "";
    try{ localStorage.setItem("xzEngKyWeek", String(enKyWeek)); }catch(e){}
    redraw();
  });
  const inp = document.getElementById("kySearch");
  if (inp){
    inp.oninput = () => { const v = inp.value; enKySearch = v; enKyPage = 1; redraw(); const ni = document.getElementById("kySearch"); if (ni){ ni.focus(); try{ ni.setSelectionRange(v.length, v.length); }catch(e){} } };
  }
  host.querySelectorAll("[data-ky-filter]").forEach(b => b.onclick = () => {
    enKyFilter = b.dataset.kyFilter || "all"; enKyPage = 1;
    try{ localStorage.setItem("xzEngKyFilter", enKyFilter); }catch(e){}
    redraw();
  });
  const bb = document.getElementById("kyBlurBtn"); if (bb) bb.onclick = () => { enKyBlur = !enKyBlur; try{ localStorage.setItem("xzEngKyBlur", enKyBlur ? "1" : "0"); }catch(e){} redraw(); };
  const sb = document.getElementById("kyShuffleBtn"); if (sb) sb.onclick = () => { enKyShuffle = !enKyShuffle; enKyPage = 1; try{ localStorage.setItem("xzEngKyShuffle", enKyShuffle ? "1" : "0"); }catch(e){} redraw(); };
  const qb = document.getElementById("kyQuizBtn"); if (qb) qb.onclick = () => { enKyQuiz = { items:enKyQuizPick(week), idx:0, show:false }; if (!enKyQuiz.items.length){ enKyQuiz = null; toast("本周没有可抽查的单词"); } redraw(); };
  const qs = document.getElementById("kyQuizShow"); if (qs) qs.onclick = () => { if (enKyQuiz){ enKyQuiz.show = true; redraw(); } };
  const ql = document.getElementById("kyQuizLearned"); if (ql) ql.onclick = () => { const it = enKyQuiz && enKyQuiz.items[enKyQuiz.idx]; if (it){ enLearned.add(it.w); enSaveLearned(); enKyQuiz.show = true; redraw(); } };
  const qn = document.getElementById("kyQuizNext"); if (qn) qn.onclick = () => { if (!enKyQuiz) return; if (enKyQuiz.idx + 1 >= enKyQuiz.items.length){ enKyQuiz = null; toast("抽查完成 ✓"); redraw(); } else { enKyQuiz.idx++; enKyQuiz.show = false; redraw(); } };
  const qx = document.getElementById("kyQuizExit"); if (qx) qx.onclick = () => { enKyQuiz = null; redraw(); };
  const lp = document.getElementById("kyLearnPage"); if (lp) lp.onclick = () => { pageList.forEach(it => enLearned.add(it.w)); enSaveLearned(); toast("本页 " + pageList.length + " 词已标记为学会"); redraw(); };
  const pv = document.getElementById("kyPrev"); if (pv) pv.onclick = () => { if (enKyPage > 1){ enKyPage--; redraw(); host.scrollIntoView({ behavior:"smooth", block:"start" }); } };
  const nx = document.getElementById("kyNext"); if (nx) nx.onclick = () => { if (enKyPage < pages){ enKyPage++; redraw(); host.scrollIntoView({ behavior:"smooth", block:"start" }); } };
  host.querySelectorAll("[data-ky-learn]").forEach(b => b.onclick = () => {
    const w = b.dataset.kyLearn || "";
    if (enLearned.has(w)) enLearned.delete(w); else enLearned.add(w);
    enSaveLearned(); redraw();
  });
  host.querySelectorAll("[data-ky-cn]").forEach(el => el.onclick = () => {
    if (el.classList.contains("blur")){ el.classList.remove("blur"); el.title = "中文释义"; }
  });
  host.querySelectorAll("[data-ky-say]").forEach(b => b.onclick = () => { try{ enSpeak(b.dataset.kySay || ""); }catch(e){} });
}

function renderEnglish(){
  const main = document.getElementById("main");
  if (!main) return;
  if (enZone !== "words" && enZone !== "read") enZone = "words";
  /* v60: 阅读拓展（文章 / 番剧文化 / 原话台词 / 专区指南 + 六级词库）整块按需加载，不进首屏 */
  if (enZone === "read" && !window.__xzEnReadReady && window.xzLoadData){
    main.innerHTML = '<div class="xz-en-loading" role="status" aria-live="polite"><div class="xz-en-loading-in"><b>正在加载阅读拓展…</b><span>作品专区 · 番剧文化 · 原话台词 · 小测验（首次约 0.9MB / gzip 约 220KB，之后走浏览器缓存）</span></div></div>';
    window.xzLoadData("en:read").then(function () {
      if (typeof tab === "undefined" || tab === "english") renderEnglish();
    }, function () {
      if (typeof tab !== "undefined" && tab !== "english") return;
      main.innerHTML = '<div class="xz-en-loading" role="status" aria-live="polite"><div class="xz-en-loading-in xz-en-err"><b>阅读拓展没加载出来</b><span>可能是网络波动，点一下重试</span><button type="button" class="xz-en-retry" id="xzEnReadRetry">重试</button></div></div>';
      var b = document.getElementById("xzEnReadRetry"); if (b) b.onclick = function () { renderEnglish(); };
    });
    return;
  }
  const now = new Date();
  const weeks = enKyWeeks();
  const total = enKyList().length;
  const learnedN = enKyList().filter(it => enLearned.has(it.w)).length;
  const subGroups = [
    ["作品专区", [["mono", "物语专区", "gw-monogatari"], ["mygo", "MyGO 专区", "gw-mygo"], ["kaguya", "辉夜专区", "gw-kaguya"]]],
    ["文化阅读", [["culture", "📺 番剧文化", ""], ["reading", "阅读区", ""]]],
    ["练习", [["quotes", "🎤 原话台词", ""], ["quiz", "小测验", ""]]]
  ];
  main.innerHTML = `
    <div class="en-hero">
      <div class="en-glow"></div>
      <div class="en-hero-top"><span class="hh-crest">POSTGRAD ENGLISH</span><span class="en-date">${now.getMonth() + 1}月${now.getDate()}日 · 考研英语单词本</span></div>
      <h2 class="serif">考研英语 · 单词本</h2>
      <p>按综合词频从高到低排（最高频在第 1 周）· 每周 200 词一组 · 可模糊中文 / 回想模式 / 标记学会与筛选 · 每个单词 2 条例句（① 二次元语境 + ② 真实例句）</p>
      <div class="en-stats">
        <div><b>${total}</b><span>考研词库</span></div>
        <div><b>${weeks.length}</b><span>周分组</span></div>
        <div><b id="enLearnedN">${learnedN}</b><span>已学会</span></div>
        <div><b>${enContentCount("reading", EN_READING)}</b><span>精读文章</span></div>
        <div><b>${enContentCount("culture", EN_CULTURE)}</b><span>番剧档案</span></div>
      </div>
    </div>
    <div class="en-zones two">
      <button class="en-zone${enZone === "words" ? " on" : ""}" data-ezone="words"><b>考研单词本</b><span>每周 200 词 · 模糊释义 · 两条例句 · 学会筛选</span></button>
      <button class="en-zone${enZone === "read" ? " on" : ""}" data-ezone="read"><b>阅读拓展</b><span>作品专区 · 番剧文化 · 原话台词 · 小测验</span></button>
    </div>
    ${enZone === "read" ? `<div class="en-navgroups">${subGroups.map(([label, arr]) => `<div class="en-navgroup"><span>${label}</span><div class="en-tabs en-subtabs">${arr.map(([k, t, c]) => `<button data-er="${k}" class="${c} ${enReadSub === k ? "on" : ""}">${t}</button>`).join("")}</div></div>`).join("")}</div>` : ""}
    <div class="en-flow">
      <div id="enDaily"></div>
      <div id="enBody"></div>
    </div>`;
  main.querySelectorAll("[data-ezone]").forEach(b => b.onclick = () => {
    if (enZone === b.dataset.ezone) return;
    enZone = b.dataset.ezone; enQuiz = null; enQ = ""; enRdId = null; enCultId = null; enStudy = null; enRdWork = "all"; enRdKind = "all";
    renderEnglish();
  });
  main.querySelectorAll("[data-er]").forEach(b => b.onclick = () => {
    enReadSub = b.dataset.er; enQuiz = null; enRdId = null; enCultId = null;
    main.querySelectorAll("[data-er]").forEach(x => x.classList.toggle("on", x === b));
    drawEnBody();
  });
  if (enZone === "read") drawEnDaily(); else { const d = document.getElementById("enDaily"); if (d) d.style.display = "none"; }
  drawEnBody();
}

function drawEnDaily(){
  const host = document.getElementById("enDaily");
  if (!host) return;
  const d = enDaily(), q = enDailySay();
  host.innerHTML = `<div class="en-dcard">
    <div class="en-dhd"><span class="en-dtag">每日一词</span><span>${d.tag === "官方" ? "官方英文" : d.tag === "名句" ? "名台词" : d.work ? (EN_WORK_META[d.work] || EN_WORK_META.other)[0] + " · 词库" : "二次元例句"}</span></div>
    <div class="en-dw"><b class="serif">${esc(d.w)}</b><span>${esc(d.ipa || "")}</span><button class="en-say" data-say="${esc(d.w)}" title="朗读">🔊</button></div>
    <div class="en-dcn">${esc(d.pos || "")} ${esc(d.cn)}</div>
    <div class="en-den">“${esc(d.en)}”</div>
    <div class="en-dzh">${esc(d.zh)}</div>
    <div class="en-src">—— ${esc(d.src)}${d.who ? " · " + esc(d.who) : ""}</div>
  </div>
  <div class="en-dcard en-saycard">
    <div class="en-dhd"><span class="en-dtag q">每日一句</span><span>动漫口语 · 今天这样说</span></div>
    <div class="en-den" style="margin-top:7px">“${esc(q.en)}”</div>
    <div class="en-dzh">${esc(q.zh)}</div>
    <div class="en-q-note"><b>口语点</b>${esc(q.note)}</div>
    <div class="en-q-sayrow"><button class="en-btn" id="enSayPlay">🔊 跟读一遍</button><span class="en-src">${esc(q.src)}</span></div>
  </div>`;
  host.querySelector("[data-say]").onclick = () => enSpeak(d.w);
  const qb = host.querySelector("#enSayPlay"); if (qb) qb.onclick = () => enSpeak(q.en);
}

function drawEnBody(){
  const host = document.getElementById("enBody");
  if (!host) return;
  const dcard = document.getElementById("enDaily");
  if (enZone === "words" || enZone === "home" || enZone === "study"){
    if (dcard) dcard.style.display = "none";
    drawEnKyBook(host);
    return;
  }
  if (dcard) dcard.style.display = (enReadSub === "reading" || enReadSub === "culture") ? "none" : "";
  if (enReadSub === "mono"){ drawEnGuide(host, "monogatari"); return; }
  if (enReadSub === "kaguya"){ drawEnGuide(host, "kaguya"); return; }
  if (enReadSub === "mygo"){ drawEnMygo(host); return; }
  if (enReadSub === "quotes"){ drawEnQuotes(host); return; }
  if (enReadSub === "quiz"){ drawEnQuiz(host); return; }
  if (enReadSub === "culture"){ drawEnCulture(host); return; }
  drawEnReading(host);
}

function enListKey(it){ return it.w || it.p; }

function enCard(it, isW){
  const k = enListKey(it);
  const on = enLearned.has(k);
  return `<div class="en-card">
    <div class="en-c-top">
      <div class="en-c-w"><b class="serif">${esc(k)}</b><span>${esc(it.ipa || "")}</span></div>
      ${isW ? `<button class="en-fav${enFav.has(k) ? " on" : ""}" data-fav="${esc(k)}" title="收藏到收藏夹">${enFav.has(k) ? "★" : "☆"}</button>` : ""}
      <button class="en-say" data-say="${esc(k)}" title="朗读">🔊</button>
      <button class="en-learn${on ? " on" : ""}" data-learn="${esc(k)}">${on ? "已学会 ✓" : "学会了"}</button>
    </div>
    <div class="en-c-cn">${it.pos ? `<i>${esc(it.pos)}</i>` : ""}${esc(it.cn)}</div>
    <div class="en-c-en"><span class="en-quote">“</span>${esc(it.en)}</div>
    <div class="en-c-zh">${esc(it.zh)}</div>
    <div class="en-c-src"><span>—— ${esc(it.src)}${it.who ? " · " + esc(it.who) : ""}<span class="en-tag${enTagCls(it.tag)}">${esc(it.tag || "例句")}</span></span><button class="en-exsay" data-say="${esc(it.en || "")}" title="朗读例句">🔊 例句</button></div>
  </div>`;
}

function drawEnList(){
  const wrap = document.getElementById("enList");
  if (!wrap) return;
  const isW = enSub === "words";
  const list = isW ? EN_WORDS : EN_PHRASES;
  const q = enQ.trim().toLowerCase();
  let items = list.filter(it => isW ? (enCat === "all" || it.cat === enCat) : true);
  if (q) items = items.filter(it => (enListKey(it) + " " + it.cn + " " + it.en + " " + it.zh + " " + (it.src || "")).toLowerCase().includes(q));
  wrap.innerHTML = `<div class="en-count">共 ${items.length} 条${q ? " · 搜索「" + esc(enQ) + "」" : ""}</div>` +
    (items.length ? items.map(it => enCard(it, isW)).join("") : `<div class="hint">没有找到匹配的内容，换个关键词试试</div>`);
  wrap.querySelectorAll("[data-say]").forEach(b => b.onclick = e => { e.stopPropagation(); enSpeak(b.dataset.say); });
  wrap.querySelectorAll("[data-learn]").forEach(b => b.onclick = e => {
    e.stopPropagation();
    const k = b.dataset.learn;
    if (enLearned.has(k)) enLearned.delete(k); else enLearned.add(k);
    enSaveLearned();
    const on = enLearned.has(k);
    b.classList.toggle("on", on);
    b.textContent = on ? "已学会 ✓" : "学会了";
    const n = document.getElementById("enLearnedN");
    if (n) n.textContent = enLearned.size;
    if (typeof enRefreshBookProgress === "function") enRefreshBookProgress();
  });
}

/* ---- 英语角 · 单词打卡 ---- */
let enCheck = {};
try{ enCheck = JSON.parse(localStorage.getItem("xzEngCheckin") || "{}") || {}; }catch(e){ enCheck = {}; }
function enSaveCheck(){ try{ localStorage.setItem("xzEngCheckin", JSON.stringify(enCheck)); }catch(e){} }
function enDateStr(d){ d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function enCk(){
  const ds = enDateStr();
  if (!enCheck[ds] || typeof enCheck[ds] !== "object") enCheck[ds] = { words:{}, done:false };
  if (!enCheck[ds].words) enCheck[ds].words = {};
  if (!enCheck[ds].read) enCheck[ds].read = {};
  if (!enCheck[ds].study) enCheck[ds].study = {};
  return enCheck[ds];
}
function enHash(s){ let h = 0; for (let i = 0; i < s.length; i++){ h = (h * 31 + s.charCodeAt(i)) | 0; } return Math.abs(h); }
function enPlanPool(){ const p = enBookList(enGetBook()); return p.length >= 12 ? p : EN_CET6; }
function enTodayPlan(){
  const base = enDateStr();
  return enPlanPool().map(w => ({ w: w, k: enHash(base + "|" + w.w) })).sort((x, y) => x.k - y.k).slice(0, 12).map(o => o.w);
}
function enStreak(){
  let n = 0; const d = new Date();
  if (!(enCheck[enDateStr(d)] && enCheck[enDateStr(d)].done)) d.setDate(d.getDate() - 1);
  while (enCheck[enDateStr(d)] && enCheck[enDateStr(d)].done){ n++; d.setDate(d.getDate() - 1); }
  return n;
}
function enDoneDays(){ return Object.keys(enCheck).filter(k => enCheck[k] && enCheck[k].done).length; }
const EN_CK_GOAL = 10;

/* ---- 英语角 · 文章阅读 ---- */
let enRdWork = "all", enRdId = null, enRdZh = true, enRdKind = "all", enRdSize = 1;
try{ const _rdraw = localStorage.getItem("xzEngRdSize"); if (_rdraw !== null){ const _rds = +_rdraw; if (_rds === 0 || _rds === 1 || _rds === 2) enRdSize = _rds; } }catch(e){}
function enRdKindOf(x){ return (x && x.kind) || "精读"; }
function enRdKindCls(k){ return k === "采访" ? "k-itv" : k === "杂谈" ? "k-ess" : "k-rd"; }
function enRdUpdateProg(){
  const bar = document.getElementById("enRdProg");
  if (!bar) return;
  const art = document.querySelector(".en-rd-article");
  if (!art) return;
  const r = art.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const total = Math.max(1, r.height - vh * 0.45);
  let p = (vh * 0.62 - r.top) / total;
  p = Math.max(0, Math.min(1, p));
  bar.style.width = Math.round(p * 100) + "%";
}
if (typeof window !== "undefined" && !window.__enRdProgBound){
  window.__enRdProgBound = true;
  window.addEventListener("scroll", enRdUpdateProg, { passive: true, capture: true });
  window.addEventListener("resize", enRdUpdateProg);
}
function enRdApplySize(host){
  const art = host && host.querySelector(".en-rd-article");
  if (!art) return;
  art.classList.remove("sz-0", "sz-1", "sz-2");
  art.classList.add("sz-" + enRdSize);
  const d = host.querySelector("#enRdFsDown"), u = host.querySelector("#enRdFsUp");
  if (d) d.disabled = enRdSize <= 0;
  if (u) u.disabled = enRdSize >= 2;
}
function enWordPopClose(){ const p = document.getElementById("enWordPop"); if (p) p.remove(); }
function enWordPop(w){
  if (!w) return;
  enWordPopClose();
  const it = enFindWord(w) || { w: w, cn: "（词库暂未收录）", pos: "", ipa: "", en: "", zh: "" };
  const fav = typeof enFav !== "undefined" && enFav.has(it.w);
  const el = document.createElement("div");
  el.id = "enWordPop"; el.className = "en-wordpop";
  el.innerHTML = `<div class="en-wp-in">
    <div class="en-wp-top"><b>${esc(it.w)}</b>${it.ipa ? `<span>${esc(it.ipa)}</span>` : ""}${it.pos ? `<i>${esc(it.pos)}</i>` : ""}<button class="en-wp-x" id="enWpX" title="关闭">✕</button></div>
    <div class="en-wp-cn">${esc(it.cn || "")}</div>
    ${it.en ? `<div class="en-wp-ex">“${esc(it.en)}”<i>${esc(it.zh || "")}</i></div>` : ""}
    <div class="en-wp-btns"><button id="enWpSay">🔊 朗读单词</button><button id="enWpFav" class="${fav ? "on" : ""}">${fav ? "★ 已收藏" : "☆ 收藏生词"}</button></div>
  </div>`;
  document.body.appendChild(el);
  el.querySelector("#enWpX").onclick = e => { e.stopPropagation(); el.remove(); };
  el.querySelector("#enWpSay").onclick = e => { e.stopPropagation(); enSpeak(it.w); };
  el.querySelector("#enWpFav").onclick = e => {
    e.stopPropagation();
    if (typeof enFavToggle !== "function") return;
    enFavToggle(it.w);
    const on = enFav.has(it.w);
    const b = e.currentTarget;
    b.classList.toggle("on", on);
    b.textContent = on ? "★ 已收藏" : "☆ 收藏生词";
    toast(on ? "已收藏「" + it.w + "」到生词本 ★" : "已取消收藏「" + it.w + "」");
  };
  el.addEventListener("click", ev => { if (ev.target === el) el.remove(); });
}
let enReadDone = {};
try{
  enReadDone = JSON.parse(localStorage.getItem("xzEngReadDone") || "{}") || {};
  Object.keys(enCheck).forEach(k => { const rr = enCheck[k]; if (rr && rr.read) Object.keys(rr.read).forEach(id => { if (!enReadDone[id]) enReadDone[id] = 1; }); });
}catch(e){ enReadDone = {}; }
function enRdSaveDone(){ try{ localStorage.setItem("xzEngReadDone", JSON.stringify(enReadDone)); }catch(e){} }
function enRdDoneSet(){ return enReadDone; }
function enRdPlain(t){ return String(t).replace(/\{([^{}|]+)\|[^{}|]+\}/g, "$1"); }
function enRdMark(text){
  return esc(text).replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (m, s, k) => `<b class="en-hl" data-hw="${k}">${s}</b>`);
}
function enBindSayLearn(wrap){
  if (!wrap) return;
  wrap.querySelectorAll("[data-say]").forEach(b => b.onclick = e => { e.stopPropagation(); enSpeak(b.dataset.say); });
  wrap.querySelectorAll("[data-learn]").forEach(b => b.onclick = e => {
    e.stopPropagation();
    const k = b.dataset.learn;
    if (enLearned.has(k)) enLearned.delete(k); else enLearned.add(k);
    enSaveLearned();
    const on = enLearned.has(k);
    b.classList.toggle("on", on);
    b.textContent = on ? "已学会 ✓" : "学会了";
    const n = document.getElementById("enLearnedN");
    if (n) n.textContent = enLearned.size;
    if (typeof enRefreshBookProgress === "function") enRefreshBookProgress();
  });
  wrap.querySelectorAll("[data-fav]").forEach(b => b.onclick = e => {
    e.stopPropagation();
    const w = b.dataset.fav;
    enFavToggle(w);
    const on = enFav.has(w);
    b.classList.toggle("on", on);
    b.textContent = on ? "★" : "☆";
    const n = document.getElementById("enFavN"); if (n) n.textContent = enFav.size;
    toast(on ? "已收藏「" + w + "」到收藏夹 ★" : "已取消收藏「" + w + "」");
  });
}

/* drawEnReading / enRdCardHtml / drawEnGuide 见文件后部「阅读区重构」段 */

function enGoStudyWord(w){
  enSetBook("cet6"); enZone = "study"; enStudy = null; enShowList = true; enShowPhr = false;
  enQ6 = w; enF6 = "all"; enW6 = "all";
  renderEnglish();
  setTimeout(() => {
    const c = document.querySelector('#enC6List .en-card');
    if (c){ c.scrollIntoView({ behavior:"smooth", block:"center" }); c.classList.add("flash"); }
  }, 150);
}

function drawEnArticle(host, a){
  const m = EN_WORK_META[a.work] || EN_WORK_META.other;
  const rd = enRdDoneSet();
  const done = !!rd[a.id];
  const kind = enRdKindOf(a);
  const gwArt = a.work === "monogatari" ? "gw-monogatari" : a.work === "mygo" ? "gw-mygo" : a.work === "kaguya" ? "gw-kaguya" : "";
  const voc = (a.words || []).map(k => EN_CET6.filter(x => x.w === k)[0]).filter(Boolean);
  host.innerHTML = `
    <div class="en-rd-head">
      <button class="en-btn" id="enRdBack">← 返回列表</button>
      <span class="en-rd-sp"></span>
      <button class="en-btn" id="enRdZh">译文：${enRdZh ? "开" : "关"}</button>
      <button class="en-btn" id="enRdSay">🔊 读全文</button>
    </div>
    <div class="en-rd-tools">
      <span>阅读进度</span>
      <span class="en-rd-prog"><i id="enRdProg"></i></span>
      <button class="en-rd-fs" id="enRdFsDown" title="缩小字号">A−</button>
      <button class="en-rd-fs" id="enRdFsUp" title="放大字号">A＋</button>
    </div>
    <div class="en-rd-article gw-art ${gwArt} sz-${enRdSize}">
      <div class="en-rd-badges"><span class="en-wb ${m[1]}">${m[0]}</span><span class="en-tag en-rd-kind ${enRdKindCls(kind)}">${esc(kind)}</span><span class="en-tag">${esc(a.level)}</span><span class="en-tag">${a.mins} 分钟</span>${done ? `<span class="en-tag o">✓ 已读完</span>` : ""}</div>
      <h3>${esc(a.title)}</h3>
      <div class="en-rd-zt">${esc(a.zt)}</div>
      ${a.eval ? `<div class="en-rd-eval"><span>一句话评价</span><p><b>“${esc(a.eval.en)}”</b><i>${esc(a.eval.zh)}</i></p></div>` : ""}
      ${a.paras.map(p => `<div class="en-rd-p"><div class="en-rd-en">${enRdMark(p.en)}</div>${enRdZh && p.zh ? `<div class="en-rd-zh">${esc(p.zh)}</div>` : ""}</div>`).join("")}
      ${a.fans && a.fans.length ? `<div class="en-rd-fans"><b>💬 粉丝怎么看</b>${a.fans.map(f => `<div class="en-rd-fan">“${esc(f.en)}”<i>${esc(f.zh)}</i></div>`).join("")}</div>` : ""}
      <div class="en-rd-src">依据：${esc(a.frm)}</div>
      <button class="en-rd-done${done ? " on" : ""}" id="enRdDone">${done ? "✓ 已读完这篇" : "读完了 ✓"}</button>
    </div>
    <div class="en-rd-voc-hd"><b>本文生词</b><span>${voc.length} 词 · 点文中高亮查词 · 点 🔊 听发音</span></div>
    <div id="enRdVoc">${voc.map(enC6Card).join("")}</div>`;
  host.querySelector("#enRdBack").onclick = () => { enRdId = null; drawEnReading(host); };
  host.querySelector("#enRdZh").onclick = () => { enRdZh = !enRdZh; const y0 = window.scrollY; drawEnArticle(host, a); window.scrollTo(0, y0); };
  host.querySelector("#enRdSay").onclick = () => enSpeak(a.paras.map(p => enRdPlain(p.en)).join(" "));
  const fsD = host.querySelector("#enRdFsDown"), fsU = host.querySelector("#enRdFsUp");
  if (fsD) fsD.onclick = () => { if (enRdSize > 0){ enRdSize--; try{ localStorage.setItem("xzEngRdSize", String(enRdSize)); }catch(e){} enRdApplySize(host); } };
  if (fsU) fsU.onclick = () => { if (enRdSize < 2){ enRdSize++; try{ localStorage.setItem("xzEngRdSize", String(enRdSize)); }catch(e){} enRdApplySize(host); } };
  host.querySelector("#enRdDone").onclick = () => {
    const r = enRdDoneSet(), t = enCk();
    if (r[a.id]){ delete r[a.id]; if (t.read) delete t.read[a.id]; }
    else { r[a.id] = 1; t.read[a.id] = 1; toast("读完一篇！已记入今日阅读"); }
    enRdSaveDone(); enSaveCheck();
    const y0 = window.scrollY;
    drawEnArticle(host, a);
    window.scrollTo(0, y0);
  };
  enBindSayLearn(host);
  host.querySelectorAll(".en-hl").forEach(b => b.onclick = () => enWordPop(b.dataset.hw));
  enRdApplySize(host);
  setTimeout(enRdUpdateProg, 60);
}

function drawEnMygo(host){
  const M = EN_MYGO;
  const arts = EN_READING.filter(a => a.work === "mygo");
  host.innerHTML = `
    <div class="en-m-intro gw-hero-mygo">
      <span class="en-m-badge">BanG Dream! It's MyGO!!!!!</span>
      <h3 class="serif">MyGO!!!!! · 作品专区</h3>
      <p>官方英文资料：简介逐句拆解 · 官方标语 · 13 集英文标题 · 五名成员 · 故事梗概 · 粉丝英文表达 · 乐队词汇 · 官方原文精读</p>
    </div>

    <div class="en-m-hd"><b>① 官方英文简介</b><span>一句一句读</span></div>
    ${M.intro.map((s, i) => `
      <div class="en-sent">
        <div class="en-s-en"><span>${esc(s.en)}</span><button class="en-say" data-mygo="${esc(s.en)}" title="朗读">🔊</button></div>
        <div class="en-s-zh">${esc(s.zh)}</div>
        <ul class="en-s-tips">${s.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`).join("")}

    <div class="en-m-hd"><b>② 官方标语</b><span>MyGO 的两句灵魂台词</span></div>
    <div class="en-slogans">${M.slogans.map((s, i) => `
      <div class="en-slogan">
        <div class="en-s-en"><span>“${esc(s.en)}”</span><button class="en-say" data-mygo="${esc(s.en)}" title="朗读">🔊</button></div>
        <div class="en-s-zh">${esc(s.zh)}</div>
      </div>`).join("")}</div>

    <div class="en-m-hd"><b>③ 13 集英文标题</b><span>Crunchyroll 官方英文字幕</span></div>
    <div class="en-eps">${M.eps.map(e => `
      <div class="en-ep"><span class="en-ep-n">EP${e[0]}</span>
        <div><b>${esc(e[1])}</b><span>${esc(e[2])}</span></div></div>`).join("")}</div>

    <div class="en-m-hd"><b>④ 五个人，五个英文名</b><span>角色 / 声部 / 一句话</span></div>
    <div class="en-roles">${M.roles.map(r => `
      <div class="en-role">
        <div class="en-role-av">${esc(r[1].slice(0, 1))}</div>
        <div class="en-role-b"><b>${esc(r[0])} <i>${esc(r[1])}</i></b>
          <span>${esc(r[2])}</span><p>${esc(r[3])}</p></div>
      </div>`).join("")}</div>

    <div class="en-m-hd"><b>⑤ 故事梗概 · Story in Five Lines</b><span>用五句英文讲完 MyGO · 点 🔊 听读</span></div>
    <div class="en-sents">${M.story.map(s => `
      <div class="en-sent">
        <div class="en-s-en"><span>${esc(s.en)}</span><button class="en-say" data-mygo="${esc(s.en)}" title="朗读">🔊</button></div>
        <div class="en-s-zh">${esc(s.zh)}</div>
        <ul class="en-s-tips">${s.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`).join("")}</div>

    <div class="en-m-hd"><b>⑥ 读懂粉丝怎么说</b><span>同人讨论观点 → 英文表达 · 附语言点</span></div>
    <div class="en-sents">${M.fanviews.map(s => `
      <div class="en-sent">
        <div class="en-s-en"><span>${esc(s.en)}</span><button class="en-say" data-mygo="${esc(s.en)}" title="朗读">🔊</button></div>
        <div class="en-s-zh">${esc(s.zh)}</div>
        <ul class="en-s-tips">${s.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`).join("")}</div>

    <div class="en-m-hd"><b>⑦ 乐队的十个英文词</b><span>看番前先学会</span></div>
    <div class="en-gloss">${M.glossary.map(g => `
      <div class="en-gloss-it">
        <div class="en-gloss-b"><b>${esc(g[0])}</b><button class="en-say" data-mygo="${esc(g[0])}" title="朗读">🔊</button></div>
        <i>${esc(g[1])}</i>
        <p>${esc(g[2])}</p>
      </div>`).join("")}</div>

    <div class="en-m-hd"><b>⑧ 官方原文精读</b><span>点高亮的词 → 查词卡</span></div>
    <div class="en-c6-reads">${EN_CET6_READ.map(r => `<div class="en-c6-read"><div class="en-c6-src">${esc(r.src)}</div><div class="en-c6-txt">${enC6Mark(r.txt)}</div></div>`).join("")}</div>

    <div class="en-m-hd"><b>专区精读 · ${arts.length} 篇</b><span>角色介绍 · 评价 · 粉丝看法</span></div>
    <div class="en-rd-list">${arts.map(enRdCardHtml).join("")}</div>

    <div class="en-m-note">${esc(M.wordnote)}</div>`;
  host.querySelectorAll("[data-mygo]").forEach(b => b.onclick = () => enSpeak(b.dataset.mygo));
  host.querySelectorAll(".en-hl").forEach(b => b.onclick = () => enWordPop(b.dataset.hw));
  host.querySelectorAll("[data-rd]").forEach(c => c.onclick = () => enOpenArticle(c.dataset.rd, "mygo"));
}

function enQuizShuffle(a){ return a.slice().sort(() => Math.random() - 0.5); }
function enQuizBlank(en, w){
  try{
    const src = String(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return esc(String(en).replace(new RegExp("\\b" + src + "[a-z]*", "i"), "______"));
  }catch(e){ return esc(en); }
}
function enQuizBest(){
  try{ return +(localStorage.getItem("xzEngQuizBest") || 0) || 0; }catch(e){ return 0; }
}
function enSpellBest(){
  try{ return +(localStorage.getItem("xzEngSpellBest") || 0) || 0; }catch(e){ return 0; }
}
function enListenBest(){
  try{ return +(localStorage.getItem("xzEngListenBest") || 0) || 0; }catch(e){ return 0; }
}
const EN_QUIZ_TYPE = { cn2en: "看中文 · 选单词", en2cn: "看单词 · 选释义", cloze: "例句填空 · 选单词", listen: "听音 · 选释义" };

/* ---- 错题本（localStorage: xzEngQuizWrong） ---- */
function enWrongGet(){
  try{ const a = JSON.parse(localStorage.getItem("xzEngQuizWrong") || "[]"); return Array.isArray(a) ? a.filter(x => typeof x === "string") : []; }catch(e){ return []; }
}
function enWrongSave(a){ try{ localStorage.setItem("xzEngQuizWrong", JSON.stringify(a)); }catch(e){} }
function enFindWord(w){
  const all = EN_WORDS.concat(EN_BOOKS.cet4.list, EN_BOOKS.cet6.list, EN_BOOKS.kaoyan.list);
  return all.filter(x => x.w === w && !x.stub)[0] || null; /* v60: 跳过考研索引占位对象 */
}
function enQuizCommitWrong(){
  const Q = enQuiz; if (!Q || Q.wrongCommitted) return;
  Q.wrongCommitted = true;
  const wrongSet = new Set(Q.wrong || []);
  let a = enWrongGet();
  wrongSet.forEach(w => { if (w && a.indexOf(w) < 0) a.push(w); });
  Q.list.forEach(it => { if (it.w && !wrongSet.has(it.w)) a = a.filter(x => x !== it.w); });
  enWrongSave(a);
}

function enQuizStart(mode){
  mode = mode === "basic" ? "basic" : mode === "wrong" ? "wrong" : mode === "listen" ? "listen" : "book";
  /* v60: 词书数据按块懒加载（cet4 单独一块；cet6 在阅读拓展块里），没到位先补拉再开局 */
  if (mode !== "basic" && mode !== "wrong" && window.xzLoadData){
    const bkq = enGetBook();
    const need = (bkq === "cet4" && !EN_CET4_NEW.length) ? "en:cet4" : (bkq === "cet6" && !EN_CET6.length) ? "en:read" : null;
    if (need){ window.xzLoadData(need).then(() => enQuizStart(mode), () => toast("词库没加载出来，稍后再试")); return; }
  }
  let bank;
  if (mode === "wrong"){
    bank = enWrongGet().map(enFindWord).filter(Boolean);
    if (!bank.length){ toast("错题本是空的，先做一组测验吧"); return; }
  } else bank = mode === "basic" ? EN_WORDS : enBookList(enGetBook());
  const pool = mode === "basic" ? EN_WORDS : enBookList(enGetBook());
  const picked = enQuizShuffle(bank).slice(0, 10);
  const wordRe = w => new RegExp("\\b" + String(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[a-z]*\\b", "i");
  const list = picked.map(w => {
    const wrongCn = enQuizShuffle(pool).filter(o => o.w !== w.w && o.cn && o.cn !== w.cn).slice(0, 3).map(o => o.cn);
    const wrongW = enQuizShuffle(pool).filter(o => o.w !== w.w).slice(0, 3).map(o => o.w);
    let types;
    if (mode === "listen") types = ["listen"];
    else {
      types = ["cn2en", "en2cn", "listen"];
      if (w.en && wordRe(w.w).test(w.en)) types.push("cloze");
    }
    const type = types[Math.floor(Math.random() * types.length)];
    if (type === "listen"){
      return { type: "listen", w: w.w, ans: w.cn, opts: enQuizShuffle([w.cn].concat(wrongCn)),
        qHtml: `<button class="en-btn en-q-play" id="enQuizPlay">🔊 播放发音</button><div class="en-q-lhint">听发音，选出正确的中文释义</div>`, en: w.en, zh: w.zh };
    }
    if (type === "en2cn"){
      return { type: type, w: w.w, ans: w.cn, opts: enQuizShuffle([w.cn].concat(wrongCn)),
        qHtml: `单词 <b class="serif en-q-word">${esc(w.w)}</b> 的中文意思是？`, en: w.en, zh: w.zh };
    }
    if (type === "cloze"){
      return { type: type, w: w.w, ans: w.w, opts: enQuizShuffle([w.w].concat(wrongW)),
        qHtml: `选词填空：<b class="en-q-blank">${enQuizBlank(w.en, w.w)}</b>`, en: w.en, zh: w.zh };
    }
    return { type: "cn2en", w: w.w, ans: w.w, opts: enQuizShuffle([w.w].concat(wrongW)),
      qHtml: `哪个单词的意思是：<b>${esc(w.cn)}</b>？`, en: w.en, zh: w.zh };
  });
  enQuiz = { mode: mode, i: 0, score: 0, list: list, picked: null, done: false, wrong: [] };
  drawEnQuiz(document.getElementById("enBody"));
}

/* ---- 拼写挑战：听发音 + 看中文 + 例句挖空 → 输入单词 ---- */
function enSpellStart(bkMode){
  bkMode = bkMode === "basic" ? "basic" : "book";
  if (bkMode === "book" && window.xzLoadData){
    const bkq = enGetBook();
    const need = (bkq === "cet4" && !EN_CET4_NEW.length) ? "en:cet4" : (bkq === "cet6" && !EN_CET6.length) ? "en:read" : null;
    if (need){ window.xzLoadData(need).then(() => enSpellStart(bkMode), () => toast("词库没加载出来，稍后再试")); return; }
  }
  const bank = bkMode === "basic" ? EN_WORDS : enBookList(enGetBook());
  const picked = enQuizShuffle(bank).slice(0, 10);
  const list = picked.map(w => ({ type: "spell", w: w.w, ans: w.w, cn: w.cn, pos: w.pos || "", ipa: w.ipa || "", en: w.en || "", zh: w.zh || "" }));
  enQuiz = { mode: "spell", bkMode: bkMode, i: 0, score: 0, list: list, picked: null, pickedOk: false, val: "", done: false, wrong: [] };
  drawEnQuiz(document.getElementById("enBody"));
  if (list[0]) enSpeak(list[0].ans);
  try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
}

function enQuizIntro(host){
  const best = enQuizBest(), lBest = enListenBest(), sBest = enSpellBest(), wn = enWrongGet().length;
  const bkName = esc(EN_BOOKS[enGetBook()].name);
  host.innerHTML = `
    <div class="en-quiz-intro">
      <div class="en-q-ico">✎</div>
      <b>单词小测验</b>
      <p>每次 10 题 · 五种玩法：看中文选单词 / 看单词选释义 / 例句填空 / 听音选义 / 听音拼写</p>
      <div class="en-q-btns">
        <button class="en-btn primary" id="enQuizGo">综合测验 · 当前词书《${bkName}》</button>
        <button class="en-btn" id="enQuizListen">🎧 纯听力 · 听音辨词</button>
        <button class="en-btn" id="enQuizSpell">✍️ 拼写挑战 · 听发音写单词</button>
        <button class="en-btn" id="enQuizGo6">入门词 ${EN_WORDS.length}</button>
        <button class="en-btn" id="enQuizWrong"${wn ? "" : " disabled"}>📕 错题重练 ${wn}</button>
      </div>
      <p class="en-q-tip">${best ? `🏅 综合最佳：<b>${best} / 10</b> · ` : ""}${lBest ? `🎧 听力最佳：<b>${lBest} / 10</b> · ` : ""}${sBest ? `✍️ 拼写最佳：<b>${sBest} / 10</b> · ` : ""}${wn ? `📕 错题本 ${wn} 词 · ` : ""}题目从当前所选词书里随机抽</p>
    </div>`;
  host.querySelector("#enQuizGo").onclick = () => enQuizStart("book");
  host.querySelector("#enQuizListen").onclick = () => enQuizStart("listen");
  host.querySelector("#enQuizGo6").onclick = () => enQuizStart("basic");
  host.querySelector("#enQuizSpell").onclick = () => enSpellStart("book");
  host.querySelector("#enQuizWrong").onclick = () => enQuizStart("wrong");
}

function drawEnQuiz(host){
  if (!host) return;
  if (!enQuiz){ enQuizIntro(host); return; }
  if (enQuiz.mode === "spell") return drawEnSpell(host);
  if (enQuiz.done){
    const n = enQuiz.list.length, sc = enQuiz.score;
    const isListen = enQuiz.mode === "listen";
    const bKey = isListen ? "xzEngListenBest" : "xzEngQuizBest";
    let best = isListen ? enListenBest() : enQuizBest(), isNew = false;
    if (sc > best){ best = sc; isNew = true; try{ localStorage.setItem(bKey, String(sc)); }catch(e){} }
    const wn = enWrongGet().length;
    host.innerHTML = `<div class="en-quiz-intro">
        <div class="en-q-ico">${sc === n ? "🏆" : sc >= n * 0.6 ? "🎉" : "💪"}</div>
        <b>答对 ${sc} / ${n} 题</b>
        <p>${sc === n ? "全对！soyorin 英语角的高手就是你" : sc >= n * 0.6 ? "不错，再刷一遍会记得更牢" : "别急，回去翻翻单词本再来"}</p>
        <p class="en-q-tip">${isNew ? "🎊 刷新历史最佳！" : (isListen ? "🎧 听力最佳：" : "🏅 历史最佳：") + best + " / " + n}${(enQuiz.wrong || []).length ? " · 本轮错题已收录 📕" : " · 本轮全对"}${wn ? " · 错题本共 " + wn + " 词" : ""}</p>
        ${(() => { const wl = [...new Set(enQuiz.wrong || [])].map(enFindWord).filter(Boolean); return wl.length ? `<div class="en-q-wrongs"><b>本轮错题 · 点单词再听一遍</b>${wl.map(w => `<button class="en-q-ww" data-qplay="${esc(w.w)}"><b>${esc(w.w)}</b><i>${esc(w.cn)}</i>🔊</button>`).join("")}</div>` : ""; })()}
        <div class="en-q-btns"><button class="en-btn primary" id="enQuizAgain">再来一组</button>${wn ? `<button class="en-btn" id="enQuizWrong2">📕 错题重练</button>` : ""}<button class="en-btn" id="enQuizBack">回学习大厅</button></div>
      </div>`;
    host.querySelector("#enQuizAgain").onclick = () => enQuizStart(enQuiz.mode);
    host.querySelectorAll("[data-qplay]").forEach(b => b.onclick = () => enSpeak(b.dataset.qplay));
    const w2 = host.querySelector("#enQuizWrong2"); if (w2) w2.onclick = () => enQuizStart("wrong");
    host.querySelector("#enQuizBack").onclick = () => { enQuiz = null; enZone = "home"; enQ = ""; enReadSub = "quiz"; renderEnglish(); };
    return;
  }
  const cur = enQuiz.list[enQuiz.i];
  const picked = enQuiz.picked;
  host.innerHTML = `<div class="en-quiz">
    <div class="en-q-top"><span>第 ${enQuiz.i + 1} / ${enQuiz.list.length} 题 · ${EN_QUIZ_TYPE[cur.type] || ""}</span><span>得分 <b>${enQuiz.score}</b></span></div>
    <div class="en-q-bar"><i style="width:${Math.round(enQuiz.i / enQuiz.list.length * 100)}%"></i></div>
    <div class="en-q-q">${cur.qHtml}</div>
    <div class="en-q-opts${(cur.type === "en2cn" || cur.type === "listen") ? " cn" : ""}">${cur.opts.map((o, j) => {
      let cls = "";
      if (picked !== null){ if (o === cur.ans) cls = " right"; else if (j === picked) cls = " wrong"; }
      return `<button class="en-opt${cls}" data-idx="${j}"${picked !== null ? " disabled" : ""}>${esc(o)}</button>`;
    }).join("")}</div>
    <div class="en-q-kb">⌨️ 键盘：1–4 或 A–D 选答案 · Enter 下一题</div>
    ${picked !== null ? `<div class="en-q-fb ${cur.opts[picked] === cur.ans ? "ok" : "no"}">
      <b>${cur.opts[picked] === cur.ans ? "✓ 回答正确" : "✗ 正确答案：" + esc(cur.ans)}</b>
      <div class="en-q-ex">“${esc(cur.en)}”</div>
      <div class="en-q-zh">${esc(cur.zh)}</div>
      <button class="en-btn primary" id="enQuizNext">${enQuiz.i + 1 >= enQuiz.list.length ? "看成绩" : "下一题 →"}</button>
    </div>` : ""}
  </div>`;
  host.querySelectorAll(".en-opt").forEach(b => b.onclick = () => {
    if (enQuiz.picked !== null) return;
    enQuiz.picked = +b.dataset.idx;
    if (cur.opts[enQuiz.picked] === cur.ans) enQuiz.score++; else enQuiz.wrong.push(cur.w);
    drawEnQuiz(host);
  });
  const playQ = host.querySelector("#enQuizPlay");
  if (playQ) playQ.onclick = e => { e.stopPropagation(); enSpeak(cur.w); };
  if (cur.type === "listen" && picked === null) setTimeout(() => enSpeak(cur.w), 160);
  const nx = host.querySelector("#enQuizNext");
  if (nx) nx.onclick = () => {
    enQuiz.i++; enQuiz.picked = null;
    if (enQuiz.i >= enQuiz.list.length){ enQuiz.done = true; enQuizCommitWrong(); }
    drawEnQuiz(host);
  };
}

function drawEnSpell(host){
  if (!host || !enQuiz) return;
  if (enQuiz.done){
    const n = enQuiz.list.length, sc = enQuiz.score;
    let best = enSpellBest(), isNew = false;
    if (sc > best){ best = sc; isNew = true; try{ localStorage.setItem("xzEngSpellBest", String(sc)); }catch(e){} }
    const wn = enWrongGet().length;
    host.innerHTML = `<div class="en-quiz-intro">
        <div class="en-q-ico">${sc === n ? "🏆" : sc >= n * 0.6 ? "🎉" : "💪"}</div>
        <b>拼写正确 ${sc} / ${n} 题</b>
        <p>${sc === n ? "全拼对了！听音拼写满分" : sc >= n * 0.6 ? "不错，错的词已经收进错题本，回头再拼一遍" : "听不清没关系，点 🔊 多听几遍再来"}</p>
        <p class="en-q-tip">${isNew ? "🎊 刷新拼写最佳！" : "🏅 拼写最佳：" + best + " / " + n}${(enQuiz.wrong || []).length ? " · 错词已存入错题本 📕" : " · 本轮全对"}${wn ? " · 错题本共 " + wn + " 词" : ""}</p>
        ${(() => { const wl = [...new Set(enQuiz.wrong || [])].map(enFindWord).filter(Boolean); return wl.length ? `<div class="en-q-wrongs"><b>本轮错题 · 点单词再听一遍</b>${wl.map(w => `<button class="en-q-ww" data-qplay="${esc(w.w)}"><b>${esc(w.w)}</b><i>${esc(w.cn)}</i>🔊</button>`).join("")}</div>` : ""; })()}
        <div class="en-q-btns"><button class="en-btn primary" id="enQuizAgain">再拼一组</button>${wn ? `<button class="en-btn" id="enQuizWrong2">📕 错题重练</button>` : ""}<button class="en-btn" id="enQuizBack">回学习大厅</button></div>
      </div>`;
    host.querySelector("#enQuizAgain").onclick = () => enSpellStart(enQuiz.bkMode);
    host.querySelectorAll("[data-qplay]").forEach(b => b.onclick = () => enSpeak(b.dataset.qplay));
    const w2 = host.querySelector("#enQuizWrong2"); if (w2) w2.onclick = () => enQuizStart("wrong");
    host.querySelector("#enQuizBack").onclick = () => { enQuiz = null; enZone = "home"; enQ = ""; enReadSub = "quiz"; renderEnglish(); };
    return;
  }
  const cur = enQuiz.list[enQuiz.i], total = enQuiz.list.length;
  const checked = enQuiz.picked !== null;
  const pattern = cur.ans[0] + " " + Array(Math.max(0, cur.ans.length - 1)).fill("·").join(" ");
  host.innerHTML = `<div class="en-quiz en-quiz-spell">
    <div class="en-q-top"><span>第 ${enQuiz.i + 1} / ${total} 题 · 听音拼写</span><span>得分 <b>${enQuiz.score}</b></span></div>
    <div class="en-q-bar"><i style="width:${Math.round(enQuiz.i / total * 100)}%"></i></div>
    <div class="en-sp-box">
      <button class="en-sp-play" id="enSpPlay">🔊 播放发音</button>
      <div class="en-sp-pos">${cur.pos ? `<i>${esc(cur.pos)}</i>` : ""}${esc(cur.cn)}</div>
      <div class="en-sp-hint">${cur.ans.length} 个字母 · 首字母 <b>${esc(cur.ans[0])}</b> · ${esc(pattern)}</div>
      ${cur.en ? `<div class="en-sp-ex">例句：${enQuizBlank(cur.en, cur.w)}</div>` : ""}
      <input class="en-sp-input${checked ? (enQuiz.pickedOk ? " ok" : " no") : ""}" id="enSpInput" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="听发音，输入这个单词…" value="${esc(enQuiz.val || "")}"${checked ? " disabled" : ""}>
      ${!checked ? `<button class="en-btn primary en-sp-go" id="enSpGo">提交检查</button>` : ""}
    </div>
    ${checked ? `<div class="en-q-fb ${enQuiz.pickedOk ? "ok" : "no"}">
      <b>${enQuiz.pickedOk ? "✓ 拼写正确" : "✗ 正确答案：" + esc(cur.ans)}</b>
      <div class="en-q-ex">“${esc(cur.en)}”</div>
      <div class="en-q-zh">${esc(cur.zh)}</div>
      <button class="en-btn primary" id="enQuizNext">${enQuiz.i + 1 >= total ? "看成绩" : "下一题 →"}</button>
    </div>` : ""}
  </div>`;
  host.querySelector("#enSpPlay").onclick = () => enSpeak(cur.ans);
  const inp = host.querySelector("#enSpInput");
  if (inp){
    inp.oninput = e => { enQuiz.val = e.target.value; };
    inp.onkeydown = e => {
      if (e.key === "Enter"){
        e.preventDefault();
        const g = host.querySelector("#enSpGo");
        if (g) g.click();
        else { const n2 = host.querySelector("#enQuizNext"); if (n2) n2.click(); }
      }
    };
    if (!checked){ try{ inp.focus(); }catch(e){} }
  }
  const go = host.querySelector("#enSpGo");
  if (go) go.onclick = () => {
    const val = String(enQuiz.val || "").trim();
    if (!val){ toast("先输入你听到的单词吧"); return; }
    const ok = val.toLowerCase() === String(cur.ans).toLowerCase();
    enQuiz.picked = ok ? 1 : 0; enQuiz.pickedOk = ok;
    if (ok) enQuiz.score++; else enQuiz.wrong.push(cur.w);
    drawEnSpell(host);
  };
  const nx = host.querySelector("#enQuizNext");
  if (nx) nx.onclick = () => {
    enQuiz.i++; enQuiz.picked = null; enQuiz.pickedOk = false; enQuiz.val = "";
    if (enQuiz.i >= total){ enQuiz.done = true; enQuizCommitWrong(); drawEnSpell(host); return; }
    drawEnSpell(host);
    enSpeak(enQuiz.list[enQuiz.i].ans);
  };
}

/* ---- 六级词汇：取材自 MyGO!!!!! 官方英文资料 ---- */
let EN_CET6 = [];
const EN_CET6_READ = [
  { src:"Crunchyroll 官方英文简介", txt:"The best way to fit in at a new school? Start a band! Anon has just transferred to Haneoka Girls' Academy where girl bands are all the rage. But she started school late, so there aren't many girls left to recruit. Then she meets her first friend and Haneoka's misfit, Tomori, who's hesitant to join. Still, Anon is determined to persuade Tomori and experience the true power of friendship and music." },
  { src:"MyGO 官方英文剧情简介", txt:"「Will you be in a band with me, forever?」 It's the end of spring in the first year of high school. Everyone is already in a band at Haneoka Girls' Academy. Anon, who entered the school late, also rushes to find band members to quickly get along with her class. Meanwhile, she finds out that Tomori, Haneoka's quirky girl, is not in a band yet. Anon somehow talks to her, but…… This is our song — scratched and awkward. It's fine to be lost, go on even if you are lost." },
  { src:"Apple TV 官方分集介绍 · EP1", txt:"Anon transfers into Haneoka Girls Academy late, just before Golden Week; she soon realizes that almost everyone at school is in a band and hurriedly begins building one of her own; she tries inviting Haneoka's quirky girl, Tomori, to join her." },
  { src:"Apple TV 官方分集介绍 · EP3", txt:"Tomori is awkward, unable to fit in with those around her; in her third year of middle school, a blossom from a fragrant snowbell tree leads her to a chance encounter that changes everything." },
  { src:"Apple TV 官方分集介绍 · EP6", txt:"Band rehearsals aren't going well, making Taki more and more annoyed; RiNG's stray cat, Rāna, appears to say she'll do the band, but she leaves as unexpectedly as she arrived, increasing Taki's frustration." },
  { src:"Crunchyroll 官方分集介绍 · EP13", txt:"After successfully concluding their live performance, the members of MyGO!!!!! gather at RiNG for an after party. But not everyone is happy for them." },
  { src:"官方英文分集标题 · EP2 / EP7 / EP9 / EP13", txt:"I Won't Invite You Anymore · Even after Today's Concert Ends · Disbanding · The Only One I Can Trust Is Myself" },
  { src:"Ave Mujica 官方英文剧情简介（续作 · 同一世界观）", txt:"After losing everything in a single night, Sakiko Togawa reaches out toward an even deeper abyss, one that will drag everyone around her down as well. Gathering the lives of girls burdened with their own troubles and desires, Sakiko raises the curtain on a perfect masquerade. 「Welcome to the world of Ave Mujica.」 On a stage where sorrow, death, fear, love—even the solace of forgetting—are stripped away, will their masks be torn off and shatter into oblivion, or will they..." }
];

/* ---- 六级词扩展包（122 词） ---- */
function enC6Pack(rows){
  return rows.map(r => ({ w:r[0], ipa:r[1], pos:r[2], cn:r[3], freq:r[4], en:r[5], zh:r[6], frm:r[7], src:r[7], alt:r[8] ? r[8].split("|").filter(Boolean) : [], note:r[9] }));
}

/* ---- 三部作品词库归属：物语系列 / MyGO / 超时空辉夜姬 / 综合 ---- */
const EN_WORK_META = { monogatari:["物语系列","w-mono"], mygo:["MyGO!!!!!","w-mygo"], kaguya:["超时空辉夜姬","w-kaguya"], other:["综合词汇","w-other"] };
const EN_WORK_FILTERS = [["all","全部作品"],["monogatari","物语系列"],["mygo","MyGO!!!!!"],["kaguya","超时空辉夜姬"],["other","综合词汇"]];
function enWorkBadge(it){ if (!it || !it.work) return ""; const m = EN_WORK_META[it.work] || EN_WORK_META.other; return `<span class="en-wb ${m[1]}">${m[0]}</span>`; }

/* ---- 物语系列词条（Wikipedia 剧情梗概 / Vertical 官方英文书名） ---- */

/* ---- 超时空辉夜姬词条（Netflix 官方英文简介 / 官方英文一句话简介） ---- */


/* ---- 文章阅读：物语系列 / MyGO!!!!! / 超时空辉夜姬（{surface|key} 标记高亮词） ---- */
let EN_READING = [];

/* ===== 四六级 · 考研 词书（动漫语境例句） ===== */
let EN_CET4_NEW = [];
let EN_KAOYAN_NEW = [];

/* ===== v60: 英语词库拆块懒加载（索引 / 周块 / 阅读拓展 / 四级）=====
   data/en-meta.js    → EN_KY_INDEX(3845 个考研词，按周顺序) + EN_EN_COUNTS(各块条数)；考研词表先以占位对象放进 EN_BOOKS.kaoyan.list
   data/en-ky-XX.js   → EN_KY_WEEKS[wi]（enRowPack 解包后的 200 个完整词条），onload 后 enMergeKyWeek(wi) 合并进 EN_BOOKS.kaoyan.list
   data/en-read.js    → 阅读拓展 + 六级词库（EN_CET6 / EN_CET6_MAP / EN_CET6_RE）
   data/en-cet4.js    → 四级词库（仅 cet4 词书测验时加载） */
let EN_KY_INDEX = [];
let EN_KY_STUB = {};
let EN_KY_BY_WORD = {};
let EN_KY_WEEKS = [];
let EN_EN_COUNTS = null;
/* 紧凑行格式解包：w, ipa, pos, cn, freq, en, zh, frm/src, alt(|分隔), note, book, work, en2, zh2 */
function enRowPack(rows){
  return rows.map(function (r) {
    var o = { w: r[0], ipa: r[1], pos: r[2], cn: r[3], freq: r[4], en: r[5], zh: r[6], frm: r[7], src: r[7], alt: (r[8] ? String(r[8]).split("|").filter(Boolean) : []), note: r[9], book: r[10] };
    if (r[11]) o.work = r[11];
    if (r[12]) { o.en2 = r[12]; o.zh2 = r[13] || ""; }
    return o;
  });
}
function enMergeKyWeek(wi){
  var wk = EN_KY_WEEKS[wi]; if (!wk) return false;
  wk.forEach(function (it) { EN_KY_BY_WORD[it.w] = it; });
  EN_KAOYAN_NEW = EN_KY_INDEX.map(function (w) { return EN_KY_BY_WORD[w] || EN_KY_STUB[w]; });
  EN_BOOKS.kaoyan.list = EN_KAOYAN_NEW;
  try { enUpgradeExamples(); } catch (e) {}
  return true;
}
function enContentCount(k, arr){ return (arr && arr.length) ? arr.length : ((EN_EN_COUNTS && EN_EN_COUNTS[k]) || 0); }


/* ===== 词库扩充：四六级 / 考研常见重点词（官方原片 · 官方资料 · 同人讨论语境） ===== */


/* ===== 词书暴力扩容：CET-4 / CET-6 / 考研考纲词（已去除初高中基础词）· 二次元作品语境例句 ===== */

const EN_BOOKS = {
  basic: { name:"二次元入门", sub:"零基础 · " + EN_WORDS.length + " 词", desc:"官方简介里的高频基础词，先热热身", list: EN_WORDS, basic: true },
  cet4: { name:"四级核心", sub:"CET-4 · " + EN_CET4_NEW.length + " 词", desc:"四级阅读 / 听力常考词 · 动漫语境例句", list: EN_CET4_NEW },
  cet6: { name:"六级核心", sub:"CET-6 · " + EN_CET6.length + " 词", desc:"六级考纲核心 + 物语系列 / MyGO / 超时空辉夜姬 作品词库", list: EN_CET6 },
  kaoyan: { name:"考研高频", sub:"考研 · " + EN_KAOYAN_NEW.length + " 词", desc:"考研英语一 / 二高频词 · 动漫语境例句", list: EN_KAOYAN_NEW }
};
const EN_BOOK_KEYS = ["basic", "cet4", "cet6", "kaoyan"];
let EN_QUOTES = [];
/* ===== 物语系列 · 全部作品（动画 + 小说篇章） ===== */
const EN_MONO_INSTALLMENTS = [
 { zh:"化物语", en:"Bakemonogatari", chars:[["Koyomi","历"],["Hitagi","战场原"],["Hanekawa","羽川"],["Shinobu","忍"],["Kanbaru","神原"],["Mayoi","八九寺"]] },
 { zh:"伤物语", en:"Kizumonogatari", chars:[["Koyomi","历"],["Shinobu","忍"],["Hanekawa","羽川"]] },
 { zh:"伪物语", en:"Nisemonogatari", chars:[["Koyomi","历"],["Shinobu","忍"],["Karen","火怜"],["Tsukihi","月火"]] },
 { zh:"猫物语·黑", en:"Nekomonogatari (Black)", chars:[["Hanekawa","羽川"],["Koyomi","历"],["Shinobu","忍"]] },
 { zh:"猫物语·白", en:"Nekomonogatari (White)", chars:[["Hanekawa","羽川"],["Koyomi","历"],["Shinobu","忍"]] },
 { zh:"倾物语", en:"Kabukimonogatari", chars:[["Koyomi","历"],["Shinobu","忍"],["Mayoi","八九寺"]] },
 { zh:"囮物语", en:"Otorimonogatari", chars:[["Nadeko","抚子"],["Koyomi","历"]] },
 { zh:"鬼物语", en:"Onimonogatari", chars:[["Shinobu","忍"],["Koyomi","历"],["Mayoi","八九寺"]] },
 { zh:"恋物语", en:"Koimonogatari", chars:[["Kaiki","贝木"],["Hitagi","战场原"]] },
 { zh:"花物语", en:"Hanamonogatari", chars:[["Kanbaru","神原"]] },
 { zh:"凭物语", en:"Tsukimonogatari", chars:[["Koyomi","历"],["Ononoki","余接"],["Shinobu","忍"]] },
 { zh:"历物语", en:"Koyomimonogatari", chars:[["Koyomi","历"],["Shinobu","忍"]] },
 { zh:"终物语", en:"Owarimonogatari", chars:[["Koyomi","历"],["Ougi","扇"],["Hitagi","战场原"],["Hanekawa","羽川"]] },
 { zh:"续·终物语", en:"Zoku Owarimonogatari", chars:[["Koyomi","历"],["Hitagi","战场原"],["Hanekawa","羽川"],["Ougi","扇"]] },
 { zh:"愚物语", en:"Orokamonogatari", chars:[["Yotsugi","余接"],["Nadeko","抚子"],["Kanbaru","神原"]] },
 { zh:"业物语", en:"Wazamonogatari", chars:[["Shinobu","忍"],["Kaiki","贝木"]] },
 { zh:"抚物语", en:"Nademonogatari", chars:[["Nadeko","抚子"],["Koyomi","历"]] },
 { zh:"结物语", en:"Musubimonogatari", chars:[["Koyomi","历"],["Hitagi","战场原"],["Hanekawa","羽川"]] },
 { zh:"忍物语", en:"Shinobumonogatari", chars:[["Shinobu","忍"],["Koyomi","历"]] },
 { zh:"宵物语", en:"Yoimonogatari", chars:[["Koyomi","历"],["Shinobu","忍"]] },
 { zh:"余物语", en:"Amarimonogatari", chars:[["Koyomi","历"],["Hitagi","战场原"],["Shinobu","忍"]] },
 { zh:"扇物语", en:"Ougimonogatari", chars:[["Ougi","扇"],["Koyomi","历"]] },
 { zh:"死物语", en:"Shinimonogatari", chars:[["Koyomi","历"],["Hitagi","战场原"]] }
];
const EN_OLD_CHARS = [["Koyomi","历"],["Hitagi","战场原"],["Hanekawa","羽川"],["Shinobu","忍"],["Kanbaru","神原"],["Mayoi","八九寺"]];

/* ===== 例句升级：① 物语系列扩展到全部篇章 ② 角色原话覆盖 ③ 其余标注为角色语气 ===== */
function enUpgradeExamples(){ /* v59: 改为具名函数，词库懒加载完成后由 en-banks.js 调用一次 */
  const books = ["cet4", "cet6", "kaoyan"];
  let monoIdx = 0;
  books.forEach(bk => {
    EN_BOOKS[bk].list.forEach(it => {
      const s0 = it.src || "";
      if (s0.indexOf("二次元语境") !== 0) return;
      if (/物语/.test(s0) || it.work === "monogatari"){
        const ins = EN_MONO_INSTALLMENTS[monoIdx++ % EN_MONO_INSTALLMENTS.length];
        const seed = enHash ? enHash(it.w) : (it.w.charCodeAt(0) + it.w.length);
        const nc = ins.chars[seed % ins.chars.length];
        it.en = String(it.en || "").replace(/the Monogatari series/g, ins.en);
        it.zh = String(it.zh || "").replace(/《物语系列》/g, "《" + ins.zh + "》");
        // 把原角色名替换成该篇章出场角色
        for (let i = 0; i < EN_OLD_CHARS.length; i++){
          const oe = EN_OLD_CHARS[i][0], oz = EN_OLD_CHARS[i][1];
          if (nc[0] !== oe && new RegExp("\\b" + oe + "\\b").test(it.en)) it.en = it.en.replace(new RegExp("\\b" + oe + "\\b"), nc[0]);
          if (nc[1] !== oz && it.zh.indexOf(oz) >= 0) it.zh = it.zh.replace(oz, nc[1]);
        }
        it.src = "角色语气 · 《" + ins.zh + "》";
        it.who = ins.en;
        it.work = "monogatari";
      } else {
        it.src = s0.replace("二次元语境", "角色语气");
        if (/MyGO/.test(s0)) it.work = "mygo";
        else if (/辉夜/.test(s0)) it.work = "kaguya";
      }
    });
  });
  // 角色原话覆盖：把最贴合的原话写进单词例句
  const qmap = {};
  EN_QUOTES.forEach(q => { (q.words || []).forEach(w => { if (!qmap[w]) qmap[w] = q; }); });
  books.forEach(bk => {
    EN_BOOKS[bk].list.forEach(it => {
      const q = qmap[String(it.w).toLowerCase()];
      if (!q) return;
      const s0 = it.src || "";
      if (s0.indexOf("角色语气") !== 0 && s0.indexOf("二次元语境") !== 0) return;
      it.en = q.en; it.zh = q.zh;
      it.src = "角色原话 · 《" + q.install + "》";
      it.who = q.installEn;
      it.tag = "原话"; it.orig = true;
      it.work = q.work;
    });
  });
}
window.__xzEnUpgradeExamples = enUpgradeExamples;

/* ===== 角色原话台词墙（阅读区 → 🎤 原话台词） ===== */
let enQuoteWork = "all";
function enQuoteHl(q){
  let out = esc(q.en);
  (q.words || []).slice().sort((a, b) => b.length - a.length).forEach(w => {
    try{ out = out.replace(new RegExp("\\b(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[a-z]*)\\b", "gi"), m => `<b class="en-hl">${m}</b>`); }catch(e){}
  });
  return out;
}
function drawEnQuotes(host){
  if (!host) return;
  const W = [["monogatari", "物语系列 · 全篇章", "gw-monogatari", "物"], ["mygo", "MyGO!!!!!", "gw-mygo", "♪"], ["kaguya", "超时空辉夜姬", "gw-kaguya", "月"]];
  const list = EN_QUOTES.filter(q => enQuoteWork === "all" || q.work === enQuoteWork);
  const groups = W.filter(([k]) => enQuoteWork === "all" || k === enQuoteWork);
  const cls = k => k === "monogatari" ? "monogatari" : k === "mygo" ? "mygo" : "kaguya";
  host.innerHTML = `
    <div class="en-quotes-hero">
      <span class="en-qh-tag">CHARACTER QUOTES · 角色原话</span>
      <b>把名台词变成你的词汇量</b>
      <p>收录 ${EN_QUOTES.length} 句来自《物语系列》全篇章、MyGO!!!!! 与《超时空辉夜姬》的经典台词（英文译文）。高亮词可以直接在词库里找到，例句卡片也优先用这些原话。</p>
    </div>
    <div class="en-cats en-q-filters">${[["all", "全部 " + EN_QUOTES.length]].concat(W.map(([k, t]) => [k, t.split(" · ")[0] + " " + EN_QUOTES.filter(q => q.work === k).length])).map(([k, t]) => `<button class="chip ${enQuoteWork === k ? "on" : ""}" data-qw="${k}">${t}</button>`).join("")}</div>
    ${groups.map(([wk, wn, wc, crest]) => {
      const qs = list.filter(q => q.work === wk);
      if (!qs.length) return "";
      return `<div class="en-q-group gq-${cls(wk)}"><div class="en-q-group-hd"><span class="en-q-crest">${crest}</span><b>${wn}</b><i>${qs.length} 句</i></div>` +
        qs.map(q => `<div class="en-qcard qc-${cls(wk)}">
          <div class="en-qcard-top"><span class="en-qwho">🎤 ${esc(q.speaker)}</span><span class="en-qwork">《${esc(q.install)}》</span><button class="en-qsay" data-qs="${esc(q.en)}" title="朗读台词">🔊</button></div>
          <div class="en-q-en">“${enQuoteHl(q)}”</div>
          <div class="en-q-zh">${esc(q.zh)}</div>
          <div class="en-qcard-ft"><span class="en-q-ien">${esc(q.installEn)}</span><span class="en-q-words">${(q.words || []).map(w => `<em>${esc(w)}</em>`).join("")}</span></div>
        </div>`).join("") + `</div>`;
    }).join("")}`;
  host.querySelectorAll("[data-qw]").forEach(b => b.onclick = () => { enQuoteWork = b.dataset.qw; drawEnQuotes(host); });
  host.querySelectorAll("[data-qs]").forEach(b => b.onclick = () => enSpeak(b.dataset.qs));
}


let enBook = "";
function enGetBook(){
  if (!enBook || !EN_BOOKS[enBook]){
    let b = "cet6";
    try{ b = localStorage.getItem("xzEngBook") || "cet6"; }catch(e){}
    enBook = EN_BOOKS[b] ? b : "cet6";
  }
  /* v60: 考研词库按周拆块后，旧「词书测验」路径用 cet6（考研单词本自己有周内抽查 + 模糊释义） */
  if (enBook === "kaoyan") enBook = "cet6";
  return enBook;
}
function enSetBook(b){ if (EN_BOOKS[b]){ enBook = b; try{ localStorage.setItem("xzEngBook", b); }catch(e){} } }
function enBookList(bk){ bk = bk || enGetBook(); return (EN_BOOKS[bk] || EN_BOOKS.cet6).list; }
function enWordKey(it, bk){ bk = bk || enGetBook(); return bk === "basic" ? it.w : "c6:" + it.w; }
function enQuizPool(){ return EN_BOOKS.cet4.list.concat(EN_BOOKS.cet6.list, EN_BOOKS.kaoyan.list); }
function enTotalWords(){ return EN_BOOK_KEYS.reduce((n, k) => n + EN_BOOKS[k].list.length, 0); }

/* ===== 阅读区扩充：物语系列 / MyGO!!!!! / 超时空辉夜姬 精读文章 ===== */

/* ===== 阅读区重构：12 篇角色精读（介绍 + 评价 + 粉丝看法）+ 三作品专区官方资料 ===== */
/* ===== 英语区 v16：采访与杂谈（soyorin 编辑部 · 同人访谈与作品杂谈，围绕三部作品多元展开） ===== */

let EN_GUIDES = [];
function enRdCardHtml(x){
  const m = EN_WORK_META[x.work] || EN_WORK_META.other;
  const rd = enRdDoneSet();
  const done = !!rd[x.id];
  const kind = enRdKindOf(x);
  return `<div class="en-rd-card" data-rd="${x.id}">
      <div class="en-rd-badges"><span class="en-wb ${m[1]}">${m[0]}</span><span class="en-tag en-rd-kind ${enRdKindCls(kind)}">${esc(kind)}</span><span class="en-tag">${esc(x.level)}</span><span class="en-tag">${x.mins} 分钟</span>${x.eval ? `<span class="en-tag">角色评价</span>` : ""}${done ? `<span class="en-tag o">✓ 已读完</span>` : ""}</div>
      <h4>${esc(x.title)}</h4>
      <div class="en-rd-zt">${esc(x.zt)}</div>
      <div class="en-rd-meta"><span>${esc(x.desc)}</span><span style="flex:none">阅读 →</span></div>
    </div>`;
}

function enOpenArticle(id, work){
  enReadSub = "reading"; enRdId = id; enRdWork = work || "all"; enQuiz = null;
  document.querySelectorAll("[data-er]").forEach(x => x.classList.toggle("on", x.dataset.er === "reading"));
  drawEnBody();
  try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
}

function drawEnGuide(host, work){
  const G = EN_GUIDES[work];
  if (!G) return;
  const arts = EN_READING.filter(a => a.work === work);
  const gshort = work === "monogatari" ? "mono" : work;
  host.innerHTML = `
    <div class="en-m-intro gw-hero-${gshort}">
      <span class="en-m-badge">${esc(G.badge)}</span>
      <h3 class="serif">${esc(G.title)} · 作品专区</h3>
      <p>${esc(G.sub)}</p>
    </div>
    <div class="en-m-hd"><b>📁 官方档案</b><span>${esc(G.profileSrc)}</span></div>
    <div class="en-prof">${G.profile.map(p => `<div><i>${esc(p[0])}</i><b>${esc(p[1])}</b></div>`).join("")}</div>
    <div class="en-m-hd"><b>官方英文资料</b><span>逐句读 · 点 🔊 听读</span></div>
    <div class="en-sents">${G.intro.map(s => `
      <div class="en-sent">
        <div class="en-s-en"><span>${esc(s.en)}</span><button class="en-say" data-gsay="${esc(s.en)}" title="朗读">🔊</button></div>
        <div class="en-s-zh">${esc(s.zh)}</div>
        <ul class="en-s-tips">${s.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`).join("")}</div>
    <div class="en-m-hd"><b>🔑 作品关键词</b><span>看番前先学会</span></div>
    <div class="en-gloss">${G.glossary.map(g => `
      <div class="en-gloss-it">
        <div class="en-gloss-b"><b>${esc(g[0])}</b><button class="en-say" data-gsay="${esc(g[0])}" title="朗读">🔊</button></div>
        <i>${esc(g[1])}</i>
        <p>${esc(g[2])}</p>
      </div>`).join("")}</div>
    <div class="en-m-hd"><b>👥 主要角色</b><span>点角色卡 → 直达角色介绍与评价</span></div>
    <div class="en-g-chars">${G.chars.map(c => `<button class="en-g-char"${c[3] ? ` data-gchar="${c[3]}"` : " disabled"}><b>${esc(c[0])}</b><i>${esc(c[1])}</i><span>${esc(c[2])}</span></button>`).join("")}</div>
    <div class="en-m-hd"><b>专区精读 · ${arts.length} 篇</b><span>角色介绍 · 评价 · 粉丝看法</span></div>
    <div class="en-rd-list">${arts.map(enRdCardHtml).join("")}</div>`;
  host.querySelectorAll("[data-gsay]").forEach(b => b.onclick = () => enSpeak(b.dataset.gsay));
  host.querySelectorAll("[data-gchar]").forEach(b => b.onclick = () => { if (b.dataset.gchar) enOpenArticle(b.dataset.gchar, work); });
  host.querySelectorAll("[data-grd]").forEach(c => c.onclick = () => enOpenArticle(c.dataset.grd, work));
  host.querySelectorAll("[data-rd]").forEach(c => c.onclick = () => { enRdId = c.dataset.rd; enRdWork = "all"; drawEnReading(host); try{ host.scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){} });
}

function drawEnReading(host){
  if (!host) return;
  const a = enRdId ? EN_READING.filter(x => x.id === enRdId)[0] : null;
  if (a) return drawEnArticle(host, a);
  const GROUPS = [
    { k:"monogatari", gw:"gw-monogatari", crest:"物", title:"物语系列", en:"MONOGATARI SERIES", sub:"怪异 × 少女心事 · 西尾维新 × SHAFT", tab:"mono" },
    { k:"mygo", gw:"gw-mygo", crest:"♪", title:"MyGO!!!!!", en:"BANG DREAM! IT'S MYGO!!!!!", sub:"迷路也没关系，继续往前走 · 乐队 × 青春", tab:"mygo" },
    { k:"kaguya", gw:"gw-kaguya", crest:"月", title:"超时空辉夜姬", en:"COSMIC PRINCESS KAGUYA!", sub:"竹取物语 × 虚拟主播 × 音乐 · Netflix", tab:"kaguya" }
  ];
  const KINDS = [["all", "全部体裁"], ["精读", "精读"], ["采访", "🎙 采访"], ["杂谈", "💭 杂谈"]];
  const rd = enRdDoneSet();
  const readN = arr => arr.filter(x => rd[x.id]).length;
  const workItems = EN_READING.filter(x => enRdWork === "all" || x.work === enRdWork);
  const items = workItems.filter(x => enRdKind === "all" || enRdKindOf(x) === enRdKind);
  const show = enRdWork === "all" ? GROUPS : GROUPS.filter(g => g.k === enRdWork);
  const groupsHtml = show.map(g => {
    const list = EN_READING.filter(x => x.work === g.k && (enRdKind === "all" || enRdKindOf(x) === enRdKind));
    if (!list.length) return "";
    const dn = readN(list), pct = Math.round(dn / list.length * 100);
    return `<div class="en-rd-group ${g.gw}">
        <div class="en-gw-head">
          <div class="en-gw-crest">${g.crest}</div>
          <div class="en-gw-t"><b>${g.title}</b><i>${g.en}</i><span>${g.sub} · ${list.length} 篇${dn ? ` · 已读 ${dn}/${list.length}` : ""}</span><span class="en-rd-pb"><i style="width:${pct}%"></i></span></div>
          <button class="en-gw-go" data-gwgo="${g.tab}">专区 →</button>
        </div>
        <div class="en-rd-list">${list.map(enRdCardHtml).join("")}</div>
      </div>`;
  }).join("");
  host.innerHTML = `
    <div class="en-rd-banner">
      <b>阅读区 · 三个作品分开读</b>
      <p><i class="en-gw-dot d-mono"></i>物语系列（紫）· <i class="en-gw-dot d-mygo"></i>MyGO!!!!!（粉）· <i class="en-gw-dot d-kaguya"></i>超时空辉夜姬（蓝）各自一个分区：角色介绍、一句话评价、粉丝看法，还有新增的 🎙 同人采访 与 💭 作品杂谈。点分区右上角「专区 →」看该作品的官方资料。</p>
    </div>
    <div class="en-cats">${[["all","全部"],["monogatari","物语系列"],["mygo","MyGO!!!!!"],["kaguya","超时空辉夜姬"]].map(([k, t]) => {
      const g = GROUPS.filter(x => x.k === k)[0];
      return `<button class="chip ${g ? g.gw : ""} ${enRdWork === k ? "on" : ""}" data-rw="${k}">${g ? g.crest + " " : ""}${t}</button>`;
    }).join("")}</div>
    <div class="en-rd-kinds">${KINDS.map(([k, t]) => {
      const n = k === "all" ? workItems.length : workItems.filter(x => enRdKindOf(x) === k).length;
      return `<button class="chip ${enRdKind === k ? "on" : ""}" data-rk="${k}">${t} ${n}</button>`;
    }).join("")}</div>
    <div class="en-count">共 ${items.length} 篇 · 已读完 ${readN(items)} 篇${enRdKind !== "all" ? ` · 当前只看「${enRdKind}」` : ""}</div>
    ${groupsHtml || `<div class="en-count">这类文章暂时还没有，换个体裁或作品看看吧～</div>`}`;
  host.querySelectorAll("[data-rw]").forEach(b => b.onclick = () => {
    enRdWork = b.dataset.rw;
    drawEnReading(host);
  });
  host.querySelectorAll("[data-rk]").forEach(b => b.onclick = () => {
    enRdKind = b.dataset.rk;
    drawEnReading(host);
  });
  host.querySelectorAll("[data-gwgo]").forEach(b => b.onclick = () => {
    enReadSub = b.dataset.gwgo; enRdId = null; enRdWork = "all"; enRdKind = "all"; enQuiz = null;
    document.querySelectorAll("[data-er]").forEach(x => x.classList.toggle("on", x.dataset.er === enReadSub));
    drawEnBody();
    try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
  host.querySelectorAll("[data-rd]").forEach(c => c.onclick = () => {
    enRdId = c.dataset.rd;
    drawEnReading(host);
    try{ host.scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
}


let EN_CET6_MAP = (function(){ /* v59: let，数据加载后重算 */
  const m = {};
  EN_CET6.forEach(it => { ((it.alt && it.alt.length ? it.alt : [it.w]).filter(Boolean)).forEach(f => { m[String(f).toLowerCase()] = it.w; }); });
  return m;
})();
let EN_CET6_RE = new RegExp("\\b(" + Object.keys(EN_CET6_MAP).sort((a, b) => b.length - a.length).join("|") + ")\\b", "gi");

function enC6Mark(text){
  return esc(text).replace(EN_CET6_RE, m => `<b class="en-hl" data-hw="${EN_CET6_MAP[m.toLowerCase()]}">${m}</b>`);
}

let enQ6 = "", enF6 = "all", enListCap = 80;
const EN_C6_FILTERS = [["all","全部"],["official","官方原文"],["high","六级高频"],["core","六级核心"],["ext","拓展词"],["eg","例句补充"]];
function enC6Official(it){ return !it.frm || it.frm.indexOf("官方") >= 0; }

/* ---- 英语区 · 艾宾浩斯复习调度（类扇贝 / 不背单词） ---- */
let EN_NEW_GOAL = 20, EN_REV_GOAL = 20, EN_AUTO_SPEAK = true;
try{
  const g0 = JSON.parse(localStorage.getItem("xzEngGoals") || "null");
  if (g0 && g0.n && g0.r){ EN_NEW_GOAL = Math.max(5, Math.min(100, g0.n | 0)); EN_REV_GOAL = Math.max(5, Math.min(200, g0.r | 0)); }
  if (localStorage.getItem("xzEngAutoSpeak") === "0") EN_AUTO_SPEAK = false;
}catch(e){}
function enSaveGoals(){ try{ localStorage.setItem("xzEngGoals", JSON.stringify({ n: EN_NEW_GOAL, r: EN_REV_GOAL })); }catch(e){} }
const EN_IV_DAYS = [0, 1, 2, 4, 7, 15, 30];
const EN_MIN = 60000, EN_DAY = 86400000;
let enSrs = {};
try{ enSrs = JSON.parse(localStorage.getItem("xzEngSrs") || "{}") || {}; }catch(e){ enSrs = {}; }
function enSrsSave(){ try{ localStorage.setItem("xzEngSrs", JSON.stringify(enSrs)); }catch(e){} }
function enSrsGet(w){ return enSrs[w] || null; }
function enSrsCount(){ return Object.keys(enSrs).length; }
function enBookLearned(bk){
  const b = EN_BOOKS[bk];
  if (!b) return 0;
  return b.list.filter(it => !!enSrs[it.w]).length;
}
function enDueList(bk){
  bk = bk || enGetBook();
  const now = Date.now();
  return enBookList(bk).filter(it => { const r = enSrs[it.w]; return r && r.due <= now; }).sort((a, b) => enSrs[a.w].due - enSrs[b.w].due);
}
function enNewList(bk){
  bk = bk || enGetBook();
  return enBookList(bk).filter(it => !enSrs[it.w]);
}
function enTodayStats(){
  const bk = enGetBook(), rec = enCk();
  const newDone = (rec.newIds || []).length, revDone = (rec.revIds || []).length;
  const newLeft = enNewList(bk).length;
  const due = enDueList(bk).length;
  const newRemain = Math.max(0, Math.min(EN_NEW_GOAL - newDone, newLeft));
  const revRemain = Math.max(0, Math.min(EN_REV_GOAL - revDone, due));
  const noNew = (EN_NEW_GOAL - newDone <= 0) || newLeft === 0;
  const noRev = (EN_REV_GOAL - revDone <= 0) || due === 0;
  const complete = !!rec.done || (noNew && noRev);
  return { bk, rec, newDone, revDone, newLeft, due, newRemain, revRemain, complete, noNew, noRev };
}

function enRefreshBookProgress(){
  document.querySelectorAll("[data-bk]").forEach(b => {
    const k = b.dataset.bk, bb = EN_BOOKS[k]; if (!bb) return;
    const n = bb.list.length, d = enBookLearned(k);
    const p = b.querySelector(".en-bk-p"); if (p) p.textContent = "已学 " + d + " / " + n;
    const bar = b.querySelector(".en-bk-bar i"); if (bar) bar.style.width = (n ? Math.round(d / n * 100) : 0) + "%";
  });
  const wrap = document.getElementById("enC6List"), cnt = document.getElementById("enC6Count");
  if (wrap && cnt){
    const bk = enGetBook(), list = enBookList(bk);
    cnt.textContent = "共 " + wrap.dataset.n + " 词 · 已学 " + enBookLearned(bk) + " / " + list.length + (wrap.dataset.q ? " · 搜索「" + wrap.dataset.q + "」" : "");
  }
}

function enStudyTag(it){
  return it.book === "cet4" ? "四级核心" : it.book === "kaoyan" ? "考研高频" : it.freq === "高频" ? "六级高频" : it.freq === "核心" ? "六级核心" : "六级拓展";
}

function drawEnHub(host){
  if (!host) return;
  const bk = enGetBook(), book = EN_BOOKS[bk];
  let st = enTodayStats(), rec = st.rec, justDone = false;
  if (!rec.done && st.noNew && st.noRev && (st.newDone + st.revDone) > 0){
    rec.done = true; rec.ts = Date.now(); enSaveCheck(); justDone = true;
    toast("今日任务完成，打卡成功！已连续打卡 " + enStreak() + " 天");
  }
  if (justDone){ st = enTodayStats(); rec = st.rec; }
  const now = new Date();
  const streak = enStreak(), totalDays = enDoneDays();
  const pctN = Math.min(100, Math.round(st.newDone / EN_NEW_GOAL * 100));
  const pctR = Math.min(100, Math.round(st.revDone / EN_REV_GOAL * 100));
  const srsN = enSrsCount();
  const mastered = Object.values(enSrs).filter(r => r && r.s >= 4).length;
  const readN = enHubReadN(), cultN = enHubCultureN(), wrongN = enWrongGet().length;
  const lv = enHubLevel(), badges = enHubBadges();
  const rd = enRdDoneSet();
  const nextC = EN_CULTURE.filter(x => !rd[x.id])[0] || EN_CULTURE[0];
  const nextR = EN_READING.filter(x => !rd[x.id])[0] || EN_READING[0];
  const todayReadN = Object.keys(rec.read || {}).length;
  const parts = [];
  if (st.revRemain > 0) parts.push("复习 " + st.revRemain);
  if (st.newRemain > 0) parts.push("新学 " + st.newRemain);
  const ctaText = st.complete ? (st.newLeft ? "✓ 今日已打卡 · 自由加练" : "✓ 今日已打卡 · 新词学完")
    : (parts.length ? "开始今日学习 · " + parts.join(" + ") : "开始今日学习");
  const bkShort = { basic: "入门", cet4: "四级", cet6: "六级", kaoyan: "考研" };
  const workName = w => (EN_WORK_META[w] || EN_WORK_META.other)[0];
  host.innerHTML = `<div class="en-hub">
    <div class="en-hub-card en-hub-plan">
      <div class="en-hub-top"><span class="en-hub-k">TODAY · 今日学习台</span><span class="en-hub-date">${now.getMonth() + 1}月${now.getDate()}日${st.rec.done ? " · 已打卡 ✓" : ""}</span></div>
      <div class="en-hub-title serif">${st.rec.done ? "今天的学习已经打卡啦" : "今天，从 " + EN_NEW_GOAL + " 新词 + " + EN_REV_GOAL + " 复习开始"}</div>
      <p class="en-hub-sub">当前词书《${esc(book.name)}》· 已学 ${enBookLearned(bk)} / ${book.list.length} 词 · 连续打卡 ${streak} 天 · 今日已读 ${todayReadN} 篇</p>
      <div class="en-hub-bars">
        <div class="en-hub-bar"><span>＋ 新学</span><span class="bar"><i style="width:${pctN}%"></i></span><b>${st.newDone} / ${EN_NEW_GOAL}</b></div>
        <div class="en-hub-bar"><span>↻ 复习</span><span class="bar r"><i style="width:${pctR}%"></i></span><b>${st.revDone} / ${EN_REV_GOAL}</b></div>
      </div>
      <div class="en-hub-cta">
        <button class="primary" id="enHubGo">${ctaText} →</button>
        <button class="ghost" id="enHubStudy">背单词页 →</button>
      </div>
      <div class="en-hub-books">${EN_BOOK_KEYS.map(k => `<button class="en-hub-bk${k === bk ? " on" : ""}" data-hub-bk="${k}"><b>${bkShort[k] || esc(EN_BOOKS[k].name)}</b><i>已学 ${enBookLearned(k)}</i></button>`).join("")}</div>
    </div>
    <div class="en-hub-grid">
      <button class="en-hub-tile" data-hub-go="study" style="--tc:#e2607b"><span class="ico">🔤</span><b>背单词</b><p>词书 · 艾宾浩斯复习 · 今日打卡</p><div class="meta"><span>已学 ${srsN} 词</span><em>进入 →</em></div></button>
      <button class="en-hub-tile" data-hub-go="reading" style="--tc:#7a5cc4"><span class="ico">📖</span><b>作品专区</b><p>物语 / MyGO / 辉夜 · 角色与粉丝看法</p><div class="meta"><span>${EN_READING.length} 篇 · 已读 ${readN}</span><em>进入 →</em></div></button>
      <button class="en-hub-tile" data-hub-go="culture" style="--tc:#b65f9a"><span class="ico">📺</span><b>番剧文化</b><p>季度爆款档案 · 当时引起了什么</p><div class="meta"><span>${EN_CULTURE.length} 份 · 已读 ${cultN}</span><em>进入 →</em></div></button>
      <button class="en-hub-tile" data-hub-go="quotes" style="--tc:#3d7fc4"><span class="ico">🎤</span><b>原话台词</b><p>三部作品角色台词 · 点 🔊 听</p><div class="meta"><span>${EN_QUOTES.length} 句台词</span><em>进入 →</em></div></button>
      <button class="en-hub-tile" data-hub-go="quiz" style="--tc:#c58a34"><span class="ico">✎</span><b>小测验</b><p>综合 / 听力 / 拼写 · 错题重练</p><div class="meta"><span>错题本 ${wrongN} 词</span><em>进入 →</em></div></button>
      <button class="en-hub-tile" data-hub-go="phrases" style="--tc:#4f93b5"><span class="ico">💬</span><b>短语 · 收藏</b><p>常用口语短语和生词本</p><div class="meta"><span>${EN_PHRASES.length} 短语 · 收藏 ${enFav.size}</span><em>进入 →</em></div></button>
    </div>
    <div class="en-hub-card">
      <div class="en-hub-hd"><b>今天读点什么</b><span>优先推荐还没读完的</span></div>
      <div class="en-hub-rec">
        ${nextC ? `<button class="en-hub-rec-card" data-hub-cult="${nextC.id}" style="--rc:${nextC.color}">
          <span class="en-hub-rec-k">${nextC.year} ${esc(nextC.season)} · 番剧文化${rd[nextC.id] ? " · 已读" : ""}</span>
          <b>${esc(nextC.title)}</b>
          <i>${esc(nextC.tag)} · 约 ${enCultMins(nextC)} 分钟</i>
          <em>打开档案 →</em>
        </button>` : ""}
        ${nextR ? `<button class="en-hub-rec-card" data-hub-read="${nextR.id}" style="--rc:#4f93b5">
          <span class="en-hub-rec-k">${esc(workName(nextR.work))} · ${esc(enRdKindOf(nextR))}${rd[nextR.id] ? " · 已读" : ""}</span>
          <b>${esc(nextR.title)}</b>
          <i>${esc(nextR.level)} · 约 ${nextR.mins} 分钟</i>
          <em>开始阅读 →</em>
        </button>` : ""}
      </div>
    </div>
    <div class="en-hub-card">
      <div class="en-hub-hd"><b>学习档案</b><span>进度保存在当前浏览器</span></div>
      <div class="en-hub-stats">
        <div><b>${lv.n}</b><span>已学单词</span></div>
        <div><b>${mastered}</b><span>已掌握</span></div>
        <div><b>${st.due}</b><span>待复习</span></div>
        <div><b>${totalDays}</b><span>累计打卡</span></div>
        <div><b>${readN}/${EN_READING.length}</b><span>读完文章</span></div>
        <div><b>${cultN}/${EN_CULTURE.length}</b><span>番剧档案</span></div>
      </div>
      <div class="en-hub-badges-hd"><b>成就徽章</b><span>已解锁 ${badges.filter(x => x.ok).length} / ${badges.length}</span></div>
      <div class="en-badges">${badges.map(b => `<div class="en-badge${b.ok ? " on" : ""}" title="${esc(b.d)}"><span class="bi">${b.i}</span><b>${esc(b.t)}</b><i>${esc(b.d)}</i></div>`).join("")}</div>
    </div>
  </div>`;
  const go = host.querySelector("#enHubGo"); if (go) go.onclick = () => { enZone = "study"; enStudy = null; renderEnglish(); enStartTodaySession(); };
  const stBtn = host.querySelector("#enHubStudy"); if (stBtn) stBtn.onclick = () => { enZone = "study"; enStudy = null; renderEnglish(); };
  host.querySelectorAll("[data-hub-bk]").forEach(b => b.onclick = () => {
    const nb = b.dataset.hubBk; if (nb === bk) return;
    enSetBook(nb); toast("已切换到《" + EN_BOOKS[nb].name + "》"); drawEnBody();
  });
  host.querySelectorAll("[data-hub-go]").forEach(b => b.onclick = () => {
    const go2 = b.dataset.hubGo;
    if (go2 === "study"){ enZone = "study"; enStudy = null; renderEnglish(); }
    else if (go2 === "phrases"){ enZone = "study"; enStudy = null; enShowPhr = true; enShowList = false; enShowFav = false; renderEnglish(); }
    else { enZone = "read"; enReadSub = go2; enQuiz = null; enRdId = null; enCultId = null; enRdWork = "all"; enRdKind = "all"; renderEnglish(); }
    try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
  host.querySelectorAll("[data-hub-cult]").forEach(b => b.onclick = () => {
    enZone = "read"; enReadSub = "culture"; enCultId = b.dataset.hubCult; enQuiz = null; enRdId = null;
    renderEnglish();
    try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
  host.querySelectorAll("[data-hub-read]").forEach(b => b.onclick = () => {
    enZone = "read"; enReadSub = "reading"; enRdId = b.dataset.hubRead; enRdWork = "all"; enRdKind = "all"; enQuiz = null;
    renderEnglish();
    try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
}

function drawEnStudyHome(host){
  if (!host) return;
  const bk = enGetBook(), book = EN_BOOKS[bk];
  const ds = enDateStr(), now = new Date();
  let st = enTodayStats(), rec = st.rec;
  let justDone = false;
  if (!rec.done && st.noNew && st.noRev && (st.newDone + st.revDone) > 0){
    rec.done = true; rec.ts = Date.now(); enSaveCheck(); justDone = true;
    toast("今日任务完成，打卡成功！已连续打卡 " + enStreak() + " 天");
  }
  if (justDone){ st = enTodayStats(); rec = st.rec; }
  const streak = enStreak(), total = enDoneDays();
  const pctN = Math.min(100, Math.round(st.newDone / EN_NEW_GOAL * 100));
  const pctR = Math.min(100, Math.round(st.revDone / EN_REV_GOAL * 100));
  const mastered = Object.values(enSrs).filter(r => r && r.s >= 4).length;
  const sn = document.getElementById("enStreakN"); if (sn) sn.textContent = streak;
  let cells = "";
  for (let i = 27; i >= 0; i--){
    const dd = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const k = enDateStr(dd), rr = enCheck[k];
    let lv = 0;
    if (rr){
      const c = Math.max((rr.newIds || []).length + (rr.revIds || []).length, Object.keys(rr.words || {}).length, Object.keys(rr.study || {}).length);
      lv = rr.done ? (c >= 30 ? 4 : 3) : (c > 0 ? 1 : 0);
    }
    cells += `<span class="en-ck-cell l${lv}${k === ds ? " today" : ""}" title="${k}${rr && rr.done ? " 已打卡" : ""}"></span>`;
  }
  let btn;
  if (st.revRemain > 0 || st.newRemain > 0){
    const parts = [];
    if (st.revRemain > 0) parts.push("复习 " + st.revRemain);
    if (st.newRemain > 0) parts.push("新学 " + st.newRemain);
    btn = `<button class="en-task-btn" id="enTaskGo">开始今日学习 · ${parts.join(" + ")} 词 →</button>`;
  } else if (st.complete){
    const extra = Math.min(20, st.newLeft);
    btn = `<button class="en-task-btn done" id="enTaskGo"${extra ? "" : " disabled"}>${extra ? "✓ 今日已打卡 · 自由加练 " + extra + " 词" : "✓ 今日已打卡 · 本词书新词已学完"}</button>`;
  } else {
    btn = `<button class="en-task-btn" id="enTaskGo">开始今日学习 →</button>`;
  }
  host.innerHTML = `
    <div class="en-study-top">
      <button class="en-mini-btn" id="enStudyHomeBack">← 学习大厅</button>
      <span class="en-mini-note">每日任务 · 词书 · 词表 · 短语 · 收藏</span>
    </div>
    <div class="en-task">
      <div class="en-task-glow"></div>
      <div class="en-task-top">
        <div><span class="en-ck-tt">DAILY PLAN · ${now.getMonth() + 1}月${now.getDate()}日</span>
          <div class="en-ck-h">今日任务 · ${esc(book.name)}</div></div>
        <div class="en-ck-streak"><b>${streak}</b><span>连续打卡（天）</span></div>
      </div>
      <div class="en-tr">
        <span class="en-tr-k">＋ 新学</span>
        <div class="en-tr-bar"><i style="width:${pctN}%"></i></div>
        <b>${st.newDone} / ${EN_NEW_GOAL}</b>
      </div>
      <div class="en-tr">
        <span class="en-tr-k">↻ 复习</span>
        <div class="en-tr-bar r"><i style="width:${pctR}%"></i></div>
        <b>${st.revDone} / ${EN_REV_GOAL}</b>
      </div>
      ${btn}
      <div class="en-ck-grid">${cells}</div>
      <div class="en-ck-legend"><span>近 28 天${justDone ? " · 今日已打卡 ✓" : st.rec.done ? " · 今日已打卡 ✓" : ""}</span><span>少<i></i><i class="l1"></i><i class="l3"></i><i class="l4"></i>多</span></div>
      <div class="en-task-tip">复习按艾宾浩斯间隔：1 → 2 → 4 → 7 → 15 → 30 天；选「认识」进入下一间隔，选「忘记」5 分钟后重新复习。累计打卡 ${total} 天。</div>
      <div class="en-goal-grid">
        <div class="en-goal-row"><span class="en-goal-k">新学目标</span>${[10, 20, 30, 50].map(n => `<button class="en-gchip${EN_NEW_GOAL === n ? " on" : ""}" data-goal="n:${n}">${n} 词</button>`).join("")}</div>
        <div class="en-goal-row"><span class="en-goal-k">复习目标</span>${[20, 40, 60, 100].map(n => `<button class="en-gchip${EN_REV_GOAL === n ? " on" : ""}" data-goal="r:${n}">${n} 词</button>`).join("")}</div>
        <div class="en-goal-row"><span class="en-goal-k">学习辅助</span><button class="en-gchip${EN_AUTO_SPEAK ? " on" : ""}" id="enAutoSpeak">🔊 自动朗读 ${EN_AUTO_SPEAK ? "开" : "关"}</button><span class="en-goal-tip">切换卡片时自动读单词</span></div>
      </div>
    </div>
    <div class="en-bk-cur">
      <div class="en-bk-cur-main">
        <b>当前词书 · ${esc(book.name)}</b>
        <span>${esc(book.desc)}</span>
        <span class="en-bk-bar"><i style="width:${book.list.length ? Math.round(enBookLearned(bk) / book.list.length * 100) : 0}%"></i></span>
      </div>
      <button id="enBkToggle">${enShowBooks ? "收起词书" : "切换词书"}</button>
    </div>
    <div class="en-bk-hd" id="enBkPanel" style="display:${enShowBooks ? "block" : "none"}">
      <div class="en-bk-tt"><b>选择词书</b><span>四选一 · 选好后今日任务和复习都按这本词书来</span></div>
      <div class="en-bks">${EN_BOOK_KEYS.map(k => {
        const b = EN_BOOKS[k], n = b.list.length, d = enBookLearned(k);
        return `<button class="en-bk${k === bk ? " on" : ""}" data-bk="${k}">
          <span class="en-bk-n">${esc(b.name)}</span>
          <span class="en-bk-s">${esc(b.sub)}</span>
          <span class="en-bk-bar"><i style="width:${n ? Math.round(d / n * 100) : 0}%"></i></span>
          <span class="en-bk-p">已学 ${d} / ${n}</span>
        </button>`;
      }).join("")}</div>
    </div>
    <div class="en-report">
      <span class="en-rp-t">LEARNING REPORT · 学习报告</span>
      <div class="en-rp-g">
        <div><b>${enSrsCount()}</b><i>已学单词</i></div>
        <div><b>${mastered}</b><i>已掌握（4 阶+）</i></div>
        <div><b>${st.due}</b><i>当前待复习</i></div>
        <div><b>${total}</b><i>累计打卡天</i></div>
      </div>
    </div>
    <div class="en-folds">
      <button class="en-fold-btn${enShowList ? " on" : ""}" id="enFoldList">📖 本词书词表 <i>${book.list.length} 词</i></button>
      <button class="en-fold-btn${enShowPhr ? " on" : ""}" id="enFoldPhr">💬 短语卡片 <i>${EN_PHRASES.length} 条</i></button>
      <button class="en-fold-btn${enShowFav ? " on" : ""}" id="enFoldFav">⭐ 收藏夹 <i><span id="enFavN">${enFav.size}</span> 词</i></button>
    </div>
    <div id="enListPanel" style="display:${enShowList ? "block" : "none"}">
      <div class="en-bar"><input class="en-search" id="enQ6" placeholder="${bk === "basic" ? "搜单词 / 中文 / 例句" : "搜单词 / 中文 / 释义 / 例句 / 考点"}" value="${esc(enQ6)}"></div>
      <div class="en-cats" id="enC6Cats">${[["all","全部"],["todo","未学会"],["done","已学会"],["fav","⭐ 收藏"]].map(([k, t]) => `<button class="chip ${enF6 === k ? "on" : ""}" data-f6="${k}">${t}</button>`).join("")}</div>
      ${bk === "cet6" ? `<div class="en-cats" id="enC6Works">${EN_WORK_FILTERS.map(([k, t]) => `<button class="chip ${enW6 === k ? "on" : ""}" data-w6="${k}">${t}</button>`).join("")}</div>` : ""}
      <div id="enC6List"></div>
    </div>
    <div id="enPhrPanel" style="display:${enShowPhr ? "block" : "none"}">
      <div class="en-count">共 ${EN_PHRASES.length} 条 · 点 🔊 听发音 · 点「学会了」标记</div>
      <div id="enPhrList"></div>
    </div>
    <div id="enFavPanel" style="display:${enShowFav ? "block" : "none"}">
      <div id="enFavList"></div>
    </div>`;
  const homeBack = host.querySelector("#enStudyHomeBack");
  if (homeBack) homeBack.onclick = () => { enZone = "home"; enStudy = null; renderEnglish(); };
  const bkToggle = host.querySelector("#enBkToggle"), bkPanel = host.querySelector("#enBkPanel");
  if (bkToggle && bkPanel) bkToggle.onclick = () => {
    enShowBooks = !enShowBooks;
    bkPanel.style.display = enShowBooks ? "block" : "none";
    bkToggle.textContent = enShowBooks ? "收起词书" : "切换词书";
  };
  // 词书切换
  host.querySelectorAll("[data-bk]").forEach(b => b.onclick = () => {
    const nb = b.dataset.bk;
    if (nb === bk) return;
    enSetBook(nb); enQ6 = ""; enF6 = "all"; enW6 = "all"; enListCap = 80; enShowBooks = false;
    toast("已切换到《" + EN_BOOKS[nb].name + "》");
    drawEnStudyHome(host);
    try{ host.scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
  // 开始今日学习
  const go = host.querySelector("#enTaskGo");
  if (go) go.onclick = () => enStartTodaySession();
  // 每日目标 & 自动朗读
  host.querySelectorAll("[data-goal]").forEach(b => b.onclick = () => {
    const p2 = b.dataset.goal.split(":"), k2 = p2[0], n2 = +p2[1];
    if (k2 === "n") EN_NEW_GOAL = n2; else EN_REV_GOAL = n2;
    enSaveGoals();
    toast((k2 === "n" ? "每日新学目标：" : "每日复习目标：") + n2 + " 词");
    drawEnStudyHome(host);
  });
  const asp = host.querySelector("#enAutoSpeak");
  if (asp) asp.onclick = () => {
    EN_AUTO_SPEAK = !EN_AUTO_SPEAK;
    try{ localStorage.setItem("xzEngAutoSpeak", EN_AUTO_SPEAK ? "1" : "0"); }catch(e){}
    toast("自动朗读已" + (EN_AUTO_SPEAK ? "开启" : "关闭"));
    drawEnStudyHome(host);
  };
  // 折叠面板（互斥：一次只展开一个）
  const foldL = host.querySelector("#enFoldList"), foldP = host.querySelector("#enFoldPhr"), foldF = host.querySelector("#enFoldFav");
  const panelL = host.querySelector("#enListPanel"), panelP = host.querySelector("#enPhrPanel"), panelF = host.querySelector("#enFavPanel");
  const qi = host.querySelector("#enQ6");
  if (qi) qi.oninput = e => { enQ6 = e.target.value; enListCap = 80; drawEnC6List(); };
  const drawPhr = () => {
    const pw = host.querySelector("#enPhrList");
    if (!pw) return;
    pw.innerHTML = EN_PHRASES.map(p => enCard(p, false)).join("");
    enBindSayLearn(pw);
  };
  host.querySelectorAll("[data-f6]").forEach(b => b.onclick = () => {
    enListCap = 80;
    enF6 = b.dataset.f6;
    host.querySelectorAll("[data-f6]").forEach(x => x.classList.toggle("on", x === b));
    drawEnC6List();
  });
  host.querySelectorAll("[data-w6]").forEach(b => b.onclick = () => {
    enW6 = b.dataset.w6;
    host.querySelectorAll("[data-w6]").forEach(x => x.classList.toggle("on", x === b));
    drawEnC6List();
  });
  const drawFav = () => {
    const pw = host.querySelector("#enFavList");
    if (!pw) return;
    const all = [];
    EN_WORDS.concat(EN_BOOKS.cet4.list, EN_BOOKS.cet6.list, EN_BOOKS.kaoyan.list).forEach(it => { if (enFav.has(it.w) && !all.some(x => x.w === it.w)) all.push(it); });
    pw.innerHTML = all.length
      ? `<div class="en-count">共 ${all.length} 词 · 点 ★ 取消收藏 · 点 🔊 听发音</div>` + all.map(it => it.book ? enBookCard(it) : enCard(it, true)).join("")
      : `<div class="hint">收藏夹还是空的：在任意词卡或背单词卡片上点 ☆，就会出现在这里</div>`;
    enBindSayLearn(pw);
    pw.querySelectorAll("[data-fav]").forEach(b => b.onclick = e => {
      e.stopPropagation();
      enFavToggle(b.dataset.fav);
      const n = document.getElementById("enFavN"); if (n) n.textContent = enFav.size;
      toast("已取消收藏「" + b.dataset.fav + "」");
      drawFav();
    });
  };
  const syncFolds = () => {
    if (panelL) panelL.style.display = enShowList ? "block" : "none";
    if (panelP) panelP.style.display = enShowPhr ? "block" : "none";
    if (panelF) panelF.style.display = enShowFav ? "block" : "none";
    if (foldL) foldL.classList.toggle("on", enShowList);
    if (foldP) foldP.classList.toggle("on", enShowPhr);
    if (foldF) foldF.classList.toggle("on", enShowFav);
    if (enShowList) drawEnC6List();
    if (enShowPhr) drawPhr();
    if (enShowFav) drawFav();
  };
  if (foldL) foldL.onclick = () => { enShowList = !enShowList; if (enShowList){ enShowPhr = false; enShowFav = false; } syncFolds(); };
  if (foldP) foldP.onclick = () => { enShowPhr = !enShowPhr; if (enShowPhr){ enShowList = false; enShowFav = false; } syncFolds(); };
  if (foldF) foldF.onclick = () => { enShowFav = !enShowFav; if (enShowFav){ enShowList = false; enShowPhr = false; } syncFolds(); };
  syncFolds();
}

function enBookCard(it){
  const k = "c6:" + it.w;
  const on = enLearned.has(k);
  const tag = enStudyTag(it);
  const srcLine = it.frm || it.src || "";
  return `<div class="en-card" data-cw="${esc(it.w)}">
    <div class="en-c-top">
      <div class="en-c-w"><b class="serif">${esc(it.w)}</b><span>${esc(it.ipa || "")}</span>${enWorkBadge(it)}</div>
      <button class="en-fav${enFav.has(it.w) ? " on" : ""}" data-fav="${esc(it.w)}" title="收藏到收藏夹">${enFav.has(it.w) ? "★" : "☆"}</button>
      <button class="en-say" data-say="${esc(it.w)}" title="朗读">🔊</button>
      <button class="en-learn${on ? " on" : ""}" data-learn="${esc(k)}">${on ? "已学会 ✓" : "学会了"}</button>
    </div>
    <div class="en-c-cn"><i>${esc(it.pos)}</i>${esc(it.cn)}<span class="en-c6-freq${(it.book !== "cet4" && it.book !== "kaoyan" && it.freq !== "高频") ? " mid" : ""}">${tag}</span></div>
    <div class="en-c-en"><span class="en-quote">“</span>${esc(it.en)}</div>
    <div class="en-c-zh">${esc(it.zh)}</div>
    <div class="en-c-src"><span>—— ${esc(srcLine)}</span><button class="en-exsay" data-say="${esc(it.en || "")}" title="朗读例句">🔊 例句</button></div>
    ${it.note ? `<div class="en-c6-note"><b>考点</b>${esc(it.note)}</div>` : ""}
  </div>`;
}
function enC6Card(it){ return enBookCard(it); }

function drawEnC6List(){
  const wrap = document.getElementById("enC6List");
  if (!wrap) return;
  const bk = enGetBook(), list = enBookList(bk);
  const q = enQ6.trim().toLowerCase();
  let items = list.filter(it => {
    const kk = bk === "basic" ? it.w : "c6:" + it.w;
    const okSt = enF6 === "all" || (enF6 === "fav" ? enFav.has(it.w) : enF6 === "todo" ? !enLearned.has(kk) : enF6 === "done" ? enLearned.has(kk) : true);
    const okW = bk !== "cet6" || enW6 === "all" || (it.work || "other") === enW6;
    return okSt && okW;
  });
  if (q) items = items.filter(it => (it.w + " " + it.cn + " " + it.en + " " + it.zh + " " + (it.note || "") + " " + (it.src || "") + " " + (it.frm || "")).toLowerCase().includes(q));
  wrap.dataset.n = items.length; wrap.dataset.q = q ? enQ6 : "";
  const cap = q ? Math.max(200, enListCap) : enListCap;
  const shown = items.slice(0, cap);
  wrap.innerHTML = `<div class="en-count" id="enC6Count">共 ${items.length} 词 · 已学 ${enBookLearned(bk)} / ${list.length}${q ? " · 搜索「" + esc(enQ6) + "」" : ""}${items.length > cap ? " · 先显示前 " + cap + " 词" : ""}</div>` +
    (items.length ? shown.map(it => bk === "basic" ? enCard(it, true) : enBookCard(it)).join("") +
      (items.length > cap ? `<button class="en-btn en-more" id="enMoreBtn">加载更多（还有 ${items.length - cap} 词）</button>` : "")
      : `<div class="hint">没有找到匹配的词，换个关键词试试</div>`);
  enBindSayLearn(wrap);
  const mb = wrap.querySelector("#enMoreBtn");
  if (mb) mb.onclick = () => { enListCap += 160; drawEnC6List(); };
}

/* ---- 背单词 · 学习会话（新学 / 复习 卡片） ---- */
let enStudy = null;

function enStartTodaySession(){
  const bk = enGetBook();
  const st = enTodayStats();
  const queue = [];
  enDueList(bk).slice(0, Math.max(st.revRemain, 0)).forEach(it => queue.push({ it, kind: "review" }));
  enNewList(bk).slice(0, Math.max(st.newRemain, 0)).forEach(it => queue.push({ it, kind: "new" }));
  let extra = false;
  if (!queue.length){
    const more = enNewList(bk).slice(0, 20);
    if (!more.length){ toast("本词书的新词已经学完啦，可以换一本词书，或等明天复习"); return; }
    more.forEach(it => queue.push({ it, kind: "new" }));
    extra = true;
  }
  enStudy = { bk: bk, queue: queue, i: 0, ok: 0, fog: 0, again: 0, easy: 0, wrong: 0, show: false, chosen: null, done: false, extra: extra, busy: false };
  drawEnStudy(document.getElementById("enBody"));
  if (queue[0] && EN_AUTO_SPEAK) enSpeak(queue[0].it.w);
  try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
}

function enStudyNext(){
  const S = enStudy; if (!S) return;
  if (!document.getElementById("enBody")) return;
  S.i++; S.show = false; S.chosen = null;
  const host = document.getElementById("enBody");
  if (S.i >= S.queue.length){ S.done = true; drawEnStudy(host); return; }
  drawEnStudy(host);
  if (EN_AUTO_SPEAK) enSpeak(S.queue[S.i].it.w);
}

function enAnswerStudy(it, kind, ans){
  const now = Date.now();
  const old = enSrs[it.w] || null;
  const prevS = old ? old.s : 0;
  let s, due, easy = false;
  if (ans === "ok"){ s = Math.min(6, prevS + 1); due = now + EN_IV_DAYS[s] * EN_DAY; }
  else if (ans === "easy"){ s = 6; due = now + 21 * EN_DAY; easy = true; }
  else if (ans === "fog"){ s = Math.max(1, prevS); due = now + 15 * EN_MIN; }
  else { s = 0; due = now + 5 * EN_MIN; }
  enSrs[it.w] = { s: s, due: due, ts: now, n: (old ? old.n : 0) + 1, lapse: (old ? old.lapse : 0) + ((ans === "again" || ans === "wrong") ? 1 : 0), easy: easy };
  enSrsSave();
  const rec = enCk();
  if (kind === "review"){ if (!rec.revIds) rec.revIds = []; if (rec.revIds.indexOf(it.w) < 0) rec.revIds.push(it.w); }
  else { if (!rec.newIds) rec.newIds = []; if (rec.newIds.indexOf(it.w) < 0) rec.newIds.push(it.w); }
  enSaveCheck();
  if (ans === "ok" || ans === "easy"){
    enLearned.add("c6:" + it.w);
    if (enStudy && enStudy.bk === "basic") enLearned.add(it.w);
    enSaveLearned();
  } else if (ans === "again" || ans === "wrong"){
    enLearned.delete("c6:" + it.w);
    enLearned.delete(it.w);
    enSaveLearned();
  }
  const n = document.getElementById("enLearnedN"); if (n) n.textContent = enLearned.size;
}

function enHiWord(text, w){
  const s = esc(text);
  try{
    const re = new RegExp("(" + String(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[a-z]*)", "ig");
    return s.replace(re, '<b class="en-st-hw">$1</b>');
  }catch(e){ return s; }
}

function enStageDots(s){
  let out = "";
  for (let i = 1; i <= 6; i++) out += `<i class="${s >= i ? "on" : ""}"></i>`;
  return `<span class="en-st-dots" title="记忆阶段">${out}</span>`;
}

function drawEnStudy(host){
  host = host || document.getElementById("enBody");
  if (!host || !enStudy) return;
  const dc = document.getElementById("enDaily"); if (dc) dc.style.display = "none";
  const S = enStudy, book = EN_BOOKS[S.bk] || EN_BOOKS.cet6;
  if (S.done){
    const n = S.queue.filter(q => !q.re).length;
    const st = enTodayStats();
    let justDone = false;
    if (!st.rec.done){
      const noNew = st.newDone >= EN_NEW_GOAL || st.newLeft === 0;
      const noRev = st.revDone >= EN_REV_GOAL || st.due === 0;
      if (noNew && noRev && (st.newDone + st.revDone) > 0){
        st.rec.done = true; st.rec.ts = Date.now(); enSaveCheck(); justDone = true;
        toast("今日任务完成，打卡成功！已连续打卡 " + enStreak() + " 天");
      }
    }
    const st2 = enTodayStats();
    const sn = document.getElementById("enStreakN"); if (sn) sn.textContent = enStreak();
    const needMore = !st2.complete && (st2.revRemain > 0 || st2.newRemain > 0);
    const moreNew = Math.min(20, st2.newLeft);
    const pctBook = book.list.length ? Math.round(enBookLearned(S.bk) / book.list.length * 100) : 0;
    host.innerHTML = `
      <div class="en-st">
        <div class="en-st-done">
          <div class="en-st-ico">${(justDone || st2.rec.done) ? "🏆" : "🎉"}</div>
          <b class="serif">${justDone ? "今日任务完成，打卡成功！" : (st2.rec.done ? "这一组学完了 · 今日已打卡" : "这一组学完了")}</b>
          <p>本次 ${n} 词 · 认识 ${S.ok} · 模糊 ${S.fog} · 忘记 ${S.again}${S.wrong ? " · 记错 " + S.wrong : ""}${S.easy ? " · 太简单 " + S.easy : ""}<br>
          今日新学 ${st2.newDone}/${EN_NEW_GOAL} · 复习 ${st2.revDone}/${EN_REV_GOAL} · 连续打卡 ${enStreak()} 天</p>
          <div class="en-st-bookprog"><span>《${esc(book.name)}》进度 ${enBookLearned(S.bk)} / ${book.list.length} 词</span><div class="en-bk-bar"><i style="width:${pctBook}%"></i></div></div>
          <div class="en-st-done-btns">
            ${needMore ? `<button class="en-btn primary" id="enStMore">继续今日任务</button>`
              : (moreNew ? `<button class="en-btn primary" id="enStMore">自由加练 ${moreNew} 词</button>` : "")}
            <button class="en-btn" id="enStBack">回今日任务</button>
          </div>
        </div>
      </div>`;
    const more = host.querySelector("#enStMore");
    if (more) more.onclick = () => { enStudy = null; enStartTodaySession(); };
    host.querySelector("#enStBack").onclick = () => { enStudy = null; drawEnStudyHome(host); };
    return;
  }
  const cur = S.queue[S.i], it = cur.it, kind = cur.kind;
  const total = S.queue.length;
  const pct = Math.round(S.i / total * 100);
  const srcLine = it.frm || it.src || "";
  const basic = S.bk === "basic";
  const old = enSrs[it.w] || null;
  const prevS = old ? old.s : 0;
  const nextDays = EN_IV_DAYS[Math.min(6, prevS + 1)];
  const stNow = enTodayStats();
  host.innerHTML = `
    <div class="en-st">
      <div class="en-st-top">
        <button class="en-btn" id="enStQuit">← 退出</button>
        <div class="en-st-prog"><i style="width:${pct}%"></i></div>
        <span class="en-st-n">${S.i + 1} / ${total}</span>
      </div>
      <div class="en-st-book">
        <span class="en-st-kind${kind === "review" ? " rev" : ""}">${kind === "review" ? "↻ 复习" : "＋ 新学"}${cur.re ? " · 再来一遍" : ""}</span>
        <span>新学 ${stNow.newDone}/${EN_NEW_GOAL}</span><span class="sep">·</span><span>复习 ${stNow.revDone}/${EN_REV_GOAL}</span>
        <span class="sep">·</span><span class="ok">✓ ${S.ok}</span><span class="no">✗ ${S.again + S.fog + (S.wrong || 0)}</span>${S.easy ? `<span class="sep">·</span><span class="ok">⚡ ${S.easy}</span>` : ""}
      </div>
      <div class="en-st-card${S.show ? " show" : ""}" id="enStCard">
        <div class="en-st-tags">
          <button class="en-fav en-st-fav${enFav.has(it.w) ? " on" : ""}" data-stfav="${esc(it.w)}" title="收藏到收藏夹">${enFav.has(it.w) ? "★" : "☆"}</button>
          ${it.work && EN_WORK_META[it.work] ? enWorkBadge(it) : ""}
          ${basic && it.tag ? `<span class="en-tag${enTagCls(it.tag)}">${esc(it.tag)}</span>` : ""}
          ${kind === "review" ? `${enStageDots(Math.min(6, prevS))}<span class="en-st-lv">已掌握 ${Math.min(6, prevS)}/6</span>` : `<span class="en-st-new">NEW · ${esc(book.name)}</span>`}
        </div>
        <div class="en-st-w serif">${esc(it.w)}</div>
        <div class="en-st-ipa">${esc(it.ipa || "")}<button class="en-say" data-say="${esc(it.w)}" title="朗读单词">🔊</button></div>
        ${S.show ? `
          <div class="en-st-def">
            <div class="en-st-cn">${it.pos ? `<i>${esc(it.pos)}</i>` : ""}${esc(it.cn)}<span class="en-c6-freq${(it.book !== "cet4" && it.book !== "kaoyan" && it.freq !== "高频") ? " mid" : ""}">${basic ? "入门" : enStudyTag(it)}</span></div>
            <div class="en-st-en"><span class="en-st-quote">“</span>${enHiWord(it.en, it.w)}<span class="en-st-quote">”</span><button class="en-st-esay" data-saylong="${esc(it.en)}" title="朗读例句">🔊</button></div>
            <div class="en-st-zh">${esc(it.zh)}</div>
            <div class="en-st-src">—— ${esc(srcLine)}${it.who ? " · " + esc(it.who) : ""}</div>
            ${it.note ? `<div class="en-c6-note"><b>考点</b>${esc(it.note)}</div>` : ""}
          </div>
          <div class="en-st-chosen"><span>你选择了</span><b>${S.chosen === "ok" ? "认识 ✓" : S.chosen === "fog" ? "模糊" : "忘记"}</b><span>看完释义后可以改判 ↓</span></div>`
        : `<div class="en-st-reveal" id="enStReveal"><span>先自己回想一下，再选下方按钮</span></div>`}
      </div>
      ${S.show ? `<div class="en-st-acts en-st-acts3">
          <button class="en-st-btn again" id="enStWrong">记错了<small>还没学会 · 稍后重来</small></button>
          <button class="en-st-btn easy" id="enStEasy">太简单 ⚡<small>21 天内不再复习</small></button>
          <button class="en-st-btn ok" id="enStNext">继续 →<small>按「${S.chosen === "ok" ? "认识" : S.chosen === "fog" ? "模糊" : "忘记"}」记录</small></button>
        </div>
        <div class="en-st-keys"><kbd>空格</kbd> 继续 · <kbd>X</kbd> 记错了 · <kbd>E</kbd> 太简单</div>`
        : `<div class="en-st-acts en-st-acts3">
          <button class="en-st-btn again" id="enStAgain">忘记<small>按 1 · 5 分钟后再来</small></button>
          <button class="en-st-btn fog" id="enStFog">模糊<small>按 2 · 15 分钟后</small></button>
          <button class="en-st-btn ok" id="enStOk">认识 ✓<small>按 3 · ${nextDays} 天后复习</small></button>
        </div>
        <div class="en-st-keys"><kbd>1</kbd> 忘记 · <kbd>2</kbd> 模糊 · <kbd>3</kbd> 认识 · 选择后才显示释义</div>`}
    </div>`;
  const sayW = host.querySelector(".en-st-ipa [data-say]");
  if (sayW) sayW.onclick = e => { e.stopPropagation(); enSpeak(sayW.dataset.say); };
  const sayS = host.querySelector(".en-st-esay");
  if (sayS) sayS.onclick = e => { e.stopPropagation(); enSpeak(sayS.dataset.saylong); };
  const favB = host.querySelector("[data-stfav]");
  if (favB) favB.onclick = e => {
    e.stopPropagation();
    const w = favB.dataset.stfav;
    enFavToggle(w);
    const on = enFav.has(w);
    favB.classList.toggle("on", on);
    favB.textContent = on ? "★" : "☆";
    const n = document.getElementById("enFavN"); if (n) n.textContent = enFav.size;
    toast(on ? "已收藏「" + w + "」到收藏夹 ★" : "已取消收藏「" + w + "」");
  };
  host.querySelector("#enStQuit").onclick = () => { enStudy = null; drawEnStudyHome(host); };
  const choose = ans => {
    if (S.busy || S.show) return;
    S.chosen = ans; S.show = true;
    drawEnStudy(host);
  };
  if (!S.show){
    const bindChoose = (id, ans) => { const b = host.querySelector(id); if (b) b.onclick = e => { e.stopPropagation(); choose(ans); }; };
    bindChoose("#enStOk", "ok"); bindChoose("#enStFog", "fog"); bindChoose("#enStAgain", "again");
  } else {
    const commit = (ans, stat) => {
      if (S.busy) return;
      S.busy = true;
      const cur2 = S.queue[S.i];
      enAnswerStudy(cur2.it, cur2.kind, ans);
      S[stat] = (S[stat] || 0) + 1;
      if ((ans === "again" || ans === "fog" || ans === "wrong") && !cur2.re) S.queue.push({ it: cur2.it, kind: cur2.kind, re: true });
      const ce = host.querySelector("#enStCard");
      if (ce) ce.classList.add((ans === "ok" || ans === "easy") ? "out-ok" : "out-no");
      const act = host.querySelector(".en-st-acts");
      if (act) act.style.pointerEvents = "none";
      setTimeout(() => { S.busy = false; enStudyNext(); }, 230);
    };
    const nb = host.querySelector("#enStNext");
    if (nb) nb.onclick = () => commit(S.chosen || "ok", S.chosen || "ok");
    const wb = host.querySelector("#enStWrong"); if (wb) wb.onclick = () => commit("wrong", "wrong");
    const eb = host.querySelector("#enStEasy"); if (eb) eb.onclick = () => commit("easy", "easy");
  }
}

/* 背单词卡片键盘快捷键 */
document.addEventListener("keydown", function(e){
  if (!enStudy || enZone !== "study") return;
  const host = document.getElementById("enBody");
  if (!host || !host.querySelector(".en-st-card")) return;
  const tg = (e.target && e.target.tagName || "").toLowerCase();
  if (tg === "input" || tg === "textarea") return;
  const S = enStudy;
  if (S.done || S.busy) return;
  if (!S.show){
    if (e.key === "1" || e.key === "j" || e.key === "J"){ const b = host.querySelector("#enStAgain"); if (b){ e.preventDefault(); b.click(); } }
    else if (e.key === "2" || e.key === "k" || e.key === "K"){ const b = host.querySelector("#enStFog"); if (b){ e.preventDefault(); b.click(); } }
    else if (e.key === "3" || e.key === "l" || e.key === "L"){ const b = host.querySelector("#enStOk"); if (b){ e.preventDefault(); b.click(); } }
    return;
  }
  if (e.code === "Space" || e.key === " " || e.key === "Enter"){ e.preventDefault(); const b = host.querySelector("#enStNext"); if (b) b.click(); }
  else if (e.key === "x" || e.key === "X"){ const b = host.querySelector("#enStWrong"); if (b){ e.preventDefault(); b.click(); } }
  else if (e.key === "e" || e.key === "E"){ const b = host.querySelector("#enStEasy"); if (b){ e.preventDefault(); b.click(); } }
});


/* ===== 爱素 CP 文区 · 数据（原创为soyorin 编辑部创作，外部文单仅作链接索引） ===== */
const ANSY_ORIGINALS = [
 {
  "id": "o1",
  "title": "素世的第二杯红茶",
  "tags": [
   "甜饼",
   "日常",
   "红茶"
  ],
  "mins": 3,
  "chars": 720,
  "summary": "练习结束后的录音室只剩两个人。爱音嫌素世泡的红茶太苦，却发现素世自己那杯早就凉透了。",
  "quote": "凉了更苦。加了糖，至少能喝完。",
  "paras": [
   "练习结束，录音室里只剩收拾器材的两个人。爱音把吉他背带一甩，整个人陷进沙发：“Soyorin～喉咙好干～”",
   "“不要用那种撒娇的语气叫我。”素世把贝斯放进琴盒，扣好锁扣，语气和平时一样不紧不慢，“还有，把沙发上的靠垫放好。”",
   "话虽这么说，十分钟后，桌上还是多了一只白瓷杯。热气从杯沿升起来，红茶香混着录音室旧木头的味道。爱音捧起来喝了一大口，立刻皱起脸：“好苦！Soyorin，你是不是忘了放糖？”",
   "“红茶本来就该是这个味道。”素世坐在对面，低头擦着杯沿，“不喜欢的话，可以倒掉。”",
   "“才不要。”爱音小声嘟囔，双手却把杯子捧得更紧。她瞄了一眼素世面前那只杯子——从刚才起就没动过，茶面上已经结了一层薄薄的膜。",
   "“Soyorin，你怎么不喝？” “不渴。” “骗人。”爱音伸手把那只凉掉的杯子拿过来，倒掉一半，又往里面加了一小勺糖，轻轻推回去，“凉了更苦。加了糖，至少能喝完。”",
   "素世看着杯子，好一会儿才端起来，抿了一口。甜味在舌尖化开，她垂下眼睛，轻轻地“嗯”了一声。",
   "“怎么样？”爱音凑过去，眼睛亮亮的。 “……多管闲事。”素世把杯子往怀里收了收，耳尖却有一点红，“明天要是还这么闲，就再给你泡一杯。”",
   "“真的？那约好了！”爱音举起手，像是要和她击掌。素世没有拍上去，只是用杯沿碰了碰她的指尖。叮的一声，很轻。窗外天已经黑了，杯子里的热气却刚刚好。"
  ]
 },
 {
  "id": "o2",
  "title": "爱音忘记带伞的那天",
  "tags": [
   "甜饼",
   "雨天",
   "接送"
  ],
  "mins": 3,
  "chars": 760,
  "summary": "放学突然下雨，爱音在鞋柜前发愁，素世撑着一把透明伞出现：“顺路，一起走吧。”——可她家明明在反方向。",
  "quote": "因为下雨天，Soyorin会变得特别温柔。",
  "paras": [
   "放学时突然下起雨，爱音站在鞋柜前看着窗外的雨幕，书包侧袋空空如也。“不是吧……天气预报明明说今天晴的。”",
   "身后传来不紧不慢的脚步声。素世撑着一把透明的伞站在台阶下，歪了歪头：“爱音酱，你在等雨停吗？”",
   "“Soyorin！”爱音像看到救星，“你有多余的伞吗？” “没有。”素世回答得很干脆，却把伞往前递了一点，“不过，可以一起走。反正顺路。”",
   "“顺路？”爱音愣了一下。素世的家和她家明明在反方向。但她没有拆穿，只是钻进伞下：“那我不客气啦！”",
   "雨点落在透明伞面上，噼里啪啦。爱音肩膀挨着素世的肩，怕淋湿，不由自主往中间挤。素世看了她一眼，把伞柄往她那边偏了偏，自己的半边肩膀却露在了雨里。",
   "“Soyorin，你那边湿了。”爱音伸手把伞抢过来，举高：“我来撑吧，我比较高！” “你只高一点点。” “一点点也是高！”",
   "两个人挤在一把伞下，走得很慢。路边的水洼映着便利店的灯，爱音忽然说：“其实我挺喜欢下雨天的。” “为什么？” “因为下雨天，Soyorin会变得特别温柔。”",
   "素世没说话。过了几秒，才轻轻开口：“我平时不温柔吗？” “平时也温柔，但是平时会装作不温柔。”爱音笑着往前跑了两步，又退回来把伞举回她头顶，“你看，现在这样就很好了。”",
   "到了路口，雨小了一些。素世把伞收起来，塞到爱音手里：“拿着吧，我家就在前面。” “可是你……” “明天练习的时候还给我。”她转身走了两步，又回头补了一句，“别弄丢了。”",
   "爱音抱着还带着余温的伞柄，对着她的背影喊：“Soyorin——明天见！” 雨声里，她好像看见素世抬起手，很轻地挥了一下。"
  ]
 },
 {
  "id": "o3",
  "title": "凌晨两点的便利店",
  "tags": [
   "日常",
   "关东煮",
   "夜谈"
  ],
  "mins": 3,
  "chars": 780,
  "summary": "过了零点的街角便利店，两碗关东煮，一个关于“组一辈子乐队”的问题，和一个只属于今晚的回答。",
  "quote": "但今天晚上，这碗关东煮很好吃。",
  "paras": [
   "MyGO 的练习结束时已经过了午夜。RING 的灯一盏盏熄灭，爱音拉着素世拐进街角亮着白光的便利店：“饿着肚子睡觉会做噩梦的，Soyorin！”",
   "“我只是陪你进来，并不代表我要吃。”素世站在门口，和货架上的饭团保持礼貌距离。五分钟后，她面前多了一碗热气腾腾的关东煮。",
   "“喏，萝卜和魔芋。”爱音把一次性筷子掰开递过去，“我请客！” “你上次也是这么说的，结果钱包里只有硬币。” “……这次是真的啦。”",
   "凌晨两点，店里只有她们两个人。爱音咬着鱼丸，说话含糊不清：“素世，你说 MyGO 能一直、一直走下去吗？”",
   "素世夹起一块萝卜，吹了吹热气：“谁知道呢。乐队又不是结婚。” “可是你说过要组一辈子的乐队吧？” “那是灯说的。” “Soyorin也答应了！”",
   "素世安静了一会儿，把萝卜放回碗里：“我不知道以后会怎样。但今天晚上，这碗关东煮很好吃。”",
   "爱音眨了眨眼，随即笑得眼睛都弯起来：“那就是好答案！” “哪里好了。” “因为说明你也在想‘今天晚上’的事啊。”",
   "素世没有反驳，只是把最后一块魔芋夹到爱音碗里：“快吃。吃完我送你到楼下。” “诶，顺路吗？” “不顺路。”素世站起身，端起托盘，“但这么晚了，总不能让你一个人走。”",
   "便利店的自动门在身后合上，夜风带着一点凉意。爱音提着装饮料的塑料袋，走在素世半步之后，忽然觉得凌晨两点也没有那么冷了。"
  ]
 },
 {
  "id": "o4",
  "title": "断了的那根弦",
  "tags": [
   "微涩",
   "吉他",
   "练习室"
  ],
  "mins": 3,
  "chars": 790,
  "summary": "live 前一天，爱音的吉他弦断了，信心也跟着断了。素世没有说“加油”，只是留了下来，听她弹完。",
  "quote": "你弹得很好，爱音酱。至少，我从来没觉得你只是个爱出风头的人。",
  "paras": [
   "“又断了？！”爱音看着垂在琴弦钮上的细弦，整个人像被抽掉了骨头，“明天就要 live 了……”",
   "练习室里其他人已经走了，只有素世还在整理谱架。她走过来，低头看了看：“只是第一弦，换一根就好。”",
   "“我是不是真的不适合弹吉他啊。”爱音坐在地上，难得没有笑，“成绩普普通通，吉他也不算天才，还总爱说大话……素世也是这么觉得的吧？觉得我就是个爱出风头的人。”",
   "素世没有马上回答。她把备用的琴弦包装拆开，放在爱音手边：“你觉得我为什么会留在这里？”",
   "“诶？” “我可以说，‘顺路’，或者‘怕灯担心’。”素世顿了顿，“但真正的原因是，我想听你弹完。你弹得很好，爱音酱。至少，我从来没觉得你只是个爱出风头的人。”",
   "爱音抬头看她，眼眶有点热：“Soyorin……你刚才是不是夸我了？” “只是陈述事实。” “你夸我了！我要记下来，发到群里！” “不准发。”",
   "素世把琴弦往她怀里一塞，语气恢复成平时那样淡淡的样子：“快换。换完弹给我听。弹错也没关系。” “那弹对了有奖励吗？” “没有。” “小气。”",
   "话虽如此，当爱音低头把新弦穿好，调好音，轻轻拨响第一个和弦时，素世还是靠在了窗边，没有走。练习室的灯把两个人的影子拉得很长。琴弦在指尖下震动，那声音又清又亮，像把什么断了的东西重新接上了。"
  ]
 },
 {
  "id": "o5",
  "title": "素世观察日记·第101条",
  "tags": [
   "甜饼",
   "日记",
   "反差"
  ],
  "mins": 3,
  "chars": 780,
  "summary": "爱音的手机备忘录里藏着一本《素世观察日记》。第101条写到一半，被本人当场抓包。",
  "quote": "因为素世太好了，不记下来会忘记的。",
  "paras": [
   "爱音的手机里有一个备忘录，名字很不起眼：《今天也是努力的素世观察日记》。翻到最下面，正好写到第 100 条。",
   "“第 100 条：素世今天也说了‘我没事’。但是她说这句话的时候，捏着手机壳的边角。其实她每次口是心非都会这样。”",
   "练习间隙，爱音坐在角落里写得起劲，完全没注意到素世已经站到了身后。“爱音酱，你在写什么？” “哇啊！没、没什么！”",
   "手机在两个人之间差点飞出去。素世接住，垂下眼，屏幕上那行字清清楚楚：“第101条：素世今天喝了我买的奶茶，虽然嘴上说太甜，但是喝完了。开心。”",
   "练习室安静了三秒。素世把手机递回去，脸上看不出什么表情：“删掉。” “不要！”爱音把手机抱在胸前，“这是我的宝物！”",
   "“哪里算宝物了。” “因为素世太好了，不记下来会忘记的。”爱音理直气壮，“而且你看，第98条是你帮我留了最后一个饭团，第99条是你说我写的歌词很好。全都记得清清楚楚！”",
   "素世叹了口气，伸手点了点她的额头：“写这种东西，不如多练会儿吉他。” “那素世下次做了让我开心的事，我还要记哦。” “随便你。”",
   "她转身走了两步，又停下，声音小得几乎听不见：“写的时候……别加那么多奇怪的形容词。” 爱音低头在新的一行敲下：“第102条：素世今天也没让我删掉。她只是不好意思。♡”",
   "练习开始，素世低头调着贝斯弦，嘴角却有一点没藏好的弧度。爱音把手机收进口袋，觉得今天的第 101 条，可以改成——“素世今天很开心。”"
  ]
 }
];
const ANSY_WORKS = [
 {
  "id": "w1",
  "plat": "jjwxc",
  "platName": "晋江文学城",
  "title": "【mygo!!!!!】【爱素】情愫",
  "author": "錵生",
  "date": "",
  "status": "连载",
  "url": "https://www.jjwxc.net/onebook.php?novelid=9133376",
  "tags": [
   "甜文",
   "日常",
   "救赎",
   "OOC预警"
  ],
  "desc": "在 RING 的 livehouse 门口，千早爱音和长崎素世相遇了。如果素世和爱音真的碰撞出爱情火花会怎样？作者自标 OOC 预警，走甜文、日常与救赎路线。"
 },
 {
  "id": "w2",
  "plat": "nga",
  "platName": "NGA",
  "title": "[爱素]长崎大小姐想让我告白",
  "author": "NGA 玩家社区",
  "date": "2024-03-14",
  "status": "短篇",
  "url": "https://nga.178.com/read.php?tid=39314314",
  "tags": [
   "恋爱喜剧",
   "吃醋",
   "告白"
  ],
  "desc": "素世为了让爱音吃醋，轻描淡写地说自己周末要去相亲，结果玩脱了；迟钝的爱音一路追上去，把藏在心里的话全都喊了出来。"
 },
 {
  "id": "w3",
  "plat": "nga",
  "platName": "NGA",
  "title": "[同人][MyGO][爱素]之后的两人",
  "author": "NGA 玩家社区",
  "date": "2023-10-06",
  "status": "短篇",
  "url": "https://bbs.nga.cn/read.php?tid=37651959",
  "tags": [
   "探病",
   "细腻",
   "温柔"
  ],
  "desc": "素世生病后，爱音带着探病的东西去她家。安静的房间里，两个人把平时说不出口的温柔一点点说开，也终于正面回应了彼此的心意。"
 },
 {
  "id": "w4",
  "plat": "nga",
  "platName": "NGA",
  "title": "[同人][MyGO!!!!!][爱素]银叶与春之歌",
  "author": "NGA 玩家社区",
  "date": "2023-10-16",
  "status": "长文",
  "url": "https://bbs.nga.cn/read.php?tid=38026325",
  "tags": [
   "治愈",
   "陪伴",
   "情感"
  ],
  "desc": "关于“迷失”与陪伴的故事：素世握住爱音的手，说这只手不会松开——我能够一直陪在你的身边，也愿意与你一起承担苦痛与悲伤。"
 },
 {
  "id": "w5",
  "plat": "nga",
  "platName": "NGA",
  "title": "[MyGO][爱素文][完结]爱音只是在帮soyorin忘记一切",
  "author": "NGA 玩家社区",
  "date": "2023-09-11",
  "status": "已完结",
  "url": "https://ngabbs.com/read.php?tid=37675120",
  "tags": [
   "完结",
   "情感",
   "虐甜"
  ],
  "desc": "从素世逃避的那条新闻开始，爱音用自己的方式陪她面对无法忘记的过去。一篇已经完结的爱素情感向作品。"
 },
 {
  "id": "w6",
  "plat": "nga",
  "platName": "NGA",
  "title": "[同人][Mygo][爱素无差]一念之差",
  "author": "NGA 玩家社区",
  "date": "2024-05-15",
  "status": "AU",
  "url": "https://ngabbs.com/read.php?forder_by=postdatedesc&page=e&tid=40175728",
  "tags": [
   "AU",
   "初中同校",
   "爱素无差",
   "理性爱音"
  ],
  "desc": "假如素世和爱音读同一所初中会怎么样？换一个时间相遇：理性到近乎冷酷的爱音，遇上渴望被爱的素世，一切会不会不一样？"
 },
 {
  "id": "w7",
  "plat": "nga",
  "platName": "NGA",
  "title": "[同人][爱素][MyGO x 博德之门3]砂星舟·浮生梦",
  "author": "NGA 玩家社区",
  "date": "2024-09-02",
  "status": "已完结",
  "url": "https://nga.178.com/read.php?page=e&rand=582&tid=40764701",
  "tags": [
   "博德之门3",
   "奇幻",
   "跨世界观",
   "完结"
  ],
  "desc": "MyGO × 博德之门3 的跨世界观长篇：星云之下，素世小心地为爱音戴上戒指，把练习过几十次的誓词一字一句念给她听。"
 },
 {
  "id": "w8",
  "plat": "jjwxc",
  "platName": "晋江文学城",
  "title": "《爱素合集》沿途的风（HP AU）",
  "author": "沿途的风",
  "date": "",
  "status": "连载",
  "url": "https://wap.jjwxc.net/book2/9523387/2",
  "tags": [
   "HP AU",
   "魔法",
   "校园",
   "合集"
  ],
  "desc": "霍格沃茨设定：斯莱特林级长爱音在走廊撞上素世，洒落的纸张像蝴蝶一样飞回手里，魔法与小心思一起飞了起来。"
 },
 {
  "id": "w9",
  "plat": "lofter",
  "platName": "LOFTER",
  "title": "【2026爱素左右固定情人节接力】请为我落泪",
  "author": "寒凌",
  "date": "",
  "status": "1.5万字",
  "url": "https://www.lofter.com/app/hanling0111",
  "tags": [
   "幽灵设",
   "冬日",
   "情人节接力",
   "长文"
  ],
  "desc": "东京的雪夜，素世隔着印着圣诞花纹的玻璃看爱音手舞足蹈，推门时风铃晃荡作响。soyo 幽灵设，全文约 1.5 万字。"
 },
 {
  "id": "w10",
  "plat": "lofter",
  "platName": "LOFTER",
  "title": "【ansy】醉酒化妆挑战？！",
  "author": "寒凌",
  "date": "",
  "status": "已交往",
  "url": "https://www.lofter.com/app/hanling0111",
  "tags": [
   "已交往",
   "日常",
   "小甜饼"
  ],
  "desc": "已交往前提：素世回家，沙发上的粉色后脑勺摇摇晃晃，一场醉酒化妆挑战就此开始。轻松黏糊的日常小甜饼。"
 },
 {
  "id": "w11",
  "plat": "lofter",
  "platName": "LOFTER",
  "title": "【爱吃疯狂星期素】一觉起来变成猫猫了？！",
  "author": "寒凌",
  "date": "",
  "status": "短篇",
  "url": "https://www.lofter.com/app/hanling0111",
  "tags": [
   "猫化",
   "短篇",
   "甜饼"
  ],
  "desc": "女朋友一觉醒来长出猫耳猫尾——爱音的“求摸摸”作战能否大成功？篇幅很短的小甜饼，适合睡前吃糖。"
 },
 {
  "id": "w12",
  "plat": "lofter",
  "platName": "LOFTER",
  "title": "【爱素/ansy】未接来电",
  "author": "Perfect Blue",
  "date": "2025-03-01",
  "status": "现代情感",
  "url": "https://www.lofter.com/app/perfectblue452",
  "tags": [
   "大学",
   "分手",
   "雨夜",
   "破镜重圆向"
  ],
  "desc": "大学时在一起的两个人，纪念日的一通未接来电，一句隔着屏幕发出的“素世，我们分手吧”。雨夜里，谁都没有真正放下。"
 },
 {
  "id": "w13",
  "plat": "fanqie",
  "platName": "番茄小说",
  "title": "AnSy：凋零往事",
  "author": "独一无二的香酥鸭",
  "date": "2025-06-17",
  "status": "连载 · 19.6万字",
  "url": "https://fanqienovel.com/t/6VLPPJ1PG8k/",
  "tags": [
   "科幻",
   "悬疑",
   "救赎",
   "长篇原创设定"
  ],
  "desc": "以第三人称“我”的视角听来的“凋零”故事：梦境、轮回与救赎交织，爱素仍是中心视角；含大量原创设定，适合想啃长篇的读者。"
 },
 {
  "id": "w14",
  "plat": "site",
  "platName": "爱素资料站",
  "title": "素年锦音 · 非官方爱素同人爱好者网站",
  "author": "anon-soyo.love",
  "date": "",
  "status": "考据 / 资料",
  "url": "https://anon-soyo.love/",
  "tags": [
   "CP考据",
   "关系线",
   "糖点"
  ],
  "desc": "专注爱素关系线的民间考据站：从“爱素追逐战”到第十集《诗超绊》的坦诚相见，拆解两个人为什么能看透彼此的脆弱并选择接纳。"
 },
 {
  "id": "w15",
  "plat": "site",
  "platName": "AO3",
  "title": "AO3 · Chihaya Anon/Nagasaki Soyo 作品库",
  "author": "Archive of Our Own",
  "date": "",
  "status": "作品库",
  "url": "https://archiveofourown.org/tags/Chihaya%20Anon%2FNagasaki%20Soyo/works",
  "tags": [
   "英文/中文",
   "作品合集",
   "需代理"
  ],
  "desc": "AO3 上爱素 tag 的作品合集，包含中英文创作；国内网络可能需要代理才能打开，适合想继续淘文的读者。"
 }
];
const ANSY_VIDEOS = [
 {
  "id": "v1",
  "title": "【爱素/ansy】长崎素世数不过来了 #1",
  "date": "2025-08-14",
  "url": "https://www.bilibili.com/video/BV19DbrzhEJH/",
  "tags": [
   "原作改编",
   "系列视频"
  ],
  "desc": "改编自 LOFTER 颂歌原作《长崎素世数不过来了》：六个超喜欢 Soyorin 的千早爱音，会发生什么新故事？"
 },
 {
  "id": "v2",
  "title": "【mygo/爱素/小甜饼】恋爱加急",
  "date": "2025-06-26",
  "url": "https://www.bilibili.com/video/BV1oKKdz7EGu/",
  "tags": [
   "小甜饼",
   "原作改编"
  ],
  "desc": "原作：屋脊大师《恋爱加急》。小两口互相试探、拉拉扯扯的恋爱加急小甜饼。"
 },
 {
  "id": "v3",
  "title": "【mygo/爱素】只是前任",
  "date": "2025-03-09",
  "url": "https://www.bilibili.com/video/BV1ZCR8Y4ELw/",
  "tags": [
   "WebGAL",
   "轻剧情"
  ],
  "desc": "“她们，注定是做不了前任的哦。”使用 WebGAL 制作的 MyGO 爱素剧情二创。"
 },
 {
  "id": "v4",
  "title": "『爱素』愚人节小故事一篇",
  "date": "2025-04-02",
  "url": "https://www.bilibili.com/video/BV124fFYhE3u/",
  "tags": [
   "愚人节",
   "短篇"
  ],
  "desc": "改编自 LOFTER E·M·T 老师的愚人节情侣小故事，新人 UP 的二创视频化。"
 },
 {
  "id": "v5",
  "title": "【爱素】在soyo家中长期素食的anon酱【AI 配音】",
  "date": "2024-09-14",
  "url": "https://www.bilibili.com/video/BV1oCtPeTEC9/",
  "tags": [
   "AI配音",
   "玩梗"
  ],
  "desc": "AI 配音二创，标题玩“长期素食 / soyo”的谐音梗，适合下饭。"
 },
 {
  "id": "v6",
  "title": "【爱素TV】soyo爱堕了",
  "date": "2024-11-24",
  "url": "https://www.bilibili.com/video/BV1AMB2YBEzY/",
  "tags": [
   "MMD",
   "二创"
  ],
  "desc": "B站爱素标签下的 MMD 向二创，配曲《What Makes You Beautiful》，甜度超标。"
 }
];
const ANSY_LINES = [
 "Soyorin～今天也一起回家吧。",
 "“顺路”的话，其实可以每天都顺路。",
 "红茶要加糖，吉他断了要换弦，素世不开心的时候，要有人留下。",
 "我们都在迷路，但至少可以并排走。",
 "爱音是嘴上说“交给我”其实比谁都紧张的人；素世是唯一会替她收好拨片的人。",
 "你负责把心事藏好，我负责找到它。",
 "不是每一场雨都要一起淋，但一把透明伞里可以挤下两个人。",
 "“我不是什么都知道，但我知道，素世笑起来的时候，眼睛会稍微弯一点。”"
];

/* ===== 爱素 CP 文区（千早爱音 × 长崎素世） ===== */
let ansySub = "orig", ansyReadId = null, ansyFavOnly = false, ansySearch = "", ansyPlat = "all", ansyReadSize = 1;
try{ const _asf = localStorage.getItem("xzAnsyFont"); if (_asf !== null){ const _n = +_asf; if (_n === 0 || _n === 1 || _n === 2) ansyReadSize = _n; } }catch(e){}
let ANSY_FAV = new Set();
try{ const _af = JSON.parse(localStorage.getItem("xzAnsyFav") || "[]"); if (Array.isArray(_af)) ANSY_FAV = new Set(_af.filter(x => typeof x === "string")); }catch(e){}
let ANSY_READ = new Set();
try{ const _ar = JSON.parse(localStorage.getItem("xzAnsyRead") || "[]"); if (Array.isArray(_ar)) ANSY_READ = new Set(_ar.filter(x => typeof x === "string")); }catch(e){}
function ansySaveSet(key, set){ try{ localStorage.setItem(key, JSON.stringify([...set])); }catch(e){} }
/* ===== 爱素漫画 · 数据（外部同人漫画仅作公开来源索引） ===== */
const ANSY_COMICS = [
 {
  "id": "c1",
  "plat": "nga",
  "platName": "NGA",
  "kind": "8页短漫 · 个人汉化",
  "title": "[个人汉化] ちょくじょう老师小漫画：队内负责方向",
  "author": "作者 ちょくじょう / NGA 个人汉化",
  "date": "2025-07-05",
  "url": "https://nga.178.com/read.php?page=e&tid=44532331",
  "cover": "https://aka.doubaocdn.com/l/HaYchTBbP1",
  "tags": [
   "爱素",
   "日常",
   "搞笑",
   "汉化"
  ],
  "desc": "「队内负责方向」小故事：爱音追问素世在队里到底负责什么，被素世一句话噎了回去；爱希也在旁边凑热闹。共 8 页个人汉化，原作者赞在文末。"
 },
 {
  "id": "c2",
  "plat": "nga",
  "platName": "NGA",
  "kind": "10页短漫 · 个人汉化",
  "title": "[个人汉化] ちょくじょう老师：今日爱素大学习！",
  "author": "作者 ちょくじょう / NGA 个人汉化",
  "date": "2025-04-29",
  "url": "https://nga.178.com/read.php?tid=43956278",
  "cover": "https://aka.doubaocdn.com/l/sXYMRWZDKN",
  "tags": [
   "日常",
   "雨天",
   "汉化"
  ],
  "desc": "雨天打乱了原本的约定，素世与爱音临时改成室内‘大学习’？ちょくじょう老师的爱素短漫个人汉化，看素世如何用她的方式接住爱音的小情绪。"
 },
 {
  "id": "c3",
  "plat": "nga",
  "platName": "NGA",
  "kind": "8页短篇 · 汉化",
  "title": "[mygo同人漫画][爱素糖] 最好的礼物",
  "author": "NGA 搬运 · 汉化同人",
  "date": "2023-11-02",
  "url": "https://nga.178.com/read.php?tid=38237578",
  "cover": "https://aka.doubaocdn.com/l/P1q4vV6Frj",
  "tags": [
   "交往",
   "礼物",
   "糖分超标",
   "汉化"
  ],
  "desc": "爱音纠结‘交往第一步该送什么礼物’，素世嘴上嫌弃，转头却把一个包装好的盒子塞到她手里——‘只是顺便，不喜欢就还我。’阅读顺序：从右到左、从上到下。"
 },
 {
  "id": "c4",
  "plat": "bili",
  "platName": "B站",
  "kind": "短漫 · 个人翻译",
  "title": "【MyGO!!!!!】[爱素] 学习会（ちょくじょう）",
  "author": "作者 ちょくじょう / 翻译嵌字 Sinogi",
  "date": "2023-10",
  "url": "https://www.bilibili.com/opus/854612927570771976",
  "cover": "https://aka.doubaocdn.com/l/dwksG1VhVg",
  "tags": [
   "学习会",
   "甜向",
   "汉化"
  ],
  "desc": "爱音和素世凑在一起开学习会，结果某人根本静不下心来……ちょくじょう老师的短漫个人翻译嵌字版，可在 B 站专栏直接翻图阅读。"
 },
 {
  "id": "c5",
  "plat": "nga",
  "platName": "NGA",
  "kind": "全彩短漫",
  "title": "[MyGO][lyy] anon大抵也得了看见soyo的脸就想笑的病吧？",
  "author": "作者 Lyy / NGA 搬运",
  "date": "2024",
  "url": "https://bbs.nga.cn/read.php?tid=40329360",
  "cover": "https://aka.doubaocdn.com/l/6EzSgT5xjU",
  "tags": [
   "Lyy",
   "全彩",
   "Q版",
   "喜剧"
  ],
  "desc": "Lyy 老师的全彩 Q 版短漫：爱音一看到素世的脸就忍不住笑出声，素世一脸无语——甜度和笑点都很密，还有 Lyy 标志性的软萌画风。"
 },
 {
  "id": "c6",
  "plat": "nga",
  "platName": "NGA",
  "kind": "图楼 · 多作者合集",
  "title": "[mygo氵] 屯了好久的爱素",
  "author": "NGA 玩家社区图楼",
  "date": "2023-12-24",
  "url": "https://bbs.nga.cn/read.php?tid=38786266",
  "cover": "https://aka.doubaocdn.com/l/rTO9NcVD86",
  "tags": [
   "图楼",
   "插画",
   "短漫",
   "合集"
  ],
  "desc": "楼主把攒了很久的爱素插画与短漫一次性放出来，一张接一张的双人糖图，适合存下来当壁纸；图楼形式，持续翻页慢慢磕。"
 },
 {
  "id": "c7",
  "plat": "weibo",
  "platName": "微博",
  "kind": "全彩短漫 · WEB再录",
  "title": "【WEB再录/ansy】记仇狐狸心机狗",
  "author": "周大帕里",
  "date": "2026-08-19",
  "url": "https://www.sina.cn/news/detail/5333739360227106.html",
  "cover": "https://aka.doubaocdn.com/l/YGtVO0vnpv",
  "tags": [
   "全彩",
   "狐狸与狗",
   "七夕再录",
   "喜剧"
  ],
  "desc": "周大帕里老师七夕解禁的 WEB 再录：记仇的狐狸素世与心机的小狗爱音，一场关于‘MyGO!!!!! 203X’的可爱拉扯。"
 },
 {
  "id": "c8",
  "plat": "weibo",
  "platName": "微博",
  "kind": "授权汉化 · 短篇",
  "title": "（授权汉化）爱素小短篇",
  "author": "原作者 YUU（X@YRK_ev）",
  "date": "2025-06-15",
  "url": "https://sina.cn/news/detail/5177856679478540.html",
  "cover": "https://aka.doubaocdn.com/l/rUEtRSqGxt",
  "tags": [
   "授权汉化",
   "直球",
   "小甜饼"
  ],
  "desc": "原作者 YUU 的授权汉化短篇：素世不小心看到爱音手机里的秘密，被一句直球‘最喜欢你’击中，整篇甜度超标。"
 },
 {
  "id": "c9",
  "plat": "bili",
  "platName": "B站",
  "kind": "原创小漫画 · 47秒",
  "title": "[Mygo／爱素同人小漫画] 愚人节的告白也算数？",
  "author": "UP主 半杯水158",
  "date": "2025-04-01",
  "url": "https://www.bilibili.com/video/BV16qZxYdEaz/",
  "cover": "https://aka.doubaocdn.com/s/GCMlJiMECf",
  "tags": [
   "愚人节",
   "告白",
   "自制手绘"
  ],
  "desc": "4 月 1 日的告白到底算不算数？UP 主从晚上 7 点画到凌晨 4 点的自制爱素同人小漫画，幼幼画风但意外很甜。"
 },
 {
  "id": "c10",
  "plat": "bili",
  "platName": "B站",
  "kind": "全彩小甜漫 · 26秒",
  "title": "画了爱素的小甜漫…——是你擅自变成太阳照亮我的全世界",
  "author": "UP主 预兆zzz",
  "date": "2026-01-14",
  "url": "https://www.bilibili.com/video/BV1K8rWBLEHF/",
  "cover": "https://aka.doubaocdn.com/s/S370K3esgW",
  "tags": [
   "全彩",
   "小甜漫",
   "治愈"
  ],
  "desc": "「是你擅自变成太阳，照亮我的全世界。」UP 预兆zzz 画的全彩爱素小甜漫，画风温柔，半分钟就能被暖到。"
 },
 {
  "id": "c11",
  "plat": "bili",
  "platName": "B站",
  "kind": "短漫汉化 · ちょくじょう",
  "title": "[mygo短漫汉化] 空闲时间",
  "author": "作者 ちょくじょう / UP主 猫猫糕汉化",
  "date": "2026-02-07",
  "url": "https://www.bilibili.com/video/BV1rbFWzDEoa/",
  "cover": "https://aka.doubaocdn.com/s/tpB4YSFLQ2",
  "tags": [
   "汉化",
   "日常",
   "短漫"
  ],
  "desc": "ちょくじょう老师短漫汉化：练习室里难得的空闲时间，爱音和素世凑在一起消磨时光的小日常。"
 },
 {
  "id": "c12",
  "plat": "bili",
  "platName": "B站",
  "kind": "短漫汉化 · ちょくじょう",
  "title": "[mygo短漫汉化] 看流星",
  "author": "作者 ちょくじょう / UP主 猫猫糕汉化",
  "date": "2026-02-07",
  "url": "https://www.bilibili.com/video/BV18GFWzaEnw/",
  "cover": "https://aka.doubaocdn.com/s/b1LrIDBisg",
  "tags": [
   "汉化",
   "星夜",
   "短漫"
  ],
  "desc": "ちょくじょう老师短漫汉化：一起看流星的夜晚，爱音和素世之间安安静静的小片段，许下的愿望里一定有对方。"
 },
 {
  "id": "c13",
  "plat": "bili",
  "platName": "B站",
  "kind": "短漫汉化 · ちょくじょう",
  "title": "[mygo短漫汉化] 早饭",
  "author": "作者 ちょくじょう / UP主 猫猫糕汉化",
  "date": "2026-02-07",
  "url": "https://www.bilibili.com/video/BV1h3FWzAE31/",
  "cover": "https://aka.doubaocdn.com/s/TnHif8uqVM",
  "tags": [
   "汉化",
   "早饭",
   "日常"
  ],
  "desc": "ちょくじょう老师短漫汉化：从一顿早饭开始的爱素日常，平平淡淡的小甜饼，适合早上配早餐看。"
 },
 {
  "id": "c14",
  "plat": "bili",
  "platName": "B站",
  "kind": "改编短漫 · 25秒",
  "title": "【爱素/短漫】小拖油瓶（依据倒带老师的文改编）",
  "author": "UP主 一颗西蓝花dish",
  "date": "2025-09-24",
  "url": "https://www.bilibili.com/video/BV1zZnpzeEpd/",
  "cover": "https://aka.doubaocdn.com/s/uUqJmxbNS9",
  "tags": [
   "改编",
   "催泪",
   "短漫"
  ],
  "desc": "改编自倒带老师《去世三年的妻子给我留下了小拖油瓶！？》的爱素短漫：带一点催泪的‘假如’故事，眼泪警告。"
 },
 {
  "id": "c15",
  "plat": "bili",
  "platName": "B站",
  "kind": "个人汉化 · 交谊舞",
  "title": "【yuri/短篇】敬，爱素",
  "author": "作者 tyokujou / UP主 鹫见若叶",
  "date": "2026-10-19",
  "url": "https://www.bilibili.com/video/BV17Hnn63Eur/",
  "cover": "https://aka.doubaocdn.com/s/G7b4vFG0Gi",
  "tags": [
   "交谊舞",
   "个人汉化",
   "短篇"
  ],
  "desc": "ちょくじょう老师《MyGO 漫画 交谊舞》个人汉化：一支交谊舞，让两个人的距离近得能听见彼此的心跳。"
 },
 {
  "id": "c16",
  "plat": "bili",
  "platName": "B站",
  "kind": "汉化 · 电影梗",
  "title": "漫画分享：shika_CkA（Cヵ）爱素漫画汉化版",
  "author": "作者 shika_CkA / UP主 三角初华爱玩嘎拉game",
  "date": "2026-11-05",
  "url": "https://www.bilibili.com/video/BV1Dn4h6VEdx/",
  "cover": "https://aka.doubaocdn.com/s/vvU2IHvRRc",
  "tags": [
   "汉化",
   "电影梗",
   "情感"
  ],
  "desc": "shika_CkA（Cヵ）老师的爱素漫画汉化：用电影台词串联起素世与爱音的故事——‘珍惜现在的 soyo 和爱着她的 anon’。"
 },
 {
  "id": "c17",
  "plat": "dynasty",
  "platName": "Dynasty",
  "kind": "作品索引 · 英文站",
  "title": "Anon x Soyo 标签页 · Anon Soyo 同人作品库",
  "author": "Dynasty Scans",
  "date": "持续更新",
  "url": "https://dynasty-scans.com/pairings/anon_x_soyo",
  "cover": "",
  "tags": [
   "英文站",
   "持续更新",
   "需代理"
  ],
  "desc": "Dynasty Scans 的 Anon x Soyo 标签页，持续收录英文同人漫画与全彩短漫；部分作品带 NSFW 标记，请自行留意标签。国内访问可能需要代理。"
 },
 {
  "id": "c18",
  "plat": "dynasty",
  "platName": "Dynasty",
  "kind": "全彩无字 · 合集",
  "title": "AveMYGO Comics Compilation（by Lyy）",
  "author": "Lyy",
  "date": "持续更新",
  "url": "https://dynasty-scans.com/series/avemygo_comics_compilation",
  "cover": "https://aka.doubaocdn.com/l/IGMJTFaMUJ",
  "tags": [
   "全彩",
   "无字",
   "Lyy",
   "需代理"
  ],
  "desc": "Lyy 老师的爱素全彩无字短漫合集：Dreaming、Date、Phone Wallpaper、Rabbit Costume、Anon Birthday 2025 等篇，不靠文字也能看懂糖点。国内可能需要代理。"
 },
 {
  "id": "c19",
  "plat": "dynasty",
  "platName": "Dynasty",
  "kind": "系列喜剧 · 多章",
  "title": "Maigo Days（by Drasdr7513）",
  "author": "Drasdr7513",
  "date": "连载中",
  "url": "https://dynasty-scans.com/series/maigo_days",
  "cover": "",
  "tags": [
   "喜剧",
   "假戏真做",
   "英文站",
   "需代理"
  ],
  "desc": "Drasdr7513 的迷子日常喜剧：从‘Couple?’开始，爱音与素世在一连串误会里假戏真做；系列含其他 CP 章节，部分章节带 NSFW 标签，请按标签挑选。"
 },
 {
  "id": "c20",
  "plat": "dynasty",
  "platName": "Dynasty",
  "kind": "全彩无字 · 生日篇",
  "title": "Anon Birthday 2025（by Lyy）",
  "author": "Lyy",
  "date": "2026-09-08",
  "url": "https://dynasty-scans.com/chapters/anon_birthday_2025",
  "cover": "https://aka.doubaocdn.com/l/WQqr3JfFVh",
  "tags": [
   "全彩",
   "无字",
   "生日",
   "需代理"
  ],
  "desc": "Lyy 老师的全彩无字生日短漫：爱音生日这天，素世准备了蛋糕，结果出了点小意外……全篇没有台词，甜度却快溢出屏幕。"
 }
];
/* ===== 爱素漫画 · v19 画风精选追加（龙龙 / 伯爵茶与方糖 / 喜雨） ===== */
ANSY_COMICS.push(
 {id:"c21", plat:"bili", platName:"B站", kind:"1日女友 · 解说版", title:"《1日女友》第 1 话 · 素世软糯、爱音硬来？！", author:"原作 Drasdr龍龍 · 解说 某二两", date:"2025-07-24", url:"https://www.bilibili.com/video/BV1iX8KzKEPD/", cover:"https://aka.doubaocdn.com/s/MIyNeN8C4G", tags:["Drasdr龍龍","1日女友","解说版"], desc:"龙龙老师（Drasdr龍龍）的《1日女友》第 1 话：长崎素世软糯、千早爱音硬来？！二两逐格解说，约 16 分钟，黑白漫画画工极细，神态和分镜都很有电影感。", art:true},
 {id:"c22", plat:"bili", platName:"B站", kind:"短篇神作 · 解说版", title:"《MyGO短篇神作！爱音帅到飞起！素世后悔傲娇！》", author:"原作 Drasdr龍龍 · 解说 某二两", date:"2026-11-18", url:"https://www.bilibili.com/video/BV18vs16VERB/", cover:"https://aka.doubaocdn.com/s/2UC3x6Fyab", tags:["Drasdr龍龍","短篇","解说版"], desc:"眼镜与侧马尾的细致黑白线稿、强烈的眼神特写、带点占有欲的素世内心独白——龙龙老师神画风的代表作，正片为二两解说版，短小但后劲十足。", art:true},
 {id:"c23", plat:"bili", platName:"B站", kind:"爱素同居 · 解说版", title:"《MyGO短篇神作！爱素开启同居？！》", author:"原作 Drasdr龍龍 · 解说 某二两", date:"2026-12-09", url:"https://www.bilibili.com/video/BV1phCazWEXB/", cover:"https://aka.doubaocdn.com/s/mxxMeuVSgm", tags:["Drasdr龍龍","同居","解说版"], desc:"龙龙老师的爱素短篇：如果爱音和素世开启同居生活……依然是精致黑白漫，糖里带点日常烟火气，二两解说版约 4 分半。", art:true},
 {id:"c24", plat:"nga", platName:"NGA", kind:"93页长篇 · 二创", title:"《龙龙老师的 93 页 MyGO 二创》讨论帖", author:"Drasdr龍龍 · NGA 粉丝整理", date:"2024-12-19", url:"https://bbs.nga.cn/read.php?tid=42786725", cover:"https://aka.doubaocdn.com/l/sknT5Sg92I", tags:["Drasdr龍龍","长篇","剧情"], desc:"被 NGA 坛友称作「顶级」的龙龙老师 93 页 MyGO 二创，讨论帖里有开篇预览与读者长评：人物不 OOC，结尾祥子破防更是神来之笔。想追完整篇可去龙龙老师 B 站主页。", art:true},
 {id:"c25", plat:"nga", platName:"NGA", kind:"情侣问答 · 短漫", title:"《爱素情侣问答也太香了》短漫", author:"Drasdr龍龍 · NGA 转载", date:"2025-03-24", url:"https://bbs.nga.cn/read.php?tid=43623242&to=1", cover:"", tags:["Drasdr龍龍","情侣问答","搞笑"], desc:"龙龙老师的爱素情侣问答：立希被迫吃狗粮、全程嘴角压不住；原帖是多页短漫，含成人向玩笑，请按自己接受度点开。", art:true},
 {id:"c26", plat:"nga", platName:"NGA", kind:"25话系列 · 第1话", title:"《伯爵茶与方糖》1/25 · 第一话「桂花」", author:"wtnk（伯爵茶与方糖）· NGA 搬运", date:"2025-03-23", url:"https://bbs.nga.cn/read.php?tid=43613566", cover:"https://aka.doubaocdn.com/l/oftgeU14xw", tags:["wtnk","伯爵茶与方糖","系列","全年龄"], desc:"wtnk 老师 25 话爱素长系列的第一话：从高中暧昧期一路画到成年同居，第 1 话《桂花》里爱音循着桂花香凑近素世，画风干净、对白灵动，被 NGA 坛友称为爱素同人本小漫画的代表。", art:true},
 {id:"c27", plat:"bili", platName:"B站", kind:"夏日祭典 · 全彩", title:"《爱素夏日祭典漫画》", author:"原作 wtnk（伯爵茶与方糖）· 转载 战天暴龙酱", date:"2025-04-05", url:"https://www.bilibili.com/video/BV1YpRoYdE5Z/", cover:"https://aka.doubaocdn.com/s/qdXFUOlaKO", tags:["wtnk","伯爵茶与方糖","夏日祭","全彩"], desc:"wtnk 老师（伯爵茶与方糖）的爱素夏日祭典：浴衣、烟花与并肩的背影，76 秒翻阅整篇，夏祭氛围拉满。", art:true},
 {id:"c28", plat:"weibo", platName:"微博", kind:"同人志公开 · 全彩", title:"《喜雨》", author:"雨点王中王", date:"2025-12-21", url:"https://www.sina.cn/news/detail/5246317861277540.html", cover:"https://aka.doubaocdn.com/l/FpIaKR0Jwp", tags:["雨点王中王","全彩","同人志","水彩"], desc:"雨点王中王老师公开的同人志《喜雨》：用细腻温柔的水彩笔触揣摩素世的内心，以及爱素与 MyGO 更进一步的关系；封面是花束与透明伞下的两人，非常治愈。", art:true},
 {id:"c29", plat:"bili", platName:"B站", kind:"原创手绘 · 30秒", title:"《爱素小漫画》", author:"熬夜画画的夜猫子", date:"2025-09-07", url:"https://www.bilibili.com/video/BV1jNYVzAEZN/", cover:"https://aka.doubaocdn.com/s/ngXQBU461s", tags:["原创手绘","小甜饼"], desc:"UP 熬夜画画的夜猫子自绘的爱素小漫画，30 秒的短小甜饼，手绘线条干净可爱，适合随手刷一部回血。", art:false},
 {id:"c30", plat:"bili", platName:"B站", kind:"画师主页", title:"Drasdr龍龍 老师的 B 站主页", author:"Drasdr龍龍（X @Drasdr7513）", date:"持续更新", url:"https://space.bilibili.com/382699791", cover:"", tags:["画师","持续更新","Drasdr龍龍"], desc:"龙龙老师（X @Drasdr7513）的 B 站主页：爱素同人漫画、女仆祥子系列与绘画过程都在这里；喜欢他的画风可以点进去关注蹲新作。", art:false}
);
["c3","c5","c7","c8","c10","c19","c20"].forEach(id => { const c = ANSY_COMICS.filter(x => x.id === id)[0]; if (c) c.art = true; });
const ANSY_ART_PICKS = ["c22","c28","c21","c26","c3","c27","c23","c7"];

function ansyFavLabel(k){
  if (k.indexOf("orig:") === 0){ const o = ANSY_ORIGINALS.filter(x => "orig:" + x.id === k)[0]; return o ? o.title : k; }
  if (k.indexOf("work:") === 0){ const w = ANSY_WORKS.filter(x => "work:" + x.id === k)[0]; return w ? w.title : k; }
  if (k.indexOf("video:") === 0){ const v = ANSY_VIDEOS.filter(x => "video:" + x.id === k)[0]; return v ? v.title : k; }
  if (k.indexOf("comic:") === 0){ const c = ANSY_COMICS.filter(x => "comic:" + x.id === k)[0]; return c ? c.title : k; }
  return k;
}
function ansyFavToggle(k, ev){
  if (ev) ev.stopPropagation();
  const on = !ANSY_FAV.has(k);
  if (on) ANSY_FAV.add(k); else ANSY_FAV.delete(k);
  ansySaveSet("xzAnsyFav", ANSY_FAV);
  toast(on ? "已收藏「" + ansyFavLabel(k) + "」♡" : "已取消收藏");
  document.querySelectorAll("[data-ansyfav]").forEach(b => {
    if (b.dataset.ansyfav === k){ b.classList.toggle("on", on); b.textContent = on ? "♥ 已收藏" : "♡ 收藏"; }
  });
  const n = document.getElementById("ansyFavN"); if (n) n.textContent = ANSY_FAV.size;
  const n2 = document.getElementById("ansyWorkFavChip"); if (n2) n2.textContent = "♥ 收藏 " + ANSY_FAV.size;
  const n3 = document.getElementById("ansyComicFavChip"); if (n3) n3.textContent = "♥ 收藏 " + ANSY_FAV.size;
  if (ansyFavOnly && !on && !(ansySub === "orig" && ansyReadId)) drawAnsyBody();
}
function ansyBindFavs(root){
  if (!root) return;
  root.querySelectorAll("[data-ansyfav]").forEach(b => { b.onclick = ev => ansyFavToggle(b.dataset.ansyfav, ev); });
}
function ansyUpdateProg(){
  const bar = document.getElementById("ansyProg");
  if (!bar) return;
  const art = document.querySelector(".ansy-article");
  if (!art) return;
  const r = art.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const total = Math.max(1, r.height - vh * 0.45);
  let p = (vh * 0.62 - r.top) / total;
  p = Math.max(0, Math.min(1, p));
  bar.style.width = Math.round(p * 100) + "%";
}
if (typeof window !== "undefined" && !window.__ansyProgBound){
  window.__ansyProgBound = true;
  window.addEventListener("scroll", ansyUpdateProg, { passive: true, capture: true });
  window.addEventListener("resize", ansyUpdateProg);
}

let ansyComicPlat = "all", ansyComicQ = "";
function ansyComicCard(c){
  const k = "comic:" + c.id, on = ANSY_FAV.has(k);
  const ph = `<div class="ansy-comic-ph"><b>♡</b><span>${esc(c.title)}</span></div>`;
  return `<div class="ansy-comic">
    <a class="ansy-comic-cover" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(c.title)}">${ph}${c.cover ? `<img src="${esc(c.cover)}" width="98" height="132" alt="${esc(c.title)}" loading="lazy" onerror="this.style.display='none'">` : ""}</a>
    <div class="ansy-comic-main">
      <div class="ansy-badges"><span class="ansy-plat p-${esc(c.plat)}">${esc(c.platName)}</span>${c.art ? `<span class="ansy-tag art">🎨 画风精选</span>` : ""}${c.kind ? `<span class="ansy-tag gold">${esc(c.kind)}</span>` : ""}<button class="ansy-fav ${on ? "on" : ""}" data-ansyfav="${k}">${on ? "♥ 已收藏" : "♡ 收藏"}</button></div>
      <h3><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.title)}</a></h3>
      <div class="ansy-author">${esc(c.author)}${c.date ? " · " + esc(c.date) : ""}</div>
      <p class="ansy-sum">${esc(c.desc)}</p>
      <div class="ansy-comic-bot">${c.tags.slice(0, 4).map(t => `<span class="ansy-tag${/[A-Za-z]/.test(t) ? " blue" : ""}">${esc(t)}</span>`).join("")}<a class="ansy-go" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">去漫画页 →</a></div>
    </div>
  </div>`;
}
function ansyComicFiltered(){
  const q = ansyComicQ.trim().toLowerCase();
  return ANSY_COMICS.filter(c => (ansyComicPlat === "all" || (ansyComicPlat === "art" ? !!c.art : c.plat === ansyComicPlat)) && (!ansyFavOnly || ANSY_FAV.has("comic:" + c.id)) && (!q || [c.title, c.author, c.desc, c.kind || "", c.tags.join(" "), c.platName].join(" ").toLowerCase().indexOf(q) >= 0));
}
function drawAnsyComics(host){
  const plats = [["all", "全部平台"], ["art", "🎨 画风精选"]];
  ANSY_COMICS.forEach(c => { if (!plats.some(p => p[0] === c.plat)) plats.push([c.plat, c.platName]); });
  const picks = ANSY_ART_PICKS.map(id => ANSY_COMICS.filter(c => c.id === id)[0]).filter(Boolean);
  const artStrip = picks.length ? `<div class="ansy-art-sec"><div class="ansy-art-strip-hd"><b>🎨 画风精选</b><span>龙龙老师同款 · 精致黑白漫 / 全彩 · 左右滑动 →</span></div><div class="ansy-art-strip">${picks.map(c => `<a class="ansy-art-card" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${c.cover ? `<img src="${esc(c.cover)}" width="196" height="264" alt="${esc(c.title)}" loading="lazy" onerror="this.style.display='none'">` : `<span class="ansy-art-blank">♡</span>`}<div class="ansy-art-info"><span class="ansy-art-badge">${esc(c.kind || "画风精选")}</span><b>${esc(c.title)}</b><span class="ansy-art-author">${esc(c.author)}</span></div></a>`).join("")}</div></div>` : "";
  host.innerHTML = `
    ${artStrip}
    <div class="ansy-note">📖 爱素漫画 · 从 NGA、B站、微博和 Dynasty Scans 搜罗来的 ${ANSY_COMICS.length} 部公开同人漫画与短漫，点『去漫画页』直接跳原帖阅读。画风精选优先挑出龙龙（Drasdr龍龍）等精致黑白漫与全彩作品；版权归原作者与汉化者所有，soyorin只做导航索引，喜欢请去原帖点赞支持～</div>
    <div class="ansy-comic-tip"><b>💡 读漫提示</b><span>NGA 原帖若提示风控/验证，用浏览器打开或换网络即可；Dynasty / Pixiv 为海外站点，国内可能需要代理；标注「需代理」或「NSFW」的条目请按自己情况选择。</span></div>
    <div class="ansy-tools"><input class="ansy-search" id="ansyCQ" placeholder="搜标题 / 作者 / 标签，如：Lyy、汉化、全彩…" value="${esc(ansyComicQ)}"><button class="ansy-chip ${ansyFavOnly ? "on" : ""}" id="ansyComicFavChip">♥ 收藏 ${ANSY_FAV.size}</button></div>
    <div class="ansy-chips" id="ansyCPlats">${plats.map(([k, t]) => { const n = k === "all" ? ANSY_COMICS.length : k === "art" ? ANSY_COMICS.filter(c => c.art).length : ANSY_COMICS.filter(c => c.plat === k).length; return `<button class="ansy-chip ${ansyComicPlat === k ? "on" : ""}" data-ansycplat="${k}">${esc(t)} ${n}</button>`; }).join("")}</div>
    <div class="ansy-subhd"><b>爱素漫画图鉴</b><span id="ansyComicCount"></span><button class="ansy-random" id="ansyRandomComic">随机翻一部</button></div>
    <div id="ansyComicsList"></div>`;
  const inp = host.querySelector("#ansyCQ");
  inp.oninput = () => { ansyComicQ = inp.value; drawAnsyComicsList(); };
  host.querySelectorAll("[data-ansycplat]").forEach(b => b.onclick = () => { ansyComicPlat = b.dataset.ansycplat; drawAnsyComics(host); });
  const fc = host.querySelector("#ansyComicFavChip");
  if (fc) fc.onclick = () => { ansyFavOnly = !ansyFavOnly; drawAnsyComics(host); };
  const rb = host.querySelector("#ansyRandomComic");
  if (rb) rb.onclick = () => {
    const list = ansyComicFiltered();
    if (!list.length){ toast("当前筛选下没有漫画可翻～"); return; }
    const pick = list[Math.floor(Math.random() * list.length)];
    toast("🎲 随机翻开：「" + pick.title + "」");
    const a = document.createElement("a");
    a.href = pick.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    document.body.appendChild(a); a.click(); a.remove();
  };
  drawAnsyComicsList();
}
function drawAnsyComicsList(){
  const box = document.getElementById("ansyComicsList");
  if (!box) return;
  const list = ansyComicFiltered();
  const cnt = document.getElementById("ansyComicCount");
  if (cnt) cnt.textContent = `共 ${list.length} 部 · 已收藏 ${ANSY_FAV.size}`;
  box.innerHTML = list.length ? list.map(ansyComicCard).join("") : `<div class="ansy-empty">没有找到匹配的漫画～<br>换个关键词，或点「全部平台」看看。</div>`;
  ansyBindFavs(box);
}

function renderAnsy(){
  const host = document.getElementById("main");
  if (!host) return;
  host.innerHTML = `<div class="ansy-wrap">
    <div class="ansy-hero">
      <div class="ansy-hero-top"><span>ANON ♡ SOYO</span><span>FANFIC &amp; COMICS</span></div>
      <h2>爱音 <em>×</em> 素世 · CP 文区</h2>
      <p class="ansy-sub">千早爱音 × 长崎素世 · 粉毛小狗与温柔大小姐的同人自留地：站内原创短篇、全网精选漫画与文单、CP 档案与二创视频，都在这里。</p>
      <div class="ansy-hero-tags"><span>♡ Soyorin～</span><span>♡ 爱素 / AnSy</span><span>♡ 假笑与假面</span><span>♡ 迷路也要并排走</span></div>
      <div class="ansy-stats five">
        <div><b>${ANSY_ORIGINALS.length}</b><span>原创短篇</span></div>
        <div><b>${ANSY_COMICS.length}</b><span>爱素漫画</span></div>
        <div><b>${ANSY_WORKS.length}</b><span>精选文单</span></div>
        <div><b>${ANSY_VIDEOS.length}</b><span>二创视频</span></div>
        <div><b id="ansyFavN">${ANSY_FAV.size}</b><span>我的收藏</span></div>
      </div>
    </div>
    <div class="ansy-tabs">
      ${[["orig","原创短篇"],["comics","爱素漫画"],["works","精选文单"],["profile","CP 档案"],["videos","二创视频"]].map(([k,t]) => `<button class="ansy-tab ${ansySub === k ? "on" : ""}" data-ansy-sub="${k}">${t}</button>`).join("")}
    </div>
    <div id="ansyBody"></div>
  </div>`;
  host.querySelectorAll("[data-ansy-sub]").forEach(b => b.onclick = () => {
    ansySub = b.dataset.ansySub; ansyReadId = null; ansyFavOnly = false;
    host.querySelectorAll("[data-ansy-sub]").forEach(x => x.classList.toggle("on", x.dataset.ansySub === ansySub));
    drawAnsyBody();
    try{ window.scrollTo({ top: 0, behavior: "smooth" }); }catch(e){}
  });
  drawAnsyBody();
}
function drawAnsyBody(){
  const host = document.getElementById("ansyBody");
  if (!host) return;
  if (ansySub === "orig"){ if (ansyReadId) drawAnsyReader(host); else drawAnsyOrig(host); }
  else if (ansySub === "comics") drawAnsyComics(host);
  else if (ansySub === "works") drawAnsyWorks(host);
  else if (ansySub === "profile") drawAnsyProfile(host);
  else if (ansySub === "videos") drawAnsyVideos(host);
}
function ansyStoryCard(o){
  const k = "orig:" + o.id, on = ANSY_FAV.has(k), rd = ANSY_READ.has(o.id);
  return `<div class="ansy-story" data-ansy-open="${o.id}">
    <div class="ansy-badges"><span class="ansy-tag">站内原创</span>${o.tags.map(t => `<span class="ansy-tag blue">${esc(t)}</span>`).join("")}${rd ? `<span class="ansy-tag gold">✓ 已读</span>` : ""}<button class="ansy-fav ${on ? "on" : ""}" data-ansyfav="${k}">${on ? "♥ 已收藏" : "♡ 收藏"}</button></div>
    <h3>${esc(o.title)}</h3>
    <p class="ansy-sum">${esc(o.summary)}</p>
    <div class="ansy-meta"><span>${o.chars} 字 · 约 ${o.mins} 分钟</span><span class="go">开始阅读 →</span></div>
  </div>`;
}
function drawAnsyOrig(host){
  const list = ANSY_ORIGINALS.filter(o => !ansyFavOnly || ANSY_FAV.has("orig:" + o.id));
  const readN = ANSY_ORIGINALS.filter(o => ANSY_READ.has(o.id)).length;
  host.innerHTML = `
    <div class="ansy-note">站内原创 · soyorin 编辑部写给你的五篇爱素小短篇，点开就能读；全年龄甜饼，无虐心刀。收藏与已读记录保存在本机。</div>
    <div class="ansy-subhd"><b>站内原创短篇</b><span>${ANSY_ORIGINALS.length} 篇 · 已读 ${readN} 篇</span></div>
    <div class="ansy-chips"><button class="ansy-chip ${!ansyFavOnly ? "on" : ""}" data-origfav="all">全部 ${ANSY_ORIGINALS.length}</button><button class="ansy-chip ${ansyFavOnly ? "on" : ""}" data-origfav="fav">♥ 我的收藏</button></div>
    <div id="ansyOrigList">${list.length ? list.map(ansyStoryCard).join("") : `<div class="ansy-empty">还没有收藏原创短篇～<br>点开任意一篇，点右上角「♡ 收藏」就会出现在这里。</div>`}</div>`;
  host.querySelectorAll("[data-origfav]").forEach(b => b.onclick = () => { ansyFavOnly = b.dataset.origfav === "fav"; drawAnsyOrig(host); });
  ansyBindFavs(host);
  host.querySelectorAll("[data-ansy-open]").forEach(c => c.onclick = () => {
    ansyReadId = c.dataset.ansyOpen;
    drawAnsyReader(host);
    try{ window.scrollTo({ top: 0, behavior: "smooth" }); }catch(e){}
  });
}
function ansyApplySize(host){
  const art = host && host.querySelector(".ansy-article");
  if (!art) return;
  art.classList.remove("sz-0", "sz-1", "sz-2");
  art.classList.add("sz-" + ansyReadSize);
  const d = host.querySelector("#ansyFsD"), u = host.querySelector("#ansyFsU");
  if (d) d.disabled = ansyReadSize <= 0;
  if (u) u.disabled = ansyReadSize >= 2;
}
function drawAnsyReader(host){
  const o = ANSY_ORIGINALS.filter(x => x.id === ansyReadId)[0];
  if (!o){ ansyReadId = null; return drawAnsyOrig(host); }
  const idx = ANSY_ORIGINALS.indexOf(o), prev = ANSY_ORIGINALS[idx - 1], next = ANSY_ORIGINALS[idx + 1];
  const k = "orig:" + o.id, on = ANSY_FAV.has(k), done = ANSY_READ.has(o.id);
  host.innerHTML = `
    <div class="ansy-reader-top"><button class="ansy-btn" id="ansyBack">← 返回文区</button><span style="flex:1"></span><button class="ansy-btn" id="ansyFsD" title="缩小字号">A−</button><button class="ansy-btn" id="ansyFsU" title="放大字号">A＋</button></div>
    <div class="ansy-reader-prog-row"><span>阅读进度</span><span class="ansy-prog"><i id="ansyProg"></i></span></div>
    <article class="ansy-article sz-${ansyReadSize}">
      <div class="ansy-badges"><span class="ansy-tag">站内原创</span>${o.tags.map(t => `<span class="ansy-tag blue">${esc(t)}</span>`).join("")}<button class="ansy-fav ${on ? "on" : ""}" data-ansyfav="${k}">${on ? "♥ 已收藏" : "♡ 收藏"}</button></div>
      <h3>${esc(o.title)}</h3>
      <div class="ansy-art-meta">soyorin 编辑部 · ${o.chars} 字 · 约 ${o.mins} 分钟 · ${esc(o.tags.join(" / "))}</div>
      ${o.paras.map(p => `<p>${esc(p)}</p>`).join("")}
      <div class="ansy-quote">“${esc(o.quote)}”</div>
      <div class="ansy-end">— 完 —</div>
      <button class="ansy-done ${done ? "on" : ""}" id="ansyDone">${done ? "✓ 已读完这篇" : "读完了 ✓"}</button>
    </article>
    <div class="ansy-reader-nav">${prev ? `<button class="ansy-btn" data-ansyprev="${prev.id}">← 上一篇：${esc(prev.title)}</button>` : `<button class="ansy-btn" disabled>← 已经是第一篇</button>`}${next ? `<button class="ansy-btn" data-ansynext="${next.id}">下一篇：${esc(next.title)} →</button>` : `<button class="ansy-btn" disabled>已经是最后一篇 →</button>`}</div>`;
  host.querySelector("#ansyBack").onclick = () => { ansyReadId = null; ansyFavOnly = false; drawAnsyOrig(host); };
  const d = host.querySelector("#ansyFsD"), u = host.querySelector("#ansyFsU");
  if (d) d.onclick = () => { if (ansyReadSize > 0){ ansyReadSize--; try{ localStorage.setItem("xzAnsyFont", String(ansyReadSize)); }catch(e){} ansyApplySize(host); } };
  if (u) u.onclick = () => { if (ansyReadSize < 2){ ansyReadSize++; try{ localStorage.setItem("xzAnsyFont", String(ansyReadSize)); }catch(e){} ansyApplySize(host); } };
  host.querySelector("#ansyDone").onclick = () => {
    if (ANSY_READ.has(o.id)) ANSY_READ.delete(o.id); else { ANSY_READ.add(o.id); toast("读完《" + o.title + "》！已记入已读 ♡"); }
    ansySaveSet("xzAnsyRead", ANSY_READ);
    const y0 = window.scrollY; drawAnsyReader(host); window.scrollTo(0, y0);
  };
  ansyBindFavs(host);
  host.querySelectorAll("[data-ansyprev],[data-ansynext]").forEach(b => b.onclick = () => {
    ansyReadId = b.dataset.ansyprev || b.dataset.ansynext;
    drawAnsyReader(host);
    try{ window.scrollTo({ top: 0, behavior: "smooth" }); }catch(e){}
  });
  ansyApplySize(host);
  setTimeout(ansyUpdateProg, 60);
}
function ansyWorkCard(w){
  const k = "work:" + w.id, on = ANSY_FAV.has(k);
  return `<div class="ansy-work">
    <div class="ansy-work-top"><span class="ansy-plat p-${esc(w.plat)}">${esc(w.platName)}</span>${w.status ? `<span class="ansy-tag gold">${esc(w.status)}</span>` : ""}<button class="ansy-fav ${on ? "on" : ""}" data-ansyfav="${k}">${on ? "♥ 已收藏" : "♡ 收藏"}</button></div>
    <h3>${esc(w.title)}</h3>
    <div class="ansy-author">作者：${esc(w.author)}${w.date ? " · " + esc(w.date) : ""}</div>
    <p class="ansy-sum">${esc(w.desc)}</p>
    <div class="ansy-work-bot">${w.tags.map(t => `<span class="ansy-tag">${esc(t)}</span>`).join("")}<a class="ansy-go" href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">去原文 →</a></div>
  </div>`;
}
function drawAnsyWorks(host){
  const plats = [["all", "全部平台"]];
  ANSY_WORKS.forEach(w => { if (!plats.some(p => p[0] === w.plat)) plats.push([w.plat, w.platName]); });
  host.innerHTML = `
    <div class="ansy-note">✨ 精选文单 · 链接均来自公开同人社区（NGA / LOFTER / 晋江 / 番茄 / B站等），版权归原作者所有；soyorin只做推荐索引，点「去原文」跳转阅读。喜欢的话记得给原作者点赞评论支持～</div>
    <div class="ansy-tools"><input class="ansy-search" id="ansyQ" placeholder="搜标题 / 作者 / 标签，如：甜、NGA、猫化…" value="${esc(ansySearch)}"><button class="ansy-chip ${ansyFavOnly ? "on" : ""}" id="ansyWorkFavChip">♥ 收藏 ${ANSY_FAV.size}</button></div>
    <div class="ansy-chips" id="ansyPlats">${plats.map(([k, t]) => { const n = k === "all" ? ANSY_WORKS.length : ANSY_WORKS.filter(w => w.plat === k).length; return `<button class="ansy-chip ${ansyPlat === k ? "on" : ""}" data-ansyplat="${k}">${esc(t)} ${n}</button>`; }).join("")}</div>
    <div class="ansy-subhd"><b>精选文单</b><span id="ansyWorkCount"></span></div>
    <div id="ansyWorksList"></div>`;
  const inp = host.querySelector("#ansyQ");
  inp.oninput = () => { ansySearch = inp.value; drawAnsyWorksList(); };
  host.querySelectorAll("[data-ansyplat]").forEach(b => b.onclick = () => { ansyPlat = b.dataset.ansyplat; drawAnsyWorks(host); });
  const fc = host.querySelector("#ansyWorkFavChip");
  if (fc) fc.onclick = () => { ansyFavOnly = !ansyFavOnly; drawAnsyWorks(host); };
  drawAnsyWorksList();
}
function drawAnsyWorksList(){
  const box = document.getElementById("ansyWorksList");
  if (!box) return;
  const q = ansySearch.trim().toLowerCase();
  const list = ANSY_WORKS.filter(w => (ansyPlat === "all" || w.plat === ansyPlat) && (!ansyFavOnly || ANSY_FAV.has("work:" + w.id)) && (!q || [w.title, w.author, w.desc, w.tags.join(" "), w.platName].join(" ").toLowerCase().indexOf(q) >= 0));
  const cnt = document.getElementById("ansyWorkCount");
  if (cnt) cnt.textContent = `共 ${list.length} 篇 · 已收藏 ${ANSY_FAV.size}`;
  box.innerHTML = list.length ? list.map(ansyWorkCard).join("") : `<div class="ansy-empty">没有找到匹配的作品～<br>换个关键词，或点「全部平台」看看。</div>`;
  ansyBindFavs(box);
}
function ansyVideoCard(v){
  const k = "video:" + v.id, on = ANSY_FAV.has(k);
  return `<div class="ansy-video">
    <div class="ansy-play">▶</div>
    <div class="ansy-video-main">
      <div class="ansy-badges" style="margin-bottom:4px"><span class="ansy-plat p-bili">B站</span>${v.tags.map(t => `<span class="ansy-tag blue">${esc(t)}</span>`).join("")}<button class="ansy-fav ${on ? "on" : ""}" data-ansyfav="${k}">${on ? "♥ 已收藏" : "♡ 收藏"}</button></div>
      <h3>${esc(v.title)}</h3>
      <p class="ansy-sum">${esc(v.desc)}</p>
      <div class="ansy-video-meta"><span>${esc(v.date)}</span><span>·</span><span>B站二创视频</span><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" style="margin-left:auto">去 B 站观看 →</a></div>
    </div>
  </div>`;
}
function drawAnsyVideos(host){
  const list = ANSY_VIDEOS.filter(v => !ansyFavOnly || ANSY_FAV.has("video:" + v.id));
  host.innerHTML = `
    <div class="ansy-note">🎬 二创视频 · 收集自 Bilibili 公开投稿的爱素二创（手书、剧情、MMD、AI 配音等），点卡片右下角跳转 B 站观看，记得给 UP 主三连支持～</div>
    <div class="ansy-subhd"><b>爱素二创视频</b><span>${ANSY_VIDEOS.length} 个视频</span></div>
    <div class="ansy-chips"><button class="ansy-chip ${!ansyFavOnly ? "on" : ""}" data-vidfav="all">全部 ${ANSY_VIDEOS.length}</button><button class="ansy-chip ${ansyFavOnly ? "on" : ""}" data-vidfav="fav">♥ 我的收藏</button></div>
    <div>${list.length ? list.map(ansyVideoCard).join("") : `<div class="ansy-empty">还没有收藏视频～<br>点视频卡片上的「♡ 收藏」就会出现在这里。</div>`}</div>`;
  host.querySelectorAll("[data-vidfav]").forEach(b => b.onclick = () => { ansyFavOnly = b.dataset.vidfav === "fav"; drawAnsyVideos(host); });
  ansyBindFavs(host);
}
function drawAnsyProfile(host){
  const line = ANSY_LINES[Math.floor(Math.random() * ANSY_LINES.length)];
  host.innerHTML = `
    <div class="ansy-line"><b>今日爱素签 · 点一下换一句</b><p id="ansyLineTxt">「${esc(line)}」</p><button id="ansyLineBtn">换一句 ♡</button></div>
    <div class="ansy-subhd"><b>👥 角色档案</b><span>MyGO!!!!! · 千早爱音 × 长崎素世</span></div>
    <div class="ansy-prof-card">
      <div class="ansy-prof-head"><div class="ansy-ava a">爱</div><div><b>千早爱音</b><i>CHIHAYA ANON · 节奏吉他 / 和声</i></div></div>
      <p>粉色头发的 V 字刘海少女，爱漂亮、爱面子、超在意别人的评价。嘴上总说“交给我吧”，其实比谁都怕被讨厌；但每一次乐队快要散掉时，她都是第一个把手伸出去的人。</p>
      <div class="ansy-prof-tags"><span class="ansy-tag">粉毛狗狗</span><span class="ansy-tag">渴望被认可</span><span class="ansy-tag blue">行动派</span><span class="ansy-tag blue">嘴硬心软</span></div>
    </div>
    <div class="ansy-prof-card">
      <div class="ansy-prof-head"><div class="ansy-ava s">素</div><div><b>长崎素世</b><i>NAGASAKI SOYO · 贝斯</i></div></div>
      <p>月之森的大小姐，永远温柔、礼貌、无懈可击。可那层完美外壳下，是一个害怕失去“容身之处”的女孩。她用谎言和计划藏起不舍，直到有人看穿她的假笑，却仍然愿意留在她身边。</p>
      <div class="ansy-prof-tags"><span class="ansy-tag">温柔大小姐</span><span class="ansy-tag">假笑与假面</span><span class="ansy-tag gold">红茶</span><span class="ansy-tag gold">口是心非</span></div>
    </div>
    <div class="ansy-subhd"><b>💞 关系线 · 轻度剧透</b><span>从各怀心事到互相接住</span></div>
    <div class="ansy-tl">
      <div class="ansy-tl-item"><b>最初 · 同一条船<span>组乐队</span></b><p>为了证明自己而加入的爱音，和为了找回旧日影子而组乐队的素世，在同一支新乐队里各怀心事；两人的关系从一开始就带着“利用”与“被需要”。</p></div>
      <div class="ansy-tl-item"><b>《春日影》· 裂痕<span>名场面</span></b><p>旧乐队的旋律在舞台上响起，素世的伪装被撕开，乐队一度分崩离析。爱音第一次看见那个不再温柔得体的素世。</p></div>
      <div class="ansy-tl-item"><b>第 10 话 · 诗超绊<span>追回</span></b><p>爱音和灯一起去追素世，爱音拉住她、替她理好头发，把她带回舞台。两个人重新站到了同一侧——《诗超绊》因此有了不一样的分量。</p></div>
      <div class="ansy-tl-item"><b>之后 · 重新认识<span>破后而立</span></b><p>素世承认自己的留恋与虚伪，爱音选择理解。她们成了 MyGO 里最爱互相拆台、也最懂彼此伪装的一对——会一起喝茶，也会一起迷路。</p></div>
    </div>
    <div class="ansy-subhd"><b>♡ 爱素关键词</b><span>CP 入坑暗号</span></div>
    <div class="ansy-prof-card">
      <div class="ansy-prof-tags" style="margin-top:0"><span class="ansy-tag">AnSy / 爱素</span><span class="ansy-tag">Soyorin</span><span class="ansy-tag">粉毛小狗 × 大小姐</span><span class="ansy-tag blue">假笑与假面</span><span class="ansy-tag blue">互怼日常</span><span class="ansy-tag gold">红茶与甜点</span><span class="ansy-tag gold">迷路的孩子互相牵住</span></div>
      <p>🔗 延伸阅读：<a href="https://anon-soyo.love/" target="_blank" rel="noopener noreferrer" style="color:var(--accent);font-weight:700">素年锦音 · 爱素同人爱好者网站</a>（民间考据站，非官方）</p>
    </div>
    <div class="ansy-subhd"><b>入坑指南</b><span>轻度剧透 · 补番顺序</span></div>
    <div class="ansy-prof-card">
      <p style="margin-top:0">先看《BanG Dream! It's MyGO!!!!!》TV 动画第 1 季：重点留意爱音与素世的初遇、第 7 话《春日影》的舞台变局、第 9 话乐队动荡，以及第 10 话《诗超绊》前后的追回与和解。看完再回来看文单，会更容易懂那些“没说出口”的糖和刀。动画可在站内「资源导航」的 B 站入口观看。</p>
    </div>`;
  const btn = host.querySelector("#ansyLineBtn"), txt = host.querySelector("#ansyLineTxt");
  if (btn) btn.onclick = () => {
    let n = Math.floor(Math.random() * ANSY_LINES.length);
    if (ANSY_LINES.length > 1 && ("「" + ANSY_LINES[n] + "」") === txt.textContent) n = (n + 1) % ANSY_LINES.length;
    txt.textContent = "「" + ANSY_LINES[n] + "」";
  };
}

/* 小测验键盘快捷键：1–4 / A–D 选答案，Enter / 空格 下一题 */
document.addEventListener("keydown", function(e){
  if (!enQuiz || enZone !== "read") return;
  const host = document.getElementById("enBody");
  if (!host || !host.querySelector(".en-quiz") || enQuiz.mode === "spell" || enQuiz.done) return;
  const tg = (e.target && e.target.tagName || "").toLowerCase();
  if (tg === "input" || tg === "textarea") return;
  const opts = host.querySelectorAll(".en-opt");
  if (enQuiz.picked === null){
    const k = String(e.key || "").toLowerCase();
    let idx = -1;
    if (/^[1-4]$/.test(k)) idx = +k - 1;
    else if (k.length === 1 && "abcd".indexOf(k) >= 0) idx = "abcd".indexOf(k);
    if (idx >= 0 && idx < opts.length){ e.preventDefault(); opts[idx].click(); }
  } else if (e.key === "Enter" || e.code === "Space" || e.key === " "){
    e.preventDefault();
    const nx = host.querySelector("#enQuizNext");
    if (nx) nx.click();
  }
});
/* ===== 英语区 v20：番剧文化（季度热门番 × 二次元记忆） ===== */
let EN_CULTURE = [];
let enCultYear = "all";
let enCultQ = "";
let enCultId = null;
let enCultZh = true;

function enCultPlain(t){ return String(t || "").replace(/\{([^{}|]+)\|[^{}|]+\}/g, "$1"); }
function enCultMark(text){
  return esc(text).replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (m, s, k) => `<b class="en-cult-hl" data-cw="${esc(k)}">${esc(s)}</b>`);
}
function enCultMins(c){
  const words = c.paras.reduce((n, p) => n + enCultPlain(p.en).split(/\s+/).length, 0);
  return Math.max(2, Math.round(words / 75));
}
function enCultWordPop(w, c){
  const it = (c.vocab || []).filter(v => v.w.toLowerCase() === String(w).toLowerCase())[0];
  if (!it) return;
  enWordPopClose();
  const el = document.createElement("div");
  el.id = "enWordPop"; el.className = "en-wordpop";
  el.innerHTML = `<div class="en-wp-in">
    <div class="en-wp-top"><b>${esc(it.w)}</b>${it.pos ? `<i>${esc(it.pos)}</i>` : ""}<button class="en-wp-x" id="enWpX" title="关闭">✕</button></div>
    <div class="en-wp-cn">${esc(it.cn || "")}</div>
    ${it.en ? `<div class="en-wp-ex">“${esc(it.en)}”<i>${esc(it.zh || "")}</i></div>` : ""}
    <div class="en-wp-btns"><button id="enWpSay">🔊 朗读单词</button></div>
  </div>`;
  document.body.appendChild(el);
  el.querySelector("#enWpX").onclick = e => { e.stopPropagation(); el.remove(); };
  el.querySelector("#enWpSay").onclick = e => { e.stopPropagation(); enSpeak(it.w); };
  el.addEventListener("click", ev => { if (ev.target === el) el.remove(); });
}

function enCultCard(c, done){
  return `<div class="enc-card" data-encid="${c.id}" style="--ec:${c.color}">
    <div class="enc-card-top">
      <span class="enc-season">${c.year} ${c.season}</span>
      <span class="enc-tag">${esc(c.tag)}</span>
      ${done ? `<span class="en-tag o">✓ 已读</span>` : ""}
    </div>
    <h4>${esc(c.title)}</h4>
    <div class="enc-en">${esc(c.en)}</div>
    <p class="enc-hook">${esc(c.hook)}</p>
    <div class="enc-causes">${(c.tags || []).map(t => `<span class="enc-cause-chip"># ${esc(t)}</span>`).join("")}</div>
    <div class="enc-card-bot"><span>${esc(c.studio)}</span><b>双语档案 · 读它 →</b></div>
  </div>`;
}

function drawEnCultureList(){
  const box = document.getElementById("encList");
  if (!box) return;
  const q = enCultQ.trim().toLowerCase();
  const rd = enRdDoneSet();
  const items = EN_CULTURE.filter(c => (enCultYear === "all" || c.year === enCultYear) && (!q || [c.title, c.en, c.hook, c.tag, (c.tags || []).join(" "), c.studio].join(" ").toLowerCase().includes(q)));
  const cnt = document.getElementById("encCount");
  if (cnt) cnt.textContent = `当前显示 ${items.length} / ${EN_CULTURE.length} 个季度档案`;
  if (!items.length){ box.innerHTML = `<div class="enc-empty">没有找到匹配的档案，换个关键词或年份试试。</div>`; return; }
  const years = Array.from(new Set(items.map(c => c.year))).sort((a, b) => b - a);
  box.innerHTML = years.map(y => {
    const list = items.filter(x => x.year === y);
    return `<div class="enc-group"><div class="enc-ghd"><b>${y} 年</b><span>${list.length} 个季度档案</span></div>${list.map(c => enCultCard(c, !!rd[c.id])).join("")}</div>`;
  }).join("");
  box.querySelectorAll(".enc-card").forEach(el => el.onclick = () => {
    enCultId = el.dataset.encid;
    drawEnBody();
    const host = document.getElementById("enBody");
    if (host) host.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function drawEnCulture(host){
  if (enCultId){
    const c = EN_CULTURE.filter(x => x.id === enCultId)[0];
    if (c) return drawEnCultureArticle(host, c);
    enCultId = null;
  }
  const years = Array.from(new Set(EN_CULTURE.map(c => c.year))).sort((a, b) => b - a);
  const rd = enRdDoneSet();
  const readN = EN_CULTURE.filter(x => rd[x.id]).length;
  const totalWords = EN_CULTURE.reduce((n, c) => n + c.vocab.length, 0);
  host.innerHTML = `<div class="enc-wrap">
    <div class="enc-hero">
      <div class="enc-hero-deco">ARCHIVE</div>
      <span class="enc-kicker">ANIME CULTURE ARCHIVE</span>
      <h3>番剧文化 · 季度热门番档案</h3>
      <p>不只背单词，也看懂每一季爆款为什么成为话题：它们播出时引发了什么、留下了哪些梗、争议与行业影响。每份档案 = 双语精读 + 当时事件 + 本季热词 + 口语讨论题。</p>
      <div class="enc-hero-stats">
        <div><b>${EN_CULTURE.length}</b><span>季度档案</span></div>
        <div><b>${years.length}</b><span>覆盖年份</span></div>
        <div><b>${totalWords}</b><span>核心热词</span></div>
        <div><b>${readN}</b><span>已读档案</span></div>
      </div>
    </div>
    <div class="enc-tip"><b>怎么逛</b>按年份挑一季 → 点开卡片看「当时引起了什么」→ 精读双语段落 → 点高亮词查词，最后用英语回答讨论题。想补番也可以直接收藏档案。</div>
    <div class="enc-tools">
      <input class="enc-search" id="encQ" type="search" placeholder="搜索作品 / 英文名 / 关键词，如 MyGO、原创、乐队…" value="${esc(enCultQ)}">
    </div>
    <div class="enc-yearbar" id="encYears">
      <button class="enc-year${enCultYear === "all" ? " on" : ""}" data-eny="all">全部年份 ${EN_CULTURE.length}</button>
      ${years.map(y => `<button class="enc-year${enCultYear === y ? " on" : ""}" data-eny="${y}">${y}</button>`).join("")}
    </div>
    <div class="enc-count" id="encCount"></div>
    <div id="encList"></div>
    <div class="enc-note">内容为公开播出信息与中文社区讨论的整理，供英语泛读与文化交流使用；评价与争议部分不代表唯一观点。想补充某部作品，可在评论区留言。</div>
  </div>`;
  const inp = host.querySelector("#encQ");
  if (inp) inp.oninput = () => { enCultQ = inp.value || ""; drawEnCultureList(); };
  host.querySelectorAll("[data-eny]").forEach(b => b.onclick = () => {
    const y = b.dataset.eny;
    enCultYear = y === "all" ? "all" : +y;
    drawEnCulture(host);
  });
  drawEnCultureList();
}

function drawEnCultureArticle(host, c){
  const rd = enRdDoneSet(), done = !!rd[c.id];
  const mins = enCultMins(c);
  host.innerHTML = `<div class="enc-art-wrap">
    <div class="en-rd-tools">
      <button class="en-btn" id="encBack">← 返回季度档案</button>
      <span class="en-rd-sp"></span>
      <button class="en-btn" id="encZh">译文：${enCultZh ? "开" : "关"}</button>
      <button class="en-btn enc-primary" id="encSay">🔊 读全文</button>
    </div>
    <div class="en-rd-article enc-art sz-1">
      <div class="enc-art-hero" style="--ec:${c.color}">
        <div class="enc-card-top">
          <span class="enc-season">${c.year} ${c.season}</span>
          <span class="enc-tag">${esc(c.tag)}</span>
          ${done ? `<span class="en-tag o">✓ 已读</span>` : ""}
        </div>
        <h3>${esc(c.title)}</h3>
        <div class="enc-art-en">${esc(c.en)}</div>
        <div class="enc-art-meta">${esc(c.studio)}</div>
        <p class="enc-art-hook">${esc(c.hook)}</p>
      </div>
      <div class="enc-why">
        <b>为什么值得回看</b>${esc(c.why)}
      </div>
      <div class="enc-facts-hd"><b>当时引起了什么</b><span>${c.cause.length} 个出圈点</span></div>
      <div class="enc-facts">${c.cause.map((t, i) => `<div class="enc-fact"><i>${i + 1}</i><p>${esc(t)}</p></div>`).join("")}</div>
      <div class="enc-badges"><span class="en-wb w-culture">番剧文化</span><span class="en-tag">双语精读</span><span class="en-tag">约 ${mins} 分钟</span><span class="en-tag">${c.vocab.length} 个热词</span></div>
      ${c.paras.map(p => `<div class="en-rd-p"><div class="en-rd-en">${enCultMark(p.en)}</div><div class="en-rd-zh"${enCultZh ? "" : ` style="display:none"`}>${esc(enCultPlain(p.zh))}</div></div>`).join("")}
      <div class="en-rd-src">依据：公开播出信息与中文社区讨论整理；观点部分仅供英语阅读与文化交流参考。</div>
      <button class="en-rd-done${done ? " on" : ""}" id="encDone">${done ? "✓ 已读完" : "读完了 ✓"}</button>
    </div>
    <div class="enc-voc-hd"><b>本季热词</b><span>${c.vocab.length} 词 · 点文中高亮查词 · 点 🔊 听发音</span></div>
    <div class="enc-voc">${c.vocab.map(v => `<div class="enc-v-item" id="encv-${esc(v.w).replace(/\s+/g, "-")}">
      <div class="enc-v-top"><b>${esc(v.w)}</b><i>${esc(v.pos || "")}</i><button class="en-say" data-vsay="${esc(v.w)}" title="朗读">🔊</button></div>
      <div class="enc-v-cn">${esc(v.cn)}</div>
      <div class="enc-v-ex">“${esc(v.en)}”<span>${esc(v.zh)}</span></div>
    </div>`).join("")}</div>
    <div class="enc-prompt">
      <b>🗣 用英语聊一聊</b>
      <p class="enc-pq">${esc(c.prompt.q)}</p>
      <details><summary>看看参考回答</summary><p>${esc(c.prompt.a)}</p></details>
    </div>
    <div class="enc-note">想看原作或补番，可以在站内「资源导航」查找正版渠道；档案内容仅作文化背景与英语学习之用。</div>
  </div>`;
  const back = host.querySelector("#encBack"); if (back) back.onclick = () => { enCultId = null; drawEnBody(); };
  const zh = host.querySelector("#encZh");
  if (zh) zh.onclick = () => {
    enCultZh = !enCultZh;
    zh.textContent = "译文：" + (enCultZh ? "开" : "关");
    host.querySelectorAll(".enc-art .en-rd-zh").forEach(el => { el.style.display = enCultZh ? "" : "none"; });
  };
  const say = host.querySelector("#encSay");
  if (say) say.onclick = () => enSpeak(c.title + ". " + c.paras.map(p => enCultPlain(p.en)).join(" "));
  host.querySelectorAll(".en-cult-hl").forEach(b => b.onclick = () => enCultWordPop(b.dataset.cw, c));
  host.querySelectorAll("[data-vsay]").forEach(b => b.onclick = () => enSpeak(b.dataset.vsay));
  const doneBtn = host.querySelector("#encDone");
  if (doneBtn) doneBtn.onclick = () => {
    const r = enRdDoneSet(), t = enCk();
    if (r[c.id]){ toast("这篇已经读过啦 ✓"); return; }
    r[c.id] = true; t.read[c.id] = 1;
    enRdSaveDone(); enSaveCheck();
    doneBtn.classList.add("on"); doneBtn.textContent = "✓ 已读完";
    toast("已读完《" + c.title + "》 ✓ 英语文化档案 +1");
  };
}

/* ===== v64：以下为原先挂在补丁层里、但加载时会直接引用本块函数的代码（跟着英语块走） ===== */
  /* ---- 1. 英语角：第一次进入才拉词库 ---- */
  var _renderEnglish = renderEnglish;
  function enLoading(main, err) {
    if (!main) return;
    main.innerHTML = '<div class="xz-en-loading" role="status" aria-live="polite"><div class="xz-en-loading-in' + (err ? ' xz-en-err' : '') + '">' +
      (err ? '<b>英语题库暂时没加载出来</b><span>可能是网络波动，点一下重试</span><button type="button" class="xz-en-retry" id="xzEnRetry">重试</button>'
           : '<b>正在加载英语题库…</b><span>v60 起只先下载「考研词表索引 + 当前这一周」（约 110KB），其余周和阅读拓展用到哪块下哪块</span>') +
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

/* v62 的单词本增强：原先在 v62 加载时就包 drawEnKyBook（那时英语块还在内联），现在等本块加载后由这里调用安装 */
try { if (typeof window.__xz62InstallKyBook === "function") window.__xz62InstallKyBook(); } catch (e) {}
