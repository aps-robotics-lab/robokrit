# Security model — APS Robokriti 2026

1. Firebase web configuration is intentionally client-visible. These values are not secrets.
2. Administrative access must be enforced by Firebase Authentication + Realtime Database rules.
3. Add the real administrator UID under `/admins/<UID>: true` in the main Firebase project.
4. Add authorized support UIDs under `/agents/<UID>: true` in the help Firebase project.
5. Enable App Check for both web apps before public launch.
6. Do not put service-account JSON, private keys, SMTP passwords or Firebase Admin SDK credentials in this repository.
7. The supplied rules deny all database access by default and explicitly open only registration/ticket creation and public status lookup.
8. Review and test the rules in the Firebase Rules Simulator before deployment.
9. Rotate any credential that was accidentally committed to a public repository.
