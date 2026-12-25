# -*- coding: utf-8 -*-
import asyncio, os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz63_fake import *

async def main():
    from playwright.async_api import async_playwright
    root = '/tmp/xz63_serve'; prepare_serve(root); srv, port = serve_dir(root)
    base = 'http://127.0.0.1:%d/' % port
    db = FakeDB()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/local/bin/chromium', headless=True,
            args=['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required','--mute-audio'])
        ctx = await b.new_context(viewport={'width':1360,'height':880}, locale='zh-CN')
        pg = await ctx.new_page()
        def onerr(e):
            print('PAGEERROR:', type(e).__name__, repr(str(e))[:200], '| name=', getattr(e,'name',None), '| stack=', (getattr(e,'stack','') or '')[:300].replace('\n',' | '))
        pg.on('pageerror', onerr)
        pg.on('console', lambda m: print('CONSOLE', m.type, m.text[:200], m.location) if m.type == 'error' else None)
        await pg.route('**/rest/v1/**', rest_route_handler(db))
        await pg.route_web_socket('**/realtime/**', lambda ws: None)
        await pg.goto(base + 'index.html', wait_until='domcontentloaded')
        await pg.wait_for_function('() => !!window.__xzV63', timeout=30000)
        await pg.evaluate(SKIP_JS)
        try: await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
        except Exception: pass
        await pg.evaluate(INJECT_ME_JS, {'id':'00000000-0000-4000-8000-000000000001','name':'用户1','role':'admin'})
        await pg.wait_for_timeout(900); await pg.evaluate(SKIP_JS)
        await pg.evaluate("() => goTab('cinema')")
        await pg.wait_for_timeout(1500)
        await pg.evaluate("(it) => ciAddToList(it, {silent:true})", {'bv':'BV1xz63f1','page':1,'t':'片1','a':'UP','cover':'','dur':600})
        await pg.wait_for_timeout(700)
        await pg.evaluate("() => { const x = ciList[0]; window.__xzV63.api.ciPlay(x); }")
        await pg.wait_for_timeout(9000)
        print('live:', await pg.evaluate("() => { const l=ciLiveOf(); return l?l.t:null; }"))
        await b.close()
    srv.shutdown()

asyncio.run(main())
