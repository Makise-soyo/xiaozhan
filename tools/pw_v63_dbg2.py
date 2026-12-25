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
        pg.on('pageerror', lambda e: print('PAGEERROR:', str(e)[:300], '\n  ', (e.stack or '')[:600]))
        await pg.route('**/rest/v1/**', rest_route_handler(db))
        await pg.route_web_socket('**/realtime/**', lambda ws: None)
        await pg.goto(base + 'index.html', wait_until='domcontentloaded')
        await pg.wait_for_function('() => !!window.__xzV63', timeout=30000)
        await pg.evaluate(SKIP_JS)
        try: await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
        except Exception: pass
        await pg.evaluate(INJECT_ME_JS, {'id':'00000000-0000-4000-8000-000000000001','name':'用户1','role':'admin'})
        await pg.wait_for_timeout(900); await pg.evaluate(SKIP_JS)
        await pg.evaluate("() => goTab('music')")
        await pg.wait_for_timeout(1200)
        await pg.evaluate("(it) => window.muAdd(it)", {'kind':'url','url':base+'audio/long.wav','t':'歌A','a':'测试','art':''})
        await pg.wait_for_timeout(1200)
        await pg.evaluate("(it) => window.muAdd(it)", {'kind':'url','url':base+'audio/short.wav','t':'歌B','a':'测试','art':''})
        await pg.wait_for_timeout(600)
        info = await pg.evaluate("""() => { const a = muAudio; return { has: !!a, paused: a && a.paused, rs: a && a.readyState, dur: a && a.duration, ct: a && a.currentTime, ended: a && a.ended, src: a && (a.src||'').slice(-20), muAuto: (typeof muAuto!=='undefined')?muAuto:null, muLoop: (typeof muLoop!=='undefined')?muLoop:null, muFrom: (typeof muFrom!=='undefined')?muFrom:null, role: (typeof muAudioRole!=='undefined')?muAudioRole:null, ns: a && a.networkState }; }""")
        print('info:', info)
        await pg.evaluate("""() => { window.__log2=[]; muAudio.addEventListener('ended', () => window.__log2.push('ended')); muAudio.addEventListener('error', (e) => window.__log2.push('error:'+ (muAudio.error&&muAudio.error.code))); try{ muAudio.currentTime = 0.3; }catch(e){ window.__log2.push('seekerr:'+e); } }""")
        await pg.wait_for_timeout(1500)
        info2 = await pg.evaluate("""() => { const a = muAudio; return { paused: a && a.paused, ct: a && a.currentTime, ended: a && a.ended, log: window.__log2, live: (typeof muLive!=='undefined' && muLive)?muLive.song&&muLive.song.t:null, names: (muQ||[]).map(x=>x.t) }; }""")
        print('after seek:', info2)
        await pg.evaluate("""() => { const _a = window.muAdvanceQueueAfterFinish; window.muAdvanceQueueAfterFinish = function(rid, song, an){ window.__log3.push('adv:'+rid+':'+(song&&song.t)+':'+an+'|q='+(muQ||[]).map(x=>x.t+':'+x._reqId).join(',')); return _a.apply(this, arguments); }; const _n = window.muNext; window.muNext = function(){ window.__log3.push('next'); return _n.apply(this, arguments); }; }""")
        await pg.evaluate("""() => { window.__log3=[]; const _p = window.muPlayItem; window.muPlayItem = async function(it){ window.__log3.push('play:'+(it&&it.t)+(it&&it.bv?"|"+it.bv:'')); return _p.apply(this, arguments); }; muAudio.currentTime = muAudio.duration - 0.25; }""")
        await pg.wait_for_timeout(1600)
        info3 = await pg.evaluate("""() => { const a = muAudio; return { ct: a && a.currentTime, ended: a && a.ended, paused: a && a.paused, log3: window.__log3, live: (typeof muLive!=='undefined' && muLive)?(muLive.song&&muLive.song.t):null, names: (muQ||[]).map(x=>x.t), role: (typeof muAudioRole!=='undefined')?muAudioRole:null }; }""")
        print('after end-seek:', info3)
        await b.close()
    srv.shutdown()

asyncio.run(main())
