# Taxtron AI Video Studio (`taxtron.in/edit`) — System Architecture

> **Repository:** `gamershu023-png/taxtron-api` (Vercel `project-0wxuy` + Modal `taxtron-cloud-render` + Firebase `taxtron-ai`)
> **Pricing Tiers:** Free Starter (unlimited 720p browser preview + 1 watermarked 720p browser export) · Single Pro Export (`₹50` / 1 Cloud 1080p 60fps Credit) · Creator Pack (`₹199` / 5 Cloud 1080p 60fps Credits)

---

## 1. Repository Inventory & Module Boundaries

| Layer | Directory / Files | Primary Responsibility |
| --- | --- | --- |
| **Studio Frontend (Browser)** | `edit/index.html`, `edit/studio.css`, `edit/studio-app.js`, `edit/edl-engine.js`, `edit/motion-graphics.js`, `edit/templates-engine.js`, `edit/export-engine.js` | Timeline UI, HTML5 Canvas 2D compositor, WebAudio preview, client-side 720p fallback MP4 encoder, direct Firebase Storage uploads, live `edit_jobs/{jobId}` listener, Razorpay checkout. |
| **Serverless Control Plane (Vercel)** | `api/auto-edit.js`, `api/upload-url.js`, `api/cloud-render.js`, `api/render-status.js`, `api/stock-broll.js`, `api/generate-broll.js`, `api/generate-audio.js`, `api/generate-template.js`, `api/create-export-order.js`, `api/verify-export-payment.js` | Auth-scoped upload path resolution, Gemini Free Tier EDL planning, margin cap validation (150 MB / 180s), Modal webhook dispatch, Razorpay HMAC order verification, stock/audio routing. |
| **Cloud Media Pipeline (Modal)** | `cloud-worker/modal_render.py`, `.github/workflows/deploy-modal.yml` | GPU T4 (`h264_nvenc` + `faster-whisper`) & CPU (`libx264` + `edge-tts`) rendering, Librosa beat-sync, vocal mastering + `-14 LUFS` loudnorm + sidechain ducking, ASS/libass kinetic subtitles, multi-layer image/logo/B-roll compositing, `ffprobe` + 6-frame QA, SDXL-Turbo/FLUX Pro B-roll, 6h storage lifecycle cleanup. |
| **Data & Security Rules (Firebase)** | `firestore.rules`, `storage.rules` | Firestore (`service cloud.firestore`) credit anti-tampering, `edit_jobs/{jobId}`, `edit_templates/{templateId}`, `users/{uid}` quotas; Storage (`service firebase.storage`) upload/render/asset access & size caps. |

---

## 2. End-to-End Media Pipeline Flow

```mermaid
flowchart TD
    A["1. Auth & Credit Check\nGoogle Auth + Firestore users/{uid}\nRazorpay ₹50/₹199 verified receipt"] --> B["2. Source Upload\nPOST /api/upload-url (<=150MB)\nFirebase SDK -> edit-uploads/{uid}/{jobId}/"]
    B --> C["3. AI Director & Timeline\nPOST /api/auto-edit (Gemini Free Tier)\nEDL JSON + User Overrides + Pre-Export Review"]
    C --> D["4. Cloud Dispatch\nPOST /api/cloud-render (<=180s cap)\nModal trigger_render (min_containers=0)"]
    D --> E["5. Modal Worker Render\nT4 NVENC (1080p 60fps) / CPU libx264\nWhisper + Beat-Sync + Zoom/Pan + ASS + Multi-Layer + -14 LUFS"]
    E --> F["6. Post-Render QA\nffprobe (1080p/60fps/H.264/AAC/sync)\n+ 6-Frame Contact Sheet (gemini-3.5-flash-lite)"]
    F -- "Defect on Pass 1" --> G["Auto-Repair Retry (1/1)\nPreserve 1080p 60fps bitrate"]
    G --> F
    F -- "Fatal Error after Retry" --> H["Failure & Credit Protection\nedit_jobs.status = failed\nAuto-Refund pre-deducted credit\nZero client credit deduction"]
    F -- "QA Passed" --> I["7. Verified Delivery & Cleanup\nUpload edit-renders/{uid}/{jobId}/output.mp4\nDelete edit-uploads/ immediately\nClient verifies MP4 -> Deduct 1 Credit"]
```

