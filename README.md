# APS Tinkering Lab Robokriti 2026 — Improved Release

This package is a cleaned and hardened release of the robotics championship website.

## What was improved

- Fixed the registration event mismatch: **Robo Soccer** is now the official event name.
- Preserved compatibility with older admin data that may contain `Robo Saucer`.
- Fixed a registration failure where anonymous-auth failure could lead to `auth.currentUser.uid` being accessed while null.
- Added collision checking for generated registration IDs when the status lookup path is available.
- Removed unused/legacy duplicate login pages and the unused chatbot script.
- Removed the unused Robo Saucer rules page.
- Fixed duplicate HTML ID in the admin dashboard.
- Kept the existing Firebase architecture and admin/agent workflows intact.
- JavaScript files pass Node syntax validation in this release.

## Important Firebase setup

The website is a client-side Firebase application. **Firebase Realtime Database Rules and Authentication settings are the real security boundary.** Do not rely on hidden URLs or client-side UID checks alone.

Before publishing:

1. Enable the required Firebase Authentication providers:
   - Email/Password for Admin and Agent accounts.
   - Anonymous Authentication for public registration/help flows if your rules require an authenticated client.
2. Set the real administrator UID in `firebase-config.js`, or create `/admins/{UID}: true` in the main Firebase database.
3. Add authorized agents under `/agents/{UID}` in the help/agent Firebase database.
4. Apply restrictive Realtime Database Rules before opening registration publicly.
5. Test registration, status lookup, admin login, agent login, help submission, and email sending in a private test window first.

## EmailJS

Registration and communication pages use the existing EmailJS configuration from the project. If EmailJS credentials/templates are changed, update the relevant JavaScript files.

## Deployment

This project is static and can be deployed to GitHub Pages or another static host.

Recommended entry point:

`index.html`

Do not publish Firebase database test-mode rules.
