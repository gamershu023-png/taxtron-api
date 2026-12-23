# Belvoid Gantt (Atlassian Forge app for Jira Cloud)

Gantt chart, critical path and dependency scheduling that runs entirely on Atlassian: no external
servers, no `permissions.external`. Built day by day from the "Belvoid Gantt Claude Code Master Spec"
(Dec 2026). The rules every change must follow are in [CLAUDE.md](CLAUDE.md).

**Status: Day 1 of 11.** The app shell, the manifest and the storage resolver exist. There is no chart yet.

## Layout

```
manifest.yml                 global page, project page, issue panel, one resolver, 7 scopes
src/index.ts                 resolver: Forge KVS only, never calls Jira
src/validate.ts              strict payload validation (unknown properties are rejected)
src/kvs.ts                   config, saved views, baselines, undo; snapshots chunked at 200 KiB
src/types.ts                 types shared with the UI
static/icons/                app icon
static/frontend/             Vite + React 18 + TypeScript UI, built to static/frontend/dist
scripts/check-platform.mjs   checks manifest, sources and built UI against CLAUDE.md
tests/                       resolver tests on an in-memory KVS that enforces Forge's limits
```

## Checks

```
npm run setup
npm run check
```

## Run it in Jira (needs your Atlassian login)

```
npm run setup
npm run build
forge register "Belvoid Gantt"      first time only; writes the app id into manifest.yml (commit it)
forge lint
forge deploy -e development
forge install -e development --site belvoid-dev.atlassian.net --product jira
forge eligibility -e development
```

Then open Apps > Belvoid Gantt. The page should say "Storage works". `forge tunnel` serves resolver
changes live; after a UI change run `npm run build` again. If a panel stays grey, see Troubleshooting in
[../belvoid-guard/README.md](../belvoid-guard/README.md) (it was DNS last time).

## Open points in the spec

- **Boards need one more scope.** Atlassian lists `read:project:jira` next to `read:board-scope:jira-software`
  for `GET /rest/agile/1.0/board`. The manifest has exactly the spec's seven scopes; confirm on the dev site on
  Day 3 and add it then. Without it the board list would fail with an error the UI is meant to read as "no boards".
- **Storage is shared by everyone on the site.** Resolvers may not call Jira (invariant 4), so they cannot check
  project permissions: any user who can open the app could request another view's baseline or undo snapshot (issue
  keys and dates, never summaries) or change the site settings. Decide before Day 6-7 whether that is acceptable.
- **Undo is per view, not per person** (`undo:{viewId}:latest`), as specified: a second person's Apply replaces the
  first person's undo snapshot.
- **Licensing** (`app.licensing.enabled`) is not in the spec's manifest. A paid Marketplace app needs it by Day 11.
