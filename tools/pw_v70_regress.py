# -*- coding: utf-8 -*-
"""v70.7–v70.9 回归（并入 CI）：删片单 / 结束放映 写入失败时的兜底 + 空闲轮询降频 + 新版本提示条。

覆盖 12 项（全部走本地假后端 tools/xz64_fake.py，不碰线上）：
  1-2. del-own       删自己的片单条目：直接硬删行成功、不写删除标记、提示「已从片单移除」、0 报错
  3-4. del-foreign   RLS 不让删别人的行：回退写 xz_cinema_del 标记（收藏同理写 xz_cinema_favdel）
  5.   del-deny      删除与写标记都被拒：条目还原 + 带错误码（42501）的失败提示
  6.   end-ok        结束放映正常：舞台关闭、刷新不复活、不报错
  7-8. end-deny-stop 「stop」写入被服务器拒绝：弹「结束没写进服务器…」，刷新后同一场也不再被轮询拉回来
  9.   poll-cadence  活跃 1.5s 一拍 / 空闲 3s 一拍 / 页面隐藏时不轮询
  10-12. update-bar  新版本提示条：初始不显示 / 弹出「有新版本 · 点此刷新」/ ✕ 可关掉 / 点刷新真的刷新

用法：python3 tools/pw_v70_regress.py   （PASS n / FAIL 0 时退出码 0）
"""
import asyncio, os, sys, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xz64_fake as F
from playwright.async_api import async_playwright

ME = '00000000-0000-4000-8000-000000000001'
OTHER = '00000000-0000-4000-8000-000000000002'
SERVE = '/tmp/xz_regress70'
PASS, FAIL = [], []


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS' if ok else 'FAIL'), name, '' if ok else (':: ' + str(detail)[:300]), flush=True)


def seed_item(db, kind, uid, bv, name=None):
    item = {'bv': bv, 'page': 1, 't': name or ('测试视频' + bv), 'a': '哔哩哔哩', 'cover': '', 'dur': 120,
            'by': '测试员', 'uid': uid, 'at': int(time.time() * 1000) - 1000}
    db.rows.append({'id': db.seq['requests'] + 1, 'user_id': uid, 'kind': kind,
                    'body': json.dumps(item, ensure_ascii=False), 'status': 'open', 'created_at': time.time()})
    db.seq['requests'] += 1
    return db.seq['requests']


