-- =====================================================================
--  Nabza — نبذة  |  مخطط قاعدة البيانات والأمان
--  شغّل الملف ده كله مرة واحدة في Supabase → SQL Editor → New query → Run
--  الملف آمن إنك تشغّله أكتر من مرة (بيستخدم if not exists / or replace)
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1) جدول البروفايلات
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id                    uuid primary key references auth.users(id) on delete cascade,
  username              text unique not null,
  account_type          text not null default 'person' check (account_type in ('person','company')),
  full_name             text not null default '',
  job_title             text default '',
  tagline               text default '',
  about                 text default '',
  phone                 text default '',
  location              text default '',
  avatar_url            text,
  email                 text,
  experience            jsonb not null default '[]'::jsonb,
  education             jsonb not null default '[]'::jsonb,
  skills                jsonb not null default '[]'::jsonb,
  testimonials_enabled  boolean not null default false,
  published             boolean not null default true,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 2) جدول الآراء
-- ---------------------------------------------------------------------
create table if not exists public.testimonials (
  id            uuid primary key default gen_random_uuid(),
  profile_id    uuid not null references public.profiles(id) on delete cascade,
  author_name   text not null,
  author_title  text default '',
  body          text not null,
  approved      boolean not null default false,
  created_at    timestamptz not null default now()
);

create index if not exists testimonials_profile_idx on public.testimonials (profile_id, approved, created_at desc);
create index if not exists profiles_username_idx on public.profiles (username);

-- ---------------------------------------------------------------------
-- 3) الأمان: ممنوع أي وصول مباشر للجداول
--    كل حاجة بتمر من الدوال تحت (security definer) — والـ anon
--    مش هيقدر يقرأ أو يكتب في الجدول غير بالدوال دي.
-- ---------------------------------------------------------------------
alter table public.profiles     enable row level security;
alter table public.testimonials enable row level security;

-- (مفيش policies خالص = مفيش وصول مباشر)
revoke all on public.profiles     from anon, authenticated;
revoke all on public.testimonials from anon, authenticated;

-- ---------------------------------------------------------------------
-- 4) إنشاء بروفايل تلقائي لما حد يسجّل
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

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------
-- 5) هل اسم اللينك متاح؟  (بيتنادى قبل التسجيل)
-- ---------------------------------------------------------------------
create or replace function public.username_available(p_username text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select not exists (
    select 1 from public.profiles
    where username = lower(trim(coalesce(p_username, '')))
  );
$$;

-- ---------------------------------------------------------------------
-- 6) إنشاء بروفايل (لو التريجر مش موجود لأي سبب) — آمن إنه يتنادى أكتر من مرة
-- ---------------------------------------------------------------------
create or replace function public.create_profile(
  p_username     text,
  p_full_name    text default '',
  p_account_type text default 'person'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid   uuid := auth.uid();
  uname text := lower(trim(coalesce(p_username, '')));
begin
  if uid is null then raise exception 'not_authenticated'; end if;

  if uname !~ '^[a-z0-9][a-z0-9-]{2,19}$' then
    raise exception 'bad_username';
  end if;

  if exists (select 1 from public.profiles where username = uname and id <> uid) then
    raise exception 'username_taken';
  end if;

  insert into public.profiles (id, username, full_name, account_type, email)
  values (uid, uname, coalesce(p_full_name, ''), case when p_account_type = 'company' then 'company' else 'person' end,
          (select email from auth.users where id = uid))
  on conflict (id) do nothing;

  return public.get_my_profile();
end;
$$;

-- ---------------------------------------------------------------------
-- 7) بروفايلي أنا (للوحة التحكم)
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
           created_at, updated_at
    from public.profiles where id = uid
  ) t;

  return out;
end;
$$;

-- ---------------------------------------------------------------------
-- 8) حفظ البيانات  (كل بارامتر اختياري — اللي تبعته بس هو اللي بيتغيّر)
-- ---------------------------------------------------------------------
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
  p_testimonials_enabled boolean default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid   uuid := auth.uid();
  uname text;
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
    updated_at           = now()
  where id = uid;

  if not found then raise exception 'no_profile'; end if;

  return public.get_my_profile();
end;
$$;

