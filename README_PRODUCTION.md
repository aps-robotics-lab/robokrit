# APS Robokriti 2026 — Production Release

## Deploy
Upload the project files to GitHub Pages or another HTTPS static host.

## Firebase
- Main project: deploy `database.rules.main.json` as its Realtime Database rules.
- Help project: deploy `database.rules.help.json` as its Realtime Database rules.
- Add authorized UIDs to `/admins` and `/agents`.
- Enable Anonymous Authentication for the public registration/help forms.
- Enable Email/Password Authentication for admin/agent accounts.
- Enable Firebase App Check.

## Important
The browser Firebase API keys are not private credentials. Database Rules and Authentication are the security boundary.

## Content
Existing event/registration content is retained. UI, motion, accessibility, validation and security hardening are layered on top.
