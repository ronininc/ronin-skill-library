---
name: Email-Code Onboarding Flow
description: Use this when building, auditing, or wiring a self-service email-verification-code, password-setup, and illustrated welcome-tutorial email onboarding flow for an app.
---

# Email-Code Onboarding & Illustrated Welcome Tutorial Flow

Use this recipe to implement or verify a self-service app onboarding flow: **email → 6-digit verification code → set app password → signed in + welcome email with tutorial, diagrams, and screenshots**.

## 1. Backend State & Security Contract
1. **Verification code request (`POST /api/onboarding/request-code`)**
   - Validate and normalize the email address.
   - Generate a cryptographically random 6-digit code (`crypto.randomInt(100000, 1000000)`).
   - Store only a salted hash of the code, an expiration timestamp (10 minutes), a resend cooldown (e.g. 60 seconds), and an attempt counter (max 5 attempts).
   - Never log or return the plaintext code in production HTTP responses.
2. **Code verification (`POST /api/onboarding/verify-code`)**
   - Compare the submitted code against the stored hash using constant-time comparison (`crypto.timingSafeEqual`).
   - Reject expired, locked-out, or already-used codes.
   - Issue a single-use, short-lived `setupToken` (15 minutes) bound to that email.
3. **Password creation & sign-in (`POST /api/onboarding/set-password`)**
   - Require the valid `setupToken` and enforce password strength (minimum 12 characters).
   - Hash the password with `crypto.scrypt` (or Argon2id) and a unique random salt per account.
   - Persist the account, invalidate the `setupToken`, create an authenticated session (`HttpOnly`, `SameSite=Lax` cookie or signed session token), and log the user in immediately.
4. **Status endpoint (`GET /api/onboarding/status`)**
   - Return whether setup is complete and whether the current session is authenticated.

## 2. Pluggable Mailer
- Support live transactional delivery via environment variables (never hardcoded):
  - **Resend API:** `RESEND_API_KEY`, `ONBOARDING_EMAIL_FROM`
  - **SMTP:** `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ONBOARDING_EMAIL_FROM`
- Provide a local/dev outbox fallback when no provider credentials are set so offline development and automated tests write verifiable `.html`/`.eml` artifacts without faking external delivery.

## 3. Welcome & Tutorial Email Template
Send immediately upon successful password creation:
- **Subject:** Welcome — thanks for setting your password
- **Body (HTML + plain-text multipart):**
  1. Confirmation that the password is set and the account is active.
  2. Quick-start tutorial broken into clear numbered steps (first launch, core workspace, permissions/approvals, where to get help).
  3. **Diagrams:** Include clean architecture and workflow diagrams (inline SVG or CID-attached PNGs rendered from SVG for universal email client compatibility).
  4. **Screenshots:** Attach annotated screenshots of the actual app screens referenced in the tutorial via CID attachments so images render reliably without external hotlink breakage.

## 4. App Window UI (3-Step Flow)
1. **Step 1 — Email:** Single email input + "Send verification code" button.
2. **Step 2 — Verify Code:** 6-digit code input + "Verify code" button + "Resend code" action with cooldown indicator.
3. **Step 3 — Set Password:** Password + confirm password inputs with live minimum-length check + "Set password & enter app" button.
4. **Completion:** Transition immediately into the signed-in app home screen with a confirmation banner noting the welcome tutorial email was sent.

## 5. Verification Checklist
- Run syntax checks (`node --check` or equivalent) on all added/modified files.
- Run automated tests verifying:
  - Code generation, hashing, expiration, and lockout after 5 wrong attempts.
  - Valid code → `setupToken` → password hashing → authenticated session.
  - Welcome email output contains the thank-you copy, tutorial sections, diagrams, and screenshot attachments.
- Verify the full 3-step flow inside the actual app window (not CLI-only) before signing or notarizing a release.
