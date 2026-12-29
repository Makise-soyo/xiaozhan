# -*- coding: utf-8 -*-
"""v75 全站背景：主题面板「全站背景」一栏 —— 候选池 / 选中后两套皮肤全页统一 / 刷新保留 / 恢复默认 / 手机端
运行：/opt/python3.12/bin/python3 tools/pw_v75_bg.py
"""
import asyncio, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xz64_fake import *

PASS, FAIL = [], []


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS ' if ok else 'FAIL ') + name + ((' | ' + str(detail)) if detail != '' else ''), flush=True)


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
        ctx, pg, errs = await boot_user(b, base, '00000000-0000-4000-8000-000000000001', '测试员', 'admin', handler)

        # 1) 打开主题面板：出现「全站背景」一栏，18 个候选（默认 + 11 新图 + 6 旧壁纸）
        await pg.evaluate("() => { try{ closeThemePicker(); }catch(e){} openThemePicker(); }")
        await pg.wait_for_function("() => !!document.getElementById('bgPick')", timeout=5000)
        info = await pg.evaluate("""() => {
            const g = document.getElementById('bgPickGrid');
            const its = [...g.querySelectorAll('.bgpick-it')];
            return { n: its.length, ids: its.map(x => x.getAttribute('data-bgpick')),
                     on: its.filter(x => x.classList.contains('on')).map(x => x.getAttribute('data-bgpick')),
                     def: its[0].querySelector('.bgpick-def') ? its[0].querySelector('.bgpick-def').textContent : '',
                     imgOk: its.slice(1).every(x => !!x.querySelector('img') && /assets\\/img\\/wall\\/|assets\\/img\\/mygo|https:\\/\\//.test(x.querySelector('img').getAttribute('src'))) };
        }""")
        chk('主题面板出现「全站背景」：18 个候选（默认 + 11 新图 + 6 旧壁纸）', info['n'] == 18 and all(('w%02d' % i) in info['ids'] for i in range(1, 12)), {'n': info['n']})
        chk('默认项存在且初始选中默认', info['on'] == [''] and '默认' in info['def'], info['on'])
        chk('每个候选都有缩略图', info['imgOk'])
        wal = await pg.evaluate("() => [...document.querySelectorAll('#bgPickGrid .bgpick-it img')].filter(i => /wall/.test(i.src)).length")
        chk('11 张新图全部进入候选池', wal == 11, wal)

        # 2) 选 w01：写入 localStorage + html 属性 + 内联变量；MyGO 皮肤 html 背景变成所选图
        await pg.evaluate("() => document.querySelector('#bgPickGrid [data-bgpick=\"w01\"]').click()")
        await pg.wait_for_timeout(250)
        st = await pg.evaluate("""() => ({
            ls: localStorage.getItem('xzBgPick'),
            attr: document.documentElement.getAttribute('data-bgpic'),
            look: document.documentElement.getAttribute('data-look'),
            wall: document.documentElement.style.getPropertyValue('--xz-wall'),
            bg: getComputedStyle(document.documentElement).backgroundImage,
            on: [...document.querySelectorAll('#bgPickGrid .bgpick-it.on')].map(x => x.getAttribute('data-bgpick'))
        })""")
        chk('点击 w01：localStorage=xzBgPick=w01 / html[data-bgpic=w01] / 选中态高亮',
            st['ls'] == 'w01' and st['attr'] == 'w01' and st['on'] == ['w01'], {'ls': st['ls'], 'attr': st['attr'], 'on': st['on']})
        chk('MyGO 皮肤：整屏背景用上所选图（computed background-image 含 wall/w01.webp）',
            'wall/w01.webp' in st['bg'] and 'w01.webp' in st['wall'], {'wall': st['wall']})
        await pg.screenshot(path=os.path.join(SHOTS, 'v75_mygo_home_w01.png'))

        # 3) 切到其它页（音乐 / 相册）：仍是同一张
        await pg.evaluate("() => { try{ closeThemePicker(); }catch(e){} goTab('music'); }")
        try:
            await pg.wait_for_function("() => !!document.getElementById('muQ2')", timeout=15000)
        except Exception:
            pass
        m1 = await pg.evaluate("() => ({ bg: getComputedStyle(document.documentElement).backgroundImage, tab: document.documentElement.getAttribute('data-tab') })")
        chk('MyGO · 音乐页：整屏背景仍是所选图', 'wall/w01.webp' in m1['bg'], {'tab': m1['tab']})
        await pg.screenshot(path=os.path.join(SHOTS, 'v75_mygo_music_w01.png'))
        await pg.evaluate("() => { goTab('cinema'); }")
        await pg.wait_for_timeout(600)
        m2 = await pg.evaluate("() => ({ bg: getComputedStyle(document.documentElement).backgroundImage, tab: document.documentElement.getAttribute('data-tab') })")
        chk('MyGO · 影视页：整屏背景仍是所选图', 'wall/w01.webp' in m2['bg'], {'tab': m2['tab']})

        # 4) 切 Mujica 皮肤：body::before / 子页横幅 / 首页主视觉 都换成所选图
        await pg.evaluate("() => { goTab('music'); }")
        await pg.wait_for_timeout(500)
        await pg.evaluate("() => { setSkin('mujica', true, true); }")
        await pg.wait_for_timeout(500)
        mj = await pg.evaluate("""() => {
            const main = document.querySelector('main.xz-view');
            const cs = (el, ps) => ps ? getComputedStyle(el, ps).backgroundImage : getComputedStyle(el).backgroundImage;
            return { look: document.documentElement.getAttribute('data-look'),
                     bodyB: cs(document.body, '::before'),
                     bodyS: getComputedStyle(document.body, '::before').backgroundSize,
                     mainB: main ? cs(main, '::before') : '',
                     b: document.documentElement.style.getPropertyValue('--xz-mj-b'),
                     bs: document.documentElement.style.getPropertyValue('--xz-mj-bs') };
        }""")
        chk('Mujica 皮肤：body 氛围底换成所选图（cover）', mj['look'] == 'mujica' and 'wall/w01.webp' in mj['bodyB'] and 'cover' in mj['bodyS'], {'look': mj['look'], 'size': mj['bodyS']})
        chk('Mujica 皮肤：子页横幅换成所选图（变量 cover）', 'wall/w01.webp' in mj['mainB'] and mj['bs'] == 'cover', {'bs': mj['bs'], 'tail': mj['mainB'][-70:]})
        await pg.screenshot(path=os.path.join(SHOTS, 'v75_mujica_music_w01.png'))
        await pg.evaluate("() => { goTab('home'); }")
        await pg.wait_for_timeout(500)
        hm = await pg.evaluate("""() => {
            const h = document.querySelector('.home-hero');
            return { hero: h ? getComputedStyle(h).backgroundImage : '', bodyB: getComputedStyle(document.body, '::before').backgroundImage };
        }""")
        chk('Mujica 首页：主视觉 + 页面底图都是所选图', 'wall/w01.webp' in hm['hero'] and 'wall/w01.webp' in hm['bodyB'], {'hero': hm['hero'][-70:]})
        await pg.screenshot(path=os.path.join(SHOTS, 'v75_mujica_home_w01.png'))
        await pg.evaluate("() => { goTab('album'); }")
        await pg.wait_for_timeout(700)
        mj2 = await pg.evaluate("""() => { const m = document.querySelector('main.xz-view'); return { mainB: m ? getComputedStyle(m, '::before').backgroundImage : '', hero: '' }; }""")
        chk('Mujica 相册页：子页横幅仍是所选图', 'wall/w01.webp' in mj2['mainB'], {'tail': mj2['mainB'][-70:]})

        # 5) 恢复默认：变量清空、属性移除、回到按页配图
        await pg.evaluate("() => { openThemePicker(); }")
        await pg.wait_for_timeout(200)
        await pg.evaluate("() => document.querySelector('#bgPickGrid [data-bgpick=\"\"]').click()")
        await pg.wait_for_timeout(250)
        df = await pg.evaluate("""() => ({
            ls: localStorage.getItem('xzBgPick'), attr: document.documentElement.getAttribute('data-bgpic'),
            wall: document.documentElement.style.getPropertyValue('--xz-wall'),
            mjb: document.documentElement.style.getPropertyValue('--xz-mj-b'),
            mjbody: getComputedStyle(document.body, '::before').backgroundImage,
            on: [...document.querySelectorAll('#bgPickGrid .bgpick-it.on')].map(x => x.getAttribute('data-bgpick'))
        })""")
        chk('选「默认」：localStorage/属性/内联变量全清空，选中态回到默认',
            (not df['ls']) and (not df['attr']) and (not df['wall']) and (not df['mjb']) and df['on'] == [''], {'on': df['on']})
        chk('默认态 Mujica：氛围底回到原来的 mj-* 人偶拼图', 'mj-' in df['mjbody'], {'tail': df['mjbody'][-60:]})

        # 6) 选 w02 → 刷新页面：选择保留（本机记住）
        await pg.evaluate("() => document.querySelector('#bgPickGrid [data-bgpick=\"w02\"]').click()")
        await pg.wait_for_timeout(200)
        await pg.reload(wait_until='domcontentloaded', timeout=60000)
        await pg.wait_for_function('() => !!(window.__xzV64 || window.__xzV63)', timeout=30000)
        await pg.wait_for_timeout(600)
        rl = await pg.evaluate("() => ({ ls: localStorage.getItem('xzBgPick'), attr: document.documentElement.getAttribute('data-bgpic'), look: (document.documentElement.getAttribute('data-look')||''), b: document.documentElement.style.getPropertyValue('--xz-mj-b'), bodyB: getComputedStyle(document.body, '::before').backgroundImage })")
        chk('刷新后保留选择（data-bgpic=w02，所选图变量在刷新后立即重新生效）', rl['ls'] == 'w02' and rl['attr'] == 'w02' and 'wall/w02.webp' in rl['b'], {'attr': rl['attr'], 'look': rl['look']})
        # 刷新后是未登录壳（没有注入 me）→ 只验证启动阶段无报错
        chk('全流程 0 个页面 JS 报错', len(errs) == 0, errs[:3])

        # 7) 手机端 390px：面板里能选、选中生效、缩略图网格不溢出
        ctx3, pg3, errs3 = await boot_user(b, base, '00000000-0000-4000-8000-000000000003', '手机', 'member', handler, mobile=True)
        # 新上下文不共享 localStorage → 直接在手机页里点选
        await pg3.evaluate("() => { try{ closeThemePicker(); }catch(e){} openThemePicker(); }")
        await pg3.wait_for_function("() => !!document.getElementById('bgPick')", timeout=5000)
        mob = await pg3.evaluate("""() => {
            const box = document.querySelector('#themeSheet .theme-box').getBoundingClientRect();
            const items = [...document.querySelectorAll('#bgPickGrid .bgpick-it')];
            const r = items[items.length - 1].getBoundingClientRect();
            return { n: items.length, overflowX: r.right > box.right + 1, cols: getComputedStyle(document.getElementById('bgPickGrid')).gridTemplateColumns.split(' ').length };
        }""")
        chk('手机端 390px：18 个候选、3 列网格不横向溢出', mob['n'] == 18 and not mob['overflowX'] and mob['cols'] == 3, mob)
        await pg3.evaluate("() => document.querySelector('#bgPickGrid [data-bgpick=\"w05\"]').click()")
        await pg3.wait_for_timeout(300)
        await pg3.evaluate("() => { try{ closeThemePicker(); }catch(e){} }")
        mobs = await pg3.evaluate("() => ({ attr: document.documentElement.getAttribute('data-bgpic'), bg: getComputedStyle(document.documentElement).backgroundImage })")
        chk('手机端选中 w05 后整屏背景生效', mobs['attr'] == 'w05' and 'wall/w05.webp' in mobs['bg'], mobs['attr'])
        await pg3.screenshot(path=os.path.join(SHOTS, 'v75_mobile_w05.png'))
        chk('手机端 0 个页面 JS 报错', len(errs3) == 0, errs3[:3])

        await b.close()

    print('\nRESULT: PASS=%d FAIL=%d' % (len(PASS), len(FAIL)))
    if FAIL:
        print('FAILED:', FAIL)
        sys.exit(1)


if __name__ == '__main__':
    asyncio.run(main())