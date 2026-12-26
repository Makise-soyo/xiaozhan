# soyorin 交接说明（HANDOFF）· v70.5 交接时点：2026-12-26

> 给下一位接手这个站点的 AI / 开发者看的说明。读完这份再碰代码。

## 0. 一句话

soyorin（原「小站」）是站长和朋友的私人动漫站：纯静态 SPA（单个 HTML + 按 tab 拆的懒加载 JS）+ Supabase（Auth / PostgREST / Storage / Realtime），托管在 GitHub Pages。
- 线上：https://makise-soyo.github.io/xiaozhan/
- 仓库：https://github.com/Makise-soyo/xiaozhan （公开；`main` 分支）
- 当前版本 **v70.5**，2026-12-26 上线；线上 `index.html` sha256 前 16 位 `b185eb327e616316`（完整 `b185eb327e616316697f1a12b7edba484584f5139360f036b20e5b74ccaba68b`）。MyGO 蓝调时刻；v70.3 起默认皮肤 MyGO；v70.4 本地化 MyGO 主视觉 / 首页首屏 CTA；v70.5 开屏方案 A「雨后天晴」已实装；Mujica 视觉与旧开屏保持原样（v71 留给 Mujica）。

## 1. 目录地图

| 路径 | 是什么 | 能不能改 |
| --- | --- | --- |
| `src/template.html` | 页面骨架，用 `/*@@XZ:blocks/xx@@*/` 占位拼块 | 可以（结构/模板层） |
| `src/blocks/NN.*.css` / `NN.*.js` | 按版本叠的全部 CSS/JS：01–29 是历史层，30=v67、31=v68、32=v70 是当前视觉层 | 可以，但注意层叠（见 §3） |
| `src/chunks/tab-*.js` | 4 个按需加载的功能块：cinema / english / music / v63(KTV 规则) | 可以 |
| `src/build.js` | 构建脚本：拼块 + terser 压缩 + 门禁 | 少动（预算数字不要乱改） |
| `dist/xz_v65.html`、`dist/data/tab-*.js` | **构建产物** | ❌ 不要手改，必须由 `node src/build.js` 生成 |
| `index.html`（仓库根） | 线上入口 = `dist/xz_v65.html` 的副本 | ❌ 不要手改，构建后 `cp dist/xz_v65.html index.html` |
| `data/` | 懒加载块与英语题库（en-ky-*.js / en-cet4.js / en-banks.js） | 题库是数据，尽量别动 |
| `assets/` | 自托管字体、图片（`assets/img/*`） | 换图/换字库要先问站长 |
| `tools/` | 架构门禁 + Playwright 测试 + 截图 + 假后端（`xz64_fake.py`） | 可以加测试 |
| `.github/workflows/` | `xz-ci.yml`（build+门禁+6 套 e2e）、`xz-deploy.yml`（发布 Pages）、`xz-ingest.yml`（CDN tar 解压入库） | ❌ 通常不要动（见 §4 坑） |
| `_ingest/queue.txt` | 发布队列，改动会触发 ingest | 只有发版时才动 |
| `*.sql`（v57/v59/v65） | Supabase 运维 SQL，**不会自动执行**，要站长在 SQL Editor 手跑 | 只加不改 |
| `_shots/`、`_audit/`、`_backup_*`、`_stage/` | 历史截图/审计/备份/打包暂存 | 只读参考，不用动 |

## 2. 本地跑起来（改代码前）

依赖：Node ≥ 18（仓库根已带 `node_modules`，缺 terser 就 `npm i terser@5 --no-save`）；Python 3.10+、`playwright`（含 chromium）。

```bash
node src/build.js              # 构建 → dist/xz_v65.html + dist/data/tab-*.js + data/（打印 gzip 与 !important 门禁）
cp dist/xz_v65.html index.html # 只有要本地直开或发版时才做
node tools/arch_check.js       # 架构门禁（window 全局 77 个、main 顶层函数 183 个，不能新增）
python3 tools/pw_v64_smoke.py  # 12 项功能冒烟（用假后端，不连真 Supabase）
python3 tools/v70_shot.py home [--mobile] [--skin mygo|mujica]   # 截图 → _shots_v70/
```

