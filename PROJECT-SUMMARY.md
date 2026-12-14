# MISS VELVORIA — Complete Project Handover

_Last assembled: 14 December 2026. This document records verified infrastructure, historical owner-provided details, and outstanding work. "Not verified" means it must not be treated as configured or working._

## 1. Project identity and owner requirements

- Brand: **MISS VELVORIA** (not simply VELVORIA).
- Owner's GitHub username: `velvoriabijoux-wq`.
- Intended market: Algeria; prices in DZD.
- Intended delivery coverage: 69 wilayas (owner-provided requirement; delivery prices/coverage rules still need configuration).
- Store goal: a real, secure, mobile-first e-commerce website with product catalog, cart, checkout, stock control, private admin dashboard and Telegram order alerts.
- Owner is not comfortable coding and prefers direct implementation, clear steps and minimal unnecessary questions.
- No scheduled monitoring or recurring automation is wanted. Do not create one.

## 2. GitHub

- Repository: `velvoriabijoux-wq/miss-velvoria-store`
- URL: https://github.com/velvoriabijoux-wq/miss-velvoria-store
- Default branch: `main`
- Visibility: public.
- Connected GitHub permissions reported by repository search: admin, maintain, push, pull, triage.
- Owner account email previously shown by the owner in a GitHub settings screenshot: `velvoriabijoux@gmail.com` (historical user-provided observation; re-check if needed).
- A previous attempt to create `package.json` using the ChatGPT GitHub integration failed with HTTP 403, "Resource not accessible by integration"; no file was created by that attempt.
- A later repository search (14 Dec 2026) reported repository size 2220, unlike an earlier inspection that reported size 0. The repo may have changed since that earlier inspection. A fetch of `README.md` and `PROJECT-SUMMARY.md` returned 404 at the time of inspection; GitHub code search did not return file results. Do not assume the repo is empty without a fresh tree/file listing. Default branch remains `main`.
- Exact current full folder/file inventory: **not established in this inspection**. Verify before overwriting or adding files.
- This file is intended to be committed at repository root as `PROJECT-SUMMARY.md`.

## 3. Vercel

Previously inspected connected Vercel context:
- Team name: `dshanous-9603's projects`
- Team slug: `dshanous-9603`
- Plan: Hobby.
- A project named `miss-velvoria-store` was not found in that inspection.
- No deployment URL, production deployment or preview deployment for this store was verified.
- Build settings for this store were not configured/verified.
- Vercel account email: **not reliably verified**. Do not assume it is the same as GitHub email.
- Re-check Vercel project list and deployments before treating this status as current.

## 4. Supabase

A connected Supabase project was inspected and found healthy.

- Project name: `miss-velvoria-store`
- Project ref: `ygokaaeqehbxjwxwrbpm`
- Project URL: https://ygokaaeqehbxjwxwrbpm.supabase.co
- Region: `eu-west-1`
- PostgreSQL: 17
- Last observed status: `ACTIVE_HEALTHY`
- Project created: 13 December 2026.

### 4.1 Public database tables

All eight tables below were reported in schema `public`; RLS was enabled on all eight.

#### `categories`
- `id`: uuid, generated UUID, primary key
- `name_ar`: text
- `name_fr`: text
- `name_en`: text
- `slug`: text, unique
- `sort_order`: integer, default 0
- `is_active`: boolean, default true
- `created_at`: timestamptz, default now()
- `updated_at`: timestamptz, default now()

#### `products`
- `id`: uuid, generated UUID, primary key
- `category_id`: uuid, nullable, references categories
- `name_ar`, `name_fr`, `name_en`: text
- `slug`: text, unique
- `description_ar`, `description_fr`, `description_en`: text, default empty string
- `price_dzd`: integer, nonnegative
- `compare_at_price_dzd`: integer, nullable
- `sku`: text, nullable, unique
- `stock_quantity`: integer, default 0, nonnegative
- `is_active`: boolean, default false
- `is_featured`: boolean, default false
- `sort_order`: integer, default 0
- `created_at`, `updated_at`: timestamptz, default now()
- `image_url`: text, nullable
- `category_label`: text, nullable

#### `product_images`
- `id`: uuid, generated UUID, primary key
- `product_id`: uuid, references products
- `storage_path`: text
- `alt_ar`, `alt_fr`, `alt_en`: text, default empty string
- `sort_order`: integer, default 0
- `is_primary`: boolean, default false
- `created_at`: timestamptz, default now()

