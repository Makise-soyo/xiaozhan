-- =====================================================================
-- soyorin / xiaozhan · Supabase 运维脚本（v65：通知走 Realtime，≤1 秒到达）
--
-- 用法：Supabase Dashboard → SQL Editor → 整段粘贴执行一次（幂等，可重复跑）。
-- 为什么需要手动跑：前端只用 publishable key，没有权限改 publication（DDL）。
--
-- 跑完之后：站内通知（留言回复 / 顶歌被顶掉 / 置顶 / 新公告…）经 Supabase Realtime
--          的 postgres_changes 推到在线成员，实测 55–77ms 到浏览器。
-- 不跑也可以：客户端 7 秒连不上会自动回落 40 秒轮询（功能都在，只是不够快）。
-- =====================================================================


-- 0) 先看现状（只读）
--    a) notices 是否已经在 supabase_realtime 发布里（应该 0 行 → 第 1 步会加进去；1 行 → 已就绪）
select pubname, schemaname, tablename
from pg_publication_tables
where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'notices';

--    b) notices 的 RLS 是否开着、有没有「只能读自己的」策略
--       （Realtime 推送时按订阅者的 JWT 过一遍 RLS：没有 select 策略 = 推不到；策略太宽 = 别人也能收到你的）
select relname, relrowsecurity as rls_enabled
from pg_class where oid = 'public.notices'::regclass;

select policyname, cmd, qual
from pg_policies
where schemaname = 'public' and tablename = 'notices'
order by cmd, policyname;


-- 1) 把 public.notices 加进 supabase_realtime 发布（幂等）
--    加 publication 需要表 owner / 超级用户——SQL Editor 默认是 postgres，够权限。
do $$
begin
  if to_regclass('public.notices') is null then
    raise exception 'public.notices 表不存在：请先确认 v64 的 notices 建表脚本已执行';
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'notices'
  ) then
    execute 'alter publication supabase_realtime add table public.notices';
    raise notice 'public.notices 已加入 supabase_realtime 发布';
  else
    raise notice 'public.notices 早已在 supabase_realtime 发布里，跳过';
  end if;
end $$;

-- 2) 兜底：确保 RLS 开着、且有「只能 SELECT 自己的通知」策略（没有才建，已有就不动）
--    前端查 notices 走的是 user_id=eq.<me.id>，Realtime postgres_changes 也按同一个 user_id 过滤。
alter table public.notices enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'notices' and cmd in ('SELECT', 'ALL')
  ) then
    execute 'create policy xz65_notices_select_own on public.notices for select to authenticated using (user_id = auth.uid())';
    raise notice '已补建 select 策略 xz65_notices_select_own（user_id = auth.uid()）';
  else
    raise notice 'notices 已有 select 策略，保持不动（如果它能读到别人的通知，请自行收紧成 user_id = auth.uid()）';
  end if;
end $$;

-- 3) 校验：这一行查出来有 notices = 就绪；客户端里也可以看 XZ.notify.rt.state === 'subscribed'
select pubname, schemaname, tablename
from pg_publication_tables
where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'notices';