其他测试脚本：`pw_v64_pwa.py`（25）、`pw_v64_mobile.py`（5）、`pw_v65_rt.py`（15）、`pw_v65_multi.py`（10 人并发）、`pw_v64_live.py`（线上只读）。Chromium 路径可用环境变量 `XZ_CHROME` 覆盖，默认 `/usr/local/bin/chromium`。

## 3. 代码结构与坑

- **页面**：`main#main.xz-view.xz-view-<tab>`，tab 包括 `home / album / wall / feed / members / anime / rating / topics / ansy / cinema / cinelib / cinefav / music / musiclib / musicrank / musicroom / english`。切页走 `window.goTab(tab)`，深链 `#music` 等。**不要改路由名和 goTab 语义。**
- **皮肤**：`html[data-skin]`（站点皮肤）+ `html[data-look]`（`mujica` 或 `mygo`），另有 `localStorage['xz-skin']`。默认是 Ave Mujica 暗黑；MyGO 是亮色雨后天晴 → v70 收成「深夜放映厅 × 动漫杂志」。**v70 全部规则带 `html[data-skin][data-look="mygo"]` 作用域，对 Mujica 零影响——这是刻意设计的，别破坏。**
- **CSS 层叠坑（最重要）**：00–29 是历史层、30(v67)/31(v68)/32(v70) 是新层，全站有 ~2,394 个 `!important`。改样式优先：
  1. **新规则放进 `src/blocks/32.v70-look.css`**（追加 §20、§21…），别去改旧层；作用域带 `html[data-skin][data-look="mygo"]`（Mujica 要用就新开 `33.v71-look.css` 并挂到 template 的 `xzV70Style` 之后）。v70.1 只清理了被 v70 完全覆盖的旧声明（v67/v68 共 330 条，v58 共 37 条无 `!important` 重复声明），之后仍优先追加 32。
  2. 覆盖旧 `!important` 规则时：同 `!important` + **相等或更高特异性 + 写在后面**。之前踩过：`18.v58.css`/`30.v67.css` 的 `main.xz-view[class]:not(.xz-view-home)::before{content:attr(data-hero)!important}` 需要 `html[data-skin][data-look="mygo"] body main.xz-view.xz-view-<tab>:not(.xz-view-home)::before{content:none!important;…}` 才压得住。
  3. `build.js` 有 `!important` 预算门禁（当前 2400，实测 2394；v70.1 已从 2560/2514 降下来，v70.2 标题安全区 +3，v70.4 首屏精简 +2）。加规则前先算预算；超了要么复用已有选择器合并 `!important`，要么（实在必要）同步改预算并在注释写清原因——**默认只降不升**。
- **模板层**：`src/template.html` 只挂 `/*@@XZ:blocks/xx@@*/` 占位与容器；改 HTML 结构要同步查 `src/blocks/*.js` / `src/chunks/*.js` 里有没有依赖某个 id/class。
- **全局命名空间**：`window.XZ`（core/mod/pwa/notify）、`__xzV56/57/58/59/64/65`、`XZPatch`、内联 onclick 直接调用的顶层函数。**不要重命名/删除任何全局名**，`arch_check.js` 会拦新增全局与 main 顶层函数。
- **`main::before` 的 data-hero 横幅**：`<main data-hero="…">` 由 CSS `content:attr(data-hero)` 渲染页头；自带 hero 的页（topics / english / cinema / cinelib / cinefav / ansy）在 MyGO 下已用 v70 隐藏该横幅，防止「双标题」。
- **Supabase**：anon key 与 URL 写在前端（公开仓库），所以安全边界完全在 **RLS 策略**；需要新表/新列/新策略时：写一份新的 `vNN_supabase_ops.sql`、说明「不清空旧数据/可重复执行」，让站长去 SQL Editor 手跑，不要假设 AI 能执行 SQL。
- **SW 缓存**：`sw.js` 缓存版本号在文件头，改版后若线上用户拿到旧缓存，要 bump 缓存名。

