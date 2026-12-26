# -*- coding: utf-8 -*-
"""v64 结构冒烟：懒加载分块（音乐/放映厅/英语/爱素）+ 命名空间 + 深链直达 + 资源统计
运行：/opt/python3.12/bin/python3 tools/pw_v64_smoke.py
"""
import asyncio, os, sys, json, time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *

CHROME = os.environ.get('XZ_CHROME') or ('/usr/local/bin/chromium' if os.path.exists('/usr/local/bin/chromium') else None)
PASS, FAIL = [], []


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS ' if ok else 'FAIL ') + name + ((' | ' + str(detail)) if detail != '' else ''), flush=True)


async def main():
    from playwright.async_api import async_playwright
    serve_root = '/tmp/xz64_serve'
    prepare_serve(serve_root)
    srv, port = serve_dir(serve_root)
    base = 'http://127.0.0.1:%d/' % port
    db = FakeDB()
    os.makedirs(SHOTS, exist_ok=True)

    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True,
                                    args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
        handler = rest_route_handler(db)
        ctx, pg, errs = await boot_user(b, base, '00000000-0000-4000-8000-000000000001', '测试员', 'admin', handler)
        reqs = []
        pg.on('request', lambda r: reqs.append(r.url))

        boot = await pg.evaluate("() => ({ui:document.documentElement.getAttribute('data-xz-ui'), v64:!!window.__xzV64, v63:!!window.__xzV63, mod:!!(window.XZMod && window.XZ && XZ.mod), ns:Object.keys(window.XZ||{}), patch:(XZPatch.list||[]).map(p=>p.name).join(',')})")
        chk('启动：ui=64 / __xzV64 / XZ.mod 命名空间 / XZPatch 含 ui64', boot['ui'] in ('64', '65') and boot['v64'] and boot['mod'] and 'ui64' in boot['patch'], boot)

        home = await pg.evaluate("() => ({main:(document.getElementById('main')||{}).innerHTML||'', liveCard:!!document.getElementById('homeLiveCard')})")
        chk('首页首屏渲染正常（未等任何懒加载块）', len(home['main']) > 2000 and home['liveCard'], {'len': len(home['main'])})
        await pg.screenshot(path=os.path.join(SHOTS, 'v64_home.png'))

        # 空闲预取 av：等 av 加载完
        try:
            await pg.wait_for_function("() => window.XZMod && XZMod.isLoaded('av')", timeout=15000)
            ok_av = True
        except Exception:
            ok_av = False
        av = await pg.evaluate("() => ({av:XZMod.isLoaded('av'), en:XZMod.isLoaded('english'), stat:XZMod.STAT})")
        chk('登录后空闲自动预取影音块（av 已加载；english 不预取）', ok_av and av['av'] and not av['en'], av)

        # 进入音乐
        await pg.evaluate("() => { goTab('music'); }")
        try:
            await pg.wait_for_function("() => !!document.getElementById('muQ2')", timeout=15000)
            ok_m = True
        except Exception:
            ok_m = False
        mus = await pg.evaluate("() => ({q:!!document.getElementById('muQ2'), v63:!!(window.__xzV63 && __xzV63.ver===63), ktv:!!(window.__xzV63 && __xzV63.ktvMusic), ui:document.documentElement.getAttribute('data-xz-ui'), len:(document.getElementById('main')||{}).innerText.length})")
        # v70.1 回归：点歌后切走再回音乐页，#muQ2 被重建成空容器时也必须立刻重画队列
        re = {}
        try:
            await pg.evaluate("(it) => window.muAdd(it)", {'kind': 'url', 'url': base + 'audio/long.wav', 't': '重进回归', 'a': '测试', 'art': ''})
            await pg.wait_for_function("() => (muQ||[]).length >= 1 && /重进回归/.test((document.getElementById('muQ2')||{}).innerText||'')", timeout=12000)
            await pg.evaluate("() => { goTab('home'); }")
            await pg.wait_for_timeout(400)
            await pg.evaluate("() => { goTab('music'); }")
            await pg.wait_for_function("() => !!document.getElementById('muQ2')", timeout=15000)
            await pg.wait_for_timeout(1800)
            re = await pg.evaluate("() => ({ q:(muQ||[]).length, txt:(document.getElementById('muQ2')||{}).innerText||'' })")
            re_ok = re['q'] >= 1 and '重进回归' in re['txt']
        except Exception:
            re_ok = False
        chk('音乐 tab：懒加载块生效后渲染点歌台（muQ2 在 / __xzV63 KTV 规则可用）+ 点歌重进仍显示', ok_m and mus['q'] and mus['v63'] and mus['ktv'] and mus['len'] > 50 and re_ok, {'mus': mus, 're': re})

        # 进入放映厅
        await pg.evaluate("() => { goTab('cinema'); }")
        try:
            await pg.wait_for_function("() => !!document.getElementById('ciQ') && typeof ciList !== 'undefined'", timeout=12000)
            ok_c = True
        except Exception:
            ok_c = False
        cin = await pg.evaluate("() => ({q:!!document.getElementById('ciQ'), list:typeof ciList!=='undefined', hint:!!document.getElementById('xz63CiHint') || !!document.querySelector('.v63-ci-row'), len:(document.getElementById('main')||{}).innerText.length})")
        chk('放映厅 tab：B 站播放引擎 + 片单 + KTV 规则渲染', ok_c and cin['q'] and cin['list'] and cin['len'] > 50, cin)
        await pg.screenshot(path=os.path.join(SHOTS, 'v64_cinema.png'))

        # 进入英语：这时候才应该第一次请求 tab-english.js
        en_reqs_before = [u for u in reqs if 'tab-english.js' in u]
        await pg.evaluate("() => { goTab('english'); }")
        try:
            await pg.wait_for_function("() => XZMod.isLoaded('english') && (document.getElementById('main')||{}).innerText.length > 80", timeout=15000)
            ok_e = True
        except Exception:
            ok_e = False
        await pg.wait_for_timeout(1200)
        en = await pg.evaluate("() => ({en:XZMod.isLoaded('english'), data:!!window.__xzEnDataReady, txt:(document.getElementById('main')||{}).innerText.slice(0,60).replace(/\\s+/g,' '), v61:!!window.__xzV61, hlf:typeof enHlWord, ky:typeof window.drawEnKyBook, inst:!!(window.__xz62InstallKyBook && window.__xz62InstallKyBook.done)})")
        en_reqs_after = [u for u in reqs if 'tab-english.js' in u]
        chk('英语 tab：首次进入才下载 tab-english.js，且渲染出英语角', ok_e and en['en'] and en['txt'] and len(en_reqs_before) == 0 and len(en_reqs_after) >= 1, {'en': en, 'reqBefore': len(en_reqs_before), 'reqAfter': len(en_reqs_after)})
        chk('英语块：v62 单词本增强已在块加载后装上（__xz62InstallKyBook.done）', en['inst'], en['inst'])
        await pg.screenshot(path=os.path.join(SHOTS, 'v64_english.png'))

        # 爱素文区（同一个 english 块）
        await pg.evaluate("() => { goTab('ansy'); }")
        await pg.wait_for_timeout(700)
        an = await pg.evaluate("() => ({tab:tab, len:(document.getElementById('main')||{}).innerText.length, has:typeof renderAnsy==='function'})")
        chk('爱素文区：复用英语块，正常渲染', an['tab'] == 'ansy' and an['len'] > 50, an)

        # 其它 tab 回归（album / anime / rating / topics / wall / feed / members / musiclib / musicroom / cinelib / cinefav）
        tabs = ['album', 'anime', 'rating', 'topics', 'wall', 'feed', 'members', 'music', 'musiclib', 'musicrank', 'musicroom', 'cinema', 'cinelib', 'cinefav', 'english', 'home']
        bad = []
        for k in tabs:
            await pg.evaluate("(k) => { goTab(k); }", k)
            await pg.wait_for_timeout(420)
            r = await pg.evaluate("() => ({tab:tab, n:(document.getElementById('main')||{}).innerText.replace(/\\s+/g,'').length, load:!!document.querySelector('.xz64-load')})")
            if r['tab'] != k or r['n'] < 10 or r['load']:
                bad.append((k, r))
        chk('16 个 tab 逐个切换都渲染出内容、无卡在加载占位', not bad, bad)

        # 深链直达：#music 直接打开
        ctx2 = await b.new_context(viewport={'width': 1360, 'height': 880}, locale='zh-CN')
        pg2 = await ctx2.new_page()
        errs2 = []
        pg2.on('pageerror', lambda e: errs2.append(str(e)[:160]))
        await pg2.route('**/rest/v1/**', handler)
        try:
            await pg2.route_web_socket('**/realtime/**', lambda ws: None)
        except Exception:
            pass
        for pat in ['**/bgmimg.sakuraspark.fun/**', '**/api.qijieya.cn/**', '**/miaoda.feishu.cn/**', '**/aka.doubaocdn.com/**', '**/s4.anilist.co/**', '**/dict.youdao.com/**']:
            await pg2.route(pat, lambda route: route.abort())
        await pg2.goto(base + 'index.html#music', wait_until='domcontentloaded', timeout=60000)
        await pg2.wait_for_function('() => !!(window.__xzV64)', timeout=30000)
        await pg2.evaluate(SKIP_JS)
        try:
            await pg2.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
        except Exception:
            pass
        # 模拟真实登录后的 loadMe()：me 注入 → xzInitHistory() 读 hash → renderApp()
        await pg2.evaluate("(u) => { me = { id: u.id, username: u.name, role: u.role || 'member', status: 'approved', bio: '', fav: '' }; try{ photos = []; }catch(e){} xzInitHistory(); renderApp(); }", {'id': '00000000-0000-4000-8000-000000000001', 'name': '测试员', 'role': 'admin'})
        try:
            await pg2.wait_for_function("() => !!document.getElementById('muQ2')", timeout=15000)
            deep_ok = True
        except Exception:
            deep_ok = False
        deep = await pg2.evaluate("() => ({tab:tab, q:!!document.getElementById('muQ2'), av:XZMod.isLoaded('av')})")
        chk('深链 #music 直达：boot 时先占位、块加载完自动进点歌台', deep_ok and deep['tab'] == 'music' and deep['q'], deep)
        chk('深链上下文 0 个页面 JS 报错', len(errs2) == 0, errs2[:3])
        await ctx2.close()

        # 首屏资源统计（transferSize）
        res = await pg.evaluate("""() => {
          const es = performance.getEntriesByType('resource') || [];
          const sum = f => es.filter(f).reduce((a, e) => a + (e.transferSize || e.encodedBodySize || 0), 0);
          return {n: es.length, total: sum(() => true), chunks: es.filter(e => /tab-/.test(e.name)).map(e => [e.name.split('/').pop().split('?')[0], e.encodedBodySize || 0])};
        }""")
        print('  resources:', json.dumps(res, ensure_ascii=False)[:500])

        own = [e for e in errs if 'hdslb' not in e and 'bilibili' not in e]
        chk('主上下文 0 个 soyorin 自身 JS 报错', len(own) == 0, own[:3])

        await ctx.close()
        await b.close()

    print('\n==== v64 结构冒烟：PASS %d / FAIL %d ====' % (len(PASS), len(FAIL)))
    if FAIL:
        print('FAILED:', FAIL)
        sys.exit(1)


asyncio.run(main())