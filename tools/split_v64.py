# -*- coding: utf-8 -*-
"""v64 结构重构：把 10.main.js 里的三个大 tab 块拆到 src/chunks/（懒加载块）
  · 音乐（点歌台 / 一起听）  原 6521–9985 行   → src/chunks/tab-music.js
  · 放映厅（B 站一起看）      原 9986–11968 行  → src/chunks/tab-cinema.js
  · 英语学习 / 爱素文区       原 11969–15388 行 → src/chunks/tab-english.js（+ v59 英语包装 + v62 单词本钩子）
  · muTimeout 通用超时工具上提到内联（视频放映厅 / 动态页都要用）
本脚本只跑一次（源文件已备份在 _backup_v63_src/）。幂等：已拆过会直接退出。
"""
import io, os, re, sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
BL = os.path.join(REPO, 'src', 'blocks')
CH = os.path.join(REPO, 'src', 'chunks')
os.makedirs(CH, exist_ok=True)

main_p = os.path.join(BL, '10.main.js')
src = io.open(main_p, encoding='utf-8').read()
if 'xzV64-split' in src:
    print('already split'); sys.exit(0)
lines = src.split('\n')


def mark(i):
    return lines[i - 1][:80]


# 边界校验（1-indexed）
assert lines[6521 - 1].startswith('/* ===================== 动漫音乐'), mark(6521)
assert lines[9986 - 1].startswith('/* ==================== v46'), mark(9986)
assert lines[11969 - 1].startswith('/* ===================== 二次元英语学习区'), mark(11969)
assert lines[15389 - 1].strip() == 'boot();', mark(15389)
assert lines[7564 - 1].startswith('function muTimeout(p, ms){'), mark(7564)
assert lines[7571 - 1].strip() == '}' and 'return new Promise' in lines[7565 - 1], mark(7571)

music = lines[6521 - 1:9985]
cinema = lines[9986 - 1:11968]
english = lines[11969 - 1:15388]
mu_timeout = lines[7564 - 1:7571]

# 从 music 里摘掉 muTimeout（移到内联）
mi = music.index('function muTimeout(p, ms){')
assert music[mi:mi + 8] == mu_timeout
del music[mi:mi + 8]

head = """/* soyorin v64 · 懒加载块：音乐（点歌台 / 一起听）
   —— 由 src/blocks/10.main.js 拆出（原 6521–9985 行），进入「音乐 / 影视」板块时由 XZMod.ensure('av') 按需加载。
   加载顺序：tab-music.js → tab-cinema.js → tab-v63.js（KTV 规则层依赖前两者）。
   注意：块内所有顶层 function / const 仍然是全局绑定，和拆分前的行为完全一致。 */
"""
cine_head = """/* soyorin v64 · 懒加载块：放映厅（B 站一起看 / 片单 / 收藏）
   —— 由 src/blocks/10.main.js 拆出（原 9986–11968 行），依赖 tab-music.js 里的 B 站播放引擎（bili*），由 XZMod 保证顺序。 */
"""
eng_head = """/* soyorin v64 · 懒加载块：英语学习区 / 爱素文区（含全部内联文本数据）
   —— 由 src/blocks/10.main.js 拆出（原 11969–15388 行），进入「学习」或「爱素文区」tab 时由 XZMod.ensure('english') 加载。
   末尾附带：v59 的英语词库按需加载包装 + v62 的单词本增强钩子（原先在各自补丁层里，加载时就会引用本块函数）。 */
"""

io.open(os.path.join(CH, 'tab-music.js'), 'w', encoding='utf-8').write(head + '\n'.join(music).rstrip() + '\n')
io.open(os.path.join(CH, 'tab-cinema.js'), 'w', encoding='utf-8').write(cine_head + '\n'.join(cinema).rstrip() + '\n')

# ---- 英文块尾部：v59 的英语包装（原 21.v59.js 第 28–46 行）----
v59_p = os.path.join(BL, '21.v59.js')
v59 = io.open(v59_p, encoding='utf-8').read()
m = re.search(r'  /\* ---- 1\. 英语角：第一次进入才拉词库 ---- \*/\n(.*?)\n\n  /\* ---- 2\.', v59, re.S)
assert m, 'v59 english block not found'
v59_en = m.group(0)[:m.group(0).rfind('\n\n  /* ---- 2.')]
v59 = v59[:m.start()] + '  /* ---- 1. 英语角：renderEnglish 的按需加载包装已随英语块移到 src/chunks/tab-english.js（v64 懒加载） ---- */\n' + v59[m.end() - len('  /* ---- 2.'):]
io.open(v59_p, 'w', encoding='utf-8').write(v59)

tail = """

/* ===== v64：以下为原先挂在补丁层里、但加载时会直接引用本块函数的代码（跟着英语块走） ===== */
""" + v59_en + """

/* v62 的单词本增强：原先在 v62 加载时就包 drawEnKyBook（那时英语块还在内联），现在等本块加载后由这里调用安装 */
try { if (typeof window.__xz62InstallKyBook === "function") window.__xz62InstallKyBook(); } catch (e) {}
"""
io.open(os.path.join(CH, 'tab-english.js'), 'w', encoding='utf-8').write(eng_head + '\n'.join(english).rstrip() + tail)

# ---- 内联主体：保留 1–6520 + muTimeout + boot 及其后的监听 ----
inline_head = lines[:6520]
boot_tail = lines[15388:]
body = '\n'.join(inline_head + ['', '/* v64：muTimeout 从音乐块上提到内联（动态页 / 放映厅懒加载块也共用） */'] + mu_timeout + ['', '/* xzV64-split: 以下为 boot() 与全局监听（原先跟在英语块之后） */'] + boot_tail)
# 修 renderApp 里对懒加载块的直接调用
old = 'if (me){ loadXT(); if (tab === "anime") injectWantChip(); muLiveStart(); ciStart(); }'
new = 'if (me){ loadXT(); if (tab === "anime") injectWantChip(); try{ if (typeof muLiveStart === "function") muLiveStart(); if (typeof ciStart === "function") ciStart(); }catch(e){} }  /* v64: 音视频块懒加载，未加载时先跳过 */'
assert body.count(old) == 1, body.count(old)
body = body.replace(old, new)
io.open(main_p, 'w', encoding='utf-8').write(body)

print('main.js', len(src), '->', len(body), '| music', sum(len(x) + 1 for x in music), '| cinema', sum(len(x) + 1 for x in cinema), '| english', os.path.getsize(os.path.join(CH, 'tab-english.js')))