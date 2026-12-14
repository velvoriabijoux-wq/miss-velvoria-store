import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const supabase = SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY
  ? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      global: { headers: { "X-Client-Info": "miss-velvoria-store" } }
    })
  : null;

const copy = {
  en: {
    announcement:"A considered collection of timeless details",collection:"Collection",story:"Our story",contact:"Contact",cart:"Bag",
    eyebrow:"MISS VELVORIA · ACCESSORIES",title:"The art of the finishing touch.",intro:"Thoughtfully chosen accessories, made to bring quiet character to the everyday. Discover pieces that feel personal, graceful and enduring.",
    explore:"Discover the collection",art:"A signature in every detail",edit:"THE COLLECTION",heading:"Selected with intention",sub:"A considered edit of pieces for the moments that become memories.",
    emptyTitle:"A new collection is being prepared",emptyText:"Our pieces will appear here soon. We are preparing the collection with care.",loadError:"We could not load the collection right now. Please try again later.",
    promise1:"Considered details",promise2:"Personal service",promise3:"Delivery across Algeria",p1:"A thoughtful eye for the little things",p2:"Here to help with your order",p3:"Delivery details confirmed with your order",
    footer:"Accessories with presence.",rights:"© MISS VELVORIA. All rights reserved.",bagTitle:"Your bag",emptyBag:"Your bag is currently empty.",close:"Close",
    storyTitle:"A quieter kind of elegance",storyText:"MISS VELVORIA celebrates the details that express your individuality. A thoughtful selection, presented with care.",
    contactTitle:"Get in touch",contactText:"For questions about the collection or an order, contact us through our store.",addToBag:"Add to bag",outOfStock:"Out of stock",priceUnavailable:"Price unavailable",
    checkout:"Complete your order",name:"Full name",phone:"Phone number",wilaya:"Wilaya",commune:"Commune",address:"Delivery address",note:"Note (optional)",placeOrder:"Confirm order · Cash on delivery",
    required:"Please complete all required fields.",sending:"Sending…",orderSuccess:"Your order has been received. We will contact you to confirm delivery.",orderError:"We could not submit your order. Please check your connection and try again.",
    total:"Total",remove:"Remove",qty:"Qty",admin:"Admin",adminTitle:"Store administration",email:"Email",password:"Password",signIn:"Sign in",signOut:"Sign out",orders:"Orders",products:"Products",save:"Save product",newProduct:"New product",status:"Status",noOrders:"No orders yet.",noProducts:"No products yet.",
    productName:"Product name (Arabic)",price:"Price (DZD)",stock:"Stock quantity",photo:"Product photo URL",description:"Description (Arabic)",active:"Visible in store",loginError:"Could not sign in or this account is not an administrator.",saved:"Saved.",orderStatus:"Update status",customer:"Customer",date:"Date"
  },
  fr: {
    announcement:"Une collection choisie avec soin, pour durer",collection:"Collection",story:"Notre histoire",contact:"Contact",cart:"Panier",
    eyebrow:"MISS VELVORIA · ACCESSOIRES",title:"L’art du détail qui change tout.",intro:"Des accessoires choisis avec attention, pour apporter une touche de caractère au quotidien. Des pièces personnelles, délicates et intemporelles.",
    explore:"Découvrir la collection",art:"Une signature dans chaque détail",edit:"LA COLLECTION",heading:"Choisis avec intention",sub:"Une sélection pensée pour les instants qui deviennent des souvenirs.",
    emptyTitle:"Une nouvelle collection se prépare",emptyText:"Nos pièces apparaîtront bientôt ici. Nous préparons la collection avec soin.",loadError:"La collection n’a pas pu être chargée. Veuillez réessayer plus tard.",
    promise1:"Le sens du détail",promise2:"Service personnalisé",promise3:"Livraison en Algérie",p1:"Une attention portée aux petites choses",p2:"À votre écoute pour votre commande",p3:"Détails de livraison confirmés avec votre commande",
    footer:"Des accessoires qui ont du caractère.",rights:"© MISS VELVORIA. Tous droits réservés.",bagTitle:"Votre panier",emptyBag:"Votre panier est vide pour le moment.",close:"Fermer",
    storyTitle:"Une élégance tout en douceur",storyText:"MISS VELVORIA célèbre les détails qui expriment votre personnalité. Une sélection pensée et présentée avec soin.",
    contactTitle:"Nous contacter",contactText:"Pour toute question sur la collection ou une commande, contactez-nous via notre boutique.",addToBag:"Ajouter au panier",outOfStock:"Épuisé",priceUnavailable:"Prix indisponible",
    checkout:"Finaliser votre commande",name:"Nom complet",phone:"Téléphone",wilaya:"Wilaya",commune:"Commune",address:"Adresse de livraison",note:"Note (facultative)",placeOrder:"Confirmer · Paiement à la livraison",
    required:"Veuillez remplir tous les champs obligatoires.",sending:"Envoi…",orderSuccess:"Votre commande est reçue. Nous vous contacterons pour confirmer la livraison.",orderError:"Impossible d’envoyer la commande. Vérifiez votre connexion et réessayez.",
    total:"Total",remove:"Supprimer",qty:"Qté",admin:"Admin",adminTitle:"Administration",email:"E-mail",password:"Mot de passe",signIn:"Connexion",signOut:"Déconnexion",orders:"Commandes",products:"Produits",save:"Enregistrer",newProduct:"Nouveau produit",status:"Statut",noOrders:"Aucune commande.",noProducts:"Aucun produit.",
    productName:"Nom du produit (arabe)",price:"Prix (DZD)",stock:"Quantité en stock",photo:"URL de la photo",description:"Description (arabe)",active:"Visible en boutique",loginError:"Connexion impossible ou compte non administrateur.",saved:"Enregistré.",orderStatus:"Modifier le statut",customer:"Client",date:"Date"
  },
  ar: {
    announcement:"تفاصيل مختارة بعناية وأناقة تدوم",collection:"التشكيلة",story:"قصتنا",contact:"اتصلي بنا",cart:"حقيبتي",
    eyebrow:"MISS VELVORIA · إكسسوارات",title:"أناقة التفاصيل الصغيرة.",intro:"إكسسوارات نختارها بعناية لتضيف لمستك الخاصة إلى كل يوم. قطع تعبّر عن ذوقك، برقيّ هادئ وأناقة لا تزول.",
    explore:"اكتشفي التشكيلة",art:"بصمتك في كل تفصيل",edit:"التشكيلة",heading:"اختيارات بعناية",sub:"مجموعة منتقاة للحظات التي تتحول إلى ذكريات.",
    emptyTitle:"نحضّر لإطلاق التشكيلة الجديدة",emptyText:"ستظهر القطع هنا قريباً. نعمل على تحضير التشكيلة بعناية.",loadError:"تعذّر تحميل التشكيلة حالياً. يرجى المحاولة لاحقاً.",
    promise1:"عناية بالتفاصيل",promise2:"خدمة شخصية",promise3:"توصيل عبر الجزائر",p1:"اهتمام بكل التفاصيل الصغيرة",p2:"نرافقك في طلبك بكل عناية",p3:"نؤكد تفاصيل التوصيل مع طلبك",
    footer:"إكسسوارات تحمل بصمتك.",rights:"© MISS VELVORIA. جميع الحقوق محفوظة.",bagTitle:"حقيبتك",emptyBag:"حقيبتك فارغة حالياً.",close:"إغلاق",
    storyTitle:"أناقة هادئة بطابع خاص",storyText:"تحتفي MISS VELVORIA بالتفاصيل التي تعبّر عن شخصيتك. اختيارات منتقاة بعناية ومقدّمة بذوق.",
    contactTitle:"تواصلي معنا",contactText:"للاستفسار عن التشكيلة أو الطلبات، راسلينا عبر متجرنا.",addToBag:"أضيفي إلى الحقيبة",outOfStock:"نفدت الكمية",priceUnavailable:"السعر غير متوفر",
    checkout:"إتمام الطلب",name:"الاسم واللقب",phone:"رقم الهاتف",wilaya:"الولاية",commune:"البلدية",address:"عنوان التوصيل",note:"ملاحظة (اختياري)",placeOrder:"تأكيد الطلب · الدفع عند الاستلام",
    required:"يرجى ملء جميع المعلومات المطلوبة.",sending:"جارٍ إرسال الطلب…",orderSuccess:"استقبلنا طلبك بنجاح. سنتصل بك لتأكيد التوصيل.",orderError:"تعذّر إرسال الطلب. تحققي من الاتصال وحاولي مجدداً.",
    total:"المجموع",remove:"حذف",qty:"الكمية",admin:"الإدارة",adminTitle:"إدارة المتجر",email:"البريد الإلكتروني",password:"كلمة المرور",signIn:"دخول",signOut:"خروج",orders:"الطلبات",products:"المنتجات",save:"حفظ المنتج",newProduct:"منتج جديد",status:"الحالة",noOrders:"لا توجد طلبات بعد.",noProducts:"لا توجد منتجات بعد.",
    productName:"اسم المنتج (بالعربية)",price:"السعر (دج)",stock:"الكمية في المخزون",photo:"رابط صورة المنتج",description:"وصف المنتج (بالعربية)",active:"إظهار في المتجر",loginError:"تعذّر الدخول أو الحساب ليس حساب إدارة.",saved:"تم الحفظ.",orderStatus:"تغيير الحالة",customer:"الزبون",date:"التاريخ"
  }
};

