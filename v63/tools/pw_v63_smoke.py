# -*- coding: utf-8 -*-
import asyncio, os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz63_fake import *

async def main():
    from playwright.async_api import async_playwright
    serve_root = '/tmp/xz63_serve'
    prepare_serve(serve_root)
    srv, port = serve_dir(serve_root)
    base = 'http://127.0.0.1:%d/' % port
    db = FakeDB()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/local/bin/chromium', headless=True,
            args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
        ctx, pg, errs = await boot_user(b, base, '00000000-0000-4000-8000-000000000001', '用户1', 'admin', rest_route_handler(db))
        boot = await pg.evaluate("() => ({ui:document.documentElement.getAttribute('data-xz-ui'), v63:!!window.__xzV63, patch:(XZPatch.list||[]).map(p=>p.name).join(',')})")
        print('boot:', boot)
        with open(os.path.join(serve_root, '..', 'x'), 'w') as f: pass
        await pg.evaluate("() => { goTab('music'); }")
        await pg.wait_for_timeout(1200)
        print('has muQ2:', await pg.evaluate("() => !!document.getElementById('muQ2')"))
        item = {'kind': 'url', 'url': base + 'audio/long.wav', 't': '歌A', 'a': '歌手A', 'art': ''}
        await pg.evaluate("(it) => window.muAdd(it)", item)
        await pg.wait_for_timeout(800)
        st = await pg.evaluate("""() => ({q: (muQ||[]).map(x=>x.t), i: muI, cur: muCurReqId, live: muLive && {t:muLive.song&&muLive.song.t, st:muLive.state}, role:muAudioRole,
            now: (document.querySelector('#muQ2 .v63-now .mu-t b')||{}).textContent||'', hint: !!document.querySelector('#muQ2 .v63-ktv-hint'), html: document.getElementById('muQ2').innerHTML.length,
            audio: muAudio && {paused:muAudio.paused, ended:muAudio.ended, src:(muAudio.src||'').slice(-20), t:muAudio.currentTime, d:muAudio.duration}})""")
        print('after add:', json.dumps(st, ensure_ascii=False))
        print('errs:', errs)
        await pg.screenshot(path=os.path.join(SHOTS, 'v63_smoke.png'))
        await b.close()
    srv.shutdown()

asyncio.run(main())
