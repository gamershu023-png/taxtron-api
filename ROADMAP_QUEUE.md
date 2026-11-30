# Taxtron AI Video Studio — Atomic Engineering Roadmap Queue

## Strict Automation Execution Rules
1. **One Task Per Run:** Each automated engineering run MUST pick **EXACTLY ONE** unchecked `[ ]` task (highest priority first unless explicitly directed otherwise).
2. **No Scope Creep:** Modify only the files required to complete that single atomic task cleanly. Preserve existing Firebase Auth, Razorpay `₹50`/`₹199` checkout, `firestore.rules` (`service cloud.firestore`), `storage.rules` (`service firebase.storage`), and Zero-Idle Modal constraints (`min_containers=0`, no `region=`).
3. **Mandatory Verification Gate:** Before marking a task `[x]`, run syntax, import, and static/unit checks on all modified files:
   - JavaScript: `node --check <modified-js-files>` + DOM ID parity check if `edit/index.html` or `edit/studio-app.js` changed.
   - Python: `python3 -m py_compile cloud-worker/modal_render.py` (clean `__pycache__` afterward).
   - Rules/CSS: brace balance & service declaration check.
4. **Completion Protocol:** Only after all checks pass, change `- [ ]` to `- [x]` for that single task and append a concise, timestamped entry to `AUTOMATION_LOG.md` listing the Task ID, files modified, verification commands run, and commit hash (if committed).

---

## Track A — Timeline Precision, User EDL Overrides & Preview/Export Parity

- [ ] **RQ-01 · Explicit User-Override Lock Flags on EDL Cuts & Captions:** Add a `userLocked: true` flag to manually edited cuts, captions, and overlays in `edit/edl-engine.js` and `edit/studio-app.js`, and respect `userLocked` during AI Refine runs (`api/auto-edit.js`) and pre-export auto-repair (`reviewAndRepairEdit`) so user tweaks are never silently overwritten.
- [ ] **RQ-02 · Interactive Cut Trim Handles & Frame-Accurate Split Tool:** Add left/right drag-trim handles and a `Split Cut at Playhead (S)` button on `trackCuts` in `edit/studio-app.js` and `edit/index.html` with 0.05s snap precision and full Undo/Redo support.
- [ ] **RQ-03 · Exact Zoom/Pan & Transition Curve Parity Between Canvas 2D and Modal FFmpeg:** Align `getZoomScale` in `edit/edl-engine.js` + `edit/motion-graphics.js` with `_concat_cuts_ffmpeg` in `cloud-worker/modal_render.py` using shared cubic-eased zoom factor (`1.0 -> 1.12`) and per-cut transition timing (`0.24s`), plus unit-test curve values at `t=0, 0.22, 0.45, 1.0`.
- [ ] **RQ-04 · Interactive Timeline Lane for B-Roll & Logo Overlays:** Render `edl.brollAssets` as draggable/resizable time blocks inside a dedicated visual lane under `timelineLanes` in `edit/studio-app.js` so users can adjust `startSec`/`endSec` directly on the timeline instead of only via playhead insertion.

---

## Track B — Word-Level Captions, Audio Mastering (`-14 LUFS`) & Multi-Layer Compositing

- [ ] **RQ-05 · Word-Level Caption Timing Editor & Multi-Script Font Preview:** Allow clicking any caption phrase in the Captions inspector (`edit/studio-app.js`) to toggle power-word highlights (`highlight: true`), adjust phrase start/end by ±0.1s, and automatically select `Noto Sans Devanagari` in `edit/motion-graphics.js` canvas font stacks when Devanagari characters (`\u0900-\u097F`) are detected.
- [ ] **RQ-06 · Two-Pass EBU R128 `-14 LUFS` Loudness Verification in Modal QA:** Enhance `_run_full_qa_cross_check` in `cloud-worker/modal_render.py` to measure integrated loudness (`LUFS`) via FFmpeg `ebur128`/`loudnorm` probe on the rendered MP4, log `integratedLufs` into `qaReport`, and flag severe clipping (`true_peak > -0.5 dBTP`) or dead-silent outputs (`< -45 LUFS`).
- [ ] **RQ-07 · Per-Layer Visual Overlay Inspector (Live X/Y/Scale/Opacity Sliders):** Clicking any uploaded image/logo/B-roll item in `brollAssetsList` (`edit/studio-app.js`) selects it for live X/Y %, Scale %, Opacity %, Blend Mode, Border Radius, and Ken Burns editing with instant Canvas 2D feedback and synced FFmpeg output.
- [ ] **RQ-08 · Video B-Roll Clip Overlay Support (MP4/WebM PiP & Cutaways):** Extend `edit/index.html`, `edit/edl-engine.js`, `api/cloud-render.js`, and `_apply_broll_ken_burns` in `cloud-worker/modal_render.py` so `brollAssets` can accept short stock or user-uploaded video clips (`mediaType: "video"`) muted and seamlessly composited over `[startSec, endSec]` alongside still images.