const wilayas = ["أدرار","الشلف","الأغواط","أم البواقي","باتنة","بجاية","بسكرة","بشار","البليدة","البويرة","تمنراست","تبسة","تلمسان","تيارت","تيزي وزو","الجزائر","الجلفة","جيجل","سطيف","سعيدة","سكيكدة","سيدي بلعباس","عنابة","قالمة","قسنطينة","المدية","مستغانم","المسيلة","معسكر","ورقلة","وهران","البيض","إليزي","برج بوعريريج","بومرداس","الطارف","تندوف","تيسمسيلت","الوادي","خنشلة","سوق أهراس","تيبازة","ميلة","عين الدفلى","النعامة","عين تموشنت","غرداية","غليزان","تيميمون","برج باجي مختار","أولاد جلال","بني عباس","عين صالح","عين قزام","تقرت","جانت","المغير","المنيعة","أفلو","بريكة","قصر الشلالة","مسعد","عين وسارة","بوسعادة","الأبيض سيدي الشيخ","القنطرة","بئر العاتر"];
let language = localStorage.getItem("velvoria-language") || "ar";
if (!copy[language]) language = "ar";
let products = [], cart = JSON.parse(localStorage.getItem("velvoria-bag") || "[]"), catalogueError = false;
let adminMode = false;
const t = () => copy[language];
const app = document.querySelector("#app");
const money = n => new Intl.NumberFormat(language==="ar"?"ar-DZ":language==="fr"?"fr-DZ":"en-US").format(n)+" DZD";
const escapeHtml = v => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const productName = p => p[language==="ar"?"name_ar":language==="fr"?"name_fr":"name_en"] || p.name_ar || p.name_fr || p.name_en || "";
const cartCount = () => cart.reduce((n,i)=>n+i.quantity,0);
const cartTotal = () => cart.reduce((n,i)=>n+(Number(i.price_dzd)||0)*i.quantity,0);
const persistCart = () => localStorage.setItem("velvoria-bag",JSON.stringify(cart));

