# -*- coding: utf-8 -*-
"""v64 回归 · 7 人同时在线（v64b 懒加载分块 + PWA/通知层接入后）：KTV 式点歌台 + 放映厅点播 规则 / 并发稳定性测试
运行：/opt/python3.12/bin/python3 tools/pw_v64_multi.py
判定：全部 PASS 才输出 OK
"""
import asyncio, os, sys, json, time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *

CHROME = os.environ.get('XZ_CHROME') or ('/usr/local/bin/chromium' if os.path.exists('/usr/local/bin/chromium') else None)
USERS = [(u'00000000-0000-4000-8000-00000000000%d' % i, u'用户%d' % i, 'admin' if i == 1 else 'member') for i in range(1, 8)]

PASS, FAIL = [], []


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS ' if ok else 'FAIL ') + name + ((' | ' + str(detail)) if detail != '' else ''), flush=True)


QSTATE_JS = """() => {
  const clean = s => String(s || '').replace(/(?:📌 *)?置顶|(?:⬆ *)?顶歌位 · 下一首|(?:▶ *)?正在播放/g, '').trim();
  const list = (muQ || []).map(x => ({ t:x.t, id:String(x._reqId||''), pin:!!x.pinAt, bump:!!x.bumpAt }));
  return {
    list, names: list.map(x => x.t), pins: list.filter(x => x.pin).length, bumps: list.filter(x => x.bump).length,
    cur: String(muCurReqId || (muLive && muLive.reqId) || ''),
    live: (muLive && muLive.state !== 'stop') ? { t: muLive.song && muLive.song.t, st: muLive.state, sid: String(muLive.sid), by: muLive.by } : null,
    role: muAudioRole,
    nowT: clean((document.querySelector('#muQ2 .v63-now .mu-t b') || {}).textContent || ''),
    rowsT: [...document.querySelectorAll('#muQ2 .v63-q:not(.v63-now) .mu-t b')].map(b => clean(b.textContent)),
    rawNow: (document.querySelector('#muQ2 .v63-now') || {}).className || '',
    hint: !!document.querySelector('#muQ2 .v63-ktv-hint'),
  };
}"""


async def qs(pg):
    return await pg.evaluate(QSTATE_JS)


