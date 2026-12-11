# belvoid CLI and belvoid-mcp (Belvoid Studio 2.6.0)

Let Claude Code, Antigravity, Claude Desktop or a script edit videos with **Belvoid Studio's own engine**.
Everything works on `.belvoid` project files, the same files Studio opens, so whatever an agent makes
can be opened in Studio and finished by hand. Each `apply` keeps the previous save as
`<name>.belvoid.bak`, so an agent's change can always be rolled back.

| Piece | What it is |
| --- | --- |
| `cli/belvoid.mjs` | The `belvoid` command (Node 20+). JSON on stdout. |
| `cli/belvoid-mcp.mjs` | Local MCP server on stdio with the same tools. |
| `cli/engine/` | `belvoid-engine`: the app's renderer without the window. It `include!`s `src-tauri/src/render_core.rs`, the exact code the app's Export button uses. |
| `cli/lib/` | Shared code: project files (`EdlStore`), Edit Ops bridge (`edit/edit-ops.js`), transcripts, sign-in. |

Costs: looking, editing and rendering are free and run on the PC. Only `transcribe` uses Belvoid
credits (1 per minute, cached on the server so a second run is free), after the user agrees.

## Setup on Windows (one time)

1. Install Belvoid Studio 2.6.0 (it brings FFmpeg) and Node.js 20 or newer.
2. Get the engine:
   ```
   cd /d C:\taxtron\taxtron-api
   git pull
   node cli\belvoid.mjs setup
   ```
   `setup` downloads `belvoid-engine-windows-x64.exe` from the latest GitHub release into `cli\bin\`.
   With Rust installed you can build it instead: `cargo build --release --manifest-path cli\engine\Cargo.toml`.
3. Optional, to type `belvoid` anywhere: `npm install -g .\cli` (or `npm link` inside `cli`).
4. For transcripts: `node cli\belvoid.mjs login` (opens the browser, same Google sign-in as the app).

Check: `node cli\belvoid.mjs version` shows the engine, the FFmpeg it found and `"editOps": true`.

The engine finds FFmpeg in this order: `--ffmpeg` / `BELVOID_FFMPEG`, next to the engine,
`%LOCALAPPDATA%\Belvoid Studio\ffmpeg.exe` (the installed app), then `PATH`.

## Connect an agent

**Claude Code** (one line):
```
claude mcp add belvoid -- node C:\taxtron\taxtron-api\cli\belvoid-mcp.mjs
```
Long renders: start Claude Code with `MCP_TOOL_TIMEOUT=1800000` set if a render of a long video times out.

**Antigravity**: MCP Servers panel → *Copy Config File Path* (global file is `~/.gemini/config/mcp_config.json`,
per project `.agents/mcp_config.json`), then add:
```json
{
  "mcpServers": {
    "belvoid": {
      "command": "node",
      "args": ["C:\\taxtron\\taxtron-api\\cli\\belvoid-mcp.mjs"],
      "timeoutSeconds": 1800
    }
  }
}
```
Or from a terminal: `agy mcp add belvoid -- node C:\taxtron\taxtron-api\cli\belvoid-mcp.mjs`.

**Claude Desktop**: Settings → Developer → Edit Config, add the same `mcpServers.belvoid` entry
(without `timeoutSeconds`).

The recipes in `skills/` teach agents the common jobs (Shorts pack, Podcast clips, ...).

## The workflow

1. **Project**: `belvoid new talk.mp4 -o talk.belvoid` (never changes `talk.mp4`; never overwrites a project).
2. **Look**: `belvoid info talk.belvoid`, `belvoid silence talk.belvoid`, `belvoid transcribe talk.belvoid`
   (shows the cost and stops; run again with `--yes`), `belvoid transcript talk.belvoid --text`.
3. **Plan**: a Belvoid Edit Ops v1 plan (`docs/edit-ops-v1.md`), written by the agent or by a recipe:
   `belvoid recipe shorts-pack talk.belvoid --set count=3 --highlights moments.json -o plan.json`.
   Times are timeline seconds of the project as it is now.
4. **Apply**: `belvoid apply talk.belvoid plan.json` runs the same validator as Copilot (clip ids exist,
   times inside the media, locked tracks untouched, at most 40% removed unless `--allow-large-removal`
   after the user agreed). `--dry-run` only checks; `-o copy.belvoid` leaves the original alone.
   Media steps can name a local file: `{"op":"add_music","args":{"path":"song.mp3","gainDb":-12}}`.
5. **Check**: `belvoid frame talk.belvoid 12.5 look.png` (MCP `preview_frame` returns the picture to the agent).
6. **Render**: `belvoid render talk.belvoid out.mp4 --preset shorts` (`youtube`, `youtube4k`, `shorts`, `feed`,
   `square`, `share`, same as the app's Export window). `--variant 2` renders one Short from a
   `make_variants` step; `--start 30 --duration 5` renders a quick preview. Hardware encoders
   (NVIDIA, AMD, Intel) are tried first, with automatic fallback to x264, as in the app.
7. **Subtitles**: `belvoid captions-srt talk.belvoid`.

## MCP tools

Look: `get_project`, `get_media_info`, `find_silences`, `get_transcript`, `list_templates`, `list_looks`,
`list_presets`, `list_recipes`, `list_variants`, `describe_ops`, `whoami`.
Edit: `new_project`, `add_media`, `plan_recipe`, `validate_plan`, `apply_plan`.
AI (credits): `transcribe` (returns the estimate unless `maxCredits` covers it), `sign_in`.
Output: `preview_frame` (returns the image), `render` (progress notifications), `export_captions`.

## Engine commands (for debugging)

```
belvoid-engine version | probe <media> | silence <media> | audio-chunk <media> <out.mp3|.wav>
belvoid-engine render <edl.json|-> <out.mp4> | frame <edl.json|-> <sec> <out.png> | graph <edl.json|->
```
The EDL is exactly what `EdlStore.toRustRenderPayload()` produces in the app.

## Tests

`node tests/cli-belvoid.test.mjs`: presets match the app, sign-in loopback rules, then (with FFmpeg; it
builds the engine with cargo if needed) a full run on a generated clip: new project, silences,
transcribe against a stand-in AI server, the 40% guard, apply, render, preset re-fit, frame, SRT,
variants, and the MCP server over stdio. The app's own renderer tests still run with `cargo test` in
`src-tauri`.

## Not yet

Driving the open Studio window live, AI voiceover (`add_voiceover_tts`) and AI best-moments through
the CLI (agents pick moments from the transcript themselves, for free), a Mac build of the engine.
