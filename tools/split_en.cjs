// soyorin v60 · 把 data/en-banks.js（2.9MB 的单文件）拆成：
//   data/en-meta.js      考研词表索引（3845 个词，按周顺序）+ 各块条数（约 39KB / gzip≈14KB）
//   data/en-ky-00..19.js  考研词库 20 周，每周 200 词（紧凑行格式 enRowPack，每块 gzip≈15–20KB）
//   data/en-read.js      阅读拓展（阅读/番剧文化/原话台词/专区指南/短语/入门词 + 六级词库 + 派生高亮表）
//   data/en-cet4.js      四级词库（仅当本地存的词书是 cet4 做测验时才加载）
// 同时把 tools/en_ex2_cache.json 里抓到的真实例句写入 kaoyan 词条（en2 / zh2）。
// 用法：node tools/split_en.cjs
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const WK = 200;

function loadBanks() {
  const code = fs.readFileSync(path.join(DATA, 'en-banks.js'), 'utf8');
  const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx;
  ctx.EN_BOOKS = { basic: {}, cet4: {}, cet6: {}, kaoyan: {} };
  ctx.enC6Pack = function (rows) { return rows.map(r => ({ w: r[0], ipa: r[1], pos: r[2], cn: r[3], freq: r[4], en: r[5], zh: r[6], frm: r[7], src: r[7], alt: r[8] ? r[8].split('|').filter(Boolean) : [], note: r[9] })); };
  vm.createContext(ctx); vm.runInContext(code, ctx);
  return ctx;
}