## 4. 发布链路（发版时才用）

1. 构建 → `cp dist/xz_v65.html index.html`。
2. 暂存目录复制全量：`README.md index.html sw.js manifest.webmanifest *.png assets data dist src tools *.sql` → `tar czf vNN.tar.gz .`（**绝不能带 `.github/`**，否则 ingest 无法推送）。
3. 把 tar 上传到 CDN 得到 URL（开发机用 `FileBatchUpload`），把 `_ingest/queue.txt` 内容替换为一行 `URL => @tar` 并 commit 到 `main`。
4. `xz-ingest.yml` 会解压整包**覆盖**仓库根，提交 `ingest: sync files from CDN queue`；随后 `xz-deploy.yml` 把 `dist/xz_v65.html` 发布到 Pages。
5. 约 30 秒后核对：`curl -fsSL https://makise-soyo.github.io/xiaozhan/ | sha256sum` 应等于本地 `dist/xz_v65.html` 的 sha256。

> 如果下一位 AI 没有仓库写权限：让他只改 `src/` 并本地 build + 跑门禁/冒烟 + 提供截图，把改动做成 patch/PR 交给站长合并发版。
> 发版失误回滚：用 `git revert` 或重新 ingest 上一版 tar；不要手工改 `index.html`。

## 5. 红线（任何改动都不能破）

- 不改信息结构 / 路由 / tab 名 / 数据结构 / 登录 / 邀请制 / 管理员权限。
- 不加新页面、新功能、新框架、新构建步骤、新外部 CDN 依赖；不换插画与字库。
- 不做「把插画压黑、字缩到 11px」这类以牺牲观感换高级的做法。
- 每页只留 1 个白底/accent 实底主按钮；一屏主容器 ≤2；无卡中卡；每页 ≤1 个英文 kicker；功能图标无 emoji；二级 Tab 用「文字 + 选中下划线」；空状态安静小组件（≤1/3 视口）；标题避开人物眼睛；深浅/任意皮肤切换都不崩。
- 移动端 390 宽必须成立（≤979px 用底部 5 格导航；子 Tab 单行横滑不换行）。
- 不把 secrets、key、私密内容写进仓库/日志；Supabase 权限只在 SQL 里改。
- 每轮视觉改动交付要有：全站 token（如动）、样板页先改、再全站收口、桌面 1440 + 手机 390 + Mujica 零影响 的截图验收。

## 6. 现状与已知待办（按优先级）

**已完成（v70）**：MyGO 皮肤 17 页全部按「深夜放映厅 × 动漫杂志」收敛（`32.v70-look.css` §1–§19：token、统一遮罩、页头两套规则、空状态、二级 Tab 下划线、药丸收 2 档、殿堂前三只染名次、侧栏常去舞台降档、手机 390 修正），模板层清除 30+ 处 emoji/装饰图标，修了「双标题」「♪ 残留」「一起听居中」「聊动漫子 Tab 换行」。

**已完成（v70.5，2026-12-26，MyGO 开屏「雨后天晴」2.6s）**：站长在 A/B/C/D 中选 A。仅在 `data-look=mygo` 下注入新的全屏开屏：本地 `mygo-gallery-01.webp` + 深蓝雨幕 → 由暗到亮 → 左上光扫 + 五色点 → 标题 `迷子でも、一緒に奏でよう` / `欢迎来到 MyGO!!!!! 的世界`；`schedule` 2.6s 后由 JS 淡出，保留跳过（`♪ 进入雨后天晴`）、`prefers-reduced-motion`、每会话一次、图片 `data-xz-fb` fallback；Mujica 旧开屏不动。验证：build 1,180,734 B / gzip 291,699 / brotli 227,379；`!important` 2394/2400；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15、skin 8/8；本地 multi-10p 15/16（Windows SW 注册环境性偶发）；`sw.js` v64.7；线上 sha 前 16 位 `b185eb327e616316`。

