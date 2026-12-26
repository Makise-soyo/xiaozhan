# -*- coding: utf-8 -*-
"""v71 音乐搜索回归（并入 CI）：多源并发提速 + 去重合并 + 展开按钮。

覆盖（本地假后端 tools/xz64_fake.py，不碰线上；外部音源用 route 假响应）：
  1. race-fast      vkeys 卡 3s、meting 80ms：结果应在 1.5s 内渲染（不再先死等 vkeys）
  2. merge-extra    vkeys 迟到的 5 首去重后补进列表尾部，共 35 首且 tip 数字同步
  3. expand         默认只显示前 8 首 + 「展开全部 N 首 ▾」；点开显示全部并变「收起 ▴」；再点收起
  4. vkeys-down     vkeys 503、meting 正常：1.5s 内出结果，30 首，0 报错
  5. dedupe         两源 id 部分重叠：不出现重复行
  6. itunes-failover 两源都挂：降级 iTunes（limit=25）并标注「试听」
  7. cache          同词再搜走缓存瞬发（tip 带「缓存结果」）

用法：python3 tools/pw_v71_search.py   （PASS n / FAIL 0 时退出码 0）
"""
import asyncio, os, sys, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xz64_fake as F
from playwright.async_api import async_playwright

ME = '00000000-0000-4000-8000-000000000001'
SERVE = '/tmp/xz_regress71'
PASS, FAIL = [], []


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS' if ok else 'FAIL'), name, '' if ok else (':: ' + str(detail)[:400]), flush=True)


def vkeys_body(ids):
    return {'data': [{'id': i, 'song': 'V歌%d' % i, 'singer': 'V歌手', 'cover': '', 'album': ''} for i in ids]}


def meting_body(ids):
    return [{'title': 'M歌%d' % i, 'author': 'M歌手', 'pic': '',
             'url': 'http://meting.noome.cn/api?server=netease&type=url&id=%d' % i} for i in ids]


def itunes_body(n):
    return {'resultCount': n, 'results': [
        {'trackName': 'I歌%d' % i, 'artistName': 'I歌手', 'artworkUrl100': '',
         'previewUrl': 'https://example.com/p%d.m4a' % i, 'kind': 'song'} for i in range(1, n + 1)]}


class API:
    """外部音源假响应配置：{(vk_ms, vk_status, vk_ids), ...}"""
    def __init__(self):
        self.vk = (50, 200, list(range(1, 6)))
        self.mt = (80, 200, list(range(1, 31)))
        self.it = (50, 200, 20)
        self.calls = {'vk': 0, 'mt': 0, 'it': 0}

    def routes(self):
        async def h_vk(route):
            self.calls['vk'] += 1
            ms, st, ids = self.vk
            await asyncio.sleep(ms / 1000.0)
            if st != 200:
                return await route.fulfill(status=st, content_type='application/json', body='{"error":"down"}')
            return await route.fulfill(status=200, content_type='application/json', body=json.dumps(vkeys_body(ids), ensure_ascii=False))

        async def h_mt(route):
            self.calls['mt'] += 1
            ms, st, ids = self.mt
            await asyncio.sleep(ms / 1000.0)
            if st != 200:
                return await route.fulfill(status=st, content_type='application/json', body='[]')
            return await route.fulfill(status=200, content_type='application/json', body=json.dumps(meting_body(ids), ensure_ascii=False))

        async def h_it(route):
            self.calls['it'] += 1
            ms, st, n = self.it
            await asyncio.sleep(ms / 1000.0)
            if st != 200:
                return await route.fulfill(status=st, content_type='application/json', body='{"results":[]}')
            return await route.fulfill(status=200, content_type='application/json', body=json.dumps(itunes_body(n), ensure_ascii=False))

        return h_vk, h_mt, h_it


