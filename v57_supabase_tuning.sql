-- =====================================================================
-- soyorin / xiaozhan · Supabase 性能调优建议（v57 推荐）
-- 用法：Supabase Dashboard → SQL Editor 粘贴执行一次即可（全部幂等）。
-- 说明：前端用匿名 key 无法执行 DDL，所以这份脚本需要站长手动跑。
--       只建索引 / 统计，不修改、不删除任何数据；若担心可先只跑「第 0 步」看现状。
-- =====================================================================

-- 0) 先看现状：requests 表结构与已有索引
select column_name, data_type
from information_schema.columns
where table_schema = 'public' and table_name = 'requests'
order by ordinal_position;

select indexname, indexdef
from pg_indexes
where schemaname = 'public' and tablename = 'requests';

-- 1) requests：全站万能事件表（几十种 kind 载荷），目前主要查询模式：
--    · 按 kind + 时间 拉最新（放映厅 live / 聊天 / 巡检等）
--    · 按 kind + user_id 查自己的行（巡检上云、过期清理）
--    · 按 user_id + kind 扫（个人数据）
create index if not exists idx_requests_kind_created
  on public.requests (kind, created_at desc);

create index if not exists idx_requests_kind_user
  on public.requests (kind, user_id);

create index if not exists idx_requests_user_kind
  on public.requests (user_id, kind);

-- 1b) 可选（更严格）：巡检上云「每用户一行」，若以后想数据库层兜底唯一性，
--     先确认没有重复行再建：
--   select kind, user_id, count(*) from public.requests
--   where kind = 'xz_link_health' group by 1,2 having count(*) > 1;
-- create unique index if not exists uq_requests_xz_link_health
--   on public.requests (kind, user_id) where kind = 'xz_link_health';

-- 2) 其它常用表（字段名来自前端查询；若某列不存在会报错，删掉对应行即可）
create index if not exists idx_photos_owner_created
  on public.photos (owner, created_at desc);

create index if not exists idx_guestbook_user_created
  on public.guestbook (user_id, created_at desc);

create index if not exists idx_likes_target
  on public.likes (target);

create index if not exists idx_checkin_user_day
  on public.checkin (user_id, day);

create index if not exists idx_ratings_user
  on public.ratings (user_id);

create index if not exists idx_progress_user
  on public.progress (user_id);

-- 3) 定时清理（可选，需 pg_cron 扩展；v57 前端已做「每用户每 12 小时清一次自己的旧临时行」，
--    这一步只是站长侧的双保险，不跑也不影响功能）
-- select cron.schedule('xz_cleanup_cinema', '17 * * * *', $$
--   delete from public.requests
--   where (kind = 'xz_cinema_presence' and created_at < now() - interval '6 hours')
--      or (kind = 'xz_cinema_live'     and created_at < now() - interval '2 days')
--      or (kind = 'xz_cinema_chat'     and created_at < now() - interval '7 days');
-- $$);

-- 4) 执行完在 SQL Editor 里跑一下 EXPLAIN 看是否命中索引（把 'xz_cinema_live' 换成想看的 kind）：
-- explain analyze
-- select id, body from public.requests
-- where kind = 'xz_cinema_live' order by created_at desc limit 1;
