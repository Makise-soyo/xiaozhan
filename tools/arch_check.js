#!/usr/bin/env node
/* soyorin v65 · 架构门禁（CI 里跑：node tools/arch_check.js）
   目的：v64 之前「单文件 + 层层包全局函数」，v64 拆块、v65 把工具收进 XZ.core 之后，挡两件事回退：
     1) 又往 window 上挂新的全局名字（新代码请挂 window.XZ.*；旧的 77 个是历史遗留，只能少不能多）
     2) 10.main.js 顶层函数变多（新工具放 XZ.core 或懒加载块里，别继续往壳里塞）
   另外确认 XZ.core 的实现确实在 09b.core.js，壳里没有第二份实现。
   退出码：0 通过；1 有回退。要改基线（比如确实删了/改名了旧全局）→ node tools/arch_check.js --update */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const BLOCKS = path.join(ROOT, 'src', 'blocks');
const CHUNKS = path.join(ROOT, 'src', 'chunks');
const BASE_FILE = path.join(__dirname, 'arch_baseline.json');

const list = d => fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.js')).sort() : [];
const files = [...list(BLOCKS).map(f => 'src/blocks/' + f), ...list(CHUNKS).map(f => 'src/chunks/' + f)];

/* 1) window.xxx = 赋值（不含 == / ===；也不含 Object.defineProperty(window,"sb") 这种访问器） */
const found = new Map();
for (const rel of files) {
  const s = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const re = /window\.([A-Za-z_$][\w$]*)\s*=(?!=)/g;
  let m;
  while ((m = re.exec(s))) {
    if (!found.has(m[1])) found.set(m[1], new Set());
    found.get(m[1]).add(path.basename(rel));
  }
}
/* XZ 命名空间 / 版本标记（__xz*）不算「新全局」——它们是允许的出口 */
const isAllowedNs = n => n === 'XZ' || n === 'XZMod' || n === 'XZPatch' || n.startsWith('XZ_') || n.startsWith('__xz');

/* 2) 10.main.js 顶层函数数 */
const main = fs.readFileSync(path.join(BLOCKS, '10.main.js'), 'utf8');
const mainFns = (main.match(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/gm) || []).length;

const baseline = fs.existsSync(BASE_FILE) ? JSON.parse(fs.readFileSync(BASE_FILE, 'utf8')) : { windowGlobals: [], mainTopFns: 0 };
if (process.argv.includes('--update')) {
  const out = { updated: new Date().toISOString().slice(0, 10), windowGlobals: [...found.keys()].sort(), mainTopFns: mainFns };
  fs.writeFileSync(BASE_FILE, JSON.stringify(out, null, 1) + '\n', 'utf8');
  console.log('arch baseline updated: ' + out.windowGlobals.length + ' window globals, mainTopFns=' + mainFns);
  process.exit(0);
}

const problems = [];
const base = new Set(baseline.windowGlobals || []);
const news = [...found.keys()].filter(n => !base.has(n) && !isAllowedNs(n)).sort();
if (news.length) {
  problems.push('新增了 window 全局（请改挂 window.XZ.* 或 XZ.core）：\n' + news.map(n => '  - window.' + n + '  ← ' + [...found.get(n)].join(', ')).join('\n'));
}
const gone = [...base].filter(n => !found.has(n)).sort();
if (mainFns > (baseline.mainTopFns || 0)) {
  problems.push('10.main.js 顶层函数变多了：' + mainFns + ' > 基线 ' + baseline.mainTopFns + '（新工具请放 XZ.core / 懒加载块）');
}

/* 3) 实现位置检查：XZ.core 在 09b.core.js；10.main.js 里不能再出现这些实现（薄引用可以） */
const coreRel = 'src/blocks/09b.core.js';
const coreSrc = fs.existsSync(path.join(ROOT, coreRel)) ? fs.readFileSync(path.join(ROOT, coreRel), 'utf8') : '';
if (!coreSrc) problems.push('缺少 ' + coreRel + '（XZ.core 的实现处）');
else {
  const need = ['esc', 'toast', '$', 'when', 'rarityOf', 'fmtBody', 'compress', 'notify', 'notifyPeer', 'missingTable', 'skRow', 'errBox', 'colorOf'];
  const coreHas = coreSrc.includes('XZ.core =') || coreSrc.includes('core = XZ.core');
  if (!coreHas) problems.push('09b.core.js 里没有定义 XZ.core');
  const missInCore = need.filter(n => !new RegExp('(function\\s+' + n.replace('$', '\\$') + '\\s*\\(|\\b' + n.replace('$', '\\$') + '\\s*[:=])').test(coreSrc));
  if (missInCore.length) problems.push('XZ.core 里缺这些工具的实现：' + missInCore.join(', '));
}
const dupInMain = [];
const dupPats = [
  ['const esc = ', /(^|\n)const esc\s*=/],
  ['const $ = ', /(^|\n)const \$\s*=/],
  ['function toast(', /(^|\n)function toast\s*\(/],
  ['function when(', /(^|\n)function when\s*\(/],
  ['function rarityOf(', /(^|\n)function rarityOf\s*\(/],
  ['function fmtBody(', /(^|\n)function fmtBody\s*\(/],
  ['function compress(', /(^|\n)function compress\s*\(/],
  ['function notify(', /(^|\n)(async\s+)?function notify\s*\(/],
  ['let sb = null', /(^|\n)let[^;\n]*\bsb\s*=\s*null/],
];
for (const [name, re] of dupPats) if (re.test(main)) dupInMain.push(name);
if (dupInMain.length) problems.push('10.main.js 里又出现了这些实现/声明（应只留薄引用）：' + dupInMain.join(', '));

console.log('arch check: window globals=' + found.size + ' (baseline ' + base.size + ', new ' + news.length + '), mainTopFns=' + mainFns + ' (baseline ' + baseline.mainTopFns + ')');
if (gone.length) console.log('note: 已不再赋值（可从基线删掉）：' + gone.join(', '));
if (problems.length) {
  console.error('\nARCH CHECK FAILED:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log('arch check OK ✓  (' + files.length + ' files scanned)');