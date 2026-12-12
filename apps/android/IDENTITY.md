# Android identity integration

Use the supported Supabase Kotlin SDK with Kotlin + Jetpack Compose.

Required screens:
- Sign up
- Sign in
- Email confirmation pending
- Forgot password
- Set new password
- Account/session settings

Use Android Keystore-backed secure storage for persisted session credentials through a maintained SDK-supported storage adapter. Do not store passwords or tokens in plain preferences, logs, or files.

Biometric unlock must use Android's platform biometric/credential APIs. Family Care may own the UI, but must not access or store biometric templates. Treat biometric unlock as local session protection, not a replacement for Supabase authentication.
