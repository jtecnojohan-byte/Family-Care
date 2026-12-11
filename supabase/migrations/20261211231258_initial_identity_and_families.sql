-- Initial identity and family ownership schema.
-- Applied to the hosted Family Care project as migration
-- 20261211231258_initial_identity_and_families.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 80),
  locale text not null default 'es-CO' check (char_length(locale) between 2 and 20),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.families (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_by uuid not null references auth.users (id) on delete restrict,
  created_at timestamptz not null default now()
);

create table public.family_members (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('owner', 'guardian', 'child')),
  status text not null default 'active' check (status in ('active', 'pending', 'suspended')),
  created_at timestamptz not null default now(),
  constraint family_members_family_user_unique unique (family_id, user_id)
);

create index family_members_user_id_idx on public.family_members (user_id);
create index family_members_family_id_idx on public.family_members (family_id);

alter table public.profiles enable row level security;
alter table public.families enable row level security;
alter table public.family_members enable row level security;

create policy "profiles_select_own"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

create policy "profiles_insert_own"
  on public.profiles for insert to authenticated
  with check ((select auth.uid()) = id);

create policy "profiles_update_own"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "families_select_creator_or_member"
  on public.families for select to authenticated
  using (
    created_by = (select auth.uid())
    or exists (
      select 1 from public.family_members fm
      where fm.family_id = families.id
        and fm.user_id = (select auth.uid())
        and fm.status = 'active'
    )
  );

create policy "families_insert_creator"
  on public.families for insert to authenticated
  with check (created_by = (select auth.uid()));

create policy "families_update_creator"
  on public.families for update to authenticated
  using (created_by = (select auth.uid()))
  with check (created_by = (select auth.uid()));

create policy "family_members_select_own"
  on public.family_members for select to authenticated
  using (user_id = (select auth.uid()));

create policy "family_members_insert_owner_self"
  on public.family_members for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and role = 'owner'
    and status = 'active'
    and exists (
      select 1 from public.families f
      where f.id = family_members.family_id
        and f.created_by = (select auth.uid())
    )
  );

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.families to authenticated;
grant select, insert on public.family_members to authenticated;
