# Identity & Access

## Purpose

Provide one account and a consistent, secure sign-in experience across Android, iOS, and Web.

## Identity provider

Supabase Auth is the identity provider. Family Care owns the user experience and application-level authorization, but it does not store password hashes or invent its own token system.

### Initial sign-in method

- Email + password.
- Email confirmation required before an account is treated as fully activated.
- Password reset by email.
- Sign out on the current device.
- Session refresh handled by the supported Supabase SDK.
- Social sign-in is not enabled in this first slice.

The hosted Auth settings, Site URL, redirect allow-list, and production SMTP must be reviewed before enabling public registration. Do not guess redirect domains or use a placeholder production email service.

## Account lifecycle

1. Registration: validate email and password locally, submit to Supabase Auth, and show a neutral confirmation message.
2. Email confirmation: redirect only to an allow-listed Family Care URL or verified app deep link.
3. Profile: create or complete the matching `public.profiles` row after successful account verification/sign-in. The profile row is application data, not proof of authorization.
4. Sign in: authenticate with email and password; obtain the session from Supabase Auth.
5. Restore session: ask the SDK for the current session and refresh it through the SDK's supported mechanism.
6. Password recovery: request a reset email with a configured redirect; after the recovery callback, collect a new password and call the Auth update operation.
7. Sign out: revoke/sign out the current session through Auth and clear app-local sensitive state.

Do not reveal whether an email address is registered. Password-reset responses must be neutral to prevent account enumeration.

## Session handling

- Store native refresh/session credentials only using the SDK's secure platform storage integration backed by Android Keystore or iOS Keychain.
- On Web, use the supported SSR/cookie integration when server rendering is introduced; never place service-role credentials in browser code.
- Keep access tokens short-lived according to project policy and let the SDK refresh sessions.
- Provide current-device sign-out. Add remote session management/revocation as a later, separately tested feature.
- Never log passwords, access tokens, refresh tokens, recovery tokens, or full authentication callback URLs.

## Authorization model

Authentication answers "who signed in?". Family Care authorization answers "what may this person do?".

- Use `auth.uid()` and database membership/permission records for access checks.
- Do not authorize using user-editable `raw_user_meta_data` / `user_metadata`.
- Family roles and granular permissions belong in database records and must be checked server-side/RLS.
- Every exposed table must have RLS enabled and least-privilege grants.
- Client apps use only a publishable key. A secret/service-role key must never be shipped to Android, iOS, or Web.

## Profile rules

`public.profiles.id` references `auth.users.id`. A profile's display name and locale are user-facing preferences only. They never grant family membership or elevated permissions.

The current schema permits a user to insert/update only their own profile row. Profile provisioning should be idempotent and must not create family memberships automatically.

## Biometrics

Family Care may provide its own branded biometric screen and settings. Actual verification is delegated to:
- Android BiometricPrompt / platform credential APIs.
- iOS LocalAuthentication / Secure Enclave-backed platform APIs.

Family Care must not collect, upload, or store fingerprint/face templates or biometric images. Biometrics unlock a locally protected session; they do not replace server-side account authentication or authorization.

## Age-appropriate and family-safe design

- Explain account and family linking in plain language.
- Make family roles and permissions visible.
- Do not implement hidden monitoring, secret message reading, or covert collection.
- Ask for the minimum platform permissions needed and explain why before requesting them.
- Provide clear sign-out and account recovery paths.

## Implementation status

This document defines the first implementation contract. No hosted Auth provider settings, redirect URLs, SMTP credentials, or client app runtime have been configured yet.
