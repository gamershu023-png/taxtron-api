# belvoid.com on Cloudflare Workers

Vercel's Hobby plan is for personal or non-commercial use only, and belvoid.com sells things. This folder lets the same
code run on Cloudflare Workers instead. Nothing here changes the Vercel site, and until the last step below visitors
keep using Vercel.

- `worker.mjs` runs `middleware.js`, the rules in `vercel.json` and `api/export-payment.js` unchanged. A new product
  added the usual way works on both hosts.
- `firestore-lite.mjs` replaces `firebase-admin`, which can't run on Workers.
- `build.mjs` copies only the public files into `dist/`.
- The retired Studio (`ENABLE_LEGACY_SITE`) and the two cron jobs in `vercel.json` don't run here. On Vercel the middleware
  already answers those cron jobs with 503.

Test: `node tests/cloudflare.test.mjs`. Try it locally: `node scripts/cloudflare/build.mjs`, then
`npx wrangler@4 dev -c scripts/cloudflare/wrangler.jsonc`.

## 1. Test address (no effect on the live site)

1. In Cloudflare: Workers & Pages, Create, import this GitHub repository. Worker name `belvoid-site`, branch `main`,
   root directory `/`, build command `node scripts/cloudflare/build.mjs`,
   deploy command `npx wrangler@4 deploy -c scripts/cloudflare/wrangler.jsonc`.
2. In the Worker's Settings, Variables and Secrets, add these as type Secret (Runtime, not Build):
   `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `FIREBASE_SERVICE_ACCOUNT`, `WEBKIT_CONTENT_KEY`.
   Vercel doesn't show saved secrets again, so they come from where they were made. Never put them in this repository.
   - `RAZORPAY_KEY_SECRET` must be the same one Vercel has. Buyers' keys for Labels, the Website Kit and the DPDP Pack are
     signed with it. If it is lost and a new one is made, buyers have to use "restore" with their payment ID, and Vercel
     needs the new one too.
   - `FIREBASE_SERVICE_ACCOUNT`: Firebase console, Project settings, Service accounts, Generate new private key.
3. Open the `workers.dev` address. Search engines are told to skip it and its visits aren't counted.
   Check the pages, make a free DPDP notice, and start (don't finish) a purchase.

## 2. Move the DNS to Cloudflare (visitors still get Vercel)

1. Add `belvoid.com` to Cloudflare, Free plan. Compare every record with the list in Hostinger before going on. On
   2026-12-24 the public ones were:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | @ | 216.198.79.1 (Vercel) |
   | CNAME | www | belvoid.com |
   | MX | @ | 1 smtp.google.com |
   | TXT | @ | v=spf1 include:_spf.google.com ~all |
   | TXT | @ | two google-site-verification records |
   | TXT | google._domainkey | the DKIM key (Cloudflare's scan can miss it) |
   | TXT | _dmarc | v=DMARC1; p=none |

2. Set the A and www records to "DNS only" (grey cloud).
3. In Cloudflare, turn off "Block AI bots", the managed robots.txt and Email Address Obfuscation. The site wants to be
   found by AI search, and it has its own robots.txt.
4. In Hostinger, change the nameservers to the two Cloudflare gives. Wait until Cloudflare says the domain is active,
   then send and receive a test email.

## 3. Switch, and switch back

1. Worker, Settings, Domains & Routes, add the custom domain `belvoid.com`, and `www.belvoid.com` too. If Cloudflare says a record is in the
   way, delete the A (or www CNAME) record first. Then add both to `routes` in `wrangler.jsonc`.
2. Check a page, a purchase and `/numbers`, and send a test event from Razorpay's webhook settings.
3. **To undo:** remove the custom domains from the Worker and put back `A @ 216.198.79.1` and `CNAME www belvoid.com`, both
   DNS only. The Vercel project stays as it is, so keep it for at least a week.

`taxtron.in` only redirects to belvoid.com. Point it at Hostinger's own redirect afterwards.

## Limits of the free plan (checked 2026-12-24)

100,000 Worker requests a day (one per page or API call; pictures, scripts and fonts are free and unlimited), 10 ms of
processor time per request, 25 MB per file. Workers Paid, from $5 a month, raises the first two. Cloudflare's terms don't limit free
services to non-commercial use, but they forbid collecting card details on a site that uses them. Buyers type
card details in Razorpay's own window, so never build a card form on belvoid.com.
