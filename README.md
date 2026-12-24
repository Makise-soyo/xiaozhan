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

## 无障碍与移动端（v57）

- 弹层（成员主页 / 动漫详情 / 换肤 / 灯箱 / 输入框）统一：`role=dialog` + `aria-modal=true`、`Esc` 关闭、`Tab` 焦点圈定、关闭后焦点归还；异步重绘内容后自动把焦点拉回弹层内。
- 390px 手机视口：无文档级横向溢出；热力图容器内横滑并显示「左右滑动看全年」提示；动漫详情操作按钮单行不折行。

## 版本记录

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
- 构建：`node src/build.js` → 输出 `dist/xz_v61.html`（v61 起默认 terser + CSS 轻量压缩，会打印压缩前后 bytes/gzip/brotli 与 `!important` 门禁结果；`node src/build.js --raw` 出未压缩版；依赖 `cd _v59 && npm i terser`）。本地预览需要把 `data/` 目录放在 `index.html` 同级。
- 控制台可用调试入口：`__xzV57._t.diagData()`（自检数据）、`XZPatch.list`（补丁状态，含 `ui58`/`ui59`）、`xzDiagOpen()`（自检面板）、`__xzV56._t`（v56 子模块）、`__xzV58`（v58 视觉层状态）、`__xzV59`（v59 懒加载状态）、`xzLoadData("en"|"desc")`（手动预取懒加载数据）。
