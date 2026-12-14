# Backend setup for MISS VELVORIA

## 1. Supabase database
Run `supabase/migrations/202612140001_store.sql` in the Supabase SQL Editor.

## 2. Connect the project
Set these build environment variables in the hosting provider:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Never use a Supabase service-role key in VITE_ variables or browser code.

## 3. Telegram order alerts
Deploy the Edge Function `notify-new-order` (the included `supabase/config.toml` requires a valid Supabase JWT) and configure these Supabase function secrets:
- `TELEGRAM_BOT_TOKEN` — the existing bot token (keep private)
- `TELEGRAM_CHAT_ID` — the private chat ID for the store owner

The function sends only new order notifications. The database remains the source of truth for orders and inventory.

## 4. Create the private administrator
Create an account in Supabase Authentication, then add that account's UUID to `public.admin_users` from the SQL Editor:
```sql
insert into public.admin_users(user_id)
select id from auth.users where email = 'YOUR_ADMIN_EMAIL';
```
Do not make the admin table publicly writable.

## 5. Launch checklist
- Add real product photos, Arabic/French/English names, DZD prices and stock.
- Confirm the exact delivery fees and delivery coverage before showing them to customers.
- Test one order end-to-end and verify stock reduction, admin visibility and Telegram alert.
- Configure a hosting provider and custom domain; only then share the public store link.
