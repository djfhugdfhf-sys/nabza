-- =====================================================================
--  نبذة — حجز أسماء اللينكات الرسمية (آخر ملف، شغّله مرة واحدة)
-- =====================================================================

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

  if uname = any (array['admin','administrator','root','support','help','nabza','official',
                        'system','api','www','mail','security','team','info','contact',
                        'about','login','signup','app','test','demo','billing','pay']) then
    raise exception 'username_reserved';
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

-- نفس الفحص جوه create_profile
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

  if uname = any (array['admin','administrator','root','support','help','nabza','official',
                        'system','api','www','mail','security','team','info','contact',
                        'about','login','signup','app','test','demo','billing','pay']) then
    raise exception 'username_reserved';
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

-- ونفس الفحص جوه save_profile (لو حد غيّر اسمه بعدين)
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
  uid      uuid := auth.uid();
  uname    text;
  old_name text;
begin
  if uid is null then raise exception 'not_authenticated'; end if;

  if p_username is not null then
    uname := lower(trim(p_username));
    if uname !~ '^[a-z0-9][a-z0-9-]{2,19}$' then
      raise exception 'bad_username';
    end if;
    if uname = any (array['admin','administrator','root','support','help','nabza','official',
                          'system','api','www','mail','security','team','info','contact',
                          'about','login','signup','app','test','demo','billing','pay']) then
      raise exception 'username_reserved';
    end if;
    if exists (select 1 from public.profiles where username = uname and id <> uid) then
      raise exception 'username_taken';
    end if;
    if exists (select 1 from public.username_history h where h.username = uname and h.profile_id <> uid) then
      raise exception 'username_taken';
    end if;
  end if;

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
