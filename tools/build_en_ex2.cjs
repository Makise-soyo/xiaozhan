// 为考研词库抓「真实语境」的第二个例句（英文 + 中文翻译），来源：有道词典公开 jsonapi 的双语例句
// 用法：node tools/build_en_ex2.cjs [--limit N] [--concurrency 4]
// 产物：tools/en_ex2_cache.json  { word: { en, zh } }  （null 表示没找到合格例句）
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const CACHE = path.join(__dirname, 'en_ex2_cache.json');
const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const LIMIT = parseInt(arg('--limit', '0'), 10);
const CONC = parseInt(arg('--concurrency', '4'), 10);

// 读取考研词库
function loadKy() {
  const code = fs.readFileSync(path.join(ROOT, 'data/en-banks.js'), 'utf8');
  const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx;
  ctx.EN_BOOKS = { basic: {}, cet4: {}, cet6: {}, kaoyan: {} };
  ctx.enC6Pack = function (rows) { return rows.map(r => ({ w: r[0], ipa: r[1], pos: r[2], cn: r[3], freq: r[4], en: r[5], zh: r[6], frm: r[7], src: r[7], alt: r[8] ? r[8].split('|').filter(Boolean) : [], note: r[9] })); };
  vm.createContext(ctx); vm.runInContext(code, ctx);
  return ctx.EN_KAOYAN_NEW.map(x => x.w);
}

let cache = {};
try { cache = JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch (e) { cache = {}; }
const sleep = ms => new Promise(r => setTimeout(r, ms));

function inflections(w) {
  const out = new Set([w, w + 's', w + 'es', w + 'ed', w + 'd', w + 'ing', w + 'ly']);
  if (/y$/.test(w)) { const b = w.slice(0, -1); out.add(b + 'ies'); out.add(b + 'ied'); out.add(b + 'ily'); }
  if (/e$/.test(w)) { const b = w.slice(0, -1); out.add(b + 'ing'); out.add(b + 'ed'); }
  if (/[^aeiou][aeiou][^aeiouwxy]$/.test(w)) { const last = w.slice(-1); out.add(w + last + 'ed'); out.add(w + last + 'ing'); }
  return out;
}

const REJECT_EN = /\b(consort|harem|HIV|AIDS|porn|nude|condom)\b/i;
const REJECT_ZH = /臣妾|告发|后宫|贵妃|嫔|奴婢|陛下|王爷|本宫|小主|哀家|艾滋病|色情|裸体/;

function pickFromSentence(sentences, w) {
  const forms = inflections(w.toLowerCase());
  const wl = w.toLowerCase();
  const scored = [];
  for (const s of sentences) {
    const en = String(s.sentence || '').trim();
    const zh = String(s['sentence-translation'] || '').trim();
    const hi = String(s['sentence-eng'] || '');
    if (!en || !zh || zh.length < 4) continue;
    if (en.length < 18 || en.length > 160) continue;
    if (/[<>]|http|www\.|@|\.\.\./.test(en)) continue;
    if (!/[A-Za-z]/.test(en) || !/[\u4e00-\u9fff]/.test(zh)) continue;
    if (REJECT_EN.test(en) || REJECT_ZH.test(zh)) continue;
    const bolds = [...hi.matchAll(/<b>([^<]+)<\/b>/g)].map(m => m[1].toLowerCase());
    if (!bolds.length) continue;
    const plain = hi.replace(/<\/?b>/g, '').toLowerCase();
    const plainHit = new RegExp('(^|[^a-z])' + wl.replace(/[-]/g, '\\-') + '([^a-z]|$)').test(plain);
    let sc = 0;
    if (bolds.some(b => forms.has(b)) || plainHit) sc += 10;
    else if (bolds.some(b => b.startsWith(wl.slice(0, Math.max(3, wl.length - 2))))) sc += 5;
    else continue; // 高亮的不是这个词/变形，跳过
    if (bolds.includes(wl) || plainHit) sc += 3;
    if (en.length >= 45 && en.length <= 105) sc += 2;
    if (en.length >= 25 && en.length <= 120) sc += 2;
    if (/[.!?]$/.test(en)) sc += 1;
    scored.push({ en, zh, sc });
  }
  scored.sort((a, b) => b.sc - a.sc);
  return scored[0] || null;
}

async function fetchOne(w) {
  const url = 'https://dict.youdao.com/jsonapi?q=' + encodeURIComponent(w);
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36', 'Accept': 'application/json' } });
      if (r.status === 429 || r.status >= 500) { await sleep(1200 * (attempt + 1)); continue; }
      const text = await r.text();
      let j; try { j = JSON.parse(text); } catch (e) { await sleep(600); continue; }
      let sents = (j.blng_sents_part && j.blng_sents_part['sentence-pair']) || [];
      let pick = pickFromSentence(sents, w);
      if (!pick && j.auth_sents_part && Array.isArray(j.auth_sents_part.sent)) {
        const conv = j.auth_sents_part.sent.map(x => ({
          sentence: (x.sentence || '').replace(/<[^>]+>/g, '').trim(),
          'sentence-eng': x.sentence || '',
          'sentence-translation': x.tran || x['sentence-translation'] || ''
        })).filter(x => x['sentence-translation']);
        pick = pickFromSentence(conv, w);
      }
      return pick ? { en: pick.en, zh: pick.zh } : null;
    } catch (e) { await sleep(800 * (attempt + 1)); }
  }
  return undefined; // 网络失败，未判定
}

async function main() {
  const words = loadKy();
  const todo = [];
  for (const w of words) { if (!(w in cache)) todo.push(w); }
  const list = LIMIT ? todo.slice(0, LIMIT) : todo;
  console.log('total', words.length, 'cached', Object.keys(cache).length, 'todo', todo.length, 'this run', list.length);
  let i = 0, done = 0, hit = 0, miss = 0, netfail = 0;
  const t0 = Date.now();
  async function worker() {
    while (true) {
      const idx = i++; if (idx >= list.length) break;
      const w = list[idx];
      const r = await fetchOne(w);
      if (r === undefined) { netfail++; }
      else { cache[w] = r; done++; if (r) hit++; else miss++; }
      if ((done + netfail) % 50 === 0) {
        fs.writeFileSync(CACHE, JSON.stringify(cache));
        console.log(`progress ${done + netfail}/${list.length} hit=${hit} miss=${miss} netfail=${netfail} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
      }
      await sleep(120);
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));
  fs.writeFileSync(CACHE, JSON.stringify(cache));
  console.log('DONE hit', hit, 'miss', miss, 'netfail', netfail, 'in', ((Date.now() - t0) / 1000).toFixed(0), 's; cache size', Object.keys(cache).length);
}
main();
