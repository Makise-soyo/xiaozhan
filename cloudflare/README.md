# xz-proxy（Cloudflare Worker）

B 站视频元数据代理，替掉前端 6 层公共代理回退；只在 Cloudflare 边缘缓存 7 天，不是开放代理。

## 部署（约 2 分钟）

1. 登录 Cloudflare 控制台 → **Workers & Pages** → **创建** → **创建 Worker**，名字填 `xz-proxy`。
2. 点 **编辑代码**，把编辑器里默认代码全选删掉，粘贴 `xz-proxy-worker.js` 的全部内容 → **部署**。
3. 部署后得到一个地址：`https://xz-proxy.<你的子域>.workers.dev`。
4. 浏览器打开下面两个地址自检：
   - `https://xz-proxy.<你的子域>.workers.dev/health` → 应返回 `{"ok":true,...}`
   - `https://xz-proxy.<你的子域>.workers.dev/bili/view?bv=BV1GJ411x7h7&p=1` → 应返回 `{"ok":true,"src":"api","meta":{...}}`
5. 把地址填进 `src/chunks/tab-cinema.js` 顶部的 `CI_BILI_PROXY`（留空则自动跳过这层，不影响原有回退链）。

## 接口

- `GET /bili/view?bv=BV1xxxxxxxxx&p=1`
  - 成功：`{ ok:true, src:"api"|"og", meta:{ bvid, page, title, cover, dur, author } }`
  - 失败：`{ ok:false, error:"bad_bv"|"upstream_failed" }`（HTTP 400 / 502）
- 其余路径 404；非自家站点 Origin 一律 403；无 Origin（curl 自测）放行。

## 缓存

| 内容 | 时长 |
|---|---|
| B 站 view 接口结果 | 7 天 |
| OG 页面兜底解析 | 3 天 |
| 上游抓取失败 | 10 分钟（避免反复打 B 站） |

## 额度

Workers 免费版：10 万次请求/天，10 人小站一天最多几百次，用不完。