### Stage-by-Stage Guarantees
1. **Auth & Credit Verification:**
   - Users sign in with Firebase Google Auth. Credits live on `users/{uid}.videoExportCredits` (and `credits`/`proCredits` are locked strictly to Admin SDK / admin UID in `firestore.rules`).
   - Purchases go through `/api/create-export-order` (`single_reel` = 5000 paise / `₹50`, `creator_pack` = 19900 paise / `₹199`) and HMAC-SHA256 verification in `/api/verify-export-payment`, atomically recording `users/{uid}/payments/{paymentId}` and `lastPaymentId`.
   - Free AI Director usage is throttled per user via `users/{uid}.aiDraftsToday` (15/day signed-in free, 6/day guest, 100/day Pro credit holders).
2. **Direct-to-Storage Upload (`edit-uploads/`):**
   - `/api/upload-url` validates file sizes (`<= 150 MB`) and issues canonical paths (`edit-uploads/{uid}/{jobId}/input.<ext>`).
   - The browser uploads directly via Firebase Storage Web SDK (zero Vercel payload bottleneck). `storage.rules` explicitly permits `.mov` (`video/quicktime`), `video/*`, `application/octet-stream`, empty/null `contentType`, and owner cleanup deletes (`request.resource == null`).
3. **AI Director EDL & Editable Timeline State:**
   - `/api/auto-edit` invokes Gemini Free Tier (`gemini-3.8-flash` → `gemini-3.5-flash-lite` → `gemini-3.1-flash-lite`) with SHA-256 response caching (30-min TTL) and exponential backoff.
   - Top-performing cloud templates from `edit_templates` (ranked by `exportsCount`, `keptWithoutEditRatio`, `userRating`, and `aspectRatio`) are injected as context priors.
   - `edit/edl-engine.js` normalizes the EDL (`cuts`, `captions`, `overlays`, `brollAssets`, `colorGrade`, `vignette`, `motionBlur`, `musicTrack`, `voiceoverTrack`), preserving full user manual edits and undo/redo history in `edit/studio-app.js`.
4. **Modal Render Worker (`min_containers=0`, `scaledown_window=30`, `timeout=180`):**
   - `/api/cloud-render` enforces the 180-second timeline cap per 1 Pro credit and posts the full job payload to `MODAL_WEBHOOK_URL` (`trigger_render`).
   - Paid 1080p 60fps jobs execute on `render_video_job` (`gpu="T4"`, `h264_nvenc` with `libx264` fallback, `faster-whisper` cached on Modal Volume `taxtron-model-cache`). Standard non-GPU jobs route to `render_video_job_cpu`.
   - Pipeline stages: cut trimming & dynamic `zoomPunch` zoom/pan emphasis → LUT/vignette/motion-blur/film-grain → `xfade`/cut stitching → Whisper word timestamps + Librosa beat-onset snapping → multi-layer B-roll & logo compositing (`_prepare_overlay_png` + `_apply_broll_ken_burns`) → Chromium cubic-bezier motion overlays + ASS/libass kinetic spring-pop subtitles (`Lohit Devanagari` / `Noto Sans`, 9:16 safe zones) → vocal mastering (`highpass=75` + `acompressor`) + `sidechaincompress` music ducking + `-14 LUFS` `loudnorm`.
5. **Post-Render Verification (`ffprobe` + Visual Frame Check):**
   - `_run_full_qa_cross_check` validates exact resolution (`1920x1080` or `1080x1920`), `60fps`, H.264 video + AAC audio streams, non-zero audio energy, duration & A/V sync drift.
   - Generates a single **6-frame 3×2 contact sheet** checked by Free Tier `gemini-3.5-flash-lite` (strictly isolated from free-tier 429/quota failures so paid exports never fail on free-tier limits).
   - Automatically performs up to **1 self-repair retry** without ever downgrading 1080p 60fps quality or bitrate.