async function loadProducts() {
  if (!supabase) { catalogueError=true; renderProducts(); return; }
  const {data,error}=await supabase.from("products").select("id,name_ar,name_fr,name_en,description_ar,description_fr,description_en,price_dzd,stock_quantity,image_url,is_active,sort_order").eq("is_active",true).order("sort_order",{ascending:true});
  catalogueError=!!error; products=data||[]; renderProducts();
}
function renderProducts(){
  const grid=document.querySelector("#product-grid"); if(!grid)return; const x=t();
  if(catalogueError){grid.innerHTML='<div class="empty"><h3>'+x.loadError+'</h3></div>';return;}
  if(!products.length){grid.innerHTML='<div class="empty"><div class="empty-mark">V</div><h3>'+x.emptyTitle+'</h3><p>'+x.emptyText+'</p></div>';return;}
  grid.innerHTML=products.map(p=>{const desc=p["description_"+language]||p.description_ar||"";return '<article class="product-card"><div class="product-image-placeholder">'+(p.image_url?'<img loading="lazy" src="'+escapeHtml(p.image_url)+'" alt="'+escapeHtml(productName(p))+'">':'<span>V.</span>')+'</div><div class="product-info"><h3>'+escapeHtml(productName(p))+'</h3>'+(desc?'<p>'+escapeHtml(desc)+'</p>':'')+'<strong class="product-price">'+money(p.price_dzd)+'</strong><p class="product-stock">'+(p.stock_quantity>0?'':x.outOfStock)+'</p><button class="product-add" data-add="'+p.id+'" '+(p.stock_quantity>0?'':'disabled')+'>'+x.addToBag+'</button></div></article>';}).join("");
}
function render(){
 const x=t(); document.documentElement.lang=language; document.documentElement.dir=language==="ar"?"rtl":"ltr";
 app.innerHTML='<div class="topline">'+x.announcement+'</div><header><a class="brand brand-logo" href="#" aria-label="MISS VELVORIA"><img src="/file_0000000015e881f48d090b91f173038d.png" alt="MISS VELVORIA — official logo" onerror="this.hidden=true;this.nextElementSibling.hidden=false" /><span class="brand-fallback" hidden>MISS VELVORIA<small>ACCESSORIES</small></span></a><nav class="nav"><a href="#collection">'+x.collection+'</a><a href="#story">'+x.story+'</a><a href="#contact">'+x.contact+'</a></nav><div class="actions"><button class="lang" id="language">'+language.toUpperCase()+' ▾</button><button class="cart" id="open-cart">'+x.cart+' · '+cartCount()+'</button></div></header>'+
 '<main><section class="hero"><div class="hero-copy"><span class="eyebrow">'+x.eyebrow+'</span><h1>'+x.title+'</h1><p>'+x.intro+'</p><a class="cta" href="#collection">'+x.explore+'</a></div><div class="hero-art"><div class="monogram">V.</div><span class="art-note">'+x.art+'</span></div></section>'+
 '<section class="section" id="collection"><div class="section-head"><span class="eyebrow">'+x.edit+'</span><h2>'+x.heading+'</h2><p>'+x.sub+'</p></div><div id="product-grid" class="product-grid"><div class="empty">…</div></div></section>'+
 '<div class="promise"><div><strong>'+x.promise1+'</strong><span>'+x.p1+'</span></div><div><strong>'+x.promise2+'</strong><span>'+x.p2+'</span></div><div><strong>'+x.promise3+'</strong><span>'+x.p3+'</span></div></div>'+
 '<section class="section" id="story"><div class="section-head"><span class="eyebrow">MISS VELVORIA</span><h2>'+x.storyTitle+'</h2><p>'+x.storyText+'</p></div></section><section class="section" id="contact"><div class="section-head"><span class="eyebrow">'+x.contact+'</span><h2>'+x.contactTitle+'</h2><p>'+x.contactText+'</p></div></section></main>'+
 '<footer><div><div class="footbrand footbrand-logo"><img src="/file_0000000015e881f48d090b91f173038d.png" alt="MISS VELVORIA" onerror="this.hidden=true;this.nextElementSibling.hidden=false" /><span class="footbrand-fallback" hidden>MISS VELVORIA</span></div><div class="footnote">'+x.footer+'</div></div><div class="footnote">'+x.rights+'</div><a class="admin-link" href="#admin" id="admin-link">'+x.admin+'</a></footer>'+
 '<div class="drawer-backdrop" id="backdrop" hidden></div><aside class="drawer" id="drawer" hidden><div class="drawer-head"><h2>'+x.bagTitle+'</h2><button class="close" id="close-cart">×</button></div><div id="cart-content"></div></aside>';
 document.querySelector("#language").onclick=()=>{language=language==="ar"?"fr":language==="fr"?"en":"ar";localStorage.setItem("velvoria-language",language);render();renderProducts();};
 document.querySelector("#open-cart").onclick=openCart; document.querySelector("#close-cart").onclick=closeCart; document.querySelector("#backdrop").onclick=closeCart;
 document.querySelector("#admin-link").onclick=e=>{e.preventDefault();openAdmin();};
 renderProducts();
}
function openCart(){document.querySelector("#drawer").hidden=false;document.querySelector("#backdrop").hidden=false;renderCart();}
function closeCart(){document.querySelector("#drawer").hidden=true;document.querySelector("#backdrop").hidden=true;}
function renderCart(){
 const x=t(),box=document.querySelector("#cart-content"); if(!box)return;
 if(!cart.length){box.innerHTML='<p class="cart-empty">'+x.emptyBag+'</p>';return;}
 box.innerHTML='<div class="cart-lines">'+cart.map(i=>'<div class="cart-line"><div><strong>'+escapeHtml(i.name)+'</strong><small>'+money(i.price_dzd)+'</small></div><div class="quantity"><button data-minus="'+i.id+'">−</button><span>'+i.quantity+'</span><button data-plus="'+i.id+'">+</button><button class="remove" data-remove="'+i.id+'">'+x.remove+'</button></div></div>').join("")+'</div><div class="cart-total"><strong>'+x.total+'</strong><strong>'+money(cartTotal())+'</strong></div><form id="checkout-form" class="checkout-form"><h3>'+x.checkout+'</h3><input name="customer_name" placeholder="'+x.name+'" required minlength="2"><input name="phone" placeholder="'+x.phone+'" required type="tel" minlength="8"><input name="wilaya" list="wilaya-list" placeholder="'+x.wilaya+'" required><datalist id="wilaya-list">'+wilayas.map(w=>'<option value="'+w+'">').join("")+'</datalist><input name="commune" placeholder="'+x.commune+'" required><textarea name="address" placeholder="'+x.address+'" required minlength="5"></textarea><textarea name="customer_note" placeholder="'+x.note+'"></textarea><p class="payment-note">الدفع نقداً عند الاستلام · Paiement à la livraison</p><button class="cta checkout-submit" type="submit">'+x.placeOrder+'</button><p id="checkout-message" role="status"></p></form>';
 box.querySelectorAll("[data-minus]").forEach(b=>b.onclick=()=>changeQty(b.dataset.minus,-1));
 box.querySelectorAll("[data-plus]").forEach(b=>b.onclick=()=>changeQty(b.dataset.plus,1));
 box.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart=cart.filter(i=>i.id!==b.dataset.remove);persistCart();renderCart();renderHeaderCart();});
 box.querySelector("#checkout-form").onsubmit=submitOrder;
}
function changeQty(id,delta){const item=cart.find(i=>i.id===id);if(!item)return;const p=products.find(p=>p.id===id);item.quantity=Math.max(0,Math.min(p?.stock_quantity??99,item.quantity+delta));cart=cart.filter(i=>i.quantity>0);persistCart();renderCart();renderHeaderCart();}
function renderHeaderCart(){const b=document.querySelector("#open-cart");if(b)b.textContent=t().cart+" · "+cartCount();}
document.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(p=>p.id===b.dataset.add);if(!p||p.stock_quantity<1)return;const found=cart.find(i=>i.id===p.id);if(found)found.quantity=Math.min(p.stock_quantity,found.quantity+1);else cart.push({id:p.id,name:productName(p),price_dzd:p.price_dzd,quantity:1});persistCart();renderHeaderCart();b.textContent="✓";setTimeout(()=>{if(b.isConnected)b.textContent=t().addToBag;},900);});
async function submitOrder(e){
 e.preventDefault();const x=t(),form=e.currentTarget,msg=form.querySelector("#checkout-message"),button=form.querySelector("button[type=submit]");
 if(!supabase){msg.textContent=x.orderError;return;}
 const f=new FormData(form);const payload={p_customer_name:f.get("customer_name"),p_phone:f.get("phone"),p_wilaya:f.get("wilaya"),p_commune:f.get("commune"),p_address:f.get("address"),p_customer_note:f.get("customer_note")||"",p_items:cart.map(i=>({product_id:i.id,quantity:i.quantity}))};
 button.disabled=true;button.textContent=x.sending;msg.textContent="";
 const {data:orderId,error}=await supabase.rpc("place_store_order",payload);
 if(error){console.error(error);msg.textContent=error.message||x.orderError;button.disabled=false;button.textContent=x.placeOrder;return;}
 const {error:notifyError}=await supabase.functions.invoke("notify-new-order",{body:{order_id:orderId}});
 if(notifyError)console.warn("Order saved; Telegram notification needs configuration.",notifyError);
 cart=[];persistCart();renderHeaderCart();form.reset();msg.textContent=x.orderSuccess;button.textContent=x.placeOrder;button.disabled=false;
 const lines= document.querySelector(".cart-lines");if(lines)lines.remove();
 const total=document.querySelector(".cart-total");if(total)total.remove();
}

