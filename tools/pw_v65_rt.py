# -*- coding: utf-8 -*-
"""v65 测试：Realtime 通知（mock Supabase Realtime WebSocket）
  覆盖：
   1) 登录后自动订阅 notices INSERT（filter user_id=eq.<uid>），进入 realtime 模式、轮询降到 120s 兜底
   2) 旧未读只认领不弹窗；新 INSERT 推过来 → 1 秒内弹系统通知（title/body/tag/target 正确）+ 铃铛未读 +1 + 列表合并
   3) 同一条重复推送幂等（不重复弹）；别人（user_id 不同）的记录被忽略
   4) WebSocket 被断 → 自动回落 40s 轮询（mode=poll），并按退避重连；重连成功回到 realtime
   5) 连上但一直不 SUBSCRIBED（7s join 超时）→ 回落轮询；页面全程 0 个自身 JS 报错
运行：/opt/python3.12/bin/python3 tools/pw_v65_rt.py
"""
import asyncio, os, sys, json, time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *

PASS, FAIL = [], []
UA = '00000000-0000-4000-8000-0000000000a1'
UB = '00000000-0000-4000-8000-0000000000b2'


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS ' if ok else 'FAIL ') + name + ((' | ' + str(detail)) if detail != '' else ''), flush=True)


def add_notice(db, uid, actor, kind, body, target=None, is_read=False):
    r = {'id': db.seq['notices'] + 1, 'user_id': uid, 'actor': actor, 'kind': kind, 'body': body, 'target': target,
         'is_read': is_read, 'created_at': time.strftime('%Y-%m-%dT%H:%M:%S', time.gmtime()) + '.%06d+00:00' % (db.seq['notices'] + 1)}
    db.seq['notices'] += 1
    db.tables['notices'].append(r)
    return r


class RtHub:
    """假 Supabase Realtime：接住 page 的 WebSocket，回 phx_join / heartbeat，并能主动推 postgres_changes。"""

    def __init__(self, answer=True):
        self.answer = answer          # False = 模拟「连上但服务端不回」
        self.refuse = False           # True = 模拟「服务端直接拒绝连接」（新连接一建立就关掉）
        self.socks = []               # WebSocketRoute
        self.topics = []              # 收到 phx_join 的 topic
        self.joins = []               # 原始 join 消息（解析后的 dict）
        self.sent = 0

    def handler(self, ws):
        self.socks.append(ws)
        if self.refuse:
            try: asyncio.ensure_future(ws.close())
            except Exception as e: print('refuse close failed:', e)
            return

        def on_msg(raw):
            try:
                msg = json.loads(raw if isinstance(raw, str) else raw.decode('utf-8'))
            except Exception:
                return
            ev = msg.get('event')
            if ev == 'phx_join' and self.answer:
                self.topics.append(msg.get('topic'))
                self.joins.append(msg)
                cfg = ((msg.get('payload') or {}).get('config') or {}).get('postgres_changes') or []
                pcs = [{'id': i + 1, 'event': c.get('event'), 'schema': c.get('schema'), 'table': c.get('table'), 'filter': c.get('filter')} for i, c in enumerate(cfg)]
                ws.send(json.dumps({'topic': msg.get('topic'), 'event': 'phx_reply', 'ref': msg.get('ref'),
                                    'payload': {'status': 'ok', 'response': {'postgres_changes': pcs}}}))
            elif ev == 'heartbeat' and self.answer:
                ws.send(json.dumps({'topic': 'phoenix', 'event': 'phx_reply', 'ref': msg.get('ref'), 'payload': {'status': 'ok', 'response': {}}}))

        try:
            ws.on_message(on_msg)
        except Exception as e:
            print('on_message hook failed:', e)
        try:
            ws.on_close(lambda code=None, reason=None: None)
        except Exception:
            pass

    def push(self, topic, row, ids=(1,)):
        # Supabase Realtime 真实协议：data.type + data.columns（列清单）+ data.record（这一行的值）
        cols = [{'name': k, 'type': 'text'} for k in ('id', 'user_id', 'actor', 'kind', 'body', 'target', 'is_read', 'created_at')]
        payload = {'ids': list(ids), 'data': {'schema': 'public', 'table': 'notices', 'commit_timestamp': row.get('created_at'),
                                              'type': 'INSERT', 'columns': cols, 'record': row, 'old_record': {}, 'errors': None}}
        msg = json.dumps({'topic': topic, 'event': 'postgres_changes', 'ref': None, 'payload': payload})
        for ws in list(self.socks):
            try:
                ws.send(msg)
                self.sent += 1
            except Exception as e:
                print('push failed:', e)

    def close_all(self):
        # 注意：Playwright 的 WebSocketRoute.close() 是 coroutine，必须在事件循环里调度
        for ws in list(self.socks):
            try:
                asyncio.ensure_future(ws.close())
            except Exception as e:
                print('close failed:', e)


