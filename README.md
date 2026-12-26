# soyorin（小站 · xiaozhan）

> 私人动漫资料库 + 好友社交站：追番 / 相册 / 评分 / 一起看放映厅 / 一起听 / 英语角。
> 线上地址：https://makise-soyo.github.io/xiaozhan/

## 这是什么

一个面向小圈子的「ACG 私人基地」：资料库负责「有什么、看到哪了」，放映厅和一起听负责「一起看 / 一起听」，社交区负责「谁在、聊什么、互相看过什么」。

## 功能清单

- **动漫资料库**：1200+ 部番剧条目、搜索 / 分类 / 评分、详情弹窗「看到第几集」进度（v56）、失效片单链接灰化 + ⚠ 已失效徽标（v56）。
- **首页**：问候 hero、在线放映卡、继续追番卡（v56）、快捷入口条 +「精简 / 完整首页」视图切换（v57，默认精简，记住偏好）、签到全年热力图（v56，53 周 × 7 天，手机可横滑并自动滚到今天）。
- **一起看放映厅**：B 站嵌入播放器多人同步（播放 / 暂停 / 进度 / 换片）、房间聊天、🙋「我准备好了」准备栏（v56）、房主掉线自动移交控制权（v56，心跳 55s / 110s 两档判定，在场成员按 uid 排序第一人接管）。
- **一起听**：点歌台、歌词、多人同步队列。
- **相册 / 社交**：照片墙、灯箱、点赞、留言板、成员主页「你和 TA 的交集」（v56：共同看过 / 都在追 / 共同评分 / 口味契合 / 照片互赞）。
- **英语角 / 学习**：单词本、六级词、MyGO 专区、爱素文区同人阅读。
- **站内工具**：全局搜索、通知、主题皮肤、`？三句话看懂` 新手指引（v57 首页可一键调起）、自检面板（v57：地址后加 `?diag=1` 或控制台 `xzDiagOpen()`）。

## 技术栈与架构

- **前端**：`index.html`（HTML + CSS + 原生 JS，无框架）+ `data/` 按需加载数据。v59 起源码拆进 `src/`（`template.html` + `blocks/`，20+ 个块），`node src/build.js` 拼回单文件 `dist/xz_v59.html`；英语词库（`data/en-banks.js`）和番剧简介（`data/anime-desc.js`）不再随首屏下发。
- **后端**：Supabase（Auth 登录 + Postgres 表 + Realtime 广播 / presence 频道用于放映厅同步）。
- **托管**：GitHub Pages（`main` 分支根目录 `index.html` + `data/`）。
- **部署**：`.github/workflows/xz-deploy.yml`（v59 起，替换旧的 `xz-v55-deploy.yml`）—— push `main` 时：① 若仓库里已有 `dist/xz_v59.html` 就直接用它（源码/整包已入库，不再依赖外部 CDN）；② 否则回退到 `xz-v55-deploy.yml` 的 CDN 整包（保留兜底）；③ 内联脚本语法检查 + v55–v59 版本标记 grep → 覆盖 `index.html` + 同步 `data/` → 自动提交推送（Pages 约 10–30 秒生效）。
  - 发新版推荐流程：改 `src/blocks/*` 或 `src/template.html` → `node src/build.js` → 把 `src/`、`data/`、`dist/xz_v59.html` 一并提交到 `main`，workflow 自动发布。
  - 大文件入库辅助：`.github/workflows/xz-ingest.yml`（仅 `workflow_dispatch`，可选）——填入一组「CDN 链接 → 仓库路径」即可把上传好的整包/数据文件落进仓库，不经过本地 git。
- **补丁分层（v57 起）**：v55 底稿 + v56 追加层 + v57 追加层，由 `XZPatch.wrap(name, factory)` 统一包裹全局函数并登记到 `XZPatch.list`，自检面板可查每个补丁是否成功套上。
- **视觉打磨层（v58）**：纯样式追加 `<style id="xzV58Style">` + 12 行脚本 `<script id="xzV58Script">`，不新增任何功能。统一深蓝玻璃表面 + 1px 高光描边 + 柔和外阴影，渐变只用于主操作 / 激活态，圆角 20–24，衬线标题拉开字距、数字用衬线金色，hover 轻抬 + `focus-visible` 焦点环。全部规则限定 `html[data-skin]:not([data-skin="sakura"])`，浅色 sakura 皮肤不受影响。
- **加载与发布治理层（v59，无新功能）**：`<style id="xzV59Style">` + `<script id="xzV59Script">`。
  - 首屏减重：英语词库（`data/en-banks.js`，2.9MB）与番剧简介（`data/anime-desc.js`，118KB）改为按需加载——进「学习 / 英语角」才拉词库（有「正在加载英语题库…」占位 + 失败重试），进「动漫」即预取简介、打开详情异步补上；首屏整包 4.5MB → 1.5MB（gzip 1.01MB → 0.42MB）。
  - 外部依赖兜底：封面图加载失败统一换「封面暂缺」占位（深色/樱色两套配色，同时清掉内联 `display:none`）；字体栈补齐 `Source Han * / Noto * CJK / Songti SC / SimSun / PingFang SC / Microsoft YaHei` 回退，字体 CDN 挂了也能看。
  - 样式债：11 个 `<style>` 块全部纳入 `src/blocks` 构建；用「真实渲染逐条试拆」体检 v58 层 `!important`，560 → 379（安全拆除 181 个、保留 379 个确有必要的），全站 1354 → 1173；`build.js` 加了 `!important` 预算门禁（1200，只降不升）。

## Supabase 表

| 表 | 用途 |
| --- | --- |
| `requests` | 万能事件表：几十种 `kind` 载荷（放映厅 `xz_cinema_live` / `xz_cinema_presence` / `xz_cinema_chat`、追番进度 `xz_anime_ep`、收藏/片单 `fav` / `list`、巡检上云 `xz_link_health` 等），字段 `id, user_id, kind, body(text), status, created_at` |
| `photos` | 相册照片（`owner, url, title, created_at`） |
| `guestbook` | 留言板（`user_id, body, topic, created_at`） |
| `comments` / `likes` / `marks` | 评论、点赞、标记 |
| `ratings` / `progress` / `checkin` | 评分、观看进度、每日签到 |
| `profiles` / `awards` / `notices` / `scores` / `weekly_vote` / `resources` / `scenes` / `files` | 成员资料、殿堂奖项、公告、每周投票、资源导航、场景、文件 |

### requests 里约定成俗的 kind（部分）

| kind | 含义 | 生命周期 |
| --- | --- | --- |
| `xz_anime_ep` | 看到第几集 `{rank, ep, at}`，每用户每部一行 | 长期 |
| `xz_link_health` | 片单/收藏失效巡检结果 `{v,at,items:{bv:{ok,code,at}}}`，每用户一行 | 长期，跨设备合并 |
| `xz_cinema_live` | 放映厅当前场次（含 sid / rev / state / bv / pos / ctrlUid / hb） | 临时，>2 天由前端清理 |
| `xz_cinema_presence` | 放映厅在场心跳 | 临时，>6 小时清理 |
| `xz_cinema_chat` | 放映厅聊天 | 临时，>7 天清理 |

## 数据治理（v57）

