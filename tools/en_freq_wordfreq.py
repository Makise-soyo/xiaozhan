# -*- coding: utf-8 -*-
"""v62：用 wordfreq（多语料综合词频：Wikipedia + OpenSubtitles + Twitter 等，zipf 值越高越高频）
给 3845 个考研词打分，输出 tools/en_freq_wordfreq.txt（每行：word<TAB>zipf，按词表原顺序）。
用法：python tools/en_freq_wordfreq.py"""
import os, re, sys, json

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(HERE, '_wf'))
from wordfreq import zipf_frequency

words = json.load(open(os.path.join(HERE, 'ky_words.json'), encoding='utf-8'))
print('words from ky_words.json:', len(words), words[:5], words[-3:])

out = []
zero = []
for w in words:
    z = zipf_frequency(w.lower(), 'en')
    out.append((w, z))
    if z <= 0:
        zero.append(w)
with open(os.path.join(HERE, 'en_freq_wordfreq.txt'), 'w', encoding='utf-8', newline='\n') as f:
    for w, z in out:
        f.write('%s\t%.3f\n' % (w, z))
zs = sorted([z for _, z in out], reverse=True)
print('zipf>0:', sum(1 for _, z in out if z > 0), '| zero:', len(zero), zero[:20])
print('zipf top10:', sorted(out, key=lambda x: -x[1])[:10])
print('sample mid:', sorted(out, key=lambda x: -x[1])[1900:1905])
print('zipf bottom5:', sorted(out, key=lambda x: x[1])[:5])