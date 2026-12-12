# iOS identity integration

Use the supported Supabase Swift SDK with Swift + SwiftUI.

Required screens:
- Sign up
- Sign in
- Email confirmation pending
- Forgot password
- Set new password
- Account/session settings

Persist session credentials only through Keychain-backed storage supported by the SDK. Never store passwords or tokens in UserDefaults or logs.

Biometric unlock must use LocalAuthentication and platform-protected Keychain/Secure Enclave facilities. Family Care may own the UI, but must not collect or store biometric templates. Treat biometric unlock as local session protection, not a replacement for Supabase authentication.
