# -*- coding: utf-8 -*-
"""v72 全站功能 · 10 人并发逐项检查（假后端补齐全业务表）
覆盖：
  A. 10 个独立上下文并发上线（通知 Realtime 订阅）
  B. 动漫资料库：10 人同时评分 / 标记看过 / 记集数进度（不丢、不重复、平均分正确）
  C. 相册：10 人同时上传照片 +「看到第几集」不冲突 + 10 人同时点赞同一张
  D. 每日签到：10 人同时签到（10 行、各 1 行）+ 留言墙 10 人并发发帖/回复/点赞
  E. 放映厅：10 人同时在场 → 1 人开播 9 人跟随 → 10 人并发弹幕 → 暂停/结束全端收敛
  F. 音乐：10 人并发播放计数（全站播放次数）不丢更新 + 在线心跳每用户 1 行
  G. 动态：10 人同时对同一条动态表态（10 行、计数 10）
  H. 10 个页面分别打开各主要功能页：全程 0 个自身未捕获 JS 报错 / 0 个假后端 5xx
运行：/opt/python3.12/bin/python3 tools/pw_v72_audit10.py
"""
import asyncio, os, sys, json, time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *
from xz72_fake import BigFakeDB, v72_route_handler, seed_profiles
from pw_v65_rt import RtHub

N = 10
USERS = [(u'00000000-0000-4000-8000-0000000000%02d' % i, u'成员%02d' % i, 'admin' if i == 1 else 'member') for i in range(1, N + 1)]
PASS, FAIL = [], []


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS ' if ok else 'FAIL ') + name + ((' | ' + str(detail)) if detail != '' else ''), flush=True)


class AuditDB(BigFakeDB):
    hub = None

    def handle(self, method, url, headers, body_bytes):
        n0 = len(self.tables['notices'])
        out = super().handle(method, url, headers, body_bytes)
        if ('/rest/v1/notices' in url) and method == 'POST' and self.hub is not None:
            for row in self.tables['notices'][n0:]:
                try:
                    self.hub.push('realtime:xz-nt-' + str(row['user_id']), dict(row))
                except Exception:
                    pass
        return out


async def pywait(pred, timeout=6.0, step=0.15):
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


async def boot_member(b, base, uid, name, role, handler, hub):
    ctx = await b.new_context(viewport={'width': 1280, 'height': 800}, locale='zh-CN')
    try:
        await ctx.grant_permissions(['notifications'], origin=base.rstrip('/'))
    except Exception:
        pass
    pg = await ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append((str(e)[:180] + ' @ ' + (getattr(e, 'stack', '') or '').replace('\n', ' / ')[:320]).strip()))
    await pg.route('**/rest/v1/**', handler)
    await pg.route('**/storage/v1/**', handler)
    await pg.route_web_socket('**/realtime/**', hub.handler)
    # 外链资源一律掐掉（插画 CDN / 词典 / B 站：JSONP 脚本与播放器脚本在 CI runner 上会因地区风控返回异常页，
    # 抛出的 'Request Error: unknow status' / 'Object' 属于第三方脚本噪声，不是本站在并发下的行为；与 pw_v64_live.py 同口径排除）
    for pat in ['**/bgmimg.sakuraspark.fun/**', '**/api.qijieya.cn/**', '**/miaoda.feishu.cn/**', '**/aka.doubaocdn.com/**',
                '**/s4.anilist.co/**', '**/dict.youdao.com/**', '**/*.hdslb.com/**', '**/*.bilibili.com/**',
                '**/*.bilivideo.com/**', '**/*.bilivideo.cn/**']:
        await pg.route(pat, lambda route: route.abort())
    await pg.goto(base + 'index.html', wait_until='domcontentloaded', timeout=60000)
    await pg.wait_for_function('() => !!(window.__xzV65 && window.__xzV64b)', timeout=30000)
    await pg.evaluate(SKIP_JS)
    await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
    await pg.evaluate(INJECT_ME_JS, {'id': uid, 'name': name, 'role': role})
    await pg.wait_for_timeout(600)
    await pg.evaluate(SKIP_JS)
    await pg.evaluate(HIDE_JS)
    return ctx, pg, errs


