# -*- coding: utf-8 -*-
"""线上 sha 核对 + 英语周块第二个例句断词扫描"""
import hashlib, os, re, sys, json, urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
LIVE = 'https://makise-soyo.github.io/xiaozhan/'

def fetch(url):
    req = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read()

def main():
    pairs = [('index.html', os.path.join(ROOT, 'dist', 'xz_v62.html')),
             ('data/en-meta.js', os.path.join(ROOT, 'data', 'en-meta.js')),
             ('data/en-ky-00.js', os.path.join(ROOT, 'data', 'en-ky-00.js')),
             ('data/en-ky-19.js', os.path.join(ROOT, 'data', 'en-ky-19.js'))]
    for rel, loc in pairs:
        b = fetch(LIVE + rel)
        lb = open(loc, 'rb').read()
        print(rel, 'live=%d local=%d sha_match=%s has_v62=%s' % (len(b), len(lb), hashlib.sha256(b).hexdigest() == hashlib.sha256(lb).hexdigest(), b'__xzV62' in b if rel == 'index.html' else '-'))

    # 断词扫描：例句（en / en2）里出现「词 + 空格 + 后缀」的屈折被拆开的痕迹
    frag = re.compile(r"[A-Za-z]{3,}\s+(?:led|lied|ried|ted|ded|ked|ped|ged|ned|med|sed|ted|ed|ing|ies|ied|s)\b")
    bad = []
    for i in range(20):
        p = os.path.join(ROOT, 'data', 'en-ky-%02d.js' % i)
        txt = open(p, encoding='utf-8').read()
        m = re.search(r'enRowPack\((\[.*\])\)', txt, re.S)
        if not m:
            continue
        rows = json.loads(m.group(1))
        for r in rows:
            w = r[0]
            for idx, s in ((5, r[5] if len(r) > 5 else ''), (12, r[12] if len(r) > 12 else '')):
                if not s:
                    continue
                for mm in frag.finditer(s):
                    tok = mm.group(0)
                    a, b = tok.split()
                    # 「a b」若是某个词干+后缀（如 appal led / configure ed），且 a 是目标词前缀，判为断词
                    if w.startswith(a[:max(4, len(a) - 1)]) or a.lower().startswith(w[:max(4, len(w) - 2)]) or (a.lower() == w.lower()):
                        bad.append((i, w, 'en' if idx == 5 else 'en2', tok, s[:110]))
    print('broken-token hits:', len(bad))
    for x in bad[:40]:
        print('  ', x)

if __name__ == '__main__':
    main()