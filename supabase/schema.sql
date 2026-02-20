create extension if not exists "pgcrypto";

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  created_at timestamptz default now()
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  type text not null,
  created_at timestamptz default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text not null,
  price numeric(10, 2) not null,
  image_url text,
  specs jsonb,
  stock integer default 0,
  created_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  status text not null check (status in ('created', 'paid', 'shipped')),
  total numeric(10, 2) not null,
  created_at timestamptz default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  name text not null,
  price numeric(10, 2) not null,
  quantity integer not null,
  created_at timestamptz default now()
);

create table if not exists price_offers (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  shop_name text not null,
  shop_url text not null,
  price numeric(10, 2) not null,
  currency text default 'EUR',
  last_checked_at timestamptz default now()
);

create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamptz default now()
);

create table if not exists newsletter_campaign_meta (
  id integer primary key,
  sent_count integer not null default 0,
  last_sent_at timestamptz
);

insert into newsletter_campaign_meta (id, sent_count)
values (1, 0)
on conflict (id) do nothing;

create index if not exists idx_products_category on products(category_id);
create index if not exists idx_products_slug on products(slug);
create index if not exists idx_orders_user on orders(user_id);
create index if not exists idx_order_items_order on order_items(order_id);
create index if not exists idx_price_offers_product on price_offers(product_id);
create index if not exists idx_newsletter_email on newsletter_subscribers(email);
