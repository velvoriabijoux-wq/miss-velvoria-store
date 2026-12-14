# MISS VELVORIA Store

A mobile-first trilingual accessories storefront for MISS VELVORIA.

## Included in the repository
- Arabic, French and English storefront with RTL Arabic layout
- Product catalogue with multilingual names/descriptions, DZD pricing, image URLs and stock
- Persistent shopping bag and cash-on-delivery checkout
- Atomic order creation and stock deduction in Supabase
- Private Supabase-authenticated administration for products, inventory and orders
- Telegram order notification through a server-side Supabase Edge Function

## Backend and launch
See [DEPLOYMENT.md](DEPLOYMENT.md) for database setup, environment variables, Telegram secrets, administrator setup and launch checks.

## Important launch status
The code and backend setup files are committed, but this repository alone is not a live store. A Supabase project, its public URL/key, the existing Telegram bot credentials configured as server-side secrets, real product photos/prices/stock, and a hosting deployment still need to be connected and tested before accepting customers.
