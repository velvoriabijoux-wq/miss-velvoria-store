-- MISS VELVORIA: initial production-minded schema.
-- Orders are created only through the server-side Edge Function; customers never write tables directly.
create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name_ar text not null,
  name_fr text not null,
  name_en text not null,
  slug text not null unique,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name_ar text not null,
  name_fr text not null,
  name_en text not null,
  slug text not null unique,
  description_ar text not null default '',
  description_fr text not null default '',
  description_en text not null default '',
  price_dzd integer not null check (price_dzd >= 0),
  compare_at_price_dzd integer check (compare_at_price_dzd is null or compare_at_price_dzd >= price_dzd),
  sku text unique,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_active boolean not null default false,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  alt_ar text not null default '',
  alt_fr text not null default '',
  alt_en text not null default '',
  sort_order integer not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  unique(product_id, storage_path)
);

create table if not exists public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin','manager')),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number bigint generated always as identity unique,
  customer_name text not null check (char_length(customer_name) between 2 and 100),
  phone text not null check (char_length(phone) between 7 and 25),
  wilaya_code smallint not null check (wilaya_code between 1 and 69),
  wilaya_name text not null,
  commune text not null check (char_length(commune) between 2 and 100),
  address text not null check (char_length(address) between 5 and 300),
  customer_note text not null default '' check (char_length(customer_note) <= 500),
  language text not null default 'ar' check (language in ('ar','fr','en')),
  status text not null default 'pending' check (status in ('pending','confirmed','preparing','shipped','delivered','cancelled')),
  payment_method text not null default 'cash_on_delivery' check (payment_method in ('cash_on_delivery','hand_to_hand')),
  subtotal_dzd integer not null check (subtotal_dzd >= 0),
  delivery_fee_dzd integer not null default 0 check (delivery_fee_dzd >= 0),
  total_dzd integer not null check (total_dzd = subtotal_dzd + delivery_fee_dzd),
  admin_note text not null default '' check (char_length(admin_note) <= 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name_snapshot text not null,
  sku_snapshot text,
  unit_price_dzd integer not null check (unit_price_dzd >= 0),
  quantity integer not null check (quantity between 1 and 20),
  line_total_dzd integer not null check (line_total_dzd = unit_price_dzd * quantity)
);

create table if not exists public.store_settings (
  id boolean primary key default true check (id),
  store_name text not null default 'MISS VELVORIA',
  currency text not null default 'DZD' check (currency = 'DZD'),
  delivery_fee_default_dzd integer not null default 0 check (delivery_fee_default_dzd >= 0),
  whatsapp_number text,
  instagram_url text,
  announcement_ar text not null default '',
  announcement_fr text not null default '',
  announcement_en text not null default '',
  updated_at timestamptz not null default now()
);
insert into public.store_settings(id) values (true) on conflict (id) do nothing;

create index if not exists products_public_listing_idx on public.products(is_active, sort_order) where is_active = true;
create index if not exists products_category_idx on public.products(category_id);
create index if not exists product_images_product_idx on public.product_images(product_id, sort_order);
create index if not exists orders_created_idx on public.orders(created_at desc);
create index if not exists orders_status_idx on public.orders(status, created_at desc);
create index if not exists order_items_order_idx on public.order_items(order_id);

drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at before update on public.products for each row execute function public.set_updated_at();
drop trigger if exists categories_updated_at on public.categories;
create trigger categories_updated_at before update on public.categories for each row execute function public.set_updated_at();
drop trigger if exists orders_updated_at on public.orders;
create trigger orders_updated_at before update on public.orders for each row execute function public.set_updated_at();
drop trigger if exists settings_updated_at on public.store_settings;
create trigger settings_updated_at before update on public.store_settings for each row execute function public.set_updated_at();

-- Defense in depth: no direct customer writes to catalogue, orders, or settings.
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.admin_profiles enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.store_settings enable row level security;

revoke all on public.categories, public.products, public.product_images, public.admin_profiles, public.orders, public.order_items, public.store_settings from anon, authenticated;
grant select on public.categories, public.products, public.product_images, public.store_settings to anon, authenticated;
grant select, insert, update, delete on public.categories, public.products, public.product_images, public.admin_profiles, public.orders, public.order_items, public.store_settings to authenticated;

create policy "Public sees active categories" on public.categories for select to anon, authenticated using (is_active = true);
create policy "Public sees active products" on public.products for select to anon, authenticated using (is_active = true);
create policy "Public sees images of active products" on public.product_images for select to anon, authenticated using (
  exists (select 1 from public.products p where p.id = product_id and p.is_active = true)
);
create policy "Public reads public store settings" on public.store_settings for select to anon, authenticated using (id = true);

-- Admin check uses a private table; only trusted server-side/admin-authenticated sessions can manage store data.
create policy "Admins read own admin profile" on public.admin_profiles for select to authenticated using (user_id = (select auth.uid()));
create policy "Admins manage categories" on public.categories for all to authenticated using (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
) with check (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
);
create policy "Admins manage products" on public.products for all to authenticated using (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
) with check (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
);
create policy "Admins manage product images" on public.product_images for all to authenticated using (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
) with check (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
);
create policy "Admins manage orders" on public.orders for all to authenticated using (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
) with check (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
);
create policy "Admins manage order items" on public.order_items for all to authenticated using (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
) with check (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
);
create policy "Admins manage store settings" on public.store_settings for all to authenticated using (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
) with check (
  exists(select 1 from public.admin_profiles a where a.user_id = (select auth.uid()))
);

-- No policy permits anonymous order insertion. Orders must pass through the validated Edge Function.