async def boot(mode='ok'):
    """mode: ok | rls（删别人的行返回 200 []，模拟 RLS）| deny_all（DELETE/POST 全 403）| deny_stop（stop 的 PATCH 500）"""
    F.prepare_serve(SERVE)
    srv, port = F.serve_dir(SERVE)
    base = 'http://127.0.0.1:%d/' % port
    db = F.FakeDB()
    ids = {
        'own': seed_item(db, 'xz_cinema_item', ME, 'BV1own'),
        'other': seed_item(db, 'xz_cinema_item', OTHER, 'BV1other'),
        'fav_own': seed_item(db, 'xz_cinema_fav', ME, 'BV1favown'),
        'fav_other': seed_item(db, 'xz_cinema_fav', OTHER, 'BV1favother'),
    }
    base_h = F.rest_route_handler(db)

    async def handler(route):
        req = route.request
        m = req.method
        url = req.url
        body = req.post_data or ''
        if '/rest/v1/requests' in url:
            if mode == 'rls' and m == 'DELETE' and ('eq.%d' % ids['other'] in url or 'eq.%d' % ids['fav_other'] in url):
                return await route.fulfill(status=200, content_type='application/json', body='[]')
            if mode == 'deny_all' and m in ('DELETE', 'POST'):
                return await route.fulfill(status=403, content_type='application/json',
                                           body=json.dumps({'code': '42501', 'message': 'permission denied for table requests'}))
            if mode == 'deny_stop' and m == 'PATCH' and 'stop' in body and 'state' in body:
                return await route.fulfill(status=500, content_type='application/json',
                                           body=json.dumps({'code': 'XX000', 'message': 'injected stop write failure'}))
        return await base_h(route)

    p = await async_playwright().start()
    b = await p.chromium.launch(executable_path=F.CHROME, headless=True,
                                args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
    return p, b, base, handler, db, srv, ids


async def newpage(b, base, handler):
    ctx, pg, errs = await F.boot_user(b, base, ME, '测试员', 'admin', handler, mobile=False, block=())
    await pg.wait_for_timeout(700)
    await pg.evaluate("()=>{try{const e=document.getElementById('mujicaIntro');e&&e.remove();document.documentElement.classList.remove('mj-intro-lock','mj-intro-leave','mj-intro-play')}catch(e){};try{sessionStorage.setItem('xzIntroSeen','1')}catch(e){}}")
    await pg.evaluate("()=>{window.__toasts=[]; const o=window.toast; window.toast=function(m){window.__toasts.push(String(m)); return o&&o.apply(this,arguments)};}")
    return ctx, pg, errs


async def stop(p, b, srv):
    try: await b.close()
    except Exception: pass
    try: srv.shutdown()
    except Exception: pass
    try: await p.stop()
    except Exception: pass


async def t_del_own():
    p, b, base, handler, db, srv, ids = await boot('ok')
    ctx, pg, errs = await newpage(b, base, handler)
    await pg.evaluate("()=>window.goTab('cinelib')")
    await pg.wait_for_timeout(2500)
    n0 = await pg.evaluate("()=>document.querySelectorAll('.ci-del-item').length")
    await pg.evaluate("()=>{const r=[...document.querySelectorAll('.ci-card')].find(x=>x.textContent.includes('BV1own')); r.querySelector('.ci-del-item').click();}")
    await pg.wait_for_timeout(3200)
    n1 = await pg.evaluate("()=>document.querySelectorAll('.ci-del-item').length")
    t = await pg.evaluate("()=>window.__toasts")
    markers = [r for r in db.rows if r['kind'] == 'xz_cinema_del']
    own_gone = not any(r['id'] == ids['own'] for r in db.rows)
    other_still = any(r['id'] == ids['other'] for r in db.rows)
    chk('del-own: 硬删自己的行、不写标记、提示已移除',
        n0 == 2 and n1 == 1 and '已从片单移除' in t and len(markers) == 0 and own_gone and other_still,
        {'n0': n0, 'n1': n1, 'toasts': t, 'markers': len(markers), 'own_gone': own_gone, 'other_still': other_still})
    chk('del-own: 页面 0 个 JS 报错', len(errs) == 0, errs[:2])
    await stop(p, b, srv)


async def t_del_foreign():
    p, b, base, handler, db, srv, ids = await boot('rls')
    ctx, pg, errs = await newpage(b, base, handler)
    await pg.evaluate("()=>window.goTab('cinelib')")
    await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{const r=[...document.querySelectorAll('.ci-card')].find(x=>x.textContent.includes('BV1other')); r.querySelector('.ci-del-item').click();}")
    await pg.wait_for_timeout(3200)
    n1 = await pg.evaluate("()=>document.querySelectorAll('.ci-del-item').length")
    t = await pg.evaluate("()=>window.__toasts")
    mk = [r for r in db.rows if r['kind'] == 'xz_cinema_del']
    other_kept = any(r['id'] == ids['other'] for r in db.rows)
    chk('del-foreign: 别人的行删不掉 → 回退写删除标记',
        n1 == 1 and '已从片单移除' in t and len(mk) == 1 and other_kept,
        {'n1': n1, 'toasts': t, 'markers': len(mk), 'row_kept': other_kept})
    # 收藏同理
    await pg.evaluate("()=>window.goTab('cinefav')")
    await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{const r=[...document.querySelectorAll('.ci-fav-card')].find(x=>x.textContent.includes('BV1favother')); r.querySelector('.ci-fav-rm').click();}")
    await pg.wait_for_timeout(2500)
    t2 = await pg.evaluate("()=>window.__toasts")
    fm = [r for r in db.rows if r['kind'] == 'xz_cinema_favdel']
    chk('del-foreign: 收藏删除同理 → xz_cinema_favdel 标记', '已从收藏移除' in t2 and len(fm) == 1, {'toasts': t2, 'fav_markers': len(fm)})
    await stop(p, b, srv)


async def t_del_deny():
    p, b, base, handler, db, srv, ids = await boot('deny_all')
    ctx, pg, errs = await newpage(b, base, handler)
    await pg.evaluate("()=>window.goTab('cinelib')")
    await pg.wait_for_timeout(2500)
    n0 = await pg.evaluate("()=>document.querySelectorAll('.ci-del-item').length")
    await pg.evaluate("()=>{const r=[...document.querySelectorAll('.ci-card')].find(x=>x.textContent.includes('BV1own')); r.querySelector('.ci-del-item').click();}")
    await pg.wait_for_timeout(3200)
    n1 = await pg.evaluate("()=>document.querySelectorAll('.ci-del-item').length")
    t = await pg.evaluate("()=>window.__toasts")
    chk('del-deny: 写不进服务器 → 条目还原 + 带 42501 的失败提示',
        n0 == 2 and n1 == 2 and any('没能删掉' in x and '42501' in x for x in t),
        {'n0': n0, 'n1': n1, 'toasts': t})
    await stop(p, b, srv)


async def end_show_flow(mode):
    p, b, base, handler, db, srv, ids = await boot(mode)
    ctx, pg, errs = await newpage(b, base, handler)
    await pg.evaluate("()=>window.goTab('cinema')")
    await pg.wait_for_timeout(2200)
    await pg.evaluate("()=>{ciStartShow({bv:'BV1own',page:1,t:'测试视频',a:'哔哩哔哩',cover:'',dur:120,rid:''},{})}")
    await pg.wait_for_timeout(2500)
    stage0 = await pg.evaluate("()=>document.querySelectorAll('#ciStage.on').length")
    if await pg.locator('#ciCtlEnd').count():
        await pg.locator('#ciCtlEnd').first.click(timeout=4000)
    else:
        await pg.evaluate("()=>ciEndShow(false)")
    await pg.wait_for_timeout(1000)
    stage1 = await pg.evaluate("()=>document.querySelectorAll('#ciStage.on').length")
    t1 = await pg.evaluate("()=>window.__toasts.slice()")
    await pg.wait_for_timeout(4500)
    stage2 = await pg.evaluate("()=>document.querySelectorAll('#ciStage.on').length")
    # 刷新后：同一场已结束，轮询读到旧 live 行也不该把舞台拉回来
    await pg.reload(wait_until='domcontentloaded')
    await pg.wait_for_timeout(1000)
    await pg.evaluate("()=>{try{const e=document.getElementById('mujicaIntro');e&&e.remove()}catch(e){};try{sessionStorage.setItem('xzIntroSeen','1')}catch(e){}}")
    await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
    await pg.evaluate(F.INJECT_ME_JS, {'id': ME, 'name': '测试员', 'role': 'admin'})
    await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>window.goTab('cinema')")
    await pg.wait_for_timeout(3500)
    stage3 = await pg.evaluate("()=>document.querySelectorAll('#ciStage.on').length")
    await stop(p, b, srv)
    return stage0, stage1, stage2, stage3, t1, errs, db


async def t_end_ok():
    stage0, stage1, stage2, stage3, t1, errs, db = await end_show_flow('ok')
    chk('end-ok: 点结束 → 舞台关闭、不报错、刷新不复活',
        stage0 == 1 and stage1 == 0 and stage2 == 0 and stage3 == 0 and not any('结束没写进服务器' in x for x in t1),
        {'stage': [stage0, stage1, stage2, stage3], 'toasts': t1})


async def t_end_deny_stop():
    stage0, stage1, stage2, stage3, t1, errs, db = await end_show_flow('deny_stop')
    live_play = any(r['kind'] == 'xz_cinema_live' and '"state":"stop"' not in (r['body'] or '') for r in db.rows)
    chk('end-deny-stop: 失败弹「结束没写进服务器…」且本机关闭',
        stage0 == 1 and stage1 == 0 and any('结束没写进服务器' in x for x in t1),
        {'stage': [stage0, stage1], 'toasts': t1})
    chk('end-deny-stop: 服务器还留着 play 行，但刷新后同一场不被拉回来',
        live_play and stage2 == 0 and stage3 == 0,
        {'live_play_row_left': live_play, 'stage_later': stage2, 'stage_after_reload': stage3})


async def t_poll():
    p, b, base, handler, db, srv, ids = await boot('ok')
    ctx, pg, errs = await newpage(b, base, handler)
    await pg.evaluate("()=>window.goTab('cinema')")
    await pg.wait_for_timeout(1500)

    async def count_live(ms):
        c = [0]

        def onreq(r):
            if '/rest/v1/requests' in r.url and 'xz_cinema_live' in r.url:
                c[0] += 1
        pg.on('request', onreq)
        await pg.wait_for_timeout(ms)
        pg.remove_listener('request', onreq)
        return c[0]

    await pg.evaluate("()=>{ciActiveAt = Date.now(); ciPollAt = 0;}")
    a = await count_live(6200)
    await pg.evaluate("()=>{ciActiveAt = Date.now() - 40000;}")
    await pg.wait_for_timeout(400)
    i = await count_live(6200)
    await pg.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});}")
    await pg.wait_for_timeout(300)
    h = await count_live(3500)
    await pg.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});}")
    # CI 机器调度抖动会比本地多/少 1–2 拍：只卡「活跃明显比空闲密、隐藏不轮询」的区间
    chk('poll-cadence: 活跃 1.5s / 空闲 3s / 隐藏不轮询',
        (3 <= a <= 7) and (1 <= i <= 3) and h == 0 and a > i,
        {'active_6.2s': a, 'idle_6.2s': i, 'hidden_3.5s': h})
    await stop(p, b, srv)


