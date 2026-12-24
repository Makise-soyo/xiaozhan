#!/usr/bin/env node
// soyorin 构建：src/template.html + src/blocks/** → dist/xz_v59.html
const fs = require('fs'); const path = require('path'); const zlib = require('zlib');
const SRC = __dirname; const ROOT = path.resolve(SRC, '..');
const OUT = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'dist', 'xz_v60.html');
let html = fs.readFileSync(path.join(SRC, 'template.html'), 'utf8');
let miss = [];
html = html.replace(/\/\*@@XZ:(blocks\/[A-Za-z0-9._\-]+)@@\*\//g, function (_, rel) {
  const p = path.join(SRC, rel);
  if (!fs.existsSync(p)) { if (!/v59/.test(rel)) miss.push(rel); return ''; }
  return fs.readFileSync(p, 'utf8');
});
if (miss.length) { console.error('MISSING BLOCKS:', miss.join(', ')); process.exit(1); }
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, html, 'utf8');
const buf = Buffer.from(html, 'utf8');
const gz = zlib.gzipSync(buf, { level: 9 }).length;
let br = 0; try { br = zlib.brotliCompressSync(buf, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }).length; } catch (e) {}
console.log('built', OUT, 'bytes=' + buf.length, 'gzip=' + gz, 'brotli=' + br);

/* ===== v59 构建门禁：!important 预算 / 外部域名白名单说明 =====
   v59 体检前全站 1354 个 !important；v58 层实测拆掉 181 个后为 1173。
   预算设为 1200：只降不升，以后新加样式优先提选择器而不是堆 !important。 */
const IMP_BUDGET = 1200;
const impTotal = (html.match(/!important/g) || []).length;
console.log('guard: !important=' + impTotal + ' (budget ' + IMP_BUDGET + ')');
if (impTotal > IMP_BUDGET) {
  console.error('BUILD FAILED: !important 超出预算 ' + impTotal + ' > ' + IMP_BUDGET + '，请先在 src/blocks 里收敛样式再用 !important');
  process.exit(1);
}
const styleBlocks = (html.match(/<style\b/g) || []).length;
const scriptBlocks = (html.match(/<script\b/g) || []).length;
console.log('guard: style blocks=' + styleBlocks + ' script blocks=' + scriptBlocks + ' (全部由 src/blocks 生成)');
