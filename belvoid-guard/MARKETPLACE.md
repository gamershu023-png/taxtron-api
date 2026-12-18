# Belvoid Guard: Marketplace submission checklist

Tick each box before you submit. Items marked (you) need your Atlassian or partner account.

## 1. Before screenshots

- [ ] (you) `forge deploy -e production` after testing in development
- [ ] (you) `forge eligibility -e production` says the app is eligible for Runs on Atlassian; save a screenshot of the output
- [ ] (you) Install on a clean developer site with sample data: 1 Jira Software project, 1 JSM project (key SUP), about 20 issues
- [ ] Use only fake data: test cards `4111 1111 1111 1111` and `4242 4242 4242 4242`, IBAN `GB82 WEST 1234 5698 7654 32`, SSN `536-22-1234`, made-up emails on example.org. Never a real person's data.

## 2. Screenshots (PNG, at least 1280 px wide, no browser chrome, light theme; check the current size rule in the Partner Portal)

1. [ ] **Redacted ticket**: JSM issue SUP-1 whose description shows `[REDACTED:CARD:BV-....]` and `[REDACTED:EMAIL:BV-....]` next to normal text, with the Belvoid Privacy Status panel open showing the count, token list and certificate hash
2. [ ] **Audited reveal**: the same panel after an admin clicks Reveal original on one token, with the "Every reveal is recorded" note visible
3. [ ] **Detection rules**: admin page, Detection rules and allowlist tab, category toggles plus one custom rule (for example `EMP-\d{6}`) with its test preview
4. [ ] **Retention policy builder**: Retention policies tab with policy `project = SUP AND statusCategory = Done AND resolved <= -90d`, "JQL is valid. About N issue(s) match today." showing
5. [ ] **Compliance audit log**: Audit log tab with redact, reveal and retention-purge rows, and the CSV export box open
6. [ ] (optional) Overview tab with totals and the Zero egress message

Also needed:
- [x] App logo 144 x 144 PNG: `listing/logo-144.png` (the existing Belvoid diya logo, resized from `assets/site/belvoid-logo-512.png`). Use the same logo for the app icon in the developer console.
- [ ] Banner/hero image 1120 x 548 PNG
- [ ] 60 second demo video (Loom or YouTube, unlisted is fine): create issue with a fake card -> redacted in seconds -> reveal (audited) -> retention policy -> audit CSV

## 3. Listing copy (draft; every claim below is true of the current build)

**Name:** Belvoid Guard: PII and Secret Redaction for Jira

**Tagline (max 80 chars):** Redact cards, IDs and API keys in Jira and JSM. Runs on Atlassian, zero egress.

**Summary:**
Belvoid Guard finds payment cards, cloud and API secrets, government and bank IDs and
email addresses in Jira and Jira Service Management issues and comments, and replaces them
with tokens like `[REDACTED:CARD:BV-7K2M]` seconds after they are saved. Advanced keeps
an AES-256-GCM encrypted copy for audited reveal, runs daily JQL retention policies that
permanently redact old tickets, and records a SHA-256 certificate for every action.
Everything runs inside Atlassian Forge. No data leaves Atlassian.

**Highlights (3):**
1. Precise, not noisy: Luhn and issuer checks for cards, entropy checks for secrets, mod-97 for IBANs, area/group rules for SSNs, Verhoeff for Aadhaar.
2. Encrypted vault and audited reveal (Advanced): only Jira admins, or people you name, can reveal an original, and every reveal is logged.
3. Retention you can prove (Advanced): daily JQL policies, batch purge, `belvoid-purged` label, SHA-256 certificates and CSV export for audits.

**What it detects:** Visa, Mastercard, Amex, Discover, JCB, Diners, UnionPay, Maestro, RuPay; AWS keys, Stripe live keys, GitHub tokens, Slack tokens, Google API keys, Atlassian API tokens, OpenAI and Anthropic keys, JWTs, private keys (also when pasted line by line), `Authorization: Bearer` tokens, `password=` style secrets; US SSN, UK National Insurance, IBAN, India PAN and Aadhaar; email; phone numbers with a + country code (off by default); your own regular expressions.

