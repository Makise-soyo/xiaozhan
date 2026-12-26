# -*- coding: utf-8 -*-
"""v70.3 默认皮肤回归：新访客默认 MyGO、旧默认 Mujica 一次性迁移、显式选择/锁定保留。
本地运行：python3 tools/pw_v70_3_skin.py
"""
import asyncio, os, sys, json

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(REPO, 'tools'))
from xz64_fake import *
from playwright.async_api import async_playwright

UID = '00000000-0000-4000-8000-000000000001'
ME = {'id': UID, 'name': '测试员', 'role': 'admin'}


async def settle(pg):
    await pg.reload(wait_until='domcontentloaded')
    await pg.wait_for_function('() => !!(window.__xzV64 || window.__xzV63)', timeout=30000)
    await pg.evaluate(SKIP_JS)
    try:
        await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
    except Exception:
        pass
    await pg.evaluate(INJECT_ME_JS, ME)
    await pg.wait_for_timeout(500)


async def state(pg):
    return await pg.evaluate("""() => ({
      look: document.documentElement.getAttribute('data-look'),
      skin: localStorage.getItem('xz-skin'),
      mig: localStorage.getItem('xz-skin-default-mygo-v1'),
      choice: localStorage.getItem('xz-skin-choice'),
      lock: localStorage.getItem('xzSkinLocked'),
      setSkin: typeof window.setSkin
    })""")


async def set_storage(pg, data):
    await pg.evaluate("""(d) => {
      localStorage.setItem('xz-skin', d.skin);
      localStorage.setItem('xz-skin-default-mygo-v1', d.mig);
      localStorage.setItem('xz-skin-choice', d.choice);
      localStorage.setItem('xzSkinLocked', d.lock);
    }""", data)


async def main():
    serve_root = '/tmp/xz_skin_default'
    prepare_serve(serve_root)
    srv, port = serve_dir(serve_root)
    base = 'http://127.0.0.1:%d/' % port
    db = FakeDB()
    results = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True, args=['--no-sandbox', '--disable-gpu', '--mute-audio'])
        ctx, pg, errs = await boot_user(b, base, UID, '测试员', 'admin', rest_route_handler(db))
        try:
            s = await state(pg)
            results.append(('fresh default', s['look'] == 'mygo' and s['skin'] == 'mygo' and s['mig'] == '1' and s['choice'] is None, s))

            # 旧版把默认值写进 xz-skin，且没有迁移/显式选择/锁定标记
            await set_storage(pg, {'skin': 'mujica', 'mig': '', 'choice': '', 'lock': ''})
            await settle(pg)
            s = await state(pg)
            results.append(('legacy default-Mujica migrates to MyGO', s['look'] == 'mygo' and s['skin'] == 'mygo' and s['mig'] == '1', s))

            await pg.evaluate("() => window.setSkin('mujica')")
            await pg.wait_for_timeout(250)
            s = await state(pg)
            results.append(('explicit Mujica switch sets choice', s['look'] == 'mujica' and s['skin'] == 'mujica' and s['choice'] == '1', s))
            await settle(pg)
            s = await state(pg)
            results.append(('explicit Mujica persists after reload', s['look'] == 'mujica' and s['skin'] == 'mujica', s))

            await pg.evaluate("() => window.setSkin('mygo')")
            await settle(pg)
            s = await state(pg)
            results.append(('explicit MyGO persists after reload', s['look'] == 'mygo' and s['skin'] == 'mygo', s))

            # 截图工具/显式写在 xz-skin，但还没有迁移标记
            await set_storage(pg, {'skin': 'mujica', 'mig': '', 'choice': '1', 'lock': ''})
            await settle(pg)
            s = await state(pg)
            results.append(('explicit choice without migration flag is respected', s['look'] == 'mujica' and s['skin'] == 'mujica' and s['mig'] == '1', s))

            # 锁定 Mujica 是显式选择，迁移保留
            await set_storage(pg, {'skin': 'mujica', 'mig': '', 'choice': '', 'lock': '1'})
            await settle(pg)
            s = await state(pg)
            results.append(('locked legacy Mujica is respected', s['look'] == 'mujica' and s['skin'] == 'mujica' and s['mig'] == '1', s))

            # 清空后默认 MyGO
            await set_storage(pg, {'skin': '', 'mig': '', 'choice': '', 'lock': ''})
            await settle(pg)
            s = await state(pg)
            results.append(('no stored skin defaults to MyGO', s['look'] == 'mygo' and s['skin'] == 'mygo', s))
        except Exception as e:
            results.append(('EXCEPTION', False, repr(e)))
        finally:
            await b.close()
            try:
                srv.stop()
            except Exception:
                pass
    ok = all(r[1] for r in results)
    for name, passed, detail in results:
        print(('PASS ' if passed else 'FAIL ') + name + ' | ' + json.dumps(detail, ensure_ascii=False))
    print('SKIN CHECK:', 'PASS' if ok else 'FAIL', '| page errors:', len(errs))
    if errs:
        print(errs[:3])
    sys.exit(0 if ok and not errs else 1)


if __name__ == '__main__':
    asyncio.run(main())
