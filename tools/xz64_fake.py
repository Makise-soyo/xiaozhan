# -*- coding: utf-8 -*-
"""v64 测试用的本地环境：
   1) 静态服务：把 dist/xz_v64.html 作为 index.html，data/ 软链过去（含懒加载块 tab-*.js），再生成几段本地 wav（短 1.2s / 长 90s）；根目录下的 sw.js / manifest / 图标也软链过去
   2) 共享内存版假 Supabase REST（只实现 requests 表的 GET / POST / PATCH，语义贴近 PostgREST）
"""
import json, os, re, time, math, wave, struct, threading, http.server, socketserver, functools, urllib.parse

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
def _latest_dist():
    # 调试/对比用：XZ_DIST=dist/xz_v64.html 可强制指定跑哪个产物
    env = os.environ.get('XZ_DIST')
    if env:
        return env if os.path.isabs(env) else os.path.join(REPO, env)
    for v in (65, 64):
        f = os.path.join(REPO, 'dist', 'xz_v%d.html' % v)
        if os.path.exists(f):
            return f
    return os.path.join(REPO, 'dist', 'xz_v64.html')


# 总是取 dist 下最新的版本（v65 之后旧 v64 测试也跑在新产物上）
DIST_V64 = _latest_dist()
DATA_DIR = os.path.join(REPO, 'data')
SHOTS = os.path.join(REPO, '_shots')

# Chromium 路径：本机固定 /usr/local/bin/chromium；CI 里用 playwright 自带的（XZ_CHROME 可覆盖；空字符串 = 用自带）
def _chrome_path():
    v = os.environ.get('XZ_CHROME')
    if v is not None:
        return v or None
    return '/usr/local/bin/chromium' if os.path.exists('/usr/local/bin/chromium') else None


CHROME = _chrome_path()


def make_wav(path, seconds=1.2, rate=8000, amp=300):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    n = int(rate * seconds)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        buf = bytearray()
        for i in range(n):
            v = int(amp * math.sin(2 * math.pi * 220 * i / rate))
            buf += struct.pack('<h', v)
        w.writeframes(bytes(buf))


def prepare_serve(root):
    os.makedirs(root, exist_ok=True)
    idx = os.path.join(root, 'index.html')
    if os.path.exists(idx) or os.path.islink(idx):
        os.remove(idx)
    os.symlink(DIST_V64, idx)
    for extra in ('sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png'):
        srcp = os.path.join(REPO, extra)
        if os.path.exists(srcp):
            dst = os.path.join(root, extra)
            if os.path.exists(dst) or os.path.islink(dst):
                os.remove(dst)
            os.symlink(srcp, dst)
    for _name, _src in (('data', DATA_DIR), ('assets', os.path.join(REPO, 'assets'))):
        link = os.path.join(root, _name)
        if os.path.islink(link):
            os.remove(link)
        if not os.path.exists(link) and os.path.exists(_src):
            os.symlink(_src, link)
    make_wav(os.path.join(root, 'audio', 'short.wav'), 1.2)
    make_wav(os.path.join(root, 'audio', 'long.wav'), 90.0)
    make_wav(os.path.join(root, 'audio', 'short2.wav'), 1.2, amp=260)
    make_wav(os.path.join(root, 'audio', 'short3.wav'), 1.2, amp=320)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    # 支持 Range：Chromium 的 <audio> 要能 seek 到靠后的位置（否则 currentTime 设置会被忽略）
    def send_head(self):
        rng = self.headers.get('Range')
        if not rng or 'audio/' not in self.path:
            return super().send_head()
        import re as _re
        path = self.translate_path(self.path)
        if not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        m = _re.match(r'bytes=(\d*)-(\d*)', rng)
        if not m:
            return super().send_head()
        a = int(m.group(1)) if m.group(1) else 0
        b = int(m.group(2)) if m.group(2) else size - 1
        a = max(0, min(a, size - 1)); b = max(a, min(b, size - 1))
        f = open(path, 'rb')
        f.seek(a)
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Content-Range', 'bytes %d-%d/%d' % (a, b, size))
        self.send_header('Content-Length', str(b - a + 1))
        self.end_headers()
        self._range_left = b - a + 1
        return f

    def copyfile(self, source, outputfile):
        left = getattr(self, '_range_left', None)
        if left is None:
            return super().copyfile(source, outputfile)
        while left > 0:
            chunk = source.read(min(65536, left))
            if not chunk:
                break
            outputfile.write(chunk)
            left -= len(chunk)


