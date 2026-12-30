# soyorin v76 · 声浪（Butterchurn 音乐可视化）

发布日期：2026-12-30　线上：https://makise-soyo.github.io/xiaozhan/

## 改了什么

音乐区播放条 / 底部正在播放条上各加了一个「声浪」按钮：点开是全屏 WebGL 音乐可视化浮层（Butterchurn = 把 MilkDrop 的预设引擎移植到 WebGL），跟着站内正在播的歌实时动；也可以选本地音频文件（不上传、不离开本机）。

- **入口**：`src/chunks/tab-music.js`
  - 底部正在播放条 `#muNowBar` 加 `#muNowWave`「声浪」按钮；
  - 音乐区播放条 `.mu3-top` 加 `#muWaveB`「声浪」按钮；
  - 都调 `XZ.wave.open()`，不动现有播放/一起听逻辑。
- **可视化模块**：`src/blocks/35.v76-wave.css` + `src/blocks/36.v76-wave.js`（新，已接进 `src/template.html`，style 块 21→22 / script 块 17→18）
  - 头一次打开才懒加载 `assets/js/butterchurn.min.js`（192KB）+ `assets/js/butterchurn-presets.min.js`（191KB，minimal 29 套预设，滤掉 2 套黑屏的 `$$$ Royal - Mashup` 剩 27 套），**不进首屏**；
  - 浮层：全屏 canvas + 顶部操作条（⏸ / 本地音频 / 下一套 · 预设名 / 自动轮播 / 录 15s / 全屏 / 退出）+ 底部音源条；
  - 音源挂接二选一（都不碰现有播放状态）：
    - **站内正在播的 `muAudio`**：Chromium 走 `audio.captureStream()` → `MediaStreamSource`，不接管原播放链路、不怕跨域；
    - 其它浏览器先 `fetch(Range: bytes=0-0)` 验 CORS，通了才 `createMediaElementSource` 并接回 `ctx.destination`；不通只提示「换一首或点本地音频」，**绝不把歌弄静音**；
    - 每 1.2s 跟一次 `muAudio` 引用（小站每首歌 `new Audio()`），换歌自动重挂；B 站视频（iframe）直接提示接不了。
  - **本地音频**：`assets` 里挑文件（可多选）→ `URL.createObjectURL` → 自己一个 `<audio>` 播，永远可可视化；播完自动下一首；
  - **录 15s**：`canvas.captureStream(30)` + `ctx.createMediaStreamDestination()` → `MediaRecorder` → 出「保存 15s」下载 `shenglang-15s.webm`（纯本地，不上传）；
  - 自动轮播 40s、预设记 `localStorage.xzWavePreset`、键盘 `Esc` 退出 / `N` 换预设 / 空格播放暂停、resize 跟随、画布 `视口 × min(dpr,1.5)`（低端机省 GPU）；
  - 不加 `!important`（2395 / 2400），不新增 window 全局（挂 `window.XZ.wave`），10.main.js 不动（183）。
- **资源**：`assets/js/butterchurn.min.js`、`assets/js/butterchurn-presets.min.js`（MIT，本地自托管，不走 CDN）；SW 的静态资源规则（`.js` stale-while-revalidate）自动缓存，断网二次打开可用。
- **版本**：`sw.js` → `xz-sw-v76.0`；`src/blocks/28.v64.js` 分块版本 `VER` 74 → 76（`data/tab-music.js?v=76`）；CI / deploy 的 `sw.js|xz-sw-v76` 标记同步更新，CI 新增 v76 步骤。
- 首屏：1,214,206 B / gzip 303,692 B（+4.9KB gzip）；brotli 235,640 B。

## 验证

