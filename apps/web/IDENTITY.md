# Web identity integration

The web app will use Supabase Auth with the supported Next.js SSR integration.

Required routes:
- `/sign-up`
- `/sign-in`
- `/forgot-password`
- `/update-password`
- `/auth/callback`

Use the PKCE flow for the server-rendered web client. Configure exact production and development redirect URLs in Supabase before enabling the flow. Do not use wildcard redirects in production.

Environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

These are public client configuration values, not secrets. Never add a service-role or secret key to any `NEXT_PUBLIC_*` variable.

Implement neutral success messages for registration and password reset. Validate sessions server-side for protected pages; do not rely only on client-side route guards.
