# Security rules for this repo

These protections were added in the December 2026 security pass. Keep them when changing the API,
the editors or the Firebase rules. `node tests/security.test.mjs` checks most of them.

## Who is calling
- A user is identified **only** by a verified Firebase ID token (`Authorization: Bearer <token>`),
  via `resolveVerifiedUid()` in `api/_lib/firebase-admin.js`. Never trust `uid` / `userId` /
  `adminUid` / `hasProCredits` / `creditPreDeducted` from a request body.
- Admin-only server actions check that the verified uid is the admin uid (the uid itself is public).

## Money and credits
- Credits are only ever added by the server (Admin SDK): Razorpay verify/webhook, legacy purchases
  (`legacy_payments/{paymentId}` guards against double counting) and refunds.
- `firestore.rules`: clients may spend 1 `videoExportCredits` at a time, or move up to 5 guest
  credits into an account once. Receipts under `users/{uid}/payments` are server-only.
- An AI run id (`runId`) pays for exactly one run; a reused id is refused (409).

## Paid compute (AI, GPU)
- Every AI / TTS / image / render endpoint is rate limited with `enforceRateLimit()` from
  `api/_lib/security.js` (per IP for anonymous use, per user when signed in). Counters live in the
  server-only Firestore collection `_rate_limits`; finished ones are deleted by `sweepExpiredLimits()`.
- Cloud render needs a sign-in, uses the project's own bucket, accepts only storage paths inside the
  caller's own `edit-uploads|edit-assets|edit-renders/{uid}/` folders and only public https URLs.
- `/api/render-status` POST needs `MODAL_WEBHOOK_SECRET`; GET only shows download links to the
  signed-in owner of the job.

## Fetching things from the internet (Web media, 2.7.0)
- `/api/media-search` only calls fixed stock APIs (Pexels, Pixabay, Openverse, Wikimedia); their keys
  stay on the server and never reach the app. Rate limited per IP.
- `/api/media-resolve` (paste a link) needs a sign-in, is rate limited per user and NEVER returns the
  file's bytes, so it can't be used as an open proxy. https only, default port, no `user:pass@`, no IP
  literals / internal names; every DNS answer must be a public address (checked in the socket's own
  lookup, so DNS rebinding can't switch it); redirects followed by hand and re-checked; real file type
  checked from the first bytes. Same rules in the desktop downloader (`src-tauri/src/web_media.rs`),
  which also pins the connection to the checked address and caps the size while streaming.

## Browser side
- CORS answers only belvoid.com, taxtron.in, this project's own `project-0wxuy*.vercel.app` URLs,
  localhost and the desktop app. Public read-only endpoints pass `{ anyOrigin: true }`.
- `vercel.json` sends nosniff, referrer policy, HSTS, no framing by other sites, COOP.
- Text that came from users, files, AI or Firestore goes through `escapeHtml()` before `innerHTML`.
- The desktop app's Tauri capability has no `remote` URLs: websites never get file-system or FFmpeg access.

## Secrets
- No secrets are in the repo or its history (checked Dec 2026). The Firebase web `apiKey` and the
  Supabase `anon` key in pages are public by design. Real keys live only in Vercel / Modal env vars.

## Abuse and spend guards (Dec 2026 strict pass, `api/_lib/abuse.js`, `node tests/abuse.test.mjs`)
- **Welcome credits** (30) and the free first Copilot plan go only to real accounts: Google (or other
  OAuth / phone) sign-ins, or e-mail accounts with a verified, non-disposable address. Anonymous /
  provider-less accounts, throwaway e-mails, disabled users and e-mails that deleted an account
  before (`deleted_accounts/{hash}`) start at 0. Existing wallets are never touched.
- **Kill switch:** set `BELVOID_AI_PAUSED=1` in Vercel to stop every AI / GPU route at once (503).
- **Global daily caps** for routes anyone can call without signing in (`/api/generate`, `/api/sarvam`,
  TTS, listen, anonymous auto-edit and style packs): one shared budget for all callers, so rotating IPs
  can't run up the bill. Raise one with `BELVOID_CAP_<NAME>` (e.g. `BELVOID_CAP_GENERATE=6000`).
- **Bots:** `verifyHuman()` checks a honeypot field (`website`/`hp`), a too-fast submit (`_ts`) and,
  once `TURNSTILE_SECRET_KEY` is set, a Cloudflare Turnstile token (mandatory with `TURNSTILE_REQUIRED=1`).
- **Modal worker** refuses every call unless `MODAL_WEBHOOK_SECRET` is set in the Modal secret
  `taxtron-render-secrets` and matches Vercel's; it never refunds credits (`creditPreDeducted` ignored).
- Old per-export credits unlock Pro AI images only when the server recorded a purchase (`lastPaymentId`).
- `firestore.rules`: template counters move by one step with numbers in range; owners can't fake the
  admin source; guest-credit move happens once. Emulator checks: `tests/rules/firestore-rules.emulator.mjs`.
- AI chat pages (`/ai`, `/ai1`, `/ai3`, `/create`, `/explore`) render markdown through
  `assets/site/safe-markdown.js` with a self-hosted, pinned `marked` (no CDN `latest`).

## Product site (Dec 24 2026 pass)
- **Page script rule:** `vercel.json` lets every page run only scripts from belvoid.com. `/dpdp` is left out because it opens
  Razorpay's payment window. A new product page needs a line there; `tests/site-offline.test.mjs` checks it.
- **Shop and counter:** `/api/dpdp` refuses calls made by pages on other websites (`isForeignPage`). `/api/count` only counts
  calls that name belvoid.com as their page. Making papers is limited in memory, so a flood can't use up Firestore's daily writes.
- **Rate-limit counters** use a keyed hash of the IP address, and finished ones are deleted (`sweepExpiredLimits`).

## What the public can read
- `.vercelignore` keeps internal files (logs, roadmap, tests, scripts, worker, desktop Rust, CLI, rules)
  off the live site. Before Dec 2026 they were all served at `belvoid.com/<path>`.
- The GitHub repo itself is public. Nothing in it grants access by itself (no secrets; the admin uid,
  prices and limits are enforced on the server), but anyone can read the code. To stop that, make the
  repo private and publish installers from a separate public releases-only repo (see the thread report).
- Desktop release builds are stripped (no symbols, no debug info, LTO).
