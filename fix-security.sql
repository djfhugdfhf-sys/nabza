-- =====================================================================
--  نبذة — تحديث أمان (شغّله في Supabase → SQL Editor → New query → Run)
--  آمن إنك تشغّله أكتر من مرة.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1) فحص اسم اللينك جوه التريجر (كان بيتجاوز من التسجيل المباشر)
-- ---------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  uname text;
begin
  uname := lower(trim(coalesce(new.raw_user_meta_data->>'username', '')));
  if uname = '' then
    uname := 'user-' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;

  if uname !~ '^[a-z0-9][a-z0-9-]{2,19}$' then
    raise exception 'bad_username';
  end if;

  if exists (select 1 from public.profiles where username = uname) then
    raise exception 'username_taken';
  end if;

  insert into public.profiles (id, username, full_name, email, account_type)
  values (
    new.id,
    uname,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.email,
    case when new.raw_user_meta_data->>'account_type' = 'company' then 'company' else 'person' end
  );

  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- 2) قيد على العمود نفسه (شبكة أمان تانية)
-- ---------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'profiles_username_format') then
    alter table public.profiles
      add constraint profiles_username_format
      check (username ~ '^[a-z0-9][a-z0-9-]{2,19}$');
  end if;
end $$;

-- ---------------------------------------------------------------------
-- 3) إعدادات الصفحة: إظهار الموبايل / النشر
-- ---------------------------------------------------------------------
alter table public.profiles add column if not exists show_phone boolean not null default true;

-- ---------------------------------------------------------------------
-- 4) سجل أسماء اللينكات القديمة (منع الانتحال)
-- ---------------------------------------------------------------------
create table if not exists public.username_history (
  username   text primary key,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  changed_at timestamptz not null default now()
);
alter table public.username_history enable row level security;
revoke all on public.username_history from anon, authenticated;

-- ---------------------------------------------------------------------
-- 5) get_my_profile — بترجّع الإعدادات الجديدة كمان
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
           show_phone, created_at, updated_at
    from public.profiles where id = uid
  ) t;

  return out;
end;
$$;

-- ---------------------------------------------------------------------
-- 6) save_profile — فاليديشن أقوى + الإعدادات الجديدة
--    (بنحذف القديمة الأول عشان ميبقاش فيه نسختين بنفس الاسم)
-- ---------------------------------------------------------------------
drop function if exists public.save_profile(text, text, text, text, text, text, text, text, jsonb, jsonb, jsonb, boolean);

create or replace function public.save_profile(
  p_username             text    default null,
  p_full_name            text    default null,
  p_job_title            text    default null,
  p_tagline              text    default null,
  p_about                text    default null,
  p_phone                text    default null,
  p_location             text    default null,
  p_avatar_url           text    default null,
  p_experience           jsonb   default null,
  p_education            jsonb   default null,
  p_skills               jsonb   default null,
  p_testimonials_enabled boolean default null,
  p_show_phone           boolean default null,
  p_published            boolean default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid       uuid := auth.uid();
  uname     text;
  old_name  text;
begin
  if uid is null then raise exception 'not_authenticated'; end if;

  if p_username is not null then
    uname := lower(trim(p_username));
    if uname !~ '^[a-z0-9][a-z0-9-]{2,19}$' then
      raise exception 'bad_username';
    end if;
    if exists (select 1 from public.profiles where username = uname and id <> uid) then
      raise exception 'username_taken';
    end if;
    if exists (select 1 from public.username_history h where h.username = uname and h.profile_id <> uid) then
      raise exception 'username_taken';
    end if;
  end if;

  -- الصورة لازم تكون من مخزننا وفي مجلد المستخدم نفسه
  if p_avatar_url is not null and p_avatar_url <> '' then
    if p_avatar_url not like
       'https://segmqjlepjhyklghkcdv.supabase.co/storage/v1/object/public/avatars/' || uid::text || '/%' then
      raise exception 'bad_avatar';
    end if;
  end if;

  if p_experience is not null and (jsonb_typeof(p_experience) <> 'array'
     or jsonb_array_length(p_experience) > 20 or length(p_experience::text) > 20000) then
    raise exception 'too_big';
  end if;
  if p_education is not null and (jsonb_typeof(p_education) <> 'array'
     or jsonb_array_length(p_education) > 20 or length(p_education::text) > 12000) then
    raise exception 'too_big';
  end if;
  if p_skills is not null and (jsonb_typeof(p_skills) <> 'array'
     or jsonb_array_length(p_skills) > 40 or length(p_skills::text) > 20000) then
    raise exception 'too_big';
  end if;

  -- سجّل الاسم القديم قبل ما يتغيّر
  select username into old_name from public.profiles where id = uid;
  if uname is not null and old_name is not null and uname <> old_name then
    insert into public.username_history (username, profile_id)
    values (old_name, uid)
    on conflict (username) do nothing;
  end if;

  update public.profiles set
    username             = coalesce(uname, username),
    full_name            = coalesce(left(p_full_name, 80), full_name),
    job_title            = coalesce(left(p_job_title, 80), job_title),
    tagline              = coalesce(left(p_tagline, 160), tagline),
    about                = coalesce(left(p_about, 2000), about),
    phone                = coalesce(left(p_phone, 20), phone),
    location             = coalesce(left(p_location, 80), location),
    avatar_url           = coalesce(p_avatar_url, avatar_url),
    experience           = coalesce(p_experience, experience),
    education            = coalesce(p_education, education),
    skills               = coalesce(p_skills, skills),
    testimonials_enabled = coalesce(p_testimonials_enabled, testimonials_enabled),
    show_phone           = coalesce(p_show_phone, show_phone),
    published            = coalesce(p_published, published),
    updated_at           = now()
  where id = uid;

  if not found then raise exception 'no_profile'; end if;

  return public.get_my_profile();
end;
$$;

-- ---------------------------------------------------------------------
-- 7) الصفحة العامة — الموبايل بيظهر بس لو صاحبه سامح
-- ---------------------------------------------------------------------
create or replace function public.get_public_profile(p_username text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  pr  public.profiles;
  out jsonb;
begin
  select * into pr from public.profiles
  where username = lower(trim(coalesce(p_username, ''))) and published
  limit 1;

  if pr.id is null then return null; end if;

  out := jsonb_build_object(
    'profile', jsonb_build_object(
      'username', pr.username,
      'full_name', pr.full_name,
      'job_title', pr.job_title,
      'tagline', pr.tagline,
      'about', pr.about,
      'phone', case when pr.show_phone then coalesce(pr.phone, '') else '' end,
      'location', pr.location,
      'avatar_url', pr.avatar_url,
      'experience', pr.experience,
      'education', pr.education,
      'skills', pr.skills,
      'testimonials_enabled', pr.testimonials_enabled,
      'created_at', pr.created_at
    ),
    'testimonials', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', t.id, 'author_name', t.author_name, 'author_title', t.author_title,
        'body', t.body, 'created_at', t.created_at
      ) order by t.created_at desc)
      from public.testimonials t
      where t.profile_id = pr.id and t.approved
    ), '[]'::jsonb),
    'owner', coalesce(auth.uid() = pr.id, false)
  );

  return out;
