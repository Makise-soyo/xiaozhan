/* soyorin Service Worker（v64）
   · 页面（导航请求）：网络优先，断网/超时回退到缓存 → 离线也能打开壳
   · 同源静态资源（index.html 的懒加载块 data/tab-*.js、词库 data/en-*.js、图标、manifest）：stale-while-revalidate
     —— 先用缓存秒开，后台悄悄拉新版本回填（data/* 都带 ?v= 版本号，发新版会换 URL，不会串版本）
   · 跨域（Supabase / 图床 / 字体 CDN）：完全不拦，交给页面自己处理
   · 通知：点击系统通知 → 聚焦已打开的窗口并让页面跳转；没有窗口就新开
   · activate 时顺手把 index.html 壳存一份（首访时导航请求还没被 SW 接管，后面断网刷新也能打开）
   · 发版：index.html 变了以后 SW 不用手动清缓存（导航请求网络优先）；静态资源按 URL 换版本 */
var VER = "xz-sw-v64.2";
var CORE = ["manifest.webmanifest", "icon-192.png", "icon-512.png", "favicon-32.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(VER).then(function (c) { return c.addAll(CORE).catch(function () {}); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf("xz-") === 0 && k !== VER; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
    .then(function () {
      return caches.open(VER).then(function (c) {
        return fetch("./index.html", { cache: "no-store" }).then(function (res) {
          if (res && res.ok) return c.put("./index.html", res.clone());
        }).catch(function () {});
      });
    })
  );
});

function isStatic(url) {
  return /\/data\//.test(url.pathname) || /\.(?:js|css|png|jpg|jpeg|svg|webp|ico|webmanifest)$/.test(url.pathname);
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;   // 跨域不拦

  if (req.mode === "navigate") {
    /* 网络优先：3.5s 没回来就用缓存兜底 */
    e.respondWith(
      new Promise(function (resolve) {
        var done = false;
        var timer = setTimeout(function () {
          if (done) return;
          caches.match("./index.html", { ignoreSearch: true }).then(function (r) { if (!done && r) { done = true; resolve(r); } });
        }, 3500);
        fetch(req).then(function (res) {
          if (done) return;
          done = true; clearTimeout(timer);
          try { var cp = res.clone(); caches.open(VER).then(function (c) { c.put("./index.html", cp); c.put(req, res.clone()); }); } catch (err) {}
          resolve(res);
        }).catch(function () {
          if (done) return;
          done = true; clearTimeout(timer);
          caches.match(req, { ignoreSearch: true }).then(function (r) { resolve(r || caches.match("./index.html", { ignoreSearch: true }).then(function (r2) { return r2 || new Response("offline", { status: 503 }); })); });
        });
      })
    );
    return;
  }

  if (isStatic(url)) {
    e.respondWith(
      caches.open(VER).then(function (c) {
        return c.match(req).then(function (cached) {
          var net = fetch(req).then(function (res) {
            if (res && (res.ok || res.type === "opaque")) { try { c.put(req, res.clone()); } catch (err) {} }
            return res;
          }).catch(function () { return null; });
          if (cached) { e.waitUntil(net.catch(function () {})); return cached; }
          return net.then(function (res) { return res || new Response("", { status: 504 }); });
        });
      })
    );
  }
});

self.addEventListener("message", function (e) {
  if (e.data === "XZ_SKIP_WAITING") self.skipWaiting();
  if (e.data && e.data.type === "XZ_PING") { if (e.source) e.source.postMessage({ type: "XZ_PONG", ver: VER }); }
});

/* 系统通知点击：回到已打开的窗口（并告诉页面跳到对应 tab），没有就开新窗口 */
self.addEventListener("notificationclick", function (e) {
  var n = e.notification;
  var data = (n && n.data) || {};
  try { n.close(); } catch (err) {}
  var openUrl = data.url || "./index.html";
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c.url && c.url.indexOf(self.location.origin) === 0) {
          try { c.postMessage({ type: "XZ_NOTIFY_CLICK", target: data.target || "", nid: data.nid || "" }); } catch (err) {}
          return c.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(openUrl);
    })
  );
});
