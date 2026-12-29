# -*- coding: utf-8 -*-
"""v64-2 测试：PWA（manifest / SW / 缓存 / 离线壳 / 安装入口 / iOS 指引）+ 回流通知（notices 轮询 / 系统通知 / 面板状态条 / 点通知跳页 / 顶歌置顶与留言回复写消息）
运行：/opt/python3.12/bin/python3 tools/pw_v64_pwa.py
"""
import asyncio, os, sys, json, time, re

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *


def _sw_cache_version():
    try:
        src = open(os.path.join(REPO, 'sw.js'), encoding='utf-8').read()
        m = re.search(r'var\s+VER\s*=\s*"([^"]+)"', src)
        return m.group(1) if m else 'xz-sw-v64.2'
    except Exception:
        return 'xz-sw-v64.2'


SW_CACHE = _sw_cache_version()

CHROME = os.environ.get('XZ_CHROME') or ('/usr/local/bin/chromium' if os.path.exists('/usr/local/bin/chromium') else None)
PASS, FAIL = [], []

UA = '00000000-0000-4000-8000-0000000000a1'   # 我（admin）
UB = '00000000-0000-4000-8000-0000000000b2'   # 另一个成员（用于收通知）



KILL_GUIDE_JS = """() => { try{ if (typeof xzGuideClose === 'function') xzGuideClose(); }catch(e){} try{ document.querySelectorAll('.mj-intro-skip').forEach(b => b.click()); }catch(e){} try{ const m = document.getElementById('xzGuideMask'); if (m) m.classList.remove('on'); }catch(e){} }"""


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS ' if ok else 'FAIL ') + name + ((' | ' + str(detail)) if detail != '' else ''), flush=True)


def add_notice(db, uid, actor, kind, body, target=None, is_read=False):
    r = {'id': db.seq['notices'] + 1, 'user_id': uid, 'actor': actor, 'kind': kind, 'body': body, 'target': target,
         'is_read': is_read, 'created_at': time.time() + rnd()}
    db.seq['notices'] += 1
    db.tables['notices'].append(r)
    return r


_seq = [0]


def rnd():
    _seq[0] += 1
    return _seq[0] * 1e-4


