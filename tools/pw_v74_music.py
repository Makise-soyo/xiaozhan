# -*- coding: utf-8 -*-
"""v74 回归：歌单整体进点歌台（歌单块）+ 顶歌即播（被顶排置顶后第一位）+ 移除歌单 + 空队列点歌直接播。
全部走本地假后端 tools/xz64_fake.py，不碰线上。用法：python3 tools/pw_v74_music.py"""
import asyncio, os, sys, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xz64_fake as F
from playwright.async_api import async_playwright

ME = '00000000-0000-4000-8000-000000000001'
OTHER = '00000000-0000-4000-8000-000000000002'
SERVE = '/tmp/xz_regress74'
PASS, FAIL = [], []


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS' if ok else 'FAIL'), name, '' if ok else (':: ' + str(detail)[:400]), flush=True)


def S(t, url='/audio/long.wav'):
    return {'kind': 'url', 'id': '', 't': t, 'a': '测试歌手', 'art': '', 'url': url}


async def boot():
    F.prepare_serve(SERVE)
    srv, port = F.serve_dir(SERVE)
    base = 'http://127.0.0.1:%d/' % port
    db = F.FakeDB()
    handler = F.rest_route_handler(db)
    p = await async_playwright().start()
    b = await p.chromium.launch(executable_path=F.CHROME, headless=True,
                                args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
    return p, b, base, handler, db, srv


async def prep(pg):
    await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{try{const e=document.getElementById('mujicaIntro');e&&e.remove();document.documentElement.classList.remove('mj-intro-lock','mj-intro-leave','mj-intro-play')}catch(e){};try{sessionStorage.setItem('xzIntroSeen','1')}catch(e){}}")
    await pg.evaluate("()=>{window.__toasts=[]; const o=window.toast; window.toast=function(m){window.__toasts.push(String(m)); return o&&o.apply(this,arguments)};}")
    await pg.evaluate("() => { goTab('music'); }")
    await pg.wait_for_timeout(1500)


async def newpage(b, base, handler, uid=ME, name='测试员', role='admin'):
    ctx, pg, errs = await F.boot_user(b, base, uid, name, role, handler, mobile=False, block=())
    await prep(pg)
    return ctx, pg, errs


async def stop(p, b, srv):
    try: await b.close()
    except Exception: pass
    try: srv.shutdown()
    except Exception: pass
    try: await p.stop()
    except Exception: pass


async def state(pg):
    return await pg.evaluate("""() => {
      const mm = (typeof muNowModel === 'function') ? muNowModel() : null;
      return {
        q: (muQ||[]).map(x => ({id:String(x._reqId), t:x.t, blk:x.type==='plblock', idx:x.idx||0, n:(x.songs||[]).length, pin:!!x.pinAt, disp:!!x.dispAt})),
        cur: String(muCurReqId||''), playing: !!(muAudio && !muAudio.paused), role: muAudioRole,
        nowT: (mm && mm.song && mm.song.t) || (mm && mm.t) || '',
        html: (document.getElementById('muQ2')||{}).innerHTML || ''
      };
    }""")


def others(st):
    return [x for x in st['q'] if x['id'] != st['cur']]


async def t_idle_and_auto_block():
    """空队列点歌直接播；播放中再点歌只排队；歌单整块进点歌台，自动一首首往下放、放完自己移出"""
    p, b, base, handler, db, srv = await boot()
    ctx, pg, errs = await newpage(b, base, handler)
    # 1) 点歌台空：点歌直接播
    await pg.evaluate("(it) => window.muAdd(it)", S('空队列第一首'))
    await pg.wait_for_timeout(1000)
    st = await state(pg)
    chk('idle-add: 点歌台空时点歌直接开播', st['playing'] and st['cur'] and len(st['q']) == 1 and st['q'][0]['t'] == '空队列第一首', st)

    # 2) 正在放时点歌 → 只排队不打断
    cur_before = st['cur']
    await pg.evaluate("(it) => window.muAdd(it)", S('排队第二首'))
    await pg.wait_for_timeout(700)
    st = await state(pg)
    chk('busy-add: 正在放时点歌只排队、不打断', st['cur'] == cur_before and st['playing'] and [x['t'] for x in st['q']].count('排队第二首') == 1 and st['nowT'] == '空队列第一首', st)

    # 歌单整块进点歌台（3 首短歌 1.2s，自动往下放）
    pl = {'name': '周末歌单', 'songs': [S('歌单A', '/audio/short.wav'), S('歌单B', '/audio/short.wav'), S('歌单C', '/audio/short.wav')]}
    await pg.evaluate("(pl) => window.muPlayList(pl, 0)", pl)
    await pg.wait_for_timeout(1200)
    st = await state(pg)
    blk = [x for x in st['q'] if x['blk']]
    blkrows = [r for r in db.song_rows() if json.loads(r['body']).get('type') == 'plblock']
    chk('pl-block: 歌单作为一整个块进点歌台，排在普通歌后面，不打断当前播放',
        len(blk) == 1 and blk[0]['n'] == 3 and blk[0]['idx'] == 0 and len(blkrows) == 1 and st['cur'] == cur_before and st['playing'], {'st': st, 'rows': len(blkrows)})
    chk('pl-block: 歌单块行显示「歌单 1/3」和「移除歌单」按钮', '歌单 1/3' in st['html'] and '移除歌单' in st['html'], st['html'][-500:])

    # 3) 让当前这首「空队列第一首」放完（真实 onended）→ 排队第二首（long）接着放；歌单块仍未动
    await pg.evaluate("()=>{ try{ muAudio.currentTime = muAudio.duration - 0.05; }catch(e){} }")
    await pg.wait_for_timeout(1200)
    st = await state(pg)
    chk('finish-normal: 普通歌放完自动接队列下一位', st['nowT'] == '排队第二首' and st['playing'], st)
    # 把「排队第二首」快放完 → 轮到歌单块，从第 1 首开始
    await pg.evaluate("()=>{ try{ muAudio.currentTime = muAudio.duration - 0.05; }catch(e){} }")
    await pg.wait_for_timeout(1400)
    st = await state(pg)
    blk = [x for x in st['q'] if x['blk']]
    chk('block-start: 轮到歌单块 → 从第 1 首开始放，当前项就是歌单块', len(blk) == 1 and st['cur'] == blk[0]['id'] and st['nowT'] == '歌单A' and st['playing'], st)
    chk('block-start: 当前行显示「歌单 1/3」', '歌单 1/3' in st['html'] and '正在播放' in st['html'], st['html'][-500:])

    # 4) 第 1 首放完 → 歌单块推进到第 2 首，进度落库
    await pg.wait_for_function("() => { const b=(muQ||[]).find(x=>x.type==='plblock'); return b && (b.idx||0) >= 1; }", timeout=4000)
    await pg.wait_for_timeout(350)
    st = await state(pg)
    blk = [x for x in st['q'] if x['blk']]
    body = [json.loads(r['body']) for r in db.song_rows() if json.loads(r['body']).get('type') == 'plblock']
    chk('pl-advance: 歌单块接着放下一首，进度写入服务器 idx=1，块仍在队列里',
        len(blk) == 1 and blk[0]['idx'] == 1 and st['nowT'] == '歌单B' and st['playing'] and body and body[0].get('idx') == 1,
        {'st': st, 'body_idx': body and body[0].get('idx')})

    # 5) 放完剩下两首 → 歌单放完：块自己移出队列、服务器行标 done、没歌了就停
    await pg.wait_for_function("() => !(muQ||[]).some(x=>x.type==='plblock') && !(muAudio && !muAudio.paused)", timeout=8000)
    row_done = []
    for _ in range(20):
        row_done = [r for r in db.rows if json.loads(r['body']).get('type') == 'plblock' and r['status'] == 'done']
        if row_done: break
        await pg.wait_for_timeout(200)
    await pg.wait_for_timeout(400)
    st = await state(pg)
    chk('pl-finish: 3 首全放完后歌单块自动移出点歌台并标 done，队列空了就停（点歌台回到空状态、没有幽灵正在播行）',
        len([x for x in st['q'] if x['blk']]) == 0 and len(row_done) == 1 and (not st['playing']) and '还没人点歌' in st['html'] and 'v63-now' not in st['html'],
        {'st': st, 'done': len(row_done)})
    chk('flow1: 页面 0 个 JS 报错', len(errs) == 0, errs[:3])
    await stop(p, b, srv)


async def t_bump_pin_remove():
    """顶歌即播 + 被顶排置顶后第一位 + 置顶/取消置顶 + 顶歌一个歌单块 + 移除歌单"""
    p, b, base, handler, db, srv = await boot()
    ctx, pg, errs = await newpage(b, base, handler)
    await pg.evaluate("(it) => window.muAdd(it)", S('普通A'))
    await pg.wait_for_timeout(900)
    await pg.evaluate("(it) => window.muAdd(it)", S('普通B'))
    await pg.wait_for_timeout(400)
    await pg.evaluate("(it) => window.muAdd(it)", S('普通C'))
    await pg.wait_for_timeout(600)
    st = await state(pg)
    assert st['cur'] and st['nowT'] == '普通A', st
    b_id = [x for x in st['q'] if x['t'] == '普通B'][0]['id']
    c_id = [x for x in st['q'] if x['t'] == '普通C'][0]['id']

    # 顶歌 C → C 立刻播；正在放的 A 被顶下来排第一
    await pg.evaluate("(rid) => window.__xzV63.api.bump(rid)", c_id)
    await pg.wait_for_timeout(900)
    st = await state(pg)
    oth = others(st)
    chk('bump-now: 顶歌把正在放的顶下来，被点的歌立刻开播', st['cur'] == c_id and st['playing'] and st['nowT'] == '普通C', st)
    chk('bump-disp: 被顶下来的 A 排在队列第一位（置顶之后），B 在它后面', oth and oth[0]['t'] == '普通A' and oth[0]['disp'] and oth[1]['t'] == '普通B', oth)
    disp_rows = [json.loads(r['body']) for r in db.song_rows() if json.loads(r['body']).get('dispAt')]
    chk('bump-disp: 被顶的歌落库带 dispAt', len(disp_rows) == 1 and disp_rows[0]['t'] == '普通A', disp_rows)
    t = await pg.evaluate("()=>window.__toasts")
    chk('bump-now: 提示说明了正在放和被顶的排到队首', any('已顶歌' in x and '普通C' in x and '普通A' in x and '队首' in x for x in t), t)

    # 置顶 B → 排最前（在「被顶的 A」之前）；取消置顶 → 回到 A 之后
    await pg.evaluate("(rid) => window.__xzV63.api.pin(rid)", b_id)
    await pg.wait_for_timeout(600)
    oth = others(await state(pg))
    chk('pin: 置顶新歌排在「被顶的 A」前面（置顶 → 被顶 → 普通）', oth[0]['t'] == '普通B' and oth[0]['pin'] and oth[1]['t'] == '普通A' and oth[1]['disp'], oth)
    await pg.evaluate("(rid) => window.__xzV63.api.unpin(rid)", b_id)
    await pg.wait_for_timeout(600)
    oth = others(await state(pg))
    chk('unpin: 取消置顶后回到普通区（被顶的 A 又回到最前）', oth[0]['t'] == '普通A' and oth[0]['disp'] and oth[1]['t'] == '普通B' and not oth[1]['pin'], oth)

    # 歌单块进队（正在放 C，所以只排队）
    pl = {'name': '要移除的歌单', 'songs': [S('歌单X'), S('歌单Y')]}
    await pg.evaluate("(pl) => window.muPlayList(pl, 0)", pl)
    await pg.wait_for_timeout(1500)
    st = await state(pg)
    blk = [x for x in st['q'] if x['blk']][0]
    chk('pl-queued: 正在放时点歌单 → 整块排队，当前播放不变', st['cur'] == c_id and st['nowT'] == '普通C' and blk['idx'] == 0, st)

    # 顶歌这个歌单块 → 立刻从它第 1 首开始放；正在放的 C 被顶下来排第一
    await pg.evaluate("(rid) => window.__xzV63.api.bump(rid)", blk['id'])
    await pg.wait_for_timeout(900)
    st = await state(pg)
    oth = others(st)
    chk('bump-block: 顶歌一个歌单块 → 立刻从它第 1 首开播', st['cur'] == blk['id'] and st['playing'] and st['nowT'] == '歌单X', st)
    chk('bump-block: 被顶的 C 排到队列第一，A/B 依次在后，歌单块自己就是正在放的那项',
        oth[0]['t'] == '普通C' and oth[0]['disp'] and oth[1]['t'] == '普通A' and oth[2]['t'] == '普通B' and not any(x['blk'] for x in oth), oth)

    # ✕ 移除歌单（正在放的就是这个块）→ 停掉、标 done、接队列下一首
    await pg.evaluate("(rid) => { document.querySelector('[data-xz63-rmpl=\"'+rid+'\"]').click(); }", blk['id'])
    await pg.wait_for_timeout(1500)
    st = await state(pg)
    row_done = any(r['id'] == int(blk['id']) and r['status'] == 'done' for r in db.rows)
    chk('rm-block: ✕ 移除歌单 → 块消失、服务器标 done、停下并接队列下一首（普通C）',
        len([x for x in st['q'] if x['blk']]) == 0 and row_done and st['cur'] != blk['id'] and st['nowT'] == '普通C' and st['playing'],
        {'st': st, 'row_done': row_done})
    t = await pg.evaluate("()=>window.__toasts")
    chk('rm-block: 提示「已移除歌单」', any('已移除歌单' in x for x in t), t)
    chk('flow2: 页面 0 个 JS 报错', len(errs) == 0, errs[:3])
    await stop(p, b, srv)


async def t_remove_last_and_persist():
    """队列只剩一个歌单块时移除 → 直接停；另一成员能看到歌单块；刷新后进度还在"""
    p, b, base, handler, db, srv = await boot()
    ctx, pg, errs = await newpage(b, base, handler)
    # 队列空 + 点歌单 → 直接开播
    await pg.evaluate("(pl) => window.muPlayList(pl, 0)", {'name': '最后一单', 'songs': [S('独苗', '/audio/long.wav')]})
    await pg.wait_for_timeout(1700)
    st = await state(pg)
    chk('idle-pl: 队列空时「播放全部」直接开播歌单第 1 首', st['playing'] and st['nowT'] == '独苗' and len([x for x in st['q'] if x['blk']]) == 1, st)
    blk = [x for x in st['q'] if x['blk']][0]
    await pg.evaluate("(rid) => window.__xzV63.api.removeBlock(rid)", blk['id'])
    await pg.wait_for_timeout(900)
    st = await state(pg)
    chk('rm-last: 队列只有这个歌单块时移除 → 停止播放、队列清空', (not st['playing']) and len(st['q']) == 0, st)

    # 换新场景：A 点歌开播，再放一个歌单块排队；成员 B 打开能看到块；A 顶歌单块切到它第 1 首，再按切歌推进到第 2 首；A 刷新后进度仍在
    await pg.evaluate("(it) => window.muAdd(it)", S('主持人歌'))
    await pg.wait_for_timeout(900)
    await pg.evaluate("(pl) => window.muPlayList(pl, 0)", {'name': '共享歌单', 'songs': [S('共享1'), S('共享2'), S('共享3')]})
    await pg.wait_for_timeout(1500)
    st = await state(pg)
    blk = [x for x in st['q'] if x['blk']][0]
    # B 打开
    ctx2, pg2, errs2 = await newpage(b, base, handler, OTHER, '朋友乙', 'member')
    st2 = await state(pg2)
    chk('other-user: 另一个成员打开就能看到歌单块（第 1/3 首）', len([x for x in st2['q'] if x['blk']]) == 1 and '共享歌单' in st2['html'] and '歌单 1/3' in st2['html'], {'q': st2['q'], 'html': st2['html'][-400:]})
    await ctx2.close()
    # A 顶歌单块 → 立刻从「共享1」开始放（主持人歌被顶下来）
    await pg.evaluate("(rid) => window.__xzV63.api.bump(rid)", blk['id'])
    await pg.wait_for_timeout(900)
    st = await state(pg)
    chk('bump-block2: 顶歌单块 → 立刻从第 1 首开播，原播放被顶下来排第一',
        st['cur'] == blk['id'] and st['nowT'] == '共享1' and others(st)[0]['t'] == '主持人歌' and others(st)[0]['disp'], st)
    # 切歌 → 歌单块推进到第 2 首并落库（接着放被顶下来的「主持人歌」）
    await pg.evaluate("() => { window.muNext(); }")
    await pg.wait_for_timeout(900)
    st = await state(pg)
    blk2 = [x for x in st['q'] if x['blk']][0]
    body = [json.loads(r['body']) for r in db.song_rows() if json.loads(r['body']).get('type') == 'plblock']
    chk('next: 歌单块正在放时切歌 → 进度 +1 落库（idx=1），队列顺序继续', blk2['idx'] == 1 and body and body[0].get('idx') == 1 and st['nowT'] == '主持人歌', {'st': st, 'body': body and body[0].get('idx')})

    # 刷新页面（重新注入登录态）：歌单块与进度从服务器恢复
    await pg.reload(wait_until='domcontentloaded')
    await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
    await pg.evaluate(F.SKIP_JS)
    await pg.evaluate(F.INJECT_ME_JS, {'id': ME, 'name': '测试员', 'role': 'admin'})
    await prep(pg)
    await pg.wait_for_timeout(1200)
    st = await state(pg)
    blk3 = [x for x in st['q'] if x['blk']]
    chk('persist: 刷新后歌单块仍在、进度不丢（来自服务器 idx=1）', len(blk3) == 1 and blk3[0]['idx'] == 1 and blk3[0]['n'] == 3 and '歌单 2/3' in st['html'], {'q': st['q'], 'html': st['html'][-400:]})
    chk('flow3: 页面 0 个 JS 报错', len(errs) == 0 and len(errs2) == 0, (errs[:2], errs2[:2]))
    await stop(p, b, srv)


async def main():
    await t_idle_and_auto_block()
    await t_bump_pin_remove()
    await t_remove_last_and_persist()
    print('\nPASS %d / FAIL %d' % (len(PASS), len(FAIL)))
    if FAIL:
        print('FAILED:', FAIL)
        sys.exit(1)


if __name__ == '__main__':
    asyncio.run(main())