def serve_dir(root):
    h = functools.partial(Quiet, directory=root)
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), h)
    srv.daemon_threads = True
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


class FakeDB:
    """内存版假 Supabase（requests 点歌/点播 + notices 消息 + guestbook 留言）。
    语义贴近 PostgREST：eq/neq/gt/lt/gte/lte 过滤、order、limit、POST 自增 id、PATCH 批量更新、DELETE。"""

    FIELDS = {
        'requests': ('id', 'user_id', 'kind', 'body', 'status', 'created_at'),
        'notices': ('id', 'user_id', 'actor', 'kind', 'body', 'target', 'is_read', 'created_at'),
        'guestbook': ('id', 'user_id', 'body', 'topic', 'reply_to', 'created_at'),
    }

    def __init__(self):
        self.tables = {t: [] for t in self.FIELDS}
        self.rows = self.tables['requests']   # 兼容 v63 测试里的 db.rows / db.song_rows
        self.seq = {t: 0 for t in self.FIELDS}
        self.calls = 0
        self.t0 = time.time()

    def reset(self):
        for t in self.tables:
            self.tables[t].clear()
            self.seq[t] = 0

    def _clone(self, table, r):
        if table == 'requests':
            return {k: r.get(k) for k in self.FIELDS['requests']}
        return {k: r.get(k) for k in self.FIELDS[table]}

    def rows_of(self, kind):
        return [r for r in self.rows if r['kind'] == kind]

    def song_rows(self, status=None):
        out = [r for r in self.rows_of('song') if r['status'] != 'done']
        if status:
            out = [r for r in out if r['status'] == status]
        out.sort(key=lambda r: r['created_at'])
        return out

    def _filter(self, rows, qs):
        for k, vals in qs.items():
            if k in ('select', 'order', 'limit', 'apikey', 'on_conflict', 'columns'):
                continue
            for cond in vals:
                m = re.match(r'^(eq|neq|gt|lt|gte|lte)\.(.*)$', cond)
                if not m:
                    continue
                op, val = m.group(1), m.group(2)
                def cmp(r):
                    rv = r.get(k)
                    if isinstance(rv, bool):
                        rv = 'true' if rv else 'false'
                    return '' if rv is None else str(rv)
                if op == 'eq':
                    rows = [r for r in rows if cmp(r) == val]
                elif op == 'neq':
                    rows = [r for r in rows if cmp(r) != val]
                elif op in ('gt', 'lt', 'gte', 'lte'):
                    def _key(r):
                        v = r.get(k)
                        try:
                            return (0, float(v))
                        except Exception:
                            return (1, '' if v is None else str(v))
                    try:
                        kv = (0, float(val))
                    except Exception:
                        kv = (1, val)
                    def _pass(r):
                        a = _key(r)
                        if a[0] != kv[0]:
                            return False
                        return (a[1] > kv[1]) if op == 'gt' else (a[1] < kv[1]) if op == 'lt' else (a[1] >= kv[1]) if op == 'gte' else (a[1] <= kv[1])
                    rows = [r for r in rows if _pass(r)]
        return rows

    def _handle_table(self, table, method, qs, headers, body_bytes):
        def one(k):
            v = qs.get(k)
            return v[0] if v else None
        rows = self.tables.setdefault(table, [])
        fields = self.FIELDS.get(table)

        if method == 'GET':
            sel = self._filter(list(rows), qs)
            order = one('order')
            if order:
                col, _, d = order.partition('.')
                sel.sort(key=lambda r: (r.get(col) if r.get(col) is not None else 0), reverse=(d == 'desc'))
            lim = one('limit')
            if lim:
                sel = sel[:int(lim)]
            rng = headers.get('range') if headers else None
            if rng and '-' in str(rng):
                try:
                    _a, _b = str(rng).split('-', 1)
                    sel = sel[int(_a):(int(_b) + 1 if _b else None)]
                except Exception:
                    pass
            out = [self._clone(table, r) for r in sel]
            return 200, {'content-type': 'application/json', 'content-range': '0-%d/%d' % (max(0, len(out) - 1), len(out))}, json.dumps(out, ensure_ascii=False)

        if method == 'POST':
            try:
                payload = json.loads((body_bytes or b'{}').decode('utf-8') or '{}')
            except Exception:
                payload = {}
            items = payload if isinstance(payload, list) else [payload]
            created = []
            for it in items:
                self.seq[table] = self.seq.get(table, 0) + 1
                n = self.seq[table]
                row = {'id': n, 'created_at': time.time() + n * 1e-6}
                if table == 'requests':
                    row.update({'user_id': it.get('user_id'), 'kind': it.get('kind'), 'body': it.get('body'), 'status': it.get('status') or 'open'})
                elif table == 'notices':
                    row.update({'user_id': it.get('user_id'), 'actor': it.get('actor'), 'kind': it.get('kind'), 'body': it.get('body'),
                                'target': it.get('target'), 'is_read': bool(it.get('is_read', False))})
                else:
                    row.update({k: it.get(k) for k in ('user_id', 'body', 'topic', 'reply_to')})
                rows.append(row)
                created.append(row)
            prefer = (headers.get('prefer') or '')
            if 'return=representation' in prefer:
                return 201, {'content-type': 'application/json'}, json.dumps([self._clone(table, r) for r in created], ensure_ascii=False)
            return 201, {'content-type': 'application/json'}, ''

        if method == 'PATCH':
            try:
                payload = json.loads((body_bytes or b'{}').decode('utf-8') or '{}')
            except Exception:
                payload = {}
            target = self._filter([r for r in rows], qs)
            tset = set(id(r) for r in target)
            for r in rows:
                if id(r) not in tset:
                    continue
                for k, v in payload.items():
                    if table == 'requests' and k in ('body', 'status', 'kind', 'user_id'):
                        r[k] = v
                    elif fields and k in fields and k not in ('id', 'created_at'):
                        r[k] = v
            prefer = (headers.get('prefer') or '')
            if 'return=representation' in prefer:
                return 200, {'content-type': 'application/json'}, json.dumps([self._clone(table, r) for r in target], ensure_ascii=False)
            return 204, {}, ''

        if method == 'DELETE':
            target = self._filter(list(rows), qs)
            tset = set(id(r) for r in target)
            rows[:] = [r for r in rows if id(r) not in tset]
            return 204, {}, ''

        return 200, {'content-type': 'application/json'}, '[]'

    def handle(self, method, url, headers, body_bytes):
        self.calls += 1
        u = urllib.parse.urlparse(url)
        qs = urllib.parse.parse_qs(u.query)
        table = u.path.split('/rest/v1/')[-1].split('/')[0]
        if table not in self.FIELDS:
            return 200, {'content-type': 'application/json', 'content-range': '0-0/0'}, '[]'
        return self._handle_table(table, method, qs, headers, body_bytes)


