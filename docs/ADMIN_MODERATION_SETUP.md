# Muzi-ke admin moderation: safe implementation plan

## Current status

- The public website is hosted as a static GitHub Pages site.
- Creator sign-in and creator-owned release metadata use Firebase Authentication and Firestore.
- `admin.html` is a static preview only. It must not read the moderation queue or change release status.
- Cloud Storage is not enabled because the project owner has not authorized billing.

## Why admin actions need a trusted backend

A browser page cannot securely grant itself administrator privileges. Do not add an editable `isAdmin` field to a user profile and trust it, and do not put a Firebase service-account key in GitHub Pages.

Use Firebase Authentication custom claims assigned only by a trusted, private environment using the Firebase Admin SDK. The Admin SDK credential must never be shipped to the browser or committed to the repository.

## Recommended staged implementation

### Stage 1 — keep the preview safe (no billing required)

- Keep approve/reject buttons disabled.
- Do not load all `releases` records from the public admin page.
- Continue allowing creators to read their own submissions only.
- Keep new submissions marked `pending_review`.
- Do not treat a status label or a hidden UI element as authorization.

### Stage 2 — define the authorization model

1. Choose a small set of trusted administrators and verify their identity outside the public website.
2. Assign a Firebase Authentication custom claim such as `admin: true` only from a trusted Admin SDK environment.
3. Enforce administrator-only queue reads and moderation updates in server-side code or carefully tested Firestore rules.
4. On approval/rejection, validate the requested status, record reviewer UID and timestamp, and prevent changing `ownerUid`, original submission fields, or other protected fields.
5. Log moderation actions and provide a correction/appeal process.

### Stage 3 — test before production

- Test as a signed-out visitor, a normal creator, and an administrator.
- Confirm a creator cannot read another creator's submissions or alter moderation status.
- Confirm a non-admin cannot query the moderation queue or approve/reject a release by directly calling an endpoint.
- Test malformed status values, duplicate requests, and rejected submissions.
- Review copyright/licensing, reporting/takedown, privacy, and retention procedures before publishing any user content.

## Billing note

A trusted serverless backend (for example, Cloud Functions) may require a billing plan depending on the service and current Firebase terms. Do not enable Blaze until the project owner has reviewed pricing, spending exposure, and authorization. A static preview and documentation can be developed while billing remains disabled.

## Current limitation

This repository change does not enable moderation. The admin page remains a preview until a trusted backend and admin identity provisioning are implemented and tested. Never paste service-account JSON, private keys, passwords, or billing credentials into chat or source control.
