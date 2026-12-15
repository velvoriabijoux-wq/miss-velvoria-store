drop function if exists public.place_store_order(text,text,smallint,text,text,text,text,jsonb);
create or replace function public.place_store_order(
  p_customer_name text,p_phone text,p_wilaya_code smallint,p_wilaya_name text,
  p_commune text,p_address text,p_customer_note text,p_items jsonb,p_language text
) returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  v_order_id uuid := pg_catalog.gen_random_uuid();
  v_item jsonb;
  v_product public.products%rowtype;
  v_qty integer;
  v_total integer := 0;
  v_delivery integer := 0;
begin
  if pg_catalog.length(pg_catalog.btrim(coalesce(p_customer_name,''))) < 2
     or pg_catalog.length(pg_catalog.btrim(coalesce(p_phone,''))) < 7
     or p_wilaya_code not between 1 and 69
     or pg_catalog.length(pg_catalog.btrim(coalesce(p_wilaya_name,''))) < 2
     or pg_catalog.length(pg_catalog.btrim(coalesce(p_commune,''))) < 2
     or pg_catalog.length(pg_catalog.btrim(coalesce(p_address,''))) < 5
     or p_language not in ('ar','fr','en')
     or pg_catalog.jsonb_typeof(p_items) <> 'array'
     or pg_catalog.jsonb_array_length(p_items)=0
     or pg_catalog.jsonb_array_length(p_items)>30 then
    raise exception 'بيانات الطلب غير مكتملة أو غير صالحة';
  end if;
  for v_item in select value from pg_catalog.jsonb_array_elements(p_items) loop
    v_qty := (v_item->>'quantity')::integer;
    if v_qty < 1 or v_qty > 20 then raise exception 'كمية غير صالحة'; end if;
    select * into v_product from public.products where id=(v_item->>'product_id')::uuid and is_active=true for update;
    if not found or v_product.stock_quantity < v_qty or v_product.price_dzd is null then raise exception 'المنتج غير متوفر أو لم يُحدد سعره بعد'; end if;
    v_total := v_total + v_product.price_dzd*v_qty;
    if v_total > 2000000000 then raise exception 'قيمة الطلب غير صالحة'; end if;
  end loop;
  select coalesce(s.delivery_fee_default_dzd,0) into v_delivery from public.store_settings s where s.id=true;
  v_delivery := coalesce(v_delivery,0);
  insert into public.orders(id,customer_name,phone,wilaya_code,wilaya_name,commune,address,customer_note,language,subtotal_dzd,delivery_fee_dzd,total_dzd,payment_method)
  values(v_order_id,pg_catalog.btrim(p_customer_name),pg_catalog.btrim(p_phone),p_wilaya_code,pg_catalog.btrim(p_wilaya_name),pg_catalog.btrim(p_commune),pg_catalog.btrim(p_address),coalesce(p_customer_note,''),p_language,v_total,v_delivery,v_total+v_delivery,'cash_on_delivery');
  for v_item in select value from pg_catalog.jsonb_array_elements(p_items) loop
    v_qty := (v_item->>'quantity')::integer;
    update public.products set stock_quantity=stock_quantity-v_qty,updated_at=now() where id=(v_item->>'product_id')::uuid and stock_quantity>=v_qty returning * into v_product;
    if not found then raise exception 'تغير المخزون. يرجى إعادة المحاولة'; end if;
    insert into public.order_items(order_id,product_id,product_name_snapshot,sku_snapshot,unit_price_dzd,quantity,line_total_dzd)
    values(v_order_id,v_product.id,coalesce(nullif(v_product.name_fr,''),nullif(v_product.name_ar,''),'MISS VELVORIA item'),v_product.sku,v_product.price_dzd,v_qty,v_product.price_dzd*v_qty);
  end loop;
  return v_order_id;
end;
$$;
revoke all on function public.place_store_order(text,text,smallint,text,text,text,text,jsonb,text) from public,anon,authenticated;
grant execute on function public.place_store_order(text,text,smallint,text,text,text,text,jsonb,text) to service_role;