6. **Verified Output, Storage Cleanup & Automatic Credit Refund:**
   - On QA pass, uploads to `edit-renders/{uid}/{jobId}/output.mp4`, updates Firestore `edit_jobs/{jobId}` (`status: "ready"`, `downloadUrl`, `qaReport`), and **immediately deletes** temporary `edit-uploads/` blobs.
   - On fatal error after retry, marks `edit_jobs/{jobId}` `status: "failed"`, invokes `_refund_pro_credit_if_pre_deducted` in Firestore, and guarantees the client never deducts a credit unless `status === "ready"` AND `verifyPlayableMp4Url()` succeeds.
   - `cleanup_temp_uploads` runs every 6 hours on Modal to purge orphaned `edit-uploads/` > 24h and auto-expire `edit-renders/` & `edit-assets/` > 7 days.

---

## 3. Strict 3-Layer Architecture Separation

To scale editing quality without turning the codebase into a tangle of hardcoded niches, Taxtron enforces a strict boundary between three layers:

### Layer 1 — Core Editing Mechanics *(Format-Agnostic Engine)*
- **Files:** `edit/edl-engine.js`, timeline state in `edit/studio-app.js`, `_concat_cuts_ffmpeg` & `_normalize_edl_for_cloud` in `cloud-worker/modal_render.py`.
- **Scope:** Frame-accurate cut in/out times, silence/dead-air removal, speed ramps (`0.65x–1.75x`), clip ordering, undo/redo history, aspect ratios (`9:16`, `16:9`, `1:1`), user override precedence over AI EDL fields, deterministic time mapping, and Browser ↔ Modal parity.
- **Rule:** Core mechanics NEVER contain niche/topic branding, hard-coded color schemes, or trend-specific copy.

### Layer 2 — Composable Visual & Audio Finishing Modules *(Reusable Primitives)*
- **Files:** `edit/motion-graphics.js`, `api/stock-broll.js`, `api/generate-audio.js`, `api/generate-broll.js`, and finishing functions in `cloud-worker/modal_render.py`.
- **Primitives:**
  - **Caption Engine:** Word-level kinetic ASS/libass pop animations, safe-zone clamping, multi-script Devanagari + Latin font selection.
  - **Camera & Transition FX:** Dynamic `zoomPunch` zoom/pan curves, `xfade` transitions (`dissolve`, `whip_pan`, `glitch`, `shake`, `zoom_in`), cubic-bezier overlay keyframes.
  - **Color & Texture Grading:** LUT presets (`cinema_teal`, `warm_vlog`, `punchy_brand`, `noir_contrast`, `clean_studio`, `film_grain`), `vignette`, `motionBlur`.
  - **Multi-Layer Compositor:** Full-screen Ken Burns B-roll slides + positioned image/logo/PiP overlays (`xPct`, `yPct`, `scale`, `opacity`, `blendMode`, `borderRadius`, `shadow`).
  - **Audio Mastering Suite:** Studio vocal chain (`highpass=75`, `acompressor`), `-14 LUFS` `loudnorm`, `sidechaincompress` ducking, Librosa beat-onset snapping, `$0` procedural music/SFX synth, `$0` Edge-TTS English + on-demand Sarvam AI Indian voiceovers.
- **Rule:** Every finishing primitive accepts pure declarative parameters and produces consistent output in both Canvas 2D preview and FFmpeg cloud render.