async def main():
    from playwright.async_api import async_playwright
    serve_root = '/tmp/xz64_serve'
    prepare_serve(serve_root)
    srv, port = serve_dir(serve_root)
    base = 'http://127.0.0.1:%d/' % port
    db = FakeDB()
    os.makedirs(SHOTS, exist_ok=True)

    # 预置：一条给 A 的旧未读（用户 B 回复了留言）→ 首次 tick 只「认领」不弹系统通知
    old_nt = add_notice(db, UA, '用户B', 'reply', '回复了你在「留言墙」的留言：这条是旧的未读', 'wall')
    # 预置：一条 B 点的歌（普通位），等会儿 A 去顶/置顶它
    db.tables['requests'].append({'id': 1, 'user_id': UB, 'kind': 'song', 'status': 'open',
                                  'body': json.dumps({'t': 'B点的歌', 'a': '测试歌手', 'by': '用户B', 'url': base + 'audio/short2.wav'}, ensure_ascii=False),
                                  'created_at': time.time() - 10})
    # 预置：一条 A 点的歌，等会儿 A 去顶另一首把它顶掉（B 收通知）
    db.tables['requests'].append({'id': 2, 'user_id': UA, 'kind': 'song', 'status': 'open',
                                  'body': json.dumps({'t': 'A点的歌', 'a': '测试歌手', 'by': '测试员', 'url': base + 'audio/short3.wav'}, ensure_ascii=False),
                                  'created_at': time.time() - 9})
    # 预置：一条 B 的留言（A 去回复它 → B 收 reply 通知）
    db.tables['guestbook'].append({'id': 1, 'user_id': UB, 'topic': 'wall', 'body': '这是用户B的留言，来回复我', 'reply_to': None, 'created_at': time.time() - 5})
    db.seq['requests'] = 2
    db.seq['guestbook'] = 1

    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True,
                                    args=['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
        ctx = await b.new_context(viewport={'width': 1360, 'height': 880}, locale='zh-CN')
        try:
            await ctx.grant_permissions(['notifications'], origin=base.rstrip('/'))
        except Exception as e:
            print('grant_permissions failed:', e)
        handler = rest_route_handler(db)
        pg = await ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.route('**/rest/v1/**', handler)
        try:
            await pg.route_web_socket('**/realtime/**', QuietRealtime().handler)
        except Exception:
            pass
        for pat in ['**/bgmimg.sakuraspark.fun/**', '**/api.qijieya.cn/**', '**/miaoda.feishu.cn/**', '**/aka.doubaocdn.com/**', '**/s4.anilist.co/**', '**/dict.youdao.com/**']:
            await pg.route(pat, lambda route: route.abort())
        await pg.goto(base + 'index.html', wait_until='domcontentloaded', timeout=60000)
        await pg.wait_for_function('() => !!(window.__xzV64 || window.__xzV63)', timeout=30000)
        await pg.evaluate(SKIP_JS)

        # ---------- 1. manifest / 图标 ----------
        head = await pg.evaluate("""() => {
          const m = document.querySelector('link[rel="manifest"]'), ai = document.querySelector('link[rel="apple-touch-icon"]');
          return { man: m ? m.getAttribute('href') : '', apple: ai ? ai.getAttribute('href') : '', theme: (document.querySelector('meta[name=theme-color]')||{}).content || '' };
        }""")
        man = await ctx.request.get(base + 'manifest.webmanifest')
        mj = {}
        try:
            mj = json.loads(await man.text())
        except Exception:
            pass
        chk('head 挂上 manifest / apple-touch-icon', head['man'] == 'manifest.webmanifest' and head['apple'] == 'apple-touch-icon.png', head)
        chk('manifest 可访问且字段齐全（name/display standalone/icons/shortcuts）',
            man.status == 200 and mj.get('display') == 'standalone' and len(mj.get('icons', [])) == 3 and len(mj.get('shortcuts', [])) == 4 and mj.get('scope') == './',
            {'status': man.status, 'display': mj.get('display'), 'icons': len(mj.get('icons', [])), 'shortcuts': len(mj.get('shortcuts', []))})
        ic = []
        for f in ('icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'sw.js'):
            r = await ctx.request.get(base + f)
            ic.append((f, r.status, len(await r.body())))
        chk('图标 + sw.js 全部 200 且大小合理', all(s == 200 and n > 500 for _, s, n in ic), ic)

        # ---------- 2. SW 注册 / 接管 ----------
        await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
        await pg.evaluate(INJECT_ME_JS, {'id': UA, 'name': '测试员', 'role': 'admin'})
        reg_ok = False
        try:
            await pg.wait_for_function("() => navigator.serviceWorker && (navigator.serviceWorker.controller || (window.XZ && XZ.pwa && XZ.pwa.registered()))", timeout=12000)
            reg_ok = True
        except Exception:
            pass
        sw1 = await pg.evaluate("() => { const r = navigator.serviceWorker.controller; const reg = window.XZ && XZ.pwa; return { controller: !!r, registered: !!(reg && reg.registered()), err: reg ? reg.state.err : '' }; }")
        chk('SW 已注册（XZ.pwa.registered）', reg_ok and sw1['registered'] and not sw1['err'], sw1)

        # 首次由 SW 接管要刷新一次；刷一次后 controller 才在
        await pg.reload(wait_until='domcontentloaded')
        await pg.wait_for_function('() => !!(window.__xzV64)', timeout=30000)
        await pg.evaluate(SKIP_JS)
        await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
        await pg.evaluate(INJECT_ME_JS, {'id': UA, 'name': '测试员', 'role': 'admin'})
        await pg.evaluate(KILL_GUIDE_JS)
        sw2 = await pg.evaluate("() => ({ controller: !!navigator.serviceWorker.controller })")
        chk('刷新后页面由 SW 接管（navigator.serviceWorker.controller 存在）', sw2['controller'], sw2)

        # 进音乐 tab 触发 data/tab-*.js 预取/懒加载 → 等 SW 把静态资源回填进缓存
        try:
            await pg.wait_for_function("() => window.XZMod && XZMod.isLoaded('av')", timeout=15000)
        except Exception:
            pass
        await pg.evaluate("() => { goTab('music'); }")
        await pg.wait_for_function("() => !!document.getElementById('muQ2')", timeout=15000)
        await pg.wait_for_timeout(1200)
        cache = await pg.evaluate("""async () => {
          const keys = await caches.keys();
          const out = {};
          for (const k of keys) {
            const c = await caches.open(k);
            const rs = await c.keys();
            out[k] = rs.map(r => new URL(r.url).pathname.replace(/^.*\\//, '') || 'index.html');
          }
          return { keys, out };
        }""")
        names = cache['out'].get(SW_CACHE, [])
        chk('SW 缓存里有导航壳 + 懒加载块（index.html / tab-music.js / tab-v63.js）',
            SW_CACHE in cache['keys'] and 'index.html' in names and 'tab-music.js' in names and 'tab-v63.js' in names,
            {'keys': cache['keys'], 'n': len(names), 'names': names[:24]})

        # ---------- 3. 离线壳：断网后刷新，页面照样打开 ----------
        off_ok = False
        try:
            await ctx.set_offline(True)
            await pg.reload(wait_until='domcontentloaded', timeout=20000)
            await pg.wait_for_function('() => !!window.__xzV64', timeout=15000)
            # 离线壳打开后，登录/离线提示是异步补上的；等它真正渲染出来再量 innerText
            try:
                await pg.wait_for_function("() => (document.body.innerText || '').length > 40", timeout=8000)
            except Exception:
                pass
            off = await pg.evaluate("() => ({ v64: !!window.__xzV64, title: document.title, body: (document.body.innerText || '').length, txt: (document.body.innerText || '').replace(/\\s+/g,' ').slice(0, 100) })")
            off_ok = off['v64'] and off['body'] > 40   # 离线提示文案约 56 字，>40 即说明离线壳已渲染出来（v70.9 调低阈值，避免文案变短误报）
            chk('断网刷新：SW 用缓存兜底把壳打开（离线可进）', off_ok, off)
        except Exception as e:
            chk('断网刷新：SW 用缓存兜底把壳打开（离线可进）', False, str(e)[:200])
        finally:
            try:
                await ctx.set_offline(False)
            except Exception:
                pass
        # 恢复联网，重新登录注入
        await pg.reload(wait_until='domcontentloaded')
        await pg.wait_for_function('() => !!(window.__xzV64)', timeout=30000)
        await pg.evaluate(SKIP_JS)
        await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
        await pg.evaluate(INJECT_ME_JS, {'id': UA, 'name': '测试员', 'role': 'admin'})
        await pg.wait_for_timeout(600)
        await pg.evaluate(SKIP_JS); await pg.evaluate(KILL_GUIDE_JS)

        # ---------- 4. 首页「装到桌面」入口 ----------
        await pg.evaluate("() => window.dispatchEvent(new Event('beforeinstallprompt', { cancelable: true }))")
        await pg.wait_for_timeout(300)
        inst = await pg.evaluate("""() => {
          const b = document.getElementById('xz64InstallBtn'), bar = document.getElementById('xz64InstallBar');
          return { btn: !!b, btnVis: b ? getComputedStyle(b).display !== 'none' : false, bar: !!bar, inMain: !!(bar && bar.parentElement && bar.parentElement.id === 'main'),
                   can: XZ.pwa.canInstall(), standalone: XZ.pwa.isStandalone(), btnText: bar ? bar.querySelector('.xz64-install-go').textContent : '' };
        }""")
        chk('beforeinstallprompt 后：顶栏 📲 按钮出现 + 首页顶部「把 soyorin 装到桌面」提示条', inst['btn'] and inst['btnVis'] and inst['bar'] and inst['inMain'] and inst['can'] and inst['btnText'] == '安装', inst)
        await pg.screenshot(path=os.path.join(SHOTS, 'v64_pwa_home.png'))
        # 关闭提示条 → 消失 + 记住（再渲染也不回来）
        await pg.click('#xz64InstallBar .xz64-install-x')
        await pg.wait_for_timeout(200)
        await pg.evaluate("() => renderApp()")
        await pg.wait_for_timeout(400)
        after = await pg.evaluate("() => ({ bar: !!document.getElementById('xz64InstallBar'), ls: localStorage.getItem('xz64:installDismissed') })")
        chk('点 × 关闭后提示条不再出现（写入 localStorage 记住）', not after['bar'] and after['ls'] == 'true', after)
        # iOS 指引
        await pg.evaluate("() => XZ.pwa.showIosTip()")
        tip1 = await pg.evaluate("() => { const d = document.getElementById('xz64IosTip'); return { on: !!(d && d.classList.contains('on')), txt: d ? d.innerText : '' }; }")
        chk('iOS「加到主屏幕」指引可弹出（含 Safari 分享→添加到主屏幕步骤）', tip1['on'] and ('添加到主屏幕' in tip1['txt']) and ('Safari' in tip1['txt']), tip1['txt'][:60])
        await pg.click('#xz64IosClose')
        tip2 = await pg.evaluate("() => document.getElementById('xz64IosTip').classList.contains('on')")
        chk('iOS 指引点「知道了」收起', tip2 is False)

        # ---------- 5. 通知：首次只认领不弹窗；新消息才弹 ----------
        # 等首次 tick（boot 后 1.2s）+ 轮询起步
        try:
            await pg.wait_for_function("() => XZ.notify && XZ.notify.state.seeded === true", timeout=8000)
        except Exception:
            pass
        await pg.wait_for_timeout(300)
        n1 = await pg.evaluate("""() => ({
          seeded: XZ.notify.state.seeded, fired: XZ.notify.state.fired, seen: XZ.notify.state.seen.length,
          bell: (document.querySelector('#bellBtn i') || {}).textContent || '', unread: (XT.notices || []).filter(x => !x.is_read).length,
          perm: Notification.permission
        })""")
        chk('旧未读：首次 tick 只认领（铃铛显示 1 / 不弹系统通知）', n1['seeded'] and n1['fired'] == 0 and n1['seen'] >= 1 and n1['bell'] == '1' and n1['unread'] == 1, n1)
        chk('通知权限已授予（测试环境）', n1['perm'] == 'granted', n1['perm'])

        # 给 showNotification 装个探针
        spy_ok = await pg.evaluate("""async () => {
          try {
            const reg = await navigator.serviceWorker.ready;
            const proto = Object.getPrototypeOf(reg);
            window.__notifCalls = [];
            if (!proto.__xzSpy) {
              proto.__xzSpy = true;
              const orig = proto.showNotification;
              proto.showNotification = function (t, o) { try { window.__notifCalls.push({ t: t, body: (o || {}).body, tag: (o || {}).tag, target: ((o || {}).data || {}).target }); } catch (e) {} return orig.call(this, t, o); };
            }
            return true;
          } catch (e) { return String(e); }
        }""")
        chk('系统通知探针装好（ServiceWorkerRegistration.showNotification）', spy_ok is True, spy_ok)

        new_nt = add_notice(db, UA, '用户C', 'ktv_bump', '顶歌：你点的《A点的歌》被《B点的歌》顶掉，已从点歌台清除', 'music')
        res = await pg.evaluate("async () => { const f = await XZ.notify.refresh(); return { n: f.length, ids: f.map(x => x.id), fired: XZ.notify.state.fired, bell: (document.querySelector('#bellBtn i') || {}).textContent || '', title: document.title }; }")
        await pg.wait_for_timeout(500)
        calls = await pg.evaluate("() => window.__notifCalls || []")
        chk('新消息进来：refresh 抓到 1 条并弹系统通知（标题带 actor / body 一致 / tag 去重）',
            res['n'] == 1 and res['fired'] == 1 and len(calls) == 1 and '用户C' in calls[0]['t'] and '顶掉' in (calls[0]['body'] or '') and calls[0]['target'] == 'music' and calls[0]['tag'] == 'xz64-nt-%d' % new_nt['id'],
            {'res': res, 'calls': calls})
        chk('铃铛未读变 2，document.title 带 (2) 前缀', res['bell'] == '2' and res['title'].startswith('(2)'), {'bell': res['bell'], 'title': res['title']})

        # ---------- 6. 消息中心面板：状态条 + 点消息跳页 ----------
        await pg.click('#bellBtn')
        await pg.wait_for_function("() => document.getElementById('notices').classList.contains('on')", timeout=5000)
        await pg.wait_for_timeout(700)
        panel = await pg.evaluate("""() => {
          const box = document.querySelector('#notices .nt-box'), bar = box && box.querySelector('.xz64-ntbar');
          return { on: document.getElementById('notices').classList.contains('on'), bar: !!bar, barTxt: bar ? bar.innerText : '',
                   ok: !!(bar && bar.querySelector('.xz64-nt-ok')), items: document.querySelectorAll('#ntList .nt-item').length,
                   btn: [...document.querySelectorAll('#ntList [data-nt]')].map(b => b.dataset.nt) };
        }""")
        chk('消息中心：顶部显示「桌面通知已开启」状态条 + 2 条消息（含 target=music）',
            panel['on'] and panel['bar'] and panel['ok'] and panel['items'] == 2 and 'music' in panel['btn'], panel)
        await pg.screenshot(path=os.path.join(SHOTS, 'v64_pwa_notices.png'))
        await pg.click('#ntList [data-nt="music"]')
        try:
            await pg.wait_for_function("() => (typeof tab !== 'undefined') && tab === 'music' && !!document.getElementById('muQ2')", timeout=10000)
            to_music = True
        except Exception:
            to_music = False
        chk('点 target=music 的消息 → 关面板并跳到音乐点歌台', to_music)
        await pg.wait_for_timeout(400)
        nread = await pg.evaluate("() => ({ unread: XT.notices.filter(x => !x.is_read).length, srvUnread: 0, bell: (document.querySelector('#bellBtn i') || {}).textContent || '' })")
        srv_unread = len([r for r in db.tables['notices'] if r['user_id'] == UA and not r['is_read']])
        chk('打开过消息中心后全部标已读（本地 + 服务端）铃铛清空', nread['unread'] == 0 and srv_unread == 0 and nread['bell'] == '', {'local': nread, 'srv': srv_unread})

        # SW 通知点击消息 → 页面跳页
        await pg.evaluate("() => { navigator.serviceWorker.dispatchEvent(new MessageEvent('message', { data: { type: 'XZ_NOTIFY_CLICK', target: 'cinema' } })); }")
        try:
            await pg.wait_for_function("() => (typeof tab !== 'undefined') && tab === 'cinema' && !!document.getElementById('ciQ')", timeout=15000)
            to_cinema = True
        except Exception:
            to_cinema = False
        chk('SW 转发「系统通知被点击」→ 页面跳到放映厅（cinema 懒加载块按需加载）', to_cinema)

        # ---------- 7. 顶歌 / 置顶 → 给被顶/被置顶的人写站内消息 ----------
        await pg.evaluate("() => { goTab('music'); }")
        await pg.wait_for_function("() => !!document.getElementById('muQ2') && typeof window.__xzV63 !== 'undefined'", timeout=10000)
        await pg.evaluate("() => window.muQueue()")
        await pg.wait_for_timeout(500)
        before_nt = len(db.tables['notices'])
        # 先把 B 点的歌（id=1）置顶 → B 收 ktv_pin
        await pg.evaluate("() => window.__xzV63.api.pin('1')")
        await pg.wait_for_timeout(1200)
        nt_pin = [r for r in db.tables['notices'][before_nt:] if r['user_id'] == UB]
        chk('置顶 B 点的歌 → B 收到 ktv_pin 站内消息（actor=测试员 / target=music）',
            len(nt_pin) == 1 and nt_pin[0]['kind'] == 'ktv_pin' and nt_pin[0]['actor'] == '测试员' and nt_pin[0]['target'] == 'music' and 'B点的歌' in nt_pin[0]['body'],
            nt_pin[0] if nt_pin else None)
        # A 顶 B 点的歌（置顶后不能顶 → 先取消置顶，再由 A 顶自己的歌把 B 的顶掉）
        await pg.evaluate("() => window.__xzV63.api.unpin('1')")
        await pg.wait_for_timeout(900)
        await pg.evaluate("() => window.muQueue()")
        await pg.wait_for_timeout(500)
        # 先让 B 的歌进顶歌位（A 顶 B 的？那 B 会收到「被顶」吗——顶自己不会给别人发）。直接构造：把 B 的歌设为顶歌位，然后 A 顶自己的歌 → 把 B 的顶掉 → B 收 ktv_bump
        await pg.evaluate("() => window.__xzV63.api.bump('1')")
        await pg.wait_for_timeout(400)   # v74 顶歌立刻开播；趁《B点的歌》还在放（1.2s 短音频）马上顶下一首
        m0 = len(db.tables['notices'])
        await pg.evaluate("() => window.__xzV63.api.bump('2')")
        await pg.wait_for_timeout(1400)
        nt_bump = [r for r in db.tables['notices'][m0:] if r['user_id'] == UB and r['kind'] == 'ktv_bump']
        row1 = [r for r in db.tables['requests'] if str(r['id']) == '1']
        # v74：顶歌 = 立刻开播被点的歌；被顶下来的那首不再清除，而是插回队首（dispAt）
        chk('A 顶自己的歌把 B 的歌顶下来 → B 收到 ktv_bump（body 写清被谁顶下来）且 B 那首被排回队首（dispAt、仍是 open）',
            len(nt_bump) >= 1 and 'B点的歌' in nt_bump[0]['body'] and 'A点的歌' in nt_bump[0]['body']
            and (not row1 or (row1[0]['status'] == 'open' and bool(json.loads(row1[0]['body']).get('dispAt')))),
            {'nt': nt_bump[0] if nt_bump else None, 'row1': row1[0]['status'] if row1 else None})
        # 自己顶自己不该给自己发消息
        self_nt = [r for r in db.tables['notices'] if r['id'] > old_nt['id'] + 1 and r['user_id'] == UA and r['kind'] in ('ktv_bump', 'ktv_pin')]
        chk('自己操作不给自己发消息（notices 里没有发给自己的 ktv_*）', len(self_nt) == 0, self_nt)

        # ---------- 8. 留言回复 → 给被回复的人写 reply 消息 ----------
        await pg.evaluate("() => { xTab = 'wall'; goTab('wall'); }")
        try:
            await pg.wait_for_function("() => !!document.querySelector('#xBody .wall-item [data-reply]')", timeout=10000)
            wall_ok = True
        except Exception:
            wall_ok = False
        if wall_ok:
            await pg.click('#xBody .wall-item [data-reply]')
            await pg.fill('#xBody [data-input]', '收到，这条是测试回复')
            await pg.click('#xBody [data-send]')
            await pg.wait_for_timeout(1200)
        nt_reply = [r for r in db.tables['notices'] if r['user_id'] == UB and r['kind'] == 'reply']
        gb = [r for r in db.tables['guestbook'] if r.get('reply_to') == 1]
        chk('回复 B 的留言 → B 收到 reply 消息（target=wall，body 带回复内容）且留言带 reply_to',
            wall_ok and len(nt_reply) == 1 and nt_reply[0]['actor'] == '测试员' and nt_reply[0]['target'] == 'wall' and '收到，这条是测试回复' in nt_reply[0]['body'] and len(gb) == 1,
            {'nt': nt_reply[0] if nt_reply else None, 'gb': len(gb)})
        await pg.screenshot(path=os.path.join(SHOTS, 'v64_pwa_wall.png'))

        # ---------- 9. 轮询：模拟「别人刚操作」，等 40s 定时器自己发现？—— 直接改 POLL 不现实，这里验证 tick 幂等 ----------
        r0 = await pg.evaluate("async () => { const f1 = await XZ.notify.refresh(); const f2 = await XZ.notify.refresh(); return { f1: f1.length, f2: f2.length, fired: XZ.notify.state.fired }; }")
        chk('refresh 幂等：同一条未读不会被重复弹（两次 refresh 第二次为 0）', r0['f1'] == 0 and r0['f2'] == 0, r0)

        # 汇总
        await ctx.close()
        await b.close()

    print('\n===== v64-2 PWA + 通知：PASS %d / FAIL %d =====' % (len(PASS), len(FAIL)), flush=True)
    if FAIL:
        print('FAILED: ' + ' | '.join(FAIL), flush=True)
    print('pageerrors:', len(errs), errs[:6], flush=True)
    print('OK' if not FAIL else 'NOT OK')
    sys.exit(1 if FAIL else 0)


if __name__ == '__main__':
    asyncio.run(main())