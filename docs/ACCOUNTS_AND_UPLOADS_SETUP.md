# Muzi-ke accounts and media uploads: backend setup

The current GitHub Pages website is static. Secure sign-in and real media uploads require a backend; putting private service keys in browser code is unsafe. This guide prepares the next integration step.

## Recommended starter: Firebase

1. Open https://console.firebase.google.com/ and create a project for Muzi-ke.
2. Add a Web App and copy its Firebase web configuration.
3. Enable **Authentication → Email/Password**.
4. Create **Cloud Firestore** and **Cloud Storage**.
5. Add your GitHub Pages domain (for example, `hanifsmartkid.github.io`) under Authentication → Settings → Authorized domains.
6. Keep the web configuration in a public client config file only; it is not a secret. Never put service-account JSON, private keys, or admin credentials in the website repository.
7. Apply the example rules below, adapting them to the final user profile and moderation design, before accepting real uploads.

## Important release workflow

A safe initial workflow should be:
- User signs in with email/password.
- Creator metadata is saved under that authenticated user's UID.
- Uploads are limited by file size and MIME type.
- New uploads are marked `pending_review`; they are not public until moderation.
- Storage and database rules restrict each creator to their own drafts.
- Add abuse reporting, copyright complaints, takedown handling, privacy notice and retention policies before public launch.

## Example Firestore rules (starter, review before production)

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, create, update: if request.auth != null
        && request.auth.uid == userId;
      allow delete: if false;
    }
    match /releases/{releaseId} {
      allow create: if request.auth != null
        && request.resource.data.ownerUid == request.auth.uid
        && request.resource.data.status == 'pending_review';
      allow read, update, delete: if request.auth != null
        && resource.data.ownerUid == request.auth.uid;
    }
  }
}
```

## Example Storage rules (starter, review before production)

```text
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /creator-uploads/{userId}/{fileName} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null
        && request.auth.uid == userId
        && request.resource.size < 100 * 1024 * 1024
        && request.resource.contentType.matches('(audio|video)/.*');
    }
  }
}
```

These are starter examples, not a complete production security review. Upload limits, allowed extensions, metadata validation, moderation, billing controls, rate limits and administrative review must be tested before launch. Firestore rules should also validate permitted fields and field types. Do not use public read access for unreviewed creator media.

## Current state

Muzi-ke's Creator Studio currently stores draft metadata in the browser and previews selected files locally. It does not upload media to Firebase or publish content. The next implementation step is to add the project configuration and connect the client SDK, then test with a separate development project before production.
