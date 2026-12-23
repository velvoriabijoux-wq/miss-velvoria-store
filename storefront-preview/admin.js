import { db } from "./config.js";
const $=s=>document.querySelector(s), esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const BUCKET="velvoria-products";
const ADMIN_REDIRECT="https://miss-velvoria-restored-preview.vercel.app/admin.html";
let mode="login",allProducts=[];
const statuses={pending:"جديد",confirmed:"مؤكد",preparing:"قيد التحضير",shipped:"تم الشحن",delivered:"تم التسليم",cancelled:"ملغى"};
const money=n=>new Intl.NumberFormat("fr-DZ").format(Number(n)||0)+" دج";
function msg(id,text,error=false){const el=$(id);el.textContent=text||"";el.style.color=error?"#9b2838":"#4b1723"}
function setMode(next){mode=next;document.querySelectorAll("[data-auth]").forEach(b=>b.classList.toggle("active",b.dataset.auth===next));$("#bootstrapField").classList.toggle("hidden",next!=="signup");$("#authSubmit").textContent=next==="signup"?"إنشاء حساب الإدارة":"دخول إلى الإدارة";msg("#authMessage","")}
document.querySelectorAll("[data-auth]").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.auth)));
const passwordInput=$("#adminPassword"),passwordToggle=$("#togglePassword");
passwordToggle?.addEventListener("click",()=>{const reveal=passwordInput.type==="password";passwordInput.type=reveal?"text":"password";passwordToggle.textContent=reveal?"إخفاء":"إظهار";passwordToggle.setAttribute("aria-label",reveal?"إخفاء كلمة السر":"إظهار كلمة السر")});

