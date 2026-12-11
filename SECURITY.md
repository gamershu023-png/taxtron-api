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
  server-only Firestore collection `_rate_limits` (add a TTL policy on `expireAt` to clean it up).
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
