import time, urllib.request, hashlib, sys, os
LOCAL = '/home/user/Doubao/chats/38459693714011906/xz_repo/dist/xz_v63.html'
def sha(b): return hashlib.sha256(b).hexdigest()[:20]
want = sha(open(LOCAL,'rb').read())
print('local sha', want, flush=True)
for i in range(40):
    try:
        r = urllib.request.urlopen('https://raw.githubusercontent.com/Makise-soyo/xiaozhan/main/dist/xz_v63.html?t=%d' % int(time.time()), timeout=20)
        b = r.read()
        print('dist v63:', len(b), sha(b), 'match' if sha(b)==want else 'DIFF', flush=True)
        if sha(b) == want:
            for j in range(30):
                try:
                    rb = urllib.request.urlopen('https://raw.githubusercontent.com/Makise-soyo/xiaozhan/main/index.html?t=%d' % int(time.time()), timeout=20).read()
                    print('index.html:', len(rb), sha(rb), 'match' if sha(rb)==want else 'waiting', flush=True)
                    if sha(rb) == want:
                        print('RELEASED', flush=True); sys.exit(0)
                except Exception as e:
                    print('index err', e, flush=True)
                time.sleep(6)
    except urllib.error.HTTPError as e:
        print('dist v63 not yet:', e.code, flush=True)
    except Exception as e:
        print('err', e, flush=True)
    time.sleep(10)
print('TIMEOUT', flush=True)
sys.exit(1)
