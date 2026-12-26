# -*- coding: utf-8 -*-
"""看板截图：本地起假后端，打开 dist 产物，按指定主题截 首屏 + 全集（可选各 tab）
用法：/opt/python3.12/bin/python3 tools/xz_look_shot.py mygo home [--mobile] [--full] [--tab music]
      --remote 表示放行 aka.doubaocdn.com 的图片（默认放行，好看）
"""
import asyncio, os, sys, json

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *

OUT = '/home/user/Doubao/chats/38459693714011906/_shots_look'


async def main():
    skin = sys.argv[1] if len(sys.argv) > 1 else 'mygo'
    view = sys.argv[2] if len(sys.argv) > 2 else 'home'
    mobile = '--mobile' in sys.argv
    full = '--full' in sys.argv
    tab = None
    if '--tab' in sys.argv:
        tab = sys.argv[sys.argv.index('--tab') + 1]
    from playwright.async_api import async_playwright
    os.makedirs(OUT, exist_ok=True)
    serve_root = '/tmp/xz_shot_serve'
    prepare_serve(serve_root)
    srv, port = serve_dir(serve_root)
    base = 'http://127.0.0.1:%d/' % port
    db = FakeDB()
    os.makedirs(SHOTS, exist_ok=True)

    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True,
                                    args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
        ctx, pg, errs = await boot_user(b, base, '00000000-0000-4000-8000-000000000001', '测试员', 'admin', rest_route_handler(db), mobile=mobile, block=())
        # 背景图站点放行（boot_user 默认把 aka 拦了 → 重设路由：放行）
        try:
            await pg.unroute('**/aka.doubaocdn.com/**')
        except Exception as e:
            print('unroute fail', e)
        await pg.evaluate("(sk) => { try { localStorage.setItem('xz-skin', sk); localStorage.setItem('xz-skin-choice','1'); } catch(e){} }", skin)
        await pg.reload(wait_until='domcontentloaded')
        await pg.wait_for_function('() => !!(window.__xzV64 || window.__xzV63)', timeout=30000)
        await pg.evaluate(SKIP_JS)
        await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
        await pg.evaluate(INJECT_ME_JS, {'id': '00000000-0000-4000-8000-000000000001', 'name': '测试员', 'role': 'admin'})
        await pg.wait_for_timeout(1500)
        await pg.evaluate(SKIP_JS)
        await pg.evaluate(HIDE_JS)
        await pg.evaluate("() => { try { document.getElementById('mujicaIntro') && document.getElementById('mujicaIntro').remove(); } catch(e){} }")
        if tab:
            await pg.evaluate("(t) => window.goTab(t)", tab)
            await pg.wait_for_timeout(2500)
        await pg.wait_for_timeout(1200)
        name = '%s_%s_%s%s.png' % (skin, tab or view, 'm' if mobile else 'd', '_full' if full else '')
        if '--sheet' in sys.argv:
            await pg.evaluate("() => { try { openThemePicker(); } catch(e){} }")
            await pg.wait_for_timeout(1200)
            nm = 'sheet_%s_%s.png' % (skin, 'm' if mobile else 'd')
            await pg.screenshot(path=os.path.join(OUT, nm))
            print('sheet saved', nm)
        await pg.screenshot(path=os.path.join(OUT, name), full_page=full)
        info = await pg.evaluate("() => ({ look: document.documentElement.getAttribute('data-look'), theme: document.documentElement.getAttribute('data-theme'), bg: getComputedStyle(document.body).backgroundColor, errs: 0 })")
        print('saved', os.path.join(OUT, name), info, 'pageerrs', len(errs), errs[:2])
        await b.close()


if __name__ == '__main__':
    asyncio.run(main())