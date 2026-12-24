# -*- coding: utf-8 -*-
"""v63 线上只读实测（线上 makise-soyo.github.io/xiaozhan）：ui=63 & __xzV63；点歌台 KTV 提示 + 队列行按钮；
放映厅片单 KTV 卡片按钮；全程不写线上库（只读：不点赞歌/点播/顶歌/置顶）。"""
import asyncio, os, sys, json
OUT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '_shots'))
CHROME = '/usr/local/bin/chromium'
LIVE = 'https://makise-soyo.github.io/xiaozhan/'
FAKE_ME = """() => { me = {id:'00000000-0000-4000-8000-000000000001', username:'测试员', role:'admin', status:'approved', bio:'', fav:''}; try{ photos=[]; }catch(e){} renderApp(); return 'ok'; }"""
SKIP = """() => { try{ document.querySelectorAll('.mj-intro-skip').forEach(b => b.click()); }catch(e){} }
"""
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
        errs, popups = [], []
        def onerr(e):
            st = ' | '.join((getattr(e, 'stack', '') or '').split('\n')[:2])
            errs.append((str(e)[:120] + ' :: ' + st[:200]))
        pg.on('pageerror', onerr)
        pg.on('dialog', lambda d: asyncio.ensure_future(d.dismiss()))
        try:
            await pg.route_web_socket('**/realtime/**', lambda ws: None)
        except Exception:
            pass
        await pg.goto(LIVE + 'index.html', wait_until='domcontentloaded', timeout=60000)
        await pg.wait_for_function('() => !!window.__xzV63', timeout=40000)
        boot = await pg.evaluate("""() => ({ ui: document.documentElement.getAttribute('data-xz-ui'), min: document.documentElement.getAttribute('data-xz-min'),
          v63: !!window.__xzV63, patch: (XZPatch.list || []).map(p => p.name).join(','), ver: window.__xzV63 && window.__xzV63.ver,
          ks: !!(window.__xzV63 && window.__xzV63.api), size: document.documentElement.outerHTML.length })""")
        chk('线上启动：data-xz-ui=63 & data-xz-min=1 & window.__xzV63（ver=63 + api）& 补丁链含 ui63',
            boot['ui'] == '63' and boot['min'] == '1' and boot['v63'] and boot['ver'] == 63 and boot['ks'] and 'ui63' in boot['patch'], boot)

        await pg.evaluate(SKIP)
        await pg.wait_for_timeout(400)
        try:
            await pg.wait_for_function("() => typeof sb !== 'undefined' && !!sb", timeout=20000)
        except Exception as _e:
            print('   [note] sb not ready:', str(_e)[:80])
        await pg.evaluate(FAKE_ME)
        await pg.wait_for_timeout(1000)
        await pg.evaluate(SKIP)
        await pg.evaluate(HIDE)

        # 音乐页（只读）：KTV 提示 + 正在播/队列行按钮或空态
        await pg.evaluate("() => goTab('music')")
        await pg.wait_for_timeout(2200)
        m = await pg.evaluate("""() => ({ tab: tab, hint: !!document.querySelector('#muQ2 .v63-ktv-hint'), hintText: (document.querySelector('#muQ2 .v63-ktv-hint') || {}).textContent || '',
          nowRow: document.querySelectorAll('#muQ2 .v63-now').length, rows: document.querySelectorAll('#muQ2 .v63-q:not(.v63-now)').length,
          qbtns: document.querySelectorAll('#muQ2 .v63-qbtn').length, empty: (document.querySelector('#muQ2') || {innerText:''}).innerText.slice(0, 60),
          hintCi: !!document.getElementById('xz63CiHint') })""")
        chk('线上音乐页：点歌台渲染 KTV 规则提示（.v63-ktv-hint）', m['hint'] and 'KTV' in m['hintText'] and '顶歌' in m['hintText'], {'hint': m['hint'], 'text': m['hintText'][:60], 'rows': m['rows'], 'qbtns': m['qbtns']})
        await pg.screenshot(path=os.path.join(OUT, 'v63_live_music.png'))

        # 放映厅（只读）：规则提示 + 片单卡片按钮
        await pg.evaluate("() => goTab('cinema')")
        await pg.wait_for_timeout(2500)
        c = await pg.evaluate("""() => ({ hint: !!document.getElementById('xz63CiHint'), cards: document.querySelectorAll('#ciLobbyList .ci-card').length,
          bump: document.querySelectorAll('#ciLobbyList .ci-card [data-xz63-ci-bump]').length, pin: document.querySelectorAll('#ciLobbyList .ci-card [data-xz63-ci-pin]').length,
          play: [...document.querySelectorAll('#ciLobbyList .ci-card .ci-play-item')].map(b => b.textContent.trim()).slice(0, 6) })""")
        chk('线上放映厅：KTV 规则提示 + 片单卡片（▶ 点播 / ⬆ 顶歌 / 📌 置顶）按新规则渲染',
            c['hint'] and (c['cards'] == 0 or (c['bump'] == c['cards'] and c['pin'] == c['cards'] and all(('点播' in t or '放映' in t) for t in c['play']))), c)
        await pg.screenshot(path=os.path.join(OUT, 'v63_live_cinema.png'))

        own = [e for e in errs if not any(k in e for k in ('hdslb', 'bilibili', 'bilivideo'))]
        chk('线上全程 0 个 soyorin 自身 pageerror', len(own) == 0, own[:4])
        await b.close()
    print('\n==== v63 线上实测：PASS %d / FAIL %d ====' % (len(res['pass']), len(res['fail'])), flush=True)
    if res['fail']:
        print('FAILED:', res['fail'], flush=True)
    return 0 if not res['fail'] else 1

sys.exit(asyncio.run(main()))
