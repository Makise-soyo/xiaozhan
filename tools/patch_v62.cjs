// v62 小补丁：build.js 默认输出改 dist/xz_v62.html；main.js 英语角 hero 文案补上「按词频排序 / 回想模式」
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '..', 'src');
let b = fs.readFileSync(path.join(SRC, 'build.js'), 'utf8');
b = b.replace('→ dist/xz_v61.html', '→ dist/xz_v62.html').replace("path.join(ROOT, 'dist', 'xz_v61.html')", "path.join(ROOT, 'dist', 'xz_v62.html')");
fs.writeFileSync(path.join(SRC, 'build.js'), b);
let m = fs.readFileSync(path.join(SRC, 'blocks', '10.main.js'), 'utf8');
const oldH = '<p>每周 200 词一组 · 可浏览、模糊中文、标记学会与筛选 · 每个单词 2 条例句（① 二次元语境 + ② 真实例句）</p>';
const newH = '<p>按综合词频从高到低排（最高频在第 1 周）· 每周 200 词一组 · 可模糊中文 / 回想模式 / 标记学会与筛选 · 每个单词 2 条例句（① 二次元语境 + ② 真实例句）</p>';
if (!m.includes(oldH)) { console.error('hero anchor not found'); process.exit(1); }
m = m.replace(oldH, newH);
fs.writeFileSync(path.join(SRC, 'blocks', '10.main.js'), m);
console.log('patched build.js + hero copy');