async function checkAdmin(){const {data:{user}}=await db.auth.getUser();if(!user)return false;const {data,error}=await db.from("admin_profiles").select("role").eq("user_id",user.id).maybeSingle();if(error||!data)return false;$("#adminEmail").textContent=user.email||"";$("#authCard").classList.add("hidden");$("#dashboard").classList.remove("hidden");await loadDashboard();return true}
async function claimAdmin(code){const {data,error}=await db.functions.invoke("claim-admin",{body:{code}});if(error||!data?.success){msg("#authMessage",data?.error||error?.message||"تعذر تفعيل الإدارة.",true);return false}return await checkAdmin()}
$("#authForm").addEventListener("submit",async e=>{e.preventDefault();const btn=$("#authSubmit");btn.disabled=true;msg("#authMessage","جارٍ التحقق...");const fd=new FormData(e.currentTarget),email=String(fd.get("email")).trim(),password=String(fd.get("password")),code=String(fd.get("bootstrap_code")||"").trim();try{const {data:{session}}=await db.auth.getSession();if(session){const isAdmin=await checkAdmin();if(isAdmin)return;if(code){await claimAdmin(code)}else{$("#bootstrapField").classList.remove("hidden");$("#authSubmit").textContent="تفعيل حساب الإدارة";msg("#authMessage","تم تسجيل الدخول. إذا كان هذا أول إعداد للإدارة، أدخلي رمز التفعيل الأولي.",true)}return}
if(mode==="signup"){const {data,error}=await db.auth.signUp({email,password,options:{emailRedirectTo:ADMIN_REDIRECT}});if(error)throw error;if(data.session){if(code)await claimAdmin(code);else msg("#authMessage","الحساب أُنشئ. أدخلي رمز التفعيل.",true)}else msg("#authMessage","أُرسل رابط تأكيد إلى بريدك. أكّدي الحساب ثم سجّلي الدخول وأدخلي رمز التفعيل.")}
else{const {error}=await db.auth.signInWithPassword({email,password});if(error)throw error;const ok=await checkAdmin();if(!ok){$("#bootstrapField").classList.remove("hidden");$("#authSubmit").textContent="تفعيل حساب الإدارة";msg("#authMessage","تم تسجيل الدخول. أدخلي رمز التفعيل الأولي لربط هذا الحساب بالإدارة.",true)}}}catch(err){msg("#authMessage",err.message||"تعذر إتمام العملية.",true)}finally{btn.disabled=false}});
$("#resendConfirmation").onclick=async()=>{const email=$("#authForm").elements.email.value.trim();if(!email){msg("#authMessage","أدخلي نفس البريد الإلكتروني الذي استعملتِه عند إنشاء الحساب.",true);return}const btn=$("#resendConfirmation");btn.disabled=true;msg("#authMessage","جارٍ إرسال رابط التأكيد...");try{const {error}=await db.auth.resend({type:"signup",email,options:{emailRedirectTo:ADMIN_REDIRECT}});msg("#authMessage",error?error.message:"إذا كان الحساب ينتظر التأكيد، سيصلك رابط جديد. تفقدي البريد الوارد والرسائل غير المرغوب فيها.",!!error)}catch(err){msg("#authMessage",err.message||"تعذر إرسال رابط التأكيد.",true)}finally{btn.disabled=false}};
$("#forgotPassword").onclick=async()=>{const email=$("#authForm").elements.email.value.trim();if(!email){msg("#authMessage","أدخلي البريد الإلكتروني أولاً.",true);return}const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:ADMIN_REDIRECT});msg("#authMessage",error?error.message:"إذا كان البريد مسجلاً، سيصلك رابط إعادة تعيين كلمة السر.",!!error)};
$("#logout").onclick=async()=>{await db.auth.signOut();location.reload()};
async function loadDashboard(){await Promise.all([loadProducts(),loadOrders(),loadSettings()])}
function imageUrl(p){if(p.image_url)return p.image_url;const im=(p.product_images||[]).find(x=>x.is_primary)||(p.product_images||[])[0];return im?db.storage.from(BUCKET).getPublicUrl(im.storage_path).data.publicUrl:""}
async function loadProducts(){const {data,error}=await db.from("products").select("*,product_images(id,storage_path,is_primary,sort_order)").order("sort_order");if(error){msg("#productMessage",error.message,true);return}allProducts=data||[];$("#statProducts").textContent=allProducts.length;$("#statOut").textContent=allProducts.filter(p=>Number(p.stock_quantity)===0).length;$("#adminProductList").innerHTML=allProducts.length?allProducts.map(p=>'<article class="admin-product"><img src="'+esc(imageUrl(p))+'" alt="" onerror="this.style.opacity=.15"><div><strong>'+esc(p.name_ar||p.name_fr)+'</strong><small>'+(p.price_dzd===null?"السعر غير محدد":money(p.price_dzd))+' · المخزون: '+p.stock_quantity+' · '+(p.is_active?"ظاهر":"مخفي")+'</small></div><button type="button" data-edit-product="'+p.id+'">تعديل</button><button type="button" data-delete-product="'+p.id+'">حذف</button></article>').join(""):'<p class="muted">لا توجد منتجات.</p>'}
$("#adminProductList").addEventListener("click",async e=>{const d=e.target.closest("[data-delete-product]");if(d){const p=allProducts.find(x=>x.id===d.dataset.deleteProduct);if(!p||!confirm("حذف هذا المنتج نهائياً؟"))return;d.disabled=true;const {error}=await db.from("products").delete().eq("id",p.id);if(error){alert(error.message);d.disabled=false}else{resetProduct();await loadProducts()}return}const b=e.target.closest("[data-edit-product]");if(b)editProduct(b.dataset.editProduct)});
function editProduct(id){const p=allProducts.find(x=>x.id===id);if(!p)return;const f=$("#productForm");f.elements.id.value=p.id;["name_ar","name_fr","name_en","slug","category_label","price_dzd","compare_at_price_dzd","stock_quantity","description_ar","description_fr","description_en"].forEach(k=>f.elements[k].value=p[k]??"");f.elements.is_active.checked=p.is_active;f.elements.is_featured.checked=p.is_featured;$("#productFormTitle").textContent="تعديل المنتج";$("#imagePreview").innerHTML=(p.product_images||[]).map(im=>'<img src="'+esc(db.storage.from(BUCKET).getPublicUrl(im.storage_path).data.publicUrl)+'" alt="">').join("");f.scrollIntoView({behavior:"smooth",block:"start"})}
async function uniqueProductSlug(raw,id=""){
const base=String(raw||"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"produit";
let candidate=base,n=2;
while(true){let q=db.from("products").select("id").eq("slug",candidate).limit(1);if(id)q=q.neq("id",id);const {data,error}=await q;if(error)throw error;if(!data?.length)return candidate;candidate=base+"-"+n++}
}
function resetProduct(){const f=$("#productForm");f.reset();f.elements.id.value="";f.elements.stock_quantity.value="0";f.elements.is_active.checked=true;$("#productFormTitle").textContent="إضافة منتج";$("#imagePreview").innerHTML="";msg("#productMessage","")}
$("#newProduct").onclick=resetProduct;$("#resetProduct").onclick=resetProduct;
$("#productForm").elements.photos.addEventListener("change",e=>{$("#imagePreview").innerHTML=Array.from(e.target.files||[]).map(file=>'<img src="'+URL.createObjectURL(file)+'" alt="">').join("")});
$("#productForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const btn=$("#saveProduct"),f=e.currentTarget,fd=new FormData(f);
 btn.disabled=true;
 msg("#productMessage","جارٍ حفظ المنتج...");
 const id=String(fd.get("id")||"");
 try{
  const requestedSlug=String(fd.get("slug")||fd.get("name_fr")||fd.get("name_ar")||"produit");
  const safeSlug=await uniqueProductSlug(requestedSlug,id);
  const payload={
   name_ar:String(fd.get("name_ar")||"").trim(),
   name_fr:String(fd.get("name_fr")||"").trim(),
   name_en:String(fd.get("name_en")||"").trim(),
   slug:safeSlug,
   category_label:fd.get("category_label"),
   price_dzd:fd.get("price_dzd")===""?null:Number(fd.get("price_dzd")),
   compare_at_price_dzd:fd.get("compare_at_price_dzd")===""?null:Number(fd.get("compare_at_price_dzd")),
   stock_quantity:Number(fd.get("stock_quantity")),
   description_ar:fd.get("description_ar")||"",
   description_fr:fd.get("description_fr")||"",
   description_en:fd.get("description_en")||"",
   is_active:f.elements.is_active.checked,
   is_featured:f.elements.is_featured.checked,
   updated_at:new Date().toISOString()
  };
  let pid=id;
  if(id){
   const {error}=await db.from("products").update(payload).eq("id",id);
   if(error)throw error;
  }else{
   const {data,error}=await db.from("products").insert({...payload,sort_order:allProducts.length+1}).select("id").single();
   if(error)throw error;
   pid=data.id;
  }
  const photos=Array.from(f.elements.photos.files||[]);
  let primary=null;
  for(let i=0;i<photos.length;i++){
   const file=photos[i];
   if(!file.type.startsWith("image/"))continue;
   const safe=file.name.replace(/[^a-zA-Z0-9._-]/g,"-").slice(-70);
   const path="products/"+pid+"/"+crypto.randomUUID()+"-"+safe;
   const {error:upErr}=await db.storage.from(BUCKET).upload(path,file,{contentType:file.type,upsert:false});
   if(upErr)throw upErr;
   const {data:pub}=db.storage.from(BUCKET).getPublicUrl(path);
   if(!primary)primary=pub.publicUrl;
   const {error:imErr}=await db.from("product_images").insert({
    product_id:pid,storage_path:path,alt_ar:payload.name_ar,alt_fr:payload.name_fr,alt_en:payload.name_en,sort_order:i,is_primary:i===0
   });
   if(imErr)throw imErr;
  }
  if(primary){
   const {error}=await db.from("products").update({image_url:primary}).eq("id",pid);
   if(error)throw error;
  }
  msg("#productMessage","تم حفظ المنتج بنجاح.");
  resetProduct();
  await loadProducts();
 }catch(err){
  console.error("Product save failed:",err);
  msg("#productMessage",err.message||"تعذر حفظ المنتج.",true);
 }finally{
  btn.disabled=false;
 }
});
async function loadOrders(){const {data,error}=await db.from("orders").select("*,order_items(*)").order("created_at",{ascending:false}).limit(100);if(error){$("#ordersList").textContent=error.message;return}const orders=data||[];$("#statOrders").textContent=orders.length;$("#statPending").textContent=orders.filter(o=>o.status==="pending").length;$("#ordersList").innerHTML=orders.length?orders.map(o=>'<article class="order-card"><div class="order-head"><div><h3>طلب #'+o.order_number+'</h3><small>'+new Date(o.created_at).toLocaleString("fr-DZ")+' · '+(statuses[o.status]||o.status)+'</small></div><strong class="order-total">'+money(o.total_dzd)+'</strong></div><div class="order-details"><span>الزبونة: '+esc(o.customer_name)+'</span><span>الهاتف: <a href="tel:'+esc(o.phone)+'">'+esc(o.phone)+'</a></span><span>الولاية: '+esc(o.wilaya_name)+' ('+o.wilaya_code+')</span><span>البلدية: '+esc(o.commune)+'</span><span>العنوان: '+esc(o.address)+'</span><span>الدفع: عند الاستلام</span></div><div class="order-items">'+(o.order_items||[]).map(i=>esc(i.product_name_snapshot)+" × "+i.quantity+" — "+money(i.line_total_dzd)).join("<br>")+'</div><div class="order-controls"><select data-order-status="'+o.id+'">'+Object.entries(statuses).map(([v,l])=>'<option value="'+v+'" '+(o.status===v?"selected":"")+'>'+l+'</option>').join("")+'</select><input data-order-note="'+o.id+'" value="'+esc(o.admin_note||"")+'" placeholder="ملاحظة داخلية"><button class="secondary-btn" data-save-order="'+o.id+'">حفظ</button></div></article>').join(""):'<p class="muted">لا توجد طلبات حالياً.</p>'}
$("#ordersList").addEventListener("click",async e=>{const b=e.target.closest("[data-save-order]");if(!b)return;const id=b.dataset.saveOrder,status=$('[data-order-status="'+id+'"]').value,note=$('[data-order-note="'+id+'"]').value;const {error}=await db.from("orders").update({status,admin_note:note,updated_at:new Date().toISOString()}).eq("id",id);if(error)alert(error.message);else{b.textContent="تم";await loadOrders()}});
$("#refreshOrders").onclick=loadOrders;
async function loadSettings(){const {data,error}=await db.from("store_settings").select("*").eq("id",true).maybeSingle();if(error||!data)return;const f=$("#settingsForm");["delivery_fee_default_dzd","whatsapp_number","instagram_url","announcement_ar","announcement_fr","announcement_en","heading_font","body_font","free_shipping_threshold_dzd","hero_eyebrow","hero_title","hero_text","hero_button_text","collection_title","collection_intro","product_columns_desktop","product_columns_mobile"].forEach(k=>f.elements[k].value=data[k]??(k==="heading_font"?"Playfair Display":k==="body_font"?"DM Sans":""))}
async function uploadAppearanceFile(file,field){if(!file||!file.size)return null;if(file.size>8*1024*1024)throw new Error("حجم الصورة يجب أن يكون أقل من 8MB.");if(!file.type.startsWith("image/"))throw new Error("الملف المختار يجب أن يكون صورة.");const ext=(file.name.split(".").pop()||"png").toLowerCase().replace(/[^a-z0-9]/g,"");const path="storefront/"+field+"-"+crypto.randomUUID()+"."+ext;const {error}=await db.storage.from(BUCKET).upload(path,file,{contentType:file.type,upsert:false});if(error)throw error;return db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl}
$("#settingsForm").addEventListener("submit",async e=>{e.preventDefault();const f=e.currentTarget,fd=new FormData(f),btn=f.querySelector('button[type="submit"]');btn.disabled=true;msg("#settingsMessage","جارٍ حفظ المظهر...");try{const payload={delivery_fee_default_dzd:Number(fd.get("delivery_fee_default_dzd")||0),free_shipping_threshold_dzd:Number(fd.get("free_shipping_threshold_dzd")||10000),product_columns_desktop:Number(fd.get("product_columns_desktop")||4),product_columns_mobile:Number(fd.get("product_columns_mobile")||2),hero_eyebrow:fd.get("hero_eyebrow")||"",hero_title:fd.get("hero_title")||"",hero_text:fd.get("hero_text")||"",hero_button_text:fd.get("hero_button_text")||"",collection_title:fd.get("collection_title")||"",collection_intro:fd.get("collection_intro")||"",whatsapp_number:fd.get("whatsapp_number")||null,instagram_url:fd.get("instagram_url")||null,announcement_ar:fd.get("announcement_ar")||"",announcement_fr:fd.get("announcement_fr")||"",announcement_en:fd.get("announcement_en")||"",heading_font:fd.get("heading_font")||"Playfair Display",body_font:fd.get("body_font")||"DM Sans",updated_at:new Date().toISOString()};for(const [input,key] of [["logo_file","logo_url"],["hero_file","hero_image_url"],["category_earrings_file","category_image_earrings_url"],["category_necklaces_file","category_image_necklaces_url"],["category_rings_file","category_image_rings_url"],["category_bracelets_file","category_image_bracelets_url"],["category_parures_file","category_image_parures_url"],["story_file","story_image_url"]]){const url=await uploadAppearanceFile(f.elements[input].files?.[0],key);if(url)payload[key]=url}const {error}=await db.from("store_settings").update(payload).eq("id",true);if(error)throw error;msg("#settingsMessage","تم حفظ المظهر والإعدادات. حدّثي المتجر لمشاهدة التغييرات.");await loadSettings()}catch(err){msg("#settingsMessage",err.message||"تعذر حفظ الإعدادات.",true)}finally{btn.disabled=false}});
$("#passwordForm").addEventListener("submit",async e=>{e.preventDefault();const f=e.currentTarget,p=f.elements.password.value,c=f.elements.confirm.value;if(p.length<8||p!==c){msg("#passwordMessage","تأكدي من تطابق كلمة السر وأنها 8 أحرف على الأقل.",true);return}const {error}=await db.auth.updateUser({password:p});msg("#passwordMessage",error?error.message:"تم تحديث كلمة السر بنجاح.",!!error);if(!error)f.reset()});
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("active",x.id==="panel-"+b.dataset.tab))}));
db.auth.onAuthStateChange((event,session)=>{if(!session)return;if(event==="PASSWORD_RECOVERY"||event==="SIGNED_IN"){setTimeout(async()=>{if(event==="PASSWORD_RECOVERY"){const ok=await checkAdmin();if(ok){document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab==="security"));document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id==="panel-security"));msg("#passwordMessage","وصلكِ رابط استرجاع كلمة السر. أدخلي كلمة سر جديدة وأكّديها ثم اضغطي تحديث كلمة السر.");}else{msg("#authMessage","تم فتح رابط الاسترجاع، لكن تعذر التحقق من صلاحية حساب الإدارة. سجّلي الدخول أولاً.",true)}}else{await checkAdmin()}},0)}});
checkAdmin();