-- ---------------------------------------------------------------------
-- 9) قراءة الصفحة العامة بالاسم (من غير إيميل ولا أي حاجة خاصة)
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
      'phone', pr.phone,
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
-- 10) زائر بيسيب رأي (مش بينشر — مستني موافقة صاحب الصفحة)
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
  pr   public.profiles;
  name text := trim(coalesce(p_author_name, ''));
  body text := trim(coalesce(p_body, ''));
  rid  uuid;
begin
  if length(name) < 2 or length(name) > 60 then raise exception 'bad_name'; end if;
  if length(body) < 5 or length(body) > 800 then raise exception 'bad_body'; end if;

  select * into pr from public.profiles
  where username = lower(trim(coalesce(p_username, ''))) and published and testimonials_enabled
  limit 1;

  if pr.id is null then raise exception 'closed'; end if;

  if (select count(*) from public.testimonials where profile_id = pr.id) >= 500 then
    raise exception 'too_many';
  end if;

  insert into public.testimonials (profile_id, author_name, author_title, body, approved)
  values (pr.id, name, left(trim(coalesce(p_author_title, '')), 80), body, false)
  returning id into rid;

  return jsonb_build_object('ok', true, 'id', rid);
end;
$$;

-- ---------------------------------------------------------------------
-- 11) صاحب الصفحة: يشوف آراءه (المستنية والمنشورة)
-- ---------------------------------------------------------------------
create or replace function public.list_my_testimonials()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_authenticated'; end if;

  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', t.id, 'author_name', t.author_name, 'author_title', t.author_title,
      'body', t.body, 'approved', t.approved, 'created_at', t.created_at
    ) order by t.approved asc, t.created_at desc)
    from public.testimonials t
    where t.profile_id = uid
  ), '[]'::jsonb);
end;
$$;

-- ---------------------------------------------------------------------
-- 12) صاحب الصفحة: يوافق / يشيل / يمسح رأي
-- ---------------------------------------------------------------------
create or replace function public.set_testimonial_approved(p_id uuid, p_approved boolean)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_authenticated'; end if;

  update public.testimonials
     set approved = coalesce(p_approved, false)
   where id = p_id and profile_id = uid;

  if not found then raise exception 'not_found'; end if;
  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.delete_testimonial(p_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_authenticated'; end if;

  delete from public.testimonials where id = p_id and profile_id = uid;

  if not found then raise exception 'not_found'; end if;
  return jsonb_build_object('ok', true);
end;
$$;

-- ---------------------------------------------------------------------
-- 13) الصلاحيات: الدوال بس اللي متاحة
-- ---------------------------------------------------------------------
grant execute on function public.username_available(text)                to anon, authenticated;
grant execute on function public.create_profile(text, text, text)        to authenticated;
grant execute on function public.get_my_profile()                        to authenticated;
grant execute on function public.save_profile(text, text, text, text, text, text, text, text, jsonb, jsonb, jsonb, boolean) to authenticated;
grant execute on function public.get_public_profile(text)                to anon, authenticated;
grant execute on function public.submit_testimonial(text, text, text, text) to anon, authenticated;
grant execute on function public.list_my_testimonials()                  to authenticated;
grant execute on function public.set_testimonial_approved(uuid, boolean) to authenticated;
grant execute on function public.delete_testimonial(uuid)                to authenticated;

-- ---------------------------------------------------------------------
-- 14) مخزن الصور (الأفاتار)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do update set public = true;

drop policy if exists "avatars public read"  on storage.objects;
drop policy if exists "avatars insert own"   on storage.objects;
drop policy if exists "avatars update own"   on storage.objects;
drop policy if exists "avatars delete own"   on storage.objects;

create policy "avatars public read" on storage.objects
  for select using (bucket_id = 'avatars');

create policy "avatars insert own" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "avatars update own" on storage.objects
  for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "avatars delete own" on storage.objects
  for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- =====================================================================
--  خلاص. فاضل خطوتين من لوحة سوبابيز:
--  1) Authentication → Sign In / Providers → Email → اقفل "Confirm email"
--     (عشان التسجيل يشتغل على طول من غير إيميل تأكيد)
--  2) Project Settings → API → خد Project URL و anon public key
--     وحطهم في أول script.js
-- =====================================================================