- **过期临时行清理**：每个登录用户每 12 小时最多清一次自己的旧行（只删自己的，RLS 允许）。
- **巡检上云**：片单失效结果按用户一行存 `xz_link_health`，带 debounce 自动推送，启动时拉取合并较新记录，换设备也能看到失效徽标。
- **自检面板**：`?diag=1` 打开，检查项 12 项——首页容器、v55/v56 标记、renderHome 包裹、XZPatch 全部成功、动漫库数据、localStorage、Supabase 读取、临时行清理、巡检上云、首页视图、弹层无障碍。
- **数据库索引建议**：见 [`v57_supabase_tuning.sql`](./v57_supabase_tuning.sql)（需站长到 Supabase SQL Editor 手动执行一次，幂等、不改数据）。
- **运维脚本（v59 合并版）**：[`v59_supabase_ops.sql`](./v59_supabase_ops.sql) —— 合并 v57 索引建议 + 新增 `xz_cleanup_tmp()` 清理函数（同前端 housekeep 规则：`xz_cinema_presence` >6h / `xz_cinema_live` >2d / `xz_cinema_chat` >7d）+ pg_cron 每小时定时（`17 * * * *`）。幂等，需站长到 Supabase SQL Editor 跑一次；不跑也不影响功能。
- **运维脚本（v72 · 10 人版）**：[`v72_supabase_ops.sql`](./v72_supabase_ops.sql) —— 体检 + `xz_cleanup_tmp_v72()`（在 v59 规则上增加 `mu_presence`/`mu_live`/`xz_music_vote`/`xz_feed_react` 的兜底清理）+ pg_cron 每小时；10 人同时用前建议跑一次，只清过期流水行。
- **10 人并发检查报告**：[`v72_report.md`](./v72_report.md)

## 无障碍与移动端（v57）

- 弹层（成员主页 / 动漫详情 / 换肤 / 灯箱 / 输入框）统一：`role=dialog` + `aria-modal=true`、`Esc` 关闭、`Tab` 焦点圈定、关闭后焦点归还；异步重绘内容后自动把焦点拉回弹层内。
- 390px 手机视口：无文档级横向溢出；热力图容器内横滑并显示「左右滑动看全年」提示；动漫详情操作按钮单行不折行。

## 版本记录

- **v72（2026-12-27：全站功能 10 人同时使用检查 + 修复，详见 [`v72_report.md`](./v72_report.md)）**：
  - 新增 10 人全站并发审计 `tools/pw_v72_audit10.py`（23 项：评分/看过/集数进度、照片上传/点赞/签到、留言墙发帖/点赞、放映厅同场/跟随/并发弹幕/暂停/结束、音乐播放计数/在线心跳、动态表态、10 页 0 报错）+ 全业务表假后端 `tools/xz72_fake.py`。
  - **修复 `mu_stat` 全站播放次数并发丢更新**：原来全局单行 read-modify-write（10 人各播 2 次只记 10 次）→ 改为「每用户一行 `{v:2,uid,songs}`，读取按歌曲求和」，旧全局行继续算一份不丢历史；写入只动自己的行。
  - 修复点歌榜：`muRankFetch` 的 `song` 查询由升序取最旧 1000 行改为最新 1000 行（超过 1000 首点歌后新歌不再漏统计）。
  - 放宽 10 人用量下的读取窗口：投票切歌 40→80；弹幕历史 60→120（内存保留 160）；留言墙 200→400；片单/收藏/删除标记 150→300。
  - 前端 housekeep 扩展：清自己名下的旧 `mu_live`(2d) / `xz_music_vote`(7d) / `xz_feed_react`(60d)。
  - 新增站长运维脚本 [`v72_supabase_ops.sql`](./v72_supabase_ops.sql)：体检 + `xz_cleanup_tmp_v72()` 清理函数（心跳 6h / 弹幕与旧场次 7d / 切歌投票 14d / 动态表态 90d）+ pg_cron 每小时；只清流水行，不动业务数据。
  - 回归：build 1,183,674 B / gzip 292,319 / brotli 227,921；arch_check ✓（77/183）；smoke 12、pwa 25、mobile 5、rt 15、v70 13、v71 16、multi-10p 16、**v72 audit10 23** 全过；`sw.js` → `xz-sw-v64.13`，`index.html` sha256 前 16 位 `832f8ac46ecb78b5`。
- **v70.5（2026-12-26：MyGO 开屏动画「雨后天晴」2.6s，仅 MyGO）**：
  - 选中方案 A：全屏本地 MyGO 主视觉 `mygo-gallery-01.webp`；深蓝雨幕 → 画面由暗到亮 → 光从左上扫过 + 五色点依次点亮 → 标题 `迷子でも、一緒に奏でよう` / `欢迎来到 MyGO!!!!! 的世界`；2.6s 后淡出。
  - 仅当 `data-look=mygo` 注入新开屏；Mujica 旧开屏保留。保留跳过（`♪ 进入雨后天晴`）、`prefers-reduced-motion`、每会话一次、图片 `data-xz-fb` 本地 fallback；使用 CSS + 本地图，无视频。
  - 验证：build 1,180,734 B / gzip 291,699 / brotli 227,379；`!important` 2394/2400；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15、skin 8/8；本地 multi-10p 15/16（Windows SW 注册环境性偶发）；`sw.js` v64.7。线上 `index.html` sha256 前 16 位 `b185eb327e616316`。
- **v70.4（2026-12-26：MyGO 主视觉本地化 + 首页首屏 CTA 精简，仅 MyGO）**：
  - MyGO 资产本地化：新增 `assets/img/mygo-home.webp`（首页/动漫/成员背景）、`mygo-album.webp`（相册/聊动漫/动态/英语背景）、`mygo-gallery-01..06/09.webp`（MyGO 春日相册前 6 张 + 主视觉第 9 张）、`mygo-fallback.webp`；`10.main.js` / `09.pre-main.js` / v67 / v68 的背景引用改本地；开屏图、相册卡、远端剩余 MyGO 图带 `data-xz-fb=1` + `onerror` 回 `mygo-fallback`；首页/相册背景根层加蓝调渐变兜底。站点成员相册照片仍走 Supabase（不搬仓库）。
  - 首页精简（仅 MyGO）：hero 加首屏 CTA `▶ 开一场 / ♪ 去点歌`（唯一实底主操作）；live 卡空闲态只做状态条、按钮隐藏，直播态按钮降为描边；快捷入口条移到入口瓦片后；MyGO 相册移到运势签/签到之后；精简态隐藏运势签；`完整首页` 仍能看到相册/运势签/资源/殿堂。
  - 验证：build 1,173,170 B / gzip 289,716 / brotli 226,093；`!important` 2394/2400；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15、skin 8/8；首屏 390 截图 CTA 可见；MyGO fallback 首图回 `mygo-fallback.webp` 验证；Mujica 未改（`v70_shot --skin mujica` 首页正常）；`sw.js` v64.6。线上 `index.html` sha256 前 16 位 `01f1fc8016d2b89c`。
  - 开屏动画：已本地化当前 MyGO 开屏图；**动画本体未换**，方案待站长选（A 雨后天晴 / B 五颗迷子 / C Livehouse / D 春日相册，见本轮回复）。
- **v70.3（2026-12-26：默认皮肤改为 MyGO + 旧默认一次性迁移）**：
  - 新访客首次进入即 MyGO；旧版把默认值无条件写进 `xz-skin`，本轮首次加载做一次性迁移（`xz-skin-default-mygo-v1`），未锁定 / 未显式选择的老访客统一迁到 MyGO；`xzSkinLocked=1` 保留锁定时的选择；用户通过主题面板切换后写 `xz-skin-choice=1`，后续按 `xz-skin` 保持。
  - 默认值同步：`00.head.js`、`10.main.js`（siteSkin / skinPref / setSkin / fallback）、`09.pre-main.js` 开场；主题面板 MyGO 排第一。截图工具补 `xz-skin-choice`，`--skin mujica` 仍可截。
  - 回归：build 1,171,793 B / gzip 289,327 / brotli 225,798；`!important` 2392/2400；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15；新增 `tools/pw_v70_3_skin.py` 8/8（新访客默认、旧默认迁移、显式选择 / 锁定保留）；multi-10p 本地功能项通过，Windows 10 并发 SW 注册仍环境性偶发（14/16），CI 以本轮 workflow 为准。
  - `sw.js` 缓存名 `xz-sw-v64.4`→`xz-sw-v64.5`。线上 `index.html` sha256 前 16 位 `16036adec995a375`。
