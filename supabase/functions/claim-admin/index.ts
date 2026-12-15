import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const allowedOrigins=new Set(["https://miss-velvoria-preview.vercel.app","https://miss-velvoria-preview-dshanous-9603.vercel.app"]);
const cors=(origin:string)=>({"Access-Control-Allow-Origin":allowedOrigins.has(origin)?origin:"null","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin"});
const reply=(body:unknown,status:number,origin:string)=>new Response(JSON.stringify(body),{status,headers:{...cors(origin),"Content-Type":"application/json"}});
Deno.serve(async(req)=>{
 const origin=req.headers.get("origin")??"";
 if(req.method==="OPTIONS")return allowedOrigins.has(origin)?new Response("ok",{headers:cors(origin)}):reply({error:"Origin not allowed"},403,origin);
 if(req.method!=="POST")return reply({error:"Method not allowed"},405,origin);
 if(!allowedOrigins.has(origin))return reply({error:"Origin not allowed"},403,origin);
 const accessToken=(req.headers.get("authorization")??"").replace(/^Bearer\\s+/i,"");
 if(!accessToken)return reply({error:"Authentication required."},401,origin);
 let body:any;try{body=await req.json()}catch{return reply({error:"Invalid request."},400,origin)}
 const code=typeof body?.code==="string"?body.code.trim():"";
 if(code.length<20||code.length>128)return reply({error:"رمز التفعيل غير صحيح"},400,origin);
 const url=Deno.env.get("SUPABASE_URL")??"";
 let serviceKey=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")??"";
 const raw=Deno.env.get("SUPABASE_SECRET_KEYS");if(raw){try{serviceKey=JSON.parse(raw).default??serviceKey}catch{/* fallback */}}
 if(!url||!serviceKey)return reply({error:"Admin setup is not configured."},503,origin);
 const admin=createClient(url,serviceKey,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:{user},error:userError}=await admin.auth.getUser(accessToken);
 if(userError||!user)return reply({error:"Session expired. Sign in again."},401,origin);
 const {data,error}=await admin.rpc("claim_initial_admin",{p_code:code,p_user_id:user.id});
 if(error||!data)return reply({error:error?.message??"Could not activate administrator."},409,origin);
 return reply({success:true},200,origin);
});