**已完成（v70.4，2026-12-26，MyGO 主视觉本地化 + 首页首屏 CTA）**：① 本地化——`mygo-home.webp` / `mygo-album.webp` / `mygo-gallery-01..06/09.webp` / `mygo-fallback.webp`；开屏、相册卡、远端 MyGO 图带 `data-xz-fb=1` + `onerror` 回本地 fallback；首页/相册背景根层加蓝调渐变兜底；成员相册照片仍走 Supabase。② 首页精简（仅 MyGO）——hero 加 `开一场 / 去点歌` 唯一实底 CTA；空闲 live 卡只做状态条；快捷入口条移到瓦片后；MyGO 相册移到运势签/签到之后；精简态隐藏运势签；完整首页仍可见。③ 验证——build 1,173,170 B / gzip 289,716 / brotli 226,093；`!important` 2394/2400；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15、skin 8/8；首屏 390 CTA 可见；fallback 首图回 `mygo-fallback.webp`；`v70_shot --skin mujica` 首页正常；`sw.js` v64.6。开屏动画本体尚未更换，A/B/C/D 方案待站长选。

**已完成（v70.3，2026-12-26，MyGO 设为默认）**：新访客和无显式选择的旧访客默认 MyGO；旧版无条件写入的 `xz-skin` 用 `xz-skin-default-mygo-v1` 一次性迁移；`xzSkinLocked=1` 保留锁定主题；主题切换写 `xz-skin-choice=1`。`00.head.js` / `10.main.js` / `09.pre-main.js` 默认值同步；主题面板 MyGO 排第一；截图工具补 choice 标记。验证：build 1,171,793 B / gzip 289,327 / brotli 225,798；`!important` 2392/2400；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15；`tools/pw_v70_3_skin.py` 8/8；multi-10p 本地 Windows SW 注册偶发，功能项通过（CI 见本轮 Actions）。`sw.js` v64.4→v64.5；线上 sha256 前 16 位 `16036adec995a375`。

**已完成（v70.2，2026-12-26，MyGO「蓝调时刻」）**：① 视觉——MyGO 全站 token 换深海蓝（底 `#071422` / 面板 `rgba(9,25,43,.68)` / MyGO 蓝 `#6FB7FF` / 樱粉 `#E86C9C`），主按钮浅蓝实底 `#7CC4F2`；`--xz-grad`/`--accent` 等基础 token 同步蓝调；标题带 `main::before` 加左深右浅蓝调 scrim；音乐四页标题移到带顶避开 Soyo 眼睛；殿堂/学习/放映厅/片单/收藏/爱素文区 hero 加左向蓝调 scrim；动漫资料库标题/筛选/列表左对齐并换蓝调表面。② 手机——≤520 的 display 字号 34→30，音乐标题单行、减少孤儿字；MyGO/Mujica 全 17 页 390 均无横向溢出。③ 验证——build 1,171,557 B / gzip 289,236 / brotli 225,747；`!important` 2392/2400；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15、multi-10p 16/16；Mujica computed style 对照 0 差异（排除花瓣动画/图片加载噪声）；`sw.js` 缓存名 v64.3→v64.4。CI 首轮 multi-10p 因并发下 page 2 的 nowT 行晚到导致 u3 偶发失败，测试补 nowT 基线等待并输出 nowT 后通过（只改测试）。线上 `index.html` sha256 前 16 位 `6affb2481466f420`。

**已完成（v70.1，2026-12-26）**：① CI 修复——Mujica 顶栏 390 恢复「退出」电源图标态（base 的移动端规则被后写规则盖掉，−2px 溢出）；MyGO 顶栏 390 收按钮 36→32 / gap 6→5 / 左右 12→8（−39px 溢出）；更新 v70 去 emoji 后点歌台行文案的测试清洗正则；smoke 12 项内加入「点歌后切走再回音乐页 #muQ2 仍显示」回归。② 样式收口——清理 v67/v68 被 v70 完全覆盖的 330 条声明（−125 `!important`，2514→2389）；v58 清理 37 条无 `!important` 的重复声明。③ 点歌台——v63 `paintQueue` 的 `lastQHtml` 缓存按宿主 `#muQ2` 失效，重进/错误恢复后队列立即重画，修「有时点从头连播才显示歌曲」。④ 验证——build 1,169,635 B / gzip 288,728 / brotli 225,410；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15、multi-10p 16/16；MyGO 17 页与 Mujica 的 computed style 对照 0 差异（排除花瓣动画/图片加载噪声）。