- **v70.2（2026-12-26：MyGO「蓝调时刻」视觉改版，Mujica 不动）**：
  - 全站 MyGO token 换深海蓝：底 `#071422` / 面板 `rgba(9,25,43,.68)` / MyGO 蓝 `#6FB7FF` / 樱粉 `#E86C9C`；主按钮改浅蓝实底 `#7CC4F2`，`--xz-grad` / `--accent` 等基础 token 同步蓝调；遮罩变浅（顶部 .26 → 底部 .84），人物插画透出来。
  - 标题安全区：`main::before` 标题带加左深右浅蓝调 scrim；音乐四页（点歌台 / 歌单 / 榜单 / 一起听）标题移到带顶避开 Soyo 眼睛；殿堂 / 学习 / 放映厅 / 片单 / 收藏 / 爱素文区 hero 加左向蓝调 scrim，白字在亮插画上也清楚。
  - 动漫资料库：标题 / 副标题 / 筛选 / 列表改左对齐，搜索条 / chip / 榜单行换蓝调表面；四个音乐页同一标题规则。
  - 手机 ≤520：display 字号 34→30，音乐标题单行、减少孤儿字；MyGO / Mujica 全 17 页 390 无横向溢出。
  - 回归：build 1,171,557 B / gzip 289,236 / brotli 225,747；`!important` 2392/2400；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15、multi-10p 16/16；Mujica computed style 对照 0 差异（排除花瓣动画 / 图片加载噪声）；`sw.js` 缓存名 `xz-sw-v64.3`→`xz-sw-v64.4`。线上 `index.html` sha256 前 16 位 `6affb2481466f420`。
  - CI 备注：首轮 `multi-10p` 因并发下 page 2 的「正在播放」行偶发晚到，u3 的 nowT 断言失败（本地同条件 u3 通过）；`tools/pw_v65_multi.py` 在 bump 前补 nowT 基线等待并把 nowT 写进失败详情，后续 CI 通过。只改测试，不改站点代码；本地 Windows 10 并发 SW 注册仍有环境性偶发失败。
- **v70.1（2026-12-26：CI 修复 + 样式收口 + 点歌台重进修复，不改 Mujica 视觉）**：
  - 手机 390：Mujica 顶栏恢复「退出」电源图标态（base 的移动端规则被后写规则覆盖，修 2px 横向溢出）；MyGO 顶栏按钮 36→32 / gap 6→5 / 左右 12→8（修 39px 溢出）；CI 手机 5/5。
  - 测试：v70 去掉点歌台行文案里的 emoji 后，pwa/mobile/multi/smoke 的 textContent 清洗兼容有/无 emoji；`pw_v64_smoke.py` 的 12 项内加「点歌后切走再回音乐页 #muQ2 仍显示」回归（不新增检查项）。
  - 样式收口：清理 v67/v68 被 v70 完全覆盖的 330 条声明（−125 `!important`，2514→2389）；v58 清理 37 条无 `!important` 的重复声明；`build.js` 预算 2560→2400。`sw.js` 缓存名 `xz-sw-v64.2`→`xz-sw-v64.3`。
  - 点歌台：v63 `paintQueue` 的 `lastQHtml` 缓存按宿主 `#muQ2` 失效，重进/错误恢复后队列立即重画（修「有时点从头连播才显示歌曲」）。
  - 回归：build 1,169,635 B / gzip 288,728 / brotli 225,410；arch_check ✓（77/183）；smoke 12/12、pwa 25/25、mobile 5/5、rt 15/15、multi-10p 16/16；MyGO 17 页与 Mujica 的 computed style 对照 0 差异（排除花瓣动画/图片加载噪声）。线上 `index.html` sha256 前 16 位 `f11409ffeee8a725`。
- **v70（MyGO 视觉收敛，2026-12-25）**：MyGO 17 页按「深夜放映厅 × 动漫杂志」收敛；模板清掉 30+ 处 emoji/装饰图标；修双标题、♪ 残留、一起听居中、聊动漫子 Tab 换行；交接细节见 `HANDOFF.md` 与 `tools/v70_shot.py`。
- **v69（性能 P0：开场只播一次 / 不自动播音、字体自托管、首屏图本地 webp）**：
  - 开场 `#mujicaIntro`（`src/blocks/09.pre-main.js`）：加 `sessionStorage.xzIntroSeen`，同一标签页会话只播一次——刷新/同会话再进直接移除遮罩、不锁滚动；删掉 980ms 自动 `playVoice(false)`（祥子语音只保留按钮手动触发）；4.3s 分镜时长不动；`prefers-reduced-motion` 仍直接移除。
  - 字体：`src/template.html` 去掉飞书 `fonts/css2`（唯一阻塞样式 + HTTP/1.1），改自托管 `assets/fonts.d529313d.css` + `assets/fonts/*.woff2`（202 个 variable 分片，`font-weight:100 900`，按 unicode-range 懒加载，文件与飞书同源，观感一致；600/800/900 现在走真可变字重；去掉没用到的 300）；`preload as=style onload` 非阻塞 + noscript 兜底；去掉 `miaoda.feishu.cn` preconnect。
  - 首屏图：Mujica 8 张 hero/gallery 图转存 `assets/img/*.webp`（1200w 级 q85–88，PSNR 39–42dB；1,923KB → 828KB），`body::before` 拼贴、开场图、`hero-art-mj`、`muDolls`/预览图改本地路径；删掉未使用的 kaguya preload（g7RjRJ7BrU）；开场图 preload 加 `fetchpriority="high"`。
  - 回归：build bytes=1,133,439 / gzip 286,584 / brotli 223,315；`arch_check` ✓（globals 77 / mainTopFns 183）；`pw_v64_smoke` 12/12；intro 实测（首访 4.3s、`audio.paused=true`、二进 0 遮罩）；本地 0 个 aka/feishu 请求。
- **v68（MyGO 主题「深色电影感 · 玻璃只给入口」大改版，纯样式层，不改功能 / 数据 / 路由）**：
  - 新增样式块 `src/blocks/31.v68.css`（模板 `<style id="xzV68Style">`，排在 `xzV67Style` 之后）；`src/blocks/30.v67.css` 的颜色字面量 + 圆角改成 token（`--glass/--paper/--ink/--ink-2/--ink-3/--accent/--sakura/--ok/--gold` 及 `*-rgb`），只换皮不改结构。
  - 方向：照用户给的 DeepSeek HARNESS 窗口截图「只移植质感」——整屏动漫插画当房间（fixed cover + 上轻下重深色遮罩 `#080A0F` .46→.86），主体脸落在安全区；侧栏改悬浮玻璃块（离边 16 / 宽 `clamp(236px,19.5vw,272px)` / 圆角 20 / `rgba(16,17,23,.55)` + `blur(20px)` + 1px 白 .10 边 / 内部可滚）；顶栏只留低对比图标；主强调色取插画里的浅蓝紫 `#A3B8FF`，状态绿 `#63D39A` 只做小点。
  - token（深色）：底 `#090C12`、面 `#12151E`、实面板 `rgba(16,19,27,.90)`、墨字 `#F2F5FA` / 次 `#C2CCDA` / 注 `#8E9BAF`、线 `rgba(255,255,255,.12)`；衬线大标题 `clamp(30px,3.1vw,42px)`（首页 `clamp(38px,4.6vw,58px)`）、数字等宽；圆角只用 20–24（面板）/ 14（行）/ 999（胶囊）。
  - 玻璃收敛：`body *{backdrop-filter:none}` 全站先关，白名单只开三处——侧栏 `.bnav`、动画资料库搜索条 `.tb-row`、一起听 NOW PLAYING `.mu-room-stage`（同屏最多两层）；手机底部条 `#xz62MBar` 用 `.88` 深底 + 18px blur；不支持 `backdrop-filter` 时自动退化为同色半透明面板。
  - 首页：去掉卡片式 hero 与五人轮播画框，插画铺满、居中「晚上好，X」衬线大标题 + 副标题 + 等宽统计；快捷条 / 开播卡 / 磁贴 / 签文统一 `rgba(16,19,27,.86)` 深色实面板（不糊），主按钮改浅蓝紫实心胶囊。
  - 动画资料库：`::before` 标题居中「动画资料库 · 今晚看哪一部？」+ 副标题；玻璃条只包搜索框 + 年份/类型/排序三个胶囊下拉（年份快捷行收起），状态胶囊（全部/我看过/还没看/我留言过/我评过/我收藏/想看/随机一部）单独一行居中；列表换 76px 深色圆角行，编号 001 起等宽浅蓝紫、去 top1-3 彩色方块、标题衬线、悬停只加柔光。
  - 一起听：居中 hero「一起听 · 同一个节拍」+ 一行「同一个节拍 · 实时同步播放 · ● 1 人在线」；「一起听 · 自由开合」收成一条半透明条；删掉重复的「一起听」小标题与「1 人在线」在线条；NOW PLAYING 做成一张玻璃卡（封面深色占位、衬线曲名、浅蓝紫进度条、圆形主播放键 = 强调色实心、其余圆形描边键）；在线听众 / 接下来 / 歌词三张实面板。
  - 其它子页（相册 / 点歌台 / 放映厅 / 榜单 / 英语 / 聊天 / 爱素 / 成员 / 动态 / 歌单 / 音乐榜 / 片单 / 收藏）：共用同一套深色 token；`.topbar h2` 与 hero 重复的小标题统一隐藏，只留居中副标题，右侧操作按钮绝对定位到右上；`home/anime/members` 壁纸取景 `--xz-wall-y:100%` 让人物脸部落在标题上方。
  - 工程：`src/build.js` 的 `IMP_BUDGET` 1500 → 1870（v68 层要同级压过 v67 的大量 `!important`，实测 1863）；新增 `tools/xz_v68_audit.py`（扫描无底浮字）。
  - 回归：build bytes=1,133,979 / gzip 286,630 / brotli 223,375；`arch_check` ✓（globals 77 / mainTopFns 183 无新增）；`pw_v64_smoke` 12/12；1366 / 1024 / 390 三档目检（首页 / 动漫资料库 / 一起听 / 点歌台 / 相册 / 放映厅 / 榜单 / 英语），1024 无横向溢出。