#### `admin_profiles`
- `user_id`: uuid, primary key, references auth.users.id
- `role`: text, default 'admin'; allowed roles: admin, manager
- `created_at`: timestamptz, default now()

#### `orders`
- `id`: uuid, generated UUID, primary key
- `order_number`: bigint, generated identity, unique
- `customer_name`: text, length constraint 2–100
- `phone`: text, length constraint 7–25
- `wilaya_code`: smallint, range 1–69
- `wilaya_name`: text
- `commune`: text, length constraint 2–100
- `address`: text, length constraint 5–300
- `customer_note`: text, default empty, max 500
- `language`: text, default 'ar'; allowed ar, fr, en
- `status`: text, default 'pending'; allowed pending, confirmed, preparing, shipped, delivered, cancelled
- `payment_method`: text, default 'cash_on_delivery'; allowed cash_on_delivery, hand_to_hand
- `subtotal_dzd`: integer, nonnegative
- `delivery_fee_dzd`: integer, default 0, nonnegative
- `total_dzd`: integer
- `admin_note`: text, default empty, max 1000
- `created_at`, `updated_at`: timestamptz, default now()

#### `order_items`
- `id`: uuid, generated UUID, primary key
- `order_id`: uuid, references orders
- `product_id`: uuid, nullable, references products
- `product_name_snapshot`: text
- `sku_snapshot`: text, nullable
- `unit_price_dzd`: integer, nonnegative
- `quantity`: integer, range 1–20
- `line_total_dzd`: integer

#### `store_settings`
- `id`: boolean, primary key/check, default true
- `store_name`: text, default MISS VELVORIA
- `currency`: text, default DZD; constrained to DZD
- `delivery_fee_default_dzd`: integer, default 0, nonnegative
- `whatsapp_number`: text, nullable
- `instagram_url`: text, nullable
- `announcement_ar`, `announcement_fr`, `announcement_en`: text, default empty
- `updated_at`: timestamptz, default now()

### 4.2 Observed row counts and settings

At the last database inspection:
- categories: 0
- products: 0
- product_images: 0
- admin_profiles: 0
- orders: 0
- order_items: 0
- store_settings: 1
- Supabase Auth users: 0
- Storage objects in product bucket: 0

The single settings row showed:
- store_name: MISS VELVORIA
- currency: DZD
- delivery_fee_default_dzd: 0
- whatsapp_number: NULL
- instagram_url: NULL
- announcement_ar/fr/en: empty.

No current product images or product image URLs were found in the database or storage.

### 4.3 Storage bucket

- Bucket: `velvoria-products`
- Public: true
- Max file size: 8 MB
- Allowed MIME types: image/jpeg, image/png, image/webp
- Observed files: 0.
- Public object URL pattern: `https://ygokaaeqehbxjwxwrbpm.supabase.co/storage/v1/object/public/velvoria-products/FILE_PATH`. No actual FILE_PATHs exist/are known yet.

### 4.4 RLS policies observed

- `admin_profiles`: authenticated user reads their own admin profile (`user_id = auth.uid()`).
- `categories`: admin-profile-gated management; public read of active categories.
- `products`: admin-profile-gated management; public read of active products.
- `product_images`: admin-profile-gated management; public read of images belonging to active products.
- `orders`: admin-profile-gated management.
- `order_items`: admin-profile-gated management.
- `store_settings`: admin-profile-gated management; public read of row where id = true.
- Storage bucket policies: admin-profile-gated insert/update/delete; public read of objects in `velvoria-products`.

Important: `admin_profiles` and Supabase Auth users were both empty at inspection. Admin policies exist but an administrator login/profile has not been established or tested.

### 4.5 SQL functions and triggers

Functions observed:
- `public.place_store_order(p_customer_name, p_phone, p_wilaya_code, p_wilaya_name, p_commune, p_address, p_customer_note, p_items)`: validates order details and items, checks product availability/stock, calculates totals, creates order/order items and decrements stock; returns order UUID. SECURITY DEFINER, fixed search_path public. EXECUTE granted to anon, authenticated and postgres.
- `public.set_updated_at()`: updated timestamp helper.

Triggers:
- `categories_updated_at`
- `orders_updated_at`
- `products_updated_at`
- `settings_updated_at`

Each runs before update and calls `set_updated_at()`.

### 4.6 Deployed Supabase Edge Function

