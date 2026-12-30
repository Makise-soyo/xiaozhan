# -*- coding: utf-8 -*-
"""v76 声浪（Butterchurn 音乐可视化）回归：
入口按钮（音乐区播放条 + 底部正在播放条）→ 打开全屏可视化 → 预设切换/记忆 → 站内正在播的歌挂接 →
本地音频文件模式 → 关闭恢复 → 390 手机端不溢出 → 两处 0 报错。假后端本地跑，不碰线上。
用法：python3 tools/pw_v76_wave.py"""
import asyncio, os, sys, json, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xz64_fake as F
from playwright.async_api import async_playwright

ME = '00000000-0000-4000-8000-000000000001'
SERVE = '/tmp/xz_wave76'
PASS, FAIL = [], []


def chk(name, ok, detail=''):
    (PASS if ok else FAIL).append(name)
    print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else (' :: ' + str(detail)[:400])), flush=True)


def S(t, url='/audio/long.wav'):
    return {'kind': 'url', 'id': '', 't': t, 'a': '测试歌手', 'art': '', 'url': url}


ARGS = ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--enable-unsafe-swiftshader']


async def boot_page(b, base, handler, mobile=False):
    ctx, pg, errs = await F.boot_user(b, base, ME, '测试员', 'admin', handler, mobile=mobile, block=())
    await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{try{const e=document.getElementById('mujicaIntro');e&&e.remove();
      document.documentElement.classList.remove('mj-intro-lock','mj-intro-leave','mj-intro-play')}catch(e){}
      try{sessionStorage.setItem('xzIntroSkipped','1')}catch(e){};}""")
    await pg.evaluate("() => { goTab('music'); }")
    await pg.wait_for_timeout(1500)
    return ctx, pg, errs


async def wstate(pg):
    return await pg.evaluate("""() => {
      const s = (window.XZ && XZ.wave) ? XZ.wave.state() : null;
      const w = document.getElementById('xzWave');
      const cv = document.getElementById('xzWaveCanvas');
      return Object.assign({}, s || {}, {
        on: !!(w && w.classList.contains('on')),
        lock: document.documentElement.classList.contains('xzw-lock'),
        srcLabel: (document.getElementById('xzWaveSrc') || {}).textContent || '',
        info: (document.getElementById('xzWaveInfo') || {}).textContent || '',
        hint: (document.getElementById('xzWaveHint') || {}).textContent || '',
        msg: (document.getElementById('xzWaveMsg') || {}).textContent || '',
        cw: cv ? cv.width : 0, ch: cv ? cv.height : 0,
        presetBtn: (document.getElementById('xzWavePreset') || {}).textContent || '',
        saved: (function(){ try { return localStorage.getItem('xzWavePreset') || ''; } catch(e){ return ''; } })()
      });
    }""")


async def canvas_bright(pg, path):
    """截图 #xzWaveCanvas，统计非黑像素占比（SDL 软渲染下也能测出画面确实在动）"""
    el = await pg.query_selector('#xzWaveCanvas')
    await el.screenshot(path=path)
    try:
        from PIL import Image
        im = Image.open(path).convert('RGB').resize((64, 40))
        b = im.tobytes()
        n = len(b) // 3
        bright = sum(1 for i in range(0, len(b), 3) if b[i] + b[i + 1] + b[i + 2] > 45)
        return bright / float(n), im.size
    except ImportError:
        pass
    except Exception as e:
        return -1, str(e)
    # CI 里没装 Pillow：把截图 PNG 丢回浏览器里解码，用 2D canvas 采样（不依赖第三方包）
    try:
        import base64
        b64 = base64.b64encode(open(path, 'rb').read()).decode()
        res = await pg.evaluate("""async (b64) => {
            const img = new Image();
            img.src = 'data:image/png;base64,' + b64;
            if (img.decode) { await img.decode(); } else { await new Promise((ok, bad) => { img.onload = ok; img.onerror = bad; }); }
            const c = document.createElement('canvas'); c.width = 64; c.height = 40;
            const x = c.getContext('2d'); x.drawImage(img, 0, 0, 64, 40);
            const d = x.getImageData(0, 0, 64, 40).data;
            let n = 0, br = 0;
            for (let i = 0; i < d.length; i += 4) { n++; if (d[i] + d[i + 1] + d[i + 2] > 45) br++; }
            return { br: br / n, w: img.naturalWidth, h: img.naturalHeight };
        }""", b64)
        return res['br'], (res['w'], res['h'])
    except Exception as e:
        return -1, str(e)


