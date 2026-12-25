# Privacy & Security tab and security questionnaire

Answers for this app, with the evidence in the code. Where an answer is the same for every Belvoid app (bug fix policy,
incidents, certifications, GDPR role, CCPA), use sections A and B of
[../../belvoid-guard/listing/02-privacy-security.md](../../belvoid-guard/listing/02-privacy-security.md).

| Question | Answer | Evidence |
|---|---|---|
| Stores or processes End-User Data outside Atlassian or the browser? | **No** | `manifest.yml`: no `permissions.external`, no `remotes`; checked by `scripts/check-platform.mjs` |
| What is stored? | Issue keys and dates in baselines and undo snapshots, saved view names and JQL, site settings. No summaries, names or account ids. | `src/kvs.ts`; `src/validate.ts` rejects every other property |
| Logs End-User Data? | **No.** The resolver logs the function name and the error only. | `src/index.ts` `respond` |
| Stores data after uninstall? | **No.** Atlassian deletes Forge storage 28 days after uninstall. | Forge hosted storage lifecycle |
| Data residency | Exclusively within Atlassian; follows the Jira site. | `@forge/kvs` only |
| Uses `asUser()` where applicable? | **Yes, always.** The app never calls `asApp()`. | `static/frontend/src/api/jiraClient.ts` (bridge), `src/access.ts` |
| Permission checks before returning stored data? | **Yes.** BROWSE_PROJECTS for every project in a baseline or undo snapshot, ADMINISTER for site settings, both asked as the user. If Jira can't answer, the request is refused. | `src/access.ts`, tests "access" in `tests/resolver.test.ts` |
| Inputs validated? | **Yes.** Exact shapes, lengths and patterns; unknown properties are rejected; ids can't reach another storage key. | `src/validate.ts` |
| Output encoding | React escapes text. SVG text for print is built with DOM nodes. CSV cells that start like a formula are prefixed. | `static/frontend/src/export/` |
| Content Security Policy exceptions | `unsafe-inline` for styles only. No script exception, no `eval`, no WebAssembly. | `manifest.yml`, `scripts/check-platform.mjs` |
| Dependencies scanned? | **Yes.** `npm audit` on both packages in CI. | `.github/workflows/belvoid-gantt.yml` |
| Web triggers, remotes, credentials, secrets? | **None** | `manifest.yml` |
| Licence enforced on the server? | **Yes** | `src/license.ts`, `src/index.ts` |

Say this openly if asked:

- The check is per project. Someone who is kept from single issues by issue security, but may browse the project, could
  read those issues' keys and dates from the raw response of a baseline request. The chart doesn't show them.
- Names and JQL of saved views are visible to everyone who can open the app on the site.
