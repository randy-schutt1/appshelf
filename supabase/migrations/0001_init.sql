-- AppShelf MVP — Phase 1 schema
-- Phase 1 reads/writes profiles + apps. Other tables created now to avoid future migrations.

-- ============================================================
-- Tables
-- ============================================================

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text,
  avatar_url text,
  created_at timestamptz default now()
);

create table if not exists apps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  slug text not null,
  description text,
  icon_url text,
  app_url text,
  category text,
  privacy_status text not null default 'unlisted'
    check (privacy_status in ('private','unlisted','shared')),
  github_repo_url text,
  github_branch text,
  vercel_project_id text,
  deployment_status text,
  pwa_theme_color text default '#0a0a0a',
  pwa_background_color text default '#ffffff',
  pwa_display text default 'standalone',
  archived_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (user_id, slug)
);

create index if not exists apps_user_id_idx on apps(user_id);
create index if not exists apps_archived_idx on apps(user_id, archived_at);

create table if not exists deployments (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references apps(id) on delete cascade,
  vercel_deployment_id text,
  status text,
  deployment_url text,
  commit_sha text,
  logs text,
  created_at timestamptz default now()
);

create table if not exists app_specs (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references apps(id) on delete cascade,
  prompt text,
  generated_requirements jsonb,
  generated_stack jsonb,
  generated_files jsonb,
  created_at timestamptz default now()
);

create table if not exists environment_variables (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references apps(id) on delete cascade,
  key text not null,
  encrypted_value text not null,
  environment text not null default 'production',
  created_at timestamptz default now()
);

-- ============================================================
-- updated_at trigger on apps
-- ============================================================

create or replace function set_updated_at() returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists apps_set_updated_at on apps;
create trigger apps_set_updated_at before update on apps
  for each row execute function set_updated_at();

-- ============================================================
-- Auto-create profile on auth.users insert
-- ============================================================

create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email, name)
  values (new.id, new.email, new.raw_user_meta_data->>'name')
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- ============================================================
-- Row Level Security
-- ============================================================

alter table profiles enable row level security;
alter table apps enable row level security;
alter table deployments enable row level security;
alter table app_specs enable row level security;
alter table environment_variables enable row level security;

drop policy if exists "own profile" on profiles;
create policy "own profile" on profiles for all
  using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "own apps" on apps;
create policy "own apps" on apps for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own deployments" on deployments;
create policy "own deployments" on deployments for all
  using (exists (select 1 from apps where apps.id = deployments.app_id and apps.user_id = auth.uid()))
  with check (exists (select 1 from apps where apps.id = deployments.app_id and apps.user_id = auth.uid()));

drop policy if exists "own specs" on app_specs;
create policy "own specs" on app_specs for all
  using (exists (select 1 from apps where apps.id = app_specs.app_id and apps.user_id = auth.uid()))
  with check (exists (select 1 from apps where apps.id = app_specs.app_id and apps.user_id = auth.uid()));

drop policy if exists "own env" on environment_variables;
create policy "own env" on environment_variables for all
  using (exists (select 1 from apps where apps.id = environment_variables.app_id and apps.user_id = auth.uid()))
  with check (exists (select 1 from apps where apps.id = environment_variables.app_id and apps.user_id = auth.uid()));

-- ============================================================
-- Storage bucket for icons
-- ============================================================

insert into storage.buckets (id, name, public)
values ('app-icons', 'app-icons', true)
on conflict (id) do nothing;

drop policy if exists "icon read public" on storage.objects;
create policy "icon read public" on storage.objects for select
  using (bucket_id = 'app-icons');

drop policy if exists "icon upload own" on storage.objects;
create policy "icon upload own" on storage.objects for insert
  with check (bucket_id = 'app-icons' and auth.uid()::text = (storage.foldername(name))[1]);

drop policy if exists "icon update own" on storage.objects;
create policy "icon update own" on storage.objects for update
  using (bucket_id = 'app-icons' and auth.uid()::text = (storage.foldername(name))[1]);

drop policy if exists "icon delete own" on storage.objects;
create policy "icon delete own" on storage.objects for delete
  using (bucket_id = 'app-icons' and auth.uid()::text = (storage.foldername(name))[1]);