async def add_song(pg, base, title, dur='short'):
    await pg.evaluate("(it) => window.muAdd(it)", {'kind': 'url', 'url': base + 'audio/%s.wav' % dur, 't': title, 'a': '测试歌手', 'art': ''})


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
        pages, ctxs, errs = {}, {}, {}
        t_start = time.time()

        async def boot(i):
            uid, name, role = USERS[i]
            ctx, pg, er = await boot_user(b, base, uid, name, role, handler)
            pages[i], ctxs[i], errs[i] = pg, ctx, er

        # 并行打开 7 个独立浏览器上下文（= 7 位登录成员）
        await asyncio.gather(*[boot(i) for i in range(7)])
        for i in range(7):
            await pages[i].evaluate("() => { goTab('music'); }")
        for i in range(7):
            await pages[i].wait_for_function("() => !!document.getElementById('muQ2')", timeout=15000)
        await pages[0].wait_for_timeout(1500)

        boot = await pages[0].evaluate("() => ({ui:document.documentElement.getAttribute('data-xz-ui'), v63:!!window.__xzV63, v64:!!(window.__xzV64 && window.__xzV64b), patch:(XZPatch.list||[]).map(p=>p.name).join(',')})")
        chk('7 个上下文启动完成：ui=64 / __xzV63 + __xzV64/__xzV64b / XZPatch 含 ui63+pwa64', boot['ui'] in ('64', '65') and boot['v63'] and boot['v64'] and 'ui63' in boot['patch'] and 'pwa64' in boot['patch'], boot)

        # ============ 阶段 1：点歌不打断正在放的歌 ============
        print('--- 阶段 1：7 人依次点歌，只排队不打断', flush=True)
        await add_song(pages[0], base, '歌A', 'long')
        await pages[0].wait_for_timeout(900)
        s1 = await qs(pages[0])
        chk('空闲时 u1 点《歌A》直接开播（正在播放=歌A / 自己是主持人）', s1['live'] and s1['live']['t'] == '歌A' and s1['live']['st'] == 'play' and s1['role'] == 'lead' and s1['nowT'] == '歌A', s1['live'])
        a_sid = s1['live']['sid'] if s1['live'] else ''
        chk('点歌台显示 KTV 规则提示 + 正在播放行', s1['hint'] and 'v63-now' in s1['rawNow'], s1['rawNow'])

        names = ['歌B', '歌C', '歌D', '歌E', '歌F', '歌G']
        for k, nm in enumerate(names):
            await add_song(pages[k + 1], base, nm, 'short')
            await pages[k + 1].wait_for_timeout(120)
        try:
            await pages[0].wait_for_function("() => (muQ||[]).length === 7", timeout=9000)
        except Exception:
            pass
        await pages[0].wait_for_timeout(300)
        s1b = await qs(pages[0])
        chk('6 人陆续点歌后：u1 的《歌A》没被打断（还在播 / 同一个会话 / 队列共 7 首）',
            s1b['live'] and s1b['live']['t'] == '歌A' and s1b['live']['sid'] == a_sid and s1b['live']['st'] == 'play'
            and s1b['names'] == ['歌A', '歌B', '歌C', '歌D', '歌E', '歌F', '歌G'] and s1b['nowT'] == '歌A' and s1b['rowsT'] == names,
            {'live': s1b['live'], 'names': s1b['names']})
        fb_open = [json.loads(r['body'])['t'] for r in db.song_rows()]
        chk('服务端 requests 里 7 首都是 open，没有重复', len(fb_open) == 7 and sorted(fb_open) == sorted(['歌A'] + names), fb_open)
        # 等 follower 同步（live 轮询 1.5s + 队列 4s）
        await pages[2].wait_for_timeout(2500)
        s3 = await qs(pages[2]); s6 = await qs(pages[5])
        chk('跟随者 u3 看到同一首在播（歌A / follow）且队列一致',
            s3['live'] and s3['live']['sid'] == a_sid and s3['live']['t'] == '歌A' and s3['role'] == 'follow' and s3['nowT'] == '歌A' and s3['rowsT'] == names,
            {'live': s3['live'], 'nowT': s3['nowT'], 'rowsT': s3['rowsT']})
        chk('跟随者 u6 队列一致', s6['rowsT'] == names, s6['rowsT'])
        await pages[0].screenshot(path=os.path.join(SHOTS, 'v64_ktv_music_7p.png'))

        # ============ 阶段 2：顶歌 + 被顶清除 ============
        print('--- 阶段 2：顶歌 / 被顶清除', flush=True)
        rid = {x['t']: x['id'] for x in s1b['list']}
        lat = await pages[2].evaluate("(rid) => { const t0 = performance.now(); window.__xzV63.api.bump(rid); return performance.now() - t0; }", rid['歌E'])
        await pages[2].wait_for_timeout(700)   # 负载高时服务端对账链 ~1.2s 才走完，给足窗口
        s3 = await qs(pages[2])
        chk('u3 顶《歌E》：本地瞬发（<50ms）且歌E 变成顶歌位、排到队首', lat < 50 and s3['bumps'] == 1 and s3['rowsT'] == ['歌E', '歌B', '歌C', '歌D', '歌F', '歌G'] and s3['nowT'] == '歌A',
            {'lat': round(lat, 2), 'rowsT': s3['rowsT']})
        await pages[4].evaluate("(rid) => window.__xzV63.api.bump(rid)", rid['歌G'])
        await pages[4].wait_for_timeout(1200)
        s5 = await qs(pages[4])
        chk('u5 顶《歌G》：歌G 上位、原顶歌位《歌E》被顶掉并从点歌台清除', s5['bumps'] == 1 and s5['rowsT'] == ['歌G', '歌B', '歌C', '歌D', '歌F'] and '歌E' not in s5['names'],
            s5['rowsT'])
        rE = [r for r in db.rows_of('song') if json.loads(r['body']).get('t') == '歌E'][0]
        rG = [r for r in db.rows_of('song') if json.loads(r['body']).get('t') == '歌G'][0]
        bG = json.loads(rG['body'])
        chk('服务端：歌E status=done（清除），歌G body 带 bumpAt', rE['status'] == 'done' and bool(bG.get('bumpAt')), {'E': rE['status'], 'G.bumpAt': bG.get('bumpAt')})
        # u2 顶正在播放的歌 → 拒绝
        await pages[1].evaluate("(rid) => window.__xzV63.api.bump(rid)", rid['歌A'])
        await pages[1].wait_for_timeout(200)
        toast2 = await pages[1].evaluate("() => (document.getElementById('toast') || {}).textContent || ''")
        rA = [r for r in db.rows_of('song') if json.loads(r['body']).get('t') == '歌A'][0]
        chk('顶正在播放的《歌A》被拒绝（提示「正在放」，body 没写 bumpAt）', ('正在放' in toast2) and not json.loads(rA['body']).get('bumpAt'), toast2)
        await pages[6].wait_for_timeout(2300)
        s7 = await qs(pages[6])
        chk('围观者 u7 同步到：队列=歌G 顶歌位 + 歌E 已消失', s7['rowsT'] == ['歌G', '歌B', '歌C', '歌D', '歌F'], s7['rowsT'])

        # ============ 阶段 3：置顶 / 取消置顶 / 置顶不可被顶 ============
        print('--- 阶段 3：置顶 / 取消置顶 / 置顶免疫顶歌', flush=True)
        await pages[3].evaluate("(rid) => window.__xzV63.api.pin(rid)", rid['歌D'])
        await pages[3].wait_for_timeout(250)
        s4 = await qs(pages[3])
        chk('u4 置顶《歌D》：排最前（置顶区在顶歌位之前）', s4['pins'] == 1 and s4['rowsT'] == ['歌D', '歌G', '歌B', '歌C', '歌F'], s4['rowsT'])
        await pages[5].evaluate("(rid) => window.__xzV63.api.pin(rid)", rid['歌C'])
        await pages[5].wait_for_timeout(250)
        s6 = await qs(pages[5])
        chk('u6 再置顶《歌C》：最新置顶的最前 → 歌C、歌D', s6['pins'] == 2 and s6['rowsT'] == ['歌C', '歌D', '歌G', '歌B', '歌F'], s6['rowsT'])
        await pages[3].evaluate("(rid) => window.__xzV63.api.bump(rid)", rid['歌C'])
        await pages[3].wait_for_timeout(600)
        s4 = await qs(pages[3])
        toast4 = await pages[3].evaluate("() => (document.getElementById('toast') || {}).textContent || ''")
        rC = [r for r in db.rows_of('song') if json.loads(r['body']).get('t') == '歌C'][0]
        bC = json.loads(rC['body'])
        chk('顶已置顶的《歌C》被拒绝：不改变顺序、不写 bumpAt、歌G 没被顶掉', ('置顶' in toast4) and not bC.get('bumpAt') and s4['rowsT'] == ['歌C', '歌D', '歌G', '歌B', '歌F'], {'toast': toast4, 'rowsT': s4['rowsT']})
        await pages[5].evaluate("(rid) => window.__xzV63.api.unpin(rid)", rid['歌C'])
        await pages[5].wait_for_timeout(250)
        s6 = await qs(pages[5])
        chk('u6 取消置顶《歌C》：回到普通队列（原顺序位置）→ 歌D、歌G、歌B、歌C、歌F', s6['pins'] == 1 and s6['rowsT'] == ['歌D', '歌G', '歌B', '歌C', '歌F'], s6['rowsT'])
        # u2 顶《歌B》：原顶歌位《歌G》被清除，置顶《歌D》不受影响
        await pages[1].evaluate("(rid) => window.__xzV63.api.bump(rid)", rid['歌B'])
        await pages[1].wait_for_timeout(1000)
        s2 = await qs(pages[1])
        rG2 = [r for r in db.rows_of('song') if json.loads(r['body']).get('t') == '歌G'][0]
        rD = [r for r in db.rows_of('song') if json.loads(r['body']).get('t') == '歌D'][0]
        bD = json.loads(rD['body'])
        chk('u2 顶《歌B》：歌G 被顶掉清除（status=done），置顶《歌D》保持不动 → 歌D、歌B、歌C、歌F',
            s2['rowsT'] == ['歌D', '歌B', '歌C', '歌F'] and rG2['status'] == 'done' and bool(bD.get('pinAt')), {'rowsT': s2['rowsT'], 'G': rG2['status']})
        await pages[0].wait_for_timeout(4600)   # 等 u1（主持人）4s 队列轮询
        s1c = await qs(pages[0])
        chk('主持人 u1 同步到最终顺序：正在播 歌A / 后面 歌D(置顶)、歌B(顶歌位)、歌C、歌F',
            s1c['nowT'] == '歌A' and s1c['rowsT'] == ['歌D', '歌B', '歌C', '歌F'] and s1c['pins'] == 1 and s1c['bumps'] == 1, s1c['rowsT'])
        await pages[2].screenshot(path=os.path.join(SHOTS, 'v64_ktv_music_follower.png'))

        # ============ 阶段 4：放完自动接下一首（KTV 顺序整链） ============
        print('--- 阶段 4：歌A 放完 → 自动按 KTV 顺序连播 歌D → 歌B → 歌C → 歌F', flush=True)
        await pages[0].evaluate("""() => {
          window.__xz63Log = [];
          const _p = window.muPlayItem;
          window.muPlayItem = async function(it, idx, from){ try{ window.__xz63Log.push((it && it.t) || '?'); }catch(e){} return _p.apply(this, arguments); };
          try{ muAudio.currentTime = Math.max(0, muAudio.duration - 0.25); }catch(e){}
        }""")
        await pages[0].wait_for_timeout(1100)
        s1d = await qs(pages[0])
        chk('歌A 放完：自动接 置顶的《歌D》（不是按点歌顺序的 歌B）', s1d['live'] and s1d['live']['t'] == '歌D' and s1d['nowT'] == '歌D' and s1d['rowsT'] == ['歌B', '歌C', '歌F'],
            {'live': s1d['live'], 'rowsT': s1d['rowsT']})
        await pages[0].wait_for_timeout(13000)   # 歌D/B/C/F 各 1.2s，含切歌开销（留足负载余量）
        log = await pages[0].evaluate("() => window.__xz63Log || []")
        s1e = await qs(pages[0])
        chk('整链顺序 = 歌D → 歌B（顶歌位）→ 歌C → 歌F（普通队列原顺序）', log[-4:] == ['歌D', '歌B', '歌C', '歌F'], log)
        chk('全部放完后：队列空、会话结束、音乐停（无残留 popup）', s1e['live'] is None and s1e['names'] == [] and s1e['rowsT'] == [], {'live': s1e['live'], 'n': len(s1e['names'])})
        fb_all = [r for r in db.rows_of('song')]
        t2s = {json.loads(r['body']).get('t'): r['status'] for r in fb_all}
        chk('服务端 7 首歌全部 status=done', all(t2s.get(k) == 'done' for k in ['歌A', '歌B', '歌C', '歌D', '歌E', '歌F', '歌G']), t2s)
        await pages[4].wait_for_timeout(4600)
        s5b = await qs(pages[4])
        chk('跟随者 u5 同步到「已放完、队列清空」', s5b['live'] is None and s5b['names'] == [], {'live': s5b['live'], 'names': s5b['names']})

        # ============ 阶段 5：7 人同时点歌 / 同时顶歌 / 同时置顶（并发竞态） ============
        print('--- 阶段 5：7 人同时点歌 + 同时顶歌 + 同时置顶（并发竞态收敛）', flush=True)
        hs = ['歌H1', '歌H2', '歌H3', '歌H4', '歌H5', '歌H6', '歌H7']
        await asyncio.gather(*[add_song(pages[i], base, hs[i], 'long') for i in range(7)])
        await pages[0].wait_for_timeout(6000)
        sts = [await qs(pages[i]) for i in range(7)]
        sids = set(s['live']['sid'] for s in sts if s['live'])
        leads = [i for i, s in enumerate(sts) if s['role'] == 'lead']
        open_rows = db.song_rows()
        chk('7 人同时点歌：服务端正好 7 条 open 歌曲（无重复/无丢失）', len(open_rows) == 7 and sorted(json.loads(r['body'])['t'] for r in open_rows) == sorted(hs),
            [json.loads(r['body'])['t'] for r in open_rows])
        chk('7 人同时点歌：所有端收敛到同一个会话（同一 sid）、恰好 1 个主持人、队列都是 7 首',
            len(sids) == 1 and len(leads) == 1 and all(len(s['names']) == 7 and sorted(s['names']) == sorted(hs) for s in sts),
            {'sids': list(sids), 'leads': leads, 'lens': [len(s['names']) for s in sts]})
        await pages[0].screenshot(path=os.path.join(SHOTS, 'v64_ktv_music_7add.png'))

        # 找主持人页面 & 当前在播歌
        lead_i = leads[0] if leads else 0
        cur_t = sts[lead_i]['live']['t'] if sts[lead_i]['live'] else ''
        targets = [x for x in sts[lead_i]['names'] if x != cur_t][:3]
        rids = {x['t']: x['id'] for x in sts[lead_i]['list']}
        t_before = time.time()
        await asyncio.gather(*[pages[i].evaluate("(r) => window.__xzV63.api.bump(r)", rids[targets[i]]) for i in range(3)])
        await pages[0].wait_for_timeout(5600)
        sts2 = [await qs(pages[i]) for i in range(7)]
        order_set = set(tuple(s['rowsT']) for s in sts2)
        open_rows2 = db.song_rows()
        bumps_fb = [json.loads(r['body'])['t'] for r in open_rows2 if json.loads(r['body']).get('bumpAt')]
        chk('3 人同时顶 3 首不同的歌：所有端收敛到同一顺序、全局只有 1 个顶歌位、其余被顶掉的都清掉了',
            len(order_set) == 1 and all(s['bumps'] == 1 and s['pins'] == 0 for s in sts2) and len(bumps_fb) == 1 and (len(open_rows2) < 7),
            {'order': list(order_set)[:3], 'bumps_fb': bumps_fb, 'open': len(open_rows2)})
        cur_order = list(order_set)[0] if order_set else ()
        pin_targets = [t for t in cur_order if t != (sts2[lead_i]['nowT'] if sts2[lead_i]['nowT'] else '')][:2]
        if len(pin_targets) == 2:
            rids2 = {x['t']: x['id'] for x in sts2[lead_i]['list']}
            await asyncio.gather(*[pages[i].evaluate("(r) => window.__xzV63.api.pin(r)", rids2[pin_targets[i]]) for i in range(2)])
            await pages[0].wait_for_timeout(5600)
            sts3 = [await qs(pages[i]) for i in range(7)]
            order_set3 = set(tuple(s['rowsT']) for s in sts3)
            chk('2 人同时置顶 2 首：收敛一致、2 个置顶都排在队首（在顶歌位之前）',
                len(order_set3) == 1 and all(s['pins'] == 2 for s in sts3) and all(set(tuple(order_set3)[0][:2]) == set(pin_targets) for _ in [0]),
                {'order': list(order_set3), 'pins': [s['pins'] for s in sts3]})
        else:
            chk('2 人同时置顶 2 首：收敛一致、2 个置顶都排在队首', False, '候选不足: %s' % (cur_order,))
        # 结束本轮音乐
        leads3 = [i for i, s in enumerate(sts3) if s['role'] == 'lead'] if len(sts3) else []
        if leads3:
            await pages[leads3[0]].evaluate("() => { try{ muLiveStopSession(); }catch(e){} }")
        await pages[0].wait_for_timeout(2600)
        sts4 = [await qs(pages[i]) for i in range(7)]
        chk('主持人结束一起听后，7 端会话都归零（muLive 无残留）', all(s['live'] is None for s in sts4), [s['live'] for s in sts4])
        # 清掉服务端残留（把 H1..H7 标 done，方便放映厅阶段干净）
        for r in db.song_rows():
            r['status'] = 'done'

        # ============ 阶段 6：B 站放映厅 KTV 点播 ============
        print('--- 阶段 6：放映厅（B 站视频）点播不打断 / 顶歌清除 / 置顶 / 自动接播', flush=True)
        for i in range(7):
            await pages[i].evaluate("() => { goTab('cinema'); }")
        for i in range(7):
            await pages[i].wait_for_function("() => typeof ciList !== 'undefined' && Array.isArray(ciList)", timeout=12000)
        await pages[0].wait_for_timeout(1200)

        films = [('BV1xz63f1', '片1'), ('BV1xz63f2', '片2'), ('BV1xz63f3', '片3'), ('BV1xz63f4', '片4'), ('BV1xz63f5', '片5')]
        for bv, t in films:
            await pages[0].evaluate("(it) => ciAddToList(it, {silent:true})", {'bv': bv, 'page': 1, 't': t, 'a': 'UP主', 'cover': '', 'dur': 600})
            await pages[0].wait_for_timeout(150)
        await pages[0].wait_for_timeout(700)
        ci_rows = [r for r in db.rows_of('xz_cinema_item')]
        chk('u1 往片单加了 5 部 B 站视频', len(ci_rows) == 5, len(ci_rows))
        ui1 = await pages[0].evaluate("""() => ({
          hint: !!document.getElementById('xz63CiHint'),
          cards: document.querySelectorAll('#ciLobbyList .ci-card').length,
          playBtns: document.querySelectorAll('#ciLobbyList .ci-card .ci-play-item').length,
          bumpBtns: document.querySelectorAll('#ciLobbyList .ci-card [data-xz63-ci-bump]').length,
          pinBtns: document.querySelectorAll('#ciLobbyList .ci-card [data-xz63-ci-pin]').length,
          order: [...document.querySelectorAll('#ciLobbyList .ci-card .ci-card-t b')].map(b => b.textContent),
          rid1: (ciList.find(x => x.t === '片1') || {}).rid || ''
        })""")
        chk('片单卡片：5 张卡 + KTV 规则提示 + 每张卡都有 ▶点播 / ⬆顶歌 / 📌置顶',
            ui1['hint'] and ui1['cards'] == 5 and ui1['playBtns'] == 5 and ui1['bumpBtns'] == 5 and ui1['pinBtns'] == 5, ui1)

        # u1 点播 片1（空闲 → 直接开场）
        await pages[0].evaluate("(rid) => { const b = document.querySelector('#ciLobbyList .ci-card[data-rid=\"' + rid + '\"] .ci-play-item'); if (b) b.click(); }", ui1['rid1'])
        await pages[0].wait_for_timeout(900)
        c1 = await pages[0].evaluate("() => { const l = ciLiveOf(); return l ? { t:l.t, bv:l.bv, sid:String(l.sid), st:l.state } : null; }")
        chk('空闲时 u1 点播《片1》直接开场（ciLive=片1 / play）', bool(c1) and c1['t'] == '片1' and c1['st'] == 'play', c1)
        live_sid0 = c1['sid'] if c1 else ''
        await pages[2].wait_for_timeout(2600)
        c3 = await pages[2].evaluate("() => { const l = ciLiveOf(); return l ? { t:l.t, bv:l.bv, sid:String(l.sid) } : null; }")
        chk('跟随者 u3 同步看到《片1》正在放映', bool(c3) and c3['t'] == '片1' and c3['sid'] == live_sid0, c3)
        await pages[0].screenshot(path=os.path.join(SHOTS, 'v64_ktv_cinema_showing.png'))

        # u2 在放映中点播 片2 → 不打断
        rid2 = await pages[1].evaluate("() => (ciList.find(x => x.t === '片2') || {}).rid || ''")
        await pages[1].evaluate("(rid) => { const b = document.querySelector('#ciLobbyList .ci-card[data-rid=\"' + rid + '\"] .ci-play-item'); if (b) b.click(); }", rid2)
        await pages[1].wait_for_timeout(700)
        toast_u2 = await pages[1].evaluate("() => (document.getElementById('toast') || {}).textContent || ''")
        c2 = await pages[1].evaluate("() => { const l = ciLiveOf(); return l ? { t:l.t, sid:String(l.sid) } : null; }")
        r_f2 = [r for r in ci_rows if json.loads(r['body']).get('t') == '片2'][0]
        ok_u2 = bool(c2) and c2['t'] == '片1' and c2['sid'] == live_sid0 and bool(json.loads(r_f2['body']).get('queueAt')) and ('不打断' in toast_u2 or '不会打断' in toast_u2)
        chk('放映中 u2 点播《片2》：不打断（还在放片1 / 同一 sid），片2 进排队（body 带 queueAt），提示「不会打断」', ok_u2,
            {'live': c2, 'u1sid': live_sid0, 'sameSid': bool(c2) and c2['sid'] == live_sid0, 'toast': toast_u2, 'queueAt': json.loads(r_f2['body']).get('queueAt')})
        # 卡片状态
        card2 = await pages[1].evaluate("(rid) => { const c = document.querySelector('#ciLobbyList .ci-card[data-rid=\"' + rid + '\"]'); return c ? {tip: (c.querySelector('.ci-cover .v63-tag') || {}).textContent || '', btn: (c.querySelector('.ci-play-item') || {}).textContent || ''} : null; }", rid2)
        chk('片2 卡片显示「⏳ 已点播 · 等待」徽标 + 按钮变「已点播」', bool(card2) and '已点播' in card2['tip'] and '已点播' in card2['btn'], card2)

        # u3 顶 片3（无旧顶歌位）；u5 顶 片4 → 片3 被顶掉 + 从片单清除
        rid3 = await pages[2].evaluate("() => (ciList.find(x => x.t === '片3') || {}).rid || ''")
        await pages[2].evaluate("window.__xzV63.api.ciBump('" + rid3 + "')")
        await pages[2].wait_for_timeout(350)
        await pages[4].evaluate("() => { const x = ciList.find(v => v.t === '片4'); if (x) window.__xzV63.api.ciBump(String(x.rid)); }")
        await pages[4].wait_for_timeout(500)
        c5 = await pages[4].evaluate("""() => ({
          order: [...document.querySelectorAll('#ciLobbyList .ci-card .ci-card-t b')].map(b => b.textContent),
          bumps: document.querySelectorAll('#ciLobbyList .ci-card.is-bump').length,
          que: document.querySelectorAll('#ciLobbyList .ci-card.is-que').length,
          hasBang: !!ciList.find(x => x.t === '片3'),
        })""")
        del_rows = db.rows_of('xz_cinema_del')
        del_bvs = [json.loads(r['body']).get('bv') for r in del_rows]
        r_f4 = [r for r in ci_rows if json.loads(r['body']).get('t') == '片4'][0]
        chk('u5 顶《片4》：片4 上位、原顶歌位《片3》被顶掉并从片单清除（软删标记落库）',
            c5['bumps'] == 1 and c5['order'][0] == '片4' and ('片3' not in c5['order']) and (not c5['hasBang']) and ('BV1xz63f3' in del_bvs) and bool(json.loads(r_f4['body']).get('bumpAt')),
            {'order': c5['order'], 'del': del_bvs})

        # u6 置顶 片5 → 最前
        await pages[5].evaluate("() => { const x = ciList.find(v => v.t === '片5'); if (x) window.__xzV63.api.ciPin(String(x.rid)); }")
        # 放映厅的 KTV 元数据（pinAt/bumpAt）由 ciKtvSync 异步贴回；负载高时 u6 的列表要等一两轮才看得到片4 的顶歌位 → 按条件等最多 8s
        C6_JS = "() => ({ order: [...document.querySelectorAll('#ciLobbyList .ci-card .ci-card-t b')].map(b => b.textContent), pins: document.querySelectorAll('#ciLobbyList .ci-card.is-pin').length })"
        c6 = None
        for _ in range(32):
            c6 = await pages[5].evaluate(C6_JS)
            if c6['pins'] == 1 and c6['order'] == ['片5', '片4', '片2', '片1']:
                break
            await pages[5].wait_for_timeout(250)
        chk('u6 置顶《片5》：排最前（先于顶歌位的片4、已点播的片2）', c6['pins'] == 1 and c6['order'] == ['片5', '片4', '片2', '片1'], c6['order'])

        # u1 手动下一部 → 按 KTV 顺序：先置顶片5
        await pages[0].evaluate("() => { try{ ciNextItem(); }catch(e){} }")
        c1b = None
        for _ in range(32):
            await pages[0].wait_for_timeout(250)
            c1b = await pages[0].evaluate("() => { const l = ciLiveOf(); return l ? { t:l.t, sid:String(l.sid) } : null; }")
            if c1b and c1b['t'] == '片5' and c1b['sid'] != live_sid0:
                break
        chk('u1 点「下一部」：按 KTV 顺序切到置顶的《片5》（换新会话）', bool(c1b) and c1b['t'] == '片5' and c1b['sid'] != live_sid0, c1b)
        # ↓ 以下按条件等：v63 的自动接播是异步链（ciKtvSync ≤1.5s + 460ms 后开播 + 写库），负载高时 ~2-3s 才落到新 live，死等 1100ms 会误报
        async def ci_wait(pg, pred, timeout=10.0):
            t0 = time.time()
            last = None
            while time.time() - t0 < timeout:
                last = await pg.evaluate("() => { const l = ciLiveOf(); return { t: l ? l.t : null, live: l ? { t: l.t, sid: String(l.sid || '') } : null, list: (ciList || []).map(x => x.t) }; }")
                if pred(last):
                    return last
                await pg.wait_for_timeout(250)
            return last

        # u1 结束片5 → 自动接顶歌位 片4
        await pages[0].evaluate("() => { try{ ciEndShow(true); }catch(e){} }")
        c1c = await ci_wait(pages[0], lambda st: bool(st['live']) and st['live']['t'] == '片4')
        chk('《片5》放完：自动接顶歌位的《片4》', bool(c1c['live']) and c1c['live']['t'] == '片4', c1c)
        await pages[0].evaluate("() => { try{ ciEndShow(true); }catch(e){} }")
        c1d = await ci_wait(pages[0], lambda st: bool(st['live']) and st['live']['t'] == '片2' and st['live']['t'] != '片4')
        # 注意：c1d 可能正好抓到「片4 刚结束、片2 还没开」的中间态 → 再等到 live=片2 或超时
        if not (c1d['live'] and c1d['live']['t'] == '片2'):
            c1d = await ci_wait(pages[0], lambda st: bool(st['live']) and st['live']['t'] == '片2')
        chk('《片4》放完：自动接已点播排队的《片2》', bool(c1d['live']) and c1d['live']['t'] == '片2', c1d)
        await pages[0].evaluate("() => { try{ ciEndShow(true); }catch(e){} }")
        c1e = await ci_wait(pages[0], lambda st: st['live'] is None and st['list'] == ['片1'])
        chk('《片2》放完：没有 KTV 候选 → 不再乱播；片单只剩《片1》', c1e['live'] is None and c1e['list'] == ['片1'], c1e)
        del_bvs2 = [json.loads(r['body']).get('bv') for r in db.rows_of('xz_cinema_del')]
        item_bvs2 = [json.loads(r['body']).get('bv') for r in db.rows_of('xz_cinema_item')]
        # v70.8：自己的条目（片1-5 都是 u1 加的）放完自动移除时直接删行，不再写软删标记；只有删别人的行（片3 被 u5 顶掉）才写标记
        chk('片3 被顶掉写软删标记；片5/片4/片2 放完自动移除后条目已从库中消失（删行或标记均可）',
            ('BV1xz63f3' in del_bvs2) and all(bv not in item_bvs2 for bv in ['BV1xz63f5', 'BV1xz63f4', 'BV1xz63f2']),
            {'del': del_bvs2, 'items': item_bvs2})
        c4 = await ci_wait(pages[3], lambda st: st['live'] is None and st['list'] == ['片1'], timeout=15.0)
        c4 = {'live': c4['t'], 'list': c4['list']}
        chk('跟随者 u4 同步：放映已结束，片单只剩《片1》', c4['live'] is None and c4['list'] == ['片1'], c4)
        await pages[4].screenshot(path=os.path.join(SHOTS, 'v64_ktv_cinema_list.png'))

        # ============ 收尾：错误 & 耗时 ============
        all_errs, ext_errs = [], []
        for i in range(7):
            for e in errs[i]:
                # 外部 B 站播放器 iframe 的脚本异常（假 bvid / 测试环境被墙的接口 412 时它自己抛的）不算站内代码的问题
                raw = e.split(' @@ ')[0].strip()
                if ('hdslb.com' in e or 'bilibili.com' in e or 'bilivideo' in e or raw in ('Object', 'U')):
                    ext_errs.append('u%d: %s' % (i + 1, e[:60]))
                else:
                    all_errs.append('u%d: %s' % (i + 1, e))
        chk('7 个上下文全程 0 个 soyorin 自身未捕获 JS 报错（外部 B 站播放器脚本异常单独计数）', len(all_errs) == 0,
            {'own': all_errs[:8], 'external_bili_player': len(ext_errs), 'sample': ext_errs[:2]})
        dur = time.time() - t_start
        print('\n==== v63 7 人并发测试：PASS %d / FAIL %d  (%.1fs, REST 调用 %d 次) ====' % (len(PASS), len(FAIL), dur, db.calls), flush=True)
        if FAIL:
            print('FAILED:', FAIL, flush=True)
        await b.close()
    srv.shutdown()
    return 0 if not FAIL else 1


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))