alter table public.store_settings
  add column if not exists logo_url text,
  add column if not exists hero_image_url text,
  add column if not exists category_image_one_url text,
  add column if not exists category_image_two_url text,
  add column if not exists story_image_url text,
  add column if not exists heading_font text not null default 'Playfair Display',
  add column if not exists body_font text not null default 'DM Sans';

create policy "Store admins upload storefront assets"
on storage.objects for insert to authenticated
with check (bucket_id = 'velvoria-products' and (storage.foldername(name))[1] = 'storefront'
and exists (select 1 from public.admin_profiles a where a.user_id = (select auth.uid())));

create policy "Store admins update storefront assets"
on storage.objects for update to authenticated
using (bucket_id = 'velvoria-products' and (storage.foldername(name))[1] = 'storefront'
and exists (select 1 from public.admin_profiles a where a.user_id = (select auth.uid())))
with check (bucket_id = 'velvoria-products' and (storage.foldername(name))[1] = 'storefront'
and exists (select 1 from public.admin_profiles a where a.user_id = (select auth.uid())));

create policy "Store admins delete storefront assets"
on storage.objects for delete to authenticated
using (bucket_id = 'velvoria-products' and (storage.foldername(name))[1] = 'storefront'
and exists (select 1 from public.admin_profiles a where a.user_id = (select auth.uid())));