- Name: `create-order`
- ID: `eb211149-4643-4421-b261-a5ec59b38d31`
- Version: 3
- Status: ACTIVE
- JWT verification: enabled
- Endpoint: https://ygokaaeqehbxjwxwrbpm.supabase.co/functions/v1/create-order

Observed behavior:
- Accepts POST and OPTIONS.
- Checks request origin against `STORE_ALLOWED_ORIGIN`.
- Limits request body to 16,000 bytes.
- Validates customer name, phone, wilaya, commune, address and items.
- Checks product IDs, active status and stock.
- Calculates subtotal and delivery fee from store settings.
- Creates order with cash_on_delivery.
- Inserts order items.
- Returns order number and total.

**Known critical bug:** the deployed Edge Function checks stock but does not decrement stock. It inserts order and item rows directly rather than calling the safe transactional `place_store_order` database function. Fix this before real orders; ensure atomic stock reservation/decrement and prevent overselling under concurrent orders. Do not trust browser-provided prices, totals or stock.

The Edge Function reads `STORE_ALLOWED_ORIGIN`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (fallback) and `SUPABASE_SECRET_KEYS` (reads default entry). Actual secret values were not retrieved. JWT verification is enabled; verify the public checkout request's authorization behavior before launch.

## 5. Telegram

Owner's requirement:
- Private bot notifications sent only to the store owner, not a public group/channel.
- Notify owner for every new order.
- Include order number, customer name/phone, products/quantities, wilaya/commune/address, subtotal, delivery fee, total, payment method and status.

Historical report from earlier assistant conversation:
- A Telegram bot and Bot Token/Chat ID were reportedly entered into a Floot builder.
- A /start test reportedly did not produce a message.
- Those details are not independently verified and are not present in the inspected GitHub repository or Supabase Edge Function.

Current verified status:
- Bot username: unknown.
- Token: unknown; do not request or publish it in this file.
- Chat ID: unknown.
- Telegram integration in current Supabase function: absent.
- Successful delivery test: not verified.

Suggested message layout (not yet implemented):
```
MISS VELVORIA — NEW ORDER
Order: #ORDER_NUMBER

CUSTOMER
Name: CUSTOMER_NAME
Phone: CUSTOMER_PHONE

DELIVERY
Wilaya: WILAYA_NAME
Commune: COMMUNE
Address: DELIVERY_ADDRESS

PRODUCTS
PRODUCT_NAME × QUANTITY
UNIT_PRICE DZD
LINE_TOTAL DZD

Subtotal: SUBTOTAL DZD
Delivery: DELIVERY_FEE DZD
TOTAL: TOTAL DZD
Payment: Cash on delivery
Status: Pending
```

Keep Telegram credentials in Supabase Edge Function secrets only, never in browser code or GitHub.

## 6. Products and prices previously provided by owner

These are historical owner-provided details, **not live database records**. There are currently zero product rows. Do not merge distinct products or guess which photo belongs to which price.

| Product description | Historical price |
|---|---:|
| Parure DIOR 4 pièces | 5,500 DZD |
| Parure ROBERTO 4 pièces | 5,300 DZD |
| Parure ROBERTO 4 pièces | 4,500 DZD |
| Parure ROBERTO 4 pièces | 4,900 DZD |
| Parure DIOR 4 pièces | 3,000 DZD |
| Duo ROBERTO en PLAQUÉ OR | 2,200 DZD |

Historical subtitle for the duo: "Meilleurs qualité sur le marché".

Owner said they will add final product photographs and prices themselves. Match each photo to the right item and price; never alter the accessory itself in product photos.

## 7. Website requirements and brand system

Desired pages:
- Home: luxury landing page and hero banner.
- Boutique: product catalog and categories.
- Product: detail, gallery, price, stock.
- Cart: add/remove/update quantity.
- Favorites: save products.
- Checkout: customer, phone, wilaya, commune, address, notes, payment method.
- Contact: brand contact and social links.
- Account: customer accounts if implemented.
- Admin: protected login and private dashboard.

Required features:
- Search.
- Favorites.
- Cart.
- Category/price/availability filters.
- Arabic, French and English language switch.
- Proper RTL layout for Arabic.
- WhatsApp contact/order option.
- Newsletter.
- Stock management and out-of-stock states.
- Crossed-out old price and promotional new price.
- Customer checkout/order submission.
- Private admin product/category/stock/order management.
- Telegram notifications for new orders.

