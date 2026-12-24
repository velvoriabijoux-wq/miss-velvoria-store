# MISS VELVORIA Mobile App

A separate Expo / React Native application for Android and iOS.

## Architecture

- The existing storefront remains untouched.
- The app lives in this `mobile-app/` directory and can later be deployed as a separate Vercel preview using this directory as its root.
- The mobile app will connect to the existing MISS VELVORIA Supabase project; it must not create a second product/order database.
- Public app access uses only the Supabase publishable/anon key. Never place a service-role or secret key in the app.
- Row Level Security remains the database access boundary.
- The current public RLS policies allow reading active products, categories, product images, and public store settings. They do not allow anonymous customer order inserts. Checkout must be implemented through a validated server-side function or narrowly scoped database RPC; never weaken RLS or ship a service-role key in the app.

## Current foundation

- Expo SDK 58 stable baseline
- Expo Router
- TypeScript strict mode
- Brand color tokens matching the storefront
- Arabic-first home, catalog, and categories screens
- Read-only product/category queries against the existing Supabase tables
- SecureStore-backed Supabase session storage scaffold

## Next implementation phases

1. Add the approved brand icon and splash assets.
2. Configure Supabase client and secure mobile session persistence.
3. Read active products and categories from the existing database.
4. Build product details, cart, checkout, and order tracking.
5. Add customer authentication and notifications.
6. Add build profiles and store release preparation.

## Local setup

Install dependencies from this directory with the Expo-compatible installer, then run `npx expo start`.
