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
let musicPlaying = false;

const money = (value) => new Intl.NumberFormat("fr-DZ").format(value) + " DZD";
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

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
      <button class="music-button" id="music-toggle" type="button" aria-pressed="false">
        <span class="music-icon" aria-hidden="true">♫</span><span id="music-label">Now Playing Classical</span>
      </button>
      <a class="brand-lockup" href="/" aria-label="MISS VELVORIA — Maison de Joaillerie">
        <img class="header-logo" src="/images/miss-velvoria-wordmark.webp" alt="MISS VELVORIA">
      </a>
    </header>
    <main>
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-photo-wrap"><img class="hero-photo" src="/images/hero-parure.webp" alt="Parure de perles et pierres bordeaux sur soie champagne"></div>
        <div class="hero-copy">
          <h1 id="hero-title">L'ÉLÉGANCE EN SILENCE</h1>
          <p class="hero-description">Des accessoires élégants, sélectionnés pour leur qualité et leur finition.</p>
          <a class="discover-button" href="#collection">DÉCOUVRIR</a>
        </div>
      </section>
      <section class="signature" id="collection" aria-labelledby="collection-title">
        <h2 id="collection-title">COLLECTION SIGNATURE</h2>
        <p class="section-subtitle">Nos créations les plus appréciées.</p>
        <div class="product-grid">
          ${featured.map((item, index) => `
            <button class="product-card" type="button" data-product="${index}" aria-label="Découvrir ${item.name}">
              <span class="product-image"><img src="${item.image}" alt="${item.name}" loading="lazy"></span>
              <span class="product-name">${item.name}</span>
            </button>
          `).join("")}
        </div>
      </section>
    </main>
    <footer class="site-footer">
      <img class="footer-logo" src="/images/velvoria-emblem.webp" alt="VELVORIA">
      <p class="footer-name">MISS VELVORIA MAISON DE JOAILLERIE</p>
      <p class="copyright">© 2026 MISS VELVORIA <span aria-hidden="true">•</span> Music: <a href="https://amclassical.com/creativecommons.shtml" target="_blank" rel="noopener noreferrer">A-M Classical</a></p>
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
  document.querySelectorAll(".product-card").forEach((card) =>
    card.addEventListener("click", () => showProduct(Number(card.dataset.product)))
  );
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
      button.classList.add("is-playing");
    } catch {
      label.textContent = "Music unavailable";
    }
  } else {
    audio.pause();
    musicPlaying = false;
    button.setAttribute("aria-pressed", "false");
    button.classList.remove("is-playing");
  }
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
