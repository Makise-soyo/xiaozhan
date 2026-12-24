// 把 data/en-banks.js 里的 EN_KAOYAN_NEW 词表（原顺序 = 首字母序）导出为 tools/ky_words.json
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const code = fs.readFileSync(path.join(ROOT, 'data', 'en-banks.js'), 'utf8');
const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx;
ctx.EN_BOOKS = { basic: {}, cet4: {}, cet6: {}, kaoyan: {} };
ctx.enC6Pack = function (rows) { return rows.map(r => ({ w: r[0], cn: r[3] })); };
vm.createContext(ctx); vm.runInContext(code, ctx);
const words = ctx.EN_KAOYAN_NEW.map(x => x.w);
fs.writeFileSync(path.join(__dirname, 'ky_words.json'), JSON.stringify(words), 'utf8');
console.log('dumped', words.length, 'words;', words.slice(0, 3), words.slice(-3));