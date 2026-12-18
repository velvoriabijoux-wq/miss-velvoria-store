# MISS VELVORIA — setup & launch

## Application
- Public storefront: multilingual-ready catalogue, product details, cart and guest checkout.
- Admin area: open \`/admin\`, sign in with the private administrator account, add/edit products, upload product photos, set prices and stock, and update order status.
- Customers do not create accounts. Checkout collects the minimum delivery information and submits the order through the \`create-order\` Supabase Edge Function.
- Product photos are stored in the public \`velvoria-products\` bucket. Only authenticated store administrators can upload or change files.

## Supabase project
Project ref: \`ygokaaeqehbxjwxwrbpm\`

The database and the following Edge Functions are already provisioned:
- \`create-order\`: validates guest checkout, calculates totals from database prices, saves the order atomically, deducts stock, and sends the Telegram notification when bot secrets are configured.
- \`claim-admin\`: one-time first administrator activation. Never remove its server-side verification.
- Database migrations are in \`supabase/migrations\`. The live database already has the migrations applied; do not re-run the initial schema migration against the live project.

## Vercel environment variables
Configure these for Preview and Production:
- \`VITE_SUPABASE_URL\` = the Supabase project URL.
- \`VITE_SUPABASE_PUBLISHABLE_KEY\` = the legacy Supabase anon JWT key (public browser key). Never put a service-role or secret key in a \`VITE_\` variable.

After adding or changing environment variables, redeploy the project.

## First administrator
1. Open the deployed site and go to \`/admin\`.
2. On first setup, create the administrator account with an email and a strong password.
3. Enter the one-time activation code supplied privately by the store owner.
4. If email confirmation is enabled in Supabase Auth, confirm the email, return to \`/admin\`, then sign in and enter the activation code in the first-login field.
5. Once claimed, the activation code is consumed and only users in \`public.admin_profiles\` can access the dashboard.

Do not add administrator UUIDs manually through a public client, and do not expose the activation code in source control.

## Server-side secrets
Keep these only in Supabase Edge Function secrets:
- \`SUPABASE_SERVICE_ROLE_KEY\` (or the supported Supabase secret-key configuration)
- \`TELEGRAM_BOT_TOKEN\`
- \`TELEGRAM_CHAT_ID\`

Never place these values in GitHub, browser code, or Vercel \`VITE_\` variables.

## Before accepting real orders
- Add each real product photo, price, stock quantity and accurate description through \`/admin\`.
- Check delivery charges and the exact wilaya coverage in store settings.
- Place a test order and verify the order appears in the admin panel and Telegram.
- Confirm that cancelling an unshipped order restores stock, and reactivating it deducts stock again only when stock is available.
- Test the deployed storefront on a phone before sharing the link.