### Layer 3 — Topic & Trend Style Packs *(Declarative Data / Presets)*
- **Files:** `edit/templates-engine.js`, Firestore `edit_templates/{templateId}`, `bhilai/` admin studio, `api/generate-template.js`.
- **Scope:** Pure JSON/config packs (< 15 KB per Firestore doc) that compose Layer 2 primitives into cohesive visual identities without changing Layer 1 or Layer 2 code:
  - **Gaming / Neon-Arcade (e.g., GTA-inspired aesthetics):** High-contrast neon magenta/cyan/gold HUD palette, bold condensed/pop captions, `glitch`/`whip_pan`/`shake` transitions, `128–138 BPM` phonk/synth procedural beat, dynamic zoom punches on kills/highlights, compact mission/stat counter overlays.
  - **Tech / Explainer:** Clean dark-slate & teal palette (`clean_studio` LUT), structured `glass_card` + `number_counter` callouts, crisp `kinetic_pop` captions, moderate `112–120 BPM` minimal pulse, automatic stock B-roll cutaways.
  - **Documentary / Storytelling:** `cinema_teal` or `film_grain` + `vignette`, slower conversational cut cadence, subtle Ken Burns archival B-roll plates, lower-third chapter `callout_2d` markers, warm ambient ducked underscore.
  - **Devotional / Editorial:** Warm golden/saffron palette (`warm_vlog` LUT + soft `vignette`), Devanagari + Latin serif/clean subtitles with gentle fade (`dissolve` transitions), calm ambient pad (`90–100 BPM`), reverent pacing without harsh glitch/shake effects.
  - **Brand / Finance PR & Vlog Natural:** Existing built-in families (`brand`, `vlog`, `2d`, `3d_captions`, `3d_graphics`) plus user-saved & AI-synthesized Firestore templates.

---

## 4. Compute Budget & Margin Guardrails (~₹10 Ceiling per Pro Export)

Target compute ceiling per paid 1080p 60fps Pro export: **`≤ ₹10` (`~ $0.115 USD` at ₹86/USD)**, protecting strong gross margins on both Single Pro (`₹50`) and Creator Pack (`₹199` = `₹39.80`/export).

### Cost Breakdown per Typical 60–180s Pro Export
| Component | Pricing Basis | Typical Usage / Job | Estimated Cost |
| --- | --- | --- | --- |
| **Modal T4 GPU (`render_video_job`)** | `$0.59/hr` (`$0.000164/sec`, per-sec billing) | 25–75 sec active render (NVENC + Whisper from cached Volume) | `$0.004 – $0.013` (`₹0.35 – ₹1.15`) |
| **Modal Idle Containers** | `min_containers=0`, `scaledown_window=30` | 0 idle containers, max 30s tail (`$0.005` worst-case) | `$0.000 – $0.005` (`₹0.00 – ₹0.45`) |
| **Modal Region Pinning** | **Disabled** (no `region=` multiplier) | Default optimal pool | `$0.00` (avoids 1.25×–2.5× region surcharge) |
| **Modal Volume (`taxtron-model-cache`)** | Persistent HF/Whisper cache | Avoids 15–40s weight re-download per cold start | `~ $0.001`/job amortized |
| **AI Director & 6-Frame QA (Gemini)** | Free Tier (`gemini-3.8-flash` / `3.5-flash-lite`) | 1 EDL (cached 30m) + 1 6-frame sheet | `$0.00` |
| **Optional Pro B-Roll (`SDXL-Turbo` T4)** | `$0.59/hr` × ~2s/image | 0–3 images | `$0.000 – $0.002` (`₹0.00 – ₹0.17`) |
| **Optional Edge-TTS EN / Procedural Music** | Lightweight CPU / local synth | 1 track | `< $0.001` (`₹0.08`) |
| **Firebase Storage & Egress** | Immediate `edit-uploads/` delete + 7-day render expiry | ~20–40 MB rendered MP4 | `~ $0.003 – $0.008` (`₹0.25 – ₹0.70`) |
| **Total Variable Cost / Pro Export** | **Combined worst-case (3-min clip + QA retry)** | **Up to `timeout=180` cap** | **`$0.015 – $0.065` (`₹1.30 – ₹5.60`) — well under ₹10 ceiling** |

### Hard Guardrails Enforced in Code
1. **Zero Idle Billing:** Every Modal `@app.function` enforces `min_containers=0` and `scaledown_window=30`.
2. **Zero Region Multipliers:** No `region=` parameter is permitted on any Modal function.
3. **Hard Per-Job Ceilings:**
   - `timeout=180` on render/TTS/B-roll Modal functions (caps worst-case T4 spend at `$0.0295` ≈ `₹2.55` even on a pathological hang).
   - Max **150 MB** input clip (`storage.rules`, `api/upload-url.js`, `edit/export-engine.js`).
   - Max **180 seconds (3 minutes)** timeline duration per 1 Pro credit (`api/cloud-render.js`, `edit/export-engine.js`, `cloud-worker/modal_render.py`).
   - Max **1 automatic QA retry** (caps compute multiplier at 2×).
