# Muzi-ke 🇰🇪

**A front-end concept for a Kenyan music and entertainment platform.**

Muzi-ke explores a home for Kenyan music, entertainment videos, vertical Shorts, creator discovery and future creator tools — with a premium dark interface and red/gold-inspired accents.

## Preview locally

No build tools are needed.

1. Download or clone this repository.
2. Open `index.html` in a modern browser, or serve the folder with a local static web server.
3. For local development, you can use the VS Code Live Server extension.

## Features in this prototype

- Responsive desktop and mobile layout
- Home, Music, Videos, Shorts, Creators and Creator Hub sections
- Search and genre filters
- Demo track cards, like buttons and a simulated player UI
- Demo creator follow buttons
- Session-only history and liked-track state
- Accessible labels and keyboard focus styles
- GitHub Pages deployment workflow

## Important limitations

This repository is a **static front-end prototype**, not a production streaming or payments service. The content and all displayed play/view/follower figures are fictional sample data. No actual music or video playback is included, and the simulated player does not stream audio.

A production platform will need additional engineering and agreements, including:

- User authentication, account security and creator profiles
- Upload APIs, media storage, transcoding and delivery/CDN
- Music and video rights management, licences and royalty agreements
- Moderation, reporting, copyright claims and age/safety controls
- Reliable analytics and transparent royalty accounting
- Payment provider integration, including appropriate M-Pesa APIs, identity checks and fraud controls
- Privacy, terms of service, data protection and operational support

Do not advertise demo metrics as real engagement or promise creator earnings before the relevant systems and agreements are in place.

## Deploy with GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. The included workflow deploys the site after a push to the `main` branch. You can also run it manually from **Actions → Deploy Muzi-ke to GitHub Pages → Run workflow**.
5. After the workflow completes, GitHub will show the published URL under **Settings → Pages**.

Expected project URL for this repository: https://hanifsmartkid.github.io/muzi-ke/

The URL is only live once GitHub Pages has been enabled and the deployment workflow succeeds.

## Project structure

```
index.html
assets/
  css/style.css
  js/app.js
.github/
  workflows/deploy.yml
README.md
```

## License

No license has been added yet. Until a license is added, normal copyright restrictions apply to this source. If you plan to open-source the project, choose a license intentionally.

## Next-stage backend setup

See [`docs/ACCOUNTS_AND_UPLOADS_SETUP.md`](docs/ACCOUNTS_AND_UPLOADS_SETUP.md) for the recommended Firebase Authentication, Firestore and Storage setup, plus starter security rules. Backend services are not connected yet; the current Creator Studio remains browser-local.
