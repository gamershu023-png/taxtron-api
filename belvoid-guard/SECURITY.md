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
  - Scopes are `read:jira-work`, `write:jira-work` and `storage:app`. There is no admin or user
    scope.
  - A test pins this list.
- **Vault.**
  - Originals are kept only on Advanced, only when the vault is on, and never in monitor mode.
  - They are encrypted with AES-256-GCM. The key is in Forge secret storage, there is a random
    12-byte IV per value, and the issue id and token id are bound as AAD, so a value cannot be
    replayed onto another issue.
  - Retention destroys an issue's originals.
- **Reveal.**
  - Only Jira administrators and people named in the settings can reveal.
  - The resolver re-checks permission on the server, and the issue comes from the
    Forge-signed context, not from the request.
  - Every reveal is written to the audit log before the value is returned.
- **Audit log.**
  - Entries are append-only. Each one is signed with HMAC-SHA256 using a key in Forge secret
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

## Known limits

- Jira's issue History keeps the text as it was before redaction. Apps cannot delete it.
- Redaction runs seconds after save, so notifications sent at save time may contain the
  original.
- The vault key belongs to the app installation. Anyone who can run code as the app (for
  example through a compromised developer account and a malicious deploy) could read the
  vault. Protect the Atlassian developer account with 2FA, and review deploys.
