# Security

## Reporting a vulnerability

Email **bliss@belvoid.com** with "Belvoid Guard security" in the subject. Please include steps
to reproduce. Do not put real customer data in the report. We aim to reply within 3 working
days and to fix confirmed high-severity issues within 30 days.

## Security model

- **Zero egress.**
  - The app runs entirely on Atlassian Forge.
  - The manifest has no `permissions.external`, no remotes, no Connect modules and no web
    triggers.
  - A test fails the build if source code adds a network call or a URL.
- **Least privilege.**
  - Scopes are `read:jira-work`, `write:jira-work`, `storage:app` and `report:personal-data`.
    There is no admin or user scope. `report:personal-data` only lets the app tell Atlassian
    which account ids it stores (see Personal data below).
  - A test pins this list.
- **Vault.**
  - Originals are kept only on Advanced, only when the vault is on, and never in monitor mode.
  - They are encrypted with AES-256-GCM. The key is in Forge secret storage, there is a random
    12-byte IV per value, and the issue id and token id are bound as AAD, so a value cannot be
    replayed onto another issue.
  - Retention destroys an issue's originals. Deleting an issue or a comment in Jira also
    destroys its tokens and vaulted originals.
- **Reveal.**
  - Only Jira administrators and people named in the settings can reveal.
  - The resolver re-checks permission on the server, and the issue comes from the
    Forge-signed context, not from the request.
  - Every reveal is written to the audit log before the value is returned.
- **Audit log.**
  - Entries are append-only; the one exception is erasing a closed account (see Personal
    data). Each one is signed with HMAC-SHA256 using a key in Forge secret
    storage, so an edited entry shows as MODIFIED in the CSV export.
  - The log never contains the sensitive values themselves. It records only categories,
    counts, token ids and certificate hashes.
- **Admin resolvers** check "Administer Jira" on every call. The issue panel shares the
  resolver function, so it does not rely on the UI hiding buttons.
- **Custom rules** are limited to a safe regex subset:
  - no backreferences, no lookbehind and no nested repeats
  - at most one unbounded quantifier
  - at most 120 characters
  - run on 2 KB chunks within a shared 250 ms budget, which guards against ReDoS
- **Retention JQL** is length-limited. It must have balanced brackets and quotes and no
  ORDER BY, so it cannot drop the "not already purged" guard.
- **CSV export** neutralises spreadsheet formulas (`=`, `+`, `-`, `@` and tab or carriage-return
  prefixes).


## Personal data (Atlassian user privacy)

- The app stores Atlassian account ids in two places: the audit log (who revealed, exported or
  changed settings) and the settings list of people allowed to reveal. It stores no names or
  email addresses; the admin page shows people through Jira's own user component.
- The daily job reports those account ids to Atlassian's user privacy API at most once every
  7 days (`report:personal-data`).
- For an account Atlassian reports as closed, the app replaces it with `erased-account` in every
  audit entry (and re-signs the entry), removes it from the reveal list, and forgets it.
- A failure of the privacy API never stops the daily retention run; it is logged in the audit
  log and retried the next day.
## Known limits

- Jira's issue History keeps the text as it was before redaction. Apps cannot delete it.
- Redaction runs seconds after save, so notifications sent at save time may contain the
  original.
- The vault key belongs to the app installation. Anyone who can run code as the app (for
  example through a compromised developer account and a malicious deploy) could read the
  vault. Protect the Atlassian developer account with 2FA, and review deploys.
