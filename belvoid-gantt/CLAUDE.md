# Belvoid Gantt for Jira Cloud (Atlassian Forge, Custom UI)

Source of truth: "Belvoid Gantt Claude Code Master Spec" (Dec 2026). Work strictly one day of its
Section 8 per session, and verify that day's Definition of Done before starting the next one.
Do NOT start Day 2 (`static/frontend/src/engine/`) until `forge lint` passes with 0 errors and the
skeleton renders in Jira Cloud.

## NON-NEGOTIABLE RULES -- CLAUDE CODE MUST NEVER VIOLATE THESE 8 INVARIANTS

1. NEVER call /rest/api/3/search or /rest/api/2/search (HTTP 410 Gone -- permanently removed in 2025). ALWAYS use POST /rest/api/3/search/jql with nextPageToken cursor pagination, explicit fields array (default returns IDs only!), and reconcileIssues.
2. NEVER use WebAssembly (.wasm) or unsafe-eval in manifest.yml. Wasm requires unsafe-eval in Forge Custom UI CSP, triggering Atlassian Marketplace Security Review friction. Use pure strict-CSP TypeScript + Int32Array TypedArrays (<1ms on 5,000 nodes).
3. STRICT ZERO EXTERNAL EGRESS: manifest.yml MUST NOT contain a permissions.external block. No Google Fonts, no external CDN scripts/CSS, no external SVG icon URLs. Bundle 100% of assets locally inside static/.
4. ALL Jira REST API calls MUST run from Custom UI via @forge/bridge requestJira: executes strictly asUser() (native Jira permission enforcement, zero IDOR risk), consumes ZERO Forge FaaS compute invocations, and avoids Forge 25-second resolver timeouts. ONE EXCEPTION (added 2026-12-23 for the Marketplace security review; the owner can still reverse it): `src/access.ts` may call GET /rest/api/3/mypermissions asUser(), so that stored baselines, undo snapshots and site settings are only served to people who may see or change them.
5. Backend Forge Resolvers (@forge/resolver) handle ONLY Forge KVS (@forge/kvs) persistence: obey verified 240 KiB max value size & 500-char max key length. Serialize Baselines/Undo snapshots as compact tuples [[key, startDay, endDay]] and auto-chunk at 200 KiB.
6. Use unified fields.parent?.key + issuetype.hierarchyLevel for hierarchy across BOTH Company-Managed and Team-Managed projects (do NOT rely on deprecated customfield_10014 Epic Link as primary).
7. ALL date math MUST use integer UTC Epoch Days: Math.floor(Date.UTC(y, m, d) / 86_400_000). Never use local-timezone Date arithmetic -- eliminates 100% of browser timezone and DST off-by-one bugs.
8. NEVER mutate live Jira issues on drag/resize/auto-schedule: stage all edits in local pendingChanges until user clicks Apply to Jira AFTER saving a Pre-Apply Undo Snapshot to Forge KVS.

## DO NOT BUILD IN V1

NO CapEx/OpEx budgets, NO timesheet logging, NO MS Project .mpp import, NO external webhooks/Slack/Google
Calendar sync (breaks Runs on Atlassian), NO custom Workflow Validators, NO inline Rich-Text Editor.

## Commands

- `npm run setup` installs both packages (backend here, UI in `static/frontend`).
- `npm run check` type-checks, tests, builds the UI and runs `scripts/check-platform.mjs`.
- `forge lint`, `forge deploy`, `forge tunnel` need `forge login`. Run `npm run build` first: Forge uploads `static/frontend/dist`.