**Must-say limits** (put in the listing's documentation section and the docs page):
- Jira's issue History still shows the text from before redaction. Apps cannot delete Jira history.
- Redaction happens seconds after save, so Jira notifications sent at save time may contain the original.
- Attachments are scanned (text files up to 1 MB) and flagged, not edited. Retention can delete them.
- Scanned fields: summary, description, environment, comments. Custom fields are not scanned yet.
- Standard has no vault, so Standard redaction cannot be undone.

**Do not claim** SOC 2, ISO 27001, HIPAA or GDPR *certification* for Belvoid. Say the
certificates and audit log "help you produce evidence for" those audits.

## 4. Pricing (Partner Portal)

- [ ] Free for up to 10 users
- [ ] Standard edition: USD 1.25 per user per month (real-time redaction, 30-day audit log)
- [ ] Advanced edition: USD 1.75 per user per month (vault, reveal, retention, unlimited audit history)
- [ ] Turn on app editions for the listing (the app reads `license.capabilitySet`)

## 5. Privacy and Security tab answers

| Question | Answer |
|---|---|
| Does the app store data outside Atlassian? | No |
| Does the app send End-User Data outside Atlassian (egress)? | No. The manifest has no `permissions.external`, no remotes, no Connect modules. |
| Where is data stored? | Forge storage (KVS and secret storage) in the customer's Atlassian data residency region |
| What app data is stored? | Settings, per-issue redaction token list, audit log (no original values), and for Advanced, AES-256-GCM encrypted originals. Atlassian account ids (audit-log actors and the reveal list) are the only personal data about users; no names or emails. |
| Encryption | Forge storage encryption at rest, plus app-level AES-256-GCM for vaulted originals; key in Forge secret storage. Audit entries are signed with HMAC-SHA256 using a second secret key. |
| Data retention | Audit log 30 days (Standard) or until uninstall (Advanced); vaulted originals until a retention policy purges the issue, the issue or comment is deleted in Jira, or the app is uninstalled. Account ids are reported to Atlassian's user privacy API every 7 days and erased when an account is closed. |
| Subprocessors | None besides Atlassian |
| Logging of personal data | App logs never include issue text; errors log status codes only |
| Security contact | bliss@belvoid.com |
| Privacy policy URL | https://belvoid.com/privacy (must exist and mention Belvoid Guard) |
| Security / trust page | https://belvoid.com/security |

## 6. Scopes, explained (for the listing's docs and the reviewer)

| Scope | Why Belvoid Guard needs it |
|---|---|
| `read:jira-work` | Read issue summary, description, comments and text attachments; run JQL search for retention; check JQL and count matches; check whether the current user is a Jira admin before a reveal or admin change. |
| `write:jira-work` | Write the redacted summary, description and comments back; add the `belvoid-purged` label; delete attachments when a retention policy asks for it. |
| `storage:app` | Keep settings, audit log, per-issue status, and the encrypted vault in Forge storage. |
| `report:personal-data` | Report the Atlassian account ids the app stores (audit-log actors, reveal list) to Atlassian's user privacy API weekly, and erase accounts that were closed. |

## 7. Site pages the reviewer will open

- [ ] belvoid.com/ (vendor page for Belvoid Guard)
- [ ] /security (zero egress, AES-256-GCM vault, vulnerability disclosure email)
- [ ] /privacy (states End-User Data never leaves Atlassian)
- [ ] /terms (EULA, refers to Atlassian Marketplace terms)
- [ ] /docs (5-minute setup, scope table above, custom rule syntax, retention JQL examples, the limits above)
- [ ] /support (bliss@belvoid.com, 24 to 48 hour response in business days)

Note: belvoid.com is currently offline for the redesign (503 page). These pages are blueprint
phase 1 and are not part of this build.

## 8. Final checks before you press Submit

- [ ] `npm test` and `npm run lint` pass in belvoid-guard/
- [ ] `forge lint` shows no errors (this also checks scopes against the API calls)
- [ ] Manual test on the dev site: create issue with fake card; comment with fake AWS key; upload a CSV with a fake card; reveal as admin; try reveal as a non-admin (refused); add a retention policy and wait for the next daily run, then check the label, the panel and the audit log; export audit CSV
- [ ] `forge install --upgrade --license standard` and confirm the Retention tab shows the upgrade message and Reveal is hidden
- [ ] `forge install --upgrade --license inactive` and confirm nothing is redacted
