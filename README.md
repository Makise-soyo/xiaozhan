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

- **前端**：单文件 `index.html`（HTML + CSS + 原生 JS，无构建步骤、无框架）；数据可视化与交互全部手写。
- **后端**：Supabase（Auth 登录 + Postgres 表 + Realtime 广播 / presence 频道用于放映厅同步）。
- **托管**：GitHub Pages（`main` 分支根目录 `index.html`）。
- **部署**：`.github/workflows/xz-v55-deploy.yml` —— push `main` 时从固定 CDN 链接拉取拼装好的整包覆盖 `index.html` → 内联脚本语法检查 → 版本标记 grep → 自动提交并推送（Pages 约 10–30 秒生效）。
  > ⚠️ 任何对 `main` 的 push 都会触发该 workflow 用链接里的整包覆盖 `index.html`。发新版要先把新包上传拿到新链接，再改 workflow 里的下载地址。
- **补丁分层（v57 起）**：v55 底稿 + v56 追加层 + v57 追加层，由 `XZPatch.wrap(name, factory)` 统一包裹全局函数并登记到 `XZPatch.list`，自检面板可查每个补丁是否成功套上。
- **视觉打磨层（v58）**：纯样式追加 `<style id="xzV58Style">` + 12 行脚本 `<script id="xzV58Script">`，不新增任何功能。统一深蓝玻璃表面 + 1px 高光描边 + 柔和外阴影，渐变只用于主操作 / 激活态，圆角 20–24，衬线标题拉开字距、数字用衬线金色，hover 轻抬 + `focus-visible` 焦点环。全部规则限定 `html[data-skin]:not([data-skin="sakura"])`，浅色 sakura 皮肤不受影响。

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

## 无障碍与移动端（v57）

- 弹层（成员主页 / 动漫详情 / 换肤 / 灯箱 / 输入框）统一：`role=dialog` + `aria-modal=true`、`Esc` 关闭、`Tab` 焦点圈定、关闭后焦点归还；异步重绘内容后自动把焦点拉回弹层内。
- 390px 手机视口：无文档级横向溢出；热力图容器内横滑并显示「左右滑动看全年」提示；动漫详情操作按钮单行不折行。

## 版本记录

- **v58（视觉打磨层，无功能改动）**：顶栏 / 侧栏 / 二级导航玻璃胶囊、区块标题、通用玻璃卡片与按钮 / chip / 输入框、首页 hero / 快捷条 / 放映卡 / 继续追番卡、动漫列表与详情弹层、成员弹层、Toast / 自检面板；深色主题下残留的白底组件（文本域、评分卡、抽卡结果、简介遮罩、骨架屏、占位底等）统一改深色；修复手机端底部导航被覆盖、顶栏按钮撑宽导致横向溢出、动漫详情弹层超宽等问题。
- **v57（收口与治理）**：XZPatch 补丁注册表；首页快捷入口条 + 精简/完整视图；弹层键盘无障碍；过期临时行清理；失效巡检上云；自检面板；移动端细节。
- **v56**：看到第几集 + 首页「继续追番」卡；片单失效巡检；全年签到热力图；放映厅准备栏 + 房主掉线自动移交；成员主页「你和 TA 的交集」。
- **v55 及以前**：资料库、相册、评分、放映厅、一起听、英语角、主题皮肤、搜索等基础功能。

## 本地调试

- 直接用浏览器打开 `index.html` 可看静态界面；登录 / 实时同步依赖线上域名与 Supabase，建议直接访问线上地址并开控制台。
- 控制台可用调试入口：`__xzV57._t.diagData()`（自检数据）、`XZPatch.list`（补丁状态，含 `ui58`）、`xzDiagOpen()`（自检面板）、`__xzV56._t`（v56 子模块）、`__xzV58`（v58 视觉层状态）。
