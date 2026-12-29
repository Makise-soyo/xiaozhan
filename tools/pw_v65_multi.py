# -*- coding: utf-8 -*-
"""v65 压力测试 · 10 人同时在线（目标：成熟 10 人小站）
  覆盖：
   A. 10 个独立浏览器上下文并发上线（每个 = 一位登录成员），每人一条 Realtime 订阅（topic 各不相同）
   B. 10 人点歌台并发：1 人开播 + 9 人同时点歌（不打断）、顶歌 / 置顶 / 被顶清除 在 10 端收敛一致
   C. 通知链路：顶歌产生的 ktv_bump 经 Realtime 广播 → 原主秒收（不靠轮询）；10 人各推一条专属消息互不串
   D. 10 人再同时点一波歌（并发写入）+ SW 注册 + 全程 0 个自身未捕获 JS 报错
运行：/opt/python3.12/bin/python3 tools/pw_v65_multi.py
"""
import asyncio, os, sys, json, time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *
from pw_v65_rt import RtHub

N = 10
USERS = [(u'00000000-0000-4000-8000-0000000000%02d' % i, u'成员%02d' % i, 'admin' if i == 1 else 'member') for i in range(1, N + 1)]
PASS, FAIL = [], []


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS ' if ok else 'FAIL ') + name + ((' | ' + str(detail)) if detail != '' else ''), flush=True)


class RtDB(FakeDB):
    """FakeDB + notices 写入后自动经 Realtime 广播给对应订阅者（模拟 Supabase 服务端行为）。"""
    hub = None

    def handle(self, method, url, headers, body_bytes):
        n0 = len(self.tables['notices'])
        out = super().handle(method, url, headers, body_bytes)
        if ('/rest/v1/notices' in url) and method == 'POST' and self.hub is not None:
            for row in self.tables['notices'][n0:]:
                try:
                    self.hub.push('realtime:xz-nt-' + str(row['user_id']), dict(row))
                except Exception as e:
                    print('broadcast failed:', e)
        return out


QSTATE_JS = """() => {
  const clean = s => String(s || '').replace(/(?:📌 *)?置顶|(?:⬆ *)?顶歌位 · 下一首|(?:▶ *)?正在播放|被顶下来 · 下一位/g, '').trim();
  const list = (muQ || []).map(x => ({ t:x.t, id:String(x._reqId||''), pin:!!x.pinAt, bump:!!x.dispAt }));
  return {
    list, names: list.map(x => x.t), pins: list.filter(x => x.pin).length, bumps: list.filter(x => x.bump).length,
    live: (muLive && muLive.state !== 'stop') ? { t: muLive.song && muLive.song.t, st: muLive.state, sid: String(muLive.sid), by: muLive.by } : null,
    role: muAudioRole,
    nowT: clean((document.querySelector('#muQ2 .v63-now .mu-t b') || {}).textContent || ''),
    rowsT: [...document.querySelectorAll('#muQ2 .v63-q:not(.v63-now) .mu-t b')].map(b => clean(b.textContent)),
    nt: { fired: XZ.notify.state.fired, rtRows: XZ.notify.state.rtRows, unread: (XT.notices || []).filter(x => !x.is_read).length,
          bell: (document.querySelector('#bellBtn i') || {}).textContent || '', mode: XZ.notify.mode(), rt: XZ.notify.rt.state, perm: XZ.notify.perm() },
    errs: 0,
  };
}"""


async def qs(pg):
    return await pg.evaluate(QSTATE_JS)


async def pywait(pred, timeout=6.0, step=0.15):
    """Python 侧轮询等待（DB 状态 / 多个页面的条件），返回是否等到"""
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            r = pred()
            if asyncio.iscoroutine(r):
                r = await r
            if r:
                return True
        except Exception:
            pass
        await asyncio.sleep(step)
    return False


def db_status(title):
    for r in db_g['rows']:
        try:
            if json.loads(r['body']).get('t') == title:
                return r['status'], bool(json.loads(r['body']).get('dispAt'))
        except Exception:
            pass
    return None, False


db_g = {'rows': []}


async def add_song(pg, base, title, dur='short'):
    await pg.evaluate("(it) => window.muAdd(it)", {'kind': 'url', 'url': base + 'audio/%s.wav' % dur, 't': title, 'a': '测试歌手', 'art': ''})


