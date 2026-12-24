# -*- coding: utf-8 -*-
"""v60 截图：干净的考研单词本（真实第二例句）与阅读拓展。用法：python tools/pw_v61_shots.py"""
import asyncio, threading, http.server, socketserver, functools, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'serve'))
OUT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '_shots'))
EDGE = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    h = functools.partial(Quiet, directory=ROOT)
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), h)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


FAKE_ME = """() => { me = {id:'00000000-0000-4000-8000-000000000001', username:'测试员', role:'admin', status:'approved', bio:'', fav:''}; try{ photos=[]; }catch(e){} renderApp(); return 'ok'; }"""
HIDE = """() => { const st=document.createElement('style'); st.textContent='.mu-stage,.xz-home-bar,.xz-toast,.xz-guide-mask{display:none!important}'; document.head.appendChild(st);
  document.querySelectorAll('body *').forEach(el=>{ try{ const cs=getComputedStyle(el); if(cs.position==='fixed' && /进游乐厅|正在同步看|开始放映|已自动进入一起听/.test(el.innerText||'') && el.offsetWidth<1300 && el.offsetWidth>200) el.style.display='none'; }catch(e){} }); }"""


async def main():
    from playwright.async_api import async_playwright
    srv, port = serve()
    base = f'http://127.0.0.1:{port}/'
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=EDGE, headless=True, args=['--no-sandbox', '--disable-gpu', '--hide-scrollbars'])
        ctx = await b.new_context(viewport={'width': 1400, 'height': 1000}, locale='zh-CN')
        pg = await ctx.new_page()
        await pg.route('**bgmimg.sakuraspark.fun/**', lambda route: route.abort())
        await pg.goto(base + 'index.html', wait_until='domcontentloaded')
        await pg.wait_for_function('()=>!!(window.__xzV61||window.__xzV60)', timeout=20000)
        await pg.evaluate("()=>{ const b=document.querySelector('.mj-intro-skip'); if(b) b.click(); }")
        await pg.wait_for_timeout(500)
        await pg.evaluate(FAKE_ME)
        await pg.wait_for_timeout(900)
        await pg.evaluate("""()=>{ const els=[...document.querySelectorAll('button,a,span,div')].filter(e=>e.children.length===0 && (e.textContent||'').trim()==='跳过引导'); if(els[0]) els[0].click(); }""")
        await pg.evaluate(HIDE)
        await pg.evaluate("()=>{ goTab('english'); }")
        await pg.wait_for_function('()=>!!window.__xzEnDataReady', timeout=20000)
        await pg.wait_for_timeout(800)
        await pg.evaluate(HIDE)
        await pg.screenshot(path=os.path.join(OUT, 'v61_words_top.png'))
        grid = pg.locator('#kyGrid')
        await grid.scroll_into_view_if_needed()
        await pg.wait_for_timeout(300)
        await grid.screenshot(path=os.path.join(OUT, 'v61_words_grid.png'))
        # 第 4 周
        await pg.evaluate("()=>{ document.querySelector('[data-ky-week=\"3\"]').click(); }")
        await pg.wait_for_function('()=>(window.__xzKyWeekLoaded||{})[3]===1', timeout=15000)
        await pg.wait_for_timeout(700)
        await pg.evaluate(HIDE)
        await pg.locator('#kyGrid').screenshot(path=os.path.join(OUT, 'v61_week4_grid.png'))
        # 阅读拓展
        await pg.evaluate("()=>{ document.querySelector('[data-ezone=\"read\"]').click(); }")
        await pg.wait_for_function('()=>!!window.__xzEnReadReady', timeout=20000)
        await pg.wait_for_timeout(800)
        await pg.evaluate(HIDE)
        await pg.screenshot(path=os.path.join(OUT, 'v61_read_top.png'))
        await b.close()
    srv.shutdown()
    print('shots ok')


if __name__ == '__main__':
    asyncio.run(main())