4. **Free-Tier Quota Protection:** Daily AI Director draft caps (`users/{uid}.aiDraftsToday`), SHA-256 EDL caching (`api/auto-edit.js`), and zero paid-only Gemini models anywhere in the repository.
5. **Zero Storage Bloat:** Immediate deletion of `edit-uploads/` after render + 6-hour Modal cron purging `edit-uploads/` > 24h and `edit-renders/` & `edit-assets/` > 7 days.

---

## 5. Listen-First 8-Agent Client Studio Engine (Priority 1: `RQ-02`–`RQ-05`)

To eliminate prompt engineering friction for creators while delivering high-retention edits automatically, Track E is scheduled **first** in `ROADMAP_QUEUE.md` (`RQ-02`–`RQ-05`, immediately after `RQ-01`), evolving `/edit` into a **Listen-First, Zero-Prompt 8-Agent DAG** with selective Dec 1 2026 model routing and strict per-job spend controls:

```mermaid
flowchart LR
    Clip["Dropped Clip\n(Zero Prompt Required)"] --> A1["Agent 1 (RQ-02)\nAudio Listener\n(Whisper / Gemini 3.8 Flash)"]
    A1 --> A2["Agent 2 (RQ-02)\nTemplate & Asset Scout"]
    A2 -- "Confidence >= Threshold" --> A4["Agent 4 (RQ-04)\nBrutal Director\n(Gemini 4 Hydrogen / 3.1 Pro)"]
    A2 -- "Below Threshold" --> A3["Agent 3 (RQ-03)\nStyle-Pack Synthesizer"]
    A3 --> A4
    A4 --> A5["Agent 5 (RQ-03)\nContinuity & Sound Surgeon\n(edl-engine.js)"]
    A5 --> A6["Agent 6 (RQ-04)\nRuthless QA Reviewer\n(Gemini 3.8 Flash, <=1 Patch)"]
    A6 -- "Patch Approved" --> A8["Agent 8 (RQ-05)\nDAG Boss Orchestrator\n-> Timeline / Cloud Render"]
    A7["Agent 7 (RQ-05)\nCost Controller\n(<= ₹13 target / <= ₹28 cap)"] -. "Guards & Logs Win-Rates\n(edit_jobs + edit_templates)" .-> A1
    A7 -.-> A4
    A7 -.-> A6
    A7 -.-> A8
```

