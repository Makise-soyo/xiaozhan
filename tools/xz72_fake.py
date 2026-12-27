# -*- coding: utf-8 -*-
"""v72 审计用假后端：在 xz64_fake.FakeDB 基础上补齐「10 人并发逐项检查」需要的全部业务表。

支持：requests / notices / guestbook（与老 FakeDB 完全一致）+ marks / ratings / comments / progress /
likes / checkin / photos / profiles / weekly_vote / awards / scenes / resources / files / scores。
语义贴近 PostgREST：
  - GET：eq/neq/gt/lt/gte/lte/is/in/like、order、limit、HEAD count、select 里的 profiles(username) 内嵌
  - POST：on_conflict + Prefer: resolution=merge-duplicates 走 upsert；其余按表唯一键撞车返回 409 + code=23505
  - PATCH / DELETE：同一套过滤；Prefer: return=representation 时返回受影响行
  - 存储：/storage/v1/object/... 上传登记 + /storage/v1/object/public/... 返回 1x1 png
"""
import json, re, time, urllib.parse

from xz64_fake import FakeDB


def iso_ts(ts):
    """Supabase/PostgREST 返回的 created_at 是 ISO-8601 字符串（带微秒 + 时区），假后端保持一致。"""
    sec = int(ts)
    us = int(round((ts - sec) * 1e6))
    if us >= 1000000:
        sec += 1
        us -= 1000000
    return time.strftime('%Y-%m-%dT%H:%M:%S', time.gmtime(sec)) + '.%06d+00:00' % us

PNG_1X1 = (b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x06\x00\x00\x00\x1f'
           b'\x15\xc4\x89\x00\x00\x00\rIDATx\x9cc\xf8\xcf\xc0\xf0\x1f\x00\x05\x00\x01\xff\x89\x99=\x1d'
           b'\x00\x00\x00\x00IEND\xaeB`\x82')


