-- =====================================================================
-- soyorin / xiaozhan · Supabase 运维脚本（v70.9：清理 requests 表里过期的运行态垃圾行）
--
-- 用法：Supabase Dashboard → SQL Editor → 整段粘贴执行一次（可重复跑；只删过期运行态，不动片单/收藏/留言/通知等业务数据）。
-- 背景：requests 表是「一个表装所有广播/状态」的 JSON 行表，长期会出现：
--         · 每次开一场放映 / 一起听都会更新最新一条 live 行，但历史上换过的旧 live 行不会自己消失；
--         · 在线心跳（presence）在异常退出时可能留下残行；
--         · 删除「别人加的」片单/收藏时写的删除标记（xz_cinema_del / xz_cinema_favdel），目标条目后来被硬删后就成了无主标记。
--       这些行不参与业务，但会让表越来越大、也会挤占「只取最新 150 行」的读取窗口。
--
-- 安全范围（每条 DELETE 都有明确条件和时间窗）：
--   1) xz_cinema_live / mu_live        超过 7 天的旧状态行（只保留最新，正在放映的那条一定在 7 天内）
--   2) xz_cinema_presence / mu_presence 超过 1 天的在线心跳
--   3) xz_cinema_del / xz_cinema_favdel 超过 7 天、且已经找不到它所屏蔽的那条片单/收藏（无主标记）
--      —— 只要对应的片单/收藏还在，标记就保留，不会把已删的条目放回来
-- =====================================================================


-- 0) 先看现状（只读）：各 kind 多少行、占多少字节、时间范围
select kind,
       count(*)                        as rows,
       sum(coalesce(length(body), 0))  as body_bytes,
       min(created_at)                 as first_at,
       max(created_at)                 as last_at
from public.requests
group by kind
order by rows desc;

select count(*) as total_rows,
       pg_size_pretty(pg_total_relation_size('public.requests')) as table_size;


-- 1) 旧的放映/一起听状态行（只留最近 7 天；当前正在放映的那条永远是最新的）
delete from public.requests
where kind in ('xz_cinema_live', 'mu_live')
  and created_at < now() - interval '7 days';


-- 2) 过期的在线心跳（超过 1 天）
delete from public.requests
where kind in ('xz_cinema_presence', 'mu_presence')
  and created_at < now() - interval '1 day';


-- 3) 无主的删除标记：
--    · 标记本身超过 7 天；且
--    · 找不到同一 bv+page、且比该标记更早存在的片单/收藏行（说明它屏蔽的目标早就不在了）
delete from public.requests d
where d.kind = 'xz_cinema_del'
  and d.created_at < now() - interval '7 days'
  and not exists (
    select 1 from public.requests i
    where i.kind = 'xz_cinema_item'
      and (i.body::jsonb ->> 'bv') = (d.body::jsonb ->> 'bv')
      and coalesce((i.body::jsonb ->> 'page')::int, 1) = coalesce((d.body::jsonb ->> 'page')::int, 1)
      and i.created_at <= d.created_at
  );

delete from public.requests d
where d.kind = 'xz_cinema_favdel'
  and d.created_at < now() - interval '7 days'
  and not exists (
    select 1 from public.requests i
    where i.kind = 'xz_cinema_fav'
      and (i.body::jsonb ->> 'bv') = (d.body::jsonb ->> 'bv')
      and coalesce((i.body::jsonb ->> 'page')::int, 1) = coalesce((d.body::jsonb ->> 'page')::int, 1)
      and i.created_at <= d.created_at
  );


-- 4) 执行完再看一眼：行数/尺寸应比第 0 步小，且 xz_cinema_item / xz_cinema_fav 行数不变
select kind, count(*) as rows
from public.requests
where kind like 'xz_cinema_%' or kind like 'mu_%'
group by kind
order by rows desc;

select count(*) as total_rows_after,
       pg_size_pretty(pg_total_relation_size('public.requests')) as table_size_after;