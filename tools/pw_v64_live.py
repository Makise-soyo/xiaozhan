# -*- coding: utf-8 -*-
"""v64 线上只读实测（线上 makise-soyo.github.io/xiaozhan）：
   · 首屏拿到 v64 内联层（ui=64 / __xzV64 / __xzV64b / XZ.mod / XZ.pwa / XZ.notify），manifest + SW + 图标 200
   · 懒加载块：进音乐 / 放映厅 / 英语才下 data/tab-*.js，渲染正常；KTV 规则还在
   · SW 注册成功；离线壳缓存里有 index.html / tab-*.js（只读，不写线上库）
"""
import asyncio, os, sys, json
OUT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '_shots'))
CHROME = os.environ.get('XZ_CHROME') or ('/usr/local/bin/chromium' if os.path.exists('/usr/local/bin/chromium') else None)
LIVE = 'https://makise-soyo.github.io/xiaozhan/'
FAKE_ME = """() => { me = {id:'00000000-0000-4000-8000-000000000001', username:'测试员', role:'admin', status:'approved', bio:'', fav:''}; try{ photos=[]; }catch(e){} renderApp(); return 'ok'; }"""
SKIP = """() => { try{ document.querySelectorAll('.mj-intro-skip').forEach(b => b.click()); }catch(e){} try{ if (typeof xzGuideClose === 'function') xzGuideClose(); }catch(e){} }"""
HIDE = """() => { const st=document.createElement('style'); st.textContent='.mu-stage,.xz-home-bar,.xz-guide-mask{display:none!important}'; document.head.appendChild(st); }"""


