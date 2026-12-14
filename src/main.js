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
    announcement:"A considered collection of timeless details",
    collection:"Collection", story:"Our story", contact:"Contact", cart:"Bag",
    eyebrow:"MISS VELVORIA · ACCESSORIES", title:"The art of the finishing touch.",
    intro:"Thoughtfully chosen accessories, made to bring quiet character to the everyday. Discover pieces that feel personal, graceful and enduring.",
    explore:"Discover the collection", art:"A signature in every detail",
    edit:"THE COLLECTION", heading:"Selected with intention",
    sub:"A considered edit of pieces for the moments that become memories.",
    emptyTitle:"A new collection is being prepared",
    emptyText:"Our pieces will appear here soon. We are preparing the collection with care.",
    loadError:"We could not load the collection right now. Please try again later.",
    promise1:"Considered details", promise2:"Personal service", promise3:"Delivery across Algeria",
    p1:"A thoughtful eye for the little things",p2:"Here to help with your order",p3:"Delivery information at checkout",
    footer:"Accessories with presence.", rights:"© MISS VELVORIA. All rights reserved.",
    bagTitle:"Your bag", emptyBag:"Your bag is currently empty.", close:"Close",
    storyTitle:"A quieter kind of elegance",storyText:"MISS VELVORIA celebrates the details that express your individuality. A thoughtful selection, presented with care.",
    contactTitle:"Get in touch",contactText:"For questions about the collection or an order, contact us through our Instagram page.",
    addToBag:"Add to bag", outOfStock:"Out of stock", priceUnavailable:"Price unavailable"
  },
  fr: {
    announcement:"Une collection choisie avec soin, pour durer",
    collection:"Collection",story:"Notre histoire",contact:"Contact",cart:"Panier",
    eyebrow:"MISS VELVORIA · ACCESSOIRES",title:"L’art du détail qui change tout.",
    intro:"Des accessoires choisis avec attention, pour apporter une touche de caractère au quotidien. Des pièces personnelles, délicates et intemporelles.",
    explore:"Découvrir la collection",art:"Une signature dans chaque détail",
    edit:"LA COLLECTION",heading:"Choisis avec intention",
    sub:"Une sélection pensée pour les instants qui deviennent des souvenirs.",
    emptyTitle:"Une nouvelle collection se prépare",
    emptyText:"Nos pièces apparaîtront bientôt ici. Nous préparons la collection avec soin.",
    loadError:"La collection n’a pas pu être chargée. Veuillez réessayer plus tard.",
    promise1:"Le sens du détail",promise2:"Service personnalisé",promise3:"Livraison en Algérie",
    p1:"Une attention portée aux petites choses",p2:"À votre écoute pour votre commande",p3:"Informations de livraison à la commande",
    footer:"Des accessoires qui ont du caractère.",rights:"© MISS VELVORIA. Tous droits réservés.",
    bagTitle:"Votre panier",emptyBag:"Votre panier est vide pour le moment.",close:"Fermer",
    storyTitle:"Une élégance tout en douceur",storyText:"MISS VELVORIA célèbre les détails qui expriment votre personnalité. Une sélection pensée et présentée avec soin.",
    contactTitle:"Nous contacter",contactText:"Pour toute question sur la collection ou une commande, contactez-nous via notre page Instagram.",
    addToBag:"Ajouter au panier",outOfStock:"Épuisé",priceUnavailable:"Prix indisponible"
  },
  ar: {
    announcement:"تفاصيل مختارة بعناية وأناقة تدوم",
    collection:"التشكيلة",story:"قصتنا",contact:"اتصلي بنا",cart:"حقيبتي",
    eyebrow:"MISS VELVORIA · إكسسوارات",title:"أناقة التفاصيل الصغيرة.",
    intro:"إكسسوارات نختارها بعناية لتضيف لمستك الخاصة إلى كل يوم. قطع تعبّر عن ذوقك، برقيّ هادئ وأناقة لا تزول.",
    explore:"اكتشفي التشكيلة",art:"بصمتك في كل تفصيل",
    edit:"التشكيلة",heading:"اختيارات بعناية",
    sub:"مجموعة منتقاة للحظات التي تتحول إلى ذكريات.",
    emptyTitle:"نحضّر لإطلاق التشكيلة الجديدة",
    emptyText:"ستظهر القطع هنا قريباً. نعمل على تحضير التشكيلة بعناية.",
    loadError:"تعذّر تحميل التشكيلة حالياً. يرجى المحاولة لاحقاً.",
    promise1:"عناية بالتفاصيل",promise2:"خدمة شخصية",promise3:"توصيل عبر الجزائر",
    p1:"اهتمام بكل التفاصيل الصغيرة",p2:"نرافقك في طلبك بكل عناية",p3:"تفاصيل التوصيل عند تأكيد الطلب",
    footer:"إكسسوارات تحمل بصمتك.",rights:"© MISS VELVORIA. جميع الحقوق محفوظة.",
    bagTitle:"حقيبتك",emptyBag:"حقيبتك فارغة حالياً.",close:"إغلاق",
    storyTitle:"أناقة هادئة بطابع خاص",storyText:"تحتفي MISS VELVORIA بالتفاصيل التي تعبّر عن شخصيتك. اختيارات منتقاة بعناية ومقدّمة بذوق.",
    contactTitle:"تواصلي معنا",contactText:"للاستفسار عن التشكيلة أو الطلبات، تواصلي معنا عبر صفحة إنستغرام.",
    addToBag:"أضيفي إلى الحقيبة",outOfStock:"نفدت الكمية",priceUnavailable:"السعر غير متوفر"
  }
};