---

## Track C — Modular Topic & Trend Style Packs (Layer 3 Declarative Presets)

- [ ] **RQ-09 · Declarative Style Pack Schema & Built-In Gaming / Neon-Arcade Pack (GTA-Inspired):** Extend `edit/templates-engine.js` with a clean `STYLE_PACKS` registry decoupled from core mechanics, shipping the first modular pack: **Neon Arcade / Gaming (GTA-inspired)** (high-contrast neon magenta/cyan/gold HUD palette, condensed pop captions, `glitch`/`shake` transitions, `132 BPM` phonk/synth procedural mood, mission-style counter badge).
- [ ] **RQ-10 · Built-In Tech / Explainer & Documentary Style Packs:** Add declarative **Tech / Explainer** (`clean_studio` LUT, structured `glass_card` + `number_counter`, `116 BPM` minimal pulse, automatic stock B-roll cues) and **Documentary** (`cinema_teal`/`film_grain` + `vignette`, measured pacing, archival Ken Burns cues, chapter lower-thirds) packs to `edit/templates-engine.js` and expose pack selector pills in `/edit`.
- [ ] **RQ-11 · Built-In Devotional / Editorial Style Pack (Devanagari-First):** Add a declarative **Devotional / Editorial** pack (`warm_vlog` LUT + soft `vignette`, calm `94 BPM` ambient pad, `dissolve` transitions, Devanagari + Latin clean typography, zero jarring glitch/shake FX) to `edit/templates-engine.js` and verify ASS Devanagari rendering parity.
- [ ] **RQ-12 · Pack-Aware AI Director Prompt Injection (`api/auto-edit.js`):** Pass the active Layer 3 Style Pack spec (`stylePackId` + compact palette/pacing/transition/audio rules) from `edit/studio-app.js` into `api/auto-edit.js` so `gemini-3.8-flash` tailors cuts, overlays, and B-roll cues strictly to the selected aesthetic pack.

---

## Track D — Post-Render QA Verification, Reliability & Margin Guardrails

- [ ] **RQ-13 · Real-Time Cost & Telemetry Metadata on `edit_jobs/{jobId}`:** Record `renderDurationSec`, `encoderUsed`, `workerTier` (`t4_gpu` vs `cpu`), `estimatedModalUsd`, `qaPassCount`, and `integratedLufs` on Firestore `edit_jobs/{jobId}` in `cloud-worker/modal_render.py` so unit economics can be monitored per Pro export against the `~₹10` target ceiling.
- [ ] **RQ-14 · Automated QA Contact-Sheet Black/Frozen-Frame Detector (Zero-API Local Check):** Before calling `gemini-3.5-flash-lite` on the 6-frame contact sheet in `cloud-worker/modal_render.py`, compute per-frame luminance variance and adjacent-frame MSE in Python/Pillow to deterministically catch black frames or frozen video loops at `$0` API cost and trigger the 1 auto-repair retry immediately.
- [ ] **RQ-15 · End-to-End Automated Smoke Test Suite (`scripts/verify-studio.mjs`):** Add a single runnable Node + Python verification script covering JS syntax, Python `py_compile`, DOM ID parity, CSS brace balance, `firestore.rules` / `storage.rules` policy assertions, zero paid-only Gemini models, zero Modal `region=` multipliers, and mock handler tests for `/api/upload-url`, `/api/cloud-render`, `/api/stock-broll`, `/api/generate-audio`, and `/api/generate-broll`.