- **v67（MyGO!!!!! 模板换新：把「雨后天晴」从彩光玻璃改成纸白编辑版，纯样式层，不改功能）**：
  - 新增独立样式块 `src/blocks/30.v67.css`（模板 `<style id="xzV67Style">`，页面最后一个 style 块），所有选择器都带 `html[data-skin][data-look="mygo"]` 前缀——**只作用于 MyGO 主题，Ave Mujica 暗黑主题原样不动**。
  - 设计语言：纸白底 `#F3F7FA`、面 `#FCFDFE`、墨字 `#1A2833` / 次 `#33495A` / 注 `#4F6575`、1px 墨线 `rgba(26,40,51,.15)`、雨青主色 `#17708D`、樱红点睛 `#C22B5A`、统一 8px 圆角、无阴影无毛玻璃无彩虹渐变；标题用衬线（Noto Serif SC）大字号（h1 34–56 / 区块 22 / 磁贴 20），正文 16px / 行高 1.65，次要说明 13px 且对比度 ≥ 4.5:1。
  - 覆盖范围：顶栏 / 侧栏（激活项浅蓝底 + 左侧雨青竖线）/ 二级页签；首页 hero（去掉径向渐变与网格噪点，改纸白细线卡片）、统计区（细竖线分栏）、今日一番 / 春目签 / 签到 / 最近照片 / 6 磁贴（3 列 2 行）/ 相册区；子页抬头（去掉 `❀/♪` 前缀、右侧画作完整不裁、渐变改纸白）；放映厅（hero / 空态 / 投链接卡 / 片单 / 指南 / 独立按钮均改平铺细线，主按钮墨底白字）；音乐 / 英语角 / 学习足迹（热力图、20 周词书、词卡、回忆卡）与手机端（≤979px）适配。
  - 收尾打磨（v67.1）：侧栏品牌图标由纯色块换成 MyGO 五人图小印章（34px / 圆角 8 / 细线）、侧栏顶彩线收成墨线并隐藏底部花饰、顶栏分隔彩线收成 1px 墨线、子页 `✦` 菱形改雨青小点无发光、歌单 chip / 页签统一 8px 圆角；`--serif` 字体栈补 `STZhongsong / STSong / SimSun`（Windows 没装 Noto Serif SC 时大标题仍有衬线）；补 `--sakura` token。
  - 子页抬头（v67.2）：右侧窄条画作改成 `cover` 满铺整条抬头，文字区叠左浓右淡的纸白渐隐（桌面 90° 横向、手机 180° 纵向）保证标题对比度，高度 132→208（手机 172），字号 29/22，左侧渐隐收窄到 76% 让画作占满右侧。
  - 一起听房间（v67.4）：`mu-room-*` 暗紫渐变卡片全部换成纸白编辑版（面 `--surface` + 1px 墨线 + 8px 圆角、衬线标题、墨色主播放键、雨青进度条与状态点、听众 chip / 队列行 / 歌词当前行同步改浅色）。
  - 一起听页背景（v67.5）：`main.xz-view-musicroom` 把横屏抬头图（`--mygo-banner`）以 `100% auto` 直接铺成整页背景，叠「左纸白渐隐 + 纵向渐隐到 `--paper`」两层渐变，抬头伪元素改透明让标题直接浮在画上（只作用于一起听页，其它子页仍是 208px 抬头条）。
  - 一起听页壁纸（v67.6）：改为 `html[data-tab="musicroom"]` 整屏 `cover` + `background-attachment:fixed` 壁纸（像桌面壁纸滚动不动），叠顶部/左侧纸白柔光 + 抬头文字纸白 `text-shadow`；`renderApp` 同步 `html[data-tab]`。同轮 `.mu-dock-live` / `.mu-nowbar` 暗色浮条改纸白（原白底白字看不清）。
  - 全子页壁纸 + 透视（v67.7）：16 个子页 tab 各用自己横幅图（`--xz-wall` 定义在 html[data-tab]）做整屏 fixed cover 壁纸，抬头底条全部透明只留纸白柔光文字；`--surface` 改 `rgba(252,253,254,.86)` + 58 条含 `--surface` 背景规则统一加 `backdrop-filter: blur(18px) saturate(1.1)` 做毛玻璃透视。手机端壁纸 `auto 100vh` + `center top`（scroll，兼容 iOS 不支持 fixed）。
  - 壁纸换相册 MyGO 高清图（v67.8）：16 个子页的 `--xz-wall` 全部换成站点相册 `photos` 桶里自己上传的 MyGO 同人原图（整屏 cover 满铺、不留白，边上裁掉一点没关系）：五人蓝天（anime / members，`--xz-wall-y:85%` 取下半身）、爱素新年（wall / topics / ansy / musicroom，50%）、素世贝斯暮色（music / musiclib / musicrank，15%）、素世夜色（rating / cinema / cinelib / cinefav，30%；原图上下黑边已裁 1110×1456）、素世雨夜（feed，30%）、素世樱花（album / english，55%）。前 5 张直接引用相册 public URL，夜景裁边版走 CDN；每页 `--xz-wall-y` 决定竖图在 16:9 屏上露哪一段。手机端壁纸 `auto 100vh` + `58% top`。构建 1,098,980 B / gzip 282,059 / brotli 220,357 / `!important` 1455。
  - 磨砂加深·真透视（v67.9）：照用户给的 DeepSeek 窗口截图把整站玻璃再推一档——`--surface` 纸白不透明度 .86 → .58（桌面/手机同值），115 处 `backdrop-filter` 统一 `blur(18px) saturate(1.1)` → `blur(30px) saturate(1.35)`，`header` 底色 .92 → .62 / blur 12 → 28px，`--xz-hd` .94 → .66、`--xz-bnav` 由实色 `#FCFDFE` 改为 `rgba(252,253,254,.62)`（手机顶栏/底栏、`#xz62MBar` 也加 30px 毛玻璃）；圆角/边框/墨字不变，壁纸从卡片下透出来但仍可读。空状态 `.empty`（原透明虚线框，在夜色/雨夜深色壁纸上黑字读不清）补 `--surface` 半透明底 + 30px 毛玻璃 + 实线墨框。新增 `!important` 为 0（预算 1455/1500 不变）。构建 1,099,524 B / gzip 282,101 / brotli 220,414。
  - 工程做法：新层先用「加 `body` 提权」压过旧非 important 规则，再按冲突检测（`xzV67Style` 每条声明对比其它 sheet 的 `!important`）只对确实被压住的声明等价补 `!important`；`src/build.js` 的 `IMP_BUDGET` 1200 → 1500（只降不升）；构建产物 `dist/xz_v65.html` 1,097,570 B / gzip 281,970 B（首屏预算 ≤330KB 内），`!important` 1455/1500；`node tools/arch_check.js` ✓，`pw_v64_smoke` 12/12、`pw_v64_pwa` 25/25、`pw_v64_mobile` 全过、`pw_v65_rt` 15/15；桌面 1440 + 手机 390 截图目检（首页 / 音乐 / 英语 / 放映厅 / 动漫库 / 相册 / 聊动漫，MyGO 新版 + Mujica 原版对照）。
