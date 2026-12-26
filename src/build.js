#!/usr/bin/env node
// soyorin 构建：src/template.html + src/blocks/** → dist/xz_v65.html；src/chunks/*.js → dist/data/tab-*.js（懒加载块，同时落到仓库 data/）
// v61 起默认做「构建期压缩」：内联 JS 用 terser（toplevel 不混淆，保留全部全局函数/变量名给补丁层与内联 onclick 用），
// CSS 做轻量压缩（去注释 / 合并空白 / 去分隔符旁空白）。加 `--raw` 可输出未压缩版（调试用）。
const fs = require('fs'); const path = require('path'); const zlib = require('zlib');
const SRC = __dirname; const ROOT = path.resolve(SRC, '..');
const ARGS = process.argv.slice(2);
const RAW = ARGS.includes('--raw');
const OUT_ARG = ARGS.find(a => !a.startsWith('--'));
const OUT = OUT_ARG ? path.resolve(OUT_ARG) : path.join(ROOT, 'dist', 'xz_v65.html');

const gzipOf = s => zlib.gzipSync(Buffer.from(s, 'utf8'), { level: 9 }).length;

function cssMin(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/@media\s*\(/g, '@media (').trim();
}

(async function main() {
  let html = fs.readFileSync(path.join(SRC, 'template.html'), 'utf8');
  let miss = [];
  html = html.replace(/\/\*@@XZ:(blocks\/[A-Za-z0-9._\-]+)@@\*\//g, function (_, rel) {
    const p = path.join(SRC, rel);
    if (!fs.existsSync(p)) { if (!/v59/.test(rel)) miss.push(rel); return ''; }
    return fs.readFileSync(p, 'utf8');
  });
  if (miss.length) { console.error('MISSING BLOCKS:', miss.join(', ')); process.exit(1); }

  const rawBuf = Buffer.from(html, 'utf8');
  const rawGz = gzipOf(html);

  /* ===== 门禁（在未压缩的源码上检查） ===== */
  const IMP_BUDGET = 2400; // 历史：v68 基线 1455 → 1710；v70 视觉层 1863 → 2520 → 2560；v70.1 清理被 v70 完全覆盖的 v67/v68 旧声明 −125 !important（实测 2514 → 2389）；v70.2 标题安全区 +3（2392）；v70.3 默认迁移 0；v70.4 首屏 CTA/MyGO 精简 +2（2394）；v70.5 开屏 0（实测 2394），预算保持 2400，此后只降不升
  const impTotal = (html.match(/!important/g) || []).length;
  console.log('guard: !important=' + impTotal + ' (budget ' + IMP_BUDGET + ')');
  if (impTotal > IMP_BUDGET) {
    console.error('BUILD FAILED: !important 超出预算 ' + impTotal + ' > ' + IMP_BUDGET + '，请先在 src/blocks 里收敛样式再用 !important');
    process.exit(1);
  }

  /* ===== v61 构建期压缩 ===== */
  let minified = false;
  if (!RAW) {
    let minify = null;
    try { minify = require(path.join(ROOT, 'node_modules', 'terser')).minify; } catch (e) { console.warn('minify skipped: terser not installed (cd _v59 && npm i terser)'); }
    if (minify) {
      const jobs = []; // [start, len, replacement]
      const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
      let m, jsBlocks = 0, cssBlocks = 0, bad = 0;
      while ((m = scriptRe.exec(html))) {
        const attrs = m[1] || '', code = m[2] || '';
        if (/\bsrc=/.test(attrs)) continue;
        if (/\btype=/.test(attrs) && !/type=["']?(text\/javascript|application\/javascript)["']?/i.test(attrs)) continue;
        if (!code.trim()) continue;
        try {
          const r = await minify(code, {
            ecma: 2022,
            compress: { passes: 2, ecma: 2022, drop_debugger: true, unsafe: false },
            mangle: { toplevel: false },
            format: { comments: false, ecma: 2022 },
          });
          if (!r || !r.code) throw new Error('empty output');
          jobs.push([m.index, m[0].length, '<script' + attrs + '>' + r.code + '</script>']); jsBlocks++;
        } catch (e) { bad++; console.error('minify failed on script block:', String(e.message).slice(0, 140)); }
      }
      const styleRe = /<style\b([^>]*)>([\s\S]*?)<\/style>/gi;
      while ((m = styleRe.exec(html))) {
        const attrs = m[1] || '', css = m[2] || '';
        jobs.push([m.index, m[0].length, '<style' + attrs + '>' + cssMin(css) + '</style>']); cssBlocks++;
      }
      if (bad) { console.error('BUILD FAILED: ' + bad + ' 个脚本块压缩失败'); process.exit(1); }
      jobs.sort((a, b) => b[0] - a[0]);
      for (const [idx, len, rep] of jobs) html = html.slice(0, idx) + rep + html.slice(idx + len);
      html = html.replace('<html lang="zh-CN">', '<html lang="zh-CN" data-xz-min="1">');
      minified = true;
      console.log('minify: js blocks=' + jsBlocks + ' css blocks=' + cssBlocks + ' (terser toplevel:false + cssMin)');
    }
  }

  /* ===== v64：懒加载分块 src/chunks/*.js → dist/data/ + data/（terser 同参数；顶层函数名保留） ===== */
  let minify2 = null;
  try { minify2 = require(path.join(ROOT, 'node_modules', 'terser')).minify; } catch (e) {}
  const CH_DIR = path.join(SRC, 'chunks');
  if (fs.existsSync(CH_DIR)) {
    const chOut = path.join(ROOT, 'dist', 'data'), chServe = path.join(ROOT, 'data');
    fs.mkdirSync(chOut, { recursive: true }); fs.mkdirSync(chServe, { recursive: true });
    const files = fs.readdirSync(CH_DIR).filter(f => f.endsWith('.js')).sort();
    let totRaw = 0, totGz = 0;
    for (const f of files) {
      let code = fs.readFileSync(path.join(CH_DIR, f), 'utf8');
      const rawLen = Buffer.byteLength(code, 'utf8');
      if (!RAW && minify2) {
        const r = await minify2(code, { ecma: 2022, compress: { passes: 2, ecma: 2022, drop_debugger: true, unsafe: false }, mangle: { toplevel: false }, format: { comments: false, ecma: 2022 } });
        if (!r || !r.code) { console.error('BUILD FAILED: chunk minify failed: ' + f); process.exit(1); }
        code = r.code;
      }
      fs.writeFileSync(path.join(chOut, f), code, 'utf8');
      fs.writeFileSync(path.join(chServe, f), code, 'utf8');
      const gz = gzipOf(code); totRaw += rawLen; totGz += gz;
      console.log('chunk ' + f.padEnd(18) + ' raw=' + rawLen + ' out=' + Buffer.byteLength(code, 'utf8') + ' gzip=' + gz);
    }
    console.log('chunks: ' + files.length + ' files, raw=' + totRaw + ' gzip=' + totGz);
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, html, 'utf8');
  const buf = Buffer.from(html, 'utf8');
  const gz = gzipOf(html);
  let br = 0; try { br = zlib.brotliCompressSync(buf, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }).length; } catch (e) {}
  if (minified) console.log('raw(before minify): bytes=' + rawBuf.length + ' gzip=' + rawGz + ' | minified: bytes=' + buf.length + ' gzip=' + gz + ' (Δ gzip -' + (rawGz - gz) + ')');
  console.log('built', OUT, 'bytes=' + buf.length, 'gzip=' + gz, 'brotli=' + br, 'minified=' + minified);
  const styleBlocks = (html.match(/<style\b/g) || []).length;
  const scriptBlocks = (html.match(/<script\b/g) || []).length;
  console.log('guard: style blocks=' + styleBlocks + ' script blocks=' + scriptBlocks + ' (全部由 src/blocks 生成)');
})().catch(e => { console.error(e); process.exit(1); });