async function openAdmin(){
 adminMode=true;closeCart();const x=t();document.body.classList.add("admin-open");
 let user=null;
 if(supabase){const {data}=await supabase.auth.getSession();user=data.session?.user||null;}
 app.innerHTML='<main class="admin-page"><div class="admin-top"><a class="brand" href="/">MISS VELVORIA</a><button id="back-store" class="lang">← '+x.collection+'</button></div><h1>'+x.adminTitle+'</h1><div id="admin-root"></div></main>';
 document.querySelector("#back-store").onclick=()=>{adminMode=false;document.body.classList.remove("admin-open");render();};
 const root=document.querySelector("#admin-root");
 if(!supabase){root.innerHTML='<p class="admin-alert">'+x.orderError+'</p>';return;}
 if(!user){root.innerHTML='<form id="admin-login" class="admin-login"><input name="email" type="email" placeholder="'+x.email+'" required><input name="password" type="password" placeholder="'+x.password+'" required><button class="cta">'+x.signIn+'</button><p id="login-error"></p></form>';root.querySelector("form").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.currentTarget);const {error}=await supabase.auth.signInWithPassword({email:f.get("email"),password:f.get("password")});if(error){root.querySelector("#login-error").textContent=x.loginError;return;}openAdmin();};return;}
 const {data:admin}=await supabase.from("admin_users").select("user_id").eq("user_id",user.id).maybeSingle();
 if(!admin){await supabase.auth.signOut();root.innerHTML='<p class="admin-alert">'+x.loginError+'</p>';return;}
 root.innerHTML='<div class="admin-actions"><button id="show-orders" class="cta">'+x.orders+'</button><button id="show-products" class="cta secondary">'+x.products+'</button><button id="admin-signout" class="lang">'+x.signOut+'</button></div><div id="admin-panel"></div>';
 root.querySelector("#admin-signout").onclick=async()=>{await supabase.auth.signOut();openAdmin();};
 root.querySelector("#show-orders").onclick=loadAdminOrders;root.querySelector("#show-products").onclick=loadAdminProducts;loadAdminOrders();
}
async function loadAdminOrders(){
 const x=t(),panel=document.querySelector("#admin-panel");panel.innerHTML="…";
 const {data,error}=await supabase.from("orders").select("id,order_number,customer_name,phone,wilaya,commune,address,customer_note,total_dzd,status,created_at,order_items(product_name,quantity,line_total_dzd)").order("created_at",{ascending:false}).limit(100);
 if(error){panel.textContent=error.message;return;}if(!data.length){panel.textContent=x.noOrders;return;}
 panel.innerHTML=data.map(o=>'<article class="admin-order"><div class="order-heading"><strong>#'+o.order_number+' · '+escapeHtml(o.customer_name)+'</strong><span>'+new Date(o.created_at).toLocaleString()+'</span></div><p>'+escapeHtml(o.phone)+' · '+escapeHtml(o.wilaya)+' · '+escapeHtml(o.commune)+' · '+escapeHtml(o.address)+'</p><ul>'+o.order_items.map(i=>'<li>'+escapeHtml(i.product_name)+' × '+i.quantity+' — '+money(i.line_total_dzd)+'</li>').join("")+'</ul><strong>'+money(o.total_dzd)+'</strong><div class="order-status"><label>'+x.orderStatus+' <select data-status="'+o.id+'">'+["new","confirmed","preparing","shipped","delivered","cancelled"].map(s=>'<option value="'+s+'" '+(o.status===s?'selected':'')+'>'+s+'</option>').join("")+'</select></label></div></article>').join("");
 panel.querySelectorAll("[data-status]").forEach(s=>s.onchange=async()=>{const {error}=await supabase.from("orders").update({status:s.value}).eq("id",s.dataset.status);if(error)alert(error.message);});
}
async function loadAdminProducts(){
 const x=t(),panel=document.querySelector("#admin-panel");panel.innerHTML='<form id="product-form" class="product-admin-form"><h2>'+x.newProduct+'</h2><input name="id" type="hidden"><input name="name_ar" placeholder="'+x.productName+'" required><input name="name_fr" placeholder="Nom du produit (français)"><input name="name_en" placeholder="Product name (English)"><textarea name="description_ar" placeholder="'+x.description+'"></textarea><input name="price_dzd" type="number" min="0" placeholder="'+x.price+'" required><input name="stock_quantity" type="number" min="0" placeholder="'+x.stock+'" required><input name="image_url" type="url" placeholder="'+x.photo+'"><label><input name="is_active" type="checkbox" checked> '+x.active+'</label><button class="cta">'+x.save+'</button><p id="product-save-msg"></p></form><div id="admin-product-list">…</div>';
 const form=panel.querySelector("#product-form");
 const {data,error}=await supabase.from("products").select("*").order("sort_order");
 if(error){panel.querySelector("#admin-product-list").textContent=error.message;return;}
 panel.querySelector("#admin-product-list").innerHTML=data.map(p=>'<button class="edit-product" data-edit="'+p.id+'">'+escapeHtml(p.name_ar)+' · '+money(p.price_dzd)+'</button>').join("")||x.noProducts;
 panel.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{const p=data.find(v=>v.id===b.dataset.edit);for(const key of ["id","name_ar","name_fr","name_en","description_ar","price_dzd","stock_quantity","image_url"])form.elements[key].value=p[key]??"";form.elements.is_active.checked=p.is_active;});
 form.onsubmit=async e=>{e.preventDefault();const f=new FormData(form);const values={name_ar:f.get("name_ar"),name_fr:f.get("name_fr"),name_en:f.get("name_en"),description_ar:f.get("description_ar"),price_dzd:Number(f.get("price_dzd")),stock_quantity:Number(f.get("stock_quantity")),image_url:f.get("image_url")||null,is_active:form.elements.is_active.checked};const id=f.get("id");const result=id?await supabase.from("products").update(values).eq("id",id):await supabase.from("products").insert(values);panel.querySelector("#product-save-msg").textContent=result.error?result.error.message:x.saved;if(!result.error){form.reset();form.elements.is_active.checked=true;loadAdminProducts();loadProducts();}};
}
render();
loadProducts();
