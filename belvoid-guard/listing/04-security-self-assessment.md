# 4. Security self-assessment (18 Dec 2026, app v2.0.0 on the dev site)

This is Belvoid's own review, not an audit or certification. Keep it for buyer questionnaires
and the partner security questionnaire. Update it at every major version.

## Scope

Forge app in `belvoid-guard/` (manifest, 3 functions, 2 UI Kit resources). Out of scope:
belvoid.com (static site, separate review), Atlassian's platform.

## Threat model and controls

| # | Threat | Control | Status | Where |
|---|---|---|---|---|
| T1 | Data sent to a third party | No egress permissions, remotes, web triggers or Connect modules; platform enforces | Done; `forge eligibility` ELIGIBLE (dev) | `manifest.yml` |
| T2 | Non-admin calls an admin resolver directly (issue panel shares the resolver) | `requireAdmin` (as-user ADMINISTER) at the start of every admin resolver | Done, unit-tested | `adminResolvers.js` |
| T3 | User reveals originals they should not see | Advanced only; Jira admin or named account id; issue id from signed context; token id format check; audit written **before** the value is returned (if logging fails nothing is shown) | Done | `adminResolvers.js` `reveal` |
| T4 | Vault ciphertext copied to another issue/token | AES-256-GCM with issue id + token id as AAD; fresh 12-byte IV per value | Done, tested | `vault.js` |
| T5 | Two first runs create different keys and lose data | `FAIL_IF_EXISTS` on key creation, re-read on conflict | Done | `vault.js` |
| T6 | Audit log edited to hide a reveal | Append-only writes, no delete path, per-entry HMAC-SHA256 with a separate secret key; edited rows show MODIFIED in CSV | Done. Limit: storage is not truly immutable; an attacker with platform access could delete rows | `auditLog.js` |
| T7 | ReDoS from an admin's custom regex | 120 chars, no nested quantifiers, one open-ended repeat, 2 KB chunks, 250 ms shared budget | Done, tested | `detector.js` |
| T8 | Brute-forcing originals from certificates | Certificates never hash originals | Done | `certificate.js` |
| T9 | Redaction silently fails (rate limit, timeout) | 429/503 retry with backoff; failed items queued and re-scanned daily up to 5 times | Done | `jira.js`, `retryQueue.js` |
| T10 | Retention purge half-done then skipped forever | Scrub first, add `belvoid-purged` label last; storage marker when label cannot be added; re-read before write | Done | `retentionJob.js` |
| T11 | Infinite loop: app edit triggers app again | `ignoreSelf: true` on the trigger | Done | `manifest.yml` |
| T12 | Sensitive values in logs | Logs carry event type, status and message only | Done; re-check after each change | handlers |
| T13 | Vulnerable dependencies | `npm audit --omit=dev --audit-level=high` in CI; 0 found on 18 Dec 2026 | Done; Dependabot still to turn on | CI |
| T14 | Unlicensed production use | Production with no license or inactive license = nothing runs; daily job has `appIsLicensed` filter | Done; test with `--license inactive` | `license.js`, `manifest.yml` |
| T15 | Secrets committed to git | Keys generated at runtime only; secret-like fixtures built from fragments; GitHub push protection on | Done | tests |

## Known residual risks (say these out loud to buyers)

- Original text stays in Jira's issue History and in notifications sent at save time.
- Attachments are flagged, not cleaned.
- Custom fields and worklogs are not scanned.
- The app was first run on a real Jira site on 18 Dec 2026; masking works, the issue panel
  rendering was still being fixed by the app thread at the time of writing.

## Before each release

1. `npm test`, `npm run lint`, `npm audit --omit=dev` all clean (CI does this).
2. `forge lint` clean.
3. `forge eligibility -e production` still eligible.
4. Manual pass on the dev site (steps in `../MARKETPLACE.md` section 8).
5. Re-run `node listing/check-listing.mjs` so the listing still matches the manifest.

## Incident response (short version for the questionnaire)

- Intake: bliss@belvoid.com with `[Security]`; acknowledge within 2 business days (as on /support).
- Fix within the timelines of Atlassian's [Security Bug Fix Policy](https://developer.atlassian.com/platform/marketplace/security-bugfix-policy/) for the severity.
- Notify affected license contacts and Atlassian (ECOHELP ticket) for confirmed incidents.
- Ship the fix as a Forge minor version (cloud minor updates roll out without review).
