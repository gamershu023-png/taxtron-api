# Belvoid Guard (Atlassian Forge app for Jira Cloud and JSM)

Zero-egress PII and secret redaction, an AES-256-GCM vault for audited reveal, and daily
JQL data-retention "voiding" with SHA-256 certificates. Everything runs inside Atlassian
Forge: no external servers, no `permissions.external`, no remotes, no Connect modules.

Built from the "Belvoid Guard: Master Blueprint" (Dec 2026), phases 2 to 5. See
[CHANGELOG.md](CHANGELOG.md) for what changed since, and [SECURITY.md](SECURITY.md) for the
security model and how to report a vulnerability.

## Layout

```
manifest.yml                  modules, one trigger (ignoreSelf), daily job, 4 scopes, licensing
src/index.js                  entry points: resolverHandler, eventDispatcher, retentionJob
src/handlers/eventDispatcher  issue created/updated, comment, attachment events
src/handlers/retentionJob     daily JQL purge, 50 per batch, idempotent
src/handlers/adminResolvers   UI backend; every admin call re-checks "Administer Jira"
src/handlers/redaction        shared redact -> vault -> write -> certificate steps
src/handlers/retryQueue       failed events queued for the daily re-scan
listing/logo-144.png          Marketplace logo (existing Belvoid logo)
src/engine/patterns           built-in rules + validators (Luhn, entropy, mod-97, SSN, Verhoeff)
src/engine/detector           scanner, allowlist, ReDoS-guarded custom rules
src/engine/adfRedactor        ADF tree walker (text leaves, link marks, smart links)
src/engine/certificate        SHA-256 certificate over canonical JSON
src/storage/vault             AES-256-GCM, master key in kvs.setSecret, AAD = issue:token
src/storage/auditLog          append-only log, per-entry SHA-256, CSV export
src/storage/configStore       validated tenant settings and retention policies
src/storage/issueState        per-issue panel state and totals
src/utils/license             Free/Standard/Advanced gating
src/utils/jira                requestJira wrapper with 429/503 retry
src/frontend/*.jsx            UI Kit 2 admin page and issue panel
tests/                        Jest (173 tests), in-memory Forge KVS and a fake Jira
```

## Run the checks

```
cd belvoid-guard
npm install
npm test          # Jest
npm run lint      # ESLint
forge lint        # Forge's own linter (needs `forge login`)
```

## Deploy (needs your Atlassian login)

On Windows cmd, from the repo folder:

```
cd /d C:\taxtron\taxtron-api\belvoid-guard
npm install -g @forge/cli
npm install
forge login
forge register        (first time only; the registered id is already in manifest.yml)
forge lint
forge deploy -e development
forge install -e development --site YOURSITE.atlassian.net --product jira --license advanced
forge eligibility -e development
```

`forge login` asks for your Atlassian email and an API token from
https://id.atlassian.com/manage-profile/security/api-tokens. `forge register` writes the
real app id into manifest.yml (already committed for belvoid-dev: 79a584de-...). To test the Standard edition, run
`forge install -e development --site YOURSITE.atlassian.net --product jira --upgrade --license standard`.
`--license` only works in development and staging.

## Where this differs from the blueprint (checked against Forge docs and CLI 16.2, Dec 2026)

| Blueprint | Built | Why |
|---|---|---|
| `storage.setSecret` from `@forge/api` | `kvs.setSecret` from `@forge/kvs` | `@forge/kvs` is the current storage package; same secret storage. |
| No licensing block in manifest | `app.licensing: { enabled: true, editionsEnabled: true }` | Needed for license data, the `appIsLicensed` filter to mean anything, and Standard/Advanced editions. |
| `manage:jira-configuration` scope | removed | Nothing calls a configuration API. Scopes are `read:jira-work`, `write:jira-work`, `storage:app`, plus `report:personal-data` for Atlassian's user privacy API. |
| Entropy >= 4.2 for every secret | 4.2 for long strings, 80% of the maximum for short ones | A string of n characters cannot exceed log2(n) bits, so a fixed 4.2 can never match a 16-character AWS key body. |
| SHA-256 of redacted values | certificate hashes counts, token ids and the redacted content, never the originals | A plain hash of a card number or SSN can be brute-forced. |
| "Immutable" audit log | append-only (FAIL_IF_EXISTS, no edit or delete path except erasing a closed Atlassian account, which replaces the actor and re-signs) plus an HMAC-SHA256 per entry, keyed with a secret in Forge secret storage; edits show as MODIFIED in the CSV | The app's storage cannot be made truly immutable; a keyed signature makes edits detectable (a plain hash could simply be recomputed). |
| CSV download | CSV shown in a read-only box to copy | UI Kit 2 has no file-download component. |
| Attachment redaction | text attachments up to 1 MB are scanned and flagged (audit + panel); not edited. New attachments are found through the issue-updated changelog | Jira's API cannot edit an attachment (retention can delete them). Forge's attachment-created payload documents no issue id, so that event alone cannot say which issue to flag. |
| Free tier in code | Free (up to 10 users) is set in Marketplace pricing; those sites get Standard | The app only sees the license, not the price. |
| Node.js 22 | kept `nodejs22.x` | Still supported; `nodejs24.x` and `nodejs26.x` are also available if you want to move later. |