async def main():
    from playwright.async_api import async_playwright
    os.makedirs(OUT, exist_ok=True)
    res = {'pass': [], 'fail': []}

    def chk(name, ok, detail=''):
        (res['pass'] if ok else res['fail']).append(name)
        print(('PASS ' if ok else 'FAIL ') + name + (' | ' + str(detail) if detail != '' else ''), flush=True)

    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True, args=['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--mute-audio'])
        ctx = await b.new_context(viewport={'width': 1400, 'height': 900}, locale='zh-CN')
        pg = await ctx.new_page()
        errs = []
        reqs = []
        pg.on('request', lambda r: reqs.append(r.url))
        pg.on('pageerror', lambda e: errs.append((str(e)[:140] + ' :: ' + ' | '.join((getattr(e, 'stack', '') or '').split('\n')[:2])[:220])))
        pg.on('dialog', lambda d: asyncio.ensure_future(d.dismiss()))
        try:
            await pg.route_web_socket('**/realtime/**', lambda ws: None)
        except Exception:
            pass
        await pg.goto(LIVE + 'index.html?cb=%d' % int(asyncio.get_event_loop().time() * 1000), wait_until='domcontentloaded', timeout=60000)
        await pg.wait_for_function('() => !!window.__xzV64', timeout=40000)
        boot = await pg.evaluate("""() => ({ ui: document.documentElement.getAttribute('data-xz-ui'), v64: !!window.__xzV64, v64b: !!window.__xzV64b,
          v65: !!(window.__xzV65 && window.__xzV65.core && window.__xzV65.rt), core: !!(window.XZ && XZ.core && XZ.core.esc && XZ.core.toast && XZ.core.state && typeof XZ.core.notify === 'function'),
          rt: !!(window.XZ && XZ.notify && XZ.notify.rt && typeof XZ.notify.rt.state === 'string'),
          mod: !!(window.XZ && XZ.mod), pwa: !!(window.XZ && XZ.pwa), nt: !!(window.XZ && XZ.notify), v63: !!window.__xzV63,
          patch: (XZPatch.list || []).map(x => x.name).join(','), man: (document.querySelector('link[rel="manifest"]') || {}).getAttribute ? document.querySelector('link[rel="manifest"]').getAttribute('href') : '',
          chunks: XZ.mod ? Object.keys(XZ.mod.FILES) : [], size: document.documentElement.outerHTML.length })""")
        chk('线上首屏：ui=64/65 / __xzV64 + __xzV64b / XZ.mod+pwa+notify / manifest 已挂 / 此时还没有 __xzV63（块未加载）',
            boot['ui'] in ('64', '65') and boot['v64'] and boot['v64b'] and boot['mod'] and boot['pwa'] and boot['nt'] and boot['man'] == 'manifest.webmanifest' and 'ui64' in boot['patch'] and 'pwa64' in boot['patch'] and not boot['v63'],
            boot)
        chk('线上 v65 内核：XZ.core（esc/toast/state/notify）+ __xzV65.core/rt + XZ.notify.rt（Realtime 入口）',
            boot['v65'] and boot['core'] and boot['rt'] and 'core65' in boot['patch'] and 'rt65' in boot['patch'],
            {'v65': boot['v65'], 'core': boot['core'], 'rt': boot['rt'], 'patch': boot['patch']})

        # 静态资源（manifest / sw / 图标）线上可访问（页面上下文请求：GitHub Pages 偶发 503，重试一次）
        st = {}
        for f in ('manifest.webmanifest', 'sw.js', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png'):
            for attempt in range(3):
                try:
                    r = await ctx.request.get(LIVE + f + '?cb=%d' % (hash(f) & 0xffff), timeout=20000)
                    st[f] = (r.status, len(await r.body()))
                    if r.status == 200:
                        break
                except Exception as e:
                    st[f] = ('ERR', str(e)[:40])
                await asyncio.sleep(0.8)
        chk('线上 manifest / sw.js / 5 个图标 全部 200 且非空', all(isinstance(v[0], int) and v[0] == 200 and v[1] > 500 for v in st.values()), st)

        # SW 注册（线上 https → 可注册）；等 ready
        sw_ok = False
        try:
            await pg.wait_for_function("() => navigator.serviceWorker && navigator.serviceWorker.ready && !!(window.XZ && XZ.pwa && XZ.pwa.registered())", timeout=20000)
            sw_ok = True
        except Exception:
            pass
        sw = await pg.evaluate("() => ({ reg: !!(XZ.pwa && XZ.pwa.registered()), err: (XZ.pwa && XZ.pwa.state.err) || '', ready: !!navigator.serviceWorker })")
        chk('线上 SW 注册成功（XZ.pwa.registered / 无报错）', sw_ok and sw['reg'] and not sw['err'], sw)

        # 注入假登录态 → 首页
        await pg.evaluate(SKIP)
        await pg.wait_for_timeout(400)
        try:
            await pg.wait_for_function("() => typeof sb !== 'undefined' && !!sb", timeout=20000)
        except Exception as _e:
            print('   [note] sb not ready:', str(_e)[:80])
        await pg.evaluate(FAKE_ME)
        await pg.wait_for_timeout(1600)
        nt65 = await pg.evaluate("() => ({ rt: XZ.notify.rt && XZ.notify.rt.state, mode: XZ.notify.mode(), pollMs: XZ.notify.state.pollMs, rtRows: XZ.notify.state.rtRows })")
        chk('线上通知：假登录后进入 Realtime 连接流程（state 合法 / 失败自动回落 poll 40s 轮询，不抛错）',
            nt65['rt'] in ('connecting', 'subscribed', 'error', 'off') and nt65['mode'] in ('realtime', 'poll') and (nt65['pollMs'] in (40000, 120000)),
            nt65)
        await pg.evaluate(SKIP)
        await pg.evaluate(HIDE)
        # 空闲预取 av（登录后 requestIdleCallback）
        try:
            await pg.wait_for_function("() => XZMod.isLoaded('av')", timeout=20000)
            av_ok = True
        except Exception:
            av_ok = False
        av = await pg.evaluate("() => ({ av: XZMod.isLoaded('av'), en: XZMod.isLoaded('english'), stat: XZMod.STAT })")
        chk('登录后空闲自动预取 av 组（tab-music/cinema/v63 拉取 + 执行），english 还没有', av_ok and av['av'] and not av['en'], av)
        await pg.screenshot(path=os.path.join(OUT, 'v64_live_home.png'))

        # 音乐（只读）
        await pg.evaluate("() => goTab('music')")
        await pg.wait_for_timeout(2500)
        m = await pg.evaluate("""() => ({ tab: tab, q: !!document.getElementById('muQ2'), hint: !!document.querySelector('#muQ2 .v63-ktv-hint'),
          hintText: (document.querySelector('#muQ2 .v63-ktv-hint') || {}).textContent || '', v63: !!(window.__xzV63 && window.__xzV63.ver === 63),
          rows: document.querySelectorAll('#muQ2 .v63-q').length, ui: document.documentElement.getAttribute('data-xz-ui') })""")
        chk('线上音乐：懒加载块生效 → 点歌台 + KTV 规则 + __xzV63；data-xz-ui 仍是 64', m['q'] and m['hint'] and '顶歌' in m['hintText'] and m['v63'] and m['ui'] in ('64', '65'), {k: m[k] for k in ('q', 'hint', 'v63', 'rows', 'ui')})
        await pg.screenshot(path=os.path.join(OUT, 'v64_live_music.png'))

        # 放映厅（只读）
        await pg.evaluate("() => goTab('cinema')")
        await pg.wait_for_timeout(2500)
        c = await pg.evaluate("""() => ({ q: !!document.getElementById('ciQ'), hint: !!document.getElementById('xz63CiHint'), list: typeof ciList !== 'undefined',
          cards: document.querySelectorAll('#ciLobbyList .ci-card').length, bump: document.querySelectorAll('#ciLobbyList .ci-card [data-xz63-ci-bump]').length })""")
        chk('线上放映厅：KTV 规则提示 + 片单卡片带 ⬆顶歌 按钮', c['q'] and c['hint'] and c['list'] and (c['cards'] == 0 or c['bump'] == c['cards']), c)

        # 英语（首次进才拉 tab-english.js）
        en_before = len([u for u in reqs if 'tab-english.js' in u])
        await pg.evaluate("() => goTab('english')")
        try:
            await pg.wait_for_function("() => XZMod.isLoaded('english') && (document.getElementById('main') || {innerText: ''}).innerText.length > 80", timeout=20000)
            en_ok = True
        except Exception:
            en_ok = False
        en_after = len([u for u in reqs if 'tab-english.js' in u])
        chk('线上英语角：进入前 0 次请求 tab-english.js，进入后 1 次且渲染出来', en_ok and en_before == 0 and en_after == 1, {'before': en_before, 'after': en_after})
        await pg.wait_for_timeout(1500)
        await pg.evaluate("() => { goTab('home'); }")
        await pg.wait_for_timeout(1800)
        try:
            await pg.wait_for_function("async () => { const ks = await caches.keys(); for (const k of ks) { if (k.indexOf('xz-sw-') === 0) { const c = await caches.open(k); const m = await c.match('./index.html', { ignoreSearch: true }); if (m) return true; } } return false; }", timeout=8000)
        except Exception:
            pass
        cache = await pg.evaluate("""async () => { const keys = await caches.keys(); const out = {}; for (const k of keys) { const c = await caches.open(k); out[k] = (await c.keys()).map(r => new URL(r.url).pathname.split('/').pop()); } return out; }""")
        anyc = {k: v for k, v in cache.items() if k.startswith('xz-sw-')}
        names = []
        for v in anyc.values():
            names += v
        chk('线上 SW 缓存回填：index.html + tab-music/cinema/v63/english.js 都在缓存里',
            'index.html' in names and 'tab-music.js' in names and 'tab-cinema.js' in names and 'tab-v63.js' in names and 'tab-english.js' in names,
            {'keys': list(anyc.keys()), 'names': names})

        own = [e for e in errs if not any(k in e for k in ('hdslb', 'bilibili', 'bilivideo', 'Request Error'))]
        chk('线上全程 0 个 soyorin 自身 pageerror', len(own) == 0, own[:4])
        await b.close()
    print('\n==== v64 线上实测：PASS %d / FAIL %d ====' % (len(res['pass']), len(res['fail'])), flush=True)
    if res['fail']:
        print('FAILED:', res['fail'], flush=True)
    return 0 if not res['fail'] else 1

sys.exit(asyncio.run(main()))