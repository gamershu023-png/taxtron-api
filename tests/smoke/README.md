# Studio smoke tests

Robot tests that use Belvoid Studio the way a creator does. They run on GitHub
("Studio health" workflow) every 6 hours and after every change, and their latest result
shows on https://taxtron.in/status.

| File | What it checks |
|---|---|
| `live-check.mjs` | The live site: pages open, every API answers, versions agree, the installer is downloadable. `--ai` adds one real AI Auto-Cut call (about Rs 1). |
| `web-studio.cjs` | The web editor (/edit) in Chromium on a laptop and a phone screen: import an MP4 and a browser-recorded WebM, find pauses, AI Auto-Direct, free 720p export; main pages fit a phone. |
| `desktop-app.py` | The real desktop app (Tauri + Rust + FFmpeg) on Linux: import, Remove Silence, undo/redo, caption, music, a ready-made template (and its text re-fitting after the AI cut), save, reopen, AI Auto-Cut, MP4 export checked with ffprobe. |
| `make-media.sh` | Makes the test video (12 s with two pauses) and music. |
| `fixtures/auto-edit-reply.json` | A real AI Auto-Cut reply recorded from the live API, used when a test must not spend AI credits. |

Run them yourself (needs Node 22, FFmpeg, and `npm i -g playwright` or `npm i --no-save playwright`):

```
tests/smoke/make-media.sh
node tests/smoke/live-check.mjs              # live site
node tests/smoke/web-studio.cjs              # this working copy
node tests/smoke/web-studio.cjs --live https://taxtron.in
```

On GitHub you can start a run any time: Actions, "Studio health", "Run workflow".

Not covered by the robot: Google sign-in, real payments, GPU encoders (NVENC/AMF/QSV), the
Windows installer itself, microphone recording, and cloud (Modal) rendering.
