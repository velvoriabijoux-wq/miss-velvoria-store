-- MISS VELVORIA store schema
create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name_ar text not null,
  name_fr text,
  name_en text,
  description_ar text,
  description_fr text,
  description_en text,
  price_dzd integer not null check (price_dzd >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  image_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number bigint generated always as identity unique,
  customer_name text not null,
  phone text not null,
  wilaya text not null,
  commune text not null,
  address text not null,
  customer_note text,
  payment_method text not null default 'cash_on_delivery' check (payment_method = 'cash_on_delivery'),
  status text not null default 'new' check (status in ('new','confirmed','preparing','shipped','delivered','cancelled')),
  total_dzd integer not null check (total_dzd >= 0),
  telegram_notified_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  unit_price_dzd integer not null check (unit_price_dzd >= 0),
  quantity integer not null check (quantity > 0),
  line_total_dzd integer not null check (line_total_dzd >= 0)
);

alter table public.products enable row level security;
alter table public.admin_users enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products" on public.products for select using (is_active = true or exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products for all using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins view admin list" on public.admin_users;
create policy "Admins view admin list" on public.admin_users for select using (user_id = auth.uid());

drop policy if exists "Admins manage orders" on public.orders;
create policy "Admins manage orders" on public.orders for all using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
drop policy if exists "Admins view order items" on public.order_items;
create policy "Admins view order items" on public.order_items for select using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

create or replace function public.place_store_order(
  p_customer_name text,
  p_phone text,
  p_wilaya text,
  p_commune text,
  p_address text,
  p_customer_note text,
  p_items jsonb
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid := gen_random_uuid();
  v_item jsonb;
  v_product public.products%rowtype;
  v_qty integer;
  v_total integer := 0;
begin
  if length(trim(coalesce(p_customer_name,''))) < 2
     or length(trim(coalesce(p_phone,''))) < 8
     or length(trim(coalesce(p_wilaya,''))) < 2
     or length(trim(coalesce(p_commune,''))) < 2
     or length(trim(coalesce(p_address,''))) < 5
     or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) = 0
     or jsonb_array_length(p_items) > 30 then
    raise exception 'بيانات الطلب غير مكتملة أو غير صالحة';
  end if;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_qty := greatest(0, least(99, (v_item->>'quantity')::integer));
    if v_qty < 1 then raise exception 'كمية غير صالحة'; end if;
    select * into v_product from public.products
      where id = (v_item->>'product_id')::uuid and is_active = true
      for update;
    if not found then raise exception 'أحد المنتجات لم يعد متاحاً'; end if;
    if v_product.stock_quantity < v_qty then
      raise exception 'الكمية المطلوبة غير متوفرة للمنتج: %', v_product.name_ar;
    end if;
    v_total := v_total + (v_product.price_dzd * v_qty);
  end loop;

  insert into public.orders(id, customer_name, phone, wilaya, commune, address, customer_note, total_dzd)
  values (v_order_id, trim(p_customer_name), trim(p_phone), trim(p_wilaya), trim(p_commune), trim(p_address), nullif(trim(coalesce(p_customer_note,'')),''), v_total);

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_qty := (v_item->>'quantity')::integer;
    update public.products set stock_quantity = stock_quantity - v_qty, updated_at = now()
      where id = (v_item->>'product_id')::uuid and stock_quantity >= v_qty
      returning * into v_product;
    if not found then raise exception 'تغير المخزون. يرجى إعادة المحاولة'; end if;
    insert into public.order_items(order_id, product_id, product_name, unit_price_dzd, quantity, line_total_dzd)
    values (v_order_id, v_product.id, v_product.name_ar, v_product.price_dzd, v_qty, v_product.price_dzd * v_qty);
  end loop;
  return v_order_id;
end;
$$;

revoke all on function public.place_store_order(text,text,text,text,text,text,jsonb) from public;
grant execute on function public.place_store_order(text,text,text,text,text,text,jsonb) to anon, authenticated;