class BigFakeDB(FakeDB):
    FIELDS = dict(FakeDB.FIELDS)
    FIELDS.update({
        'marks': ('id', 'user_id', 'anime_rank', 'created_at'),
        'ratings': ('id', 'user_id', 'anime_rank', 'score', 'created_at', 'updated_at'),
        'comments': ('id', 'user_id', 'anime_rank', 'body', 'created_at'),
        'progress': ('id', 'user_id', 'anime_rank', 'state', 'created_at', 'updated_at'),
        'likes': ('id', 'user_id', 'target', 'created_at'),
        'checkin': ('id', 'user_id', 'day', 'created_at'),
        'photos': ('id', 'owner', 'storage_path', 'url', 'title', 'topic', 'created_at'),
        'profiles': ('id', 'username', 'role', 'status', 'created_at', 'bio', 'fav'),
        'weekly_vote': ('id', 'week', 'anime_rank', 'user_id', 'created_at'),
        'awards': ('id', 'year', 'cat', 'anime_rank', 'user_id', 'created_at'),
        'scenes': ('id', 'user_id', 'anime_rank', 'url', 'line', 'created_at'),
        'resources': ('id', 'user_id', 'anime_rank', 'kind', 'url', 'code', 'title', 'note', 'created_at'),
        'files': ('id', 'user_id', 'name', 'url', 'kind', 'size', 'created_at'),
        'scores': ('id', 'user_id', 'quiz_points', 'quiz_right', 'quiz_total', 'best_streak', 'created_at', 'updated_at'),
    })
    OWNER_COL = {'photos': 'owner'}
    UNIQUE = {
        'marks': ('user_id', 'anime_rank'),
        'ratings': ('user_id', 'anime_rank'),
        'likes': ('user_id', 'target'),
        'checkin': ('user_id', 'day'),
        'progress': ('user_id', 'anime_rank'),
        'weekly_vote': ('week', 'user_id'),
        'awards': ('year', 'cat', 'user_id'),
        'scores': ('user_id',),
    }

    def __init__(self):
        super().__init__()
        self.tables = {t: [] for t in self.FIELDS}
        self.rows = self.tables['requests']
        self.seq = {t: 0 for t in self.FIELDS}
        self.storage = {}
        self.errors = []

    # ---------- 过滤 ----------
    def _value(self, r, k):
        v = r.get(k)
        if isinstance(v, bool):
            return 'true' if v else 'false'
        return '' if v is None else str(v)

    def _filter(self, rows, qs):
        for k, vals in qs.items():
            if k in ('select', 'order', 'limit', 'offset', 'apikey', 'on_conflict', 'columns'):
                continue
            for cond in vals:
                m = re.match(r'^(eq|neq|gt|lt|gte|lte)\.(.*)$', cond)
                if m:
                    op, val = m.group(1), m.group(2)
                    def cmp(r):
                        return self._value(r, k) == val
                    if op == 'eq':
                        rows = [r for r in rows if cmp(r)]
                    elif op == 'neq':
                        rows = [r for r in rows if not cmp(r)]
                    else:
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
                    continue
                if cond == 'is.null':
                    rows = [r for r in rows if r.get(k) is None]
                    continue
                if cond == 'not.is.null':
                    rows = [r for r in rows if r.get(k) is not None]
                    continue
                m = re.match(r'^in\.\((.*)\)$', cond)
                if m:
                    vals2 = [x.strip().strip('"') for x in m.group(1).split(',') if x.strip() != '']
                    rows = [r for r in rows if self._value(r, k) in vals2]
                    continue
                m = re.match(r'^like\.(.*)$', cond)
                if m:
                    pat = '^' + re.escape(m.group(1)).replace('%', '.*').replace('_', '.') + '$'
                    rows = [r for r in rows if re.match(pat, self._value(r, k))]
                    continue
        return rows

    def _profiles(self):
        return {r.get('id'): r.get('username') for r in self.tables.get('profiles', [])}

    def _out_row(self, table, r, with_profiles=False):
        row = super()._clone(table, r)
        if with_profiles:
            owner = r.get(self.OWNER_COL.get(table, 'user_id')) or r.get('user_id')
            row['profiles'] = {'username': self._profiles().get(owner)} if self._profiles().get(owner) else None
        return row

    def _handle_table(self, table, method, qs, headers, body_bytes):
        def one(k):
            v = qs.get(k)
            return v[0] if v else None
        rows = self.tables[table]
        fields = self.FIELDS.get(table) or ()
        prefer = (headers.get('prefer') or '')
        accept = (headers.get('accept') or '')
        sel = one('select') or ''
        want_profiles = 'profiles(' in sel

        if method in ('GET', 'HEAD'):
            found = self._filter(list(rows), qs)
            order = one('order')
            if order:
                col, _, d = order.partition('.')
                desc = 'desc' in d
                found.sort(key=lambda r: (r.get(col) if r.get(col) is not None else 0), reverse=desc)
            total = len(found)
            lim = one('limit')
            if lim:
                found = found[:int(lim)]
            rng = headers.get('range') if headers else None
            if rng and '-' in str(rng):
                try:
                    _a, _b = str(rng).split('-', 1)
                    found = found[int(_a):(int(_b) + 1 if _b else None)]
                except Exception:
                    pass
            out = [self._out_row(table, r, want_profiles) for r in found]
            if method == 'HEAD':
                return 200, {'content-type': 'application/json', 'content-range': ('0-%d/%d' % (max(0, total - 1), total)) if total else '*/0'}, ''
            if 'vnd.pgrst.object+json' in accept:
                if not out:
                    return 406, {'content-type': 'application/json'}, json.dumps({'code': 'PGRST116', 'message': 'JSON object requested, multiple (or no) rows returned'})
                return 200, {'content-type': 'application/json'}, json.dumps(out[0], ensure_ascii=False)
            return 200, {'content-type': 'application/json', 'content-range': '0-%d/%d' % (max(0, total - 1), total)}, json.dumps(out, ensure_ascii=False)

        if method == 'POST':
            try:
                payload = json.loads((body_bytes or b'{}').decode('utf-8') or '{}')
            except Exception:
                payload = {}
            items = payload if isinstance(payload, list) else [payload]
            upsert = ('merge-duplicates' in prefer) or bool(one('on_conflict'))
            ucols = None
            if one('on_conflict'):
                ucols = tuple(one('on_conflict').split(','))
            elif table in self.UNIQUE:
                ucols = self.UNIQUE[table]
            created = []
            for it in items:
                if table == 'requests':
                    row = {'user_id': it.get('user_id'), 'kind': it.get('kind'), 'body': it.get('body'), 'status': it.get('status') or 'open'}
                elif table == 'notices':
                    row = {'user_id': it.get('user_id'), 'actor': it.get('actor'), 'kind': it.get('kind'), 'body': it.get('body'),
                           'target': it.get('target'), 'is_read': bool(it.get('is_read', False))}
                else:
                    row = {}
                    for k in fields:
                        if k in ('id', 'created_at'):
                            continue
                        if k in it:
                            row[k] = it[k]
                    if table == 'profiles' and 'id' in it:
                        row['id'] = it['id']
                    if table in ('progress', 'ratings'):
                        row.setdefault('created_at', iso_ts(time.time()))
                # 唯一键冲突 / upsert
                if ucols and table not in ('requests', 'notices'):
                    key = tuple(it.get(k) for k in ucols)
                    hit = None
                    for r in rows:
                        if tuple(r.get(k) for k in ucols) == key:
                            hit = r
                            break
                    if hit is not None:
                        if not upsert:
                            return 409, {'content-type': 'application/json'}, json.dumps({'code': '23505', 'message': 'duplicate key value violates unique constraint'})
                        for k, v in row.items():
                            if k not in ('created_at',):
                                hit[k] = v
                        created.append(hit)
                        continue
                n = self.seq[table] + 1
                self.seq[table] = n
                base = {'id': n, 'created_at': iso_ts(time.time() + n * 1e-6)}
                if table == 'profiles' and 'id' in it:
                    base['id'] = it['id']
                base.update(row)
                rows.append(base)
                created.append(base)
            if 'return=representation' in prefer:
                out = [self._out_row(table, r, want_profiles) for r in created]
                if 'vnd.pgrst.object+json' in accept and out:
                    return 201, {'content-type': 'application/json'}, json.dumps(out[0], ensure_ascii=False)
                return 201, {'content-type': 'application/json'}, json.dumps(out, ensure_ascii=False)
            return 201, {'content-type': 'application/json'}, ''

        if method == 'PATCH':
            try:
                payload = json.loads((body_bytes or b'{}').decode('utf-8') or '{}')
            except Exception:
                payload = {}
            target = self._filter(list(rows), qs)
            for r in target:
                for k, v in payload.items():
                    if k in ('id', 'created_at'):
                        continue
                    if k in fields or table == 'profiles':
                        r[k] = v
            if 'return=representation' in prefer:
                return 200, {'content-type': 'application/json'}, json.dumps([self._out_row(table, r, want_profiles) for r in target], ensure_ascii=False)
            return 204, {}, ''

        if method == 'DELETE':
            target = self._filter(list(rows), qs)
            tset = set(id(r) for r in target)
            rows[:] = [r for r in rows if id(r) not in tset]
            if 'return=representation' in prefer:
                return 200, {'content-type': 'application/json'}, json.dumps([self._out_row(table, r) for r in target], ensure_ascii=False)
            return 204, {}, ''

        return 200, {'content-type': 'application/json'}, '[]'

    # ---------- 入口 ----------
    def handle(self, method, url, headers, body_bytes):
        self.calls += 1
        u = urllib.parse.urlparse(url)
        qs = urllib.parse.parse_qs(u.query)
        table = u.path.split('/rest/v1/')[-1].split('/')[0]
        if table not in self.FIELDS:
            return 200, {'content-type': 'application/json', 'content-range': '0-0/0'}, '[]'
        try:
            return self._handle_table(table, method, qs, headers, body_bytes)
        except Exception as e:
            self.errors.append('%s %s: %s' % (method, url, e))
            return 500, {'content-type': 'application/json'}, json.dumps({'message': str(e)})

    # ---------- 存储 ----------
    def storage_put(self, bucket, path):
        self.storage[bucket + '/' + path] = True


