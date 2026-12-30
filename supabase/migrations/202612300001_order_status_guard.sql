-- Enforce a one-way order lifecycle and make stock changes exactly once per valid transition.
-- Stock is deducted only when an owner confirms a pending order.
create or replace function public.sync_order_stock_on_status_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_item record;
  v_allowed boolean := false;
begin
  if old.status is not distinct from new.status then
    return new;
  end if;

  v_allowed := case old.status
    when 'pending' then new.status in ('confirmed', 'cancelled')
    when 'confirmed' then new.status in ('preparing', 'cancelled')
    when 'preparing' then new.status in ('shipped', 'cancelled')
    when 'shipped' then new.status = 'delivered'
    when 'delivered' then false
    when 'cancelled' then false
    else false
  end;

  if not v_allowed then
    raise exception 'تغيير حالة الطلب غير مسموح: % → %', old.status, new.status;
  end if;

  if old.status = 'pending' and new.status = 'confirmed' then
    for v_item in
      select oi.product_id, oi.quantity
      from public.order_items oi
      where oi.order_id = old.id and oi.product_id is not null
      order by oi.product_id
    loop
      update public.products
         set stock_quantity = stock_quantity - v_item.quantity,
             updated_at = pg_catalog.now()
       where id = v_item.product_id
         and is_active = true
         and stock_quantity >= v_item.quantity;
      if not found then
        raise exception 'المخزون غير كافٍ لتأكيد هذا الطلب. لم يتم تأكيد الطلب ولم يتغير المخزون.';
      end if;
    end loop;

  elsif old.status in ('confirmed', 'preparing') and new.status = 'cancelled' then
    for v_item in
      select oi.product_id, oi.quantity
      from public.order_items oi
      where oi.order_id = old.id and oi.product_id is not null
      order by oi.product_id
    loop
      update public.products
         set stock_quantity = stock_quantity + v_item.quantity,
             updated_at = pg_catalog.now()
       where id = v_item.product_id;
    end loop;
  end if;

  return new;
end;
$function$;

revoke all on function public.sync_order_stock_on_status_change() from public, anon, authenticated;