end;
$$;

-- ---------------------------------------------------------------------
-- 8) الآراء — حدود زمنية وعدد المستني ومنع التكرار
-- ---------------------------------------------------------------------
create or replace function public.submit_testimonial(
  p_username     text,
  p_author_name  text,
  p_author_title text default '',
  p_body         text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  pr     public.profiles;
  v_name text := trim(coalesce(p_author_name, ''));
  v_body text := trim(coalesce(p_body, ''));
  rid    uuid;
begin
  if length(v_name) < 2 or length(v_name) > 60 then raise exception 'bad_name'; end if;
  if length(v_body) < 5 or length(v_body) > 800 then raise exception 'bad_body'; end if;

  select * into pr from public.profiles
  where username = lower(trim(coalesce(p_username, ''))) and published and testimonials_enabled
  limit 1;

  if pr.id is null then raise exception 'closed'; end if;

  if (select count(*) from public.testimonials where profile_id = pr.id) >= 500 then
    raise exception 'too_many';
  end if;

  if (select count(*) from public.testimonials
        where profile_id = pr.id and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'rate_limited';
  end if;

  if (select count(*) from public.testimonials
        where profile_id = pr.id and not approved) >= 40 then
    raise exception 'too_many_pending';
  end if;

  if exists (select 1 from public.testimonials t
              where t.profile_id = pr.id and t.author_name = v_name
                and t.body = v_body and t.created_at > now() - interval '1 day') then
    return jsonb_build_object('ok', true, 'duplicate', true);
  end if;

  insert into public.testimonials (profile_id, author_name, author_title, body, approved)
  values (pr.id, v_name, left(trim(coalesce(p_author_title, '')), 80), v_body, false)
  returning id into rid;

  return jsonb_build_object('ok', true, 'id', rid);
end;
$$;

-- ---------------------------------------------------------------------
-- 9) زرار «امسح كل المستني»
-- ---------------------------------------------------------------------
create or replace function public.delete_pending_testimonials()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  n   integer;
begin
  if uid is null then raise exception 'not_authenticated'; end if;

  delete from public.testimonials where profile_id = uid and not approved;
  get diagnostics n = row_count;
  return n;
end;
$$;

-- ---------------------------------------------------------------------
-- 10) الصلاحيات
-- ---------------------------------------------------------------------
revoke execute on function public.get_my_profile()                          from public, anon;
revoke execute on function public.save_profile(text, text, text, text, text, text, text, text, jsonb, jsonb, jsonb, boolean, boolean, boolean) from public, anon;
revoke execute on function public.list_my_testimonials()                    from public, anon;
revoke execute on function public.set_testimonial_approved(uuid, boolean)   from public, anon;
revoke execute on function public.delete_testimonial(uuid)                  from public, anon;
revoke execute on function public.delete_pending_testimonials()             from public, anon;
revoke execute on function public.create_profile(text, text, text)          from public, anon;

grant execute on function public.get_my_profile()                           to authenticated;
grant execute on function public.save_profile(text, text, text, text, text, text, text, text, jsonb, jsonb, jsonb, boolean, boolean, boolean) to authenticated;
grant execute on function public.list_my_testimonials()                     to authenticated;
grant execute on function public.set_testimonial_approved(uuid, boolean)    to authenticated;
grant execute on function public.delete_testimonial(uuid)                   to authenticated;
grant execute on function public.delete_pending_testimonials()              to authenticated;
grant execute on function public.create_profile(text, text, text)           to authenticated;

-- ---------------------------------------------------------------------
-- 11) مخزن الصور: حد للحجم والنوع + القراءة لمجلد صاحبه بس
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 2097152,
        array['image/jpeg','image/png','image/webp'])
on conflict (id) do update
  set public = true,
      file_size_limit = 2097152,
      allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "avatars public read" on storage.objects;
drop policy if exists "avatars own read"    on storage.objects;

create policy "avatars own read" on storage.objects
  for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- =====================================================================
--  خلص. الروابط العامة للصور هتفضل شغالة زي ما هي.
-- =====================================================================
