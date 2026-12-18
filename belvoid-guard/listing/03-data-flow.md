# 3. Data flow and zero-egress statement

## Statement (paste into the listing docs, the security page, and buyer questionnaires)

> Belvoid Guard runs entirely on Atlassian Forge. Its manifest declares no external fetch
> permissions, no Forge remotes, no web triggers and no Connect modules, so the platform
> itself blocks the app from sending data anywhere outside Atlassian. Issue content, detected
> values, encrypted originals, settings and audit records are stored only in Forge hosted
> storage for your site, in your site's data residency location. Belvoid (the company) has no
> server that receives your data and cannot see it. When you uninstall, Atlassian deletes the
> app's storage under its Forge data lifecycle (kept 28 days for recovery, then removed).

How a buyer can check this themselves: the Marketplace shows the "Runs on Atlassian" badge
automatically for apps that meet the rules (Atlassian-hosted compute and storage, data
residency, no egress except analytics without End-User Data); partners cannot apply for it.
Atlassian's admin console also lists each app's egress. Source:
[Runs on Atlassian](https://developer.atlassian.com/platform/marketplace/runs-on-atlassian/).

Run `forge eligibility -e production` before you submit and keep a screenshot. It said
ELIGIBLE for the development environment on 18 Dec 2026.

## Diagram

```
 Jira Cloud site (customer's Atlassian tenant, customer's data residency region)
 ┌──────────────────────────────────────────────────────────────────────────────┐
 │                                                                              │
 │  Agent/customer saves issue or comment                                       │
 │        │                                                                     │
 │        ▼                                                                     │
 │  Jira ──event (avi:jira:created/updated/commented:issue)──► Forge function    │
 │   ▲                                                  event-dispatcher-fn     │
 │   │   requestJira (asApp): read fields                 │                      │
 │   ├──────────────────────────────────────────────────── │ detector (in memory) │
 │   │   requestJira (asApp): write redacted text          │                      │
 │   └──────────────────────────────────────────────────── │                      │
 │                                                         ▼                      │
 │                                        Forge KVS + secret storage            │
 │                                        - settings                            │
 │                                        - per-issue tokens, counts, flags     │
 │                                        - audit log (HMAC signed, no originals)│
 │                                        - vault: AES-256-GCM originals (Adv.) │
 │                                        - 2 keys: vault key, audit key        │
 │                                                         ▲                      │
 │  Daily scheduled trigger ── retention-job-fn ───────────┤ (JQL search, purge, │
 │                                                         │  retry queue)       │
 │  Admin page / issue panel (UI Kit, rendered by Jira) ── resolver-fn ──────────┘
 │        (mypermissions as the user before admin actions and reveals)          │
 │                                                                              │
 └──────────────────────────────────────────────────────────────────────────────┘
        ✕  no arrow leaves this box: no external hosts, no Belvoid servers
```

## What is stored, where, how long

| Data | Contains personal data? | Where | Kept until |
|---|---|---|---|
| Settings (categories, allowlist, custom rules, projects, retention policies) | Allowlist may hold values the admin typed | Forge KVS | Changed by admin or uninstall |
| Per-issue state (token ids, categories, counts, attachment flags, last certificate) | No originals; token ids only | Forge KVS | Uninstall |
| Audit log (action, actor account id, issue key, token id, counts, HMAC) | The only personal data the app stores: Atlassian account ids (audit-log actors and the reveal list), no names or emails. Reported to Atlassian every 7 days; ids of closed accounts are erased | Forge KVS | Standard 30 days (storage TTL); Advanced until uninstall |
| Vault (encrypted originals) | Yes, encrypted with AES-256-GCM | Forge KVS; key in Forge secret storage | Purged by retention policy, when the issue or comment is deleted, or uninstall |
| Retry queue (issue id and what to re-scan) | No content | Forge KVS | Done, or 5 failed tries |
| Logs | No issue text or values (event type, status, message) | Forge logs (Atlassian) | Atlassian's log retention |

What is never stored: plain-text originals outside the vault; hashes of originals (a hash of
a card number can be brute-forced, so certificates hash counts and redacted text instead).

## What Belvoid itself receives

Only what every Marketplace partner gets from Atlassian: license data (site URL, edition, user
tier, license contacts) and anything a customer emails to bliss@belvoid.com. That is covered
by belvoid.com/privacy.
