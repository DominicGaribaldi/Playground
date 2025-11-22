-- Supabase schema placeholder for creative commerce
create table if not exists creators (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  bio text,
  avatar_url text,
  links jsonb default '[]'::jsonb,
  inserted_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists assets (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references creators(id),
  title text not null,
  description text,
  price numeric not null,
  currency text not null,
  media_type text not null,
  preview_url text not null,
  inserted_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists tags (
  id uuid primary key default gen_random_uuid(),
  name text unique not null
);

create table if not exists asset_tags (
  asset_id uuid references assets(id),
  tag_id uuid references tags(id),
  primary key (asset_id, tag_id)
);

create table if not exists carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  currency text not null default 'USD',
  inserted_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid references carts(id),
  asset_id uuid references assets(id),
  quantity integer not null default 1,
  inserted_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  total numeric not null,
  currency text not null,
  inserted_at timestamptz default now()
);

-- RLS placeholders
alter table carts enable row level security;
alter table cart_items enable row level security;
alter table orders enable row level security;
