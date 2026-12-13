-- Run with: supabase test db
begin;
select plan(8);

select has_table('public', 'orders', 'orders table exists');
select has_table('public', 'products', 'products table exists');
select ok((select relrowsecurity from pg_class where oid = 'public.orders'::regclass), 'orders has RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'public.products'::regclass), 'products has RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'public.admin_profiles'::regclass), 'admin_profiles has RLS enabled');
select ok(not has_table_privilege('anon', 'public.orders', 'INSERT'), 'anonymous visitors cannot insert orders directly');
select ok(not has_table_privilege('anon', 'public.products', 'UPDATE'), 'anonymous visitors cannot edit products');
select ok(not has_table_privilege('anon', 'public.store_settings', 'UPDATE'), 'anonymous visitors cannot edit settings');

select * from finish();
rollback;
