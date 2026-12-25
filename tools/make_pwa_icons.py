# -*- coding: utf-8 -*-
"""生成 PWA 图标（用 Chromium 渲染一张 HTML 再截图，避免依赖 PIL / ImageMagick）
输出到仓库根：icon-512.png / icon-192.png / icon-maskable-512.png / apple-touch-icon.png / favicon-32.png"""
import asyncio, os, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
CHROME = '/usr/local/bin/chromium'

HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;width:512px;height:512px;overflow:hidden;background:#0b0609}
  .bg{position:absolute;inset:0;background:radial-gradient(120% 120% at 28% 18%, #3a1f2e 0%, #1b0f18 46%, #090508 100%)}
  .ring{position:absolute;inset:34px;border-radius:104px;border:3px solid rgba(217,178,111,.55);box-shadow:inset 0 0 0 10px rgba(217,178,111,.07)}
  .g{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:2px}
  .s{font-family:Georgia,"Times New Roman",serif;font-size:300px;line-height:.9;font-weight:700;
     background:linear-gradient(160deg,#f6e3b8 0%,#d9b26f 42%,#a9793c 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
     filter:drop-shadow(0 6px 18px rgba(0,0,0,.55))}
  .t{font-family:Georgia,serif;font-size:30px;letter-spacing:.38em;color:rgba(233,220,200,.78);margin-top:6px;padding-left:.38em}
  .mask .ring{display:none}.mask .g{transform:scale(.78)}
</style></head><body>
  <div class="bg"></div><div class="ring"></div>
  <div class="g"><div class="s">s</div><div class="t">SOYORIN</div></div>
</body></html>"""


async def main():
    from playwright.async_api import async_playwright
    html_path = '/tmp/xz_icon.html'
    open(html_path, 'w', encoding='utf-8').write(HTML)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, headless=True, args=['--no-sandbox', '--disable-gpu', '--force-device-scale-factor=1'])
        pg = await b.new_page(viewport={'width': 512, 'height': 512})
        await pg.goto('file://' + html_path)
        await pg.wait_for_timeout(200)
        await pg.screenshot(path=os.path.join(ROOT, 'icon-512.png'), clip={'x': 0, 'y': 0, 'width': 512, 'height': 512})
        await pg.evaluate("() => { document.body.classList.add('mask'); }")
        await pg.wait_for_timeout(120)
        await pg.screenshot(path=os.path.join(ROOT, 'icon-maskable-512.png'), clip={'x': 0, 'y': 0, 'width': 512, 'height': 512})
        await pg.evaluate("() => { document.body.classList.remove('mask'); }")
        for name, size in (('icon-192.png', 192), ('apple-touch-icon.png', 180), ('favicon-32.png', 32)):
            pg2 = await b.new_page(viewport={'width': size, 'height': size}, device_scale_factor=1)
            await pg2.set_content(HTML.replace('512px', str(size) + 'px'))
            await pg2.add_style_tag(content='html,body{zoom:%s}' % (size / 512.0))
            await pg2.wait_for_timeout(150)
            await pg2.screenshot(path=os.path.join(ROOT, name), clip={'x': 0, 'y': 0, 'width': size, 'height': size})
            await pg2.close()
        await b.close()
    for f in ('icon-512.png', 'icon-192.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png'):
        print(f, os.path.getsize(os.path.join(ROOT, f)))


asyncio.run(main())