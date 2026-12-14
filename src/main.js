import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const db = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const featured = [
  { name: "Parure Royale", key: "parure-royale" },
  { name: "Boucles Velours", key: "boucles-velours" },
  { name: "Bracelet Doré", key: "bracelet-dore" },
  { name: "Bague Couronne", key: "bague-couronne" },
];

const app = document.querySelector("#app");
let products = [];
let musicPlaying = false;

function productFor(item) {
  return products.find((p) =>
    [p.name_fr, p.name_en, p.name_ar, p.slug].some((v) =>
      String(v || "").toLocaleLowerCase().includes(item.name.toLocaleLowerCase()) ||
      String(v || "").toLocaleLowerCase().includes(item.key)
    )
  );
}

function render() {
  app.innerHTML = `
    <div class="topbar">
      <p>Livraison 69 Wilayas <span aria-hidden="true">•</span> Livraison gratuite dès 10 000 DZD</p>
    </div>

    <header class="site-header">
      <button class="music-button" id="music-toggle" type="button" aria-pressed="false">
        <span class="music-icon" aria-hidden="true">♫</span>
        <span id="music-label">Now Playing Classical</span>
      </button>
      <a class="brand-lockup" href="/" aria-label="MISS VELVORIA Maison de Joaillerie">
        <span class="brand-crown" aria-hidden="true">♕</span>
        <span class="brand-name">VELVORIA</span>
        <span class="brand-subtitle">MISS VELVORIA <i></i> MAISON DE JOAILLERIE</span>
      </a>
    </header>

    <main>
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-photo-wrap">
          <div class="hero-photo" id="hero-photo" role="img" aria-label="Parure sur soie champagne">
            <span class="photo-fallback" id="hero-fallback" aria-hidden="true"></span>
          </div>
        </div>
        <div class="hero-copy">
          <p class="eyebrow">MISS VELVORIA — MAISON DE JOAILLERIE</p>
          <h1 id="hero-title">L'ÉLÉGANCE EN SILENCE</h1>
          <p class="hero-description">Des accessoires élégants, sélectionnés pour leur qualité et leur finition.</p>
          <a class="discover-button" href="#collection">DÉCOUVRIR</a>
        </div>
      </section>

      <section class="signature" id="collection" aria-labelledby="collection-title">
        <p class="eyebrow">MISS VELVORIA</p>
        <h2 id="collection-title">COLLECTION SIGNATURE</h2>
        <p class="section-subtitle">Nos créations les plus appréciées.</p>
        <div class="product-grid" id="product-grid">
          ${featured.map((item, index) => {
            const p = productFor(item);
            const image = p?.image_url || "";
            return `
              <button class="product-card" type="button" data-product="${index}" aria-label="Voir ${item.name}">
                <span class="product-image">${image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(item.name)}" loading="lazy">` : '<span class="product-image-fallback" aria-hidden="true"></span>'}</span>
                <span class="product-name">${item.name}</span>
              </button>`;
          }).join("")}
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-emblem" aria-hidden="true">
        <span>♕</span><b>VELVORIA</b>
      </div>
      <p class="footer-name">MISS VELVORIA MAISON DE JOAILLERIE</p>
      <p class="copyright">© 2026 MISS VELVORIA</p>
    </footer>

    <dialog class="product-dialog" id="product-dialog">
      <button class="dialog-close" id="dialog-close" type="button" aria-label="Fermer">×</button>
      <div id="product-detail"></div>
    </dialog>
    <audio id="classical-audio" preload="none" loop>
      <source src="https://amclassical.com/mp3/amclassical_beethoven_fur_elise.mp3" type="audio/mpeg">
    </audio>
  `;

  document.querySelector("#music-toggle").addEventListener("click", toggleMusic);
  document.querySelector("#dialog-close").addEventListener("click", () => document.querySelector("#product-dialog").close());
  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => showProduct(Number(card.dataset.product)));
  });
  const firstWithImage = products.find((p) => p.image_url);
  if (firstWithImage?.image_url) {
    const hero = document.querySelector("#hero-photo");
    hero.style.backgroundImage = `url("${String(firstWithImage.image_url).replaceAll('"', '%22')}")`;
    hero.classList.add("has-image");
    document.querySelector("#hero-fallback").hidden = true;
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function toggleMusic() {
  const audio = document.querySelector("#classical-audio");
  const button = document.querySelector("#music-toggle");
  const label = document.querySelector("#music-label");
  if (!musicPlaying) {
    try {
      await audio.play();
      musicPlaying = true;
      button.setAttribute("aria-pressed", "true");
      label.textContent = "Now Playing Classical";
      button.classList.add("is-playing");
    } catch {
      label.textContent = "Music unavailable";
    }
  } else {
    audio.pause();
    musicPlaying = false;
    button.setAttribute("aria-pressed", "false");
    label.textContent = "Now Playing Classical";
    button.classList.remove("is-playing");
  }
}

function showProduct(index) {
  const item = featured[index];
  const product = productFor(item);
  const dialog = document.querySelector("#product-dialog");
  const detail = document.querySelector("#product-detail");
  const price = product?.price_dzd;
  detail.innerHTML = `
    <p class="eyebrow">COLLECTION SIGNATURE</p>
    <h2>${item.name}</h2>
    ${product?.image_url ? `<img class="detail-image" src="${escapeHtml(product.image_url)}" alt="${escapeHtml(item.name)}">` : ""}
    ${price != null ? `<p class="detail-price">${new Intl.NumberFormat("fr-DZ").format(price)} DZD</p>` : ""}
  `;
  dialog.showModal();
}

async function loadProducts() {
  if (!db) return;
  const { data, error } = await db
    .from("products")
    .select("id,slug,name_ar,name_fr,name_en,price_dzd,image_url,is_active")
    .eq("is_active", true);
  if (!error && data) {
    products = data;
    render();
  }
}

render();
loadProducts();