**待办（下一棒建议顺序）**：
1. **Mujica 皮肤对齐同一套 token**：新建 `33.v71-look.css`，复用 §1 的 token 结构与 §7–§19 的结构选择器，只换色/换遮罩/换插画；作用域 `html[data-skin][data-look="mujica"]`；改完需重拍 17 页。
2. **样式层继续收口（技术债）**：v67/v68 被 v70 完全覆盖的声明已清理（−125 `!important`，预算 2560→2400）；v58 的 37 条无 `!important` 重复声明也已清。剩余 v58 共享层的 `!important` 仍同时服务 Mujica，不能直接删；要继续降，先做双皮肤 cascade 审计或分 skin 作用域，改完用 computed style 对照；build 门禁只降不升。
3. **入口收敛**：聊动漫 6 个子 Tab、社交区子页、「常去舞台」与主导航重复；学习区目前只有英语，可考虑合并或明确其定位。
4. **三方浏览器回归**：夸克、微信内置、iOS Safari（尤其 B 站 iframe 720P、音量、后台恢复）；桌面 Chromium 已过，移动 WebView 没有系统回归。
5. **性能/无障碍小项**：`img` 加 `width/height`（36 张里仅 6 张有）、内联 CSS ~600KB 可再拆；不要为了性能牺牲插画观感。
6. **内容冷启动**：社交区空状态在无人使用时仍是「空设计」，可以预置少量引导内容或示例。

## 7. 可直接贴给下一个 AI 的开场白

> 这是 soyorin 小站（https://makise-soyo.github.io/xiaozhan/ ，源码 https://github.com/Makise-soyo/xiaozhan ）。请先读仓库根目录 `HANDOFF.md` 和 `README.md`，再读 `src/template.html` 与 `src/blocks/32.v70-look.css` 头部 token。当前版本 v70.5：线上 `index.html` sha256 前 16 位应为 `b185eb327e616316`。
> 我的要求：[在这里写你要改什么]。
> 硬约束：只改 `src/`（不要手改 `dist/`、`index.html`、`.github/`）；只改视觉就只碰 CSS 层和模板文案/图标，不动路由/数据/登录/功能；新样式加在 `32.v70-look.css` 末尾并带 `html[data-skin][data-look="…"]` 作用域；`node src/build.js` 的 `!important` 门禁当前上限 2400（实测 2394），`node tools/arch_check.js` 当前 window 全局 77、main 顶层函数 183，都不要超；改完跑 `node tools/arch_check.js` 和 `python3 tools/pw_v64_smoke.py`（应 PASS 12 / FAIL 0），并用 `python3 tools/v70_shot.py <tab> [--mobile] [--skin mygo|mujica]` 截图目检（1440 桌面 + 390 手机 + 另一皮肤不受影响；该工具现在会写 `xz-skin-choice`，`--skin mujica` 才不会被默认迁移覆盖）。全部通过后把改动清单、截图与回滚方式给我；不要自行改 Supabase 数据库或工作流。

## 8. v70.6 → v70.8 变更（2026-12-26，bug 修复 + 性能优化）

