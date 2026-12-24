# -*- coding: utf-8 -*-
"""v60 本机回归：英语题库拆块懒加载 + 考研第二例句换成真实例句。
用法：python tools/pw_v60_test.py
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
        pg.on('pageerror', lambda e: errs.append(str(e)[:300]))

        async def slow(route):
            await asyncio.sleep(1.4)
            await route.continue_()
        await pg.route('**/data/*.js*', slow)
        await pg.route('**bgmimg.sakuraspark.fun/**', lambda route: route.abort())

        def datafiles():
            return [r.split('/')[-1].split('?')[0] for r in reqs if '/data/' in r]

        await pg.goto(base + 'index.html', wait_until='domcontentloaded')
        await pg.wait_for_function('()=>!!window.__xzV60', timeout=20000)
        boot = await pg.evaluate("()=>({v60:!!window.__xzV60, v59:!!window.__xzV59, ui:document.documentElement.getAttribute('data-xz-ui'), patch:(XZPatch.list||[]).map(p=>p.name).join(',')})")
        chk('boot: __xzV60 存在 & data-xz-ui=60 & 补丁链含 ui60', boot['v60'] and boot['v59'] and boot['ui'] == '60' and 'ui60' in boot['patch'], boot)
        chk('首屏(登录卡)不请求 data/', not datafiles(), datafiles())

        await pg.evaluate("()=>{ const b=document.querySelector('.mj-intro-skip'); if(b) b.click(); }")
        await pg.wait_for_timeout(500)
        await pg.evaluate(FAKE_ME)
        await pg.wait_for_timeout(1000)
        await pg.evaluate("""()=>{ const els=[...document.querySelectorAll('button,a,span,div')].filter(e=>e.children.length===0 && (e.textContent||'').trim()==='跳过引导'); if(els[0]) els[0].click(); try{ if(typeof closeIntro==='function') closeIntro(); }catch(e){} }""")
        await pg.wait_for_timeout(300)
        chk('假登录后仍未请求 data/', not datafiles(), datafiles())

        # ---- 进入英语角：只应下载 en-meta.js + en-ky-00.js ----
        await pg.evaluate("()=>{ goTab('english'); }")
        await pg.wait_for_timeout(350)
        ph = await pg.evaluate("()=>{ const el=document.querySelector('.xz-en-loading'); return el ? el.innerText.replace(/\\s+/g,' ').slice(0,70) : null; }")
        chk('english 首次进入显示加载占位（慢网可见）', ph is not None and '正在加载英语题库' in ph, ph)
        await pg.wait_for_function('()=>!!window.__xzEnDataReady', timeout=20000)
        await pg.wait_for_timeout(900)
        df1 = datafiles()
        chk('首屏英语角只请求 en-meta.js + en-ky-00.js（不再拉 en-banks.js）',
            sorted(df1) == ['en-ky-00.js', 'en-meta.js'], df1)
        st = await pg.evaluate("""()=>({
            idx:EN_KY_INDEX.length, ky:EN_KAOYAN_NEW.length, w0:(EN_KY_WEEKS[0]||[]).length, wks:(EN_KY_WEEKS.filter(Boolean)).length,
            stubs:EN_KAOYAN_NEW.filter(x=>x.stub).length, real:EN_KAOYAN_NEW.filter(x=>!x.stub).length,
            metaReady:!!window.__xzEnMetaReady, readReady:!!window.__xzEnReadReady, cet4Ready:!!window.__xzEnCet4Ready, cet6:EN_CET6.length, reading:EN_READING.length,
            cards:document.querySelectorAll('.ky-card').length,
            weekBtns:document.querySelectorAll('[data-ky-week]').length,
            stats:(document.querySelector('.en-stats')||{innerText:''}).innerText.replace(/\\s+/g,' '),
            firstWord:(document.querySelector('.ky-card')||{dataset:{}}).dataset.kyWord,
            weekOn:(document.querySelector('.ky-week.on')||{innerText:''}).innerText.replace(/\\s+/g,' ')
        })""")
        chk('索引与首周就位：3845 词索引 / 首周 200 词 / 其余为占位',
            st['idx'] == 3845 and st['ky'] == 3845 and st['w0'] == 200 and st['wks'] == 1 and st['stubs'] == 3645 and st['real'] == 200, st)
        chk('阅读拓展/四级块未加载（EN_READING 0, EN_CET6 0）', st['readReady'] == False and st['cet4Ready'] == False and st['reading'] == 0 and st['cet6'] == 0, st)
        chk('hero 计数仍显示 38 精读 / 14 番剧（不依赖阅读块）', '38' in st['stats'] and '14' in st['stats'], st['stats'])
        chk('考研单词本渲染：24 张卡 & 20 个周按钮', st['cards'] == 24 and st['weekBtns'] == 20, f"cards={st['cards']} weeks={st['weekBtns']} first={st['firstWord']}")

        ex = await pg.evaluate("""()=>{
            const cards=[...document.querySelectorAll('.ky-card')];
            let two=0, tpl=0, mis=[], samples=[];
            for(const c of cards){
                const w=c.dataset.kyWord; const exs=c.querySelectorAll('.ky-ex');
                if(exs.length===2) two++;
                const t2=(exs[1]||{innerText:''}).innerText.replace(/\\s+/g,' ').trim();
                if(/^② The passage uses the word|^② Our teacher asked|^② In the reading comprehension test|^② Try to use|^② The word .* is marked|^② After class|^② The word .* often appears|^② When you meet/.test(t2)) tpl++;
                const it=EN_KY_BY_WORD[w]||{};
                if(!it.en2 || t2.indexOf(it.en2.slice(0,30))<0) mis.push(w+':'+t2.slice(0,40));
                if(samples.length<3) samples.push(w+' || '+t2.slice(0,90));
            }
            return {n:cards.length, two, tpl, mis, samples};
        }""")
        chk('每张卡 2 条例句，且第②条全部是真实例句（非旧模板）且与数据一致', ex['two'] == ex['n'] and ex['tpl'] == 0 and len(ex['mis']) == 0, f"n={ex['n']} two={ex['two']} tpl={ex['tpl']} mis={ex['mis'][:3]}")
        print('  sample②:', *ex['samples'], sep='\n   ')
        await pg.screenshot(path=os.path.join(OUT, 'v60_en_words.png'))

        # ---- 切到第 4 周：只拉 en-ky-03.js ----
        await pg.evaluate("()=>{ document.querySelector('[data-ky-week=\"3\"]').click(); }")
        await pg.wait_for_timeout(350)
        ph2 = await pg.evaluate("()=>{ const el=document.querySelector('.xz-en-loading'); return el ? el.innerText.replace(/\\s+/g,' ').slice(0,50) : null; }")
        chk('切周占位：正在加载第 4 周词库…', ph2 is not None and '第 4 周' in ph2, ph2)
        await pg.wait_for_function('()=>(window.__xzKyWeekLoaded||{})[3]===1 && (EN_KY_WEEKS[3]||[]).length===200', timeout=15000)
        await pg.wait_for_timeout(700)
        wk3 = await pg.evaluate("""()=>({cards:document.querySelectorAll('.ky-card').length, first:document.querySelector('.ky-card').dataset.kyWord, w3first:EN_KY_WEEKS[3][0].w, real:EN_KAOYAN_NEW.filter(x=>!x.stub).length, on:(document.querySelector('.ky-week.on')||{innerText:''}).innerText.replace(/\\s+/g,' ')})""")
        df2 = datafiles()
        chk('点击第 4 周：只新增 en-ky-03.js，卡片换成第 4 周内容', 'en-ky-03.js' in df2 and wk3['cards'] == 24 and wk3['first'] == wk3['w3first'] and wk3['real'] == 400, f"{wk3} df={df2}")
        await pg.screenshot(path=os.path.join(OUT, 'v60_en_week4.png'))

        # ---- 阅读拓展：拉 en-read.js ----
        await pg.evaluate("()=>{ document.querySelector('[data-ezone=\"read\"]').click(); }")
        await pg.wait_for_function('()=>!!window.__xzEnReadReady', timeout=20000)
        await pg.wait_for_timeout(700)
        rd = await pg.evaluate("""()=>({reading:EN_READING.length, culture:EN_CULTURE.length, quotes:EN_QUOTES.length, cet6:EN_CET6.length, mapKeys:Object.keys(EN_CET6_MAP).length, sub:enReadSub, body:(document.getElementById('enBody')||{innerText:''}).innerText.replace(/\\s+/g,' ').length, df:0})""")
        df3 = datafiles()
        chk('阅读拓展块按需加载（en-read.js）：38 文章 / 14 文化 / 75 台词 / 2292 六级 / MAP 2345 键',
            rd['reading'] == 38 and rd['culture'] == 14 and rd['quotes'] == 75 and rd['cet6'] == 2292 and rd['mapKeys'] == 2345 and rd['body'] > 100, rd)
        chk('此时网络：累计加载了 meta/00/03/read，未碰 en-banks.js 与 en-cet4.js',
            'en-banks.js' not in df3 and 'en-cet4.js' not in df3 and 'en-read.js' in df3, df3)
        await pg.screenshot(path=os.path.join(OUT, 'v60_en_read.png'))

        # 各子页签可渲染
        subs = ['mono', 'mygo', 'kaguya', 'culture', 'reading', 'quotes', 'quiz']
        subres = {}
        for s in subs:
            await pg.evaluate("(s)=>{ const b=document.querySelector('[data-er=\"'+s+'\"]'); if(b) b.click(); }", s)
            await pg.wait_for_timeout(450)
            subres[s] = await pg.evaluate("()=>(document.getElementById('enBody')||{innerText:''}).innerText.replace(/\\s+/g,' ').length")
        chk('阅读拓展 7 个子页签全部可渲染', all(v > 40 for v in subres.values()), subres)
        await pg.screenshot(path=os.path.join(OUT, 'v60_en_quiz.png'))

        # ---- 四级词书测验：触发 en-cet4.js ----
        await pg.evaluate("()=>{ try{ enBook=''; localStorage.setItem('xzEngBook','cet4'); }catch(e){} }")
        c4before = datafiles()
        await pg.evaluate("()=>{ try{ enQuizStart('book'); }catch(e){ return String(e); } }")
        await pg.wait_for_function('()=>!!window.__xzEnCet4Ready', timeout=20000)
        await pg.wait_for_timeout(700)
        c4 = await pg.evaluate("()=>{ let q=null; try{ q = enQuiz && enQuiz.qs ? enQuiz.qs.length : (typeof enQuiz!=='undefined' && enQuiz ? (enQuiz.list||enQuiz.items||enQuiz).length : null); }catch(e){} return {ready:!!window.__xzEnCet4Ready, n:EN_CET4_NEW.length, book:EN_BOOKS.cet4.list.length, quiz: typeof enQuiz!=='undefined' ? !!enQuiz : false, qn: q, bodyTxt:((document.getElementById('enBody')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,80)}; }")
        df4 = datafiles()
        chk('四级词书测验：按需加载 en-cet4.js（2946 词）并出题', c4['ready'] and c4['n'] == 2946 and c4['book'] == 2946 and c4['quiz'], c4)
        chk('en-cet4.js 只在此时才被请求', 'en-cet4.js' not in c4before and 'en-cet4.js' in df4, df4)

        # ---- 番剧简介懒加载未被 v60 覆盖破坏 ----
        await pg.evaluate("()=>{ goTab('anime'); }")
        await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ try{ openAnimeSheet(1001); }catch(e){} }")
        await pg.wait_for_function('()=>!!window.__xzDescReady', timeout=15000)
        await pg.wait_for_timeout(500)
        an = await pg.evaluate("()=>({descReady:!!window.__xzDescReady, descLen:(document.querySelector('#adExtra .ad-desc')||{innerText:''}).innerText.length})")
        chk('番剧简介数据仍能经 xzLoadData("desc") 加载并注入', an['descReady'] and an['descLen'] > 30, an)

        chk('全程无 pageerror', len(errs) == 0, errs[:3])
        await b.close()
    srv.shutdown()
    print('SUMMARY', json.dumps({'pass': len(res['pass']), 'fail': res['fail']}, ensure_ascii=False))
    return 0 if not res['fail'] else 1


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))