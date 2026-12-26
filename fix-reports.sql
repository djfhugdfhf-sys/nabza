-- =====================================================================
--  نبذة — البلاغات (زرار «بلّغ عن الصفحة» + مراجعة من صاحب المنتج)
--  شغّله مرة واحدة في SQL Editor.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1) مين الأدمن
-- ---------------------------------------------------------------------
alter table public.profiles add column if not exists is_admin boolean not null default false;

-- خلّي حسابك انت الأدمن (غيّر mostafa لاسم لينكك الحقيقي لما تعمله):
update public.profiles set is_admin = true where username = 'mostafa';

-- ---------------------------------------------------------------------
-- 2) جدول البلاغات
-- ---------------------------------------------------------------------
create table if not exists public.reports (
  id          uuid primary key default gen_random_uuid(),
  profile_id  uuid not null references public.profiles(id) on delete cascade,
  reason      text not null,
  details     text not null default '',
  status      text not null default 'open',
  created_at  timestamptz not null default now()
);
create index if not exists reports_status_idx on public.reports (status, created_at desc);

alter table public.reports enable row level security;
revoke all on public.reports from anon, authenticated;

-- ---------------------------------------------------------------------
-- 3) أي زائر يبعت بلاغ
-- ---------------------------------------------------------------------
create or replace function public.submit_report(
  p_username text,
  p_reason   text,
  p_details  text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  pr  public.profiles;
  rsn text := lower(trim(coalesce(p_reason, '')));
  det text := left(trim(coalesce(p_details, '')), 500);
begin
  if rsn not in ('impersonation','abuse','fake','other') then
    raise exception 'bad_reason';
  end if;

  select * into pr from public.profiles
  where username = lower(trim(coalesce(p_username, '')))
  limit 1;

  if pr.id is null then raise exception 'not_found'; end if;

  if (select count(*) from public.reports
        where profile_id = pr.id and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'rate_limited';
  end if;

  insert into public.reports (profile_id, reason, details) values (pr.id, rsn, det);

  return jsonb_build_object('ok', true);
end;
$$;

-- ---------------------------------------------------------------------
-- 4) الأدمن: يشوف البلاغات المفتوحة
-- ---------------------------------------------------------------------
create or replace function public.list_reports()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  adm boolean;
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  select is_admin into adm from public.profiles where id = uid;
  if not coalesce(adm, false) then raise exception 'not_authorized'; end if;

  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', r.id,
      'reason', r.reason,
      'details', r.details,
      'created_at', r.created_at,
      'username', p.username,
      'full_name', p.full_name,
      'published', p.published
    ) order by r.created_at desc)
    from public.reports r
    join public.profiles p on p.id = r.profile_id
    where r.status = 'open'
  ), '[]'::jsonb);
end;
$$;

-- ---------------------------------------------------------------------
-- 5) الأدمن: يخفّي الصفحة أو يتجاهل البلاغ
-- ---------------------------------------------------------------------
create or replace function public.resolve_report(p_id uuid, p_action text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid  uuid := auth.uid();
  adm  boolean;
  act  text := lower(trim(coalesce(p_action, '')));
  pid  uuid;
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  select is_admin into adm from public.profiles where id = uid;
  if not coalesce(adm, false) then raise exception 'not_authorized'; end if;

  if act not in ('dismiss','unpublish') then raise exception 'bad_action'; end if;

  select profile_id into pid from public.reports where id = p_id and status = 'open';
  if pid is null then raise exception 'not_found'; end if;

  if act = 'unpublish' then
    update public.profiles set published = false, updated_at = now() where id = pid;
  end if;

  update public.reports
     set status = case when act = 'unpublish' then 'actioned' else 'dismissed' end
   where id = p_id;

  return jsonb_build_object('ok', true);
end;
$$;

-- ---------------------------------------------------------------------
-- 6) get_my_profile بترجّع is_admin
-- ---------------------------------------------------------------------
create or replace function public.get_my_profile()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  out jsonb;
begin
  if uid is null then raise exception 'not_authenticated'; end if;

  select to_jsonb(t) into out from (
    select username, full_name, job_title, tagline, about, phone, location, avatar_url,
           account_type, experience, education, skills, testimonials_enabled, published,
           show_phone, is_admin, created_at, updated_at
    from public.profiles where id = uid
  ) t;

  return out;
end;
$$;

-- ---------------------------------------------------------------------
-- 7) الصلاحيات
-- ---------------------------------------------------------------------
revoke execute on function public.submit_report(text, text, text) from public;
revoke execute on function public.list_reports() from public, anon;
revoke execute on function public.resolve_report(uuid, text) from public, anon;
revoke execute on function public.get_my_profile() from public, anon;

grant execute on function public.submit_report(text, text, text) to anon, authenticated;
grant execute on function public.list_reports() to authenticated;
grant execute on function public.resolve_report(uuid, text) to authenticated;
grant execute on function public.get_my_profile() to authenticated;
