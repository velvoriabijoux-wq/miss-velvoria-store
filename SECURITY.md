# Security notes — MISS VELVORIA

## Non-negotiable rules
- Never commit .env files, database passwords, service-role keys, bot tokens, or private credentials.
- Never put Supabase service-role/secret keys in browser code or variables prefixed with VITE_.
- Keep Row Level Security enabled on every exposed table. The migration grants public read access only to active catalogue content and denies direct anonymous order writes.
- Customer orders are accepted through the server-side create-order Edge Function, which validates fields, re-reads authoritative product prices and stock, and calculates totals on the server.
- Admin access is controlled by rows in admin_profiles. Create the first admin profile manually only after verifying the owner's authenticated user UUID.
- Configure STORE_ALLOWED_ORIGIN to the exact production origin before deploying the order function. Do not use a wildcard origin.
- Add platform-level rate limiting / WAF and bot protection before launch. Origin checks are not authentication and do not stop non-browser clients.
- Add atomic stock reservation (database transaction/RPC), idempotency keys, phone verification or abuse controls, and delivery-fee-by-wilaya rules before accepting real traffic.
- Run Supabase Security Advisor and RLS tests before launch.

## Current status
This is an initial secure-by-default foundation, not a security certification. It has not yet been deployed or penetration-tested. No website can honestly be described as impossible to hack.
