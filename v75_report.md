# soyorin v75 · 全站背景选择（11 张新图入池）

发布日期：2026-12-29　线上：https://makise-soyo.github.io/xiaozhan/

## 改了什么

- **背景候选池**：新增 `assets/img/wall/w01..w11.webp`（用户上传的 11 张图，已压到最长边 1920 / q82，共约 1.0MB）；候选共 18 项 = 默认（每页各自配图）+ 11 张新图 + 6 张原有 MyGO 整屏壁纸（mygo-home / mygo-album / 雨天街景 / 动态 / 放映厅 / 音乐房）。
- **选择入口**：「主题装扮」面板（点顶栏主题按钮）底部新增「全站背景」一栏：4 列缩略图（手机 3 列），选中描边 + ✓，底部注明「只保存在这台设备上 · 选『默认』恢复每页各自配图」。
- **统一的实现方式**（不新增任何 `!important`，`!important` 计数 2396 → 2397，预算 2400）：
  - `src/blocks/01.base.css` 把 Mujica 的 `body::before` 氛围底、子页横幅图 + 尺寸/位置、首页 `.home-hero` 背景改成 `var(--xz-mj-*, 原值)` 形式，默认值不变；
  - 新块 `src/blocks/34.v75-bg.js` 选中后只往 `<html>` 写内联 CSS 变量：
    - MyGO 皮肤：`--xz-wall` / `--xz-wall-y`（v67/v68/v70 的整屏壁纸本来就读它）
    - Mujica 皮肤：`--xz-mj-amb*`（整页氛围底 → cover）、`--xz-mj-b*`（子页横幅 → cover）、`--xz-mj-home`（首页主视觉）
  - 恢复默认清空全部变量 + `data-bgpic` 属性，回到原来每页各自配图。
- 选择存 `localStorage.xzBgPick`（本机生效，换设备不同步）；刷新后脚本启动即重新应用，无闪动。
- 版本：`sw.js` → `xz-sw-v75.0`；模板新增 `xzV75Style` / `xzV75Script` 两块（style blocks 20→21，script blocks 16→17）；首屏 1,200,065 B / gzip 298,526 B（+2.7KB gzip）。
- CI/部署：`.github/workflows/xz-ci.yml`（marker 升 `sw.js|xz-sw-v75` + 新增「全站背景 v75 回归」步骤）、`xz-deploy.yml`（marker 升 v75）；同时修掉 v74 遗留的 `pw_v64_smoke.py` 版本断言（`__xzV63.ver===63` → `>=63`）。

## 验证

| 套件 | 结果 |
|---|---|
| `tools/pw_v75_bg.py`（新，19 项：18 个候选 / 每项有缩略图 / 点选写 localStorage+属性 / MyGO 音乐·影视页仍是所选图 / Mujica 氛围底·横幅·首页·相册页仍是所选图 / 恢复默认 / 刷新保留 / 手机端 390px 3 列不溢出可点选 / 两处 0 报错） | 19/19 |
| `pw_v64_smoke.py` | 12/12 |
| `pw_v70_regress.py` | 13/13 |
| `pw_v74_music.py` | 29/29 |
| `pw_v64_mobile.py` | ALL PASS |
| `pw_v64_pwa.py` | 25/25 |
| `pw_v71_search.py` | 16/16 |
| `node tools/arch_check.js` | OK（window 全局 81 / 新增 0，mainTopFns 183） |
| `node src/build.js` | OK（!important 2397 / 2400，gzip 298,526 B） |

目检截图：`_shots/v75_mygo_music_w01.png`、`v75_mujica_music_w01.png`、`v75_mujica_home_w01.png`、`v75_sheet_desktop.png`、`v75_mobile_w05.png`。

## 已知限制

- 只在本机记住（localStorage），不做跨设备/全站同步；未选时保持原来每页各自配图。
- 原先 6 张旧壁纸里的 2 张（放映厅 / 音乐房，aka CDN 短链）与 2 张（Supabase 相册）走外链，离线或外链失效时会显示站点统一的「封面暂缺」占位。
- 本次无需任何 Supabase SQL。

## 发布

- ingest 提交 `f900044` 已把源码 / dist / assets/img/wall（11 张）/ 测试 / 报告同步进 main，`dist/xz_v65.html` 与 `index.html` 哈希一致（`5b21af23…`）。
