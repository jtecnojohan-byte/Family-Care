# Supabase

Project: `Family Care` (`ftivnhthakvzqhhpvwib`)

Region: `sa-east-1`

## Database foundation

The hosted project currently has its first schema migration applied: `initial_identity_and_families`.

It creates:

- `public.profiles`
- `public.families`
- `public.family_members`

All three tables have Row Level Security enabled. Access is granted explicitly to the `authenticated` role and restricted by RLS policies.

## Migration source

The hosted migration is recorded in Supabase. The matching SQL migration is committed at `supabase/migrations/20261211231258_initial_identity_and_families.sql`. Keep future schema changes in versioned migration files and verify the hosted migration history after applying them.

Never commit `.env`, database passwords, publishable keys tied to private config, or secret/service-role keys. Client apps must never contain a secret/service-role key.