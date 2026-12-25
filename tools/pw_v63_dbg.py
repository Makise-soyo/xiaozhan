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
            print('PAGEERROR:', str(e)[:300]); print('  stack:', getattr(e, 'stack', '')[:400])
        pg.on('pageerror', onerr)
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
        for bv, t in [('BVdbg1','片1'),('BVdbg2','片2'),('BVdbg3','片3')]:
            await pg.evaluate("(it) => ciAddToList(it, {silent:true})", {'bv':bv,'page':1,'t':t,'a':'UP','cover':'','dur':600})
            await pg.wait_for_timeout(150)
        await pg.wait_for_timeout(600)
        print('ciList:', await pg.evaluate("() => (ciList||[]).map(x=>x.t+'/'+x.rid)"))
        await pg.evaluate("window.__xzV63.api.ciPin(ciList.find(x=>x.t==='片3').rid)")
        await pg.evaluate("window.__xzV63.api.ciBump(ciList.find(x=>x.t==='片2').rid)")
        await pg.wait_for_timeout(600)
        print('stats:', await pg.evaluate("() => window.__xzV63.stats"), 'db items:', [(json.loads(r['body']).get('t'), json.loads(r['body']).get('pinAt'), json.loads(r['body']).get('bumpAt')) for r in db.rows_of('requests') if r.get('kind')=='xz_cinema_item'])
        print('order:', await pg.evaluate("() => (ciList||[]).map(x=>x.t + (x.pinAt?'[pin]':'') + (x.bumpAt?'[bump]':''))"))
        await pg.evaluate("() => { window.__log=[]; const _s = window.ciStartShow; window.ciStartShow = function(it, o){ window.__log.push('start:' + (it&&it.t)); return _s.apply(this, arguments); }; const _e = window.ciEndShow; }")
        await pg.evaluate("() => { window.__xzV63.api.ciPlay(ciList.find(x=>x.t==='片1')); }")
        await pg.wait_for_timeout(900)
        print('live1:', await pg.evaluate("() => { const l=ciLiveOf(); return l?l.t:null; }"))
        await pg.evaluate("() => { window.__dbg=[]; const _t=window.setTimeout; window.setTimeout=function(fn,ms){ if(ms===460) window.__dbg.push('sched'); return _t(function(){ try{ fn(); window.__dbg.push('done'); }catch(e){ window.__dbg.push('err:'+e); } }, ms); }; }")
        await pg.evaluate("() => ciNextItem()")
        await pg.wait_for_timeout(900)
        print('live2:', await pg.evaluate("() => { const l=ciLiveOf(); return l?l.t:null; }"), 'log:', await pg.evaluate("() => window.__log"))
        await pg.evaluate("() => ciEndShow(true)")
        await pg.wait_for_timeout(1400)
        print('after end1 live:', await pg.evaluate("() => { const l=ciLiveOf(); return l?l.t:null; }"), 'log:', await pg.evaluate("() => window.__log"), 'list:', await pg.evaluate("() => (ciList||[]).map(x=>x.t)"), 'dbg:', await pg.evaluate("() => window.__dbg"), 'nextcand:', await pg.evaluate("() => { const n=window.__xzV63.api.ciNext(''); return n?n.t+'/'+n.bumpAt+'/'+n.pinAt:'null'; }"))
        await pg.evaluate("() => ciEndShow(true)")
        await pg.wait_for_timeout(1400)
        print('after end2 live:', await pg.evaluate("() => { const l=ciLiveOf(); return l?l.t:null; }"), 'log:', await pg.evaluate("() => window.__log"), 'list:', await pg.evaluate("() => (ciList||[]).map(x=>x.t)"))
        print('db del:', [json.loads(r['body']).get('bv') for r in db.rows_of('xz_cinema_del')])
        print('db live:', [json.loads(r['body']).get('state') + ':' + str(json.loads(r['body']).get('t')) for r in db.rows_of('xz_cinema_live')])
        await b.close()
    srv.shutdown()

asyncio.run(main())