### Agent Responsibilities, Model Routing (Dec 1 2026) & Queue Mapping
| Queue ID | Agent | Model / Runtime | Responsibility |
| --- | --- | --- | --- |
| **`RQ-02`** | **Agent 1 · Zero-Prompt Audio Listener** | `faster-whisper` / `Gemini 3.8 Flash` (`$0.75/$3.75`) | Automatically transcribes spoken words, detects silence gaps, energy spikes, and named/numeric entity triggers via `/api/listen-analyze` as soon as a clip is dropped (zero user prompt needed). |
| **`RQ-02`** | **Agent 2 · Template & Asset Scout** | Deterministic scorer + `edit/templates-engine.js` & `edit_templates` | Scores candidate Layer 3 Style Packs against transcript topic, cadence, language script, win-rates, and Creator Brand Kit (`RQ-22`) to select the best pack + B-roll hooks. |
| **`RQ-03`** | **Agent 3 · Dynamic Style-Pack Synthesizer** | `Gemini 3.8 Flash` (`$0.75/$3.75`) | Triggered only when Agent 2 confidence is below threshold; synthesizes a validated new Layer 3 Style Pack JSON (< 15 KB) with caption, LUT, pacing, and B-roll cues. |
| **`RQ-03`** | **Agent 5 · Continuity & Sound Surgeon** | Deterministic (`edit/edl-engine.js` + `modal_render.py`) | Applies beat/pause cut-snapping, J/L audio overlaps across cuts, and `-14 LUFS` vocal mastering + sidechain music ducking. |
| **`RQ-04`** | **Agent 4 · Brutal Director** | Selective `Gemini 4 Hydrogen` (`$1.50/$7.50`) or `Gemini 3.1 Pro` (`$2/$12`) · fallback `Gemini 3.8 Flash` | Produces the full retention-engineered EDL (`api/auto-edit.js`): dead-air jump cuts, hook punch-in, pattern interrupts (`<= 4.5s` static shot limit), entity-aligned overlays, and B-roll cues while preserving `userLocked` items (`RQ-01`). |
| **`RQ-04`** | **Agent 6 · Ruthless QA Reviewer** | `Gemini 3.8 Flash` (`$0.75/$3.75`) | Structured-JSON audit verifying `userLocked` preservation (`RQ-01`), `<= 4.5s` static shot limit, 9:16 safe-zone collisions, and entity-overlay alignment; issues at most **1** targeted `Gemini 3.8 Flash` surgical retry patch. |
| **`RQ-05`** | **Agent 7 · Cost Controller** | Deterministic guardrails + Firestore telemetry | Enforces hard per-job spend cap (**`<= ₹28` ceiling**, **`<= ₹13` target**), enforces `Gemini 3.8 Flash` (`$0.75/$3.75`) for perception/QA/retries and selective `Gemini 4 Hydrogen` (`$1.50/$7.50`) / `Gemini 3.1 Pro` (`$2/$12`) for Director planning with automatic downgrade on retries, and logs agent telemetry + self-evolving template win-rates to `edit_jobs/{jobId}` and `edit_templates`. |
| **`RQ-05`** | **Agent 8 · DAG Boss Orchestrator & Zero-Prompt UI** | `edit/studio-app.js` + `edit/index.html` | Runs the full 8-agent DAG behind a single one-click **Zero-Prompt Auto-Direct** button, keeping manual text prompts secondary/optional for refinement. |

### Pro Studio Retention & Creator Brand Extensions (`RQ-20`–`RQ-23`)
After Tracks A–D (`RQ-06`–`RQ-19`) harden timeline parity, captions/audio/compositing, Layer 3 Style Packs, and QA/smoke automation, Track F adds four high-leverage Pro Studio differentiators built directly atop the 8-Agent DAG:
- **`RQ-20` · Viral Hook Retention & Scroll-Stop Scorer:** Scores the opening 3.0 seconds for visual motion, hook caption punchiness, and audio energy, auto-injecting a high-contrast hook overlay + kinetic zoom when the retention score is low.
- **`RQ-21` · Multi-Aspect Smart Reframe (`9:16` / `16:9` / `1:1`) with Subject Tracking:** One-click aspect ratio switching with focal-point crop keyframes in `edit/edl-engine.js` and `cloud-worker/modal_render.py` so landscape footage reframes cleanly for Reels/Shorts without clipping speakers.
- **`RQ-22` · Creator Brand Kit & Persistent Style Memory:** Saves creator default fonts, primary/accent hex colors, watermark logo URL, and caption safe-zone presets in Firestore so Agent 2 and Agent 4 auto-apply brand identity across future uploads.
- **`RQ-23` · One-Click A/B Hook & Pacing Variant Generator:** Generates two distinct EDL director cuts (e.g., *High-Retention Fast-Cut* vs. *Clean Storytelling*) from a single `/api/listen-analyze` perception pass using cached tokens so creators can compare and export the stronger cut.

