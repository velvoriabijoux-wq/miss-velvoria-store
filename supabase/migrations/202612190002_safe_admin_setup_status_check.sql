create or replace function public.is_admin_setup_complete()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists(select 1 from public.admin_profiles);
$function$;

revoke all on function public.is_admin_setup_complete() from public;
grant execute on function public.is_admin_setup_complete() to anon, authenticated;
