-- =====================================================================
-- soyorin / xiaozhan · Supabase 运维脚本（v59 合并版：索引 + 临时行清理）
-- 合并自 v57_supabase_tuning.sql（索引建议）并补上「函数 + pg_cron 定时清理」。
--
-- 用法：Supabase Dashboard → SQL Editor → 整段粘贴执行一次（幂等，可重复跑）。
-- 为什么需要手动跑：前端只用 publishable key，没有权限执行 DDL。
-- 安全性：第 0 步只读；第 1 步只建索引；第 2 步建清理函数；第 3 步定时任务（pg_cron）
--         只会删除过期临时行（规则与前端 v57 housekeep 完全一致：presence >6h、live >2d、chat >7d）。
-- =====================================================================


-- 0) 先看现状（只读，不想要可以跳过）
select kind, count(*) as rows, min(created_at) as oldest, max(created_at) as newest
from public.requests
group by kind
order by rows desc;

select tablename, indexname, indexdef
from pg_indexes
where schemaname = 'public'
  and tablename in ('requests', 'photos', 'guestbook', 'likes', 'checkin', 'ratings', 'progress')
order by tablename, indexname;


-- 1) 索引（与 v57 相同，全部 if not exists，幂等）
--    requests 是全站万能事件表，主要查询模式：按 kind + 时间 拉最新 / 按 kind + user_id 查自己的行 / 按 user_id + kind 扫
create index if not exists idx_requests_kind_created
  on public.requests (kind, created_at desc);

create index if not exists idx_requests_kind_user
  on public.requests (kind, user_id);

create index if not exists idx_requests_user_kind
  on public.requests (user_id, kind);

-- 其它常用表（字段名来自前端查询；若某列不存在会报错，删掉对应行即可）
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


-- 2) 临时行清理函数
--    现状：前端 v57 housekeep 只在「登录时、每用户每 12 小时一次」清自己的旧行（删 xz_cinema_presence>6h / live>2d / chat>7d）。
--    问题：没人登录就永远不清；不活跃用户的历史行也不会被清。
--    这里放一个站长侧的兜底函数，清所有人的同规则过期行；返回三类各删了多少行。
create or replace function public.xz_cleanup_tmp()
returns table (cleaned_presence bigint, cleaned_live bigint, cleaned_chat bigint)
language plpgsql
security definer
set search_path = public
as $$
declare
  n1 bigint := 0;
  n2 bigint := 0;
  n3 bigint := 0;
begin
  delete from public.requests where kind = 'xz_cinema_presence' and created_at < now() - interval '6 hours';
  get diagnostics n1 = row_count;
  delete from public.requests where kind = 'xz_cinema_live' and created_at < now() - interval '2 days';
  get diagnostics n2 = row_count;
  delete from public.requests where kind = 'xz_cinema_chat' and created_at < now() - interval '7 days';
  get diagnostics n3 = row_count;
  return query select n1, n2, n3;
end $$;

-- 只允许 SQL Editor / service_role 调用，不让 anon / 登录用户直接 RPC
revoke all on function public.xz_cleanup_tmp() from public;
revoke all on function public.xz_cleanup_tmp() from anon;
revoke all on function public.xz_cleanup_tmp() from authenticated;

-- 手动跑一次看看清了多少行（可选）
-- select * from public.xz_cleanup_tmp();


-- 3) 定时执行（可选；需要 pg_cron，Supabase Dashboard → Database → Extensions 里搜索 pg_cron 启用即可）
create extension if not exists pg_cron;

-- 每小时第 17 分钟清一次；同名任务重复 schedule 会覆盖旧任务，可重复执行
select cron.schedule('xz_cleanup_tmp', '17 * * * *', $$ select * from public.xz_cleanup_tmp(); $$);

-- 不想定时了：
-- select cron.unschedule('xz_cleanup_tmp');


-- 4) 验证
select jobid, jobname, schedule, active
from cron.job
where jobname = 'xz_cleanup_tmp';

-- 看索引是否命中（把 'xz_cinema_live' 换成想看的 kind）：
-- explain analyze
-- select id, body from public.requests
-- where kind = 'xz_cinema_live' order by created_at desc limit 1;

-- 5) 备注（不强制）
--  · requests 里还有几类“活状态”kind：mu_live / mu_presence / mu_listen（一起听），前端是「每用户/每房一条，原地 update」，
--    行数与用户数同阶，不会持续膨胀，所以这里没有加进定时清理；若以后发现残留很多，可按同样写法追加。
--  · xz_anime_ep / xz_link_health / fav / list 等属于长期数据，不要清。