| 套件 | 结果 |
|---|---|
| `tools/pw_v76_wave.py`（新，20 项：两个入口按钮 / 浮层打开 / 27 套预设 / 站内歌挂接 / 歌没被停 / 画布真的有画面（软渲染像素>8%）/ 下一套 + 记忆 / 自动轮播开关 / 本地音频 / 录 15s 倒计时→保存 / 退出恢复 / 桌面 0 报错 / 390 手机按钮全在视口内 + 挂接成功 + 0 报错） | 20/20 |
| `pw_v64_smoke.py` | 12/12 |
| `pw_v64_mobile.py` | ALL PASS |
| `pw_v64_pwa.py` | OK |
| `pw_v70_regress.py` | 13/13 |
| `pw_v74_music.py` | 29/29 |
| `pw_v71_search.py` | 16/16 |
| `pw_v75_bg.py` | 19/19 |
| `node tools/arch_check.js` | OK（window 全局 81 / new 0；mainTopFns 183） |
| `node src/build.js` | OK（!important 2395 / 2400） |

目检截图：`_shots/v76_wave_desktop.png`、`_shots/v76_wave_local_desktop.png`、`_shots/v76_wave_mobile.png`。

## 已知限制 / 没做的

- **B 站视频音源（影视类、音乐区 B 站舞台）接不了**：音频在跨域 iframe 里，Web Audio 拿不到；浮层里只提示换本地音频。
- **没做「一起听同步预设」**（原 C 级方案，主持人切预设全员跟随）：这轮没动 `mu_live` 广播 payload，留作 v77；现有「一起听」的播放/暂停/进度同步完全不受影响（所有页面都过了）。
- **没做 LRC 歌词同步、ID3 封面取色主题**（原 5 小时规划里的加分项）。
- 录 15s 在无 MediaRecorder 的旧浏览器会提示不支持，不报错；Safari 上导出容器可能不是 webm（没实测，只做了能力判断）。
- 本地音频模式与站内音乐互斥：选了本地文件会先把 `muAudio` 暂停（不改变小站点歌台/一起听的状态机）。

## 回滚

- `git revert` 本次 ingest 提交；或把 `src/template.html` 里 `xzV76Style/xzV76Script` 两行删掉、`data/tab-music.js` 两个按钮删掉、`sw.js` VER 改回 `xz-sw-v75.0`、`28.v64.js` VER 改回 `74` 再 `node src/build.js` 发一版即可（`assets/js/butterchurn-*.js` 留着无害）。

## 夜间自修（CI 修复）

- 上线后发现 `xz-ci` 红：新增的声浪 e2e 步骤在 GitHub Actions 上失败（`No module named 'PIL'`——CI 只装了 Playwright 没装 Pillow，画布亮度断言拿不到数）。已把 `tools/pw_v76_wave.py` 的 `canvas_bright()` 改成零依赖回退：把截图 PNG 以 base64 丢回浏览器用 `Image` + 2D canvas 采样，本地屏蔽 PIL 复测 20/20。
- 另一次 `xz-ci` 的 build-gate 失败是 deploy marker 一度写成 `XZ.wave`（terser 压缩后字面量是 `e.wave`），已改成 `xzWaveCanvas` 并绿。

## v76.1 复查与修复（关闭后重开画面冻结）

- **问题**：`36.v76-wave.js` 的 `initViz()` 开头是 `if (st.viz) return true;`，而渲染循环 `startLoop()` 只在首次创建 viz 时调用。关掉声浪（`close()` 里 `cancelAnimationFrame` 停循环）后再打开，因为 `st.viz` 已存在直接返回，rAF 循环再没起来——画布冻在最后一帧，自动轮播、随音源变化也都不动；刷新页面才恢复。
- **修复**：`initViz()` 在 `st.viz` 已存在时改为：按当前视口重新 `fitCanvas()` + `setRendererSize()`（关着时转过屏/改过窗口也不怕），然后 `startLoop()`，再返回 true。只动了 `src/blocks/36.v76-wave.js` 一个函数。
- **回归**：`tools/pw_v76_wave.py` 在「退出」之后追加一项：再次 `XZ.wave.open()` 等挂接后，隔 1.4s 对画布截图两次比 MD5，必须不同（即在动）；测试从 20 项变 21 项。
- **验证**：`pw_v76_wave.py` 21/21；`pw_v64_smoke.py` 12/12；`pw_v64_pwa.py` 25/25；`pw_v64_mobile.py` ALL PASS；`arch_check.js` OK（window 81 / new 0）；`build.js` OK（!important 2398 / 2400；index 1,214,287 B，gzip 303,703）。`sw.js` VER 升至 `xz-sw-v76.1`。