def rest_route_handler(db):
    async def handler(route):
        req = route.request
        url = req.url
        if ('/rest/v1/requests' in url) or ('/rest/v1/notices' in url) or ('/rest/v1/guestbook' in url):
            hdrs = {k.lower(): v for k, v in req.headers.items()}
            body = req.post_data_buffer or b''
            status, h, out = db.handle(req.method, url, hdrs, body)
            await route.fulfill(status=status, headers=h, body=out or '')
        else:
            await route.fulfill(status=200, content_type='application/json', headers={'content-range': '0-0/0'}, body='[]')
    return handler


SKIP_JS = """() => {
  try{ document.querySelectorAll('.mj-intro-skip').forEach(b => b.click()); }catch(e){}
  try{
    const els = [...document.querySelectorAll('button,a,span,div')].filter(e => e.children.length === 0 && (e.textContent || '').trim() === '跳过引导');
    els.forEach(e => e.click());
  }catch(e){}
}"""
INJECT_ME_JS = """(u) => {
  me = { id: u.id, username: u.name, role: u.role || 'member', status: 'approved', bio: '', fav: '' };
  try{ photos = []; }catch(e){}
  renderApp();
  return 'ok';
}"""
HIDE_JS = """() => {
  const st = document.createElement('style');
  st.textContent = '.xz-toast{display:none!important}';
  document.head.appendChild(st);
}"""