### Adapted Motion, Hook & FFmpeg Filter Patterns (Track E & Layer 3)
Taxtron distills proven short-form editing mechanics into lightweight, deterministic primitives that keep Canvas 2D preview and Modal FFmpeg cloud export in strict parity:
- **Whisper Word-Level Timing & Kinetic Captions:** Align 2–4 word active-speaker phrases to word-level timestamps (`faster-whisper` / `/api/listen-analyze`), pair Canvas 2D spring-pop highlights with ASS/libass scale pulses (`\t(\fscx112\fscy112)`), auto-select `Noto Sans Devanagari` / `Lohit Devanagari` for Devanagari script (`\u0900-\u097F`), and clamp vertical placement inside 9:16 safe zones (`yPct 20–88`).
- **Deterministic FFmpeg Filter, Transition & Zoom Recipes:** Standardize `$0`-API-cost filtergraph primitives across Layer 2: shared cubic-eased `zoompan` punch-ins (`1.0 -> 1.12`), fixed `0.24s` `xfade` transitions (`dissolve`, `smoothleft`/`whip_pan`, `zoomin`, `glitch`/`shake`), J/L audio overlap crossfades (`acrossfade`/`adelay`, `0.15s–0.35s`), silence-snapped jump cuts, two-pass EBU R128 `-14 LUFS` `loudnorm` + `sidechaincompress` music ducking, and keyframed `crop=w:h:x(t):y(t)` smart reframing.
- **Short-Form Hook Cutting & Pattern Interrupts:** Audit the opening `0.0–3.0s` window for fast speech onset (`<= 0.35s`), dead-air trimming, energy-peak punch-in, and high-contrast hook callouts; enforce a `<= 4.5s` static-shot ceiling via B-roll cutaways, zoom punches, or kinetic badges, and reuse cached `/api/listen-analyze` perception tokens for A/B pacing variants.
- **Lightweight 2D/3D-Style Motion-Graphics & Kinetic Presets (Layer 3):** Express topic aesthetics strictly as compact declarative JSON packs (`< 15 KB` in `edit/templates-engine.js` and `edit_templates`) composing perspective-tilted 2D/3D cards (`card_3d`, `plate_3d`, `number_counter`, `glass_card`, `callout_2d`), cubic-bezier entrance/exit curves, LUT/vignette recipes, and procedural BPM moods.
- **Explicit Exclusions & Dec 1, 2026 Spend Guardrails:** Deliberately exclude raw Claude-specific skill folder layouts, heavy per-frame 3D rendering or per-frame AI video-generation pipelines, and `yt-dlp` media scraping/ingestion. All Track E & Layer 3 flows strictly enforce the **`<= ₹13` target / `<= ₹28` hard ceiling per job**, defaulting to **`Gemini 3.8 Flash` (`$0.75/$3.75`)** for perception, style-pack synthesis, QA, and retries, and routing selectively to **`Gemini 4 Hydrogen` (`$1.50/$7.50`)** or **`Gemini 3.1 Pro` (`$2/$12`)** only for Director EDL planning (auto-downgrading to `Gemini 3.8 Flash` on retries, with `min_containers=0` and zero Modal `region=` surcharges).

### Continuous Layer 3 Template Fallback Rule
Once all `RQ-01` through `RQ-23` tasks in `ROADMAP_QUEUE.md` are completed, ongoing daily 6:00 PM IST runs preserve core engine stability by expanding only **Layer 3** — adding one new declarative Topic/Trend Style Pack per daily run (e.g., *GTA 6 Vice-Neon HUD*, *Sanskrit/Hindi Cinematic Stotram*, *Documentary Archive*) into `edit/templates-engine.js`, syntax-checking via `node --check`, and recording the update in `AUTOMATION_LOG.md`.

---

## 6. Quality-First Pacing & Verification Protocol (Daily 6:00 PM IST Automation)

Every scheduled daily 6:00 PM IST engineering run MUST prioritize thorough, bug-free craftsmanship over speed:

1. **Read & Trace Edge Cases Before Editing:** Take full time to read all affected files and trace edge cases before writing a single line—never rush or cut corners to finish fast.
2. **Single Complete Atomic Task:** Implement **ONLY ONE** unchecked `[ ]` task from `ROADMAP_QUEUE.md` per run, cleanly and completely, with **zero** placeholder stubs or `TODO`s.
3. **Mandatory Verification Suite:** Write and run a dedicated verification check covering syntax (`node --check` / `python3 -m py_compile`), DOM ID parity (`edit/index.html` ↔ `edit/studio-app.js`), import checks, and unit assertions for edge cases; fix every single failure before marking the task `[x]`.
4. **Strict Non-Regression Boundaries:** Never modify Firebase Auth, `firestore.rules`, `storage.rules`, Razorpay credit deduction/verification, or core Modal export paths unless explicitly specified by the selected task.
5. **Traceable Delivery:** Log exact files changed, verification results, and commit hash in `AUTOMATION_LOG.md`, then commit and push cleanly to `origin/main`.
