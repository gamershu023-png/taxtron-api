# Belvoid Guard v1.0: Marketplace submission copy

Copy-paste text for the Atlassian Partner Portal (marketplace.atlassian.com/manage/apps/2207872781).
Status on 2026-12-20: version 3.2.0 was submitted on 2026-12-19 and is **pending approval**, so the
listing is locked. Use this file when Atlassian unlocks it, asks for changes in the approval ticket,
or for the next version. The longer pack, with sources and evidence for every answer, is in
[`listing/`](listing/README.md); run `node listing/check-listing.mjs` after changing either.

Forge reports the deployed app as 3.x because it counts deploy versions. "v1.0" is the
Marketplace launch, not the Forge version number.

---

## 1. App name

```
Belvoid Guard: PII Redaction, GDPR & Data Retention for Jira
```

60 characters, which is Atlassian's limit. The em-dash form ("Belvoid Guard — PII ...") is 61, so
it uses a colon. Allowed by the naming rules: does not start with an Atlassian product name, no
"app", "plugin", "add-on" or "Atlassian".

## 2. Tagline (126 of 130 characters; Atlassian's limit is 130, not 160)

```
Zero-egress, Runs on Atlassian: masks PII and secrets in Jira and JSM in real time, and purges old tickets with JQL retention.
```

## 3. Highlights (title up to 50, summary up to 220, caption up to 220)

**Highlight 1**
- Title: `Real-time PII and secret redaction`
- Summary: `Cards, API keys, private keys, IBANs, SSNs, PAN, Aadhaar and emails in Jira and JSM issues and comments become tokens seconds after save. Checksums and entropy checks keep false alarms low.`
- Screenshot caption: `A JSM ticket after Belvoid Guard ran: the card number and email are now tokens, and the Privacy Status panel lists what was masked.`
- File: `/mnt/project-files/belvoid-guard/listing-shots/final/highlight1-1840x900.png`

**Highlight 2**
- Title: `Encrypted vault with audited admin reveal`
- Summary: `Advanced keeps each original in an AES-256-GCM vault inside your site's Forge storage. Only Jira admins or people you name can reveal it, and every reveal is written to a signed audit log.`
- Screenshot caption: `A Jira admin reveals one token. The reveal is recorded with the person's name and the time before the value is shown.`
- File: `highlight2-1840x900.png`

**Highlight 3**
- Title: `JQL retention you can prove to auditors`
- Summary: `Advanced runs daily JQL policies that redact old tickets, purge attachments and vaulted originals, and record a SHA-256 certificate. Export the full audit trail as CSV for GDPR and SOC 2 reviews.`
- Screenshot caption: `A retention policy for resolved SUP tickets older than 90 days, with Jira confirming the JQL and how many issues match today.`
- File: `highlight3-1840x900.png`

## 4. Pricing tiers (matches belvoid.com/pricing)

| Jira users | Free | Standard | Advanced |
|---|---|---|---|
| 1 to 10 | $0 / month, forever, full Standard features | $0 | $0 |
| 11 to 50 | - | **$49 / month flat** | **$99 / month flat** |
| Above 50 | - | $49 + **$1.25 / user / month** for each user above 50 | $99 + **$1.75 / user / month** for each user above 50 |
| Includes | Everything in Standard | Real-time PII and secret redaction for Jira and JSM, allowlists, custom rules, 30-day audit log | Everything in Standard, AES-256-GCM vault with audited admin reveal, scheduled JQL retention and attachment purge, unlimited CSV compliance exports |

**Read before you type this into the Partner Portal.** The Marketplace pricing form takes a
**per-user price for each of Atlassian's fixed user tiers** (1-10, then 11-100, 101-250 and up).
It has no "flat price for 11 to 50 users" field and no monthly minimum, so the table above can't
be entered exactly. What's live in the submitted version is $0 for 1-10 and $1.25 per user for
every other tier, with no Editions section (Advanced needs Atlassian to enable editions).
Options, to settle in the approval ticket:

1. Ask Atlassian whether a monthly minimum or flat 11-50 price is possible for this app.
2. If not, the nearest the form can bill is a higher per-user price in the 11-100 tier (for
   example $4.45 per user charges an 11-user site $49, but a 50-user site $222.50), then $1.25
   from 101 users. Pick this only if you accept that trade-off.
3. Or keep $1.25 per user on the Marketplace and change belvoid.com back to match it.