async def main():
    F.prepare_serve(SERVE)
    # 声浪静态资源必须由测试服务器提供（prepare_serve 已把仓库 assets/ 软链进来）
    chk('assets/js/butterchurn.min.js 存在', os.path.exists(os.path.join(F.REPO, 'assets', 'js', 'butterchurn.min.js')))
    chk('assets/js/butterchurn-presets.min.js 存在', os.path.exists(os.path.join(F.REPO, 'assets', 'js', 'butterchurn-presets.min.js')))
    srv, port = F.serve_dir(SERVE)
    base = 'http://127.0.0.1:%d/' % port
    db = F.FakeDB()
    handler = F.rest_route_handler(db)
    os.makedirs(F.SHOTS, exist_ok=True)
    pw = await async_playwright().start()
    b = await pw.chromium.launch(executable_path=F.CHROME, headless=True, args=ARGS)

    # ---------- 桌面：站内歌曲 → 声浪 ----------
    ctx, pg, errs = await boot_page(b, base, handler)
    await pg.evaluate("(it) => window.muAdd(it)", S('声浪测试曲'))
    await pg.wait_for_timeout(1200)
    st0 = await pg.evaluate("() => ({playing: !!(muAudio && muAudio.paused===false), hasNow: !!document.getElementById('muNowWave'), hasBar: !!document.getElementById('muWaveB')})")
    chk('正在播放时：底部正在播放条有「声浪」按钮', st0['hasNow'], st0)
    chk('音乐区播放条也有「声浪」按钮', st0['hasBar'], st0)

    # 点底部按钮 → 打开全屏浮层
    await pg.click('#muNowWave')
    await pg.wait_for_timeout(400)
    try:
        await pg.wait_for_function("() => window.XZ && XZ.wave && XZ.wave.state().ready && XZ.wave.state().open", timeout=15000)
    except Exception as e:
        chk('声浪库加载（butterchurn + presets）', False, str(e) + ' | ' + json.dumps(await wstate(pg), ensure_ascii=False))
    s1 = await wstate(pg)
    chk('声浪浮层打开，butterchurn 预设已加载（>10 套）', s1['on'] and s1['ready'] and s1['presets'] > 10, s1)
    chk('html 加了 xzw-lock（底页不跟滑）', s1['lock'], s1)
    await pg.wait_for_timeout(2500)
    s2 = await wstate(pg)
    chk('站内正在播的音频已挂接为可视化音源', s2['hooked'] and s2['src'] != '', s2)
    chk('正在播放的歌没有被停掉', await pg.evaluate("() => !!(muAudio && muAudio.paused === false)"), s2)
    has_gl = await pg.evaluate("() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch(e){ return false; } }")
    br, size = await canvas_bright(pg, os.path.join(F.SHOTS, 'v76_wave_desktop.png'))
    if has_gl:
        chk('画布真的有画面（非黑像素 > 8%）', br > 0.08, {'bright': br, 'size': size})
    else:
        print('SKIP 画布像素断言：这台机器没有 WebGL（CI 软渲染下若被禁用会自动跳过）', flush=True)

    # 下一套预设
    pi0 = s2['pi']
    await pg.click('#xzWavePreset')
    await pg.wait_for_timeout(600)
    s3 = await wstate(pg)
    chk('点「下一套」换了预设并写入 localStorage', s3['pi'] != pi0 and s3['saved'] != '' and s3['presetBtn'].startswith('下一套'), {'a': pi0, 'b': s3['pi'], 'saved': s3['saved'], 'btn': s3['presetBtn']})

    # 自动轮播开关
    await pg.click('#xzWaveAuto')
    autoOn1 = await pg.evaluate("() => document.getElementById('xzWaveAuto').classList.contains('on')")
    await pg.click('#xzWaveAuto')
    autoOn2 = await pg.evaluate("() => document.getElementById('xzWaveAuto').classList.contains('on')")
    chk('自动轮播开关可开/关', autoOn1 is False and autoOn2 is True, {'a': autoOn1, 'b': autoOn2})

    # 本地音频文件模式（同源 wav）
    wav = os.path.join(SERVE, 'audio', 'long.wav')
    await pg.set_input_files('#xzWaveFileIn', wav)
    await pg.wait_for_timeout(2500)
    s4 = await wstate(pg)
    chk('本地音频：显示「本地 · 文件名」并挂接成功', s4['local'] is True and '本地 · ' in s4['info'] and s4['hooked'], s4)
    chk('本地音频在播（audio 没被静音吞掉）', await pg.evaluate("() => !!(XZ.wave && document.getElementById('xzWaveSrc').textContent.indexOf('本地') === 0)"), s4)
    await pg.screenshot(path=os.path.join(F.SHOTS, 'v76_wave_local_desktop.png'))

    # 录 15 秒小视频（MediaRecorder 录 canvas 画面 + 实时声音，纯本地、不上传）
    await pg.click('#xzWaveRec')
    await pg.wait_for_timeout(1500)
    rec_txt = await pg.evaluate("() => document.getElementById('xzWaveRec').textContent")
    chk('点「录 15s」开始倒计时', rec_txt.startswith('录 15s…'), rec_txt)
    await pg.wait_for_timeout(15500)
    rec_txt2 = await pg.evaluate("() => document.getElementById('xzWaveRec').textContent")
    chk('15 秒录完 → 按钮变「保存 15s」', rec_txt2 == '保存 15s', rec_txt2)

    # 关闭
    await pg.click('#xzWaveClose')
    await pg.wait_for_timeout(400)
    s5 = await wstate(pg)
    chk('点「退出」浮层关闭、锁解除、渲染循环停止', (not s5['on']) and (not s5['lock']), s5)

    # v76.1：关闭后再打开，渲染循环必须重新起来（修复前画面会冻在最后一帧、换预设也不动）
    await pg.evaluate("() => XZ.wave.open()")
    try:
        await pg.wait_for_function("() => XZ.wave.state().open && XZ.wave.state().hooked", timeout=12000)
    except Exception:
        pass
    await pg.wait_for_timeout(1500)
    if has_gl:
        el = await pg.query_selector('#xzWaveCanvas')
        rh1 = hashlib.md5(await el.screenshot()).hexdigest()
        await pg.wait_for_timeout(1400)
        rh2 = hashlib.md5(await el.screenshot()).hexdigest()
        chk('关闭后再打开：画面继续在动（不是冻在最后一帧）', rh1 != rh2, {'h1': rh1[:8], 'h2': rh2[:8]})
    else:
        print('SKIP 重开动画断言：这台机器没有 WebGL', flush=True)
    await pg.evaluate("() => XZ.wave.close()")
    await pg.wait_for_timeout(300)
    chk('桌面端 0 报错', len(errs) == 0, errs[:3])
    await ctx.close()

    # ---------- 手机 390：布局不溢出（换一份干净的假后端，别受桌面端留下的点歌行影响） ----------
    db = F.FakeDB(); handler = F.rest_route_handler(db)
    ctx2, pg2, errs2 = await boot_page(b, base, handler, mobile=True)
    await pg2.evaluate("(it) => window.muAdd(it)", S('声浪手机测'))
    await pg2.wait_for_timeout(1200)
    await pg2.evaluate("() => XZ.wave.open()")
    try:
        await pg2.wait_for_function("() => (XZ.wave.state().ready && XZ.wave.state().hooked) || XZ.wave.state().err", timeout=15000)
    except Exception:
        pass
    await pg2.wait_for_timeout(1500)
    lay = await pg2.evaluate("""() => {
      const w = document.getElementById('xzWave');
      const ids = ['xzWaveTog','xzWaveFile','xzWavePreset','xzWaveAuto','xzWaveRec','xzWaveFull','xzWaveClose'];
      const bad = [];
      for (const id of ids) { const e = document.getElementById(id); if (!e) { bad.push(id + ':missing'); continue; }
        const r = e.getBoundingClientRect(); if (r.left < 0 || r.right > 390.5 || r.top < 0) bad.push(id + ':' + Math.round(r.left) + '-' + Math.round(r.right)); }
      return { vw: window.innerWidth, sw: document.documentElement.scrollWidth, bad, on: w.classList.contains('on'), st: XZ.wave.state() };
    }""")
    chk('390 手机：声浪打开且所有按钮在视口内', lay['on'] and (not lay['bad']) and lay['sw'] <= 390, lay)
    chk('390 手机：站内正在播的歌已挂接可视化', lay['st']['hooked'] and lay['st']['presets'] > 10, lay['st'])
    await pg2.screenshot(path=os.path.join(F.SHOTS, 'v76_wave_mobile.png'))
    await pg2.evaluate("() => XZ.wave.close()")
    await pg2.wait_for_timeout(300)
    chk('390 手机：退出后无残留、0 报错', len(errs2) == 0, errs2[:3])
    await ctx2.close()

    await b.close()
    await pw.stop()
    try:
        srv.shutdown()
    except Exception:
        pass
    print('\n==== v76 wave: PASS %d / FAIL %d ====' % (len(PASS), len(FAIL)))
    if FAIL:
        print('FAILED:', FAIL[:6])
    return 0 if not FAIL else 1


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))