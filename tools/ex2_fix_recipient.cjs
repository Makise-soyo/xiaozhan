// 修正缓存里最后一处重复例句：recipient 与 overwhelm 共用了一句 → 给 recipient 换一句新的
const fs = require('fs'), path = require('path');
const p = path.join(__dirname, 'en_ex2_cache.json');
const c = JSON.parse(fs.readFileSync(p, 'utf8'));
const before = JSON.stringify(c.recipient);
c.recipient = {
  en: 'Every recipient of the scholarship must submit a short report at the end of the term.',
  zh: '每位奖学金获得者都必须在学期末提交一份简短报告。',
};
fs.writeFileSync(p, JSON.stringify(c));
// 复核：全部不重复、全部非空
const seen = new Map(); let dups = 0, empty = 0;
for (const k of Object.keys(c)) {
  const e = c[k] && c[k].en ? c[k].en.trim().toLowerCase() : '';
  if (!e || !c[k].zh) empty++;
  if (seen.has(e)) { dups++; console.log('DUP', seen.get(e), k); } else seen.set(e, k);
}
console.log('recipient fixed | before:', before.slice(0, 80));
console.log('total', Object.keys(c).length, 'dups', dups, 'empty', empty);