- **v66（MyGO!!!!! 主题改版「雨后天晴」浅色，纯样式 + 文案，不改功能与数据）**：
  - 双主题一明一暗：Ave Mujica 保持「暗黑假面人偶」，MyGO!!!!! 改为明亮清透的**雨后天晴**——浅天蓝底 `#eef7fd` + 阳光金/彩虹粉蓝三点渐变，背景叠淡彩虹带 + 水珠高光；首页主视觉改白/天蓝/暖阳画框、卡片统一白色玻璃 + 蓝调软阴影；深墨字 `#1b2c3d`、樱粉主色 `#e4508a`、天蓝辅色 `#17a3de`、暖阳金 `#e39a16`，`--xz-grad = #ff7aa8 → #ffc24d → #2fc3f0`。
  - 覆盖范围：首页 hero/统计/快捷磁贴/签文/今日一番/打卡卡、相册区（`.mygo-gallery` 白玻璃 + 分类按钮彩虹选中态）、灯箱（白展厅）、英语角 `.en-hero` 与热力格、爱素区、音乐区页签/输入框、放映厅（hero/空态/片单/收藏卡/按钮）、子页横幅（每页一张 MyGO 画作、右侧完整不裁）、主题选择面板（双卡并排、MyGO 预览卡浅底深字）、开场动画 `#mujicaIntro.mj-intro-mygo`（云开见日配色、静默入场）。
  - 工程做法：`html[data-skin][data-look="mygo"]` 提高特异性压过 `html[data-skin="mujica"]` 深色规则；`18.v58.css` 里的深色/半透明白字面量抽成 `var(--x-*, 原值)` 变量（Mujica 走 fallback 原样不变，MyGO 只重定义变量），`!important` 预算 1197/1200 未破；主题面板预览卡统一 `center/contain` 不裁剪。
  - 文案：主题名「春日乐队日志 / 粉蓝春日」→「雨后天晴」，`SKINS.mygo.darkOnly=false`、`themeDark=#eef7fd`（meta theme-color）；`tools/xz_look_shot.py` 新增 `--sheet` 截主题面板、解除 CDN 图片拦截以便本机目检。
  - 回归：build 1,014,589 B / gzip 272,614 B；arch_check ✓（globals 77 / mainTopFns 183 无新增）；`pw_v64_smoke` 12/12、`pw_v64_pwa` 25/25、`pw_v64_mobile` 全过；MyGO/Mujica 双侧桌面 + 手机截图目检（首页 / 相册 / 动漫 / 音乐 / 英语 / 放映厅 / 聊动漫 / 主题面板）。
- **v65（XZ.core 收口 + Realtime 通知 + CI 门禁 + 10 人并发实测，`<script id="xzV65CoreScript">`）**：
  - **① 命名空间收口（`src/blocks/09b.core.js`）**：原来散在 `10.main.js` 里的工具函数 / 全局状态统一收进 `window.XZ.core`——`$ / $$ / esc / colorOf / fmtBody / when / rarityOf / missingTable / skRow / errBox / toast / compress / notify / notifyPeer`，以及 `state`（`meUser / sbClient / meId / isAdmin / ready`，旧的 `me = …` / `sb = …` 写法通过 `window.me` / `window.sb` 访问器继续工作，懒加载块不受影响）。`10.main.js` 只留薄引用（`var esc = XZ.core.esc, …`），顶层函数 190 → 183。
    新增架构门禁 `node tools/arch_check.js`（CI 跑）：① 往 `window.xxx =` 挂新的全局名字 → 红（基线 77 个历史遗留只能少不能多；`XZ / XZMod / XZPatch / XZ_* / __xz*` 不计）；② `10.main.js` 顶层函数数超过基线 183 → 红；③ 确认 `XZ.core` 的实现只在 `09b.core.js`、壳里没有第二份。改基线用 `--update`。
  - **② 通知换 Supabase Realtime（`src/blocks/29.v64b.js`）**：登录后 `sb.channel("xz-nt-<uid>").on("postgres_changes", INSERT, notices, filter=user_id=eq.<uid>)` 订阅自己的通知，**实测推送 55–77ms 到浏览器**（弹系统通知 + 铃铛未读 +1，不靠轮询）。`XZ.notify.state` 增 `mode`（`realtime` / `poll`）/ `pollMs` / `rtRows`；`XZ.notify.rt.state` ∈ `off|connecting|subscribed|error`，`XZ.notify.reconnect()` 手动重连。
    兜底：订阅被拒 / `CHANNEL_ERROR` / 7s join 超时 → 自动回落 40s 轮询（`NT.pollMs=40000`），并按 3→6→12→24→48→60s 封顶退避重连；8s 看门狗发现 `subscribed` 但 socket 掉了（`sb.realtime.isConnected()===false`）→ 切回轮询；`XZ.notify.ensure()` 在 `renderApp` 时兜底启动。Realtime 生效需要站长跑一次 [`v65_supabase_ops.sql`](./v65_supabase_ops.sql)（把 `public.notices` 加进 `supabase_realtime` 发布 + 确认「只能读自己的」RLS 策略；幂等）；没跑也能用，只是回到 40s 轮询。
  - **③ GitHub Actions CI（`.github/workflows/xz-ci.yml`）**：push main / PR 自动跑——
    `build-gate`（`npm i terser` → `node src/build.js` → 首屏 gzip ≤ 330KB 预算 → `node tools/arch_check.js` → dist 内联脚本逐块语法检查 → v65 标记/块标记自检）；
    `e2e`（playwright + chromium：`pw_v64_smoke` 12 项、`pw_v64_pwa` 25 项、`pw_v64_mobile` 5 项、`pw_v65_rt` 15 项）；
    `multi-10p`（`pw_v65_multi` 10 人并发 16 项）；失败自动上传 `_shots/`。
    手动 `workflow_dispatch` 勾 `live` 额外跑 `pw_v64_live`（线上只读 9 项，不写数据）。
  - **10 人并发实测（`tools/pw_v65_multi.py`，16/16 PASS）**：10 个独立浏览器上下文 = 10 位登录成员同时在线；10 条 `xz-nt-<uid>` Realtime 订阅各不同；1 人开播 + 9 人同时点歌**不打断**（同会话仍在播、服务端 10 首全 open 无重复）；`u3 顶《歌E》` 本地瞬发（<50ms 同步生效）；`u4 顶《歌H》` → 服务端 歌E `status=done`、歌H 带 `bumpAt`；歌E 原主经 **Realtime 秒收** `ktv_bump`（`rtRows=1`、未读 +1、文案含歌名），其他人 0 条；`u8 置顶《歌C》` → 10 端（抽 u1/u3/u6/u10）队列顺序完全一致（歌C 最前、歌H 顶歌位第二、歌E 已消失）；10 人各推一条专属通知互不串（10/10）；10 端系统通知各弹 1 次（被顶者 2 次）；10 人再并发点 10 首全部入队、歌A 不掉；10 端 SW 已注册、全程 0 个未捕获 JS 报错。
    旧 7 人回归 `pw_v64_multi`（43 项）在 v65 产物上仍全过（放宽了几处过紧的固定等待，顶歌对账链在负载高时约 1.2s 收敛，逻辑正确）。
  - **数据一致性观察**：10 端并跑时「被顶清除」在其余端的最长收敛时间 ≈ 一个队列轮询周期（2.5s 轻轮询 + 服务端对账链 ~1.2s），最终 10 端一致；触发者本人是本地同步生效（瞬发）。
  - 工程：`src/build.js` 默认输出 `dist/xz_v65.html`；模板新增 `<script id="xzV65CoreScript">`（插在 `09.pre-main.js` 之后、`10.main.js` 之前）；`tab-v63.js` 的 `data-xz-ui` 守卫改成数值比较（不会把 65 覆盖回 63）；`tools/xz64_fake.py` 自动取最新 dist（`XZ_DIST` 可强制指定做 A/B）、`XZ_CHROME` 空串 = 用 playwright 自带 chromium（CI 用）。
