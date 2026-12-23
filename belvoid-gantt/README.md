# Belvoid Gantt (Atlassian Forge app for Jira Cloud)

Gantt chart, critical path and dependency scheduling that runs entirely on Atlassian: no external
servers, no `permissions.external`. Built day by day from the "Belvoid Gantt Claude Code Master Spec"
(Dec 2026). The rules every change must follow are in [CLAUDE.md](CLAUDE.md).

**Status: all features of the spec's days 1 to 8 are built.** They are tested against a simulated Jira, not
yet on a real site. The release is on hold until the owner lifts it. Left: a run on belvoid-dev with real data,
the torture test, licensing and the Marketplace listing.

## What it does

- Opens a project, board, saved filter or JQL (up to 2,500 issues) without any setup.
- Task tree next to a canvas timeline: day, week, month, quarter and fit zoom, search, dark mode.
- Drag, resize and link bars. Changes are staged, dependent issues follow, and nothing reaches Jira before
  **Apply**. Apply first checks for dates changed in Jira meanwhile, and one click undoes the last Apply.
- Critical path and slack on a work calendar with holidays; circular links are reported, never followed.
- Plan summary with finish date and progress. Its overdue, critical and unscheduled counts are also filters.
- Bars coloured by schedule, status, person or issue type, with a key on screen and in exports.
- Keyboard: Alt + left/right moves the selected bar by a work day, with Shift only its due date.
- Baselines with slip, workload per person, saved views, PNG / PDF / CSV export, issue panel.

Limits to be honest about: Jira stores no lag, and dependency types other than finish-to-start only exist where
the site has link types named after them. An epic's bar comes from its children; its own dates are not edited.

## Layout

```
manifest.yml                 global page, project page, issue panel, one resolver, 8 scopes
src/index.ts                 resolver: Forge KVS only, never calls Jira
src/validate.ts              strict payload validation (unknown properties are rejected)
src/kvs.ts                   config, saved views, baselines, undo; snapshots chunked at 200 KiB
src/types.ts                 types shared with the UI
static/icons/                app icon
static/frontend/             Vite + React 18 + TypeScript UI, built to static/frontend/dist
  src/engine/                calendar, dependency graph, critical path, cascade, rollup, workload (pure)
  src/api/                   every Jira call: search, fields, links, sources, date writer
  src/store/                 app state; schedule.ts holds the pure staging rules
  src/chart/                 layout and drawing, shared by the screen and the exports
  src/export/                PNG, PDF (through the browser's print dialog), CSV
  src/components/            React UI
e2e/                         the built UI in Chromium against the real resolver and a fake Jira
scripts/check-platform.mjs   checks manifest, sources and built UI against CLAUDE.md
tests/                       resolver tests on an in-memory KVS that enforces Forge's limits
```

## Checks

```
npm run setup
npm run check
npm run e2e      # after a build; needs Playwright with Chromium. SHOTS=<folder> saves screenshots
```

## Run it in Jira (needs your Atlassian login)

```
npm run setup
npm run build
# already registered: the app id is in manifest.yml, do not run forge register again
forge lint
forge deploy -e development
forge install -e development --site belvoid-dev.atlassian.net --product jira
forge eligibility -e development
```

Then open Apps > Belvoid Gantt. A project's issues should appear as a chart. `forge tunnel` serves resolver
changes live; after a UI change run `npm run build` again. If a panel stays grey, see Troubleshooting in
[../belvoid-guard/README.md](../belvoid-guard/README.md) (it was DNS last time).

## Open points in the spec

- **One scope more than the spec.** Atlassian lists `read:project:jira` next to `read:board-scope:jira-software`
  for `GET /rest/agile/1.0/board`, so the manifest has eight scopes (approved by the owner on 23 December 2026).
- **Storage is shared by everyone on the site.** Resolvers may not call Jira (invariant 4), so they cannot check
  project permissions: any user who can open the app could request another view's baseline or undo snapshot (issue
  keys and dates, never summaries) or change the site settings. Not decided yet whether that is acceptable.
- **Undo is per view, not per person** (`undo:{viewId}:latest`), as specified: a second person's Apply replaces the
  first person's undo snapshot.
- **Licensing** (`app.licensing.enabled`) is not in the spec's manifest. A paid Marketplace app needs it by Day 11.
