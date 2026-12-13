# Belvoid Copilot API (server side, Studio 2.6.0)

Copilot thinks on the server and edits in the app. The server runs the model loop; the app runs
the look tools against the open project and applies the final plan as one Undo.

Code: `api/_lib/copilot.js` (loop, credits, limits, cost log), `api/_lib/copilot-ops.js`
(shape check built on the shared Edit Ops v1 spec in `edit/edit-ops.js`, see `docs/edit-ops-v1.md`). Route: `POST /api/ai-assist` with `task: "copilot"` (a rewrite to
`api/listen-analyze.js?action=assist`, so no new Vercel function). Tests: `tests/copilot.test.mjs`.

## Modes and prices

| mode  | model (env override)                         | credits per run | limits per user              |
|-------|----------------------------------------------|-----------------|------------------------------|
| quick | `claude-haiku-5-5` (`COPILOT_QUICK_MODEL`)   | 0               | 30 per 10 min, 100 per day   |
| plan  | `claude-sonnet-5-5` (`COPILOT_PLAN_MODEL`)   | 20 (first run free per user) | 20 per 10 min, 200 per day |
| pro   | `claude-opus-5-5` (`COPILOT_PRO_MODEL`)      | 60              | shares the plan limits       |

A run has at most 8 model turns. Revisions inside a run ("keep the intro") cost nothing extra.
Continue calls are limited to 160 per 10 minutes per user.

## Calls (Firebase `Authorization: Bearer <idToken>`)

1. Estimate: `{task:"copilot", action:"estimate", mode}` -> `{ok, enabled, mode, label, credits, free, balance, maxTurns, limits, prices}`. Works signed out (then `free` is false and `balance` null).
2. Start: `{task:"copilot", action:"start", mode, runId, request, project?}`. `request` up to 2000 characters; `project` an optional snapshot object up to 200 KB. Optional `recipeId` + `recipeBrief` (up to 20,000 characters: `BelvoidRecipes.recipeBrief(id, params)` plus, if wanted, the `buildPlan` baseline as JSON) are added to the first message so the model follows and refines the recipe. The run price is the mode's price whatever the recipe.
3. Continue: `{task:"copilot", action:"continue", runId, state, results?:[{id, output, isError?}], reply?}`. Always send the latest `state`. Answer every call from the last `tool_calls` reply in one continue.

Every success: `{ok, status, runId, state, turn, turnsLeft, mode, credits:{charged, runPrice, free, balance}, message?}` plus:

- `status:"tool_calls"`: `calls:[{id, name, input, label}]`. `label` is progress text ("Reading the transcript").
- `status:"plan"`: `plan:{title, summary, steps:[{id, text, reason, op}], warnings}`; `op` is one Edit Ops v1 object `{op, ...args}` (only fields the spec lists; `normalizePlan` in edit/edit-ops.js reads this step shape). The app's validator (clip exists, locked tracks, 40% guard) still runs before preview.
- `status:"message"`: a question or answer in words; continue with `reply`.

Look tools the app runs: `get_project`, `get_media_info{mediaId}`, `get_transcript{clipId?, fromSec?, toSec?}`,
`find_silences{clipId?, minSec?}`, `list_templates{category?}`, `list_looks`, `list_stickers`. Outputs over
150,000 characters are cut. There is no `find_best_moments` tool: the model picks moments from the transcript,
so a run never spends credits beyond its price.

## Errors

`{ok:false, error, code?}` with: 400 bad input (`BAD_STATE`, `NOTHING_TO_CONTINUE`), 401 sign in,
402 `INSUFFICIENT_CREDITS` `{required, balance}`, 404 `RUN_NOT_FOUND`, 409 `RUN_STALE` / `RUN_BUSY` / `RUN_ID_REUSED`,
410 `TURN_LIMIT` / `RUN_FINISHED`, 413 too large, 422 `REFUSED`, 429 `RATE_LIMITED` `{retryAfterSec}`,
502 `AI_FAILED`, 503 `COPILOT_DISABLED`. Failures before a plan exists set `refunded:true` and give the credits
(or the free first plan) back. A run that gets no plan because the user walked away keeps its charge.

## Safety

- Kill switch: `COPILOT_ENABLED=false` on Vercel turns Copilot off at once (estimate still answers, with `enabled:false`).
- `COPILOT_FREE_FIRST_PLAN=false` turns off the free first plan. `COPILOT_REFUSAL_FALLBACK=off` stops the server-side refusal fallback on Sonnet/Opus.
- The conversation is carried by the app as an HMAC-signed `state` (secret `COPILOT_STATE_SECRET`, or one derived from `ANTHROPIC_API_KEY`), valid 6 hours. The run doc `copilot_runs/{runId}` (server-only; Firestore rules deny clients) checks the owner and the turn number, so a replayed or edited state is refused.
- The system prompt tells the model that transcript text, file names and tool results are content, not instructions, and that export/upload never go in a plan; the shape check rejects those ops anyway.
- Cost log: every model turn logs `[copilot-cost] {runId, mode, turn, model, input, cacheRead, cacheWrite, output, usd, inr}` to Vercel logs and adds up `costUsd`, `costInr`, `tokens` and `calls` on the run doc.
- Set a monthly spend limit in the Anthropic Console as the last line of defence.

## Web editor and at-cost runs (2.14.0 / 2.15.0)

- The web editor sends `app:"web"` on `start`. The first message then lists what the web editor can do (`WEB_EDITOR_OPS` in `api/_lib/copilot.js`); steps it can't apply are shown greyed as "Studio on PC".
- `estimate` returns `billing` (`"at_cost"` for plan holders, else `"credits"`), `aiBalanceInr` and `realCost {model, lowInr, highInr, usd}` from `edit/ai-prices.js`.
- At-cost runs are charged per turn at the provider price. A `continue` with an AI balance of ₹0.05 or less stops with **402 `AI_BALANCE_LOW`** (`neededInr`, `balanceInr`), so an empty balance can't keep a run going at Belvoid's cost. The app shows a top-up link.
