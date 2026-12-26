-- =====================================================================
-- soyorin / xiaozhan · Supabase 运维脚本（v72：10 人同时用 · 体检 + 清理增长型旧行）
--
-- 用法：Supabase Dashboard → SQL Editor → 整段粘贴执行一次（可重复跑；只删「运行态/流水型」的过期行，
--       不动片单 / 收藏 / 照片 / 留言 / 评分 / 进度 / 签到 / 点歌记录(song) / 通知未读）。
-- 为什么现在需要：
--   10 个人同时用之后，requests 表里几种「只追加不修改」的 kind 会持续长大：
--     · xz_cinema_chat   每条弹幕一行（前端每人只能删自己的，且只清 7 天前）
--     · xz_music_vote    每次投票切歌一行（v72 起前端每人清 7 天前）
--     · xz_feed_react    每次动态表态一行（v72 起前端每人清 60 天前）
--     · xz_cinema_presence / mu_presence  在线心跳（每人 1 行原地更新；异常退出的残行需要兜底清）
--     · xz_cinema_live / mu_live          放映/一起听的旧场次状态行
--   这些行不参与业务（读取只取最近几十~几百行），但会拖慢查询、占空间；站长侧做一次全站兜底清理，
--   再用 pg_cron 每小时跑一次，就不用靠「有人登录」才清。
-- =====================================================================


-- 0) 先看现状（只读；不想要可以跳过）
select kind,
       count(*)                       as rows,
       sum(coalesce(length(body), 0)) as body_bytes,
       min(created_at)                as first_at,
       max(created_at)                as last_at
from public.requests
group by kind
order by rows desc;

select count(*) as total_rows,
       pg_size_pretty(pg_total_relation_size('public.requests')) as table_size;

-- mu_stat（全站播放次数）：v72 起每个用户一行 {v:2, uid, songs:{...}}，旧版是全局一行（没有 v 字段）。
-- 两者同时存在是对的：读取时把所有行按歌曲求和，旧全局行继续算一份，历史次数不丢也不重复。
select (body::jsonb ->> 'v') as version,
       count(*)            as rows,
       count(distinct user_id) as users
from public.requests
where kind = 'mu_stat'
group by 1
order by 1 nulls first;


-- 1) 索引（幂等；跑过 v59_supabase_ops.sql 的可以跳过这一节）
create index if not exists idx_requests_kind_created
  on public.requests (kind, created_at desc);

create index if not exists idx_requests_kind_user
  on public.requests (kind, user_id);

create index if not exists idx_requests_user_kind
  on public.requests (user_id, kind);


-- 2) 全站兜底清理函数（只清「流水/运行态」的过期行；每个时间窗都留得足够宽，正在用的状态一定在窗口内）
--    时间窗：弹幕 7 天 · 投票 14 天 · 动态表态 90 天 · 心跳 6 小时 · 旧 live 7 天（都只删旧行，未过期的都保留）
create or replace function public.xz_cleanup_tmp_v72()
returns table (cleaned_presence bigint, cleaned_live bigint, cleaned_chat bigint,
               cleaned_vote bigint, cleaned_react bigint)
language plpgsql
security definer
set search_path = public
as $$
declare
  n1 bigint := 0;
  n2 bigint := 0;
  n3 bigint := 0;
  n4 bigint := 0;
  n5 bigint := 0;
begin
  -- 在线心跳：放映厅 + 一起听（每人 1 行原地刷新，超过 6 小时没动的就是残行）
  delete from public.requests
  where kind in ('xz_cinema_presence', 'mu_presence')
    and created_at < now() - interval '6 hours';
  get diagnostics n1 = row_count;

  -- 旧的放映 / 一起听状态行（当前正在放映 / 在播的那条永远是最新的，不会被清）
  delete from public.requests
  where kind in ('xz_cinema_live', 'mu_live')
    and created_at < now() - interval '7 days';
  get diagnostics n2 = row_count;

  -- 放映厅弹幕
  delete from public.requests
  where kind = 'xz_cinema_chat'
    and created_at < now() - interval '7 days';
  get diagnostics n3 = row_count;

  -- 一起听投票切歌（只在当前歌曲 sid 内有意义）
  delete from public.requests
  where kind = 'xz_music_vote'
    and created_at < now() - interval '14 days';
  get diagnostics n4 = row_count;

  -- 动态表态（心/emoji 回应）
  delete from public.requests
  where kind = 'xz_feed_react'
    and created_at < now() - interval '90 days';
  get diagnostics n5 = row_count;

  return query select n1, n2, n3, n4, n5;
end $$;

-- 只允许 SQL Editor / service_role 调用，不让 anon / 登录用户直接 RPC
revoke all on function public.xz_cleanup_tmp_v72() from public;
revoke all on function public.xz_cleanup_tmp_v72() from anon;
revoke all on function public.xz_cleanup_tmp_v72() from authenticated;

-- 手动跑一次（返回五类各删了多少行）
select * from public.xz_cleanup_tmp_v72();


-- 3) 定时执行：每小时第 17 分钟清一次（需要 pg_cron；已在 v59 里启用的不用再建扩展）
create extension if not exists pg_cron;

select cron.schedule('xz_cleanup_tmp', '17 * * * *', $$ select * from public.xz_cleanup_tmp_v72(); $$);

-- 若之前跑过 v59 的定时任务：同名任务会被上面这条覆盖成 v72 清理函数，不用额外 unschedule。
-- 不想定时了： select cron.unschedule('xz_cleanup_tmp');


-- 4) 验证
select jobid, jobname, schedule, active
from cron.job
where jobname = 'xz_cleanup_tmp';

select kind, count(*) as rows_after
from public.requests
group by kind
order by rows_after desc;

select count(*) as total_rows_after,
       pg_size_pretty(pg_total_relation_size('public.requests')) as table_size_after;


-- 5) 这份脚本「不会删」的东西（别误删）：
--    song（点歌记录，音乐榜单「点歌最多」统计用）· xz_music_vote 14 天内 · guestbook · photos · marks · ratings ·
--    progress · checkin · weekly_vote · awards · notices（未读就算超过 90 天也不删；已读旧通知可用下面可选语句清）
--
--    可选：清掉「已读且超过 90 天」的旧站内通知（不影响未读）
--    delete from public.notices where is_read = true and created_at < now() - interval '90 days';