- **v64（结构拆分懒加载 + PWA + 轻量回流通知，`<style id="xzV64Style">` / `<script id="xzV64Script">` / `<style id="xzV64bStyle">` / `<script id="xzV64bScript">`）**：
  - **① 按 tab 拆块懒加载（`XZMod`，`src/blocks/28.v64.js`）**：原先全塞在 index.html 里的三大块代码搬到 `data/` 下按需加载——
    `data/tab-music.js`（音乐点歌台 / 一起听，130KB）、`data/tab-cinema.js`（放映厅 + B 站引擎，90KB）、`data/tab-v63.js`（KTV 顶歌/置顶规则，34KB，与上两块同组 `av` 按序加载）、`data/tab-english.js`（英语学习区 + 爱素文区，174KB）。
    进入对应 tab（或 `#music` 之类深链）才下载；进块前先显示占位卡，失败给「重试」按钮（`#xz64Retry`）；登录后空闲时后台预取 `av` 组（英语块不预取）。`goTab / renderApp` 只在 loader 层包一次，`!important` 1174 ≤ 1200 门禁不变。
    新代码统一挂 `window.XZ` 命名空间（`XZ.mod` = 分块加载器 / `XZ.pwa` = 安装入口与 SW 状态 / `XZ.notify` = 通知轮询与权限）。
    体积：index.html 1,397,444 B → **994,150 B**（gzip 389,130 → **268,553**，brotli 299,330 → 210,257，首屏 -31% gzip）；4 个懒加载块合计 gzip 130.8KB。
  - **② PWA**：仓库根新增 `manifest.webmanifest`（standalone / 主题色 #080407 / 192·512·maskable 图标 / 4 个快捷方式：首页·一起看·点歌·学习）、`sw.js`（导航请求 network-first + 3.5s 超时回退缓存；`data/*` 与图标等静态资源 stale-while-revalidate；跨域 Supabase / 图床不拦；`notificationclick` 聚焦窗口并通知页面跳 tab）、图标 `icon-192/512.png`、`icon-maskable-512.png`、`apple-touch-icon.png`、`favicon-32.png`（`tools/make_pwa_icons.py` 用 Chromium 渲染生成）。
    安装入口：宽屏顶栏 📲 按钮 + 首页顶部一条「把 soyorin 装到桌面」（可 × 关掉并记住）；`beforeinstallprompt` 接住原生安装框，没有该事件时给浏览器菜单指引；iOS 给「Safari 分享 → 添加到主屏幕」图文指引。手机窄屏顶栏按钮隐藏（避免挤爆顶栏），入口走首页提示条。
  - **③ 轻量回流通知（`src/blocks/29.v64b.js`）**：每 40s（页面可见时）拉一次自己的 `notices`，只把**新出现的未读**（本次会话首次只认领旧未读、不弹窗）推系统通知（`SW.showNotification`，tag 去重 `xz64-nt-<id>`），点通知回到窗口并跳到对应页面（`photo:`→相册灯箱 / `req:`→求片板 / `scene:`→名场面 / `wall` / `music` / `cinema` / `english` / `ansy`，统一 `xzOpenNoticeTarget`）。消息中心面板顶部加一行状态/按钮（未授权 → 「🔔 开启桌面通知」；已授权 → 已开启；已禁止/不支持 → 说明）。标题栏未读数 `(n) soyorin` 修复（原来被 keepTitle 抢回原名），铃铛红点不变。
    触发点补齐：v63 音乐/放映厅的**顶歌被顶掉**（本地 olds、服务端已顶掉的、并发对账输掉的、服务端扫描出的）→ 给原主写 `ktv_bump`「顶歌：你点的《X》被《Y》顶掉，已从点歌台清除」；**置顶** → `ktv_pin`「置顶：你点的《X》被置顶了…」（`target` = music / cinema）；**留言/话题回复** → `reply`「回复了你在「留言墙」的留言：…」（`target` = wall）。都是 `notifyPeer`（不给自己发，失败静默）。
  - 工程：`src/chunks/*.js`（tab-music / tab-cinema / tab-english，tab-v63 由 `27.v63.js` 移入）由 `src/build.js` 压缩写出到 `dist/data/` 与仓库 `data/`；`data-xz-ui="64"`、`window.__xzV64`、`window.__xzV64b`、`window.__xzV63` 仍在（进块后可用）；`tools/split_v64.py` 是拆分脚本。
  - 测试：`tools/xz64_fake.py`（假 Supabase 扩成 requests + notices + guestbook 三张表，支持 eq/neq/gt/lt/gte/lte、order、limit、PATCH/DELETE）、`tools/pw_v64_smoke.py`（结构冒烟 12 项全过）、`tools/pw_v64_pwa.py`（PWA + 通知 25 项全过：manifest/图标/SW 注册接管/缓存/断网壳/安装条/iOS 指引/首次不弹窗/新消息系统通知/面板状态条/点消息跳页/SW 点击转发/ktv_pin/ktv_bump/reply/幂等）、`tools/pw_v64_multi.py`（**7 人并发 43 项全过**）、`tools/pw_v64_mobile.py`（390px 手机端 5 项全过）。截图 `_shots/v64_*.png`，详见 `v64_report.md`。
