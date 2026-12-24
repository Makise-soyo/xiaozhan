// 校验 v62 workflow YAML 合法性 + 用 xz-deploy 的 v62 marker 列表在 dist/xz_v62.html 上预检
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let yaml;
try { yaml = require('js-yaml'); } catch (e) { console.error('js-yaml missing:', e.message); process.exit(2); }
for (const f of ['xz-deploy.yml', 'xz-ingest.yml']) {
  const p = path.join(root, 'repo', '.github', 'workflows', f);
  const txt = fs.readFileSync(p, 'utf8');
  try {
    const doc = yaml.load(txt);
    const steps = doc.jobs[Object.keys(doc.jobs)[0]].steps;
    console.log('YAML OK', f, 'jobs=', Object.keys(doc.jobs).join(','), 'steps=', steps.length);
    steps.forEach((s, i) => { if (s.name) console.log('   step', i, JSON.stringify(s.name)); });
    if (/^\s*name:.*:\s/m.test(txt) && !/name:\s*".*:\s/m.test(txt)) { console.warn('  WARN unquoted colon+space in a name'); }
  } catch (e) { console.error('YAML BAD', f, e.message); process.exit(1); }
}
const html = fs.readFileSync(path.join(root, 'dist', 'xz_v62.html'), 'utf8');
const m62 = ['id="xzV62Style"', 'id="xzV62Script"', 'window.__xzV62', 'data-xz-ui', 'xz62-wg', 'xzEngLog', 'xz62MBar', 'xz62Resume'];
const m61 = ['id="xzV61Style"', 'id="xzV61Script"', 'window.__xzV61', 'data-xz-min="1"', 'ky-hl', 'enHlWord'];
const m60 = ['id="xzV60Script"', 'window.__xzV60', 'enMergeKyWeek', 'enRowPack', 'data/en-meta.js', 'data/en-read.js', 'data/en-ky-'];
const m59 = ['id="xzV59Style"', 'id="xzV59Script"', 'window.__xzV59', 'xzLoadData', 'data-xz-ui', 'xz-en-loading', 'xz-imgfb'];
let bad = 0;
for (const [grp, arr] of [['v62', m62], ['v61', m61], ['v60', m60], ['v59', m59]]) {
  for (const m of arr) { if (!html.includes(m)) { console.log('MISSING', grp, m); bad++; } }
}
console.log('markers checked:', m62.length + m61.length + m60.length + m59.length, 'missing:', bad);
process.exit(bad ? 1 : 0);