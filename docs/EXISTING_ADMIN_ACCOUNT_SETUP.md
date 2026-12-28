# Muzi-ke: designate the existing Firebase account as administrator

This checklist keeps the existing creator sign-in unchanged. It does **not** grant administrator rights merely because someone can sign in, and it does not require enabling Cloud Storage or Blaze billing.

## Current status

- Existing Firebase Email/Password sign-in works.
- Creator release metadata saves in Firestore.
- `admin.html` is a static preview only.
- No admin role is assigned yet; no moderation actions should be enabled.

## Safe setup sequence

1. Sign in to the existing Muzi-ke account at the main site and confirm it is the account you control.
2. Open Firebase Authentication in the console and find that account's user record. Copy its Firebase **UID** (not its password or verification code) for your own setup notes.
3. Do **not** add an `isAdmin` field to Firestore and trust it. A creator must not be able to grant themselves admin privileges.
4. When a trusted backend is available, use Firebase Admin SDK in a private, trusted environment to set a custom claim on the exact UID, for example `{ admin: true }`. Never put service-account JSON or private keys in GitHub, browser JavaScript, or chat.
5. After assigning the claim, sign out and sign back in (or force-refresh the ID token) and verify the claim only in trusted backend code. A UI check alone is not security.
6. Enforce the claim on every moderation queue read and status-change request. Record reviewer UID, timestamp, and reason. Reject any attempt by a creator to modify their own moderation status.
7. Test with three sessions: signed out, normal creator, and administrator.

## Billing

This documentation and the static preview need no billing upgrade. A trusted serverless backend or other production service may have billing requirements; review current pricing and obtain the billing owner's authorization before enabling anything.

## Console

Firebase Authentication: https://console.firebase.google.com/project/musi-ke-d1e9b/authentication

Never share passwords, email verification codes, service-account private keys, or billing credentials. The Firebase web config is public client configuration; it is not an admin credential.
