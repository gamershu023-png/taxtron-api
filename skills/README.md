# Belvoid skills for Claude Code and Antigravity

Six editing recipes that let an AI agent edit videos with Belvoid Studio's own engine, on your PC, and leave a `.belvoid` project you can open in Studio and finish by hand.

| Skill | Say | What it does | Belvoid credits |
|---|---|---|---|
| `belvoid-shorts-pack` | "Make 3 Shorts from this video" | Best moments, 9:16, captions, hook title, one file per Short | Transcript (1/min, cached) |
| `belvoid-podcast-clips` | "Clip my podcast" | Tightens pauses, 3–8 clips with speaker-safe framing, YouTube chapters | Transcript |
| `belvoid-festival-offer` | "Diwali sale video for my shop, 20% off" | Festival template, offer text, your voiceover and music files, 9:16 + 16:9 | None |
| `belvoid-hinglish-captions` | "Add Hinglish captions" | Roman-script Hinglish word-pop captions + .srt | Transcript (Devanagari converts free) |
| `belvoid-clean-talking-head` | "Clean up my video" | Fillers, pauses, loudness, de-hum, hiss gate, light look | Transcript |
| `belvoid-youtube-chapters` | "Add chapters" | Chapter markers + description text, YouTube's rules | Transcript |

When an outside agent runs a skill, that agent's own model does the thinking, so planning costs nothing in Belvoid credits. Only server AI steps (transcripts, and best moments if asked) use credits. Rendering is always free.

The same recipes are the one-tap chips in Studio's Copilot. Both use `edit/belvoid-recipes.js`, so a skill and a chip make the same edit.

## 1. Set up the belvoid tools and connect them

Follow [docs/belvoid-cli.md](../docs/belvoid-cli.md) once: it gets the render engine, signs you in for transcripts, and has the exact MCP setup for Claude Code, Antigravity and Claude Desktop. The short version for Claude Code:

```
cd /d C:\taxtron\taxtron-api
git pull
node cli\belvoid.mjs setup
claude mcp add belvoid -- node C:\taxtron\taxtron-api\cli\belvoid-mcp.mjs
```

The skills also work without MCP: they fall back to the `belvoid` command line (`node cli\belvoid.mjs ...`, or `belvoid ...` after `npm install -g .\cli`).

## 2. Install the skills

Copy the six `belvoid-*` folders from this `skills/` folder:

| Agent | For one project | For every project |
|---|---|---|
| Claude Code | `<project>\.claude\skills\` | `%USERPROFILE%\.claude\skills\` |
| Antigravity | `<project>\.agents\skills\` | `%USERPROFILE%\.gemini\config\skills\` |

On Windows (cmd), for every project (Claude Code):

```
for /d %d in (C:\taxtron\taxtron-api\skills\belvoid-*) do xcopy /E /I /Y "%d" "%USERPROFILE%\.claude\skills\%~nxd"
```

Then ask in plain words, for example "Make 3 Shorts from C:\Videos\podcast.mp4 with Hinglish captions". In Claude Code you can also type `/belvoid-shorts-pack`.

## How a skill runs

1. **Look**: project info, transcript, silences (read-only).
2. **Plan**: `plan_recipe` (CLI `belvoid recipe <id> <project> -o plan.json`) builds an Edit Plan from the shared recipe: numbered steps, each with a plain-language reason.
3. **Apply**: `apply_plan` (CLI `belvoid apply`) checks every step with the Edit Ops validator (times inside the media, no locked tracks, never more than 40% removed without asking) and applies it.
4. **Render**: `render` (CLI `belvoid render`) with the same engine as the app.

Open the `.belvoid` file in Studio to adjust anything; Ctrl+Z there undoes a whole recipe in one step.

## For developers

- Recipes: `edit/belvoid-recipes.js` (copied to `desktop/` by `node scripts/sync-shared.mjs`). In Node: `await import("./edit/belvoid-recipes.js")`, then `globalThis.BelvoidRecipes`.
- Copilot: `copilotStart(id, ctx, params)` gives `{mode, recipeId, recipeBrief}` for the server's start call; `toCopilotSteps(plan)` converts to the server's `{id, text, reason, op:{op, ...fields}}` steps. Modes: quick (free), plan (20), pro (60).
- API: `listRecipes()`, `matchRecipe(text)`, `paramsFromText(id, text)`, `resolveParams(id, params)`, `estimateCredits(id, ctx, {via})`, `buildPlan(id, ctx, params, {via})`, `recipeBrief(id, params)`, `romanizeHinglish(text)`, `chapterPlan(ctx)`, `pickMoments(ctx)`.
- `ctx`: `{ durationSec, words: [{t, ts, te}], highlights: [{ts, te, title, hook, score}], chapters: [{t, label}], hasTranscript }`, times in timeline seconds.
- Tests: `node tests/belvoid-recipes.test.mjs` (also checks every SKILL.md and that every op name exists in Edit Ops v1).
- To add a recipe: add it to `RECIPES`, add `skills/belvoid-<id>/SKILL.md`, add its id to the test.
