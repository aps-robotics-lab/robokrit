# APS Tinkering Lab Robokriti 2026 — Production Package

This package keeps the existing event content, registration fields, four arenas, leadership information, help centre, admin workflow and agent workflow while adding a final experience/security layer.

## What was improved

- Responsive mobile/tablet/desktop UI layer loaded last to avoid destructive rewrites.
- Better focus states, reduced-motion support, loading progress and external-link hardening.
- Admin/agent pages are marked `noindex,nofollow,noarchive`.
- Registration IDs now use time + cryptographic randomness when available; the public flow no longer needs to read a status-lookup path just to generate an ID.
- Client-side navigation never places Firebase credentials or user data into URLs.
- Existing Firebase Auth authorization remains the gate for admin and agent dashboards.
- Production Realtime Database rules are included as starting rules for the two Firebase projects.
- Existing content/data field names were preserved.

## Required Firebase setup

### Main project: `aps-robotics-championship`

1. Enable Email/Password Authentication.
2. Create the administrator account.
3. Put the administrator UID at `/admins/<UID>` with value `true`.
4. Deploy `firebase-main-production.rules.json`.
5. Keep Anonymous Authentication enabled because the public registration form uses it.
6. Enable Firebase App Check for the web app in Firebase Console and enforce it for Realtime Database after testing the site.

### Help/agent project: `robotics-championship-ab248`

1. Enable Email/Password Authentication.
2. Create each agent account.
3. Add each approved agent at `/agents/<UID>` as either `true` or `{ "active": true, "name": "..." }`.
4. Deploy `firebase-help-production.rules.json`.
5. Enable App Check and enforce it for Realtime Database after testing.

## Important security rule

Never put a Firebase Admin SDK service-account key, private API key, SMTP password, or other server credential in this website. Firebase web configuration values are not secret; authorization must come from Firebase Authentication + Realtime Database Rules + App Check.

## EmailJS

The current registration flow retains the existing EmailJS browser integration for the confirmation workflow. EmailJS public keys are intended for browser use, but template/service configuration should be restricted in the EmailJS dashboard. For the strongest security, move confirmation email sending to a trusted backend/Cloud Function.

## Deployment

This is a static website and can be deployed to GitHub Pages, Netlify, Cloudflare Pages, or another static host. Configure the Firebase projects before opening public registration.

## Final verification checklist

- [ ] Firebase Auth enabled
- [ ] Anonymous Auth enabled in the main project
- [ ] Admin UID added under `/admins`
- [ ] Agent UIDs added under `/agents`
- [ ] Both Realtime Database rule files deployed
- [ ] App Check configured and enforced after testing
- [ ] EmailJS domain/template restrictions configured
- [ ] Test registration from a private/incognito window
- [ ] Test unauthorized admin account
- [ ] Test unauthorized agent account
- [ ] Test admin edit/delete/status operations
- [ ] Test help ticket creation and agent reply