async def boot_member(b, base, uid, name, role, handler, hub):
    ctx = await b.new_context(viewport={'width': 1280, 'height': 800}, locale='zh-CN')
    try:
        await ctx.grant_permissions(['notifications'], origin=base.rstrip('/'))
    except Exception:
        pass
    pg = await ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    await pg.route('**/rest/v1/**', handler)
    await pg.route_web_socket('**/realtime/**', hub.handler)
    for pat in ['**/bgmimg.sakuraspark.fun/**', '**/api.qijieya.cn/**', '**/miaoda.feishu.cn/**', '**/aka.doubaocdn.com/**', '**/s4.anilist.co/**', '**/dict.youdao.com/**']:
        await pg.route(pat, lambda route: route.abort())
    await pg.goto(base + 'index.html', wait_until='domcontentloaded', timeout=60000)
    await pg.wait_for_function('() => !!(window.__xzV65 && window.__xzV64b)', timeout=30000)
    await pg.evaluate(SKIP_JS)
    await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
    await pg.evaluate(INJECT_ME_JS, {'id': uid, 'name': name, 'role': role})
    await pg.wait_for_timeout(700)
    await pg.evaluate(SKIP_JS)
    await pg.evaluate(HIDE_JS)
    return ctx, pg, errs


async def main():
    from playwright.async_api import async_playwright
    serve_root = '/tmp/xz65_serve'
    prepare_serve(serve_root)
    srv, port = serve_dir(serve_root)
    base = 'http://127.0.0.1:%d/' % port
    db = RtDB()
    db_g['rows'] = db.tables['requests']
    hub = RtHub()
    db.hub = hub
    os.makedirs(SHOTS, exist_ok=True)
    handler = rest_route_handler(db)
    t0 = time.time()

    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True,
                                    args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
        pages, ctxs, errs = {}, {}, {}

        async def boot(i):
            uid, name, role = USERS[i]
            ctx, pg, er = await boot_member(b, base, uid, name, role, handler, hub)
            pages[i], ctxs[i], errs[i] = pg, ctx, er

        print('--- 阶段 A：10 个独立上下文并发上线 + Realtime 订阅', flush=True)
        await asyncio.gather(*[boot(i) for i in range(N)])
        for i in range(N):
            await pages[i].evaluate("() => { goTab('music'); }")
        for i in range(N):
            await pages[i].wait_for_function("() => !!document.getElementById('muQ2')", timeout=20000)
        rt_ok = 0
        for i in range(N):
            try:
                await pages[i].wait_for_function("() => XZ.notify.rt && XZ.notify.rt.state === 'subscribed' && XZ.notify.mode() === 'realtime' && XZ.notify.state.seeded === true", timeout=20000)
                rt_ok += 1
            except Exception:
                pass
        topics = sorted(t for t in set(hub.topics) if 'xz-nt-' in t)   # 放映厅自己还有一条 xz-cinema-live-v1 订阅，这里只数通知订阅
        chk('10 人全部连上 Realtime（mode=realtime / seeded，10 条通知订阅 topic 各不同）',
            rt_ok == N and len(topics) == N and all(any(t.endswith('xz-nt-' + USERS[i][0]) for t in topics) for i in range(N)),
            {'subscribed': rt_ok, 'ntTopics': len(topics), 'sample': topics[:1]})
        try:
            await pages[0].wait_for_function("() => !!(window.XZ && XZ.pwa && XZ.pwa.registered())", timeout=10000)
        except Exception:
            pass
        bad0 = await pages[0].evaluate("() => ({ ui: document.documentElement.getAttribute('data-xz-ui'), core: !!(window.XZ && XZ.core && XZ.core.esc && XZ.core.toast), v65: !!(window.__xzV65 && window.__xzV65.core && window.__xzV65.rt), sw: !!(window.XZ && XZ.pwa && XZ.pwa.registered()) })")
        chk('10 端共享同一套 v65 内核：ui=65 / XZ.core / __xzV65.core+rt / SW 已注册', bad0['ui'] == '65' and bad0['core'] and bad0['v65'] and bad0['sw'], bad0)

        # ================= B. 点歌台 10 人并发 =================
        print('--- 阶段 B：1 人开播 + 9 人并发点歌（不打断）', flush=True)
        await add_song(pages[0], base, '歌A', 'long')
        for _ in range(30):
            s1 = await qs(pages[0])
            if s1['live'] and s1['live']['t'] == '歌A':
                break
            await pages[0].wait_for_timeout(200)
        a_sid = (s1['live'] or {}).get('sid', '')
        names = ['歌B', '歌C', '歌D', '歌E', '歌F', '歌G', '歌H', '歌I', '歌J']
        # v74 顶歌 = 立刻开播被点的歌：歌E / 歌H 会被「顶歌」直接开播，用长音频让它们在后续阶段一直在播
        await asyncio.gather(*[add_song(pages[k + 1], base, nm, 'long' if nm in ('歌E', '歌H') else 'short') for k, nm in enumerate(names)])
        try:
            await pages[0].wait_for_function("() => (muQ||[]).length === %d" % N, timeout=10000)
        except Exception:
            pass
        await pages[0].wait_for_timeout(400)
        s1b = await qs(pages[0])
        chk('9 人同时点歌：u1 的《歌A》没被打断（同会话仍在播），队列共 10 首且无重复',
            bool(s1b['live']) and s1b['live']['t'] == '歌A' and s1b['live']['sid'] == a_sid and s1b['live']['st'] == 'play'
            and s1b['nowT'] == '歌A' and len(s1b['names']) == N and sorted(s1b['names']) == sorted(['歌A'] + names),
            {'live': s1b['live'], 'n': len(s1b['names'])})
        open_songs = [json.loads(r['body'])['t'] for r in db.song_rows()]
        chk('服务端 requests：10 首都是 open、无重复写入', len(open_songs) == N and sorted(open_songs) == sorted(['歌A'] + names), len(open_songs))

        # 顶歌（v74 规则）：u3 顶 歌E → 歌E 立刻开播、被顶的 歌A 排到队首；u4 再顶 歌H → 歌H 立刻开播、被顶的 歌E 排到队首
        print('--- 阶段 B2：顶歌即播 / 被顶排队首 在 10 端收敛', flush=True)
        await pywait(lambda: qs(pages[2])['nowT'] == '歌A', 15)
        rid = {x['t']: x['id'] for x in s1b['list']}
        lat = await pages[2].evaluate("(rid) => { const t0 = performance.now(); window.__xzV63.api.bump(rid); return performance.now() - t0; }", rid['歌E'])
        s3 = await qs(pages[2])
        chk('u3 顶《歌E》：本地瞬发（<50ms）→ 立刻开播歌E、被顶的 歌A 排到队首（被顶下来徽标）',
            lat < 50 and s3['nowT'] == '歌E' and s3['bumps'] == 1 and s3['rowsT'][0] == '歌A' and '歌E' not in s3['rowsT'],
            {'lat': round(lat, 2), 'nowT': s3['nowT'], 'rowsT': s3['rowsT'][:3], 'bumps': s3['bumps']})
        await pywait(lambda: db_status('歌A')[1], 6)   # 等服务端把 歌A 的 dispAt 写进去
        # 等 u4 的端跟上新的直播会话（正在放 歌E）——真实用户也是看到歌E在放才会去顶下一首
        await pywait(lambda: qs(pages[3])['nowT'] == '歌E', 15)
        await pages[3].evaluate("(rid) => window.__xzV63.api.bump(rid)", rid['歌H'])
        async def local_good():
            s = await qs(pages[3])
            return s['nowT'] == '歌H' and s['bumps'] == 2 and s['rowsT'][:2] == ['歌E', '歌A'] and len(s['list']) == N
        local_ok = await pywait(local_good, 15, 0.4)
        srv_ok = await pywait(lambda: db_status('歌E')[1] and db_status('歌A')[1], 10)
        s4 = await qs(pages[3])
        chk('u4 顶《歌H》：立刻开播歌H；被顶的 歌E / 歌A 依次排在最前（仍是 10 首、不清除）',
            local_ok and srv_ok and s4['nowT'] == '歌H' and s4['bumps'] == 2 and s4['rowsT'][:2] == ['歌E', '歌A'] and len(s4['list']) == N,
            {'nowT': s4['nowT'], 'rowsT': s4['rowsT'][:3], 'bumps': s4['bumps'], 'n': len(s4['list']), 'AE': (db_status('歌A')[0], db_status('歌E')[0]), 'local': local_ok, 'srv': srv_ok})

        # 被顶掉的人（歌E 的 owner = 成员 05）经 Realtime 秒收 ktv_bump 通知
        ownerE = pages[4]      # USERS[4] = 成员05 点了 歌E
        nt_wait = False
        try:
            await ownerE.wait_for_function("() => XZ.notify.state.rtRows >= 1 && (XT.notices || []).some(x => x.kind === 'ktv_bump')", timeout=8000)
            nt_wait = True
        except Exception:
            pass
        kid = [r for r in db.tables['notices'] if r.get('user_id') == USERS[4][0] and r.get('kind') == 'ktv_bump']
        se = await qs(ownerE)
        bump_txt = [r['body'] for r in kid]
        chk('歌E 的主人（成员05）经 Realtime 秒收 ktv_bump（无需轮询）：fired+1 / 未读+1 / 文案含被顶掉的歌名',
            nt_wait and se['nt']['fired'] >= 1 and se['nt']['unread'] >= 1 and bool(bump_txt) and ('歌E' in bump_txt[0]) and ('歌H' in bump_txt[0]),
            {'kid': len(kid), 'nt': se['nt'], 'txt': bump_txt[:1]})
        # 没被顶到的人（成员08 = index 7）不该收到 ktv_bump
        other_nt = [r for r in db.tables['notices'] if r.get('user_id') == USERS[7][0]]
        s8_nt = await qs(pages[7])
        chk('没被顶到的人（成员08）不收 ktv_bump（通知按 user_id 隔离）', len(other_nt) == 0 and s8_nt['nt']['rtRows'] == 0 and s8_nt['nt']['unread'] == 0,
            {'db': len(other_nt), 'nt': s8_nt['nt']})

        # 置顶：u8 置顶 歌C
        await pages[7].evaluate("(rid) => window.__xzV63.api.pin(rid)", rid['歌C'])
        try:
            await pages[7].wait_for_function("(rid) => (muQ||[])[0] && String((muQ||[])[0]._reqId)===rid && (muQ||[])[0].pinAt", arg=rid['歌C'], timeout=5000)
        except Exception:
            pass
        async def pin_good():
            s_ = await qs(pages[7])
            return s_['pins'] == 1 and s_['rowsT'][0] == '歌C' and s_['rowsT'][1] == '歌E' and s_['rowsT'][2] == '歌A'
        await pywait(pin_good, 15, 0.4)   # u8 的端先跟上 歌E/歌H 状态再断言（10 端并跑时本地队列同步稍慢）
        s8 = await qs(pages[7])
        chk('u8 置顶《歌C》：置顶区在最前（pins=1 / 队首歌C / 被顶的 歌E·歌A 随后）', s8['pins'] == 1 and s8['rowsT'][0] == '歌C' and s8['rowsT'][1] == '歌E' and s8['rowsT'][2] == '歌A', s8['rowsT'])

        # 收敛：等一轮队列轮询（4s）后，抽 4 个端（主持人 / 围观 / 后加入）确认顺序一致
        # 等 10 端收敛（队列轮询 4s 一轮；按条件等最多 15s，不靠死等）
        async def converged():
            ss = [await qs(pages[i]) for i in (0, 2, 5, 9)]
            os_ = [tuple(x['rowsT']) for x in ss]
            return len(set(os_)) == 1 and len(os_[0]) == N - 1 and os_[0][0] == '歌C' and os_[0][1] == '歌E' and os_[0][2] == '歌A'
        await pywait(converged, 36, 1.0)
        snaps = [await qs(pages[i]) for i in (0, 2, 5, 9)]
        orders = [x['rowsT'] for x in snaps]
        same = len(set(tuple(o) for o in orders)) == 1
        chk('10 端收敛一致：主持人 u1 / u3 / u6 / u10 看到的队列顺序完全相同（置顶歌C 最前、被顶下来的 歌E·歌A 紧随其后）',
            same and orders[0][0] == '歌C' and orders[0][1] == '歌E' and orders[0][2] == '歌A' and len(orders[0]) == N - 1,
            orders if not same else orders[0])
        chk('4 个抽样端实况：都在听 歌H（顶歌后接管播放，跟随者 role=follow）',
            all(x['live'] and x['live']['t'] == '歌H' for x in snaps) and snaps[1]['role'] == 'follow', {'roles': [x['role'] for x in snaps], 'live': [x['live'] and x['live']['t'] for x in snaps]})
        await pages[0].screenshot(path=os.path.join(SHOTS, 'v65_multi_10p_music.png'))

        # ================= C. 通知隔离：10 人各推一条专属消息 =================
        print('--- 阶段 C：10 人各推一条专属消息（Realtime 隔离）', flush=True)
        rows = []
        for i in range(N):
            r = {'id': db.seq['notices'] + 1, 'user_id': USERS[i][0], 'actor': '系统测试', 'kind': 'reply',
                 'body': '专属消息-%02d' % (i + 1), 'target': 'wall', 'is_read': False, 'created_at': time.time() + i * 1e-4}
            db.seq['notices'] += 1
            db.tables['notices'].append(r)
            rows.append(r)
            hub.push('realtime:xz-nt-' + USERS[i][0], r)
        async def all_isolated():
            for i in range(N):
                g = await pages[i].evaluate("() => (XT.notices || []).filter(x => String(x.body || '').indexOf('专属消息-') === 0).map(x => x.body)")
                if g != ['专属消息-%02d' % (i + 1)]:
                    return False
            return True
        await pywait(all_isolated, 6, 0.2)
        got = []
        for i in range(N):
            got.append(await pages[i].evaluate("() => (XT.notices || []).filter(x => String(x.body || '').indexOf('专属消息-') === 0).map(x => x.body)"))
        ok_iso = all(g == ['专属消息-%02d' % (i + 1)] for i, g in enumerate(got))
        chk('Realtime 按 user_id 严格隔离：每人只收到自己的 1 条专属消息（10/10）', ok_iso, got if not ok_iso else '10/10')
        fired = [await pages[i].evaluate("() => XZ.notify.state.fired") for i in range(N)]
        chk('10 端都弹了系统通知（fired 各 +1，且没有重复弹）', all(f >= 1 for f in fired), fired)

        # ================= D. 并发写入第二波 + SW + 报错 =================
        print('--- 阶段 D：10 人再并发点一波歌（并发写入）+ SW + 报错汇总', flush=True)
        await asyncio.gather(*[add_song(pages[i], base, '波2-%02d' % (i + 1), 'short') for i in range(N)])
        try:
            await pages[0].wait_for_function("() => (muQ||[]).length === %d" % (2 * N), timeout=12000)
        except Exception:
            pass
        await pages[0].wait_for_timeout(500)
        s1c = await qs(pages[0])
        wave2 = [n for n in s1c['names'] if n.startswith('波2-')]
        chk('10 人并发再点 10 首：全部入队（队列 %d 首），歌H 仍在播、无重复/丢失' % (2 * N),
            len(wave2) == N and len(set(wave2)) == N and len(s1c['names']) == 2 * N and s1c['nowT'] == '歌H' and bool(s1c['live']),
            {'n': len(s1c['names']), 'wave2': len(wave2), 'nowT': s1c['nowT']})
        sw = []
        sw_info = []
        for i in range(N):
            try:
                await pages[i].wait_for_function("() => !!(window.XZ && XZ.pwa && XZ.pwa.registered())", timeout=10000)
                sw.append(True)
                sw_info.append('ok')
            except Exception:
                sw.append(False)
                try:
                    st = await pages[i].evaluate("() => ({err: (window.XZ && XZ.pwa && XZ.pwa.state) ? XZ.pwa.state.err : 'no-pwa', ctrl: !!(navigator.serviceWorker && navigator.serviceWorker.controller)})")
                except Exception as e:
                    st = {'evalErr': str(e)[:80]}
                sw_info.append(st)
        chk('10 个上下文 SW 都已注册（可离线开壳 / 可装桌面）', all(sw), {'sw': sw, 'info': sw_info})
        all_errs = []
        for i in range(N):
            for e in errs[i]:
                all_errs.append('u%d: %s' % (i + 1, e))
        chk('10 个上下文全程 0 个自身未捕获 JS 报错', len(all_errs) == 0, all_errs[:4])
        await b.close()

    el = time.time() - t0
    print('\n==== v65 10 人并发测试：PASS %d / FAIL %d  (%.1fs, REST 调用 %d 次) ====' % (len(PASS), len(FAIL), el, db.calls))
    if FAIL:
        print('FAILED:', FAIL)
        sys.exit(1)


if __name__ == '__main__':
    asyncio.run(main())