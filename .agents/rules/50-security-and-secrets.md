---
trigger: model_decision
description: Security, authentication, and secrets handling rules for AgroZonexLk.
---

# Security & Secrets Rules

- Never commit `.env`, API keys, JWT signing keys, Google OAuth client secrets, or S3/R2 credentials.
- Auth cookies must use `httpOnly: true`, `sameSite: "lax"`, `path: "/"`, and `secure: true` in production.
- Validate Google ID tokens server-side using `google-auth` / verified OAuth flow; never trust an unverified email or sub claim from the client.
- Passwords must use Django's built-in password hashers (`PBKDF2` / `Argon2`).
- Enforce `owner == request.user` or `request.user.role == ADMIN` on every backend view.
