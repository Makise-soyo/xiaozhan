# -*- coding: utf-8 -*-
"""v61 本机回归：构建期压缩后的产物（dist/xz_v61.html → serve/index.html）+ ② 例句关键词高亮 + 重复例句修正 + 全 tab 冒烟。
用法：python tools/pw_v61_test.py
"""
import asyncio, threading, http.server, socketserver, functools, os, sys, json, time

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
        b = await p.chromium.launch(executable_path=EDGE, headless=True,
                                    args=['--no-sandbox', '--disable-gpu', '--hide-scrollbars'])
        ctx = await b.new_context(viewport={'width': 1400, 'height': 900}, locale='zh-CN')
        pg = await ctx.new_page()
        reqs, errs = [], []
        pg.on('request', lambda r: reqs.append(r.url))
        pg.on('pageerror', lambda e: errs.append((str(e)[:140] + ' :: ' + ' | '.join((str(getattr(e, 'stack', '')) or '').splitlines()[:3]))[:320]))

        async def slow(route):
            await asyncio.sleep(1.4)
            await route.continue_()
        await pg.route('**/data/*.js*', slow)
        await pg.route('**bgmimg.sakuraspark.fun/**', lambda route: route.abort())

        def datafiles():
            return [r.split('/')[-1].split('?')[0] for r in reqs if '/data/' in r]

        await pg.goto(base + 'index.html', wait_until='domcontentloaded')
        await pg.wait_for_function('()=>!!window.__xzV61', timeout=20000)
        boot = await pg.evaluate("""()=>({v61:!!window.__xzV61, v60:!!window.__xzV60, v59:!!window.__xzV59, ui:document.documentElement.getAttribute('data-xz-ui'), min:document.documentElement.getAttribute('data-xz-min'), v61info:window.__xzV61, patch:(XZPatch.list||[]).map(p=>p.name).join(','), fn:typeof enHlWord+'/'+typeof drawEnKyBook+'/'+typeof xzLoadData, scripts:document.scripts.length})""")
        chk('boot: __xzV61 & data-xz-ui=61 & data-xz-min=1 & 补丁链含 ui61', boot['v61'] and boot['v60'] and boot['v59'] and boot['ui'] == '61' and boot['min'] == '1' and 'ui61' in boot['patch'], boot)
        chk('压缩后全局函数仍在（enHlWord / drawEnKyBook / xzLoadData）', boot['fn'] == 'function/function/function' and boot['v61info'].get('buildMinified') is True, boot['fn'])
        chk('首屏(登录卡)不请求 data/', not datafiles(), datafiles())

        await pg.evaluate("()=>{ const b=document.querySelector('.mj-intro-skip'); if(b) b.click(); }")
        await pg.wait_for_timeout(500)
        try:
            await pg.wait_for_function("()=>typeof sb !== 'undefined' && !!sb", timeout=15000)
        except Exception as _e:
            print('   [note] sb not ready:', str(_e)[:60])
        await pg.evaluate(FAKE_ME)
        await pg.wait_for_timeout(1000)
        await pg.evaluate("""()=>{ const els=[...document.querySelectorAll('button,a,span,div')].filter(e=>e.children.length===0 && (e.textContent||'').trim()==='跳过引导'); if(els[0]) els[0].click(); }""")
        await pg.wait_for_timeout(300)
        chk('假登录后仍未请求 data/', not datafiles(), datafiles())
        await pg.evaluate(HIDE)

        # ---- 全 tab 冒烟（在压缩产物上）----
        tabs = await pg.evaluate("()=>NAV_LIST.map(x=>x[0])")
        smoke = {}
        errs_before = len(errs)
        for k in tabs:
            await pg.evaluate("(k)=>{ try{ goTab(k); }catch(e){ return 'ERR:'+e.message; } }", k)
            await pg.wait_for_timeout(450)
            smoke[k] = await pg.evaluate("()=>({len:((document.getElementById('main')||{}).innerText||'').replace(/\\s+/g,'').length, tab:tab, zone:(typeof enZone!=='undefined'?enZone:'')})")
        rich = ['home', 'anime', 'ansy', 'cinema', 'cinelib', 'music', 'musiclib', 'musicroom']
        rich_ok = all(v['len'] > 100 for k, v in smoke.items() if k in rich)
        chk('全 tab 冒烟：全部 tab 无 pageerror，静态内容页均正常渲染（数据页无照片/主题时为空属预期）', len(errs) == errs_before and rich_ok, f"errs={len(errs)-errs_before} rich_ok={rich_ok} small={ {k:v['len'] for k,v in smoke.items() if v['len']<=100} }")
        await pg.evaluate("()=>{ goTab('home'); }")
        await pg.wait_for_timeout(400)

        # ---- 英语角：首屏只拉 meta + 首周 ----
        await pg.evaluate("()=>{ goTab('english'); }")
        await pg.wait_for_function('()=>!!window.__xzEnDataReady', timeout=20000)
        await pg.wait_for_timeout(900)
        df1 = [f for f in datafiles() if f.startswith('en-ky-') or f == 'en-meta.js']  # 冒烟时进过 anime 页，anime-desc.js 的预取不计入
        chk('进英语角只请求 en-meta.js + en-ky-00.js', sorted(set(df1)) == ['en-ky-00.js', 'en-meta.js'], sorted(set(datafiles())))
        st = await pg.evaluate("""()=>({cards:document.querySelectorAll('.ky-card').length, weeks:document.querySelectorAll('[data-ky-week]').length, idx:EN_KY_INDEX.length, w0:(EN_KY_WEEKS[0]||[]).length, readReady:!!window.__xzEnReadReady, cet4:!!window.__xzEnCet4Ready, hero:(document.querySelector('.en-hero p')||{innerText:''}).innerText})""")
        chk('考研单词本渲染：24 卡 / 20 周 / 3845 索引 / 首周 200 / 阅读与四级未加载', st['cards'] == 24 and st['weeks'] == 20 and st['idx'] == 3845 and st['w0'] == 200 and not st['readReady'] and not st['cet4'], st)
        chk('hero 文案更新（① 二次元语境 + ② 真实例句）', '真实例句' in st['hero'], st['hero'])

        # ---- ② 例句高亮 ----
        hl = await pg.evaluate("""()=>{
            const cs=[...document.querySelectorAll('.ky-card')];
            let two=0, hlN=0, hlMiss=[], tpl=0, plain=[];
            for(const c of cs){
                const w=c.dataset.kyWord; const exs=c.querySelectorAll('.ky-ex');
                if(exs.length===2) two++;
                const e2=exs[1]; if(!e2) continue;
                const t2=e2.innerText.replace(/\\s+/g,' ').trim();
                if(/^② (The passage uses the word|Our teacher asked|In the reading comprehension test|Try to use|The word .* is marked|After class|The word .* often appears|When you meet)/.test(t2)) tpl++;
                const em=e2.querySelector('em.ky-hl');
                if(em){ hlN++; const s=(em.textContent||'').toLowerCase(); const ws=w.toLowerCase(); if(!(s.startsWith(ws.slice(0, Math.max(4, ws.length-3))) || ws.startsWith(s.slice(0, Math.max(3, s.length-2))))) hlMiss.push(w+'~'+s); }
                else plain.push(w);
                // ① 不应有高亮
                if(exs[0] && exs[0].querySelector('em.ky-hl')) plain.push('① HL:'+w);
                const it=EN_KY_BY_WORD[w]||{};
                if(!it.en2 || t2.indexOf(it.en2.slice(0,24))<0) hlMiss.push('text:'+w);
            }
            return {n:cs.length, two, hlN, hlMiss, tpl, plain};
        }""")
        print('   hl sample:', json.dumps(await pg.evaluate("""()=>{ const c=document.querySelector('.ky-card'); const e=c.querySelectorAll('.ky-ex')[1]; return {w:c.dataset.kyWord, html:e.querySelector('b').innerHTML.slice(0,160)}; }"""), ensure_ascii=False))
        chk('② 例句：每卡 2 条、0 条旧模板、高亮覆盖 ≥ 90% 且高亮词形与词头一致、① 不误高亮',
            hl['two'] == hl['n'] and hl['tpl'] == 0 and hl['hlN'] >= hl['n'] * 0.9 and len(hl['hlMiss']) == 0, f"n={hl['n']} two={hl['two']} hl={hl['hlN']} miss={hl['hlMiss'][:4]} plain={hl['plain'][:6]}")
        await pg.screenshot(path=os.path.join(OUT, 'v61_en_words.png'))

        # ---- 切第 15 周（recipient 在第 15 周？按缓存实际所在周查）检查 recipient/overwhelm 不再重复 ----
        i_a = await pg.evaluate("()=>EN_KY_INDEX.indexOf('recipient')")
        i_b = await pg.evaluate("()=>EN_KY_INDEX.indexOf('overwhelm')")
        for wi in sorted(set([i_a // 200, i_b // 200])):
            await pg.evaluate("(wi)=>{ document.querySelector('[data-ky-week=\"'+wi+'\"]').click(); }", wi)
            await pg.wait_for_function("(wi)=>(window.__xzKyWeekLoaded||{})[wi]===1 && (EN_KY_WEEKS[wi]||[]).length>0", arg=wi, timeout=15000)
            await pg.wait_for_timeout(650)
        dup = await pg.evaluate("()=>{ const a=EN_KY_BY_WORD['recipient']||{}, b=EN_KY_BY_WORD['overwhelm']||{}; return {en_a:a.en2||'', en_b:b.en2||'', same: (a.en2||'')===(b.en2||''), idx:EN_KY_INDEX.indexOf('recipient')}; }")
        chk('recipient 与 overwhelm 例句不再重复（且 recipient 例句含该词）', dup['en_a'] and dup['en_b'] and not dup['same'] and 'recipient' in dup['en_a'].lower(), dup)
        await pg.screenshot(path=os.path.join(OUT, 'v61_en_week.png'))

        # ---- 阅读拓展 / 四级 / 简介 / 错误 ----
        await pg.evaluate("()=>{ document.querySelector('[data-ezone=\"read\"]').click(); }")
        await pg.wait_for_function('()=>!!window.__xzEnReadReady', timeout=20000)
        await pg.wait_for_timeout(700)
        rd = await pg.evaluate("()=>({reading:EN_READING.length, culture:EN_CULTURE.length, quotes:EN_QUOTES.length, cet6:EN_CET6.length, map:Object.keys(EN_CET6_MAP).length, body:(document.getElementById('enBody')||{innerText:''}).innerText.length})")
        chk('阅读拓展块（en-read.js）：38 / 14 / 75 / 2292 / 2345', rd['reading'] == 38 and rd['culture'] == 14 and rd['quotes'] == 75 and rd['cet6'] == 2292 and rd['map'] == 2345 and rd['body'] > 100, rd)
        subs = ['mono', 'mygo', 'kaguya', 'culture', 'reading', 'quotes', 'quiz']
        subres = {}
        for s in subs:
            await pg.evaluate("(s)=>{ const b=document.querySelector('[data-er=\"'+s+'\"]'); if(b) b.click(); }", s)
            await pg.wait_for_timeout(380)
            subres[s] = await pg.evaluate("()=>(document.getElementById('enBody')||{innerText:''}).innerText.replace(/\\s+/g,' ').length")
        chk('阅读拓展 7 个子页签全部可渲染', all(v > 40 for v in subres.values()), subres)

        await pg.evaluate("()=>{ try{ enBook=''; localStorage.setItem('xzEngBook','cet4'); }catch(e){} }")
        await pg.evaluate("()=>{ try{ enQuizStart('book'); }catch(e){} }")
        await pg.wait_for_function('()=>!!window.__xzEnCet4Ready', timeout=20000)
        await pg.wait_for_timeout(700)
        c4 = await pg.evaluate("()=>({n:EN_CET4_NEW.length, quiz: typeof enQuiz!=='undefined' ? !!enQuiz : false, df:0})")
        df4 = datafiles()
        chk('四级词书测验：按需加载 en-cet4.js（2946 词）并出题', c4['n'] == 2946 and c4['quiz'] and 'en-cet4.js' in df4, f"{c4} df={sorted(set(df4))}")
        chk('全程未请求 en-banks.js', 'en-banks.js' not in df4, sorted(set(df4)))

        await pg.evaluate("()=>{ goTab('anime'); }")
        await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ try{ openAnimeSheet(1001); }catch(e){} }")
        await pg.wait_for_function('()=>!!window.__xzDescReady', timeout=15000)
        await pg.wait_for_timeout(500)
        an = await pg.evaluate("()=>({descReady:!!window.__xzDescReady, descLen:(document.querySelector('#adExtra .ad-desc')||{innerText:''}).innerText.length})")
        chk('番剧简介仍能经 xzLoadData("desc") 加载并注入', an['descReady'] and an['descLen'] > 30, an)

        chk('全程无 pageerror', len(errs) == 0, errs[:3])
        await b.close()
    srv.shutdown()
    print('SUMMARY', json.dumps({'pass': len(res['pass']), 'fail': res['fail']}, ensure_ascii=False))
    return 0 if not res['fail'] else 1


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))