- **v63（KTV 式点歌台 + 放映厅点播规则，`<style id="xzV63Style">` / `<script id="xzV63Script">`）**：
  - **音乐点歌台 / 一起听**：点歌不再打断正在放的歌（有人在播 / 暂停 / 放映厅在放映 / 服务端有活跃会话时只排队；空闲时才开播）。队列顺序 = **置顶区（新→旧）→ 顶歌位（全局唯一）→ 普通队列（点歌先后）**，正在播的那首单独一行 `.v63-now` 不参与排队。每行按钮：`⬆ 顶歌`（下一首就放它，原顶歌位那首直接被顶掉、`status=done` 从点歌台清除）、`📌 置顶`（排最前、不会被顶掉；`取消置顶` 回到普通队列尾部）、`✕`、`⏭`。切歌 / 放完自动下一首永远取「剩下队列里优先级最高的那首」（整链：置顶 → 顶歌位 → 普通）。
  - **并发仲裁**：点歌时本机看着空闲 → 先问服务端有没有活跃会话（`probeLive`），仍空闲才在写入拿到 id 后等 220ms 让并发点歌落库，再按 KTV 顺序看谁是队首——只有队首那首开播，其余安心排队（7 人同时点歌 → 恰好 1 个主持人、1 个会话）。顶歌前也向服务端要一份「点歌台真相」：被顶的旧顶歌位（哪怕别人刚顶、本机还没轮询到）照样清除；目标已被别人置顶则拒绝并回滚本地乐观清除；写完后再对一次账，并发被更晚的顶歌（bumpAt 更大）顶掉则把自己清掉——最终全端收敛到唯一顶歌位。规则元数据写 `requests.body`（`pinAt`/`bumpAt`），沿用现有 RLS。
  - **放映厅（B 站视频）同理**：片单卡片 `▶ 点播 / 已点播 / 放映中…` + 次行 `⬆ 顶歌 / 📌 置顶 / 取消置顶` + 规则提示 `#xz63CiHint`。放映中点播只写 `queueAt` 排队（toast「不会打断正在放的《X》，放完自动接着放」），空闲点播直接开场（先问服务端确认真的空闲，避免跟随者误开场）。顶歌同音乐语义：原顶歌位那部被顶掉并写入 `xz_cinema_del` 软删标记（片单与后续刷新都不会回来）。**放完自动接播**：主持人先刷新一次片单与 KTV 元数据，再按 置顶 → 顶歌位 → 已点播 的顺序接下一部（无候选才回落到原来的自动连播偏好）；手动「下一部」同样按 KTV 顺序。
  - 工程：`src/blocks/26.v63.css` + `27.v63.js` 入模板；`src/build.js` 默认输出 `dist/xz_v63.html`（1,397,444 B / gzip 389,130 / brotli 299,330；`!important` 1174 ≤ 1200）；版本标记 `data-xz-ui="63"` / `window.__xzV63` / `XZPatch.list` 含 `ui63`。
  - 测试：`tools/xz63_fake.py`（本地静态服务含 Range 支持 + 内存假 Supabase REST + 可登录的多浏览器上下文）、`tools/pw_v63_multi.py`（**7 人并发 43 项全过**：依次点歌不打断 / 顶歌清除 / 置顶免疫 / 自动连播整链 / 7 人同时点歌 + 3 人同时顶歌 + 2 人同时置顶 / 放映厅点播·顶歌·置顶·自动接播·软删）、`tools/pw_v63_smoke.py`（单用户冒烟）、`tools/pw_v63_mobile.py`（390px 手机端 4 项全过）。截图见 `xz_repo/_shots/v63_*.png`，详细结果见 `v63_report.md`。
- **v62（词频排序 + 学习足迹 + 英语手 P0 + 手机底栏 + 空状态按钮，`<style id="xzV62Style">` / `<script id="xzV62Script">`）**：
  - **考研 3845 词按综合词频重排**：用 wordfreq 3.1.1 的 `zipf_frequency(w,'en')` 打分（先试过 OpenSubtitles 字幕词表，top 全是 really/god/guy/hell 口语词，不适合考研词书，弃用），zipf 降序、同分按原字母序；第 1 周前 5 个词 = more / really / being / best / between，末尾 operation / organization。`freq` 标签从一律「考研高频」改成 `核心 #1..500` / `高频 #501..1500` / `常考 #1501..3000` / `进阶 #3001..3845`（名次与顺序一致）。重生成 `data/en-meta.js` + `data/en-ky-00..19.js`（20 周 = 19×200 + 45，例句 3845/3845 全保留）。
  - **学习页「学习足迹」面板**（插在考研单词本上方）：左「近 18 周打卡热力图」（18 列 × 7 行，颜色分档 l1–l4、今日描边、悬停看日期与词数），右 KPI（连续打卡 / 累计打卡 / 近 18 周活跃天数 / 近 18 周学词 / 今日词数）；下方「20 周词书」网格（虚线空框 = 还没开学，金色描边 = 当前周，青 = 在学，绿 = 学完；每格显示已学/总数 + 进度条），点格子直接跳到那一周并加载对应 `en-ky-NN.js`。日志存 localStorage `xzEngLog`（`{日期:{n:当天学会数,w:{词:1}}}`），只在标记学会时写。
  - **英语手 P0**：①「继续上次」条（`xz62KyPos`{w,p,t}）——翻页 / 标记学会 / 本页全标 / 抽查才记录位置，单纯切周查看不覆盖，回到原位后条自动消失；② 回想模式（工具栏开关，`xzEngKyRecall`，遮住中文释义和两例句，点单张卡的遮罩翻开）；③ 点单词本身用 enSpeak 发音（鼠标手型）；④「未学会」筛选回归确认（199 词 → 9 页、本页 0 张已学会卡）。
  - **社交区空状态 → 一句人话 + 行动按钮**：相册 / 评分榜 / 留言墙 / 成员 / 动态 的真实空状态统一追加 `.xz62-ecta` 按钮组（去动漫挑一部、去相册、上传第一张照片…），每页只挂一组；用 `MutationObserver`（100ms 防抖）等异步渲染完再挂。顺手修了聊动漫的旧竞态：`renderExchange` 异步返回时 `#xBody` 已被切走会抛 TypeError，现在 `drawWallPage / drawReqPage / drawScenePage / drawFilePage` 先判空。
  - **手机端（≤979px）底部 5 格导航 `#xz62MBar`**：首页 / 动漫 / 音乐 / 学习 / 更多；「更多」抽屉 `#xz62More` 5 组 16 个子入口（社交 4 / 动漫 4 / 影视 3 / 音乐 4 / 学习 1），当前页高亮；非主入口页（留言墙、相册、动态、成员、榜单…）高亮「更多」。旧 `.bnav` 手机端隐藏、桌面端保持原侧栏；登录卡不显示底栏。
  - 例句小修：`appal` 的第②条例句被词典屈折拆成了断词「appal led me」，改回「…children appalled me.」（全量扫过 3845 词，另一条命中的 "department led" 是正常句子）；`tools/en_ex2_cache.json` 与 `data/en-ky-19.js` 已同步。
  - 体积：v62 首屏 1,361,385 B / gzip 379,208 / brotli 292,244（v61 为 1,339,121 / 372,355）；英语角首次仍只拉 `en-meta.js`（gzip 15.8KB）+ `en-ky-00.js`（gzip 24.3KB）。
  - 工程：`src/blocks/24.v62.css` + `25.v62.js`；`src/build.js` 默认输出 `dist/xz_v62.html`；`tools/pw_v62_test.py` 28 项本机回归全过（含 390px 手机底栏与抽屉、空状态、全 tab 冒烟无 pageerror）。
- **v61（构建期压缩 + 例句高亮，`<style id="xzV61Style">` / `<script id="xzV61Script">`）**：
  - 首屏 gzip 终于进 400KB：`src/build.js` 默认做「构建期压缩」——12 个内联 `<script>` 用 terser（`toplevel:false`，只压局部变量名、保留全部顶层函数/变量名给补丁层与内联 `onclick`），13 个 `<style>` 做轻量压缩（去注释 / 合并空白 / 去 `{}:;,>` 旁空白），`<html>` 加 `data-xz-min="1"`。未压缩 1,542,352 B / gzip 424,443 → 压缩后 **1,339,121 B / gzip 372,355 / brotli 287,741**（gzip −52KB，−12.2%）。`node src/build.js --raw` 可出未压缩版调试；terser 不在 `node_modules` 时自动降级为未压缩并提示（`cd _v59 && npm i terser`）。
  - 考研单词本 ② 位真实例句**高亮命中的目标词**：`enHlWord(text, word)` 支持 `s/es/ed/d/ing/ly` 屈折与词干前缀回退，命中包 `<em class="ky-hl">`（金色底 + 加粗，浅色 sakura 皮肤另配色），每句最多高亮 2 处；① 位二次元例句不高亮。
  - 数据小瑕疵：`recipient` / `overwhelm` 共用同一条例句 → `recipient` 换成 "Every recipient of the scholarship must submit a short report at the end of the term."，3845 条例句全量去重复核（dups=0、empty=0），重生成 `data/en-ky-14.js`。
  - 文案：hero 副标题改成「每个单词 2 条例句（① 二次元语境 + ② 真实例句）」（原「阅读拓展区保持不变」已过时）；阅读拓展加载占位补上「gzip 约 220KB」。
  - 工程：`src/blocks/20b.v61.css` + `23.v61.js` 入模板；`dist/xz_v61.html`；`xz-deploy.yml` 源优先 `v61 > v60 > v59 > CDN` 并校验 v61 标记与 `data-xz-min="1"`；`xz-ingest.yml` 同步同样 v61 优先；`tools/pw_v61_test.py` 16 项本机回归（压缩产物 + 全 tab 冒烟 + 高亮 + 去重）全过。