async def boot(api, mobile=False, skin=None):
    F.prepare_serve(SERVE)
    srv, port = F.serve_dir(SERVE)
    base = 'http://127.0.0.1:%d/' % port
    db = F.FakeDB()
    rest_h = F.rest_route_handler(db)
    p = await async_playwright().start()
    b = await p.chromium.launch(executable_path=F.CHROME, headless=True,
                                args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
    ctx, pg, errs = await F.boot_user(b, base, ME, '测试员', 'admin', rest_h, mobile=mobile, block=())
    if skin:
        await pg.evaluate("(s)=>{try{localStorage.setItem('xz-skin', s); setSkin(s, true, true)}catch(e){}}", skin)
    await pg.wait_for_timeout(700)
    await pg.evaluate("()=>{try{const e=document.getElementById('mujicaIntro');e&&e.remove();document.documentElement.classList.remove('mj-intro-lock','mj-intro-leave','mj-intro-play')}catch(e){};try{const s=document.getElementById('mjIntro');s&&s.remove()}catch(e){};if(window.__xz64&&window.__xz64.skipIntro)try{window.__xz64.skipIntro()}catch(e){}}")
    await pg.evaluate("()=>{window.__toasts=[]; const o=window.toast; window.toast=function(m){window.__toasts.push(String(m)); return o&&o.apply(this,arguments)};}")
    h_vk, h_mt, h_it = api.routes()
    await pg.route('**/api.vkeys.cn/**', h_vk)
    await pg.route('**/meting.noome.cn/**', h_mt)
    await pg.route('**/itunes.apple.com/**', h_it)
    await pg.evaluate("()=>{try{goTab('music')}catch(e){window.__tabErr=String(e)}}")
    await pg.wait_for_function("() => !!document.getElementById('muQ')", timeout=20000)
    await pg.wait_for_timeout(400)
    await pg.evaluate("()=>{try{localStorage.removeItem('muSearchCache')}catch(e){}; muSearchCache = {};}")
    return p, b, pg, errs, db, srv


async def stop(p, b, srv):
    try: await b.close()
    except Exception: pass
    try: srv.shutdown()
    except Exception: pass
    try: await p.stop()
    except Exception: pass


async def do_search(pg, q):
    await pg.evaluate("""(q)=>{ const i=document.getElementById('muQ'); i.value=q;
        window.__s0 = performance.now();
        document.getElementById('muGo').click(); }""", q)


async def wait_rows(pg, timeout=6000):
    await pg.wait_for_function("() => document.querySelectorAll('#muRes .mu-row').length > 0", timeout=timeout)
    return await pg.evaluate("() => performance.now() - window.__s0")


async def rows_info(pg):
    return await pg.evaluate("""() => {
      const box = document.getElementById('muRes');
      const rows = [...box.querySelectorAll('.mu-row')];
      const vis = rows.filter(r => getComputedStyle(r).display !== 'none');
      const more = box.querySelector('.mu-more');
      const tip = (box.querySelector('.mu3-tip') || {}).textContent || '';
      return { n: rows.length, vis: vis.length, exp: box.classList.contains('mu-exp'),
               more: more ? more.textContent : '', tip: tip,
               titles: rows.map(r => (r.querySelector('.mu-t b') || {}).textContent || '') };
    }""")


async def t_race_merge_expand():
    api = API()
    api.vk = (3000, 200, [101, 102, 103, 104, 105])   # 卡 3 秒、5 首
    api.mt = (80, 200, list(range(1, 31)))             # 80ms、30 首
    p, b, pg, errs, db, srv = await boot(api)
    try:
        await do_search(pg, 'アイドル')
        ms = await wait_rows(pg)
        info = await rows_info(pg)
        chk('race-fast: vkeys 卡 3s 时 meting 结果 1.5s 内出来', ms < 1500 and info['n'] == 30,
            {'ms': round(ms), 'n': info['n'], 'tip': info['tip']})
        # 初始只显示 8 行 + 展开按钮
        chk('expand: 默认只露前 8 首，按钮写「展开全部 30 首 ▾」',
            info['vis'] == 8 and info['more'] == '展开全部 30 首 ▾' and '共 30 首' in info['tip'],
            {'vis': info['vis'], 'more': info['more'], 'tip': info['tip']})
        await pg.evaluate("()=>document.querySelector('#muRes .mu-more').click()")
        await pg.wait_for_timeout(120)
        i2 = await rows_info(pg)
        chk('expand: 点开显示全部 30 首，按钮变「收起 ▴」', i2['vis'] == 30 and i2['exp'] and i2['more'] == '收起 ▴', {'vis': i2['vis'], 'more': i2['more']})
        await pg.evaluate("()=>document.querySelector('#muRes .mu-more').click()")
        await pg.wait_for_timeout(120)
        i3 = await rows_info(pg)
        chk('expand: 再点收起回 8 首', i3['vis'] == 8 and i3['more'] == '展开全部 30 首 ▾', {'vis': i3['vis'], 'more': i3['more']})
        # 等 vkeys 迟到回来 → 合并 5 首（id 101-105，不重叠）
        await pg.wait_for_timeout(3000)
        i4 = await rows_info(pg)
        chk('merge-extra: 迟到音源去重后补到尾部，共 35 首、tip 同步',
            i4['n'] == 35 and '共 35 首' in i4['tip'] and i4['more'] == '展开全部 35 首 ▾' and i4['titles'][30] == 'V歌101',
            {'n': i4['n'], 'tip': i4['tip'], 'more': i4['more'], 't30': i4['titles'][30:32]})
        await pg.evaluate("()=>document.querySelector('#muRes .mu-more').click()")
        await pg.wait_for_timeout(120)
        i5 = await rows_info(pg)
        chk('merge-extra: 展开后 35 首全可见', i5['vis'] == 35, {'vis': i5['vis']})
        # 点歌按钮仍按 data-i 对应新补的歌
        ok_add = await pg.evaluate("""()=>{ const rows=[...document.querySelectorAll('#muRes .mu-row')]; const last=rows[rows.length-1];
            const b=last.querySelector('.mu-add'); return b && b.dataset.i === '34'; }""")
        chk('merge-extra: 补进来的行「点歌」索引正确(i=34)', ok_add, ok_add)
        chk('race/merge: 0 JS 报错', len(errs) == 0, errs[:2])
    finally:
        await stop(p, b, srv)


async def t_vkeys_down():
    api = API()
    api.vk = (60, 503, [])
    api.mt = (80, 200, list(range(1, 31)))
    p, b, pg, errs, db, srv = await boot(api)
    try:
        await do_search(pg, 'YOASOBI')
        ms = await wait_rows(pg)
        info = await rows_info(pg)
        chk('vkeys-down: vkeys 503 时 meting 结果 1.5s 内出来（旧逻辑要先等 vkeys 失败/超时）',
            ms < 1500 and info['n'] == 30 and '共 30 首' in info['tip'], {'ms': round(ms), 'n': info['n']})
        # 缓存：再搜同词瞬发
        await pg.wait_for_timeout(200)
        await pg.evaluate("()=>{document.getElementById('muRes').innerHTML='';}")
        await do_search(pg, 'YOASOBI')
        ms2 = await wait_rows(pg)
        info2 = await rows_info(pg)
        chk('cache: 同词再搜走缓存瞬发，tip 带「缓存结果」',
            ms2 < 600 and '缓存结果' in info2['tip'] and info2['n'] == 30, {'ms': round(ms2), 'tip': info2['tip']})
        chk('vkeys-down: 0 JS 报错', len(errs) == 0, errs[:2])
    finally:
        await stop(p, b, srv)


async def t_dedupe():
    api = API()
    api.vk = (40, 200, [1, 2, 3, 4, 5])         # 先到
    api.mt = (400, 200, list(range(3, 31)))     # 后到，id 3-30（与 vkeys 重叠 3,4,5）
    p, b, pg, errs, db, srv = await boot(api)
    try:
        await do_search(pg, 'テスト')
        ms = await wait_rows(pg)
        i1 = await rows_info(pg)
        chk('dedupe: vkeys 先到先渲染 5 首（不空等 meting）', ms < 800 and i1['n'] == 5 and i1['more'] == '', {'ms': round(ms), 'n': i1['n'], 'more': i1['more']})
        await pg.wait_for_timeout(900)
        i2 = await rows_info(pg)
        titles = i2['titles']
        dup = len(titles) != len(set(titles))
        chk('dedupe: meting 回来后补 25 首、共 30 首无重复、展开按钮出现',
            i2['n'] == 30 and not dup and '共 30 首' in i2['tip'] and i2['more'] == '展开全部 30 首 ▾'
            and i2['vis'] == 8, {'n': i2['n'], 'dup': dup, 'tip': i2['tip'], 'more': i2['more'], 'vis': i2['vis']})
        chk('dedupe: 0 JS 报错', len(errs) == 0, errs[:2])
    finally:
        await stop(p, b, srv)


async def t_itunes_failover():
    api = API()
    api.vk = (40, 503, [])
    api.mt = (40, 503, [])
    api.it = (40, 200, 20)
    p, b, pg, errs, db, srv = await boot(api)
    try:
        await do_search(pg, '翻唱')
        ms = await wait_rows(pg)
        info = await rows_info(pg)
        chk('itunes-failover: 两源都挂 → 降级 iTunes 试听（20 首）并可展开',
            ms < 1500 and info['n'] == 20 and '试听' in info['tip'] and info['vis'] == 8 and info['more'] == '展开全部 20 首 ▾',
            {'ms': round(ms), 'n': info['n'], 'tip': info['tip'], 'more': info['more']})
        chk('itunes-failover: 0 JS 报错', len(errs) == 0, errs[:2])
    finally:
        await stop(p, b, srv)


async def main():
    for fn in (t_race_merge_expand, t_vkeys_down, t_dedupe, t_itunes_failover):
        try:
            await fn()
        except Exception as e:
            chk(fn.__name__ + ' 异常', False, repr(e)[:300])
    print('\nv71 search regress: PASS %d / FAIL %d' % (len(PASS), len(FAIL)), flush=True)
    sys.exit(0 if not FAIL else 1)


if __name__ == '__main__':
    asyncio.run(main())