class QuietRealtime:
    """最小的假 Supabase Realtime：回 phx_join / heartbeat，让页面订阅成功、不再每 7s 重连（测试里不产生额外流量）。"""

    def __init__(self):
        self.topics = []
        self.socks = []

    def handler(self, ws):
        self.socks.append(ws)

        def on_msg(raw):
            try:
                msg = json.loads(raw if isinstance(raw, str) else raw.decode('utf-8'))
            except Exception:
                return
            ev = msg.get('event')
            if ev == 'phx_join':
                self.topics.append(msg.get('topic'))
                cfg = ((msg.get('payload') or {}).get('config') or {}).get('postgres_changes') or []
                pcs = [{'id': i + 1, 'event': c.get('event'), 'schema': c.get('schema'), 'table': c.get('table'), 'filter': c.get('filter')} for i, c in enumerate(cfg)]
                try:
                    ws.send(json.dumps({'topic': msg.get('topic'), 'event': 'phx_reply', 'ref': msg.get('ref'),
                                        'payload': {'status': 'ok', 'response': {'postgres_changes': pcs}}}))
                except Exception:
                    pass
            elif ev == 'heartbeat':
                try:
                    ws.send(json.dumps({'topic': 'phoenix', 'event': 'phx_reply', 'ref': msg.get('ref'), 'payload': {'status': 'ok', 'response': {}}}))
                except Exception:
                    pass

        try:
            ws.on_message(on_msg)
        except Exception as e:
            print('QuietRealtime on_message failed:', e)


async def boot_user(browser, base, uid, name, role='member', rest_handler=None, mobile=False, block=()):
    """打开一个独立浏览器上下文（= 一个登录成员），注入假 me，返回 (ctx, page, errs)。"""
    ctx = await browser.new_context(viewport=({'width': 390, 'height': 844} if mobile else {'width': 1360, 'height': 880}), locale='zh-CN')
    pg = await ctx.new_page()
    errs = []
    def _onerr(e):
        try:
            st = (getattr(e, 'stack', '') or '')
            st = ' | '.join([x.strip() for x in st.split('\n')[:3]])
        except Exception:
            st = ''
        errs.append((str(e)[:120] + (' @@ ' + st[:240] if st else ''))[:400])
    pg.on('pageerror', _onerr)
    await pg.route('**/rest/v1/**', rest_handler)
    # 关键：页面里写死的 Supabase 是真实项目 → 测试时把 WebSocket 换成假的（QuietRealtime 回 join/heartbeat，订阅成功且不重连）
    hub = QuietRealtime()
    try:
        await pg.route_web_socket('**/realtime/**', hub.handler)
    except Exception:
        pass
    ctx._rt = hub
    for pat in list(block) + ['**/bgmimg.sakuraspark.fun/**', '**/api.qijieya.cn/**', '**/miaoda.feishu.cn/**', '**/aka.doubaocdn.com/**', '**/s4.anilist.co/**', '**/dict.youdao.com/**']:
        await pg.route(pat, lambda route: route.abort())
    await pg.goto(base + 'index.html', wait_until='domcontentloaded', timeout=60000)
    await pg.wait_for_function('() => !!(window.__xzV64 || window.__xzV63)', timeout=30000)
    await pg.evaluate(SKIP_JS)
    try:
        await pg.wait_for_function('() => (typeof sb !== "undefined") && !!sb', timeout=15000)
    except Exception:
        pass
    await pg.evaluate(INJECT_ME_JS, {'id': uid, 'name': name, 'role': role})
    await pg.wait_for_timeout(900)
    await pg.evaluate(SKIP_JS)
    await pg.evaluate(HIDE_JS)
    return ctx, pg, errs