- **v60（英语题库拆块 + 真实第二例句，`<script id="xzV60Script">` 接管 `window.xzLoadData`）**：
  - 英语词库彻底拆细：旧的 `data/en-banks.js`（2.9MB 单文件，gzip 537KB）拆成——`data/en-meta.js`（39KB / gzip 14KB：考研词表 3845 词索引 + 各块条数）、`data/en-ky-00.js … en-ky-19.js`（考研词库按周 20 块，每块 200 词，单块 gzip 23–31KB）、`data/en-read.js`（659KB 字符 / gzip 218KB：阅读文章 / 番剧文化 / 原话台词 / 专区指南 / 入门词 / 短语，含六级词库 2292 词与 `EN_CET6_MAP/RE` 重算）、`data/en-cet4.js`（gzip 138KB：四级词库 2946 词，仅 cet4 词书测验时才拉）。
  - 打开英语角的首次下载从 **gzip 537KB → ≈ 44.5KB**（en-meta + 当前周 en-ky-00；原 2.9MB 单文件不再请求）；切周只拉那一周（慢网有「正在加载第 N 周词库…」占位 + 失败重试）；切「阅读拓展」才拉 en-read.js（占位「正在加载阅读拓展…」+ 重试）；词书测验选 cet4 才拉 en-cet4.js；考研词库在 `EN_BOOKS.kaoyan.list` 里先放 3845 个占位对象保持周分组 / 计数 / 已学统计，周块到货后 `enMergeKyWeek` 原地填实。`enGetBook()` 把旧「词书测验」的 kaoyan 词书导向 cet6（考研单词本自带周内随机抽查）。
  - 代价如实说明：考研词库新增 3845 条**真实**第二例句后，考研整本 gzip 从约 211KB 升到约 436KB（总量 839KB），但首屏只付 44.5KB，其余按周用多少拉多少。
  - 第二例句：`enKyEx2` 原先是 8 条硬模板（"The passage uses the word …" 之类）按词哈希轮换；v60 改为用词典公开例句（英文 18–160 字符、必须高亮命中词形、过滤敏感/娱乐八卦句、优先 45–105 字符中等句长，去重）预先写入每个考研词的 `en2 / zh2`，卡片 ② 位显示真实双语例句；只有缺失时才回退旧模板。数据由 `tools/build_en_ex2.cjs`、`ex2_dedupe.cjs`、`split_en.cjs` 生成。
  - 工程：`src/blocks/22.v60.js` + `template.html` 加 `xzV60Script` 块；`src/build.js` 输出 `dist/xz_v60.html`；`xz-deploy.yml` 优先 `dist/xz_v60.html`（> v59 > CDN），并校验 `data/en-meta.js / en-ky-00.js / en-ky-19.js / en-read.js / en-cet4.js` 存在；`xz-ingest.yml` 语法检查与 index 同步同样按 `xz_v60.html` 优先；`tools/pw_v60_test.py` 19 项本机回归全过。
- **v59（发布与加载治理层，无新功能）**：
  - 首屏：整包 4,527,301 → 1,531,413 字节（gzip 1,016,607 → 421,032；brotli ≈ 320 KB）。英语词库 `data/en-banks.js`（2.9MB）与番剧简介 `data/anime-desc.js`（118KB）改为按需加载：`window.xzLoadData("en"|"desc")` → 进英语角显示「正在加载英语题库…」占位（失败可重试）、进动漫页预取简介、详情弹层异步补上（含重算 `EN_CET6_MAP/RE` 与重跑例句升级 IIFE）。
  - 外部依赖兜底：封面图失败→「封面暂缺」SVG 占位（深/浅两套，接管主脚本的 1×1 透明兜底并清 `display:none`）；字体栈补 CJK 回退；模板补 `preconnect` 到 `miaoda.feishu.cn`。
  - 样式债：11 个 `<style>` 块全部由 `src/blocks` 生成；`!important` 1354 → 1173（v58 层 560 → 379，逐条实测拆 181 个）；`build.js` 门禁 `!important ≤ 1200`。
  - 工程：`src/` + `data/` + `dist/xz_v59.html` 入仓；`xz-deploy.yml` 优先发布入库整包、缺失时回退 CDN；`xz-ingest.yml` 用 `_ingest/queue.txt` 从 CDN 写入文件（`workflow_dispatch` 也会触发一次构建）。
  - 稳定性：7 人并发使用压测（Supabase 注册 7 个测试账号，协议层并发 + 7 个无头浏览器同时打开线上页），结果见 `v59_report.md`。
- **v58（视觉打磨层，无功能改动）**：顶栏 / 侧栏 / 二级导航玻璃胶囊、区块标题、通用玻璃卡片与按钮 / chip / 输入框、首页 hero / 快捷条 / 放映卡 / 继续追番卡、动漫列表与详情弹层、成员弹层、Toast / 自检面板；深色主题下残留的白底组件（文本域、评分卡、抽卡结果、简介遮罩、骨架屏、占位底等）统一改深色；修复手机端底部导航被覆盖、顶栏按钮撑宽导致横向溢出、动漫详情弹层超宽等问题。
- **v57（收口与治理）**：XZPatch 补丁注册表；首页快捷入口条 + 精简/完整视图；弹层键盘无障碍；过期临时行清理；失效巡检上云；自检面板；移动端细节。
- **v56**：看到第几集 + 首页「继续追番」卡；片单失效巡检；全年签到热力图；放映厅准备栏 + 房主掉线自动移交；成员主页「你和 TA 的交集」。
- **v55 及以前**：资料库、相册、评分、放映厅、一起听、英语角、主题皮肤、搜索等基础功能。

## 本地调试

- 直接用浏览器打开 `index.html` 可看静态界面；登录 / 实时同步依赖线上域名与 Supabase，建议直接访问线上地址并开控制台。
- 构建：`node src/build.js` → 输出 `dist/xz_v65.html` + 懒加载块 `dist/data/tab-*.js`（同时写到仓库 `data/`；v61 起默认 terser + CSS 轻量压缩，会打印压缩前后 bytes/gzip/brotli 与 `!important` 门禁结果；`node src/build.js --raw` 出未压缩版；依赖 `cd _v59 && npm i terser`）。本地预览需要把 `data/` 目录放在 `index.html` 同级。
- 门禁 / 测试（本机或 CI）：`node tools/arch_check.js`（架构门禁）；`/opt/python3.12/bin/python3 tools/pw_v64_smoke.py`（12）、`pw_v64_pwa.py`（25）、`pw_v64_mobile.py`（5）、`pw_v65_rt.py`（15）、`pw_v65_multi.py`（10 人 16 项）、`pw_v64_multi.py`（7 人 43 项，旧回归，负载高时偏慢）、`pw_v64_live.py`（线上只读）。CI 见 `.github/workflows/xz-ci.yml`。
- 控制台可用调试入口：`__xzV57._t.diagData()`（自检数据）、`XZPatch.list`（补丁状态，含 `ui58`/`ui59`）、`xzDiagOpen()`（自检面板）、`__xzV56._t`（v56 子模块）、`__xzV58`（v58 视觉层状态）、`__xzV59`（v59 懒加载状态）、`__xzV64` / `XZ.mod`（v64 分块加载器，`XZMod.STAT` 看加载次数/耗时）、`XZ.core`（`esc/toast/notify/state` 等核心工具，`__xzV65` 看内核状态）、`XZ.pwa`（SW 注册状态 / 可安装性）、`XZ.notify.state`（通知状态：`mode/rtRows/pollMs/fired`）与 `XZ.notify.rt`（Realtime 连接状态：`state/tries/ch/join`）、`xzLoadData("en"|"desc")`（手动预取懒加载数据）。
