# 2. Privacy & Security tab and app security questionnaire

Two separate forms. Answers below are written to paste. Each has an **evidence** pointer so a
reviewer (or you, later) can check it against the code. Re-check after every app change.

Sources: [Privacy & Security tab](https://developer.atlassian.com/platform/marketplace/security-privacy-tab/),
[App security questionnaires](https://developer.atlassian.com/platform/marketplace/app-security-questionnaires/),
[Security workflow for app approval](https://developer.atlassian.com/platform/marketplace/app-approval-security-workflow/).

Atlassian says the tab itself is optional, but the approval guidelines list "Privacy and
security tab completed, with its ticket approved" as a prerequisite, and a solo developer
reports the permission justification (250 to 5,000 chars) is now required. Fill it all in.

## A. Privacy & Security tab (shown publicly on the listing)

### Data storage and processing

| # | Question | Answer | Evidence |
|---|---|---|---|
| 1 | Does the app store End-User Data outside Atlassian (excl. logs)? | **No** | `manifest.yml` has no `permissions.external`, no `remotes`; storage only via `@forge/kvs` (`src/storage/*`) |
| 2 | Does the app process End-User Data outside Atlassian or the user's browser? | **No** | All processing in Forge functions (`src/handlers/*`); Jira calls only via `requestJira` (`src/utils/jira.js`) |
| 3 | Does the app log End-User Data? | **No.** Errors log the event type, HTTP status and error message only, never issue text or detected values. | `src/handlers/eventDispatcher.js:168`, `src/handlers/adminResolvers.js:44` |
| 4 | Does the app process or store End-User Data in logs outside Atlassian? | **No** | No egress |
| 5 | Does the app store End-User Data after uninstall? | **No.** Forge hosted storage is deleted by Atlassian: soft-deleted at uninstall, kept 28 days for recovery, then removed. Belvoid has no copy. | [Hosted storage data lifecycle](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/) |
| 6 | Can customers request a custom retention period? | **Yes, they set it themselves**: JQL retention policies (Advanced) permanently redact matching issues and destroy vaulted originals. Standard audit entries expire after 30 days. | `src/handlers/retentionJob.js`, `src/storage/auditLog.js` header |

### Sharing and integrations

| # | Question | Answer |
|---|---|---|
| 7 | Does the app expose remote REST APIs? | **No** (no web triggers, no remotes) |
| 8 | Shares End-User Data with third parties / sub-processors? | **No.** Atlassian runs Forge; there are no other sub-processors for the app. |
| 9 | Shares logs containing End-User Data with third parties? | **No** |
| 10 | Is log sharing integral to functionality? | Not applicable |
| 11 | Customer-managed egress at runtime? | **No** |

### Data residency

| # | Question | Answer |
|---|---|---|
| 12 | Supports data residency; where is in-scope data stored? | **Yes.** All app data is in Forge Key-Value Store and secret storage, which Atlassian keeps in the same location as the host Jira site ("Every Forge-hosted persistent storage capability is data residency-enabled"). |
| 13 | Supports migrating in-scope data between locations? | **Yes, handled by Atlassian** when the admin moves the app's data with the Jira site. Confirm the exact answer option the form offers for Forge-hosted storage. |

### Protection and security

| # | Question | Answer | Evidence |
|---|---|---|---|
| 14 | Privacy-enhancing technologies? | **Yes:** redaction/tokenization of detected values; app-level AES-256-GCM encryption of originals with per-value random IV and issue+token AAD; audit entries signed with HMAC-SHA256; certificates hash counts and redacted content, never originals. | `src/storage/vault.js`, `src/storage/auditLog.js`, `src/engine/certificate.js` |
| 15 | Full disk encryption at rest for data stored outside Atlassian? | **Not applicable** (nothing stored outside Atlassian). Forge storage is encrypted at rest by Atlassian. |
| 16 | Accesses Atlassian PATs, passwords or shared secrets? | **No** |
| 17 | Scope justification | Paste [`scope-justification.txt`](scope-justification.txt) (checked to be 250 to 5,000 chars) |
| 18 | Security contact email | bliss@belvoid.com (subject `[Security]`) |
| 19 | Security policy | https://belvoid.com/security |
| 20 | CAIQ Lite completed? | **No** (optional; consider later for enterprise buyers) |
| 21 | Compliance certifications (SOC 2, ISO 27001, HIPAA, FedRAMP)? | **No.** Do not tick any. |
| 22 | Bug Bounty participant? | Filled by Atlassian. Currently **No**. |

### Legal and privacy

| # | Question | Answer |
|---|---|---|
| 24 | Is Belvoid a GDPR data controller for this app? | **Yes, only for licensing and support contact data** (site URL, license contacts, support emails). Not for Jira content. |
| 25 | Is Belvoid a GDPR data processor for this app? | **No.** Belvoid never receives or can access End-User Data; processing happens on Atlassian's platform under the customer's agreement with Atlassian. (If a reviewer disagrees, switch to Yes and publish a DPA; see [09](09-eula-terms-checklist.md).) |
| 26 | CCPA "business"? | **No** for End-User Data (same reasoning). |
| 27 | CCPA "service provider"? | **No** |
| 28 | Data Processing Agreement link? | None needed under the answers above. Optional: a short DPA page anyway, since enterprise buyers ask. |
| 29 | Transfers EEA residents' data outside the EEA? | **No.** Belvoid receives no End-User Data; storage follows the site's data residency. |
| 30 | Privacy policy | https://belvoid.com/privacy |

## B. Forge app security questionnaire (private, reviewed for fail/warning signals)

| # | Question | Answer | Signal | Evidence |
|---|---|---|---|---|
| 1 | User interactions? | Yes: admin page and issue panel | info | `src/frontend/*.jsx` |
| 1a | Uses `asUser()` where applicable? | Yes: the admin check runs `mypermissions?permissions=ADMINISTER` **as the user**. Reads and writes of issue text are `asApp()` because they run from product triggers and the daily job, where no user is present. | warning if No | `src/utils/jira.js` `isJiraAdmin` |
| 2 | Forge remote? | No | | `manifest.yml` |
| 3 | Permission check before `asApp()` calls on user actions? | Yes. Every admin resolver calls `requireAdmin` (as-user ADMINISTER check) before any `asApp()` call (JQL parse/count, settings, audit). Reveal checks Advanced edition, then admin or named account. The issue id always comes from the Forge-signed context, never from the payload. | **fail if No** | `src/handlers/adminResolvers.js` (`requireAdmin`, `canReveal`, `issueFromContext`) |
| 4 | Web triggers? | No | | |
| 5 | Display conditions? | No; permission checks are in code | | |
| 6 | Egress to external hosts? | **No** | | `manifest.yml` |
| 7 | Scopes least privilege? | Yes: `read:jira-work`, `write:jira-work`, `storage:app` and `report:personal-data` (weekly report of stored account ids to Atlassian's user privacy API) only; `manage:jira-configuration` from the original design was dropped | warning | `manifest.yml` |
| 8 | Logs sensitive info? | No | warning | see A.3 |
| 9 | Inputs validated and sanitized? | Yes | warning | |
| 9a | Explain | Settings go through `sanitizeConfig` (types, lengths, project key pattern, 500-item caps, total size). Custom regex: max 120 chars, no nested quantifiers, at most one open-ended repeat, run on 2 KB chunks within a 250 ms budget. JQL is length-checked, then validated by Jira's own `jql/parse?validation=strict`. Token ids must match `^BV-[0-9A-Z]{4}$`. Issue ids must be numeric and come from context. URLs built with Forge's `route` tag (auto-encoding). | | `src/storage/configStore.js`, `src/engine/detector.js`, `src/handlers/adminResolvers.js` |
| 10 | Dependencies scanned, plan to update? | Yes: every push runs `npm audit --omit=dev --audit-level=high` in CI (`.github/workflows/belvoid-guard.yml`); on 18 Dec 2026 it reported 0 vulnerabilities. Runtime dependencies are only Atlassian `@forge/*` packages plus React. **Also turn on Dependabot alerts** in the GitHub repo settings (not on yet) so you are told about new advisories. | **fail if No** | `package.json` |
| 11 | Collects Atlassian credentials? | No | fail if Yes | |
| 12 | Collects third-party credentials? | No | | |
| 13 | Secrets in plain text (URLs, source, repos)? | No. The two app keys are generated at runtime and kept only in Forge secret storage. Test fixtures that look like secrets are built from fragments at runtime. | **fail if Yes** | `src/storage/vault.js` |
| 14 | Vulnerability scans? | Yes: SCA (`npm audit` in CI; Dependabot once turned on) and static checks (ESLint, `forge lint`). No DAST (no exposed endpoint). | | |
| 15 | Read the Security Bug Fix policy? | **You must read it, then answer Yes**: https://developer.atlassian.com/platform/marketplace/security-bugfix-policy/ | | |
| 16 | Notify customers and Atlassian of incidents? | Yes: email affected license contacts and raise an ECOHELP/AMS ticket within the policy's time limits | | |
| 17 | Security contact registered on ecosystem.atlassian.net? | **You must do this** (see [10](10-partner-registration-payout.md) step 6) | | |

## C. Things to fix in the app before submitting (for the app thread, not done here)

These are not blockers found in testing, but a reviewer reading question 3 strictly could flag them:

1. **Named-account reveal** checks the account id list but not that the user can browse the issue. The panel only renders for people who can view the issue, so the risk is low, but an `asUser()` call to `/rest/api/3/issue/{id}?fields=id` before revealing would make the check explicit.
2. **Unlicensed development installs get Advanced** (`src/utils/license.js`). Fine for testing; make sure the production rule (`PRODUCTION` with no license = nothing) is what you test with `forge install --license inactive`.
3. Record `npm audit` output and the `forge eligibility -e production` result as screenshots for the ticket.