async def t_update_bar():
    """v70.9：新版本提示条（底部小条 · 点此刷新才刷新 · ✕ 可暂时关掉）"""
    p, b, base, handler, db, srv, ids = await boot('ok')
    ctx, pg, errs = await newpage(b, base, handler)
    await pg.wait_for_timeout(500)
    has = await pg.evaluate("()=>({api: !!(window.XZ && XZ.pwa && typeof XZ.pwa.showUpdate==='function'), bar: !!document.getElementById('xz64Upd')})")
    chk('update-bar: 初始不显示，XZ.pwa.showUpdate 可用', has['api'] and not has['bar'], has)
    await pg.evaluate("()=>XZ.pwa.showUpdate()")
    await pg.wait_for_timeout(200)
    vis = await pg.evaluate("()=>{const d=document.getElementById('xz64Upd'); if(!d) return null; const r=d.getBoundingClientRect(); return {vis: d.classList.contains('on') && r.width>0 && r.height>0, text: d.textContent, bottom: innerHeight - r.bottom};}")
    chk('update-bar: 弹出「有新版本 · 点此刷新」小条', bool(vis and vis['vis'] and '有新版本' in vis['text'] and '点此刷新' in vis['text']), vis)
    await pg.evaluate("()=>{const x=document.getElementById('xz64UpdX'); x && x.click();}")
    await pg.wait_for_timeout(150)
    gone = await pg.evaluate("()=>!document.getElementById('xz64Upd')")
    chk('update-bar: 点 ✕ 可暂时关掉', gone, gone)
    await pg.evaluate("()=>{window.__keep70 = 1; XZ.pwa.showUpdate(); document.getElementById('xz64UpdGo').click();}")
    await pg.wait_for_timeout(2500)
    reloaded = await pg.evaluate("()=>window.__keep70 === undefined")
    chk('update-bar: 点「点此刷新」真的刷新页面', reloaded, reloaded)
    await stop(p, b, srv)


async def main():
    await t_del_own()
    await t_del_foreign()
    await t_del_deny()
    await t_end_ok()
    await t_end_deny_stop()
    await t_poll()
    await t_update_bar()
    print('\n==== v70 cinema/poll 回归：PASS %d / FAIL %d ====' % (len(PASS), len(FAIL)))
    if FAIL:
        print('FAILED:', FAIL)
        sys.exit(1)


asyncio.run(main())