PHOTO_UPLOAD_JS = """async (i) => {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const g = c.getContext('2d'); g.fillStyle = '#3a7'; g.fillRect(0, 0, 64, 64);
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  const f = new File([blob], 'photo' + i + '.png', { type: 'image/png' });
  await handleFiles({ target: { files: [f], value: '' } });
  return 'ok';
}"""


async def main():
    from playwright.async_api import async_playwright
    serve_root = '/tmp/xz72_serve'
    prepare_serve(serve_root)
    srv, port = serve_dir(serve_root)
    base = 'http://127.0.0.1:%d/' % port
    db = AuditDB()
    seed_profiles(db, USERS)
    hub = RtHub()
    db.hub = hub
    handler = v72_route_handler(db)
    os.makedirs(SHOTS, exist_ok=True)
    t0 = time.time()

    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True,
                                    args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
        pages, ctxs, errs = {}, {}, {}

        async def boot(i):
            uid, name, role = USERS[i]
            ctx, pg, er = await boot_member(b, base, uid, name, role, handler, hub)
            pages[i], ctxs[i], errs[i] = pg, ctx, er

        print('--- 阶段 A：10 个独立上下文并发上线 + 通知订阅', flush=True)
        await asyncio.gather(*[boot(i) for i in range(N)])
        rt_ok = 0
        for i in range(N):
            try:
                await pages[i].wait_for_function("() => XZ.notify.rt && XZ.notify.rt.state === 'subscribed' && XZ.notify.state.seeded === true", timeout=20000)
                rt_ok += 1
            except Exception:
                pass
        topics = [t for t in set(hub.topics) if 'xz-nt-' in t]
        chk('10 人全部上线并连上 Realtime（10 条通知订阅各不同）', rt_ok == N and len(topics) == N, {'rt': rt_ok, 'topics': len(topics)})

        # ================= B. 动漫资料库 =================
        print('--- 阶段 B：10 人同时评分 / 标记看过 / 记集数进度', flush=True)
        await pages[0].evaluate("() => { goTab('anime'); }")
        await pages[0].wait_for_function("() => document.getElementById('alist') && (typeof loadRatings === 'function')", timeout=20000)
        ranks = await pages[0].evaluate("() => ANIME.filter(a => a && a.r).slice(0, 2).map(a => a.r)")
        ep_rank = await pages[0].evaluate("() => { const a = ANIME.find(x => x && x.e > 0) || ANIME[0]; return a.r; }")
        RA, RB = ranks[0], ranks[1]
        print('   使用番剧排名 rankA=%s rankB=%s epRank=%s' % (RA, RB, ep_rank), flush=True)
        async def rate_one(i):
            pg = pages[i]
            await pg.evaluate("() => { goTab('anime'); }")
            await pg.wait_for_function("() => document.getElementById('alist') && (typeof loadRatings === 'function')", timeout=20000)
            return await pg.evaluate("""async (o) => {
              await loadRatings(true);
              await setRating(o.a, 6 + (o.i % 5));
              await setRating(o.b, 8);
              await loadSocial(true);
              await toggleMark(o.a, true);
              return { r1: myRatings.get(o.a), r2: myRatings.get(o.b), marked: marks.get(o.a) === true };
            }""", {'a': RA, 'b': RB, 'i': i})
        rres = await asyncio.gather(*[rate_one(i) for i in range(N)])
        await pywait(lambda: len(db.tables['ratings']) >= 2 * N and len(db.tables['marks']) >= N, 8)

        async def ep_one(i):
            pg = pages[i]
            await pg.wait_for_function("() => document.getElementById('alist') && (typeof openAnimeSheet === 'function')", timeout=20000)
            await pg.evaluate("async () => { await loadXT(true); }")
            await pg.evaluate("(r) => openAnimeSheet(r)", ep_rank)
            await pg.wait_for_function("() => !!document.querySelector('#adEpSec [data-ep-step=\"1\"]')", timeout=15000)
            await pg.evaluate("() => { const b = document.querySelector('#adEpSec [data-ep-step=\"1\"]'); if (b) b.click(); }")
            await pg.wait_for_timeout(500)

        await asyncio.gather(*[ep_one(i) for i in range(N)])
        rk1 = [r for r in db.tables['ratings'] if int(r['anime_rank']) == int(RA)]
        rk2 = [r for r in db.tables['ratings'] if int(r['anime_rank']) == int(RB)]
        mk1 = [r for r in db.tables['marks'] if int(r['anime_rank']) == int(RA)]
        chk('10 人同时给同一部番打分：ratings 共 20 行（2 部×10 人）、无重复无丢失',
            len(db.tables['ratings']) == 2 * N and len(rk1) == N and len(rk2) == N and len(set(r['user_id'] for r in rk1)) == N,
            {'total': len(db.tables['ratings']), 'r1': len(rk1), 'r2': len(rk2)})
        agg = await pages[0].evaluate("""async (b) => { await loadRatings(true); const g = ratingAgg.get(b); return { avg: g && g.sum / g.n, n: g && g.n }; }""", RB)
        chk('10 人评分聚合正确：第 2 部 10 人评 8 分 → 均分 8.0 / 10 人', agg['n'] == N and abs(agg['avg'] - 8.0) < 1e-6, agg)
        chk('10 人同时标记看过：marks 10 行、每人 1 行', len(mk1) == N and len(set(r['user_id'] for r in mk1)) == N, len(mk1))
        ep = [r for r in db.rows_of('xz_anime_ep') if json.loads(r['body']).get('rank') == ep_rank]
        chk('10 人同时点「看到第几集」＋1：xz_anime_ep 10 行（每人 1 行、ep=1、无重复插入）',
            len(ep) == N and len(set(r['user_id'] for r in ep)) == N and all(json.loads(r['body']).get('ep') == 1 for r in ep),
            {'rows': len(ep), 'sample': ep[:1]})

        # ================= C. 相册 =================
        print('--- 阶段 C：相册 10 人并发上传 / 10 人同时点赞同一张 / 签到', flush=True)
        async def upload_one(i):
            pg = pages[i]
            await pg.evaluate("() => { goTab('album'); }")
            await pg.wait_for_function("() => document.getElementById('albumBody') && (typeof handleFiles === 'function') && !document.getElementById('albumBody').querySelector('.skeleton')", timeout=25000)
            await pg.evaluate(PHOTO_UPLOAD_JS, i)
            return True
        await asyncio.gather(*[upload_one(i) for i in range(N)])
        await pywait(lambda: len(db.tables['photos']) >= N, 10)
        phs = db.tables['photos']
        chk('10 人同时上传照片：photos 10 行、owner 各不同、storage_path 互不冲突',
            len(phs) == N and len(set(r['owner'] for r in phs)) == N and len(set(r['storage_path'] for r in phs)) == N and len(db.storage) == N,
            {'photos': len(phs), 'storage': len(db.storage)})
        pid = [r for r in phs if r['owner'] == USERS[0][0]][0]['id']
        await asyncio.gather(*[pages[i].evaluate("async (pid) => { await ensureLikes(true); await toggleLike('photo:' + pid); }", pid) for i in range(N)])
        await pywait(lambda: len([r for r in db.tables['likes'] if r['target'] == 'photo:%s' % pid]) >= N, 6)
        lk = [r for r in db.tables['likes'] if r['target'] == 'photo:%s' % pid]
        cnt = await pages[0].evaluate("async (pid) => { await ensureLikes(true); return likeCnt.get('photo:' + pid) || 0; }", pid)
        chk('10 人同时给同一张照片点赞：likes 10 行（每人 1 行）+ 页面计数 10', len(lk) == N and len(set(r['user_id'] for r in lk)) == N and cnt == N, {'db': len(lk), 'cnt': cnt})

        # 10 人并发签到
        async def checkin_one(i):
            pg = pages[i]
            await pg.wait_for_function("() => !!document.getElementById('ckBtn')", timeout=15000)
            for _ in range(3):
                enabled = await pg.evaluate("() => { const b = document.getElementById('ckBtn'); return !!(b && !b.disabled); }")
                if enabled:
                    await pg.evaluate("() => { const b = document.getElementById('ckBtn'); if (b && !b.disabled) b.click(); }")
                await pg.wait_for_timeout(450)
        await asyncio.gather(*[checkin_one(i) for i in range(N)])
        await pywait(lambda: len(db.tables['checkin']) >= N, 8)
        ck = db.tables['checkin']
        chk('10 人同时签到：checkin 10 行（每人 1 行，不重复）', len(ck) == N and len(set(r['user_id'] for r in ck)) == N, {'rows': len(ck), 'users': len(set(r['user_id'] for r in ck))})

        # ================= D. 留言墙 =================
        print('--- 阶段 D：留言墙 10 人并发发帖 + 回复 + 点赞', flush=True)
        async def wall_one(i):
            pg = pages[i]
            await pg.evaluate("() => { goTab('wall'); }")
            await pg.wait_for_function("() => !!document.querySelector('.thread [data-input]') && !!document.querySelector('.thread [data-send]')", timeout=20000)
            await pg.evaluate("""(i) => {
              const inp = document.querySelector('.thread [data-input]');
              inp.value = '墙测试-' + String(i + 1).padStart(2, '0');
              inp.dispatchEvent(new Event('input', { bubbles: true }));
              document.querySelector('.thread [data-send]').click();
            }""", i)
            return True
        await asyncio.gather(*[wall_one(i) for i in range(N)])
        await pywait(lambda: len([r for r in db.tables['guestbook'] if r.get('topic') == 'wall']) >= N, 10)
        wall = [r for r in db.tables['guestbook'] if r.get('topic') == 'wall']
        chk('10 人同时发留言：guestbook 10 行（topic=wall）、内容无重复无丢失',
            len(wall) == N and len(set(r['body'] for r in wall)) == N, len(wall))
        # 10 人同时点赞第一条留言
        wid = sorted(wall, key=lambda r: r['id'])[0]['id']
        await asyncio.gather(*[pages[i].evaluate("async (wid) => { await ensureLikes(true); await toggleLike('wall:' + wid); }", wid) for i in range(N)])
        await pywait(lambda: len([r for r in db.tables['likes'] if r['target'] == 'wall:%s' % wid]) >= N, 6)
        wlk = [r for r in db.tables['likes'] if r['target'] == 'wall:%s' % wid]
        chk('10 人同时给同一条留言点赞：likes 10 行', len(wlk) == N and len(set(r['user_id'] for r in wlk)) == N, len(wlk))
        # 每条留言都能被其他端读到（刷新留言墙 → 10 条）
        await pages[0].evaluate("() => { goTab('wall'); }")
        try:
            await pages[0].wait_for_function("() => document.querySelectorAll('.thread .wall-item').length >= %d" % N, timeout=12000)
            wal_ui = await pages[0].evaluate("() => document.querySelectorAll('.thread .wall-item').length")
        except Exception:
            wal_ui = await pages[0].evaluate("() => document.querySelectorAll('.thread .wall-item').length")
        chk('10 条留言在留言墙一次读全（单次读取上限 200 足够）', wal_ui >= N, wal_ui)

        # ================= E. 放映厅 =================
        print('--- 阶段 E：放映厅 10 人同时在场 / 开播跟随 / 并发弹幕 / 暂停结束', flush=True)
        for i in range(N):
            await pages[i].evaluate("() => { goTab('cinema'); }")
        for i in range(N):
            await pages[i].wait_for_function("() => (typeof ciStartShow === 'function') && (typeof ciSendChat === 'function')", timeout=25000)
        await pages[0].wait_for_function("() => (ciPresenceRows || []).length >= %d" % N, timeout=20000)
        pres = db.rows_of('xz_cinema_presence')
        uids = set()
        for r in pres:
            try:
                u = json.loads(r['body']).get('uid')
                if u:
                    uids.add(u)
            except Exception:
                pass
        chk('10 人同时进放映厅：presence 心跳覆盖 10 人（Realtime 掉线时 DB 兜底在线数=10）', len(pres) == N and len(uids) == N, {'rows': len(pres), 'uids': len(uids)})
        await pages[0].evaluate("() => { ciStartShow({ bv: 'BV1test0001', t: '并发测试片', dur: 120, page: 1, cover: '' }, {}); }")
        sid = await pages[0].evaluate("() => String(ciSid || (ciLive && ciLive.sid) || '')")
        async def all_follow():
            for i in range(1, N):
                st = await pages[i].evaluate("() => ({ role: ciRole, sid: String((ciLive && ciLive.sid) || ''), st: ciLive && ciLive.state })")
                if st['role'] != 'follow' or st['sid'] != sid or st['st'] != 'play':
                    return False
            return True
        followed = await pywait(all_follow, 20, 0.5)
        st0 = await pages[0].evaluate("() => ({ role: ciRole, sid: String(ciLive && ciLive.sid), st: ciLive && ciLive.state })")
        chk('u1 开播：9 名跟随者在 20s 内全部跟上同一场（同 sid / state=play）', followed and st0['role'] == 'lead', {'followed': followed, 'host': st0})

        # 10 人并发弹幕
        await asyncio.gather(*[pages[i].evaluate("(i) => { ciSendChat('弹幕-' + String(i + 1).padStart(2, '0')); }", i) for i in range(N)])
        await pywait(lambda: len(db.rows_of('xz_cinema_chat')) >= N, 8)
        chats = db.rows_of('xz_cinema_chat')
        chk('10 人同时发弹幕：xz_cinema_chat 10 行、互不覆盖', len(chats) == N and len(set(json.loads(r['body']).get('text') for r in chats)) == N, len(chats))
        # 后加入者（u10）拉历史能看到 10 条弹幕
        got = await pages[9].evaluate("async (sid) => { const ok = await ciChatLoadHistory(sid, true); return { ok, n: (ciChat || []).length }; }", sid)
        chk('弹幕历史一次读全：u10 拉取当场合计 10 条', got['ok'] and got['n'] == N, got)

        # 暂停 → 全端收敛
        await pages[0].evaluate("() => { ciPauseShow(); }")
        async def all_state(want):
            for i in range(1, N):
                s = await pages[i].evaluate("() => ({ st: ciLive && ciLive.state, sid: String((ciLive && ciLive.sid) || '') })")
                if s['st'] != want or s['sid'] != sid:
                    return False
            return True
        paused = await pywait(lambda: all_state('pause'), 15, 0.4)
        chk('主持人暂停：9 名跟随者在 15s 内收敛到 pause', paused)
        # 结束 → 全端回到 idle
        await pages[0].evaluate("() => { ciEndShow(false); }")
        async def all_idle():
            for i in range(1, N):
                s = await pages[i].evaluate("() => ({ role: ciRole, live: ciLive ? String(ciLive.sid) : '' })")
                if s['role'] != 'idle' or s['live']:
                    return False
            return True
        ended = await pywait(all_idle, 15, 0.4)
        chk('主持人结束放映：9 名跟随者在 15s 内全部回到 idle、无残留场次', ended)

        # ================= F. 音乐：播放计数并发 + 在线心跳 =================
        print('--- 阶段 F：音乐 10 人并发播放计数（mu_stat）+ 在线心跳', flush=True)
        for i in range(N):
            await pages[i].evaluate("() => { goTab('music'); }")
        for i in range(N):
            await pages[i].wait_for_function("() => (typeof muAdd === 'function') && (typeof muStatBump === 'function') && (typeof muStatFetch === 'function')", timeout=25000)
        SONG = {'kind': 'url', 'url': base + 'audio/short.wav', 't': '统计并发歌', 'a': '测试歌手', 'art': ''}
        await asyncio.gather(*[pages[i].evaluate("async (song) => { await muStatFetch(true); muStatBump(song); }", SONG) for i in range(N)])
        await asyncio.sleep(1.5)
        # 再各 bump 一次，确认累计（两轮之间没被覆盖）
        await asyncio.gather(*[pages[i].evaluate("(song) => { muStatBump(song); }", SONG) for i in range(N)])
        await asyncio.sleep(1.5)
        stat_rows = db.rows_of('mu_stat')
        total_db = 0
        for r in stat_rows:
            try:
                songs = (json.loads(r['body']) or {}).get('songs') or {}
                for k, v in songs.items():
                    if isinstance(v, dict) and (v.get('t') == '统计并发歌' or v.get('a') == '测试歌手'):
                        total_db += int(v.get('n') or 0)
            except Exception:
                pass
        got = await pages[0].evaluate("""async (song) => {
          await muStatFetch(true);
          const k = muStatKey(song);
          return { n: (muSongPlays[k] && muSongPlays[k].n) || 0, keys: Object.keys(muSongPlays).length };
        }""", SONG)
        chk('10 人并发播放同一首歌各 2 次：全站累计 = 20（不丢更新、不重复计数）', total_db == 20 and got['n'] == 20, {'db_total': total_db, 'ui_n': got['n'], 'rows': len(stat_rows)})
        mp = db.rows_of('mu_presence')
        mp_u = set()
        for r in mp:
            try:
                u = json.loads(r['body']).get('uid')
                if u:
                    mp_u.add(u)
            except Exception:
                pass
        chk('一起听在线心跳：mu_presence 每用户最多 1 行（10 人共 10 行以内、无重复行）', len(mp) <= N and len(set(r['user_id'] for r in mp)) == len(mp), {'rows': len(mp), 'uids': len(mp_u)})

        # ================= G. 动态表态 =================
        print('--- 阶段 G：动态 10 人同时对同一条动态表态', flush=True)
        await pages[0].evaluate("async () => { await renderFeed(); }")
        await pages[0].wait_for_function("() => !!document.querySelector('.xf-react[data-react]')", timeout=20000)
        info = await pages[0].evaluate("() => { const b = document.querySelector('.xf-react[data-react]'); return { tid: b.dataset.react, e: b.dataset.e }; }")
        async def react_one(i):
            pg = pages[i]
            await pg.evaluate("async () => { if (!document.querySelector('.xf-react[data-react]')) await renderFeed(); }")
            await pg.wait_for_function("(tid) => !!document.querySelector('.xf-react[data-react=\"' + tid + '\"]')", arg=info['tid'], timeout=15000)
            await pg.evaluate("""(tid) => {
              const b = [...document.querySelectorAll('.xf-react[data-react]')].find(x => x.dataset.react === tid);
              if (b && !b.disabled) b.click();
            }""", info['tid'])
        await asyncio.gather(*[react_one(i) for i in range(N)])
        await pywait(lambda: len(db.rows_of('xz_feed_react')) >= N, 8)
        reacts = [r for r in db.rows_of('xz_feed_react') if json.loads(r['body']).get('tid') == info['tid']]
        chk('10 人同时对同一动态表态：xz_feed_react 10 行（每人 1 行）', len(reacts) == N and len(set(json.loads(r['body']).get('uid') for r in reacts)) == N, len(reacts))
        re_cnt = await pages[0].evaluate("""async (tid) => {
          await renderFeed();
          await new Promise(r => setTimeout(r, 400));
          const b = [...document.querySelectorAll('.xf-react[data-react]')].find(x => x.dataset.react === tid);
          return b ? (b.querySelector('b') || {}).textContent : '';
        }""", info['tid'])
        chk('动态页重新拉取后该表态计数 = 10', str(re_cnt).strip() == '10', re_cnt)

        # ================= H. 各页打开 + 报错汇总 =================
        print('--- 阶段 H：10 个页面分别逛主要功能页 + 报错汇总', flush=True)
        tour = ['home', 'anime', 'album', 'wall', 'feed', 'members', 'music', 'cinema', 'english', 'rating']
        async def tour_one(i):
            pg = pages[i]
            for t in [tour[i], tour[(i + 3) % N]]:
                try:
                    await pg.evaluate("(t) => { goTab(t); }", t)
                    await pg.wait_for_timeout(900)
                except Exception:
                    pass
        await asyncio.gather(*[tour_one(i) for i in range(N)])
        await asyncio.sleep(0.8)
        all_errs, db_errs = [], list(db.errors)
        for i in range(N):
            for e in errs[i]:
                all_errs.append('u%d: %s' % (i + 1, e))
        print('原始 pageerror（前 6 条，含栈）:', all_errs[:6], flush=True)
        ext_noise = ('hdslb', 'bilibili', 'bilivideo', 'Request Error')
        own_errs = [e for e in all_errs if not any(k in e for k in ext_noise)]
        chk('10 端逛完各功能页：0 个自身未捕获 JS 报错（只排除 B 站外链脚本噪声）', len(own_errs) == 0, own_errs[:4])
        chk('假后端全程 0 个 5xx / 异常', len(db_errs) == 0, db_errs[:3])
        print('REST/Storage 调用总数（10 端全程）:', db.calls, flush=True)
        await b.close()

    el = time.time() - t0
    print('\n==== v72 全站 10 人并发逐项检查：PASS %d / FAIL %d  (%.1fs, REST 调用 %d 次) ====' % (len(PASS), len(FAIL), el, db.calls))
    if FAIL:
        print('FAILED:', FAIL)
        sys.exit(1)


if __name__ == '__main__':
    asyncio.run(main())
