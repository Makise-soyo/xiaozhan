// 手工补 12 个有道没有合格例句的词（考研风格例句 + 中文）；并做重复/长度检查
const fs = require('fs');
const p = 'tools/en_ex2_cache.json';
const c = JSON.parse(fs.readFileSync(p, 'utf8'));
const manual = {
  'accordance': { en: 'The company acted in accordance with the terms of the contract.', zh: '公司按照合同条款行事。' },
  'communism': { en: 'The textbook explains the basic ideas of communism in simple language.', zh: '这本教材用浅显的语言解释了共产主义的基本思想。' },
  'democracy': { en: 'In a democracy, people have the right to vote in free elections.', zh: '在民主制度下，人们有权在自由选举中投票。' },
  'gramme': { en: 'Add twenty grammes of sugar to the mixture and stir well.', zh: '往混合物里加二十克糖，搅拌均匀。' },
  'infrastructure': { en: 'The government plans to invest heavily in transport infrastructure.', zh: '政府计划大力投资交通基础设施。' },
  'inject': { en: 'The nurse gently injected the medicine into his arm.', zh: '护士轻轻地把药注射进他的手臂。' },
  'massacre': { en: 'The novel describes the massacre of an entire village during the war.', zh: '这部小说描写了战争期间整个村庄被屠杀的惨剧。' },
  'mode': { en: 'Online classes have become a common mode of learning for college students.', zh: '网课已经成为大学生常见的学习方式。' },
  'ownership': { en: 'Ownership of the house was transferred to his daughter last year.', zh: '这栋房子的所有权去年转给了他女儿。' },
  'prisoner': { en: 'The prisoner was released after ten years in jail.', zh: '那名囚犯在监狱服刑十年后获释。' },
  'psychiatry': { en: 'She decided to specialize in psychiatry after working in a mental health clinic.', zh: '在一家心理健康诊所工作后，她决定专攻精神病学。' },
  'skin': { en: 'The doctor said the rash on her skin was caused by an allergy.', zh: '医生说她的皮肤疹子是由过敏引起的。' },
};
let n = 0;
for (const k of Object.keys(manual)) { if (!c[k]) { c[k] = manual[k]; n++; } }
fs.writeFileSync(p, JSON.stringify(c));
console.log('manual filled', n, 'null left:', Object.keys(c).filter(k => !c[k]).length);
const seen = new Map(); let dup = 0;
for (const k of Object.keys(c)) { if (!c[k]) continue; const e = c[k].en; if (seen.has(e)) { dup++; console.log('DUP', k, seen.get(e)); } else seen.set(e, k); }
console.log('duplicate sentences:', dup);
const lens = Object.values(c).filter(Boolean).map(v => v.en.length);
console.log('en len min/avg/max', Math.min(...lens), Math.round(lens.reduce((a, b) => a + b, 0) / lens.length), Math.max(...lens));
// 抽查：列出含感叹号/问号（口语味重）的条目数量，以及 60-160 长度分布
const longs = Object.values(c).filter(v => v && v.en.length > 120).length;
const short = Object.values(c).filter(v => v && v.en.length < 30).length;
console.log('len>120:', longs, ' len<30:', short);