Brand:
- Display name: MISS VELVORIA.
- Bordeaux: `#4A0E18`.
- Gold: `#C9A86A`.
- Beige: `#F5EAD8`.
- Supporting black; exact hex not supplied.
- Style: elegant, feminine, luxury, vintage/Victorian and cinematic.
- Mobile-first; visually refined, not generic or obviously AI-generated.
- Preserve original logo and product imagery.

Previously identified brand assets (shared in prior conversations, no verified public URLs):
1. Circular black-and-gold logo with burgundy bow.
2. Vertical floral decorative strip in pink/gold with V logo.
3. Instagram profile screenshot as brand reference.
4. Actual accessory/product photos.
Use those real assets when available; do not replace with generic graphics.

Typography: not finalized. No approved final slogan, homepage copy, banners or policy copy recorded. The only confirmed brand wording is MISS VELVORIA and the historical duo subtitle above. The three announcement fields in Supabase are empty.

Delivery/payment:
- Algeria, intended coverage 69 wilayas.
- DZD.
- Database supports cash_on_delivery and hand_to_hand.
- Owner has mentioned RedotPay Visa for Instagram payment information, but no website card processor has been configured.
- Owner has said they do not currently have commercial registration and want to avoid legal/payment complications.
- No BaridiMob integration established.
- Delivery fee is currently 0; configure actual fees before launch.
- WhatsApp number and Instagram URL are currently NULL in store settings.

## 8. Environment variable names

Found in deployed Edge Function source:
- `STORE_ALLOWED_ORIGIN`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_SECRET_KEYS`

Potential future Vite frontend variables (not verified/configured):
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Potential future Telegram server-side variables (not verified/configured):
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

No Vercel project variables were verified. Never put service-role keys, Supabase secret keys or Telegram bot tokens in frontend code or commit their values to GitHub. This document intentionally contains no secret values.

## 9. Exact implementation status

### Existing / observed
- Supabase project healthy.
- Eight public tables with RLS.
- Product storage bucket and policies.
- SQL order function with stock decrement.
- Timestamp helper and triggers.
- Active Supabase `create-order` Edge Function.
- Database schema supports localized products, discounts, stock, orders and order status.
- Repository exists and is public.

### Not built or not verified
- Complete current GitHub file inventory (must freshly inspect).
- React/Vite storefront source and UI.
- All requested pages.
- Search, cart, favorites, filters and language UI.
- Arabic RTL.
- Actual product/category records and photos.
- Working public checkout end-to-end.
- Correct atomic stock decrement in deployed Edge Function.
- Admin Auth user/profile and working dashboard.
- Admin product/category/order management UI.
- Telegram bot connection and delivered test alert.
- WhatsApp number and Instagram URL settings.
- Newsletter and customer account system.
- Final brand copy, typography, banner images and legal policies.
- Vercel project, build configuration and deployment.
- Production security and mobile checkout testing.

### Known risks
1. Edge Function does not decrement stock; overselling possible.
2. No admin Auth user/profile exists; admin dashboard is not operational.
3. Telegram delivery is unverified and absent from current Edge Function.
4. Product bucket is empty; no live catalog.
5. Delivery fee currently zero.
6. Vercel deployment not found in prior inspection.
7. GitHub write integration previously returned 403; diagnose connector/Codex write access, do not assume owner permissions are wrong.

## 10. Recommended next steps (in order)

1. Re-inspect the latest GitHub default-branch tree and preserve existing files. Repository size changed since the earlier empty-repo inspection.
2. Resolve a supported GitHub write workflow (Codex or properly authorized GitHub integration).
3. Inspect current Supabase schema/function source before modifying it.
4. Fix order creation to use one atomic database transaction for price validation, stock decrement and order insertion; test concurrent orders and duplicate submissions.
5. Establish secure Supabase Auth administrator and admin_profiles row; verify admin RLS.
6. Build React/Vite storefront connected to the existing Supabase project.
7. Implement FR/AR/EN with proper RTL; build catalog, product, cart, favorites, filters and checkout.
8. Build protected admin product, category, stock and order management.
9. Implement Telegram server-side notification and verify a real test message.
10. Add owner-approved product photos/prices, delivery fees, contact and social links.
11. Connect GitHub to Vercel, configure build settings/environment variables and deploy.
12. Test mobile browsing, checkout, order status, stock correctness, admin security and Telegram delivery before launch.

**Do not claim the store is complete until production checkout, atomic stock updates, administrator login, and Telegram notifications have all been tested.**
