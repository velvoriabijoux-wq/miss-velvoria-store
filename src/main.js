import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const db = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const featured = [
  { name: "Parure Royale", slug: "parure-royale", image: "/images/parure-royale.webp" },
  { name: "Boucles Velours", slug: "boucles-velours", image: "/images/boucles-velours.webp" },
  { name: "Bracelet Doré", slug: "bracelet-dore", image: "/images/bracelet-dore.webp" },
  { name: "Bague Couronne", slug: "bague-couronne", image: "/images/bague-couronne.webp" },
];

const app = document.querySelector("#app");
let products = [];

const money = (value) => new Intl.NumberFormat("fr-DZ").format(value) + " DZD";

function productFor(item) {
  return products.find((p) =>
    String(p.slug || "").toLowerCase() === item.slug ||
    [p.name_fr, p.name_en, p.name_ar].some((v) => String(v || "").toLowerCase() === item.name.toLowerCase())
  );
}

function render() {
  app.innerHTML = `
    <div class="topbar"><p>Livraison 69 Wilayas <span>•</span> Livraison gratuite dès 10 000 DZD</p></div>
    <header class="site-header">
      <a class="brand-lockup" href="/" aria-label="MISS VELVORIA — Maison de Joaillerie">
        <img class="header-logo" src="/images/miss-velvoria-wordmark.webp" alt="MISS VELVORIA">
      </a>
      <nav class="main-nav" aria-label="Navigation principale">
        <a href="#collection">LA COLLECTION</a>
        <a href="#maison">LA MAISON</a>
        <a href="#services">L'EXPÉRIENCE</a>
      </nav>
    </header>
    <main>
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-photo-wrap">
          <img class="hero-photo" src="/images/hero-victorian.jpg" alt="Parure de perles et pierres bordeaux sur soie champagne">
        </div>
        <div class="hero-copy">
          <p class="hero-kicker">MISS VELVORIA <span>—</span> MAISON DE JOAILLERIE</p>
          <h1 id="hero-title">L'ÉLÉGANCE<br>EN SILENCE</h1>
          <p class="hero-description">Une allure précieuse. Des détails qui ne passent jamais inaperçus.</p>
          <a class="discover-button" href="#collection">DÉCOUVRIR LA COLLECTION <span aria-hidden="true">↗</span></a>
          <p class="hero-signature">L'art du détail, tout simplement.</p>
        </div>
      </section>

      <section class="signature" id="collection" aria-labelledby="collection-title">
        <p class="section-kicker">SÉLECTION EXCLUSIVE</p>
        <h2 id="collection-title">COLLECTION SIGNATURE</h2>
        <p class="section-subtitle">Des pièces choisies pour leur éclat et leur caractère.</p>
        <div class="product-grid">
          ${featured.map((item, index) => `
            <button class="product-card" type="button" data-product="${index}" aria-label="Découvrir ${item.name}">
              <span class="product-image"><img src="${item.image}" alt="${item.name}" loading="lazy"></span>
              <span class="product-name">${item.name}</span>
              <span class="product-discover">DÉCOUVRIR LA PIÈCE <span aria-hidden="true">↗</span></span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="maison-section" id="maison" aria-labelledby="maison-title">
        <div class="maison-ornament" aria-hidden="true">✧</div>
        <p class="section-kicker">L'UNIVERS VELVORIA</p>
        <h2 id="maison-title">Le charme se révèle<br>dans les détails.</h2>
        <p class="maison-copy">MISS VELVORIA célèbre une élégance féminine, affirmée et intemporelle. Une sélection pensée pour celles qui savent que le raffinement n'a pas besoin d'en faire trop.</p>
        <span class="maison-rule" aria-hidden="true"></span>
        <p class="maison-motto">L'ÉLÉGANCE EN SILENCE</p>
      </section>

      <section class="experience-section" id="services" aria-label="L'expérience MISS VELVORIA">
        <div class="experience-item">
          <span class="experience-symbol" aria-hidden="true">✧</span>
          <p class="experience-title">SÉLECTION RAFFINÉE</p>
          <p class="experience-copy">Des détails choisis avec attention.</p>
        </div>
        <div class="experience-item">
          <span class="experience-symbol" aria-hidden="true">◇</span>
          <p class="experience-title">PRÉSENTATION SOIGNÉE</p>
          <p class="experience-copy">Le plaisir commence dès l'ouverture.</p>
        </div>
        <div class="experience-item">
          <span class="experience-symbol" aria-hidden="true">⌖</span>
          <p class="experience-title">LIVRAISON NATIONALE</p>
          <p class="experience-copy">À travers les 69 wilayas.</p>
        </div>
      </section>
    </main>
    <footer class="site-footer">
      <img class="footer-logo" src="/images/velvoria-emblem.webp" alt="VELVORIA">
      <p class="footer-name">MISS VELVORIA</p>
      <p class="footer-subtitle">MAISON DE JOAILLERIE</p>
      <p class="footer-motto">L'ÉLÉGANCE EN SILENCE</p>
      <p class="copyright">© 2026 MISS VELVORIA. TOUS DROITS RÉSERVÉS.</p>
    </footer>
    <dialog class="product-dialog" id="product-dialog">
      <button class="dialog-close" id="dialog-close" type="button" aria-label="Fermer">×</button>
      <div id="product-detail"></div>
    </dialog>
  `;

  document.querySelector("#dialog-close").addEventListener("click", () => document.querySelector("#product-dialog").close());
  document.querySelectorAll(".product-card").forEach((card) =>
    card.addEventListener("click", () => showProduct(Number(card.dataset.product)))
  );
}

function showProduct(index) {
  const item = featured[index];
  const product = productFor(item);
  const detail = document.querySelector("#product-detail");
  detail.innerHTML = `
    <p class="eyebrow">COLLECTION SIGNATURE</p>
    <h2>${item.name}</h2>
    <img class="detail-image" src="${item.image}" alt="${item.name}">
    ${product?.price_dzd != null ? `<p class="detail-price">${money(product.price_dzd)}</p>` : ""}
  `;
  document.querySelector("#product-dialog").showModal();
}

async function loadProducts() {
  if (!db) return;
  const { data, error } = await db.from("products")
    .select("id,slug,name_ar,name_fr,name_en,price_dzd,is_active")
    .eq("is_active", true);
  if (!error && data) products = data;
}

render();
loadProducts();
