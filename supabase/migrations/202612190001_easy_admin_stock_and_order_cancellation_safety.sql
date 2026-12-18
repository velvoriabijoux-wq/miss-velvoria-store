create index if not exists order_items_product_id_idx on public.order_items(product_id);

create or replace function public.sync_order_stock_on_status_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_item record;
begin
  if old.status = new.status then
    return new;
  end if;

  if new.status = 'cancelled' and old.status <> 'cancelled' then
    if old.status in ('shipped', 'delivered') then
      raise exception 'لا يمكن إلغاء طلب تم شحنه أو تسليمه';
    end if;

    update public.products p
       set stock_quantity = p.stock_quantity + oi.quantity,
           updated_at = pg_catalog.now()
      from public.order_items oi
     where oi.order_id = old.id
       and oi.product_id = p.id;

  elsif old.status = 'cancelled' and new.status <> 'cancelled' then
    for v_item in
      select oi.product_id, oi.quantity
        from public.order_items oi
       where oi.order_id = old.id
         and oi.product_id is not null
    loop
      update public.products
         set stock_quantity = stock_quantity - v_item.quantity,
             updated_at = pg_catalog.now()
       where id = v_item.product_id
         and stock_quantity >= v_item.quantity;
      if not found then
        raise exception 'المخزون الحالي لا يكفي لإعادة تفعيل هذا الطلب';
      end if;
    end loop;
  end if;

  return new;
end;
$function$;

drop trigger if exists orders_sync_stock_status on public.orders;
create trigger orders_sync_stock_status
before update of status on public.orders
for each row
execute function public.sync_order_stock_on_status_change();

revoke all on function public.sync_order_stock_on_status_change() from public, anon, authenticated;
