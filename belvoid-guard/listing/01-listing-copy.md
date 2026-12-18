# 1. Listing copy

The paste-ready fields are in [`listing.json`](listing.json). `node listing/check-listing.mjs`
checks every field against Atlassian's limits and checks the copy still matches the app.

| Field (Partner Portal) | Limit | Value |
|---|---|---|
| App name | 60 chars, no "Atlassian/plugin/beta/add-on/app", must not start with "Jira" | **Belvoid Guard: PII and Secret Redaction for Jira** (48) |
| Tagline | 130 chars | Mask card numbers, API keys, IDs and emails in Jira and JSM tickets automatically. Runs on Atlassian, nothing leaves your site. (127) |
| Summary (legacy field, still shown in some places) | 250 chars | see `listing.json` (192) |
| More details | 1000 chars, plain text, bullets allowed | see `listing.json` (944) |
| Highlights | exactly 3; title 50, summary 220, caption 220 | see `listing.json` and the shot list in [06](06-screenshot-shotlist.md) |
| Keywords | plain search terms (Atlassian: clever taglines hurt search) | PII, redaction, data masking, DLP, GDPR, secrets, credit card, data retention, compliance, Jira Service Management |
| Categories | pick from the portal's list | Security (primary), Admin tools, IT & helpdesk (use the exact names the portal shows) |
| Compatible with | | Jira (Cloud). JSM works because JSM tickets are Jira issues; say "Jira and Jira Service Management" in text. |

Why the name ends in "for Jira": Atlassian's naming rule allows "X for Jira" and rejects
"Jira X". "PII" and "Redaction" are the words buyers type in the Marketplace search box.

## Feature list (for the docs page and the "Features" part of the listing)

**Every edition (Standard and the free 1 to 10 user tier)**
- Scans summary, description, environment and comments when an issue is created, edited or commented on.
- Replaces matches with tokens like `[REDACTED:CARD:BV-7K2M]` and writes back with `notifyUsers=false` where the site allows it.
- Detects: payment cards (Visa, Mastercard, Amex, Discover, JCB, Diners, UnionPay, Maestro, RuPay, Luhn-checked); AWS keys, Stripe live keys, GitHub, Slack, Google, Atlassian, OpenAI and Anthropic tokens, JWTs, PEM private keys (also split across lines), `Bearer` tokens, `password=` secrets; US SSN, UK NI number, IBAN (mod-97), India PAN and Aadhaar (Verhoeff); email; phone numbers with a + country code (off by default); your own regular expressions (ReDoS-guarded).
- Allowlist, per-project on/off and per-project category overrides.
- Flags text attachments (up to 1 MB) that contain sensitive data.
- Issue panel "Belvoid Privacy Status": counts, tokens, last certificate.
- Audit log (30 days) with CSV export.
- Failed scans are retried by the daily job (up to 5 tries).

**Advanced adds**
- AES-256-GCM vault of originals, key in Forge secret storage, issue and token bound as AAD.
- Reveal original, only for Jira admins or people the admin picks in a people picker in Settings; each reveal logged. Originals are destroyed when the issue or comment is deleted.
- Daily JQL retention policies: redact everything, destroy vaulted originals, optionally delete attachments, add `belvoid-purged`, record a SHA-256 certificate. JQL checked and counted before saving.
- Audit log kept until uninstall, every entry signed with HMAC-SHA256.

## Honest limitations (must appear on the listing's docs page and belvoid.com/docs)

1. **Jira's History tab keeps the old text.** Redaction is an edit; apps cannot delete history. Tell customers to restrict who can see issue history if that matters.
2. **Seconds after save, not before.** Forge triggers run after Jira saves, so emails, webhooks and other apps that fire at save time may already have the original.
3. **Attachments are flagged, not edited.** Jira has no API to edit an attachment. Retention can delete them.
4. **Fields covered:** summary, description, environment, comments. Custom fields and worklog comments are not scanned yet.
5. **Standard has no vault**, so Standard redaction cannot be undone.
6. **Detector limits:** a secret split across differently formatted text is not joined (PEM keys are); text past 2,000,000 characters is not scanned; phones only with a + country code.
7. **Worst case delay:** if Jira rate-limits the app, the item waits for the next daily run.

## Positioning (be honest, never name competitors in the listing)

The Marketplace already has Forge apps in this space, for example PII Shield (SentientApps),
Claervo PII Guard and Secret Sentinel; some also offer a vault and are Runs on Atlassian.
So "zero egress" alone is not a differentiator. What Belvoid Guard can honestly lead with:

- **JQL retention with proof**: scheduled purge plus SHA-256 certificates and signed audit entries. Most listings stop at masking.
- **India IDs done properly**: PAN and Aadhaar with the Verhoeff checksum, plus RuPay cards. Useful for Indian support teams and BPOs.
- **Low price**: $1.25 / $1.75 per user is at the low end; confirm against current listings before launch.

## Do not say

- "SOC 2 / ISO 27001 / HIPAA certified" or "GDPR compliant" (Belvoid holds no certification). Say "helps you produce evidence for audits".
- "Prevents" data exposure; say "masks within seconds of save".
- "Removes all traces"; History keeps old values.
- Anything about installs, customers, reviews or awards until they exist.
- "Atlassian approved/partner" beyond what the listing badge shows.
