import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const staticOrigins=["https://miss-velvoria-preview.vercel.app",
  "https://miss-velvoria-preview-dshanous-9603.vercel.app","https://miss-velvoria-preview-dshanous-9603.vercel.app","https://miss-velvoria-preview-e3gj8xo9s-dshanous-9603.vercel.app","https://miss-velvoria-preview-git-storefront-final-dshanous-9603.vercel.app","https://miss-velvoria-preview-l51u8vrq2-dshanous-9603.vercel.app"];
const allowedOrigins=new Set([...staticOrigins,...(Deno.env.get("STORE_ALLOWED_ORIGINS")??"").split(",").map(v=>v.trim()).filter(Boolean),Deno.env.get("STORE_ALLOWED_ORIGIN")??""].filter(Boolean));
const headersFor=(origin:string)=>({"Access-Control-Allow-Origin":!origin?"*":allowedOrigins.has(origin)?origin:"null","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin"});
const json=(body:unknown,status=200,origin="")=>new Response(JSON.stringify(body),{status,headers:{...headersFor(origin),"Content-Type":"application/json"}});
const text=(v:unknown,max:number)=>typeof v==="string"?v.trim().slice(0,max):"";
Deno.serve(async(req)=>{
 const origin=req.headers.get("origin")??"";
 if(req.method==="OPTIONS"){if(origin&&!allowedOrigins.has(origin))return new Response("Origin not allowed",{status:403,headers:headersFor(origin)});return new Response("ok",{headers:headersFor(origin)})}
 if(req.method!=="POST")return json({error:"Method not allowed"},405,origin);
 if(!allowedOrigins.has(origin))return json({error:"Origin not allowed"},403,origin);
 if(Number(req.headers.get("content-length")??"0")>16000)return json({error:"Request too large"},413,origin);
 let body:Record<string,unknown>;try{body=await req.json()}catch{return json({error:"Invalid JSON"},400,origin)}
 const customer_name=text(body.customer_name,100),phone=text(body.phone,25),wilaya_code=Number(body.wilaya_code),wilaya_name=text(body.wilaya_name,80),commune=text(body.commune,100),address=text(body.address,300),customer_note=text(body.customer_note,500),language=["ar","fr","en"].includes(String(body.language))?String(body.language):"ar",items=Array.isArray(body.items)?body.items.slice(0,30):[];
 if(customer_name.length<2||! /^[+0-9 ()-]{7,25}$/.test(phone)||!Number.isInteger(wilaya_code)||wilaya_code<1||wilaya_code>69||wilaya_name.length<2||commune.length<2||address.length<5||items.length<1||items.length>30)return json({error:"Please check the required order details."},400,origin);
 const supabaseUrl=Deno.env.get("SUPABASE_URL")??"";let serviceKey=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")??"";const secretKeysRaw=Deno.env.get("SUPABASE_SECRET_KEYS");
 if(secretKeysRaw){try{serviceKey=JSON.parse(secretKeysRaw).default??serviceKey}catch{/* legacy key fallback */}}
 if(!supabaseUrl||!serviceKey)return json({error:"Order service is not configured."},503,origin);
 const admin=createClient(supabaseUrl,serviceKey,{auth:{persistSession:false,autoRefreshToken:false}});
 const normalizedItems=items.map((item:any)=>({product_id:text(item?.product_id,64),quantity:Number(item?.quantity)}));
 if(normalizedItems.some((item)=>! /^[0-9a-f-]{36}$/i.test(item.product_id)||!Number.isInteger(item.quantity)))return json({error:"Invalid products."},400,origin);
 const {data:orderId,error}=await admin.rpc("place_store_order",{p_customer_name:customer_name,p_phone:phone,p_wilaya_code:wilaya_code,p_wilaya_name:wilaya_name,p_commune:commune,p_address:address,p_customer_note:customer_note,p_items:normalizedItems,p_language:language});
 if(error||!orderId)return json({error:error?.message?.includes("المنتج")?error.message:"Could not place this order. Please review availability and try again."},409,origin);
 const {data:order,error:orderReadError}=await admin.from("orders").select("order_number,total_dzd").eq("id",orderId).single();
 if(orderReadError)console.error("Order detail lookup failed",{code:orderReadError.code,message:orderReadError.message});
 const botToken=Deno.env.get("TELEGRAM_BOT_TOKEN")??"",chatId=Deno.env.get("TELEGRAM_CHAT_ID")??"";
 if(!botToken||!chatId){console.error("Telegram notification not configured",{hasToken:Boolean(botToken),hasChatId:Boolean(chatId)});}
 else {
  const message=["🛍️ MISS VELVORIA — New order",order?.order_number?`Order: #${order.order_number}`:`Order ID: ${orderId}`,`Customer: ${customer_name}`,`Phone: ${phone}`,`Wilaya: ${wilaya_name} (${wilaya_code})`,`Commune: ${commune}`,`Address: ${address}`,`Total: ${order?.total_dzd!=null?new Intl.NumberFormat("fr-DZ").format(order.total_dzd)+" DZD":"check admin panel"}`,`Language: ${language}`].join("\n");
  try{
   const tgResponse=await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:chatId,text:message})});
   const tgBody=await tgResponse.json().catch(()=>({}));
   if(!tgResponse.ok||tgBody.ok!==true)console.error("Telegram sendMessage failed",{status:tgResponse.status,error_code:tgBody.error_code,description:tgBody.description});
   else console.log("Telegram notification sent",{order_id:orderId});
  }catch(e){console.error("Telegram request error",String(e));}
 }
 return json({success:true,order_number:order?.order_number??null,total_dzd:order?.total_dzd??null},201,origin);
});