let language = localStorage.getItem("velvoria-language") || "ar";
if (!copy[language]) language = "ar";
let products = [];
let catalogueError = false;

const t = () => copy[language];
const app = document.querySelector("#app");

function formatPrice(value) {
  return new Intl.NumberFormat(language === "ar" ? "ar-DZ" : language === "fr" ? "fr-DZ" : "en-US").format(value) + " DZD";
}

function productName(product) {
  return product[language === "ar" ? "name_ar" : language === "fr" ? "name_fr" : "name_en"] ||
    product.name_ar || product.name_fr || product.name_en;
}

function renderProducts() {
  const x = t();
  const grid = document.querySelector("#product-grid");
  if (!grid) return;

  if (catalogueError) {
    grid.innerHTML = `<div class="empty"><h3>${x.loadError}</h3></div>`;
    return;
  }

  if (!products.length) {
    grid.innerHTML = `<div class="empty"><div class="empty-mark">V</div><h3>${x.emptyTitle}</h3><p>${x.emptyText}</p></div>`;
    return;
  }

  grid.innerHTML = products.map((product) => {
    const name = productName(product);
    const description = product[`description_${language}`] ||
      product.description_ar || product.description_fr || product.description_en || "";
    const available = product.stock_quantity > 0;
    const price = Number.isSafeInteger(product.price_dzd) ? formatPrice(product.price_dzd) : x.priceUnavailable;
    return `
      <article class="product-card">
        <div class="product-image-placeholder" aria-hidden="true"><span>V.</span></div>
        <div class="product-info">
          <h3>${escapeHtml(name)}</h3>
          ${description ? `<p>${escapeHtml(description)}</p>` : ""}
          <strong>${price}</strong>
          <p class="product-stock">${available ? "" : x.outOfStock}</p>
          <button class="cta product-add" type="button" data-product-id="${product.id}" ${available ? "" : "disabled"}>${x.addToBag}</button>
        </div>
      </article>`;
  }).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function loadProducts() {
  if (!supabase) {
    catalogueError = true;
    renderProducts();
    return;
  }

  const { data, error } = await supabase
    .from("products")
    .select("id,name_ar,name_fr,name_en,description_ar,description_fr,description_en,price_dzd,stock_quantity,is_active,sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("MISS VELVORIA catalogue error:", error);
    catalogueError = true;
    products = [];
  } else {
    catalogueError = false;
    products = data ?? [];
  }
  renderProducts();
}

function render(){
 const x=t(); document.documentElement.lang=language; document.documentElement.dir=language==="ar"?"rtl":"ltr";
 app.innerHTML = `
 <div class="topline">${x.announcement}</div>
 <header><a class="brand" href="#" aria-label="MISS VELVORIA">MISS VELVORIA<small>ACCESSORIES</small></a>
 <nav class="nav"><a href="#collection">${x.collection}</a><a href="#story">${x.story}</a><a href="#contact">${x.contact}</a></nav>
 <div class="actions"><button class="lang" id="language" aria-label="Change language">${language.toUpperCase()} ▾</button><button class="cart" id="open-cart">${x.cart} · 0</button></div></header>
 <main><section class="hero"><div class="hero-copy"><span class="eyebrow">${x.eyebrow}</span><h1>${x.title}</h1><p>${x.intro}</p><a class="cta" href="#collection">${x.explore}</a></div><div class="hero-art" role="img" aria-label="Abstract warm gold editorial background"><div class="monogram">V.</div><span class="art-note">${x.art}</span></div></section>
 <section class="section" id="collection"><div class="section-head"><span class="eyebrow">${x.edit}</span><h2>${x.heading}</h2><p>${x.sub}</p></div><div id="product-grid" class="product-grid"><div class="empty"><p>…</p></div></div></section>
 <div class="promise"><div><strong>${x.promise1}</strong><span>${x.p1}</span></div><div><strong>${x.promise2}</strong><span>${x.p2}</span></div><div><strong>${x.promise3}</strong><span>${x.p3}</span></div></div>
 <section class="section" id="story"><div class="section-head"><span class="eyebrow">MISS VELVORIA</span><h2>${x.storyTitle}</h2><p>${x.storyText}</p></div></section>
 <section class="section" id="contact"><div class="section-head"><span class="eyebrow">${x.contact}</span><h2>${x.contactTitle}</h2><p>${x.contactText}</p></div></section></main>
 <footer><div><div class="footbrand">MISS VELVORIA</div><div class="footnote">${x.footer}</div></div><div class="footnote">${x.rights}</div></footer>
 <div class="drawer-backdrop" id="backdrop" hidden></div><aside class="drawer" id="drawer" hidden><div class="drawer-head"><h2>${x.bagTitle}</h2><button class="close" id="close-cart" aria-label="${x.close}">×</button></div><p class="cart-empty">${x.emptyBag}</p><p class="notice">Orders and checkout will be enabled after the secure catalogue and order system are connected.</p></aside>`;
 document.querySelector("#language").addEventListener("click",()=>{language=language==="ar"?"fr":language==="fr"?"en":"ar";localStorage.setItem("velvoria-language",language);render();renderProducts()});
 const drawer=document.querySelector("#drawer"),backdrop=document.querySelector("#backdrop");
 const open=()=>{drawer.hidden=false;backdrop.hidden=false},close=()=>{drawer.hidden=true;backdrop.hidden=true};
 document.querySelector("#open-cart").addEventListener("click",open);document.querySelector("#close-cart").addEventListener("click",close);backdrop.addEventListener("click",close);
}

render();
loadProducts();
