import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("STORE_ALLOWED_ORIGIN") ?? "",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const text = (v: unknown, max: number) => typeof v === "string" ? v.trim().slice(0, max) : "";

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const allowed = Deno.env.get("STORE_ALLOWED_ORIGIN") ?? "";
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (!allowed || origin !== allowed) return json({ error: "Origin not allowed" }, 403);

  const contentLength = Number(req.headers.get("content-length") ?? "0");
  if (contentLength > 16000) return json({ error: "Request too large" }, 413);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400); }

  const customer_name = text(body.customer_name, 100);
  const phone = text(body.phone, 25);
  const wilaya_code = Number(body.wilaya_code);
  const wilaya_name = text(body.wilaya_name, 80);
  const commune = text(body.commune, 100);
  const address = text(body.address, 300);
  const customer_note = text(body.customer_note, 500);
  const language = ["ar", "fr", "en"].includes(String(body.language)) ? String(body.language) : "ar";
  const items = Array.isArray(body.items) ? body.items.slice(0, 30) : [];

  if (customer_name.length < 2 || !/^[+0-9 ()-]{7,25}$/.test(phone) ||
      !Number.isInteger(wilaya_code) || wilaya_code < 1 || wilaya_code > 69 ||
      wilaya_name.length < 2 || commune.length < 2 || address.length < 5 ||
      items.length < 1 || items.length > 30) {
    return json({ error: "Please check the required order details." }, 400);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  // Supabase injects project secret keys into Edge Functions. Prefer the current key format;
  // retain the legacy variable as a fallback for projects that still expose it.
  let serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (secretKeysRaw) {
    try { serviceKey = JSON.parse(secretKeysRaw).default ?? serviceKey; } catch { /* use legacy key if present */ }
  }
  if (!supabaseUrl || !serviceKey) return json({ error: "Order service is not configured." }, 503);

  const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const ids = [...new Set(items.map((item: any) => text(item?.product_id, 64)).filter(Boolean))];
  if (ids.length !== items.length) return json({ error: "Invalid products." }, 400);

  const { data: products, error: productError } = await admin
    .from("products").select("id,name_ar,name_fr,name_en,sku,price_dzd,stock_quantity,is_active")
    .in("id", ids);
  if (productError || !products || products.length !== ids.length) return json({ error: "One or more products are unavailable." }, 400);

  const lines = [];
  let subtotal = 0;
  for (const item of items as any[]) {
    const product = products.find((p: any) => p.id === item.product_id);
    const quantity = Number(item.quantity);
    if (!product || !product.is_active || !Number.isInteger(quantity) || quantity < 1 || quantity > 20 || product.stock_quantity < quantity) {
      return json({ error: "A selected item is unavailable or has insufficient stock." }, 409);
    }
    const lineTotal = product.price_dzd * quantity;
    subtotal += lineTotal;
    if (!Number.isSafeInteger(subtotal)) return json({ error: "Order total is invalid." }, 400);
    lines.push({
      product_id: product.id,
      product_name_snapshot: product.name_ar || product.name_fr || product.name_en,
      sku_snapshot: product.sku,
      unit_price_dzd: product.price_dzd,
      quantity,
      line_total_dzd: lineTotal,
    });
  }

  const { data: settings } = await admin.from("store_settings").select("delivery_fee_default_dzd").eq("id", true).single();
  const delivery = Number(settings?.delivery_fee_default_dzd ?? 0);
  const total = subtotal + delivery;

  const { data: order, error: orderError } = await admin.from("orders").insert({
    customer_name, phone, wilaya_code, wilaya_name, commune, address, customer_note,
    language, payment_method: "cash_on_delivery", subtotal_dzd: subtotal,
    delivery_fee_dzd: delivery, total_dzd: total,
  }).select("id,order_number").single();
  if (orderError || !order) return json({ error: "Could not save the order. Please try again." }, 500);

  const { error: lineError } = await admin.from("order_items").insert(lines.map((line) => ({ ...line, order_id: order.id })));
  if (lineError) {
    await admin.from("orders").delete().eq("id", order.id);
    return json({ error: "Could not save the order items. Please try again." }, 500);
  }

  return json({ success: true, order_number: order.order_number, total_dzd: total }, 201);
});