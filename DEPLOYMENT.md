# MISS VELVORIA — deployment and administration

## Storefront
The live source for this build is `storefront-preview/`. It is a static, mobile-first storefront with Arabic, French and English, product search and categories, a persistent cart, product details, and cash-on-delivery checkout.

The Supabase project URL and publishable key are in `storefront-preview/config.js`. The publishable key is designed for browser use. Never put a Supabase service-role or secret key in this file or any other browser asset.

## Database
The project already contains the store tables: products, product_images, categories, orders, order_items, store_settings and admin_profiles. The migration `supabase/migrations/202612150001_velvoria_admin_bootstrap_atomic_checkout.sql` records the first-admin bootstrap and hardened atomic checkout function. It has already been applied to the connected Supabase project.

The order Edge Function calls `place_store_order` using the server-side service key. The database transaction checks current prices and stock, creates the order and order lines, and decrements stock atomically. The function is restricted to the service_role; public clients cannot call it directly.

## First administrator setup
1. Open `/admin.html`.
2. Choose **إنشاء حساب الإدارة** and register using the owner's email address and a password you choose (at least 8 characters).
3. If Supabase asks for email confirmation, confirm the email, return to `/admin.html`, and sign in.
4. Enter the one-time bootstrap code supplied separately in the setup instructions. It is consumed once and the first authenticated account becomes the admin.
5. After activation, sign in normally. Do not share the bootstrap code.

The admin page can create/edit products, upload product photos to the `velvoria-products` Storage bucket, set prices and stock, manage order statuses and notes, edit store settings, and change the signed-in administrator's password. Access is enforced by Supabase Auth and RLS; the admin page URL itself is not the security boundary.

## Telegram notifications
The `create-order` Edge Function sends a Telegram message when both server-side secrets `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are configured in Supabase Edge Function secrets. They must never be placed in browser code. If the existing bot secrets are not present, orders still save normally but Telegram notifications remain inactive.

## Before accepting customer orders
- Upload the actual product photographs and set each price and stock quantity in the admin panel.
- Confirm delivery fees and coverage.
- Place a controlled test order using a product with a non-zero price and stock; verify the order appears in the admin panel and stock decreases.
- Confirm Telegram delivery if the secrets are configured.
- Add a custom domain only after the preview is approved.
