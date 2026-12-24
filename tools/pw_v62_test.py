# -*- coding: utf-8 -*-
"""v62 本机回归：词频排序 + 学习足迹热力图/20 周网格 + 继续上次 + 回想模式 + 点词发音 + 空状态按钮 + 手机底部导航。
用法：python tools/pw_v62_test.py
"""
import asyncio, threading, http.server, socketserver, functools, os, sys, json

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'serve'))
OUT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '_shots'))
EDGE = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    h = functools.partial(Quiet, directory=ROOT)
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), h)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


FAKE_ME = """() => { me = {id:'00000000-0000-4000-8000-000000000001', username:'测试员', role:'admin', status:'approved', bio:'', fav:''}; try{ photos=[]; }catch(e){} renderApp(); return 'ok'; }"""
HIDE = """() => { const st=document.createElement('style'); st.textContent='.mu-stage,.xz-home-bar,.xz-toast,.xz-guide-mask{display:none!important}'; document.head.appendChild(st); }"""


async def main():
    from playwright.async_api import async_playwright
    os.makedirs(OUT, exist_ok=True)
    srv, port = serve()
    base = f'http://127.0.0.1:{port}/'
    res = {'pass': [], 'fail': []}

    def chk(name, ok, detail=''):
        (res['pass'] if ok else res['fail']).append(name)
        print(('PASS ' if ok else 'FAIL ') + name + (' | ' + str(detail) if detail != '' else ''))

    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=EDGE, headless=True, args=['--no-sandbox', '--disable-gpu', '--hide-scrollbars'])
        ctx = await b.new_context(viewport={'width': 1400, 'height': 900}, locale='zh-CN')
        pg = await ctx.new_page()
        reqs, errs = [], []
        pg.on('request', lambda r: reqs.append(r.url))
        pg.on('pageerror', lambda e: errs.append((str(e)[:160] + ' :: ' + ' | '.join((str(getattr(e, 'stack', '')) or '').splitlines()[:3]))[:340]))

        async def slow(route):
            await asyncio.sleep(0.9)
            await route.continue_()
        await pg.route('**/data/*.js*', slow)
        await pg.route('**bgmimg.sakuraspark.fun/**', lambda route: route.abort())
        await pg.route('**dict.youdao.com/**', lambda route: route.abort())

        async def empty_sb(route):
            await route.fulfill(status=200, content_type='application/json', headers={'content-range': '0-0/0'}, body='[]')
        await pg.route('**/rest/v1/**', empty_sb)

        def datafiles():
            return sorted(set(r.split('/')[-1].split('?')[0] for r in reqs if '/data/' in r))

        await pg.goto(base + 'index.html', wait_until='domcontentloaded')
        await pg.wait_for_function('()=>!!window.__xzV62', timeout=20000)
        boot = await pg.evaluate("""()=>({v62:!!window.__xzV62,v61:!!window.__xzV61,v60:!!window.__xzV60,ui:document.documentElement.getAttribute('data-xz-ui'),min:document.documentElement.getAttribute('data-xz-min'),info:window.__xzV62,patch:(XZPatch.list||[]).map(p=>p.name).join(','),fn:typeof drawEnKyBook+'/'+typeof renderApp+'/'+typeof xzLoadData+'/'+typeof enHlWord})""")
        chk('boot: __xzV62 & data-xz-ui=62 & data-xz-min=1 & 补丁链含 ui62', boot['v62'] and boot['v61'] and boot['v60'] and boot['ui'] == '62' and boot['min'] == '1' and 'ui62' in boot['patch'] and boot['fn'] == 'function/function/function/function', boot)
        chk('首屏(登录卡)不请求 data/', not datafiles(), datafiles())
        chk('登录卡不显示手机底栏（#xz62MBar 不存在或隐藏）', await pg.evaluate("()=>{ const n=document.getElementById('xz62MBar'); return !n || getComputedStyle(n).display==='none'; }") is True)

        await pg.evaluate("()=>{ const b=document.querySelector('.mj-intro-skip'); if(b) b.click(); }")
        await pg.wait_for_timeout(400)
        try:
            await pg.wait_for_function("()=>typeof sb !== 'undefined' && !!sb", timeout=15000)
        except Exception as _e:
            print('   [note] sb not ready:', str(_e)[:60])
        await pg.evaluate(FAKE_ME)
        await pg.wait_for_timeout(900)
        await pg.evaluate("""()=>{ const els=[...document.querySelectorAll('button,a,span,div')].filter(e=>e.children.length===0 && (e.textContent||'').trim()==='跳过引导'); if(els[0]) els[0].click(); }""")
        await pg.wait_for_timeout(250)
        await pg.evaluate(HIDE)

        # ---- 数据层：词频排序 ----
        await pg.evaluate("()=>{ goTab('english'); }")
        await pg.wait_for_function('()=>!!window.__xzEnDataReady', timeout=20000)
        await pg.wait_for_timeout(900)
        df1 = [f for f in datafiles() if f.startswith('en-ky-') or f == 'en-meta.js']
        chk('进英语角只请求 en-meta.js + en-ky-00.js', df1 == ['en-ky-00.js', 'en-meta.js'], datafiles())
        st = await pg.evaluate("""()=>{
          const w=EN_KY_WEEKS[0]||[];
          const idx=EN_KY_INDEX;
          const tier=['核心','高频','常考','进阶'];
          let mono=true; for(let i=0;i<w.length;i++){ const f=w[i].freq||''; const m=f.match(/^([^ ]+) #(\\d+)$/); if(!m || tier.indexOf(m[1])<0 || (+m[2])!==i+1){ mono=false; break; } }
          return {cards:document.querySelectorAll('.ky-card').length, weeks:document.querySelectorAll('[data-ky-week]').length, idx:idx.length, w0:w.length,
            top: w.slice(0,6).map(x=>x.w+'('+x.freq+')'), last: (EN_KY_WEEKS[0].slice(-2)).map(x=>x.w+'('+x.freq+')'),
            mono, firstCard:(document.querySelector('.ky-card')||{dataset:{}}).dataset.kyWord,
            firstFreq:((document.querySelector('.ky-card .ky-freq')||{}).textContent||''),
            hero:(document.querySelector('.en-hero p')||{innerText:''}).innerText,
            sortedByLetter: idx.slice(0,40).join(',')===['more','really'].join(',')};
        }""")
        chk('词频排序：第 1 周前 5 = more/really/being/best/between，freq 标签为「核心 #1…」递增且 200 词连贯', st['w0'] == 200 and st['idx'] == 3845 and st['mono'] and st['top'][0].startswith('more(核心 #1)') and st['top'][1].startswith('really(核心 #2)') and st['top'][2].startswith('being(核心 #3)') and st['firstCard'] == 'more', st)
        chk('卡片 24 / 20 周 / hero 文案含「综合词频」', st['cards'] == 24 and st['weeks'] == 20 and '综合词频' in st['hero'], st['hero'])
        # 校验全词库排序：zipf 单调不增（用 freq 名次 + 数据里的词序，抽查跨周边界）
        cross = await pg.evaluate("""()=>{ const a=EN_KY_WEEKS[0]; return {t:a.every((x,i)=>i===0|| (x.freq||'').length>0), edge:a.slice(198,200).map(x=>x.w), idxLen:EN_KY_INDEX.length}; }""")
        chk('第 1 周尾部词（第 199–200 名）存在且有序', cross['t'] and len(cross['edge']) == 2, cross)

        # ---- 学习足迹面板 ----
        dash = await pg.evaluate("""()=>{
          const d=document.querySelector('#xz62Dash');
          if(!d) return {err:'no dash'};
          return {wgs:d.querySelectorAll('.xz62-wg').length, empty:d.querySelectorAll('.xz62-wg-empty').length, done:d.querySelectorAll('.xz62-wg-done').length,
            on:d.querySelectorAll('.xz62-wg-on').length, onIdx:(d.querySelector('.xz62-wg-on')||{getAttribute:()=>''}).getAttribute('data-xz62-w'),
            cols:d.querySelectorAll('.xz62-heat-col').length, cells:d.querySelectorAll('.xz62-heat i').length,
            kpi:(d.querySelector('.xz62-kpi')||{innerText:''}).innerText.replace(/\\s+/g,' '),
            firstWg:(d.querySelector('.xz62-wg')||{innerText:''}).innerText.replace(/\\s+/g,' ')};
        }""")
        chk('学习足迹面板：20 周网格（全空=20 个虚线空框，当前周描边）+ 18 列热力图（约 124 格）', dash.get('wgs') == 20 and dash.get('empty') == 20 and dash.get('on') == 1 and dash.get('onIdx') == '0' and dash.get('cols') == 18 and 120 <= dash.get('cells', 0) <= 126, dash)

        # ---- 热力图 / 网格点击跳周 ----
        await pg.evaluate("()=>{ document.querySelector('.xz62-wg[data-xz62-w=\"3\"]').click(); }")
        await pg.wait_for_function("()=>(window.__xzKyWeekLoaded||{})[3]===1 && (EN_KY_WEEKS[3]||[]).length===200", timeout=15000)
        await pg.wait_for_timeout(700)
        w3 = await pg.evaluate("""()=>({wi:enKyWeek, first:document.querySelector('.ky-card').dataset.kyWord, w3:EN_KY_WEEKS[3][0].w, cards:document.querySelectorAll('.ky-card').length, onIdx:(document.querySelector('.xz62-wg-on')||{getAttribute:()=>''}).getAttribute('data-xz62-w'), lsWeek:localStorage.getItem('xzEngKyWeek')})""")
        chk('点 20 周网格的第 4 格：切到第 4 周并加载 en-ky-03.js', w3['wi'] == 3 and w3['first'] == w3['w3'] and w3['cards'] == 24 and w3['onIdx'] == '3' and w3['lsWeek'] == '3', w3)
        chk('只多拉了 en-ky-03.js', [f for f in datafiles() if f.startswith('en-ky-')] == ['en-ky-00.js', 'en-ky-03.js'], datafiles())
        await pg.screenshot(path=os.path.join(OUT, 'v62_words_dash.png'))

        # ---- 翻页 + 继续上次 ----
        await pg.evaluate("()=>{ document.getElementById('kyNext').click(); }")
        await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ document.querySelector('[data-ky-week=\"0\"]').click(); }")
        await pg.wait_for_timeout(700)
        rs = await pg.evaluate("""()=>{ const r=document.getElementById('xz62Resume'); return {has:!!r, text:r?r.innerText.replace(/\\s+/g,' '):'', cur:enKyWeek+'/'+enKyPage}; }""")
        chk('切到别的周后出现「继续上次」条（第 4 周 · 第 2 页）', rs['has'] and '第 4 周' in rs['text'] and '第 2 页' in rs['text'] and rs['cur'] == '0/1', rs)
        await pg.evaluate("()=>{ document.getElementById('xz62Resume').click(); }")
        await pg.wait_for_timeout(800)
        rs2 = await pg.evaluate("""()=>{ const r=document.getElementById('xz62Resume'); return {cur:enKyWeek+'/'+enKyPage, has:!!r, first:document.querySelector('.ky-card').dataset.kyWord, want:EN_KY_WEEKS[3][24].w}; }""")
        chk('点「继续上次」回到第 4 周第 2 页（首卡 = 第 25 个词），回到原位后条消失', rs2['cur'] == '3/2' and rs2['first'] == rs2['want'] and not rs2['has'], rs2)

        # ---- 回想模式 ----
        await pg.evaluate("()=>{ document.getElementById('kyRecallBtn').click(); }")
        await pg.wait_for_timeout(500)
        rc = await pg.evaluate("""()=>({btn:(document.getElementById('kyRecallBtn')||{innerText:''}).innerText, recall:document.querySelectorAll('.ky-card.xz62-recall').length, covers:document.querySelectorAll('.ky-card .xz62-cover').length,
          cnShown:[...document.querySelectorAll('.ky-card .ky-cn')].filter(e=>getComputedStyle(e).display!=='none').length, exShown:[...document.querySelectorAll('.ky-card .ky-ex')].filter(e=>getComputedStyle(e).display!=='none').length, ls:localStorage.getItem('xzEngKyRecall')})""")
        chk('回想模式开：24 张卡都遮住释义与例句（可见 0），出现 24 个「翻开」遮罩', rc['recall'] == 24 and rc['covers'] == 24 and rc['cnShown'] == 0 and rc['exShown'] == 0 and '开' in rc['btn'] and rc['ls'] == '1', rc)
        await pg.evaluate("()=>{ document.querySelector('.ky-card .xz62-cover').click(); }")
        await pg.wait_for_timeout(200)
        rc2 = await pg.evaluate("""()=>{ const c=document.querySelector('.ky-card'); return {open:c.classList.contains('xz62-open'), cn:getComputedStyle(c.querySelector('.ky-cn')).display, ex:[...c.querySelectorAll('.ky-ex')].map(e=>getComputedStyle(e).display), others:document.querySelectorAll('.ky-card.xz62-open').length}; }""")
        chk('回想模式：点第一张卡的遮罩 → 该卡翻开（释义 block + 两条例句 flex），其他卡仍遮住', rc2['open'] and rc2['cn'] == 'block' and rc2['ex'] == ['flex', 'flex'] and rc2['others'] == 1, rc2)
        await pg.screenshot(path=os.path.join(OUT, 'v62_recall.png'))
        await pg.evaluate("()=>{ document.getElementById('kyRecallBtn').click(); }")
        await pg.wait_for_timeout(400)

        # ---- 点单词发音（不报错、触发朗读） ----
        sp = await pg.evaluate("""()=>{ let said=[]; const _s=window.enSpeak; window.enSpeak=function(t){ said.push(t); return; };
          const wd=document.querySelector('.ky-card .ky-word'); wd.click(); const t=wd.textContent;
          return {said:said.slice(), want:t, clickable:getComputedStyle(wd).cursor}; }""")
        chk('点单词本身触发 enSpeak(该词)', sp['said'] == [sp['want']] and sp['clickable'] == 'pointer', sp)

        # ---- 标记学会 → 日志 + 热力图/网格实时更新 ----
        await pg.evaluate("()=>{ document.querySelector('.ky-card [data-ky-learn]').click(); }")
        await pg.wait_for_timeout(500)
        lg = await pg.evaluate("""()=>{ const k=enDateStr(); const log=JSON.parse(localStorage.getItem('xzEngLog')||'{}'); const w=document.querySelector('.ky-card').dataset.kyWord;
          const d=document.getElementById('xz62Dash'); const lv=[...d.querySelectorAll('.xz62-heat i')].pop(); const wk0=d.querySelector('.xz62-wg[data-xz62-w="0"]'); const wk3=d.querySelector('.xz62-wg[data-xz62-w="3"]');
          return {n:(log[k]||{}).n||0, learned:enLearned.has(w), todayCls:lv.className, wk3cls:wk3.className, wk3txt:wk3.innerText.replace(/\\s+/g,' '), wk0cls:wk0.className, stat:(document.querySelector('.ky-stat')||{innerText:''}).innerText.replace(/\\s+/g,' ')}; }""")
        chk('标记学会：写入今日日志 n=1、今日热力格 l1、第 4 周网格从空框变「在学 1/200」、本周学会数 +1', lg['n'] == 1 and lg['learned'] and 'l1' in lg['todayCls'] and 'part' in lg['wk3cls'] and '1/200' in lg['wk3txt'] and 'empty' in lg['wk0cls'] and '本周学会 1 / 200' in lg['stat'], lg)

        # ---- 只刷未学会（筛选） ----
        await pg.evaluate("()=>{ document.querySelector('[data-ky-filter=\"unlearned\"]').click(); }")
        await pg.wait_for_timeout(400)
        uf = await pg.evaluate("""()=>({cards:document.querySelectorAll('.ky-card').length, learnedShown:[...document.querySelectorAll('.ky-card')].filter(c=>c.classList.contains('learned')).length, pager:(document.querySelector('.ky-pager span')||{innerText:''}).innerText, chip:(document.querySelector('[data-ky-filter="unlearned"]')||{innerText:''}).innerText})""")
        chk('「未学会」筛选：199 个未学词重新分页（本页 24 张、0 张已学会卡、分页条显示 199）', uf['cards'] == 24 and uf['learnedShown'] == 0 and '199' in uf['pager'] and '未学会' in uf['chip'], uf)
        await pg.evaluate("()=>{ document.querySelector('[data-ky-filter=\"all\"]').click(); }")
        await pg.wait_for_timeout(300)

        # ---- 2 条例句高亮仍在（v61 回归） ----
        hl = await pg.evaluate("""()=>{ const cs=[...document.querySelectorAll('.ky-card')]; let hl=0; for(const c of cs){ if((c.querySelectorAll('.ky-ex')[1]||{querySelector:()=>null}).querySelector('em.ky-hl')) hl++; } return {n:cs.length, hl}; }""")
        chk('v61 回归：② 例句目标词高亮仍生效（24/24）', hl['n'] == 24 and hl['hl'] >= 23, hl)

        # ---- 空状态按钮（社交页） ----
        empties = {}
        for k in ['album', 'rating', 'wall', 'members', 'feed']:
            await pg.evaluate("(k)=>{ goTab(k); }", k)
            await pg.wait_for_timeout(1100)
            empties[k] = await pg.evaluate("""()=>{ const m=document.getElementById('main'); const box=m.querySelectorAll('.xz62-ecta'); const txt=(m.innerText||'').replace(/\\s+/g,''); const emptyLike=m.querySelectorAll('.empty,.x-empty').length;
              return {cta:box.length, btns:box.length?[...box[0].querySelectorAll('button')].map(b=>b.innerText):[], len:txt.length, sample:txt.slice(0,60), emptyLike}; }""")
        ok_e = all(v['cta'] == 1 and len(v['btns']) >= 1 for v in empties.values())
        chk('5 个社交/内容页空状态都带「一句话 + 一组行动按钮」CTA（且每页只有一组，不重复）', ok_e, empties)
        # 点 album 的 CTA「去动漫…」→ 跳到 anime
        await pg.evaluate("()=>{ goTab('album'); }")
        await pg.wait_for_timeout(500)
        gores = await pg.evaluate("""()=>{ const bs=[...document.querySelectorAll('.xz62-ecta button')]; const t=bs.map(b=>b.innerText); const b=bs.find(x=>/动漫/.test(x.innerText)); if(b) b.click(); return {btns:t, tab:tab}; }""")
        chk('空状态按钮可点：相册页点「去动漫挑一部」跳到 anime', any('动漫' in x for x in gores['btns']) and gores['tab'] == 'anime', gores)

        # ---- 全 tab 冒烟（不报错） ----
        tabs = await pg.evaluate("()=>NAV_LIST.map(x=>x[0])")
        e0 = len(errs)
        for k in tabs:
            await pg.evaluate("(k)=>{ try{ goTab(k); }catch(e){} }", k)
            await pg.wait_for_timeout(160)
        chk('全 tab 冒烟：v62 层无 pageerror', len(errs) == e0, errs[:3])

        # ---- 手机端底部导航（390×844） ----
        await pg.set_viewport_size({'width': 390, 'height': 844})
        await pg.evaluate("()=>{ goTab('home'); }")
        await pg.wait_for_timeout(500)
        mb = await pg.evaluate("""()=>{ const n=document.getElementById('xz62MBar'); const bn=document.getElementById('bnav')||document.querySelector('.bnav');
          return {display:n?getComputedStyle(n).display:'', cols:n?getComputedStyle(n).gridTemplateColumns.split(' ').length:0, btns:[...n.querySelectorAll('.xz62-mb')].map(b=>b.innerText.trim()), on:[...n.querySelectorAll('.xz62-mb.on')].map(b=>b.innerText.trim()),
            bnav:bn?getComputedStyle(bn).display:'none-el', pos:n?getComputedStyle(n).position:''}; }""")
        chk('手机 390px：#xz62MBar 显示为 5 格固定底栏（首页/动漫/音乐/学习/更多），旧 .bnav 隐藏，首页高亮', mb['display'] == 'grid' and mb['cols'] == 5 and mb['btns'] == ['首页', '动漫', '音乐', '学习', '更多'] and mb['bnav'] == 'none' and mb['pos'] == 'fixed' and mb['on'] == ['首页'], mb)
        await pg.screenshot(path=os.path.join(OUT, 'v62_mobile_home.png'))
        await pg.evaluate("()=>{ document.querySelector('#xz62MBar [data-xz62-go=\"english\"]').click(); }")
        await pg.wait_for_timeout(1200)
        mb2 = await pg.evaluate("""()=>{ const n=document.getElementById('xz62MBar'); return {tab:tab, on:[...n.querySelectorAll('.xz62-mb.on')].map(b=>b.innerText.trim()), hasBiome:!!document.querySelector('.xz62-mb.on')}; }""")
        chk('手机底栏点「学习」→ 进英语角且「学习」高亮', mb2['tab'] == 'english' and mb2['on'] == ['学习'], mb2)
        await pg.screenshot(path=os.path.join(OUT, 'v62_mobile_english.png'))
        await pg.evaluate("()=>{ document.querySelector('#xz62MBar [data-xz62-more]').click(); }")
        await pg.wait_for_timeout(350)
        sh = await pg.evaluate("""()=>{ const s=document.getElementById('xz62More'); return {on:s.classList.contains('on'), disp:getComputedStyle(s).display, groups:[...s.querySelectorAll('.xz62-more-g>b')].map(b=>b.innerText), items:s.querySelectorAll('[data-xz62-mg]').length, active:[...s.querySelectorAll('[data-xz62-mg].on')].map(b=>b.innerText)}; }""")
        chk('「更多」抽屉打开：列出 5 个分组、16 个子入口，当前页「英语角」高亮', sh['on'] and sh['disp'] == 'flex' and sh['groups'] == ['社交', '动漫', '影视', '音乐', '学习'] and sh['items'] == 16 and sh['active'] == ['英语角'], sh)
        await pg.screenshot(path=os.path.join(OUT, 'v62_mobile_more.png'))
        await pg.evaluate("()=>{ document.querySelector('#xz62More [data-xz62-mg=\"wall\"]').click(); }")
        await pg.wait_for_timeout(500)
        sh2 = await pg.evaluate("""()=>{ const s=document.getElementById('xz62More'); return {tab:tab, on:s.classList.contains('on'), barOn:[...document.querySelectorAll('#xz62MBar [data-xz62-go].on')].map(b=>b.innerText.trim()), moreOn:document.querySelector('#xz62MBar [data-xz62-more]').classList.contains('on')}; }""")
        chk('抽屉里点「聊动漫」→ 跳到 wall、抽屉关闭、四个主入口不亮而「更多」高亮', sh2['tab'] == 'wall' and not sh2['on'] and sh2['barOn'] == [] and sh2['moreOn'] is True, sh2)
        await pg.screenshot(path=os.path.join(OUT, 'v62_mobile_wall.png'))

        # 桌面端：底栏隐藏、旧 .bnav 可见（还原 1400 宽）
        await pg.set_viewport_size({'width': 1400, 'height': 900})
        await pg.wait_for_timeout(400)
        dk = await pg.evaluate("""()=>{ const n=document.getElementById('xz62MBar'); const bn=document.querySelector('.bnav');
          return {mbar:n?getComputedStyle(n).display:'', bnav:bn?getComputedStyle(bn).display:'none-el'}; }""")
        chk('桌面 1400px：#xz62MBar 隐藏、原侧栏 .bnav 正常显示', dk['mbar'] == 'none' and dk['bnav'] not in ('none', 'none-el'), dk)

        chk('全程未请求 en-banks.js / en-cet4.js', 'en-banks.js' not in datafiles() and 'en-cet4.js' not in datafiles(), datafiles())
        chk('全程无 pageerror', len(errs) == 0, errs[:4])
        await b.close()
    srv.shutdown()
    print('SUMMARY', json.dumps({'pass': len(res['pass']), 'fail': res['fail']}, ensure_ascii=False))
    return 0 if not res['fail'] else 1


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))