# -*- coding: utf-8 -*-
"""v70 视觉验收截图：本地假后端（xz64_fake）+ 指定皮肤
用法：
  python3 tools/v70_shot.py <tab> [--mobile] [--skin mygo|mujica]
输出：_shots_v70/v70_{skin}_{tab}_{d|m}.png
依赖：playwright（chromium 用 XZ_CHROME 或 /usr/local/bin/chromium）、xz64_fake.py
"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *
from playwright.async_api import async_playwright

OUT = os.path.join(REPO, '_shots_v70')

async def main():
    tab = sys.argv[1]; mobile = '--mobile' in sys.argv; skin = 'mygo'
    if '--skin' in sys.argv: skin = sys.argv[sys.argv.index('--skin') + 1]
    os.makedirs(OUT, exist_ok=True)
    serve_root = '/tmp/xz_shot70'; prepare_serve(serve_root); srv, port = serve_dir(serve_root); base = 'http://127.0.0.1:%d/' % port
    db = FakeDB(); os.makedirs(SHOTS, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True, args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
        ctx, pg, errs = await boot_user(b, base, '00000000-0000-4000-8000-000000000001', '测试员', 'admin', rest_route_handler(db), mobile=mobile, block=())
        try: await pg.unroute('**/aka.doubaocdn.com/**')
        except Exception: pass
        await pg.evaluate("(s)=>{try{localStorage.setItem('xz-skin',s);localStorage.setItem('xz-skin-choice','1')}catch(e){}}", skin)
        await pg.reload(wait_until='domcontentloaded')
        await pg.wait_for_function('() => !!(window.__xzV64 || window.__xzV63)', timeout=30000)
        await pg.evaluate(SKIP_JS)
        await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
        await pg.evaluate(INJECT_ME_JS, {'id': '00000000-0000-4000-8000-000000000001', 'name': '测试员', 'role': 'admin'})
        await pg.wait_for_timeout(1500); await pg.evaluate(SKIP_JS); await pg.evaluate(HIDE_JS)
        await pg.evaluate("()=>{try{document.getElementById('mujicaIntro')&&document.getElementById('mujicaIntro').remove()}catch(e){}}")
        if tab != 'home':
            await pg.evaluate("(t)=>{ window.goTab(t) }", tab)
            await pg.wait_for_timeout(2500)
        await pg.wait_for_timeout(800)
        nm = 'v70_%s_%s_%s.png' % (skin, tab, 'm' if mobile else 'd')
        await pg.screenshot(path=os.path.join(OUT, nm))
        print('saved', nm, 'errs', len(errs))
        await b.close()

asyncio.run(main())
