# Security Notes — Robokriti 2026

## Threat model

The public site is untrusted client code. A user can inspect and modify every HTML/JS value delivered to their browser. Therefore UI hiding is **not** treated as authorization.

Authorization is enforced with Firebase Authentication and Realtime Database Rules.

## Admin

- Login requires Firebase Email/Password Authentication.
- Access is additionally checked against `/admins/<uid>`.
- The included main-project rules allow registration reads/changes only to authorized admins.
- Do not rely on a hidden admin link.

## Agents

- Login requires Firebase Authentication.
- Access is checked against `/agents/<uid>`.
- The included help-project rules restrict ticket management to authorized agents.

## Public submissions

Registration and help submissions use Firebase Anonymous Authentication. The rules only allow a newly-created record to claim the authenticated anonymous UID as `createdBy`. Public users do not receive read access to the complete registration/ticket collections.

## App Check

Enable and enforce Firebase App Check for Realtime Database in the Firebase Console. App Check complements Rules; it does not replace them.

## Privacy

Do not store passwords, payment details, government IDs, or unnecessary sensitive information in Realtime Database. The registration form should collect only information actually required by the event.

## Client-side limitations

A static website cannot hide Firebase web configuration, stop a user from editing JavaScript, or create a truly secret server credential. Sensitive operations requiring trusted secrets should be moved to a server/Cloud Function.