Whatever is chosen, belvoid.com and the listing must show the same prices.

## 5. Privacy & Security tab answers

| Question | Answer |
|---|---|
| Does the app store End-User Data outside Atlassian? | **No.** Forge Storage (KVS and secret store) only. No `permissions.external`, no remotes, no web triggers. |
| Does the app process End-User Data outside Atlassian or the user's browser? | **No.** All processing runs in Forge functions on Atlassian. Zero external egress. |
| Does the app log End-User Data? | **No.** Error logs hold the event type, HTTP status and error message, never issue text or detected values. |
| Data after uninstall | Not kept. Atlassian deletes Forge hosted storage (28-day recovery window, then removed). Belvoid has no copy. |
| Customer-set retention | **Yes.** JQL retention policies (Advanced); Standard audit entries expire after 30 days. |
| Third parties / sub-processors | **None.** Atlassian runs Forge. |
| Data residency | **Yes.** Data is stored exclusively within Atlassian, in the same location as the Jira site (Forge hosted storage is data residency-enabled). |
| Privacy-enhancing technologies | Tokenization of detected values; AES-256-GCM encryption of vaulted originals (random IV per value, issue and token bound as AAD); HMAC-SHA256 signed audit log; certificates hash counts and redacted text, never originals. |
| Accesses Atlassian PATs, passwords or shared secrets | **No.** |
| Scopes | `read:jira-work`, `write:jira-work`, `storage:app`, `report:personal-data`. Justification text: [`listing/scope-justification.txt`](listing/scope-justification.txt). |
| Compliance certifications | **None claimed.** Do not tick SOC 2, ISO 27001, HIPAA or FedRAMP. |
| GDPR controller | **Yes, only** for licensing and support contact data. Not for Jira content. |
| GDPR processor | **No.** Belvoid never receives End-User Data. |
| CCPA business / service provider | **No / No.** |
| Support SLA | Email bliss@belvoid.com. Critical (app not working, or masking something it shouldn't): **reply within 24 business hours**. Other questions: within 48 business hours. Monday to Friday, 10:00-19:00 IST. |
| Security contact | bliss@belvoid.com, subject `[Security]` |
| Privacy policy | https://belvoid.com/privacy |
| Security page | https://belvoid.com/security |
| Support page | https://belvoid.com/support |
| Documentation | https://belvoid.com/docs |
| EULA | https://belvoid.com/terms (Bonterms standard EULA was selected in the listing) |

## 6. Ship gate results (2026-12-20, main + this branch)

- Manifest: `trigger` has `filter.ignoreSelf: true`; `scheduledTrigger` has
  `filter.appIsLicensed: true`; no `permissions.external`, no `remotes`, no `providers`, no
  Connect modules, no web triggers. Runtime `nodejs22.x`. Licensing enabled, editions enabled.
- Scopes are **four**, not three: `report:personal-data` was added in PR 12 so the app can
  report the Atlassian account ids it stores (audit-log actors, reveal list) to Atlassian's user
  privacy API, as Atlassian's personal data reporting rules require. It does not affect
  Runs on Atlassian. Removing it would also need a new major version and an upgrade on every site.
- Free tier: Atlassian applies the $0 1-10 tier as a normal **active license**, so
  `appIsLicensed` lets the daily job run there and `license.js` reads the edition as usual.
  Covered by the license table in `tests/storage.test.js`.
- `npm test`: 268 passed, 12 suites. `npm run lint` (ESLint): clean.
- Forge manifest schema validation (Forge CLI 16.2.0 `@forge/manifest`): valid. Client-side
  `forge lint` rules run offline: 0 errors, 0 warnings. The full `forge lint` and
  `forge eligibility` need a `forge login`, so run them yourself (commands below).

## 7. Commands to run (Windows cmd, from your deploy clone)

```
cd /d C:\taxtron\guard-deploy
git fetch origin
git checkout main
git pull --ff-only
cd belvoid-guard
npm ci
npm test
forge lint
forge deploy -e production
forge eligibility -e production
forge deploy -e development
forge install -e development --site belvoid-dev.atlassian.net --product jira --upgrade
forge eligibility -e development
```

If `forge deploy` stops on a major-version rule, add `--approve MAJOR_VERSION_RULE` only if you
meant to change scopes or modules. Production installs of a paid app only work after the listing
is approved, so test on belvoid-dev (`--license advanced`, `standard`, or `inactive` to check the
gating).
