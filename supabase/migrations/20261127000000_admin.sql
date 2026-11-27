-- 운영 어드민: 관리자 역할, 카탈로그 편집 표, TOP 100, 게시본, 사용자·보관함 현황.
-- 앱은 지금처럼 공개 미디어의 catalog.json만 읽습니다. 어드민이 게시한 마지막 게시본으로
-- 웹 배포 워크플로(deploy-media.yml)가 catalog.json을 만듭니다(scripts/apply-catalog-publication.mjs).
--
-- 관리자 등록은 SQL Editor에서 직접 합니다(화면에서 스스로 관리자가 될 수 없음).
--   insert into public.admins (user_id) values ('<auth.users의 id>');

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
-- 표 자체는 아무도 직접 읽거나 쓰지 않습니다. 아래 함수로만 확인합니다.

create function public.admin_is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke execute on function public.admin_is_admin() from public, anon;
grant execute on function public.admin_is_admin() to authenticated;

-- 가수·앨범·곡 한 줄씩. data는 catalog.json의 항목 모양 그대로(어드민과 배포 스크립트가 zod로 검사).
create table public.catalog_items (
  kind text not null check (kind in ('artist', 'album', 'track')),
  id text not null check (char_length(id) between 1 and 120),
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 65536),
  hidden boolean not null default false,
  sort integer not null default 0,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null,
  primary key (kind, id)
);
alter table public.catalog_items enable row level security;
create policy "관리자 카탈로그 읽기" on public.catalog_items for select to authenticated using ((select public.admin_is_admin()));
create policy "관리자 카탈로그 추가" on public.catalog_items for insert to authenticated with check ((select public.admin_is_admin()));
create policy "관리자 카탈로그 수정" on public.catalog_items for update to authenticated
  using ((select public.admin_is_admin())) with check ((select public.admin_is_admin()));

create function public.touch_catalog_item() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  new.updated_by := (select auth.uid());
  return new;
end $$;
create trigger catalog_items_touch before insert or update on public.catalog_items
  for each row execute function public.touch_catalog_item();

-- TOP 100 순서. 한 곡은 한 자리에만 있습니다.
create table public.chart_entries (
  rank integer primary key check (rank between 1 and 100),
  track_id text not null unique
);
alter table public.chart_entries enable row level security;
create policy "관리자 순위 읽기" on public.chart_entries for select to authenticated using ((select public.admin_is_admin()));

-- 순위는 통째로 바꿉니다(중간 상태가 남지 않게 한 트랜잭션).
create function public.admin_save_chart(track_ids text[]) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.admin_is_admin() then
    raise exception '관리자만 순위를 바꿀 수 있습니다.' using errcode = '42501';
  end if;
  if cardinality(track_ids) > 100 then
    raise exception 'TOP 100은 100곡까지입니다.' using errcode = '22023';
  end if;
  delete from public.chart_entries where true;
  insert into public.chart_entries (rank, track_id)
    select ordinality, id from unnest(track_ids) with ordinality as t(id, ordinality);
end $$;
revoke execute on function public.admin_save_chart(text[]) from public, anon;
grant execute on function public.admin_save_chart(text[]) to authenticated;

-- 가수 이름을 바꾸면 앨범·곡에 적힌 이름도 함께 바꿉니다.
create function public.admin_rename_artist(old_name text, new_name text, new_data jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare
  rename_list constant text := 'artists';
begin
  if not public.admin_is_admin() then
    raise exception '관리자만 가수를 고칠 수 있습니다.' using errcode = '42501';
  end if;
  update public.catalog_items set id = new_name, data = new_data where kind = 'artist' and id = old_name;
  update public.catalog_items
    set data = jsonb_set(data, array[rename_list], (
      select coalesce(jsonb_agg(case when value = to_jsonb(old_name) then to_jsonb(new_name) else value end), '[]'::jsonb)
      from jsonb_array_elements(data -> rename_list)))
    where kind in ('album', 'track') and data -> rename_list ? old_name;
  update public.catalog_items
    set data = jsonb_set(data, '{featuring}', (
      select coalesce(jsonb_agg(case when value = to_jsonb(old_name) then to_jsonb(new_name) else value end), '[]'::jsonb)
      from jsonb_array_elements(data -> 'featuring')))
    where kind = 'track' and data -> 'featuring' ? old_name;
end $$;
revoke execute on function public.admin_rename_artist(text, text, jsonb) from public, anon;
grant execute on function public.admin_rename_artist(text, text, jsonb) to authenticated;

-- 게시본: 앱이 읽는 catalog.json 모양 그대로. 공개 카탈로그라 누구나 읽을 수 있습니다(배포 워크플로가 공개 키로 읽음).
create table public.catalog_publications (
  id bigint generated always as identity primary key,
  published_at timestamptz not null default now(),
  published_by uuid references auth.users (id) on delete set null,
  catalog jsonb not null check (jsonb_typeof(catalog) = 'object' and octet_length(catalog::text) < 4194304),
  summary jsonb not null default '{}'::jsonb
);
alter table public.catalog_publications enable row level security;
create policy "게시본은 공개" on public.catalog_publications for select to anon, authenticated using (true);

create function public.admin_publish_catalog(catalog jsonb, summary jsonb) returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  new_id bigint;
begin
  if not public.admin_is_admin() then
    raise exception '관리자만 게시할 수 있습니다.' using errcode = '42501';
  end if;
  if catalog ->> 'version' is distinct from '1' or jsonb_typeof(catalog -> 'tracks') <> 'array' then
    raise exception '카탈로그 형식이 올바르지 않습니다.' using errcode = '22023';
  end if;
  insert into public.catalog_publications (published_by, catalog, summary)
    values ((select auth.uid()), catalog, summary) returning id into new_id;
  return new_id;
end $$;
revoke execute on function public.admin_publish_catalog(jsonb, jsonb) from public, anon;
grant execute on function public.admin_publish_catalog(jsonb, jsonb) to authenticated;

-- 사용자와 마지막으로 동기화된 보관함(좋아요·최근 재생·플레이리스트). 관리자만 부를 수 있습니다.
create function public.admin_list_members()
returns table (id uuid, email text, created_at timestamptz, last_sign_in_at timestamptz, synced_at timestamptz, library jsonb)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.admin_is_admin() then
    raise exception '관리자만 사용자 목록을 볼 수 있습니다.' using errcode = '42501';
  end if;
  return query
    select u.id, u.email::text, u.created_at, u.last_sign_in_at, l.updated_at, l.data
    from auth.users u left join public.libraries l on l.user_id = u.id
    order by l.updated_at desc nulls last;
end $$;
revoke execute on function public.admin_list_members() from public, anon;
grant execute on function public.admin_list_members() to authenticated;