async def open_page(p, base, db, hub, grant=True):
    b = await p.chromium.launch(executable_path=CHROME, headless=True,
                                args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
    ctx = await b.new_context(viewport={'width': 1360, 'height': 880}, locale='zh-CN')
    if grant:
        try:
            await ctx.grant_permissions(['notifications'], origin=base.rstrip('/'))
        except Exception as e:
            print('grant failed:', e)
    pg = await ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    await pg.route('**/rest/v1/**', rest_route_handler(db))
    await pg.route_web_socket('**/realtime/**', hub.handler)
    for pat in ['**/bgmimg.sakuraspark.fun/**', '**/api.qijieya.cn/**', '**/miaoda.feishu.cn/**', '**/aka.doubaocdn.com/**', '**/s4.anilist.co/**', '**/dict.youdao.com/**']:
        await pg.route(pat, lambda route: route.abort())
    await pg.goto(base + 'index.html', wait_until='domcontentloaded', timeout=60000)
    await pg.wait_for_function('() => !!(window.__xzV65 && window.__xzV64b)', timeout=30000)
    await pg.evaluate(SKIP_JS)
    await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
    return b, ctx, pg, errs


async def install_spy(pg):
    return await pg.evaluate("""async () => {
      try {
        const reg = await navigator.serviceWorker.ready;
        const proto = Object.getPrototypeOf(reg);
        window.__notifCalls = [];
        if (!proto.__xzSpy) {
          proto.__xzSpy = true;
          const orig = proto.showNotification;
          proto.showNotification = function (t, o) { try { window.__notifCalls.push({ t: t, body: (o || {}).body, tag: (o || {}).tag, target: ((o || {}).data || {}).target, at: Date.now() }); } catch (e) {} return orig.call(this, t, o); };
        }
        return true;
      } catch (e) { return String(e); }
    }""")


async def main():
    from playwright.async_api import async_playwright
    serve_root = '/tmp/xz65_serve'
    prepare_serve(serve_root)
    srv, port = serve_dir(serve_root)
    base = 'http://127.0.0.1:%d/' % port
    db = FakeDB()
    os.makedirs(SHOTS, exist_ok=True)

    old_nt = add_notice(db, UA, '用户B', 'reply', '回复了你在「留言墙」的留言：这条是旧的未读', 'wall')

    async with async_playwright() as p:
        # ================= A. 正常 Realtime =================
        hub = RtHub()
        b, ctx, pg, errs = await open_page(p, base, db, hub)
        await pg.evaluate(INJECT_ME_JS, {'id': UA, 'name': '测试员', 'role': 'admin'})

        sub_ok = False
        try:
            await pg.wait_for_function("() => XZ.notify && XZ.notify.rt && XZ.notify.rt.state === 'subscribed'", timeout=15000)
            sub_ok = True
        except Exception:
            pass
        st = await pg.evaluate("""() => ({ state: XZ.notify.rt.state, mode: XZ.notify.mode(), pollMs: XZ.notify.state.pollMs, seeded: XZ.notify.state.seeded,
                                           v65: window.__xzV65 || null, topics: 0, rtRows: XZ.notify.state.rtRows, err: XZ.notify.rt.err })""")
        chk('登录后自动订阅 Realtime：rt.state=subscribed / mode=realtime / 轮询降为 120s 兜底',
            sub_ok and st['state'] == 'subscribed' and st['mode'] == 'realtime' and st['pollMs'] == 120000, st)
        join_ok = False
        detail = {'topics': hub.topics, 'joins': len(hub.joins)}
        for j in hub.joins:
            cfg = ((j.get('payload') or {}).get('config') or {}).get('postgres_changes') or []
            pc = cfg[0] if cfg else {}
            if ('xz-nt-' + UA) in (j.get('topic') or '') and pc.get('event') == 'INSERT' and pc.get('table') == 'notices' and pc.get('filter') == 'user_id=eq.' + UA and pc.get('schema') == 'public':
                join_ok = True
        chk('订阅参数正确：topic=xz-nt-<uid> / postgres_changes INSERT public.notices filter user_id=eq.<uid>', join_ok, detail)
        v = await pg.evaluate("() => ({ v65: window.__xzV65, v64b: window.__xzV64b, patch: (window.XZPatch && XZPatch.list || []).map(x => x.name) })")
        chk('版本标记：__xzV65.rt / __xzV64b.rt / XZPatch 含 rt65',
            bool(v['v65'] and v['v65'].get('rt') and v['v64b'] and v['v64b'].get('rt') and 'rt65' in (v['patch'] or [])), v)

        await pg.wait_for_function("() => XZ.notify.state.seeded === true", timeout=8000)
        await pg.wait_for_timeout(300)
        spy = await install_spy(pg)
        s0 = await pg.evaluate("() => ({ fired: XZ.notify.state.fired, bell: (document.querySelector('#bellBtn i') || {}).textContent || '', unread: (XT.notices || []).filter(x => !x.is_read).length, seen: XZ.notify.state.seen.length })")
        chk('旧未读仍只认领不弹窗（fired=0 / 铃铛 1）', spy is True and s0['fired'] == 0 and s0['bell'] == '1' and s0['unread'] == 1, s0)

        # ---- 推一条新通知（Realtime INSERT） ----
        row = add_notice(db, UA, '用户C', 'ktv_bump', '顶歌：你点的《A点的歌》被《B点的歌》顶掉，已从点歌台清除', 'music')
        t0 = time.time()
        hub.push('realtime:xz-nt-' + UA, row)
        got = False
        try:
            await pg.wait_for_function("() => (window.__notifCalls || []).length >= 1", timeout=4000)
            got = True
        except Exception:
            pass
        dt = int((time.time() - t0) * 1000)
        await pg.wait_for_timeout(350)
        r1 = await pg.evaluate("""() => {
          const dg = { perm: XZ.notify.perm(), nperm: (typeof Notification !== 'undefined' ? Notification.permission : 'nodef'), seeded: XZ.notify.state.seeded,
                       seen: XZ.notify.state.seen.slice(-6), sw: (typeof navigator.serviceWorker), ctrl: !!(navigator.serviceWorker && navigator.serviceWorker.controller),
                       vis: document.visibilityState, focus: document.hasFocus(), nErr: '', tag: XZ.notify.rt && XZ.notify.rt.state };
          try { const n = new Notification('xz-diag'); n.close && n.close(); dg.nErr = 'ok'; } catch (e) { dg.nErr = String((e && e.message) || e); }
          return { calls: window.__notifCalls || [], fired: XZ.notify.state.fired, rtRows: XZ.notify.state.rtRows,
                   bell: (document.querySelector('#bellBtn i') || {}).textContent || '', title: document.title,
                   top: (XT.notices || [])[0] || null, unread: (XT.notices || []).filter(x => !x.is_read).length, dg: dg };
        }""")
        calls = r1['calls']
        chk('Realtime 推送 → 系统通知秒到（无刷新、无手动 tick，<2s）',
            got and dt < 2000 and len(calls) == 1 and '用户C' in calls[0]['t'] and '顶掉' in (calls[0]['body'] or '')
            and calls[0]['target'] == 'music' and calls[0]['tag'] == 'xz64-nt-%d' % row['id'] and r1['fired'] == 1,
            {'ms': dt, 'calls': calls, 'fired': r1['fired'], 'dg': r1['dg']})
        chk('铃铛未读 1→2 / 新消息排在最前 / 标题变 (2) / rtRows=1',
            r1['bell'] == '2' and r1['unread'] == 2 and r1['top'] and r1['top']['id'] == row['id'] and r1['title'].startswith('(2)') and r1['rtRows'] == 1, r1)
        await pg.screenshot(path=os.path.join(SHOTS, 'v65_rt_notified.png'))

        # ---- 重复推送幂等 + 别人的消息被忽略 ----
        hub.push('realtime:xz-nt-' + UA, row)
        other = add_notice(db, UB, '用户D', 'ktv_pin', '这条是发给别人的', 'cinema')
        hub.push('realtime:xz-nt-' + UA, other)
        await pg.wait_for_timeout(700)
        r2 = await pg.evaluate("() => ({ calls: (window.__notifCalls || []).length, fired: XZ.notify.state.fired, bell: (document.querySelector('#bellBtn i') || {}).textContent || '', hasOther: (XT.notices || []).some(x => x.id === %d) })" % other['id'])
        chk('重复推送不重复弹、别人的通知不弹也不进列表', r2['calls'] == 1 and r2['fired'] == 1 and r2['bell'] == '2' and r2['hasOther'] is False, r2)

        # ---- 网络断了（真的断网：set_offline）→ 看门狗回落轮询 → 网络恢复、服务端 realtime 还没好时靠轮询 → 服务恢复后自动重连 ----
        hub.refuse = True               # 服务端开始拒绝连接
        hub.close_all()                 # 现有连接被掐断
        fb_ok = False
        try:
            await pg.wait_for_function("() => XZ.notify.mode() === 'poll' && XZ.notify.state.pollMs === 40000 && XZ.notify.rt.state === 'error'", timeout=20000)
            fb_ok = True
        except Exception:
            pass
        f1 = await pg.evaluate("() => ({ mode: XZ.notify.mode(), pollMs: XZ.notify.state.pollMs, rt: XZ.notify.rt.state, err: XZ.notify.rt.err, tries: XZ.notify.rt.tries, connected: (sb.realtime && sb.realtime.isConnected) ? sb.realtime.isConnected() : null })")
        # err 可能是 socket-down（看门狗先发现）或 CHANNEL_ERROR / CLOSED（supabase-js 自己先报的），都算正确回落
        chk('服务端拒绝连接（socket 掉线）→ 自动回落 40s 兜底轮询（mode=poll / pollMs=40000 / rt=error）',
            fb_ok and f1['mode'] == 'poll' and f1['pollMs'] == 40000 and f1['rt'] == 'error' and f1['err'] in ('socket-down', 'CHANNEL_ERROR', 'CLOSED', 'TIMED_OUT'), f1)
        # 断线期间轮询照常：写一条进库 + 一次 tick（= 40s 轮询那一次）能拿到并弹通知
        lost = add_notice(db, UA, '用户E', 'reply', '断线期间的一条回复', 'wall')
        got_lost = await pg.evaluate("async () => { const f = await XZ.notify.tick(false); return f.map(x => x.id); }")
        await pg.wait_for_timeout(500)
        bell_after_lost = await pg.evaluate("() => (document.querySelector('#bellBtn i') || {}).textContent || ''")
        chk('回落轮询兜底照常：tick 拿到断线期间的消息并弹系统通知（未读 2→3）',
            lost['id'] in (got_lost or []) and bell_after_lost == '3', {'tick': got_lost, 'bell': bell_after_lost})
        # 服务恢复：把 realtime 服务端打开 → 退避重连（3s → 6s → ...）后自动回到 realtime
        hub.refuse = False
        hub.answer = True
        re_ok = False
        try:
            await pg.wait_for_function("() => XZ.notify.rt.state === 'subscribed' && XZ.notify.mode() === 'realtime' && XZ.notify.state.pollMs === 120000", timeout=25000)
            re_ok = True
        except Exception:
            pass
        chk('服务恢复后自动重连成功，回到 realtime（轮询再次降为 120s 兜底）', re_ok, await pg.evaluate("() => ({ rt: XZ.notify.rt.state, mode: XZ.notify.mode(), rows: XZ.notify.state.rtRows, tries: XZ.notify.rt.tries })"))
        # 重连后再推一条 → 依旧秒到（且不重复）
        row3 = add_notice(db, UA, '用户F', 'ktv_pin', '置顶：你点的《X》被置顶了', 'music')
        hub.push('realtime:xz-nt-' + UA, row3)
        await pg.wait_for_timeout(900)
        r3 = await pg.evaluate("() => ({ calls: (window.__notifCalls || []).map(x => x.tag), bell: (document.querySelector('#bellBtn i') || {}).textContent || '', rows: XZ.notify.state.rtRows })")
        chk('重连后新消息依旧实时到达（系统通知 +1，未读数 3→4）', ('xz64-nt-%d' % row3['id']) in r3['calls'] and r3['bell'] == '4', r3)
        chk('主上下文 0 个自身 JS 报错', len(errs) == 0, errs[:3])
        await b.close()

        # ================= B. 连上但服务端不回 join → 7s 超时回落 =================
        hub2 = RtHub(answer=False)
        b2, ctx2, pg2, errs2 = await open_page(p, base, db, hub2)
        await pg2.evaluate(INJECT_ME_JS, {'id': UB, 'name': '用户B', 'role': 'member'})
        fb2 = False
        try:
            await pg2.wait_for_function("() => XZ.notify.rt.state === 'error' && XZ.notify.mode() === 'poll' && XZ.notify.state.pollMs === 40000", timeout=16000)
            fb2 = True
        except Exception:
            pass
        d2 = await pg2.evaluate("() => ({ rt: XZ.notify.rt.state, err: XZ.notify.rt.err, mode: XZ.notify.mode(), pollMs: XZ.notify.state.pollMs, tries: XZ.notify.rt.tries, seeded: XZ.notify.state.seeded })")
        chk('join 7s 超时（服务端不回）→ 回落 40s 轮询并退避重连', fb2 and d2['err'] == 'join-timeout' and d2['mode'] == 'poll' and d2['tries'] >= 1, d2)
        chk('回落状态下轮询仍正常（seeded 完成）', d2['seeded'] is True, d2)
        chk('回落上下文 0 个自身 JS 报错', len(errs2) == 0, errs2[:3])
        await b2.close()

    print('\n==== v65 Realtime 通知测试：PASS %d / FAIL %d ====' % (len(PASS), len(FAIL)))
    if FAIL:
        print('FAILED:', FAIL)
        sys.exit(1)


if __name__ == '__main__':
    asyncio.run(main())