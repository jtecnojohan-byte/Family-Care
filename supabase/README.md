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

The hosted migration is recorded in Supabase. The local CLI-generated migration file still needs to be created and committed when the project is initialized with the Supabase CLI; do not invent a migration version or treat this README as a substitute for that SQL file.

Never commit `.env`, database passwords, publishable keys tied to private config, or secret/service-role keys. Client apps must never contain a secret/service-role key.