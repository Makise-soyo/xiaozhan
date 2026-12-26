# -*- coding: utf-8 -*-
"""v68 排版审计：找出「直接浮在壁纸上（没有半透明底）」的文字节点，按 class 汇总。
用法：/opt/python3.12/bin/python3 tools/xz_v68_audit.py music cinema feed
"""
import asyncio, os, sys, json, re

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *

AUDIT_JS = r"""() => {
  const alpha = (c) => {
    const m = /rgba?\(([^)]+)\)/.exec(c || '');
    if (!m) return 0;
    const p = m[1].split(',').map(s => parseFloat(s));
    return p.length > 3 ? p[3] : 1;
  };
  const hasBg = (el) => {
    const cs = getComputedStyle(el);
    if (alpha(cs.backgroundColor) >= 0.25) return true;
    if (cs.backgroundImage && cs.backgroundImage !== 'none') return true;
    return false;
  };
  const main = document.querySelector('main.xz-view');
  if (!main) return {err: 'no main'};
  const out = {};
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  let n = walker.nextNode();
  while (n) {
    const t = (n.nodeValue || '').trim();
    if (t.length >= 2) {
      const el = n.parentElement;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const visible = cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 10;
      if (visible && !seen.has(el)) {
        seen.add(el);
        // 往上找有没有「有底」的祖先
        let p = el, guarded = false;
        while (p && p !== document.body) {
          if (hasBg(p)) { guarded = true; break; }
          p = p.parentElement;
        }
        if (!guarded) {
          const cls = (el.className && typeof el.className === 'string' ? el.className : '').trim().split(/\s+/).filter(Boolean).slice(0, 3).join('.');
          const key = el.tagName.toLowerCase() + (cls ? '.' + cls : '');
          const c = el.closest('[class]');
          const topCls = (c && c.className ? String(c.className).split(/\s+/)[0] : '');
          const k = (out[key] || (out[key] = {n: 0, cls: topCls, color: cs.color, fs: cs.fontSize, sample: t.slice(0, 24)}));
          k.n++;
          if (topCls && !k.cls.includes(topCls)) k.cls += '|' + topCls;
        }
      }
    }
    n = walker.nextNode();
  }
  return out;
}"""


async def one(b, base, tab, mobile, db):
    from playwright.async_api import async_playwright
    ctx, pg, errs = await boot_user(b, base, '00000000-0000-4000-8000-000000000001', '测试员', 'admin', rest_route_handler(db), mobile=mobile, block=())
    try:
        await pg.unroute('**/aka.doubaocdn.com/**')
    except Exception:
        pass
    await pg.evaluate("() => { try { localStorage.setItem('xz-skin','mygo'); localStorage.setItem('xz-skin-choice','1'); } catch(e){} }")
    await pg.reload(wait_until='domcontentloaded')
    await pg.wait_for_function('() => !!(window.__xzV64 || window.__xzV63)', timeout=30000)
    await pg.evaluate(SKIP_JS)
    await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
    await pg.evaluate(INJECT_ME_JS, {'id': '00000000-0000-4000-8000-000000000001', 'name': '测试员', 'role': 'admin'})
    await pg.wait_for_timeout(1200)
    await pg.evaluate(SKIP_JS)
    await pg.evaluate(HIDE_JS)
    await pg.evaluate("() => { try { document.getElementById('mujicaIntro') && document.getElementById('mujicaIntro').remove(); } catch(e){} }")
    await pg.evaluate("(t) => window.goTab(t)", tab)
    await pg.wait_for_timeout(2500)
    res = await pg.evaluate(AUDIT_JS)
    await ctx.close()
    return res


async def main():
    tabs = [a for a in sys.argv[1:] if not a.startswith('-')]
    mobile = '--mobile' in sys.argv
    serve_root = '/tmp/xz_shot_serve'
    prepare_serve(serve_root)
    srv, port = serve_dir(serve_root)
    base = 'http://127.0.0.1:%d/' % port
    db = FakeDB()
    os.makedirs(SHOTS, exist_ok=True)
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True, args=['--no-sandbox', '--disable-gpu', '--mute-audio'])
        merged = {}
        for tab in tabs:
            r = await one(b, base, tab, mobile, db)
            print('==', tab, len(r))
            for k, v in r.items():
                print('   %-42s n=%-3d %-26s %s' % (k[:42], v['n'], v['cls'][:26], v['sample']))
                m = merged.setdefault(k, {'n': 0, 'cls': v['cls'], 'tabs': []})
                m['n'] += v['n']
                if tab not in m['tabs']:
                    m['tabs'].append(tab)
        print('\n==== 合并（按出现次数）====')
        for k, v in sorted(merged.items(), key=lambda kv: -kv[1]['n'])[:60]:
            print('%-44s n=%-4d %-30s %s' % (k[:44], v['n'], v['cls'][:30], ','.join(v['tabs'][:6])))
        await b.close()


if __name__ == '__main__':
    asyncio.run(main())