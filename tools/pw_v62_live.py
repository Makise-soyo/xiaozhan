# -*- coding: utf-8 -*-
"""v62 线上实测：Edge headless 打开 https://makise-soyo.github.io/xiaozhan/
断言：ui=62 & data-xz-min=1 & __xzV62；进英语角只拉 en-meta + en-ky-00；词频排序前 5；
学习足迹 20 周网格 + 18 列热力图；点格切周只多拉 en-ky-03；回想模式；点词发音；标记学会写日志；
「未学会」筛选；390px 手机底栏 5 格 + 更多抽屉；全程无 pageerror。"""
import asyncio, os, sys, json

OUT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '_shots'))
EDGE = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
LIVE = 'https://makise-soyo.github.io/xiaozhan/'
FAKE_ME = """() => { me = {id:'00000000-0000-4000-8000-000000000001', username:'测试员', role:'admin', status:'approved', bio:'', fav:''}; try{ photos=[]; }catch(e){} renderApp(); return 'ok'; }"""
HIDE = """() => { const st=document.createElement('style'); st.textContent='.mu-stage,.xz-home-bar,.xz-toast,.xz-guide-mask{display:none!important}'; document.head.appendChild(st); }"""


async def main():
    from playwright.async_api import async_playwright
    os.makedirs(OUT, exist_ok=True)
    res = {'pass': [], 'fail': []}

    def chk(name, ok, detail=''):
        (res['pass'] if ok else res['fail']).append(name)
        print(('PASS ' if ok else 'FAIL ') + name + (' | ' + str(detail) if detail != '' else ''))
        sys.stdout.flush()

    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=EDGE, headless=True, args=['--no-sandbox', '--disable-gpu', '--hide-scrollbars'])
        ctx = await b.new_context(viewport={'width': 1400, 'height': 900}, locale='zh-CN')
        pg = await ctx.new_page()
        reqs, errs, sizes = [], [], {}
        pg.on('pageerror', lambda e: errs.append((str(e)[:140] + ' :: ' + (' | '.join((str(getattr(e, 'stack', '')) or '').splitlines()[:3]))[:300])))

        def on_resp(r):
            u = r.url
            if '/data/' not in u:
                return
            name = u.split('/')[-1].split('?')[0]
            async def grab():
                try:
                    sz = await r.request.sizes()
                    sizes[name] = {'resp': sz.get('responseBodySize'), 'status': r.status, 'enc': r.headers.get('content-encoding')}
                except Exception as e:
                    sizes[name] = {'err': str(e)[:60], 'status': r.status}
            asyncio.create_task(grab())
            reqs.append(name)
        pg.on('response', on_resp)

        await pg.goto(LIVE + 'index.html', wait_until='domcontentloaded', timeout=60000)
        await pg.wait_for_function('()=>!!window.__xzV62', timeout=30000)
        boot = await pg.evaluate("""()=>({ui:document.documentElement.getAttribute('data-xz-ui'), min:document.documentElement.getAttribute('data-xz-min'), v62:!!window.__xzV62, v61:!!window.__xzV61,
          patch:(XZPatch.list||[]).map(p=>p.name).join(','), info:window.__xzV62, fn:typeof drawEnKyBook+'/'+typeof enSpeak})""")
        chk('线上启动：ui=62 & data-xz-min=1 & __xzV62 & 补丁链含 ui62', boot['v62'] and boot['v61'] and boot['ui'] == '62' and boot['min'] == '1' and 'ui62' in boot['patch'] and boot['fn'] == 'function/function', boot)
        chk('线上首屏(登录卡)不请求 data/', len(reqs) == 0, reqs)

        await pg.evaluate("()=>{ const b=document.querySelector('.mj-intro-skip'); if(b) b.click(); }")
        await pg.wait_for_timeout(500)
        try:
            await pg.wait_for_function("()=>typeof sb !== 'undefined' && !!sb", timeout=20000)
        except Exception as _e:
            print('   [note] sb not ready:', str(_e)[:80])
        await pg.evaluate(FAKE_ME)
        await pg.wait_for_timeout(1200)
        await pg.evaluate("""()=>{ const els=[...document.querySelectorAll('button,a,span,div')].filter(e=>e.children.length===0 && (e.textContent||'').trim()==='跳过引导'); if(els[0]) els[0].click(); }""")
        await pg.wait_for_timeout(250)
        await pg.evaluate(HIDE)

        await pg.evaluate("()=>{ goTab('english'); }")
        await pg.wait_for_function('()=>!!window.__xzEnDataReady', timeout=30000)
        await pg.wait_for_timeout(1500)
        chk('线上进英语角只请求 en-meta.js + en-ky-00.js', sorted(reqs) == ['en-ky-00.js', 'en-meta.js'], reqs)
        print('  sizes:', json.dumps(sizes, ensure_ascii=False))
        st = await pg.evaluate("""()=>{ const w=EN_KY_WEEKS[0]||[]; return {cards:document.querySelectorAll('.ky-card').length, idx:EN_KY_INDEX.length, w0:w.length,
          top:w.slice(0,5).map(x=>x.w), topFreq:(w[0]||{}).freq, first:(document.querySelector('.ky-card')||{dataset:{}}).dataset.kyWord,
          hero:(document.querySelector('.en-hero p')||{innerText:''}).innerText, readReady:!!window.__xzEnReadReady, cet4:!!window.__xzEnCet4Ready}; }""")
        chk('线上数据：3845 索引 / 首周 200 / 24 卡 / 前 5 词 = more,really,being,best,between / 首卡标签「核心 #1」', st['idx'] == 3845 and st['w0'] == 200 and st['cards'] == 24 and st['top'] == ['more', 'really', 'being', 'best', 'between'] and st['topFreq'] == '核心 #1' and st['first'] == 'more' and not st['readReady'] and not st['cet4'], st)
        chk('线上 hero 文案含「综合词频」', '综合词频' in st['hero'], st['hero'])

        dash = await pg.evaluate("""()=>{ const d=document.querySelector('#xz62Dash'); if(!d) return {err:'no dash'};
          return {wgs:d.querySelectorAll('.xz62-wg').length, empty:d.querySelectorAll('.xz62-wg-empty').length, on:d.querySelectorAll('.xz62-wg-on').length, onIdx:(d.querySelector('.xz62-wg-on')||{getAttribute:()=>''}).getAttribute('data-xz62-w'), cols:d.querySelectorAll('.xz62-heat-col').length, cells:d.querySelectorAll('.xz62-heat i').length}; }""")
        chk('线上学习足迹：20 周网格（全空虚线框 + 当前周描边）+ 18 列热力图（约 124 格）', dash.get('wgs') == 20 and dash.get('empty') == 20 and dash.get('on') == 1 and dash.get('onIdx') == '0' and dash.get('cols') == 18 and 120 <= dash.get('cells', 0) <= 126, dash)
        await pg.screenshot(path=os.path.join(OUT, 'v62_live_words.png'))

        # 翻页记录位置 → 切周 → 继续上次
        await pg.evaluate("()=>{ document.getElementById('kyNext').click(); }")
        await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ document.querySelector('.xz62-wg[data-xz62-w=\"3\"]').click(); }")
        await pg.wait_for_function('()=>(window.__xzKyWeekLoaded||{})[3]===1 && (EN_KY_WEEKS[3]||[]).length===200', timeout=20000)
        await pg.wait_for_timeout(900)
        w3 = await pg.evaluate("""()=>({first:document.querySelector('.ky-card').dataset.kyWord, w3:EN_KY_WEEKS[3][0].w, cards:document.querySelectorAll('.ky-card').length, resume:!!document.getElementById('xz62Resume'), rtext:(document.getElementById('xz62Resume')||{innerText:''}).innerText.replace(/\\s+/g,' ')})""")
        chk('线上点 20 周网格第 4 格：只新增 en-ky-03.js、首卡=deputy、出现「继续上次」（第 1 周 · 第 2 页）', reqs.count('en-ky-03.js') == 1 and w3['first'] == w3['w3'] and w3['cards'] == 24 and w3['resume'] and '第 1 周' in w3['rtext'] and '第 2 页' in w3['rtext'], f"{w3} reqs={reqs}")
        await pg.evaluate("()=>{ document.getElementById('xz62Resume').click(); }")
        await pg.wait_for_timeout(800)
        r2 = await pg.evaluate("""()=>({cur:enKyWeek+'/'+enKyPage, has:!!document.getElementById('xz62Resume'), first:document.querySelector('.ky-card').dataset.kyWord, want:EN_KY_WEEKS[0][24].w})""")
        chk('线上点「继续上次」回到第 1 周第 2 页且条消失', r2['cur'] == '0/2' and not r2['has'] and r2['first'] == r2['want'], r2)

        # 回想模式
        await pg.evaluate("()=>{ document.getElementById('kyRecallBtn').click(); }")
        await pg.wait_for_timeout(500)
        rc = await pg.evaluate("""()=>({recall:document.querySelectorAll('.ky-card.xz62-recall').length, covers:document.querySelectorAll('.ky-card .xz62-cover').length, cnShown:[...document.querySelectorAll('.ky-card .ky-cn')].filter(e=>getComputedStyle(e).display!=='none').length, exShown:[...document.querySelectorAll('.ky-card .ky-ex')].filter(e=>getComputedStyle(e).display!=='none').length})""")
        chk('线上回想模式：24 张卡遮住释义与例句（可见 0）', rc['recall'] == 24 and rc['covers'] == 24 and rc['cnShown'] == 0 and rc['exShown'] == 0, rc)
        await pg.evaluate("()=>{ document.querySelector('.ky-card .xz62-cover').click(); }")
        await pg.wait_for_timeout(200)
        rc2 = await pg.evaluate("""()=>{ const c=document.querySelector('.ky-card'); return {open:c.classList.contains('xz62-open'), cn:getComputedStyle(c.querySelector('.ky-cn')).display, others:document.querySelectorAll('.ky-card.xz62-open').length}; }""")
        chk('线上回想模式：点遮罩翻开单张卡', rc2['open'] and rc2['cn'] == 'block' and rc2['others'] == 1, rc2)
        await pg.screenshot(path=os.path.join(OUT, 'v62_live_recall.png'))
        await pg.evaluate("()=>{ document.getElementById('kyRecallBtn').click(); }")
        await pg.wait_for_timeout(400)

        # 点词发音
        sp = await pg.evaluate("""()=>{ let said=[]; window.enSpeak=function(t){ said.push(t); return; }; const wd=document.querySelector('.ky-card .ky-word'); wd.click(); return {said:said.slice(), want:wd.textContent}; }""")
        chk('线上点单词触发 enSpeak(该词)', sp['said'] == [sp['want']], sp)

        # 标记学会
        await pg.evaluate("()=>{ document.querySelector('.ky-card [data-ky-learn]').click(); }")
        await pg.wait_for_timeout(500)
        lg = await pg.evaluate("""()=>{ const k=enDateStr(); const log=JSON.parse(localStorage.getItem('xzEngLog')||'{}'); const w=document.querySelector('.ky-card').dataset.kyWord;
          const d=document.getElementById('xz62Dash'); const lv=[...d.querySelectorAll('.xz62-heat i')].pop(); const wk0=d.querySelector('.xz62-wg[data-xz62-w="0"]');
          return {n:(log[k]||{}).n||0, learned:enLearned.has(w), todayCls:lv.className, wk0cls:wk0.className, wk0txt:wk0.innerText.replace(/\\s+/g,' '), stat:(document.querySelector('.ky-stat')||{innerText:''}).innerText.replace(/\\s+/g,' ')}; }""")
        chk('线上标记学会：今日日志 n=1、热力格 l1、第 1 周网格变「在学 1/200」', lg['n'] == 1 and lg['learned'] and 'l1' in lg['todayCls'] and 'part' in lg['wk0cls'] and '1/200' in lg['wk0txt'], lg)

        # 未学会筛选
        await pg.evaluate("()=>{ document.querySelector('[data-ky-filter=\"unlearned\"]').click(); }")
        await pg.wait_for_timeout(400)
        uf = await pg.evaluate("""()=>({cards:document.querySelectorAll('.ky-card').length, learnedShown:[...document.querySelectorAll('.ky-card')].filter(c=>c.classList.contains('learned')).length, pager:(document.querySelector('.ky-pager span')||{innerText:''}).innerText})""")
        chk('线上「未学会」筛选：24 卡 / 0 张已学会 / 分页条显示 199', uf['cards'] == 24 and uf['learnedShown'] == 0 and '199' in uf['pager'], uf)
        await pg.evaluate("()=>{ document.querySelector('[data-ky-filter=\"all\"]').click(); }")
        await pg.wait_for_timeout(300)

        # 手机端
        await pg.set_viewport_size({'width': 390, 'height': 844})
        await pg.wait_for_timeout(600)
        mb = await pg.evaluate("""()=>{ const n=document.getElementById('xz62MBar'); const bn=document.getElementById('bnav')||document.querySelector('.bnav');
          return {display:n?getComputedStyle(n).display:'', cols:n?getComputedStyle(n).gridTemplateColumns.split(' ').length:0, btns:n?[...n.querySelectorAll('.xz62-mb')].map(b=>b.innerText.trim()):[], on:n?[...n.querySelectorAll('.xz62-mb.on')].map(b=>b.innerText.trim()):[], bnav:bn?getComputedStyle(bn).display:'none-el'}; }""")
        chk('线上手机 390px：底栏 5 格（首页/动漫/音乐/学习/更多）、旧 .bnav 隐藏、当前「学习」高亮', mb['display'] == 'grid' and mb['cols'] == 5 and mb['btns'] == ['首页', '动漫', '音乐', '学习', '更多'] and mb['bnav'] == 'none' and mb['on'] == ['学习'], mb)
        await pg.evaluate("()=>{ document.querySelector('#xz62MBar [data-xz62-more]').click(); }")
        await pg.wait_for_timeout(350)
        sh = await pg.evaluate("""()=>{ const s=document.getElementById('xz62More'); return {on:s.classList.contains('on'), groups:[...s.querySelectorAll('.xz62-more-g>b')].map(b=>b.innerText), items:s.querySelectorAll('[data-xz62-mg]').length}; }""")
        chk('线上「更多」抽屉：5 组 16 个子入口', sh['on'] and sh['groups'] == ['社交', '动漫', '影视', '音乐', '学习'] and sh['items'] == 16, sh)
        await pg.screenshot(path=os.path.join(OUT, 'v62_live_mobile.png'))

        chk('线上全程未请求 en-banks.js / en-cet4.js', 'en-banks.js' not in reqs and 'en-cet4.js' not in reqs, reqs)
        chk('线上全程无 pageerror', len(errs) == 0, errs[:3])
        print('  sizes(final):', json.dumps(sizes, ensure_ascii=False))
        await b.close()
    print('SUMMARY', json.dumps({'pass': len(res['pass']), 'fail': res['fail']}, ensure_ascii=False))
    return 0 if not res['fail'] else 1


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))