| (not in blueprint) | Failed real-time redactions are queued and re-scanned by the daily job (up to 5 tries) | A rate limit or timeout must not leave data unmasked with only an error line. |
| Custom rules "max 120 chars, timeout guard" | 120 chars, no nested repeats, at most one open-ended repeat (`*`, `+`, `{n,}`), run on 2 KB chunks with a shared 250 ms budget | JavaScript regexes cannot be interrupted, so the guard must stop slow shapes before they run. A custom match can be at most about 256 characters. |

Everything else (module keys, event names, `ignoreSelf`, `interval: day`, `appIsLicensed`,
`timeoutSeconds: 600` within the 900 s cap, `/rest/api/3/search/jql` with `nextPageToken`,
UI Kit `render: native`) matches the current docs and passes the Forge CLI's manifest validator.

## Honest limits (put these in the docs and the Marketplace listing)

- **Jira's own history keeps old values.** Redacting a description or summary is an edit, and
  the issue History tab still shows the previous text. Apps cannot delete Jira history.
- **Near real time, not before save.** Forge triggers run seconds after the issue or comment
  is saved, so the original may already be in notification emails or webhooks sent by Jira.
- **Standard has no vault.** Without Advanced, redaction cannot be undone.
- **Detector limits:** a secret split across differently formatted text (half bold) is not
  joined (private keys split over lines or paragraphs are handled); text beyond 2,000,000
  characters is not scanned; phone numbers are found only with a + country code or a label
  such as "Phone:", "Mobile:" or "Tel" (PHONE is off by default); an Australian TFN is found
  only when labelled "TFN" or "tax file number".
- **Fields covered:** summary, description, environment, comments, text attachments (flagged).
  Custom fields and worklog comments are not scanned yet.
- **Failed scans** are retried by the daily job, so in the worst case data stays visible until
  the next daily run.
- **Monitor mode is not a dry run of retention.** It only stops real-time redaction; retention
  policies still run as configured.
- **Tested on one dev site so far.** Deployed to belvoid-dev.atlassian.net (eligible for Runs on
  Atlassian): real-time redaction and the issue panel work there. All logic is
  also covered by unit tests against a fake Jira and an in-memory KVS.

## Troubleshooting

**The issue panel or admin page stays on grey loading bars.** Redaction keeps working (it runs
on Atlassian's servers); only the browser part did not load. Jira loads app screens from
`*.cdn.prod.atlassian-dev.net`, and if that one request fails Jira never retries it
([ECO-1823](https://jira.atlassian.com/browse/ECO-1823)). Check, in this order:

1. **DNS.** Run `nslookup <anything>.cdn.prod.atlassian-dev.net`. "Query refused" or no answer
   means your router or ISP DNS blocks it (seen on Jio home routers in India). Switch the PC or
   router to another resolver such as 8.8.8.8 / 1.1.1.1, then reload the issue.
2. **Ad blockers and browser shields** (Brave Shields, uBlock, Pi-hole, corporate filters): allow
   `atlassian-dev.net`.
3. **VPN or proxy:** try without it, or allow `*.cdn.prod.atlassian-dev.net`.
4. **Edge "Preload pages"** (Settings > System and performance): turn it off if the panel loads
   only sometimes, then reload.
5. Still grey: open the browser console (F12), reload, and send the red lines to
   bliss@belvoid.com.
