const fs=require('fs');
const p='tools/en_ex2_cache.json'; const c=JSON.parse(fs.readFileSync(p,'utf8'));
const RE_EN=/\b(consort|harem|empress|emperor|your majesty|HIV|AIDS|porn|nude|condom)\b/i, RE_ZH=/臣妾|告发|后宫|贵妃|嫔|奴婢|陛下|王爷|本宫|小主|哀家|艾滋病|色情|裸体/;
const del=[]; for (const k of Object.keys(c)){ const v=c[k]; if (!v || RE_EN.test(v.en) || RE_ZH.test(v.zh)) del.push(k); }
console.log('removing', del.length, del.slice(0,20).join(','));
for (const k of del) delete c[k];
fs.writeFileSync(p, JSON.stringify(c));
