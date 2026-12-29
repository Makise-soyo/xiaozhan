# -*- coding: utf-8 -*-
"""v64 回归 · 手机端（390x844）冒烟：懒加载块 + 点歌台 KTV 排队/顶歌/置顶按钮 & 放映厅卡片 & PWA 入口在窄屏的布局与可用性"""
import asyncio, os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *

async def main():
    from playwright.async_api import async_playwright
    root = '/tmp/xz64_serve'; prepare_serve(root); srv, port = serve_dir(root)
    base = 'http://127.0.0.1:%d/' % port
    db = FakeDB()
    ok_all = True
    def chk(name, ok, detail=''):
        nonlocal ok_all
        ok_all = ok_all and bool(ok)
        print(('PASS ' if ok else 'FAIL ') + name + ((' | ' + str(detail)) if detail != '' else ''), flush=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True,
            args=['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required','--mute-audio'])
        handler = rest_route_handler(db)
        ctx1, pg1, errs1 = await boot_user(b, base, '00000000-0000-4000-8000-000000000001', '用户1', 'admin', handler, mobile=True)
        ctx2, pg2, errs2 = await boot_user(b, base, '00000000-0000-4000-8000-000000000002', '用户2', 'member', handler, mobile=True)
        for pg in (pg1, pg2):
            await pg.wait_for_function("() => !!window.__xzV63", timeout=30000)
        await pg2.evaluate("() => goTab('music')")
        await pg1.evaluate("() => goTab('music')")
        await pg1.wait_for_timeout(1000)
        await pg1.evaluate("(it) => window.muAdd(it)", {'kind':'url','url':base+'audio/long.wav','t':'歌A','a':'测试','art':''})
        await pg1.wait_for_timeout(900)
        for nm in ('歌B', '歌C'):
            await pg2.evaluate("(it) => window.muAdd(it)", {'kind':'url','url':base+'audio/short.wav','t':nm,'a':'测试','art':''})
            await pg2.wait_for_timeout(250)
        try:
            await pg1.wait_for_function("() => (muQ||[]).length === 3", timeout=9000)
        except Exception:
            pass
        await pg1.wait_for_timeout(300)
        q1 = await pg1.evaluate("""() => ({ names: (muQ||[]).map(x=>x.t), now: document.querySelector('#muQ2 .v63-now .mu-t b') ? document.querySelector('#muQ2 .v63-now .mu-t b').textContent : '', hint: !!document.querySelector('#muQ2 .v63-ktv-hint'), btns: document.querySelectorAll('#muQ2 .v63-qbtn').length, sw: document.documentElement.scrollWidth, iw: window.innerWidth })""")
        chk('手机端 390px：歌A 在播、歌B/歌C 排队、KTV 提示 + 每行按钮可见、无横向滚动', q1['names'] == ['歌A','歌B','歌C'] and '歌A' in q1['now'] and q1['hint'] and q1['btns'] >= 6 and q1['sw'] <= q1['iw'] + 1, q1)
        await pg1.screenshot(path=os.path.join(SHOTS, 'v64_mobile_music.png'))
        # 手机上点「⬆ 顶歌」歌C
        await pg1.evaluate("() => { const x = muQ.find(v => v.t === '歌C'); if (x) window.__xzV63.api.bump(String(x._reqId)); }")
        await pg1.wait_for_timeout(500)
        q2 = await pg1.evaluate("() => ({ now: document.querySelector('#muQ2 .v63-now .mu-t b') ? document.querySelector('#muQ2 .v63-now .mu-t b').textContent.replace(/(?:▶ *)?正在播放/g,'').trim() : '', rows: [...document.querySelectorAll('#muQ2 .v63-q:not(.v63-now) .mu-t b')].map(b => b.textContent.replace(/(?:📌 *)?置顶|(?:⬆ *)?顶歌位 · 下一首|(?:▶ *)?正在播放/g,'').trim()), bumps: document.querySelectorAll('#muQ2 .v63-q.is-bump').length, sw: document.documentElement.scrollWidth, iw: window.innerWidth })")
        # v74：顶歌 = 立刻顶掉正在放的歌开播被点的歌；被顶下来的歌A排到队列第一位（徽标：被顶下来 · 下一位）
        chk('手机端顶歌《歌C》：立刻开播歌C、被顶的《歌A》排第一带徽标、无横向滚动', q2['now'] == '歌C' and q2['rows'] == ['歌A被顶下来 · 下一位','歌B'] and q2['bumps'] == 1 and q2['sw'] <= q2['iw'] + 1, q2)
        await pg1.screenshot(path=os.path.join(SHOTS, 'v64_mobile_music_bump.png'))
        # 放映厅
        for pg in (pg1, pg2):
            await pg.evaluate("() => goTab('cinema')")
        await pg1.wait_for_timeout(1200)
        for bv, t in [('BV1xz63f1','片1'),('BV1xz63f2','片2')]:
            await pg1.evaluate("(it) => ciAddToList(it, {silent:true})", {'bv':bv,'page':1,'t':t,'a':'UP','cover':'','dur':600})
            await pg1.wait_for_timeout(150)
        await pg1.wait_for_timeout(700)
        c1 = await pg1.evaluate("""() => ({ cards: document.querySelectorAll('#ciLobbyList .ci-card').length, bump: document.querySelectorAll('#ciLobbyList [data-xz63-ci-bump]').length, pin: document.querySelectorAll('#ciLobbyList [data-xz63-ci-pin]').length, hint: !!document.getElementById('xz63CiHint'), sw: document.documentElement.scrollWidth, iw: window.innerWidth })""")
        chk('手机端片单：2 张卡 + 顶歌/置顶按钮 + 规则提示 + 无横向滚动', c1['cards'] == 2 and c1['bump'] == 2 and c1['pin'] == 2 and c1['hint'] and c1['sw'] <= c1['iw'] + 1, c1)
        await pg1.screenshot(path=os.path.join(SHOTS, 'v64_mobile_cinema.png'))
        # 手机端 PWA：顶栏 📲 入口 + 首页提示条（注入可安装事件后）不撑破布局
        await pg1.evaluate("() => { goTab('home'); window.dispatchEvent(new Event('beforeinstallprompt', { cancelable: true })); }")
        await pg1.wait_for_timeout(700)
        pwa = await pg1.evaluate("""() => { const b = document.getElementById('xz64InstallBtn'), bar = document.getElementById('xz64InstallBar'); return { btn: !!(b && getComputedStyle(b).display !== 'none'), bar: !!bar, barW: bar ? Math.round(bar.getBoundingClientRect().width) : 0, sw: document.documentElement.scrollWidth, iw: window.innerWidth }; }""")
        chk('手机端 PWA 入口：顶栏按钮让位隐藏（不挤爆顶栏）+ 首页装到桌面提示条出现、无横向滚动', (not pwa['btn']) and pwa['bar'] and pwa['barW'] > 100 and pwa['sw'] <= pwa['iw'] + 1, pwa)
        await pg1.screenshot(path=os.path.join(SHOTS, 'v64_mobile_home_pwa.png'))
        errs = [e for e in (errs1 + errs2) if (e.split(' @@ ')[0].strip() not in ('Object','U')) and 'hdslb' not in e and 'bilibili' not in e]
        chk('手机端 2 个上下文 0 个站内 JS 报错', len(errs) == 0, errs[:3])
        await b.close()
    srv.shutdown()
    print('MOBILE', 'ALL PASS' if ok_all else 'HAS FAIL')
    return 0 if ok_all else 1

sys.exit(asyncio.run(main()))
