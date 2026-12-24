// 去重：不同单词撞到同一句时，保留最匹配的那个词，其余的重新挑一句未使用过的候选
const fs = require('fs');
const p = 'tools/en_ex2_cache.json';
const cache = JSON.parse(fs.readFileSync(p, 'utf8'));
const REJECT_EN = /\b(consort|harem|HIV|AIDS|porn|nude|condom)\b/i;
const REJECT_ZH = /臣妾|告发|后宫|贵妃|嫔|奴婢|陛下|王爷|本宫|小主|哀家|艾滋病|色情|裸体/;
const sleep = ms => new Promise(r => setTimeout(r, ms));
function inflections(w) {
  const out = new Set([w, w + 's', w + 'es', w + 'ed', w + 'd', w + 'ing', w + 'ly', w + 'er', w + 'est']);
  if (/y$/.test(w)) { const b = w.slice(0, -1); out.add(b + 'ies'); out.add(b + 'ied'); out.add(b + 'ily'); }
  if (/e$/.test(w)) { const b = w.slice(0, -1); out.add(b + 'ing'); out.add(b + 'ed'); }
  if (/[^aeiou][aeiou][^aeiouwxy]$/.test(w)) { const l = w.slice(-1); out.add(w + l + 'ed'); out.add(w + l + 'ing'); }
  return out;
}
function candidates(sentences, w) {
  const forms = inflections(w.toLowerCase()), wl = w.toLowerCase(), out = [];
  for (const s of sentences) {
    const en = String(s.sentence || '').trim(), zh = String(s['sentence-translation'] || '').trim(), hi = String(s['sentence-eng'] || '');
    if (!en || !zh || zh.length < 4) continue;
    if (en.length < 18 || en.length > 160) continue;
    if (/[<>]|http|www\.|@|\.\.\./.test(en)) continue;
    if (!/[A-Za-z]/.test(en) || !/[\u4e00-\u9fff]/.test(zh)) continue;
    if (REJECT_EN.test(en) || REJECT_ZH.test(zh)) continue;
    const bolds = [...hi.matchAll(/<b>([^<]+)<\/b>/g)].map(m => m[1].toLowerCase());
    if (!bolds.length) continue;
    let sc = 0;
    if (bolds.some(b => forms.has(b))) sc += 10; else if (bolds.some(b => b.startsWith(wl.slice(0, Math.max(3, wl.length - 2))))) sc += 5; else continue;
    if (bolds.includes(wl)) sc += 3;
    if (en.length >= 30 && en.length <= 110) sc += 2;
    out.push({ en, zh, sc, exact: bolds.includes(wl) });
  }
  out.sort((a, b) => b.sc - a.sc);
  return out;
}
async function fetchCands(w) {
  for (let a = 0; a < 3; a++) {
    try {
      const r = await fetch('https://dict.youdao.com/jsonapi?q=' + encodeURIComponent(w), { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' } });
      const j = await r.json();
      const s = (j.blng_sents_part && j.blng_sents_part['sentence-pair']) || [];
      return candidates(s, w);
    } catch (e) { await sleep(800); }
  }
  return [];
}
(async () => {
  const bySent = new Map();
  for (const [w, v] of Object.entries(cache)) { if (!v) continue; if (!bySent.has(v.en)) bySent.set(v.en, []); bySent.get(v.en).push(w); }
  const used = new Set(); // 已被独占的句子
  const losers = [];
  for (const [en, ws] of bySent) {
    if (ws.length === 1) { used.add(en); continue; }
    // 选一个最合适的赢家：句中精确出现该词 > 长度更短
    let winner = ws[0];
    for (const w of ws) { if (new RegExp('\\b' + w.toLowerCase() + '\\b').test(en.toLowerCase())) { winner = w; break; } }
    used.add(en);
    for (const w of ws) if (w !== winner) losers.push(w);
  }
  console.log('dup groups losers:', losers.length);
  let fixed = 0, kept = 0;
  for (const w of losers) {
    const cands = await fetchCands(w);
    const pick = cands.find(c => !used.has(c.en) && c.sc >= 10);
    if (pick) { cache[w] = { en: pick.en, zh: pick.zh }; used.add(pick.en); fixed++; }
    else kept++;
    await sleep(100);
  }
  fs.writeFileSync(p, JSON.stringify(cache));
  console.log('refetched-fixed:', fixed, 'kept-dup:', kept);
  const seen = new Map(); let dup = 0;
  for (const [w, v] of Object.entries(cache)) { if (!v) continue; if (seen.has(v.en)) dup++; else seen.set(v.en, w); }
  console.log('duplicates after:', dup);
})();