const J = v => JSON.stringify(v).replace(/<\//g, '<\\/');
const gz = s => zlib.gzipSync(Buffer.from(s), { level: 9 }).length;
const ROW = it => [it.w || '', it.ipa || '', it.pos || '', it.cn || '', it.freq || '', it.en || '', it.zh || '', it.frm || it.src || '', (it.alt && it.alt.length) ? it.alt.join('|') : '', it.note || '', it.book || '', it.work || '', it.en2 || '', it.zh2 || ''];

function main() {
  const ctx = loadBanks();
  const EN_WORDS = ctx.EN_WORDS, EN_PHRASES = ctx.EN_PHRASES, EN_MYGO = ctx.EN_MYGO;
  const EN_READING = ctx.EN_READING, EN_GUIDES = ctx.EN_GUIDES, EN_CULTURE = ctx.EN_CULTURE, EN_QUOTES = ctx.EN_QUOTES;
  const EN_CET4_NEW = ctx.EN_CET4_NEW, EN_CET6 = ctx.EN_CET6, EN_KAOYAN_NEW = ctx.EN_KAOYAN_NEW;
  console.log('loaded:', ['EN_WORDS', 'EN_PHRASES', 'EN_MYGO', 'EN_READING', 'EN_CULTURE', 'EN_QUOTES', 'EN_CET4_NEW', 'EN_CET6', 'EN_KAOYAN_NEW'].map(k => k + '=' + (Array.isArray(ctx[k]) ? ctx[k].length : typeof ctx[k])).join(' '), 'GUIDES=' + Object.keys(EN_GUIDES).join('/'));

  // ---- 例句 en2/zh2 写入考研词条 ----
  const ex2 = JSON.parse(fs.readFileSync(path.join(__dirname, 'en_ex2_cache.json'), 'utf8'));
  let filled = 0; const missing = [];
  EN_KAOYAN_NEW.forEach(it => {
    const c = ex2[it.w];
    if (c && c.en && c.zh && c.en !== it.en) { it.en2 = c.en; it.zh2 = c.zh; filled++; } else missing.push(it.w);
  });
  console.log('ex2 filled:', filled, '/', EN_KAOYAN_NEW.length, 'missing:', missing.length, missing.slice(0, 10).join(','));

  // ---- v62: 考研词按「综合词频」从高到低重排（不再按首字母）----
  // 词频来源：wordfreq 3.1.1 的 en zipf 值（Wikipedia + OpenSubtitles + Twitter 等多语料加权，越高越高频），
  // 由 tools/en_freq_wordfreq.py 预计算到 tools/en_freq_wordfreq.txt（每行：word<TAB>zipf，原首字母序）。
  // 排序：zipf 降序；同分按原字母序（稳定）。同时把原来一律是「考研高频」的 freq 标签改成按排名的真实分档：
  //   核心(前 500) / 高频(前 1500) / 常考(前 3000) / 进阶(其余) + 名次序号（如「核心 #1」）。
  const freqPath = path.join(__dirname, 'en_freq_wordfreq.txt');
  if (!fs.existsSync(freqPath)) { console.error('MISSING tools/en_freq_wordfreq.txt（先跑 node tools/dump_ky_words.cjs && python tools/en_freq_wordfreq.py）'); process.exit(1); }
  const zipfMap = new Map();
  fs.readFileSync(freqPath, 'utf8').split('\n').forEach(line => { const p = line.split('\t'); if (p[0]) zipfMap.set(p[0], parseFloat(p[1]) || 0); });
  const ranked = EN_KAOYAN_NEW.map((it, idx) => ({ it, idx, z: zipfMap.has(it.w) ? zipfMap.get(it.w) : -1 }));
  const noScore = ranked.filter(x => x.z < 0).length;
  ranked.sort((a, b) => (b.z - a.z) || (a.idx - b.idx));
  ranked.forEach((x, i) => {
    x.it.freq = (i < 500 ? '核心' : i < 1500 ? '高频' : i < 3000 ? '常考' : '进阶') + ' #' + (i + 1);
    EN_KAOYAN_NEW[i] = x.it;
  });
  const topN = 12;
  console.log('v62 freq sort (wordfreq zipf): scored=' + (ranked.length - noScore) + ' unscored=' + noScore + ' | top' + topN + '=' + EN_KAOYAN_NEW.slice(0, topN).map(x => x.w + '(' + x.freq + ')').join(' ') + ' | last3=' + EN_KAOYAN_NEW.slice(-3).map(x => x.w + '(' + x.freq + ')').join(' '));

  const written = [];
  const writeFile = (name, content) => { fs.writeFileSync(path.join(DATA, name), content, 'utf8'); written.push([name, Buffer.byteLength(content, 'utf8'), gz(content)]); };

  // ---- en-meta.js ----
  const counts = { basic: EN_WORDS.length, cet4: EN_CET4_NEW.length, cet6: EN_CET6.length, kaoyan: EN_KAOYAN_NEW.length, reading: EN_READING.length, culture: EN_CULTURE.length, quotes: EN_QUOTES.length, phrases: EN_PHRASES.length };
  writeFile('en-meta.js', `/* soyorin v60 · 英语角索引（小文件）：考研词表按周顺序 + 各块条数。打开英语角先加载它 + 当前周的词块。 */
(function () {
  if (window.__xzEnMetaReady) return;
  EN_KY_INDEX = ${J(EN_KAOYAN_NEW.map(x => x.w))};
  EN_EN_COUNTS = ${J(counts)};
  var st = {};
  EN_KY_INDEX.forEach(function (w) { st[w] = { w: w, stub: 1 }; });
  EN_KY_STUB = st;
  EN_KAOYAN_NEW = EN_KY_INDEX.map(function (w) { return st[w]; });
  EN_BOOKS.kaoyan.list = EN_KAOYAN_NEW; EN_BOOKS.kaoyan.sub = "考研 · " + EN_KY_INDEX.length + " 词";
  window.__xzEnMetaReady = true;
})();
`);

  // ---- en-ky-XX.js ----
  const weeks = [];
  for (let i = 0; i < EN_KAOYAN_NEW.length; i += WK) weeks.push(EN_KAOYAN_NEW.slice(i, i + WK));
  weeks.forEach((arr, wi) => {
    const nn = wi < 10 ? '0' + wi : '' + wi;
    writeFile(`en-ky-${nn}.js`, `/* soyorin v60 · 考研词库第 ${wi + 1} 周 · 第 ${wi * WK + 1}–${wi * WK + arr.length} 词（${arr.length} 词，紧凑行格式：w,ipa,pos,cn,freq,en,zh,src,alt,note,book,work,en2,zh2） */
(function () {
  if (window.__xzKyWeekLoaded && window.__xzKyWeekLoaded[${wi}]) return;
  EN_KY_WEEKS[${wi}] = enRowPack(${J(arr.map(ROW))});
  (window.__xzKyWeekLoaded = window.__xzKyWeekLoaded || {})[${wi}] = 1;
})();
`);
  });
  console.log('weeks:', weeks.length, 'sizes:', weeks.map(w => w.length).join(','));

  // ---- en-read.js ----
  writeFile('en-read.js', `/* soyorin v60 · 英语角「阅读拓展」数据块：阅读文章 / 番剧文化 / 原话台词 / 专区指南 / 短语 / 入门词 + 六级词库（文章高亮与查词用）
   只在切到「阅读拓展」时由 xzLoadData("en:read") 注入。 */
(function () {
  if (window.__xzEnReadReady) return;
  EN_WORDS = ${J(EN_WORDS)};
  EN_PHRASES = ${J(EN_PHRASES)};
  EN_MYGO = ${J(EN_MYGO)};
  EN_READING = ${J(EN_READING)};
  EN_GUIDES = ${J(EN_GUIDES)};
  EN_CULTURE = ${J(EN_CULTURE)};
  EN_QUOTES = ${J(EN_QUOTES)};
  EN_CET6 = enRowPack(${J(EN_CET6.map(ROW))});
  EN_BOOKS.basic.list = EN_WORDS; EN_BOOKS.basic.sub = "零基础 · " + EN_WORDS.length + " 词";
  EN_BOOKS.cet6.list = EN_CET6; EN_BOOKS.cet6.sub = "CET-6 · " + EN_CET6.length + " 词";
  /* 六级词高亮表（原 en-banks.js 末尾的重算逻辑） */
  EN_CET6_MAP = (function(){
    const m = {};
    EN_CET6.forEach(it => { ((it.alt && it.alt.length ? it.alt : [it.w]).filter(Boolean)).forEach(f => { m[String(f).toLowerCase()] = it.w; }); });
    return m;
  })();
  EN_CET6_RE = new RegExp("\\\\b(" + Object.keys(EN_CET6_MAP).sort((a, b) => b.length - a.length).join("|") + ")\\\\b", "gi");
  try { if (window.__xzEnUpgradeExamples) window.__xzEnUpgradeExamples(); } catch (e) {}
  window.__xzEnReadReady = true;
})();
`);

  // ---- en-cet4.js ----
  writeFile('en-cet4.js', `/* soyorin v60 · 四级词库块（仅当测验词书为 cet4 时按需加载） */
(function () {
  if (window.__xzEnCet4Ready) return;
  EN_CET4_NEW = enRowPack(${J(EN_CET4_NEW.map(ROW))});
  EN_BOOKS.cet4.list = EN_CET4_NEW; EN_BOOKS.cet4.sub = "CET-4 · " + EN_CET4_NEW.length + " 词";
  try { if (window.__xzEnUpgradeExamples) window.__xzEnUpgradeExamples(); } catch (e) {}
  window.__xzEnCet4Ready = true;
})();
`);

  let tot = 0, totGz = 0;
  console.log('--- written ---');
  for (const [n, b, g] of written) { tot += b; totGz += g; console.log(n.padEnd(16), String(b).padStart(9), 'gzip', String(g).padStart(8)); }
  console.log('TOTAL', tot, 'bytes; gzip-sum', totGz);
  const first = written.filter(([n]) => ['en-meta.js', 'en-ky-00.js'].includes(n));
  console.log('英语角首次加载 = en-meta + en-ky-00 =', first.reduce((a, x) => a + x[1], 0), 'bytes, gzip≈', first.reduce((a, x) => a + x[2], 0));
  console.log('阅读拓展 = en-read =', written.find(x => x[0] === 'en-read.js').slice(1).join(' / '));
  console.log('四级 = en-cet4 =', written.find(x => x[0] === 'en-cet4.js').slice(1).join(' / '));
  console.log('counts', JSON.stringify(counts));
}
main();