- **v70.6**：`ciListSoftDel`/`ciFavDel` 写不进删除标记时会本地还原并弹错（不再「提示已移除、2.5s 后被轮询顶回来」）；`ciListFetch` 删除标记查询失败时保留旧标记；删除写入 3 次重试 + 物理删行兜底；`sw.js` v64.8。
- **v70.7**：`ciWrite` update 校验返回行（0 行就换行/新建）；`ciPublish` 写入失败弹带 `[code] message` 的 toast；`localStorage['ciClosedSid']` 记住已结束场次，刷新/轮询不再把已结束的放映拉回来；`ciEndShow` 在本地 live 丢失时也能关掉播放器 UI；`sw.js` v64.9。
- **v70.8（优化）**：
  1. **删除先硬删行**：`ciListSoftDel`/`ciFavDel` 先 `ciHardDelRow()`（自己的/管理员的条目 RLS 允许删），删得掉就不写 `xz_cinema_del`/`xz_cinema_favdel` 标记；删不掉（别人的行）再回退写标记。防止 requests 表里「死行 + 标记」堆积把最新 150 行的窗口占满。
  2. **空闲轮询降频**：`ciPoll` / `muLivePoll` 在页面隐藏时不轮询（回到前台由 `visibilitychange` 立即补一拍）；空闲 ≥30s（无放映、无广播、无操作）时从 1.5s 降到 3s 一次；有放映/任何广播/本地操作立即复位 1.5s。`ciListFetch` 兜底刷新空闲时 2.5s → 8s（别人增删仍靠实时广播 `force` 立即刷新）。
  - 验证：`tools/pw_v64_smoke.py` 12/12；`test_v707.py` 全过；`test_v708.py` 4/4（硬删不写标记 / RLS 拦截回退标记 / 全拒时还原+报错 / 活跃 1.5s·空闲 3s·隐藏 0 次轮询）；`sw.js` v64.10。

## 9. v70.9（2026-12-26，稳定性测试入 CI + 小优化打包）

- **回归测试进 CI**：新增 `tools/pw_v70_regress.py`（13 项，假后端）：删自己片单硬删不写标记 / 删别人的行回退删除标记（含收藏 favdel）/ 全拒时还原条目+带 42501 错误提示 / 结束放映正常不复活 / stop 写入被拒时弹「结束没写进服务器…」且刷新后同一场也不复活 / 空闲轮询降频（活跃 1.5s、空闲 3s、隐藏 0 次）/ 新版本提示条（弹出、✕ 关闭、点刷新）。已接入 `.github/workflows/xz-ci.yml` 的 e2e job（`bash tools/ci_run.sh tools/pw_v70_regress.py regress`）。
- **图片宽高**：模板/分块里所有动态渲染的 `<img>` 补了 `width/height`（影院封面 320×180、专辑封面 40×40、相册 300×300、动画封面 300×400 等，按各自容器比例），减少弱网图片加载时的布局抖动；容器本来就有固定宽高/比例，CSS 不受影响。
- **PWA 新版本提示条**：`src/blocks/29.v64b.js` 里原先 SW 更新只弹一句会消失的 toast（带 ✨）→ 改为底部居中小条「有新版本 · 点此刷新 · ✕」：点刷新才 `location.reload()`，✕ 关闭；除 `updatefound` 外还监听 `controllerchange`（旧 SW 被新 SW 接管时也会提示；首次安装不提示）。手机 ≤979px 自动抬高到底部 5 格导航上方。公开入口 `XZ.pwa.showUpdate()`。`sw.js` v64.11。
- **Supabase 清理 SQL**：仓库根 `v70_supabase_ops.sql`（可重复执行，不删业务数据）：盘点各 kind 行数/字节 → 删 7 天前 `xz_cinema_live`/`mu_live` → 删 1 天前 `xz_cinema_presence`/`mu_presence` → 删 7 天前且目标条目已不存在的 `xz_cinema_del`/`xz_cinema_favdel` 无主标记 → 执行后复查。
- **测试阈值**：`tools/pw_v64_pwa.py` 离线壳断言从 `body > 60` 调为 `> 40`（离线提示文案约 56 字，原文案下会误报；离线壳实际能打开）。
- 验证：build 1,183,242 B / gzip 292,228 / brotli 227,790；`!important` 2394/2400；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15、v70 回归 13/13。
- 发布记录：ingest 队列 commit `818f883`（v70.9 整包 `https://aka.doubaocdn.com/s/4h6RaE2p8X`）；`.github/workflows/xz-ci.yml` 不进 tar，已用 GitHub API 直接提交 `ef8b19d`（e2e 增加 `pw_v70_regress.py` 步骤），CI run 43 全绿（3m43s）；线上 `index.html` 1,183,242 B、sha256 前 16 位 `5f01e81e5a31e27e`，线上只读实测 11/11。

