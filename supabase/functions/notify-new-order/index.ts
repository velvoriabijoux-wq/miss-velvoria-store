// Supabase Edge Function: notify-new-order
// Configure TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID as Supabase function secrets.
// Never put either value in the storefront or Git repository.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });

  try {
    const { order_id } = await req.json();
    if (typeof order_id !== "string" || !/^[0-9a-f-]{36}$/i.test(order_id)) {
      return new Response(JSON.stringify({ error: "Invalid order id" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );
    const { data: order, error } = await supabase
      .from("orders")
      .select("id,order_number,customer_name,phone,wilaya,commune,address,customer_note,total_dzd,created_at,telegram_notified_at,order_items(product_name,unit_price_dzd,quantity,line_total_dzd)")
      .eq("id", order_id)
      .maybeSingle();

    if (error || !order) throw new Error("Order not found");
    if (order.telegram_notified_at) {
      return new Response(JSON.stringify({ ok: true, already_notified: true }), { headers: { ...cors, "Content-Type": "application/json" } });
    }

    const token = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const chatId = Deno.env.get("TELEGRAM_CHAT_ID");
    if (!token || !chatId) throw new Error("Telegram secrets are not configured");

    const lines = (order.order_items || []).map((item: any) =>
      "• " + item.product_name + " × " + item.quantity + " — " + item.line_total_dzd + " دج"
    );
    const message = [
      "🛍️ طلب جديد — MISS VELVORIA",
      "رقم الطلب: #" + order.order_number,
      "الاسم: " + order.customer_name,
      "الهاتف: " + order.phone,
      "الولاية: " + order.wilaya,
      "البلدية: " + order.commune,
      "العنوان: " + order.address,
      "",
      "المنتجات:",
      ...lines,
      "",
      "المجموع: " + order.total_dzd + " دج",
      order.customer_note ? "ملاحظة: " + order.customer_note : "",
    ].filter(Boolean).join("\n");

    const telegram = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    });
    const telegramResult = await telegram.json();
    if (!telegram.ok || !telegramResult.ok) throw new Error("Telegram delivery failed");

    await supabase.from("orders").update({ telegram_notified_at: new Date().toISOString() }).eq("id", order_id);
    return new Response(JSON.stringify({ ok: true }), { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (error) {
    console.error("notify-new-order:", error);
    return new Response(JSON.stringify({ error: "Notification could not be sent" }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } });
  }
});
