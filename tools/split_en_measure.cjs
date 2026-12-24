// 对比：拆分前后各部分的 gzip 体积（合并 gzip vs 单独 gzip 之和）
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const D = path.join(__dirname, '..', 'data');
const gz = s => zlib.gzipSync(Buffer.from(s), { level: 9 }).length;
const files = fs.readdirSync(D);
const ky = files.filter(f => /^en-ky-\d\d\.js$/.test(f)).sort().map(f => fs.readFileSync(path.join(D, f), 'utf8'));
const cat = ky.join('\n');
console.log('weeks: concat gzip =', gz(cat), '| sum of per-file gzip =', ky.reduce((n, s) => n + gz(s), 0), '| bytes =', Buffer.byteLength(cat));
const old = fs.readFileSync(path.join(D, 'en-banks.js'), 'utf8');
console.log('old en-banks.js: bytes =', Buffer.byteLength(old), 'gzip =', gz(old));
// 旧文件里考研部分（行 912-1600 + 6142-9617）
const L = old.split('\n');
const seg = L.slice(911, 1600).join('\n') + '\n' + L.slice(6141, 9617).join('\n');
console.log('old kaoyan seg: bytes =', Buffer.byteLength(seg), 'gzip =', gz(seg));
const cet6seg = L.slice(291, 595).join('\n') + '\n' + L.slice(4193, 6141).join('\n');
console.log('old cet6 seg: bytes =', Buffer.byteLength(cet6seg), 'gzip =', gz(cet6seg));
const cet4seg = L.slice(711, 911).join('\n') + '\n' + L.slice(1600, 4193).join('\n');
console.log('old cet4 seg: bytes =', Buffer.byteLength(cet4seg), 'gzip =', gz(cet4seg));
const readseg = ['EN_WORDS', 'EN_PHRASES', 'EN_MYGO', 'EN_READING', 'EN_QUOTES', 'EN_GUIDES', 'EN_CULTURE'];
const lineRanges = [[4, 116], [117, 241], [242, 290], [595, 710], [9617, 11993], [11994, 12312], [12313, 12678]];
let rs = ''; for (const [a, b] of lineRanges) rs += L.slice(a, b).join('\n') + '\n';
console.log('old read-extras seg: bytes =', Buffer.byteLength(rs), 'gzip =', gz(rs));
const rd = fs.readFileSync(path.join(D, 'en-read.js'), 'utf8');
console.log('new en-read: bytes =', Buffer.byteLength(rd), 'gzip =', gz(rd));
const ct4 = fs.readFileSync(path.join(D, 'en-cet4.js'), 'utf8');
console.log('new en-cet4: bytes =', Buffer.byteLength(ct4), 'gzip =', gz(ct4));
const m1 = ['en-meta.js', 'en-ky-00.js'].map(f => fs.readFileSync(path.join(D, f), 'utf8'));
console.log('new first-load(meta+week0): gzip-sum =', m1.reduce((n, s) => n + gz(s), 0), 'merged =', gz(m1.join('\n')));