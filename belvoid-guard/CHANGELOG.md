# Changelog

## 2026-12-18 (late night)
- **Fixed a double token for auto-linked emails.** Jira turns a typed email address into a
  `mailto:` link, so the same value sat in the visible text and in the link. Both were
  counted, which gave two EMAIL tokens for one address (seen on belvoid-dev SUP-5). A value
  in a link that is also in the link's visible text now gets one token. More generally, a
  value that repeats anywhere in one field or comment (text, link, smart link) now reuses one
  token, so each value has one vaulted original.

## 2026-12-18 (final pass before Marketplace)
- **User privacy reporting.** The app stores Atlassian account ids (audit-log actors and the
  reveal list). The daily job now reports them to Atlassian's user privacy API every 7 days
  and, for a closed account, replaces it with `erased-account` in the audit log (re-signed),
  removes it from the reveal list and forgets it. New scope `report:personal-data`, so the
  install must be upgraded once to consent.
- **Deleted issues.** Deleting an issue in Jira now destroys its vaulted originals, token list
  and retry entries, and writes an `issue-deleted` audit entry. Runs without a license too.
  (Deleting a comment already did the same for that comment's tokens.)
- **Settings:** a people picker for who else can reveal originals (Jira administrators always
  can). The secrets toggle now says "45+ formats", which matches the rule count.

## 2026-12-18 (night)
- **Fixed duplicate tokens.** When Jira fired the "created" and "updated" events for an issue at
  the same moment, both runs scanned the original text. The panel could then list a token whose
  placeholder had been overwritten (seen on belvoid-dev as two EMAIL tokens for one address). A
  per-issue lock in Forge storage now runs one scan at a time per issue. It expires after
  60 s, and a run that waits more than 20 s is queued for the daily retry. Retention and retries
  use the same lock.
- **Issue panel:** a revealed original now has a Hide button and hides itself after one minute.
  It is only ever shown in the tab of the person who clicked Reveal. A test checks that the
  panel status never contains an original value.

## 2026-12-18 (evening)
- The grey issue panel on belvoid-dev was caused by the ISP router's DNS refusing
  `*.cdn.prod.atlassian-dev.net` (Jio), not by the app. It works after a switch to another DNS
  resolver. Added a Troubleshooting section to the README.
- Removed the temporary "Belvoid UI test" diagnostic panel.

Dates are UTC. Forge assigns the deployed app version (for example 2.1.0 on development).

## 2026-12-18 (afternoon): detection, monitor mode, diagnostics

### Added
- **37 more detectors.**
  - Secrets: GitLab, SendGrid, Twilio, npm, PyPI, DigitalOcean, Shopify, Hugging Face,
    Razorpay, Google OAuth client secrets, Telegram bots, Mailgun, HashiCorp Vault, Doppler,
    Linear, Notion, Databricks, Grafana, Postman, Sentry, Square, Mapbox, Heroku, Supabase,
    OpenRouter, Groq, xAI, Azure storage keys and SAS signatures, and GCP `private_key_id`.
    Also Slack and Discord webhook URLs, and passwords inside URLs or connection strings.
  - Government IDs with check digits: US ITIN, Canada SIN, Brazil CPF, Australia TFN (only
    when labelled), Spain DNI/NIE and Singapore NRIC/FIN.
  - Labelled national phone numbers ("Mobile: 98765 43210"). PHONE stays off by default.
- **Detection corpus test.** 41 realistic true positives and 23 realistic false positives (build
  numbers, commit SHAs, UUIDs, Docker digests, order and tracking numbers, version strings,
  placeholders). Test keys are generated at test time, so none are committed.
- **Monitor mode.** Detects and logs only. Issues are never changed and nothing is vaulted. The
  audit log, Overview totals and issue panel show counts per category, never values.
- **Per-project allowlists** (`SUP: @partner.org`, `SUP: EMP-0001`), applied on top of the
  global list. The "Try it" preview can apply a project's list.
- **Admin page:**
  - Project scope (all, only these, all except these)
  - Mode badge
  - A 5-step getting-started guide on a fresh install
- **Issue panel:** shows monitor-mode findings. If the backend does not answer within 20 s, the
  panel shows an error instead of a spinner.
- **Diagnostic "Belvoid UI test" issue panel.** It is the smallest possible UI Kit module, and it
  helps find out why the main panel stayed on Jira's loading skeleton. Remove it once the main
  panel renders.

### Changed
- Card search grows candidates group by group. A 1 MB `1 1 1 ...` attachment went from 6.5 s to
  under 0.1 s. A test keeps worst-case inputs under 3 s.
- An email address is no longer matched inside `scheme://user:password@host`; the password is
  redacted as a SECRET instead.
- The registered app id is committed in manifest.yml, so deploy clones can `git pull` cleanly.

## 2026-12-18 (morning): security review (PR #4)
- Fixed 5 high, 6 medium and 4 low findings:
  - card spans
  - PEM blocks split across nodes
  - stricter custom-regex rules with a time budget
  - consent handling
  - retention label written last
  - re-read before write
  - batched vault writes
  - retry queue
  - HMAC-signed audit entries
- Contact is now bliss@belvoid.com, and the listing logo is the Belvoid diya.

## 2026-12-18: first build (PR #3)
- Forge app from the blueprint, phases 2 to 5:
  - detector
  - ADF redactor
  - AES-256-GCM vault
  - certificates
  - retention job
  - UI Kit admin page and issue panel
  - licensing
  - least-privilege scopes
  - Marketplace checklist
