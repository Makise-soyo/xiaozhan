-- ============================================================================
-- soyorin v73 · 外部依赖共享缓存 + 备份恢复配套 SQL
-- 适用：Supabase（PostgreSQL），在 SQL Editor 里整段运行即可，全部幂等可重复执行。
-- 背景：
--   1) B 站元数据（kind=xz_bili_meta）和音乐搜索结果（kind=xz_mu_search）
--      都存在 requests 表，按 status="m:关键词" 取最新一条，供全站成员共享。
--   2) 客户端 housekeep 只删「自己名下」的旧缓存；长期不活跃成员留下的重复行、
--      过期行需要管理员用本脚本的函数统一清理。
--   3) 备份/恢复功能只依赖现有表，不需要新增表或字段；本脚本只加索引和清理函数。
-- 执行后验证：见文件末尾的查询。
-- ============================================================================

-- 1) 缓存查询索引：kind + status 精确命中，再按 created_at 倒序取最新
create index if not exists idx_requests_kind_status_created
  on public.requests (kind, status, created_at desc);

-- 2) 全站缓存清理函数（security definer，可跨用户删除；只删缓存 kind，不碰片单/弹幕等业务数据）
--    保留策略：
--      xz_bili_meta  每个 BV+分P 只留最新一条，且超过 30 天删除（与前端 TTL 一致）
--      xz_mu_search  每个搜索词只留最新一条，且超过 2 天删除（搜索结果只做短期兜底）
create or replace function public.xz_cleanup_cache_v73()
returns table (
  cleaned_meta_dup bigint,
  cleaned_meta_old bigint,
  cleaned_music_dup bigint,
  cleaned_music_old bigint
)
language plpgsql
security definer
set search_path = public
as $$
declare
  n1 bigint := 0;
  n2 bigint := 0;
  n3 bigint := 0;
  n4 bigint := 0;
begin
  -- 2.1 去重：同一 (kind,status) 只保留最新一行（ctid 最大）
  with dup as (
    select ctid
    from public.requests
    where kind = 'xz_bili_meta'
      and ctid not in (
        select max(ctid)
        from public.requests
        where kind = 'xz_bili_meta'
        group by status
      )
  )
  delete from public.requests r
  using dup
  where r.ctid = dup.ctid;
  get diagnostics n1 = row_count;

  with dup as (
    select ctid
    from public.requests
    where kind = 'xz_mu_search'
      and ctid not in (
        select max(ctid)
        from public.requests
        where kind = 'xz_mu_search'
        group by status
      )
  )
  delete from public.requests r
  using dup
  where r.ctid = dup.ctid;
  get diagnostics n3 = row_count;

  -- 2.2 过期清理
  delete from public.requests
  where kind = 'xz_bili_meta'
    and created_at < now() - interval '30 days';
  get diagnostics n2 = row_count;

  delete from public.requests
  where kind = 'xz_mu_search'
    and created_at < now() - interval '2 days';
  get diagnostics n4 = row_count;

  return query select n1, n2, n3, n4;
end;
$$;

-- 3) 手动执行一次（可选；想定时清理可在 Supabase 的 pg_cron 里每周跑一次）
-- select * from public.xz_cleanup_cache_v73();

-- 4) 权限自检：共享缓存需要登录成员能读到别人写入的 requests 行。
--    站点原本的片单/弹幕/点歌已经依赖同一读取能力；如果下面的查询返回 0 行，
--    再运行这个幂等 DO 块补一条「登录成员可读」的兜底策略（已存在则跳过）。
-- select policyname, cmd, roles
-- from pg_policies
-- where schemaname = 'public' and tablename = 'requests' and cmd = 'SELECT';
--
-- do $$
-- begin
--   if not exists (
--     select 1 from pg_policies
--     where schemaname='public' and tablename='requests'
--       and cmd='SELECT' and 'authenticated' = any(roles)
--   ) then
--     create policy "xz_read_requests_for_members"
--       on public.requests
--       for select
--       to authenticated
--       using (true);
--   end if;
-- end $$;

-- ============================================================================
-- 验证查询（运行后手动执行）
-- ============================================================================

-- 4.1 索引是否存在
-- select indexname, indexdef
-- from pg_indexes
-- where tablename = 'requests' and indexname = 'idx_requests_kind_status_created';

-- 4.2 缓存行数与最旧时间（清理前先看规模）
-- select kind, count(*) as rows,
--        min(created_at) as oldest, max(created_at) as newest
-- from public.requests
-- where kind in ('xz_bili_meta','xz_mu_search')
-- group by kind;

-- 4.3 手动清理并查看删除数量
-- select * from public.xz_cleanup_cache_v73();

-- 4.4 确认没有把业务数据误删（这些 kind 的行数应保持不变）
-- select kind, count(*)
-- from public.requests
-- where kind in ('song','xz_cinema_item','xz_cinema_fav','xz_cinema_chat',
--                'mu_playlist','mu_stat','mu_live','xz_music_vote')
-- group by kind
-- order by kind;
