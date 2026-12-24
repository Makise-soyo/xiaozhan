// 构建期压缩探针：对 dist/xz_v60.html 内联 <script>/<style> 做压缩，输出对比（不写盘）
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.resolve(__dirname, '..');
const IN = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'dist', 'xz_v60.html');
const OUT = process.argv[3] ? path.resolve(process.argv[3]) : '';
const { minify } = require(path.join(ROOT, 'node_modules', 'terser'));
const gz = s => zlib.gzipSync(Buffer.from(s, 'utf8'), { level: 9 }).length;

function cssMin(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/@media\s*\(/g, '@media (').trim();
}

(async () => {
  let html = fs.readFileSync(IN, 'utf8');
  const before = { raw: html.length, gz: gz(html) };
  let okScripts = 0, badScripts = 0, okCss = 0;
  const details = [];
  // 串行处理（正则 replace 不接受 async，手工遍历）
  const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m, tasks = [];
  while ((m = scriptRe.exec(html))) {
    const attrs = m[1] || '', code = m[2] || '';
    if (/\bsrc=/.test(attrs)) continue;
    if (/\btype=/.test(attrs) && !/type=["']?(text\/javascript|application\/javascript|module)["']?/i.test(attrs)) continue;
    if (!code.trim()) continue;
    tasks.push({ attrs, code, idx: m.index, full: m[0], kind: 'js', id: (attrs.match(/\bid="([^"]+)"/) || [])[1] || '' });
  }
  const outScripts = {};
  for (const t of tasks) {
    try {
      const r = await minify(t.code, {
        ecma: 2022,
        compress: { passes: 2, ecma: 2022, drop_debugger: true, unsafe: false, pure_getters: false },
        mangle: { toplevel: false },
        format: { comments: false, ecma: 2022 },
      });
      if (!r || !r.code) throw new Error('empty');
      outScripts[t.idx] = r.code; okScripts++;
      details.push([t.id || '?', t.code.length, r.code.length, gz(t.code), gz(r.code)]);
    } catch (e) { badScripts++; console.log('SCRIPT FAIL', t.id || '?', String(e.message).slice(0, 120)); }
  }
  const styleRe = /<style\b([^>]*)>([\s\S]*?)<\/style>/gi;
  const outStyles = {};
  while ((m = styleRe.exec(html))) {
    const attrs = m[1] || '', css = m[2] || '';
    const r = cssMin(css); outStyles[m.index] = r; okCss++;
    details.push([((attrs.match(/\bid="([^"]+)"/) || [])[1]) || 'style', css.length, r.length, gz(css), gz(r)]);
  }
  console.log('scripts ok=' + okScripts + ' fail=' + badScripts + ' | styles ok=' + okCss);
  details.sort((a, b) => (b[2] - b[3]) - (a[2] - a[3]));
  details.slice(0, 14).forEach(d => console.log('  ' + String(d[0]).padEnd(22), String(d[1]).padStart(8) + ' -> ' + String(d[2]).padStart(7), ' gz ' + String(d[3]).padStart(6) + ' -> ' + String(d[4]).padStart(6), ' (Δ' + (d[3] - d[4]) + ')'));

  if (badScripts === 0) {
    // 组装
    let out = html;
    // 用从后往前的顺序替换，避免偏移变化
    const all = [];
    while ((m = scriptRe.exec(html))) { if (outScripts[m.index] != null) all.push([m.index, m[0].length, '<script' + m[1] + '>' + outScripts[m.index] + '</script>']); }
    styleRe.lastIndex = 0;
    while ((m = styleRe.exec(html))) { if (outStyles[m.index] != null) all.push([m.index, m[0].length, '<style' + m[1] + '>' + outStyles[m.index] + '</style>']); }
    all.sort((a, b) => b[0] - a[0]);
    for (const [idx, len, rep] of all) out = out.slice(0, idx) + rep + out.slice(idx + len);
    const after = { raw: out.length, gz: gz(out) };
    let br = 0; try { br = zlib.brotliCompressSync(Buffer.from(out, 'utf8'), { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }).length; } catch (e) {}
    console.log('HTML raw ' + before.raw + ' -> ' + after.raw + ' | gzip ' + before.gz + ' -> ' + after.gz + ' (Δ' + (before.gz - after.gz) + ') | brotli ' + br);
    if (OUT) { fs.writeFileSync(OUT, out, 'utf8'); console.log('wrote', OUT); }
  }
  process.exit(badScripts ? 1 : 0);
})();