def v72_route_handler(db):
    """REST + Storage 一把拦：/rest/v1/** 走 BigFakeDB；/storage/v1/object/** 走内存登记。"""
    async def handler(route):
        req = route.request
        url = req.url
        hdrs = {k.lower(): v for k, v in req.headers.items()}
        body = req.post_data_buffer or b''
        if '/rest/v1/' in url:
            status, h, out = db.handle(req.method, url, hdrs, body)
            await route.fulfill(status=status, headers=h, body=out or '')
            return
        if '/storage/v1/object/public/' in url:
            await route.fulfill(status=200, content_type='image/png', body=PNG_1X1)
            return
        if '/storage/v1/object/' in url:
            tail = url.split('/storage/v1/object/', 1)[1].split('?')[0]
            parts = tail.split('/', 1)
            if req.method in ('POST', 'PUT') and len(parts) == 2:
                db.storage_put(parts[0], parts[1])
                await route.fulfill(status=200, content_type='application/json', body=json.dumps({'Key': tail}))
            elif req.method == 'DELETE':
                await route.fulfill(status=200, content_type='application/json', body='[]')
            else:
                await route.fulfill(status=200, content_type='image/png', body=PNG_1X1)
            return
        await route.fulfill(status=200, content_type='application/json', body='[]')
    return handler


def seed_profiles(db, users):
    for uid, name, role in users:
        n = db.seq['profiles'] + 1
        db.seq['profiles'] = n
        db.tables['profiles'].append({'id': uid, 'username': name, 'role': role, 'status': 'approved',
                                      'created_at': iso_ts(time.time() - 1000 + n * 1e-3), 'bio': '', 'fav': ''})