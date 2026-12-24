// 扫描 src/blocks/10.main.js 中较大的顶层常量数据块，帮助定位可外移/懒加载的体积大头
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const file = path.join(__dirname, '..', 'src', 'blocks', '10.main.js');
const lines = fs.readFileSync(file, 'utf8').split('\n');
const res = [];
let i = 0;
const BT = String.fromCharCode(96);
while (i < lines.length) {
  const m = lines[i].match(/^(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(\[|\{|`)/);
  if (m) {
    const start = i; let end = -1;
    if (m[3] === BT) {
      for (let j = i; j < Math.min(lines.length, i + 4000); j++) {
        if (j > i && (lines[j].trim() === BT + ';' || lines[j].trim() === BT)) { end = j; break; }
      }
    } else {
      for (let j = i; j < Math.min(lines.length, i + 4000); j++) {
        const t = lines[j].trim();
        if (/^(\];|\};|\);)/.test(t)) { end = j; break; }
      }
    }
    if (end > 0) {
      const seg = lines.slice(start, end + 1).join('\n');
      const gz = zlib.gzipSync(seg, { level: 9 }).length;
      if (seg.length > 6000) res.push([m[2], start + 1, end + 1, seg.length, gz]);
      i = end + 1; continue;
    }
  }
  i++;
}
res.sort((a, b) => b[3] - a[3]).slice(0, 25).forEach(r => console.log(r[0].padEnd(22), ('L' + r[1] + '-' + r[2]).padEnd(12), String(r[3]).padStart(7), 'gz', String(r[4]).padStart(6)));