drop function if exists public.claim_initial_admin(text);
create or replace function public.claim_initial_admin(p_code text,p_user_id uuid)
returns boolean language plpgsql security definer set search_path = ''
as $$
begin
  if p_user_id is null then raise exception 'حساب المستخدم غير صالح'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext('miss_velvoria_initial_admin'));
  if exists(select 1 from public.admin_profiles) then raise exception 'تم إعداد حساب الإدارة مسبقاً'; end if;
  if p_code is null or not exists(select 1 from private.admin_bootstrap b where b.code=p_code) then raise exception 'رمز التفعيل غير صحيح'; end if;
  insert into public.admin_profiles(user_id,role) values(p_user_id,'admin');
  delete from private.admin_bootstrap;
  return true;
end;
$$;
revoke all on function public.claim_initial_admin(text,uuid) from public,anon,authenticated;
grant execute on function public.claim_initial_admin(text,uuid) to service_role;