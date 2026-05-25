-- VibeLink Initial Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  display_name text not null,
  avatar_url text,
  bio text,
  interests text[] default '{}',
  vibe_score integer default 0,
  is_private boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Vibe tokens table
create table public.vibe_tokens (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  token text unique not null,
  public_key text not null,
  expires_at timestamptz not null,
  is_one_time boolean default false,
  used boolean default false,
  created_at timestamptz default now()
);

-- Connections table
create table public.connections (
  id uuid default uuid_generate_v4() primary key,
  from_user_id uuid references public.profiles(id) on delete cascade not null,
  to_user_id uuid references public.profiles(id) on delete cascade not null,
  status text check (status in ('pending', 'accepted', 'blocked')) default 'accepted',
  shared_interests text[] default '{}',
  vibe_score integer default 0,
  connected_at timestamptz default now(),
  unique(from_user_id, to_user_id)
);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.vibe_tokens enable row level security;
alter table public.connections enable row level security;

-- Profiles policies
create policy "Public profiles are viewable by everyone"
  on public.profiles for select using (not is_private);

create policy "Users can view their own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

-- Vibe tokens policies
create policy "Users can manage their own tokens"
  on public.vibe_tokens for all using (auth.uid() = user_id);

create policy "Anyone can read active tokens"
  on public.vibe_tokens for select using (not used and expires_at > now());

-- Connections policies
create policy "Users can see their connections"
  on public.connections for select
  using (auth.uid() = from_user_id or auth.uid() = to_user_id);

create policy "Users can create connections"
  on public.connections for insert with check (auth.uid() = from_user_id);

-- Function: update vibe score
create or replace function calculate_vibe_score(user_id uuid)
returns integer as $$
declare
  score integer;
begin
  select count(*) * 10 into score
  from public.connections
  where (from_user_id = user_id or to_user_id = user_id)
    and status = 'accepted';
  return least(score, 100);
end;
$$ language plpgsql security definer;

-- Indexes
create index idx_vibe_tokens_token on public.vibe_tokens(token);
create index idx_vibe_tokens_user_id on public.vibe_tokens(user_id);
create index idx_connections_from on public.connections(from_user_id);
create index idx_connections_to on public.connections(to_user_id);
