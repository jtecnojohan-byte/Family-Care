# Architecture

Family Care is a cross-platform family digital-wellbeing application.

## Current foundation

- Android: Kotlin + Jetpack Compose.
- iOS: Swift + SwiftUI.
- Web: React + Next.js.
- Backend: Supabase (PostgreSQL and Auth), with specialized services added only when needed.
- Shared contracts and domain rules live in `packages/`.

## Initial domain

The first database slice contains user profiles, families, and family memberships. Authorization is enforced in PostgreSQL with Row Level Security (RLS).

## Non-negotiable design constraints

- No secret/service-role keys in client apps.
- No authorization decisions based on user-editable metadata.
- No hidden monitoring or collection of private conversations.
- Offline actions remain local until a connection is available.
- Biometric checks use the secure APIs provided by Android and iOS; Family Care never stores biometric templates.
- Platform capabilities are documented honestly; feature parity is not assumed.