## 10. v71.0（2026-12-27，音乐搜索提速 + 展开按钮）

- **搜索变慢的根因**：`muSearch` 原先串行等三个源——`vkeys`（`api.vkeys.cn`）现在上游连接超时返回 503，且 fetch 没设超时；浏览器里这 4 秒多（网络差时更久）全耗在等它，之后才轮到 ~1s 的 `meting`，所以比之前慢很多。
- **多源并发**：`muSearch` 改为 `vkeys` 与 `meting` 同时发（各自 `muTimeout` 4.5s/5s），谁先成功先用谁渲染；两源都失败再降级 `itunes`（limit 12→25）。另一个源稍后回来时把多出来的歌按 `kind:id` 去重补到列表尾部，并同步 tip 的「共 N 首」和展开按钮，不打断当前浏览。
- **展开按钮**：默认只显示前 8 首（`MU_SEARCH_VIS`，多出的行加 `.mu-row-x` + `.mu-res:not(.mu-exp)` 隐藏），超过 8 首时列表下出现整行描边按钮「展开全部 N 首 ▾」，点开变「收起 ▴」。样式在 `src/blocks/01.base.css`（`.mu-more`），跟着皮肤变量走，两套皮肤/390 宽通用。
- **顺手修掉手机端老 bug**：Mujica 人偶画廊的 `html[data-skin="mujica"] .mu-row{display:contents}` 泄漏到搜索结果行，1180px 以下每首歌被拆成竖排；新增 `.mu-res .mu-row{display:flex!important}` 只作用域到搜索结果，不动画廊。
- **回归**：新增 `tools/pw_v71_search.py`（16 项，假后端 + 外部音源 route 假响应）：vkeys 卡 3s 时 1.5s 内出 meting 结果 / 默认 8 首 + 展开·收起按钮文案 / 迟到源去重合并（35 首）且新行 `data-i` 正确 / vkeys 503 / 缓存瞬发 / 两源 id 重叠不重复 / 两源全挂降级 iTunes 试听。已接入 `.github/workflows/xz-ci.yml` e2e（`bash tools/ci_run.sh tools/pw_v71_search.py search`）。
- 验证：build 1,183,619 B / gzip 292,293 / brotli 227,822；`!important` 2396/2400；arch_check ✓；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15、v70 13/13、v71 16/16；双皮肤桌面 + 390 截图目检通过。
- `sw.js` VER → `xz-sw-v64.12`。

## 11. v72.0（2026-12-27 全站 10 人并发检查）
- 新增 `tools/xz72_fake.py`（全业务表假 Supabase）+ `tools/pw_v72_audit10.py`（23 项 10 人并发审计）。
- 修 `mu_stat` 并发丢更新（全局单行 RMW → 每用户一行 `{v:2}`，读取求和，旧全局行保留兼容）；`muRankFetch` 的 song 改最新 1000 行；窗口放宽（投票 80 / 弹幕 120&160 / 留言墙 400 / 片单收藏 300）；housekeep 增加 `mu_live`(2d) / `xz_music_vote`(7d) / `xz_feed_react`(60d)。
- 新增 `v72_supabase_ops.sql`（`xz_cleanup_tmp_v72()` + pg_cron 17 * * * *）；`sw.js` → `xz-sw-v64.13`；index sha256 前 16 `832f8ac46ecb78b5`；报告 `v72_report.md`。
- 本地：smoke 12 / pwa 25 / mobile 5 / rt 15 / v70 13 / v71 16 / multi 16 / audit10 23 全过；CI workflow 加 audit10 步骤（需 MCP 单独提交）。
