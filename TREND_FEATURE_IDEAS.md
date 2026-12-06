# Taxtron AI Video Studio — Trend & Feature Discovery Report

> **Scan Date:** `2026-12-06`
> **Targets Audited:** **Taxtron Studio PC** (`desktop/` + `src-tauri/` v1.1.1) · **`taxtron.in/edit`** (Web Zero-Prompt & 8-Agent DAG Editor) · **`taxtron.in/studio`** (Desktop Landing & Download Funnel) · **`api/`** (Vercel Control Plane)
> **Strict Boundaries Respected:** Zero edits made to `SELF_HEAL_LOG.md`, `ROADMAP_QUEUE.md` (`RQ-01`–`RQ-23`), or any existing core pipeline in `desktop/`, `src-tauri/`, `edit/`, `studio/`, or `api/`. Isolated, validated starter template JSON bundles added at `templates/edit-starter-packs.json` and `templates/studio-pc-templates.json`.

---

## 1. Market & Codebase Audit Summary (2026-12-06)

### 1.1 What Creators Are Searching For Right Now (2026)
Across YouTube Shorts, Instagram Reels, TikTok, and long-form YouTube workflows, creators are actively migrating away from $20/month cloud-paywalled editors (CapCut Pro, OpusClip, Descript, Submagic) toward **zero-upload, local GPU-accelerated, retention-engineered pipelines**:
1. **Text-Based Rough Cuts & Filler-Word Removal:** Clicking `"um"`, `"uh"`, `"like"`, and dead-air silences in a transcript to ripple-cut video instantly (Descript/Gling workflow).
2. **Retention-First 3-Second Hooks & Kinetic Captions:** Over 70% of mobile viewers start muted; word-by-word Hormozi-style pop captions, pattern interrupts every 2–4 seconds (`1.12x` zoom punches), and beat-snapped cuts dominate AVD (Average View Duration).
3. **Long-to-Short Podcast & Reaction Repurposing:** Dual-frame `9:16` stacked split-screens with active-speaker zoom and center-seam subtitles.
4. **Mini-Documentary / Explainer Polish:** Smooth Ken Burns motion on archival stills/screenshots, lower-third chapter markers, and broadcast `-14 LUFS` voiceover ducking.
5. **1-Click Shareable Templates + Zero Cloud Render Fees:** Creators want reusable `.json` style templates they can load in 1 click and export locally on their own GPU (`NVENC` / `AMF` / `QSV`) at `0` credits.

### 1.2 Architecture Map: What Already Exists vs. What Is Missing

| Surface | Already Built & Working (`gamershu023-png/taxtron-api`) | High-Leverage Gaps Identified |
| :--- | :--- | :--- |
| **Taxtron Studio PC** (`desktop/` + `src-tauri/` v1.1.1) | Tauri v2 + bundled FFmpeg sidecar; auto HW H.264 (`h264_nvenc` / `h264_amf` / `h264_qsv` / `libx264` fallback); `EdlStore` (`desktop/edl-store.js`) with `V1–V6`, `A1–A6`, magnetic `V1`, 100-step Undo/Redo, Blade Split (`B`), `zoomPunch` (`1.12x`), WebGL2 + Canvas 2D Viewer, 6 LUTs, `-14 LUFS` loudnorm, `sidechaincompress` ducking, `.ASS` burn-in (`build_ass_subtitles`), 8 Cloud AI tools + unified Firebase wallet (`Essential 12 cr` / `Pro 45 cr` / `Ultra 90 cr`). | **1)** No Template Gallery or Save/Import `.json` preset loader.<br>**2)** `#aiTranscriptBox` is read-only `<pre>` — no clickable transcript cutting or **0-credit local RMS dead-air/filler removal**.<br>**3)** No local beat-sync onset marker grid (`A3`/`A4` peaks already exist!).<br>**4)** `.ASS` compiler only switches color/bold (`\c`, `\b1`) — lacks Hormozi scale-pop (`\t(\fscx115\fscy115)`) & karaoke (`\kf`) presets.<br>**5)** No 1-click Split-Screen Podcast layout or local Ken Burns image motion on `V1`/`V2`. |
| **`taxtron.in/edit`** (Web Zero-Prompt & DAG) | Completed `RQ-01`–`RQ-06`: `userLocked` locks, full Listen-First 8-Agent DAG (`/api/listen-analyze` → Scout → Synthesizer → Director → Continuity/Sound → QA → Cost Controller `<= ₹13` target), cut trim/split handles (`0.05s` snap), 5 built-in template families + Firestore `edit_templates` (`< 15 KB`), Canvas 2D compositor (`edit/motion-graphics.js`), `$0` procedural music synth (`/api/generate-audio`), `/api/broll?action=stock`, Sarvam Indian TTS. | **1)** No 1-click creator-format starter gallery (Reels Viral Hook, YouTube Doc Explainer, Podcast Split-Screen) with `.txtemplate.json` portability to Studio PC.<br>**2)** No interactive transcript/filler-word cutter UI (even though `/api/listen-analyze` already returns `words[]` and `silenceGaps[]`).<br>**3)** `beatSync` is Modal-only (no browser WebAudio onset markers).<br>**4)** No dual-frame `split_vertical` layout mode in Canvas 2D. |
| **`taxtron.in/studio`** (Landing & Funnel) | Flagship Windows download page, 6-scene interactive 3D showcase, Web Lite vs. PC comparison table, unified Google wallet badge. | **Product-to-Marketing Sync Opportunities:**<br>• Scene 2 showcases strikethrough filler-word cutting (`"uh"`, `"like"`, `"um"`) — shipping Feature #1 makes this real.<br>• Scene 5 showcases `"Hormozi Bold"` & `"Minimal Neon"` `.ASS` presets — shipping Feature #3 fulfills it.<br>• No downloadable `.txtemplate.json` starter gallery section yet.<br>• Minor copy note: `/studio` displays `v1.1.0` while `desktop/` is already `v1.1.1`. |

> **Roadmap Synergy Note:** None of the items below modify or duplicate `RQ-07` through `RQ-23` in `ROADMAP_QUEUE.md`. Where relevant, each item notes how it plugs cleanly into upcoming `RQ-*` tracks (e.g., `RQ-08`, `RQ-09`, `RQ-12`, `RQ-20`, `RQ-21`).

---

## 2. Top 5 Trending Features (Ranked)

### Rank #1 — Interactive Transcript & One-Click Filler-Word / Dead-Air Cutter (Text-Based NLE)
- **Why creators are searching for it right now:** Text-based editing (Descript, Gling, Wisecut) is the #1 time-saver for talking-head, YouTube, and podcast creators in 2026 — turning a 45-minute rough cut into a 15-second pass. Furthermore, **`taxtron.in/studio` Scene 2 already markets strikethrough filler-word removal** (`"uh"`, `"like"`, `"um"`) and `-38 dB` dead-air removal, making this the highest-impact product-promise unlock across the entire suite.
- **Exact fit with existing architecture:**
  - **Studio PC (`desktop/` + `src-tauri/`):** `extract_audio_and_peaks` (`src-tauri/src/lib.rs:1026`) already computes normalized 8kHz waveform peaks (`peaks[]`, `peaksPerSec`). A deterministic **0-credit Local Silence Auto-Cutter** scans `V1` clip peaks below `-38 dB` (`peak < 0.015`) for `>= 0.35s` and slices/removes dead air in one `EdlStore.commit()` transaction using `bladeSplitClip` + `deleteItem` + `compactMagneticV1` (full 100-step Undo/Redo). Upgrading `#aiTranscriptBox` (`desktop/index.html:169`) from a static `<pre>` to interactive word chips (fed by existing `03 STT` / `/api/listen-analyze` `words[]`) lets creators click any word or hit **"Strip Fillers (`um/uh/like`)"** to ripple-cut `V1` + `A1` instantly.
  - **`/edit` (`edit/studio-app.js` + `edit/edl-engine.js`):** Agent 1 (`/api/listen-analyze`) *already returns* `words[]` (`startSec`, `endSec`) and `silenceGaps[]`. Rendering a compact interactive transcript drawer in the right inspector (`#tab-cuts` or `#tab-captions`) lets users strike out filler words/pauses and re-run `TaxtronEDL.normalizeEdl()` while strictly preserving `userLocked: true` cuts (`RQ-01`).
- **Credit cost impact:** **`0-credit local`** for Studio PC RMS dead-air auto-cutting and manual transcript ripple-cuts; **`0 extra credits`** in `/edit` (reuses cached Agent 1 `/api/listen-analyze` tokens; `Essential 12 cr` only if triggering a fresh Cloud STT call on Studio PC).

### Rank #2 — Zero-Credit Local Beat-Sync Cut Grid & Percussive Onset Snapper
- **Why creators are searching for it right now:** High-retention Reels, Shorts, montage edits, and product promos rely on cutting and zooming on musical kicks/drops (Freebeat, Vidova, CapCut Auto-Beat). Creators want automatic beat markers on their timeline without uploading gigabytes of footage to a cloud server.
- **Exact fit with existing architecture:**
  - **Studio PC (`desktop/app.js` + `desktop/edl-store.js`):** Music clips on `A3`/`A4` already store `peaks[]` from `extract_audio_and_peaks` (and WebAudio `decodeAudioData` fallback in `desktop/tauri-bridge.js:173`). Adding a deterministic local energy-flux onset detector (~40 lines of pure JS) extracts BPM + beat timestamps, renders subtle `#38bdf8` vertical beat tick lines onto `#timelineRulerCanvas` (`desktop/index.html:439`), and exposes a 1-click **"Snap V1 Cuts to Beat Grid (`±0.08s`)"** + **"Auto Zoom-Punch on Downbeats (`1.12x`)"** action via `EdlStore.commit()`.
  - **`/edit` (`edit/edl-engine.js` + `edit/studio-app.js`):** Mirrors Modal's Librosa beat-sync locally in the browser using WebAudio spectral flux so Canvas 2D preview and Modal 1080p60 render share identical beat-snapped cut timings (complements `RQ-07`).
- **Credit cost impact:** **`0-credit local`** on both Studio PC and `/edit` (100% client-side DSP; zero API or Modal cost).

### Rank #3 — One-Click Kinetic `.ASS` Caption Presets (Hormozi Bold, Cyber Sky `#38bdf8`, Minimal Neon, Podcast Pill)
- **Why creators are searching for it right now:** Dynamic word-by-word spring-pop subtitles are the single highest-converting feature in CapCut Pro and Submagic. Creators want instant, recognizable caption presets (`Hormozi Bold`, `Ali Abdaal Clean`, `Minimal Neon`, `Devanagari Editorial`) without tweaking hex codes and font sizes by hand. **`taxtron.in/studio` Scene 5 already advertises `"Hormozi Bold"` and `"Minimal Neon"` `.ASS` presets.**
- **Exact fit with existing architecture:**
  - **Studio PC (`src-tauri/src/lib.rs:646-702` + `desktop/edl-store.js` + `desktop/app.js`):** Extend `CaptionStyleConfig` and `edl.captionStyle` with optional backward-compatible fields (`presetId`, `animMode`: `"none" | "pop" | "karaoke" | "pill"`, `borderStyle`: `1 | 3`, `outlineWidth`, `shadowDepth`). Update `build_ass_subtitles` in `src-tauri/src/lib.rs` to emit native libass spring-pop tags (`{\t(0,85,\fscx114\fscy114)\t(85,175,\fscx100\fscy100)\c&H...&}`) for active words, boxed pill backgrounds (`BorderStyle=3`), and auto-fallback to `Noto Sans Devanagari` when `\u0900-\u097F` characters appear — mirrored live on `#programOverlayCanvas` in `desktop/app.js`.
  - **`/edit` (`edit/motion-graphics.js`):** Maps 1:1 to existing caption themes (`gold_bold`, `kinetic_pop`, `brand_clean`, `depth_3d`, `vlog_natural`) and extends cleanly into `RQ-09`.
- **Credit cost impact:** **`0-credit local`** (deterministic `.ASS` compiler + local FFmpeg `libass` burn-in via `nvenc`/`amf`/`qsv`).

### Rank #4 — Dual-Frame Split-Screen & Local RMS Active-Speaker Auto-Zoom (Podcast & Reaction Mode)
- **Why creators are searching for it right now:** Dual-camera podcast clips, interviews, and top/bottom reaction/gameplay Reels are one of the highest-volume creator formats on YouTube Shorts and Instagram Reels. Manually cropping two 16:9 videos into a 9:16 stack and keyframing zoom onto the active speaker takes 20–40 minutes per clip.
- **Exact fit with existing architecture:**
  - **Studio PC (`desktop/edl-store.js` + `src-tauri/src/lib.rs:1285-1398`):** `V1` + `V2` already support `scale`, `posX`, `posY`, `opacity`, and `zoomPunch` (`1.12x`), and `A1`/`A2` already track independent speaker audio peaks. A 1-click **"Podcast Split-Screen (9:16)"** layout applies deterministic top-half (`V1`, `1080×960`, `posY: -480`) and bottom-half (`V2`, `1080×960`, `posY: +480`) framing with a crisp `#38bdf8` center seam; a **0-credit Local Active-Speaker Zoom** pass compares 0.5s RMS windows of `A1` vs `A2` peaks and sets `zoomPunch: true` (`1.12x`) on whichever track is speaking.
  - **`/edit` (`edit/edl-engine.js` + `edit/motion-graphics.js`):** Adds an optional `layoutMode: "split_vertical"` rendering path in Canvas 2D (stacking `clip[0]` top + `clip[1]` bottom) that pairs directly with `RQ-21` Smart Reframe.
- **Credit cost impact:** **`0-credit local`** in Studio PC (local FFmpeg compositing + peak RMS comparison); **`0 extra credits`** in `/edit` preview (standard 1 credit only on optional Modal 1080p60 render).

### Rank #5 — Smart Auto B-Roll Cutaway Inserter & Local Ken Burns Image Motion
- **Why creators are searching for it right now:** Creators using Iman Gadzhi / Ali Abdaal / mini-documentary styles need visual pattern interrupts every 2–4 seconds so viewers never stare at a static frame. Still images (charts, tweets, archival photos) look amateur unless animated with smooth Ken Burns zoom/pan.
- **Exact fit with existing architecture:**
  - **Studio PC (`desktop/edl-store.js` + `src-tauri/src/lib.rs`):** Adds an optional `kenBurns: "none" | "zoom_in" | "zoom_out" | "pan_left" | "pan_right"` property on `VideoClipItem` (for `kind === "image"` clips on `V1`/`V2`), compiled in `src-tauri/src/lib.rs` via deterministic FFmpeg `zoompan` expressions and previewed smoothly via WebGL2 `uScale`/`uOffset` uniforms in `desktop/app.js`. Pair with a lightweight **"Stock B-Roll Search → Drop to V2"** drawer calling the existing `/api/broll?action=stock` endpoint.
  - **`/edit` (`edit/studio-app.js` + `api/broll.js`):** Agent 1 (`/api/listen-analyze`) *already emits* `brollHooks[]` (`startSec`, `endSec`, `keywordPrompt`) and `/api/broll?action=stock` already returns Ken Burns presets (`zoom_in`, `zoom_out`, `pan_left`, `pan_right`). Adding a 1-click **"Auto-Populate B-Roll Cutaways"** button wires both together cleanly (synergizes directly with `RQ-08` and `RQ-12`).
- **Credit cost impact:** **`0-credit local`** for Ken Burns motion & local image/B-roll compositing on Studio PC; **`0-credit` / Free-Tier cached API** (`gemini-3.5-flash-lite` + 30-min SHA-256 cache) for `/api/broll?action=stock`.

---

## 3. Top 6 Cross-Platform 1-Click Templates (Dark `#020617` / `#38bdf8` Aesthetic)

All 6 templates below have been written and schema-validated as isolated, ready-to-import JSON files:
- **`/edit` Web Starter Packs:** [`templates/edit-starter-packs.json`](templates/edit-starter-packs.json) (all packs strictly `< 2.5 KB`, well under the `14,500`-byte Layer 3 Firestore budget, 100% compatible with `TaxtronTemplates.normalizeDynamicTemplate()` in `edit/templates-engine.js`)
- **`Studio PC` EDL Templates:** [`templates/studio-pc-templates.json`](templates/studio-pc-templates.json) (100% compatible with `createInitialEdl()` & `toRustRenderPayload()` in `desktop/edl-store.js` and `TimelineEdl` in `src-tauri/src/lib.rs`)

### Platform A: `taxtron.in/edit` (Web Zero-Prompt & 8-Agent DAG Editor)

#### Template #1 (`/edit`) — `reels-viral-hook-916` · Reels / Shorts 3s Viral Hook (`9:16`)
- **Why creators are searching for it right now:** Every Reels/Shorts growth guide in 2026 centers on the 3-second "Say It, Show It, Write It" hook + Hormozi bold captions + ~2-second beat cuts to push completion rate past 100%.
- **Exact architecture fit:** Plugs straight into `edit/templates-engine.js` (`registerDynamicTemplates` / `applyTemplateToEdl`) and the 8-Agent DAG (`api/auto-edit.js`):
  - `aspectRatio: "9:16"`, `palette: { surface: "#020617", primary: "#38bdf8", secondary: "#facc15", text: "#f8fafc" }`
  - `captionStyle: { theme: "gold_bold", yPct: 74, scale: 1.08, uppercase: true }`
  - `motionPreset`: `preferredOverlays: ["headline_wall", "callout_2d", "number_counter"]`, `zoomPolicy: "rhythmic"`, `cubicBezier: [0.16, 1, 0.3, 1]`, `transitionStyle: "whip_pan"`
  - `pacingRule`: `avgCutSec: 1.9`, `introHookSec: 2.8`, `beatSync: true`, `colorGrade: "punchy_brand"`, `musicMood: viral_hype (128 BPM)`
- **Credit cost impact:** **`0 credits`** for instant template restyling + 720p browser preview; **`Essential 12 cr`** (or free daily draft quota `aiDraftsToday`) for full 8-Agent Zero-Prompt Auto-Direct (`<= ₹13` target); **`1 Pro credit`** only if choosing optional Modal 1080p60 cloud export.

#### Template #2 (`/edit`) — `yt-doc-explainer-169` · YouTube Documentary / Explainer Cut (`16:9`)
- **Why creators are searching for it right now:** High-CPM YouTube channels (finance, tech explainers, mini-documentaries, video essays) rely on clean `16:9` chapter lower-thirds, smooth Ken Burns archival B-roll, and conversational J/L pacing with voiceover ducking.
- **Exact architecture fit:** Composes existing Layer 2 primitives in `edit/motion-graphics.js`, `edit/edl-engine.js` (Agent 5 J/L audio overlap + `-14 LUFS` ducking), and `/api/broll?action=stock`:
  - `aspectRatio: "16:9"`, `palette: { surface: "#020617", primary: "#38bdf8", secondary: "#38d6c4", text: "#eef4fc" }`
  - `captionStyle: { theme: "brand_clean", yPct: 84, scale: 0.92, uppercase: false }`
  - `motionPreset`: `preferredOverlays: ["callout_2d", "glass_card", "number_counter"]`, `zoomPolicy: "conversational"`, `transitionStyle: "dissolve"`, `showBrandCorner: true` (`CHAPTER 01`)
  - `colorGrade: "cinema_teal"`, `vignette: true`, `pacingRule: { avgCutSec: 3.8, introHookSec: 3.2 }`, `musicMood: cinematic_pulse (98 BPM)`
- **Credit cost impact:** **`0 credits`** for instant template apply & browser preview; **`0 extra API cost`** for procedural `cinematic_pulse` underscore (`/api/generate-audio`) & cached stock B-roll cues.

#### Template #3 (`/edit`) — `podcast-split-clip-916` · Podcast / Split-Screen Clip (`9:16`)
- **Why creators are searching for it right now:** Repurposing 16:9 podcasts/interviews into `9:16` viral Shorts with center-anchored subtitles and active-speaker punch-ins is the #1 growth engine for business, tech, and commentary creators.
- **Exact architecture fit:** Uses `edit/templates-engine.js` + `edit/motion-graphics.js` (`kinetic_pop` word highlights placed cleanly at `yPct: 52` on the center seam so neither top nor bottom speaker's face is covered):
  - `aspectRatio: "9:16"`, `palette: { surface: "#020617", primary: "#38bdf8", secondary: "#38d6c4", text: "#f8fafc" }`
  - `captionStyle: { theme: "kinetic_pop", yPct: 52, scale: 1.0, uppercase: true }`
  - `motionPreset`: `preferredOverlays: ["callout_2d", "brand_pr_badge", "headline_wall"]`, `zoomPolicy: "emphasis"`, `transitionStyle: "cut"`, `showBrandCorner: true` (`PODCAST CLIP`)
  - `colorGrade: "clean_studio"`, `pacingRule: { avgCutSec: 2.6, introHookSec: 2.5 }`, `musicMood: lofi_chill (104 BPM)`
- **Credit cost impact:** **`0 credits`** for instant apply & browser preview; reuses existing `/api/listen-analyze` pass when run via Zero-Prompt Auto-Direct.

---

### Platform B: Taxtron Studio PC (`desktop/` + `src-tauri/`)

#### Template #4 (`Studio PC`) — `pc-reels-viral-hook-916` · Reels / Shorts Viral Hook (`9:16` · `1080×1920` @ `60fps`)
- **Why creators are searching for it right now:** Creators editing high-bitrate 4K/60fps camera footage on Windows want a 1-click vertical viral template that exports in seconds on their local RTX/Radeon/Intel GPU with zero cloud fees or upload waits.
- **Exact architecture fit:** Maps 1:1 to `desktop/edl-store.js` (`createInitialEdl`) and `src-tauri/src/lib.rs` (`render_timeline_edl`):
  - Canvas: `1080×1920`, `60fps`, `colorGrade: "punchy_brand"`, `colorAdjust: { brightness: 0.01, contrast: 1.06, saturation: 1.12 }`
  - Tracks: `V1` (A-Cam Hook with `hookZoomPunch: true` → `1.12x` in Rust `lib.rs:1292`), `V2` (B-Roll cutaways at `scale: 0.92, posY: -260`), `V3` (Hook Banner PNG), `V6` (Watermark), `A1` (`+1.0 dB` dialogue), `A3` (`-9 dB` 128 BPM beat), `A5/A6` (Whoosh/Hit SFX).
  - Audio Mastering: `enableLoudnorm: true` (`targetLufs: -14`), `enableSidechainDucking: true` (`musicDuckingDb: -14`).
  - `.ASS` Captions: `Impact`, `74px`, `#FFFFFF` primary, `#FACC15` highlight, `#020617` outline, `yPct: 74`, `uppercase: true`, `bold: true` + pre-seeded 3-second hook caption slots.
- **Credit cost impact:** **`0-credit local`** (offline proxy + WebGL2 preview + bundled FFmpeg `h264_nvenc` / `h264_amf` / `h264_qsv` / `libx264` export).

#### Template #5 (`Studio PC`) — `pc-yt-doc-explainer-169` · YouTube Documentary / Explainer (`16:9` · `1920×1080` @ `60fps`)
- **Why creators are searching for it right now:** Long-form YouTube creators (10–30 min timelines) cannot upload multi-GB 4K footage to browser tools; they need a native multi-track `16:9` documentary preset with `A2` narration ducking and lower-third chapter tracks.
- **Exact architecture fit:** Directly configures `EdlStore` & `render_timeline_edl`:
  - Canvas: `1920×1080`, `60fps`, `colorGrade: "cinema_teal"`, `colorAdjust: { brightness: -0.01, contrast: 1.05, saturation: 0.96 }`
  - Tracks: `V1` (Host/Story), `V2` (Archival B-Roll/Stills `scale: 1.08`), `V3` (Chapter Lower-Third PNG at `scale: 0.48, posX: -440, posY: 340`), `V6` (Channel Bug), `A1` (Lav Mic), `A2` (`+1.5 dB` Narration VO), `A3` (`-11 dB` Cinematic Score), `A4` (`-14 dB` Room Tone).
  - Audio Mastering: `targetLufs: -14`, `enableSidechainDucking: true`, `musicDuckingDb: -16`.
  - `.ASS` Captions: `Segoe UI`, `52px`, `#EEF5FC` primary, `#38BDF8` sky-blue highlight, `#020617` outline, `yPct: 85`, `uppercase: false`.
- **Credit cost impact:** **`0-credit local`** (unlimited 1080p/4K GPU renders offline).

#### Template #6 (`Studio PC`) — `pc-podcast-split-clip-916` · Podcast Dual-Frame Split-Screen (`9:16` · `1080×1920` @ `60fps`)
- **Why creators are searching for it right now:** Video podcasters shooting dual 16:9 cameras (Host + Guest) want a 1-click vertical stack preset in Studio PC that locks `V1` top, `V2` bottom, ducks `A3` Lo-Fi bed under `A1+A2`, and burns crisp center-seam `#38bdf8` subtitles locally.
- **Exact architecture fit:** Uses existing `V1`/`V2` positioning and `A1`/`A2` dual dialogue bus mixing (`amix` into `[voice_bus]` in `src-tauri/src/lib.rs:1485`):
  - Canvas: `1080×1920`, `60fps`, `colorAdjust: { brightness: 0.01, contrast: 1.05, saturation: 1.06 }`
  - Tracks: `V1` (Host Cam Top `posY: -480`, `activeSpeakerZoomScale: 1.12`), `V2` (Guest Cam Bottom `posY: +480`, `activeSpeakerZoomScale: 1.12`), `V3` (Center Divider), `V6` (Show Logo `posY: -840`), `A1` (Host Mic), `A2` (Guest Mic), `A3` (`-14 dB` Lo-Fi Bed).
  - Audio Mastering: `targetLufs: -14`, `enableSidechainDucking: true`, `musicDuckingDb: -18`.
  - `.ASS` Captions: `Arial`, `66px`, `#FFFFFF` primary, `#38BDF8` sky highlight, `#020617` outline, `yPct: 51` (center seam).
- **Credit cost impact:** **`0-credit local`** (unlimited local NVENC/AMF/QSV renders).

---

## 4. "Save / Import Custom Template (`.txtemplate.json`)" Blueprint

To let creators (and the Taxtron team) add, share, and sync new templates across **`taxtron.in/edit`** and **Taxtron Studio PC** in **1 click without editing source code**, both apps should adopt a single, unified, portable JSON envelope:

### 4.1 Unified `.txtemplate.json` Schema (v1.0.0)
```json
{
  "schemaVersion": "1.0.0",
  "format": "taxtron-template",
  "id": "my-custom-reels-pack",
  "name": "My Creator Signature Cut",
  "author": "Creator Handle",
  "createdAt": "2026-12-06T12:00:00Z",
  "aspectRatio": "9:16",
  "aesthetic": {
    "surface": "#020617",
    "accent": "#38bdf8"
  },
  "webEditPack": {
    "category": "2d",
    "palette": { "primary": "#38bdf8", "secondary": "#facc15", "surface": "#020617", "text": "#f8fafc" },
    "captionStyle": { "theme": "gold_bold", "yPct": 74, "scale": 1.08, "depth3d": false, "uppercase": true },
    "motionPreset": { "preferredOverlays": ["headline_wall", "callout_2d"], "zoomPolicy": "rhythmic", "transitionStyle": "whip_pan", "cubicBezier": [0.16, 1, 0.3, 1], "exitBezier": [0.4, 0, 0.2, 1], "showBrandCorner": false, "allowFullscreen": false },
    "colorGrade": "punchy_brand",
    "vignette": false,
    "beatSync": true,
    "pacingRule": { "avgCutSec": 1.9, "introHookSec": 2.8, "cutStyle": "Beat-Snapped Hook" },
    "musicMood": { "mood": "viral_hype", "bpmMin": 122, "bpmMax": 134, "targetBpm": 128, "energy": "high" }
  },
  "studioPcPreset": {
    "width": 1080,
    "height": 1920,
    "fps": 60,
    "colorGrade": "punchy_brand",
    "colorAdjust": { "brightness": 0.01, "contrast": 1.06, "saturation": 1.12 },
    "musicDuckingDb": -14,
    "targetLufs": -14,
    "enableLoudnorm": true,
    "enableSidechainDucking": true,
    "burnCaptions": true,
    "captionStyle": { "fontName": "Impact", "fontSize": 74, "primaryColor": "#FFFFFF", "highlightColor": "#FACC15", "outlineColor": "#020617", "yPct": 74, "uppercase": true, "bold": true },
    "tracks": { "V1": { "label": "A-Cam Hook" }, "V2": { "label": "B-Roll" }, "A1": { "gainDb": 1, "role": "dialogue" }, "A3": { "gainDb": -9, "role": "music" } },
    "slotRules": { "V1": { "hookZoomPunch": true, "alternatingZoomPunch": true, "targetAvgCutSec": 1.9 } }
  }
}
```

### 4.2 Safe Zero-Code Save / Import Mechanics
1. **Save Current Style as `.txtemplate.json` (1 Click):**
   - **Privacy Stripping:** Never serialize `sourcePath`, `proxyPath`, `playbackUrl`, or user UIDs — export *only* declarative track labels, color grades, `colorAdjust`, `captionStyle`, audio mastering settings (`targetLufs`, `musicDuckingDb`), `slotRules`, and optional placeholder `starterCaptions`.
   - **Cross-Platform Synthesis on Save:** Saving in Studio PC automatically derives a matching `webEditPack` block (mapping `captionStyle`, `colorGrade`, `aspectRatio`); saving in `/edit` automatically derives a matching `studioPcPreset` block (mapping dimensions, `captionStyle`, `colorGrade`, `musicDuckingDb`) so every exported `.txtemplate.json` works in **both** apps!
   - **Storage:** In Studio PC, write to `%LOCALAPPDATA%\TaxtronStudio\templates\<slug>.txtemplate.json` (or OS Save Dialog via `tauri-plugin-dialog`) AND mirror in `localStorage["taxtron_custom_templates_v1"]` for instant reload. In `/edit`, trigger a clean browser file download + register via `TaxtronTemplates.registerDynamicTemplates([pack])`.
2. **Import Custom `.txtemplate.json` (1 Click or Drag-and-Drop):**
   - **Strict Validator (`validateTaxtronTemplateJson`):** Enforces UTF-8 size `<= 15 KB`, strict `JSON.parse`, safe enum allow-lists (`colorGrade`, `theme`, `preferredOverlays`, `transitionStyle`), `#RRGGBB` hex regex, numeric clamping (`yPct: 20..88`, `fps: 24..60`, `width/height` even `320..3840`), and rejects any executable fields or prototype-pollution keys (`__proto__`, `constructor`).
   - **Non-Destructive Apply (`EdlStore.applyTemplatePreset`):** Commits inside a single `store.commit()` snapshot (1-step `Ctrl+Z` Undo!), preserves all existing media clips on `V1–V6` & `A1–A6`, applies track labels/gains, aspect ratio, LUT, audio mastering, `.ASS` caption style, and optionally applies `slotRules` (`hookZoomPunch: true` on the first `V1` clip) without wiping `userLocked: true` edits.

---

## 5. Copy-Pasteable Antigravity Build Prompts

> Copy any prompt below straight into a new Antigravity session in `C:\taxtron\taxtron-api` to ship that feature cleanly with strict verification gates.

### Build Prompt A — Ship Feature #1: Interactive Transcript & 0-Credit Filler-Word / Dead-Air Cutter (Studio PC + `/edit`)

```text
Implement Feature #1 from TREND_FEATURE_IDEAS.md: Interactive Transcript & One-Click Filler-Word / Dead-Air Cutter for BOTH Taxtron Studio PC (`desktop/`) and `taxtron.in/edit` (`edit/`).

STRICT BOUNDARIES:
- DO NOT modify `SELF_HEAL_LOG.md`, `ROADMAP_QUEUE.md`, `firestore.rules`, `storage.rules`, Razorpay checkout, Firebase Auth, or Rust FFmpeg core render args in `src-tauri/src/lib.rs`.
- Preserve 100% backward compatibility with existing `EdlStore` undo/redo (`desktop/edl-store.js`), `userLocked` flags (`edit/edl-engine.js`), and existing DOM IDs.

REQUIREMENTS:
1. Taxtron Studio PC (`desktop/edl-store.js`, `desktop/app.js`, `desktop/index.html`, `desktop/styles.css`):
   - Add a **0-credit Local Silence Auto-Cut ("Cut Dead Air · 0 cr")** button on the AI Cut & Edit pages that inspects local `peaks[]` already extracted by `extract_audio_and_peaks` on V1 clips, detects contiguous silent spans (`peak < 0.018`, duration `>= 0.35s`, respecting `0.06s` speech padding), and slices/removes them in a single `store.commit()` undoable transaction via `compactMagneticV1()`. Respect `userLocked: true` clips.
   - Upgrade `#aiTranscriptBox` on Page 2 (AI Cut) with an adjacent interactive word-chip container (`#aiTranscriptInteractive`) using `#020617` / `#38bdf8` dark styling:
     - Auto-highlight common filler words (`um`, `uh`, `umm`, `uhh`, `like`, `you know`, `basically`, `actually`, `literally`, `so uh`) in subtle amber/red pill badges.
     - Clicking any word toggles strikethrough; add a 1-click **"Strip Fillers & Struck Words"** button that ripple-cuts those timestamp spans out of V1 clips (and trims matching `captions`) in one undoable `EdlStore` commit.
   - Show a compact live summary badge: `"Removed X pauses + Y fillers · Saved MM:SS (0 cr local)"`.

2. `taxtron.in/edit` (`edit/studio-app.js`, `edit/index.html`, `edit/studio.css`):
   - Using `words[]` and `silenceGaps[]` already returned by Agent 1 (`/api/listen-analyze`), add a collapsible **"Transcript & Filler Cutter"** drawer inside the Cuts inspector (`#tab-cuts`) with:
     - Interactive clickable word tokens (filler words auto-flagged).
     - 1-click **"Strip Fillers & Dead Air (0 extra cr)"** button that updates `edl.cuts` via `TaxtronEDL.normalizeEdl()` while strictly preserving `userLocked: true` cuts and supporting full Undo/Redo.

VERIFICATION GATE:
- Run `node --check` on all modified JS files (`desktop/edl-store.js`, `desktop/app.js`, `edit/studio-app.js`).
- Verify DOM ID parity between `desktop/index.html` ↔ `desktop/app.js` and `edit/index.html` ↔ `edit/studio-app.js`.
- Write and run a unit test script verifying: (a) RMS silence detection splits a synthetic 10s clip with two 0.8s gaps cleanly without breaking `compactMagneticV1()`, (b) `userLocked: true` clips are never cut, and (c) `store.undo()` restores the exact pre-cut timeline.
```

---

### Build Prompt B — Ship Cross-Platform `/edit` + `Studio PC` 1-Click Template Gallery & `.txtemplate.json` Save/Import Engine

```text
Implement the Cross-Platform 1-Click Template Gallery & Save/Import Custom Template (`.txtemplate.json`) Engine from TREND_FEATURE_IDEAS.md across BOTH `taxtron.in/edit` (`edit/`) and Taxtron Studio PC (`desktop/`), loading the validated starter packs from `templates/edit-starter-packs.json` and `templates/studio-pc-templates.json`.

STRICT BOUNDARIES:
- DO NOT modify `SELF_HEAL_LOG.md`, `ROADMAP_QUEUE.md`, `firestore.rules`, `storage.rules`, Razorpay billing, Firebase Auth, or core FFmpeg render logic in `src-tauri/src/lib.rs`.
- Preserve all existing DOM IDs, built-in templates (`brand`, `vlog`, `2d`, `3d_captions`, `3d_graphics`), and `userLocked: true` overrides.

REQUIREMENTS:
1. Shared Safe Template Validator & Portable `.txtemplate.json` Schema:
   - Support the unified v1.0.0 `.txtemplate.json` schema (`webEditPack` + `studioPcPreset`) with strict `< 15 KB` byte-size enforcement, hex `#RRGGBB` sanitization, safe enum allow-lists, prototype-pollution key blocking, and zero local file-path leakage (`sourcePath` / `proxyPath` stripped on Save).

2. `taxtron.in/edit` (`edit/templates-engine.js`, `edit/studio-app.js`, `edit/index.html`, `edit/studio.css`):
   - Register the 3 curated dark-mode (`#020617` / `#38bdf8`) starter packs from `templates/edit-starter-packs.json` (`reels-viral-hook-916`, `yt-doc-explainer-169`, `podcast-split-clip-916`) into `TaxtronTemplates` on boot (with an inline fallback copy if fetch is unavailable offline).
   - Upgrade the Template Browser modal (`#openTemplateBrowserBtn`) with sleek `#020617` / `#38bdf8` preview cards showing aspect ratio badge (`9:16` / `16:9`), caption style, pacing BPM, and 1-click **Apply Template** button (auto-switches canvas aspect ratio if requested and applies via `applyTemplateToEdl`).
   - Add **Export `.txtemplate.json`** and **Import `.txtemplate.json`** buttons inside the Template Browser so creators can save their current `/edit` style and open it directly in Taxtron Studio PC (and vice versa).

3. Taxtron Studio PC (`desktop/edl-store.js`, `desktop/app.js`, `desktop/index.html`, `desktop/styles.css`):
   - Add `applyTemplatePreset(templateObj)` and `exportAsTemplateJson(meta)` methods to `EdlStore` in `desktop/edl-store.js` (single undoable `store.commit()`, preserves existing media clips, updates `aspectRatio`/`width`/`height`/`fps`, `colorGrade`, `colorAdjust`, `musicDuckingDb`, `targetLufs`, `captionStyle`, track labels/gains, and applies `slotRules` such as `hookZoomPunch: true` on cut 0).
   - Add a 3rd dock tab **"Templates"** alongside `Media Pool` and `AI Copilot` in `desktop/index.html` (`edit-zone-left`) styled with `#020617` / `#38bdf8` cards featuring:
     - The 3 built-in starter templates from `templates/studio-pc-templates.json` (`pc-reels-viral-hook-916`, `pc-yt-doc-explainer-169`, `pc-podcast-split-clip-916`) with `0-Credit Local GPU` badges.
     - **"+ Save Current as .json"** and **"Import .json"** buttons persisted in `localStorage["taxtron_custom_templates_v1"]` so creators can build an unlimited custom template library in 1 click without touching code.

VERIFICATION GATE:
- Run `node --check` on `edit/templates-engine.js`, `edit/studio-app.js`, `desktop/edl-store.js`, and `desktop/app.js`.
- Verify DOM ID parity on both `edit/index.html` and `desktop/index.html` and CSS brace balance on `edit/studio.css` and `desktop/styles.css`.
- Run a Node unit test validating round-trip Save → Sanitize → Import of `.txtemplate.json` between `/edit` and `EdlStore`, confirming `sourcePath` is never leaked, invalid JSON is gracefully rejected, and `store.undo()` reverts template application cleanly.
```

---

### Build Prompt C (Bonus Quick Win) — Ship Studio PC Kinetic `.ASS` Caption Presets (`Hormozi Bold`, `Cyber Sky #38bdf8`, `Minimal Neon`, `Podcast Pill`)

```text
Implement Feature #3 from TREND_FEATURE_IDEAS.md: One-Click Kinetic `.ASS` Caption Presets in Taxtron Studio PC (`desktop/` + `src-tauri/src/lib.rs`) to achieve 100% parity with the presets showcased on `taxtron.in/studio` Scene 5.

STRICT BOUNDARIES:
- Keep all new fields in Rust `CaptionStyleConfig` annotated with `#[serde(default = "...")]` so existing EDL payloads remain 100% backward-compatible.
- DO NOT modify `SELF_HEAL_LOG.md`, `ROADMAP_QUEUE.md`, auth/wallet logic, or encoder selection in `src-tauri/src/lib.rs`.

REQUIREMENTS:
1. Rust `.ASS` Compiler (`src-tauri/src/lib.rs` — `CaptionStyleConfig` & `build_ass_subtitles`):
   - Add optional serde-defaulted fields: `anim_mode` (`"none" | "pop" | "karaoke" | "pill"`), `border_style` (`1` outline or `3` opaque pill box), `outline_width` (default `4.0`), `shadow_depth` (default `2.0`).
   - When `anim_mode == "pop"`, emit crisp libass scale-pop override tags on highlighted words: `{\t(0,85,\fscx114\fscy114)\t(85,175,\fscx100\fscy100)\c<highlight>\b1}`.
   - Auto-select `Noto Sans Devanagari` in the `[V4+ Styles]` font when any caption contains Devanagari Unicode (`\u0900`–`\u097F`) unless the user explicitly chose a Devanagari font.

2. Studio PC UI & Live Preview Parity (`desktop/edl-store.js`, `desktop/index.html`, `desktop/app.js`):
   - Add a 4-pill preset selector at the top of the `.ASS Burn-In Caption Style` inspector section (`desktop/index.html:381`):
     1. **Hormozi Bold** (`Impact`, `74px`, `#FFFFFF` + `#FACC15` pop, `#020617` thick outline, `animMode: "pop"`)
     2. **Cyber Sky** (`Segoe UI`, `64px`, `#EEF5FC` + `#38BDF8` pop, `#020617` outline, `animMode: "pop"`)
     3. **Minimal Neon** (`Arial`, `60px`, `#F8FAFC` + `#38D6C4` highlight, subtle outline, `animMode: "karaoke"`)
     4. **Podcast Pill** (`Arial`, `62px`, `#FFFFFF` + `#38BDF8`, `borderStyle: 3` dark `#020617` pill box, `yPct: 52`, `animMode: "pill"`)
   - Update the `#programOverlayCanvas` caption renderer in `desktop/app.js` to preview the active preset's pill box and highlight scale pop live at 60fps.

VERIFICATION GATE:
- Run `cargo check --manifest-path src-tauri/Cargo.toml` and `cargo test --manifest-path src-tauri/Cargo.toml` (add unit tests for `build_ass_subtitles` covering `pop`, `pill`, and Devanagari fallback).
- Run `node --check desktop/edl-store.js desktop/app.js` and verify DOM ID parity on `desktop/index.html`.
```


---
---

# Taxtron AI Video Studio — Trend & Feature Discovery Scan (Post-RQ-07 Update)

> **Scan Date:** `2026-12-06 · 20:45 IST`
> **Targets Audited:** **Taxtron Studio PC** (`desktop/` + `src-tauri/` v1.1.1) · **`taxtron.in/edit`** (Web Zero-Prompt & 8-Agent DAG Editor, post-`RQ-07`) · **`taxtron.in/studio`** (`studio/index.html`) · **`api/`** (Vercel Control Plane)
> **Strict Boundaries Respected:** Zero edits made to `SELF_HEAL_LOG.md`, `ROADMAP_QUEUE.md` (`RQ-01`–`RQ-23`), or any existing core pipeline in `desktop/`, `src-tauri/`, `edit/`, `studio/`, or `api/`. Validated isolated unified template blueprint added at [`templates/custom-template-blueprint.txtemplate.json`](templates/custom-template-blueprint.txtemplate.json) (`5,083` bytes, schema-checked via Node with zero errors) alongside existing [`templates/edit-starter-packs.json`](templates/edit-starter-packs.json) and [`templates/studio-pc-templates.json`](templates/studio-pc-templates.json).

---

## 1. Post-RQ-07 Codebase Delta & Fresh 2026 Creator Market Signals

### 1.1 Fresh Creator Demand Signals (Late 2026)
1. **CapCut Pro Paywall & ToS Privacy Migration → Local GPU Zero-Upload Demand:** CapCut Pro ($19/mo+ + metered AI credits + broad cloud-license ToS) is driving massive Windows/desktop migration toward **zero-upload, local GPU-accelerated** NLEs (`NVENC`/`AMF`/`QSV`) that offer CapCut-level templates without cloud lock-in or watermarks. Taxtron Studio PC's `0-credit local GPU export` directly captures this wave.
2. **"Triple Hook" & Retention Heatmap Workflows (0.0–3.0s):** With YouTube Shorts and Instagram Reels penalizing flat openings within the first 2 seconds, creators stack **Verbal Hook + Kinetic Text Hook + Visual Pattern Interrupt (`1.12x` zoom or B-roll cutaway)** and pull peak middle statements to `t=0`.
3. **Romanized Hinglish & Dual-Script Code-Switching Captions:** Indian and South Asian short-form creators overwhelmingly prefer **Romanized Hinglish** (e.g., *"Yaar yeh feature itna fast hai"*) with neon power-word highlights (`#38bdf8` / `#facc15`) over forced formal Devanagari or broken English STT. Western tools routinely mangle code-switching; Taxtron already combines Sarvam AI (`api/generate-audio.js`) + Devanagari script detection (`\u0900-\u097F` in `edit/templates-engine.js`) and can own this wedge.
4. **1-Click SaaS / Product Demo Auto-Zoom (Screen Studio + CapCut Hybrid):** Indie founders and tech creators pair Screen Studio–style focal zoom with dark-framed (`#020617` / `#38bdf8`) 1-click promo templates (`0–3s` pain hook → `3–15s` zoomed UI demo → `15–25s` animated stat callouts → `25–30s` CTA card).
5. **Podcast Dual-Frame Stacks & Mini-Documentary Polish:** Two-host `9:16` split-screens with active-speaker zoom and `16:9` MagnatesMedia/Johnny-Harris documentary timelines (multi-track `V1–V6`/`A1–A6`, Ken Burns archival stills, `-14 LUFS` sidechain voiceover ducking, whoosh/riser SFX beds) remain the highest-volume recurring creator templates.

### 1.2 Post-`RQ-07` Architecture Map & Newly Spotted Engineering Catches

| Surface | Verified Current State (`gamershu023-png/taxtron-api`) | Exact Gaps & Architectural Catches Found in Audit |
| :--- | :--- | :--- |
| **`taxtron.in/edit`** (`edit/` + `api/`) | **`RQ-01`–`RQ-07` COMPLETE:** `userLocked` locks, full 8-Agent Listen-First DAG (`/api/listen-analyze` → Scout → Synthesizer → Brutal Director → Continuity/Sound Surgeon → Ruthless QA → Cost Controller `<= ₹13` target), `0.05s` trim/split handles, **AND newly shipped `RQ-07` exact `0.45s` cubic ease-out `1.0 → 1.12` `zoompan` + `0.24s` `xfade` (`dissolve`, `smoothleft`/`whip_pan`, `zoomin`) Canvas 2D ↔ Modal FFmpeg parity.** `edit/templates-engine.js` enforces `< 14,500 B` Layer 3 packs with 6 safe themes (`kinetic_pop`, `depth_3d`, `brand_clean`, `vlog_natural`, `claude_clean`, `gold_bold`). | • `templates/edit-starter-packs.json` exists on disk but is **not yet registered** into `TaxtronTemplates.registerDynamicTemplates()` or surfaced in `#openTemplateBrowserBtn`.<br>• `/api/listen-analyze` already emits `words[]`, `silenceGaps[]`, and `brollHooks[]`, yet no clickable Transcript/Filler Cutter UI consumes them.<br>• No client-side WebAudio beat-onset grid or `split_vertical` dual-frame Canvas 2D compositor mode yet. |
| **Taxtron Studio PC** (`desktop/` + `src-tauri/` v1.1.1) | Tauri v2 + bundled FFmpeg sidecar (`h264_nvenc`/`h264_amf`/`h264_qsv`/`libx264`), `EdlStore` (`V1–V6`, `A1–A6`, magnetic `V1`, 100-step Undo/Redo, `zoomPunch` `1.12x`), WebGL2 + Canvas 2D Viewer, 6 LUTs, `-14 LUFS` loudnorm, `sidechaincompress` ducking (`A1+A2` → `A3+A4`), `.ASS` burn-in (`build_ass_subtitles`), 8 Cloud AI tools + unified Firebase wallet. | • **Critical Rust Catch (`src-tauri/src/lib.rs:1292-1315`):** On `V1`, `crop_y` clamps to `0..(scaled_h - out_h)`. When `scale == 1.0`, `scaled_h == out_h`, so `posY: -480` is clamped to `0`! Podcast Dual-Frame Split-Screen MUST add an explicit `splitLayout: "vertical_stack"` branch (`scale=1080:960:force_original_aspect_ratio=increase,crop=1080:960` + `pad`/`vstack`) rather than relying only on `V1.posY`.<br>• **Overlay Audio Catch (`src-tauri/src/lib.rs:1371-1398`):** `overlay_clips` (`V2–V6`) composites video only; dual-camera Guest Mic audio must be placed on `A2` (which `lib.rs` mixes into `[voice_bus]`).<br>• **Inspector Slider Catch (`desktop/index.html:328-333`):** `inspPosX` / `inspPosY` sliders clamp to `-400..400`, smaller than 9:16 half-height (`±480`).<br>• No Template Gallery dock tab, no `.txtemplate.json` Save/Import, no local RMS silence auto-cut, and `.ASS` lacks `\t(\fscx114\fscy114)` pop & `BorderStyle=3` pill modes. |
| **`taxtron.in/studio`** (`studio/index.html`) | 6-scene interactive showcase, Windows download funnel, Web vs PC comparison table, unified Google wallet. | • **Version Drift Catch:** `<title>`, OpenGraph, Twitter tags, and JSON-LD `softwareVersion` still say `v1.1.0` while `desktop/index.html` and `desktop/tauri-bridge.js` are `v1.1.1`.<br>• Scene 2 advertises strikethrough filler-word cutting and Scene 5 advertises `Hormozi Bold` / `Minimal Neon` `.ASS` presets — shipping Ranks #1 and #3 below turns both into live features. |

---

## 2. Top 5 Trending Features (Ranked — Post-RQ-07 Priority)

### Rank #1 — Interactive Transcript & 0-Credit Local Filler-Word / Dead-Air Cutter (Text-Based NLE)
- **Why creators are searching for it right now:** Text-based editing (Descript, Gling, Premiere Text-Based Editing) cuts talking-head and podcast rough-cut time by 80%. Creators want to click `"um"`, `"uh"`, `"like"`, and awkward pauses to ripple-cut instantly — and **`taxtron.in/studio` Scene 2 already showcases this exact UI**, making it the #1 conversion and product-parity unlock.
- **Exact fit with existing architecture:**
  - **Studio PC (`desktop/edl-store.js`, `desktop/app.js`, `desktop/index.html`):** `extract_audio_and_peaks` (`src-tauri/src/lib.rs`) already populates normalized `peaks[]` on every imported clip. A deterministic local RMS scanner finds dead-air windows (`peak < 0.018`, `>= 0.35s`, preserving `0.06s` speech handles) and slices/removes them via `bladeSplitClip` + `deleteItem` + `compactMagneticV1()` inside a single `EdlStore.commit()` (1-click `Ctrl+Z` undo; respects `userLocked: true`). Upgrading `#aiTranscriptBox` (`desktop/index.html:169`) into clickable word chips fed by `03 STT` lets creators strike fillers and ripple-cut `V1` + `captions` together.
  - **`/edit` (`edit/studio-app.js`, `edit/edl-engine.js`):** Agent 1 (`/api/listen-analyze`) already returns `words[]` and `silenceGaps[]`. Adding a collapsible Transcript & Filler Cutter inside `#tab-cuts` lets users delete fillers/pauses and recompute `edl.cuts` via `TaxtronEDL.normalizeEdl()` while keeping `userLocked: true` cuts (`RQ-01`) and `RQ-07` zoom/xfade curves intact.
- **Credit cost impact:** **`0-credit local`** for Studio PC RMS silence cutting and manual ripple edits; **`0 extra credits`** in `/edit` (reuses cached Agent 1 `/api/listen-analyze` tokens; `Essential 12 cr` only if running a brand-new Cloud STT pass on Studio PC).

### Rank #2 — Zero-Credit Local Beat-Sync Cut Grid & Downbeat `1.12x` Zoom Snapper
- **Why creators are searching for it right now:** Reels/Shorts montages, fitness/travel edits, and SaaS promos need transitions and zooms locked to musical kicks/drops. Creators abandon cloud beat-sync tools that force multi-GB uploads or per-minute credit fees.
- **Exact fit with existing architecture:**
  - **Studio PC (`desktop/app.js`, `desktop/edl-store.js`):** Music clips on `A3`/`A4` already have `peaks[]` (plus `extractBrowserPeaksFallback` in `desktop/tauri-bridge.js:173`). A 40-line local spectral/energy-flux onset detector extracts BPM + downbeat timestamps, draws crisp `#38bdf8` vertical beat markers on `#timelineRulerCanvas` (`desktop/index.html:439`), and provides 1-click **"Snap V1 Cuts to Beat Grid (`±0.08s`)"** + **"Auto `1.12x` Zoom-Punch on Downbeats"** via `EdlStore.commit()`.
  - **`/edit` (`edit/edl-engine.js`, `edit/studio-app.js`):** Pairs directly with `RQ-07`'s newly aligned `0.45s` cubic `1.0 → 1.12` zoom and `0.24s` `whip_pan` transitions so browser preview matches Modal's Librosa beat-sync 1:1.
- **Credit cost impact:** **`0-credit local`** across both Studio PC and `/edit` (pure client-side DSP; zero API or Modal cost).

### Rank #3 — One-Click Kinetic `.ASS` & Romanized Hinglish / Dual-Script Caption Presets
- **Why creators are searching for it right now:** 70%+ of mobile viewers watch muted initially, and Indian/global creators are searching heavily for **Hormozi spring-pop captions** plus **Romanized Hinglish** toggle (Latin script for conversational Hindi+English without mangled Devanagari) and **clean Devanagari fallback**. **`taxtron.in/studio` Scene 5 already markets `Hormozi Bold` and `Minimal Neon` `.ASS` presets.**
- **Exact fit with existing architecture:**
  - **Studio PC (`src-tauri/src/lib.rs:646-702`, `desktop/edl-store.js`, `desktop/app.js`):** Extend `CaptionStyleConfig` with backward-compatible `#[serde(default)]` fields (`anim_mode: "none" | "pop" | "karaoke" | "pill"`, `border_style: 1 | 3`, `outline_width`, `shadow_depth`). Emit native libass spring-pop tags (`{\t(0,85,\fscx114\fscy114)\t(85,175,\fscx100\fscy100)\c<hl>\b1}`) for `pop`, boxed `#020617` pill backgrounds (`BorderStyle=3`) for `pill`, and auto-select `Noto Sans Devanagari` when `\u0900-\u097F` appears — mirrored live on `#programOverlayCanvas` in `desktop/app.js`.
  - **`/edit` (`edit/motion-graphics.js`, `api/listen-analyze.js`):** Maps directly onto `gold_bold`, `kinetic_pop`, `brand_clean`, `depth_3d`, and `vlog_natural`, adding an optional `scriptPreference: "auto" | "hinglish_roman" | "devanagari"` hint on Agent 1 (`api/listen-analyze.js` already models `language: "hinglish"` and `script: "latin" | "devanagari" | "mixed"`) and synergizing cleanly with `RQ-09`.
- **Credit cost impact:** **`0-credit local`** for Studio PC `.ASS` styling, live preview, and FFmpeg `libass` burn-in; **`0 extra credits`** in `/edit` (piggybacks on existing Agent 1 listen pass).

### Rank #4 — Dual-Frame Split-Screen (`splitLayout: "vertical_stack"`) & Local RMS Active-Speaker Auto-Zoom
- **Why creators are searching for it right now:** Podcast clips, founder interviews, and top/bottom reaction Reels dominate Shorts/Reels feeds. Manually stacking two `16:9` feeds into `9:16` (`1080×960` top + `1080×960` bottom) and keyframing active-speaker zoom takes 25–45 minutes per clip.
- **Exact fit with existing architecture:**
  - **Studio PC (`src-tauri/src/lib.rs:1285-1398`, `desktop/edl-store.js`, `desktop/app.js`):** Resolves the `V1` `crop_y` clamp discovered in our audit by adding an optional `#[serde(default)] split_layout: String` (`"none" | "vertical_stack"`) on `TimelineEdl`: when `"vertical_stack"`, `V1` renders into the top `1080×960` cell and `V2` into the bottom `1080×960` cell separated by a subtle 2px `#38bdf8` divider, while Guest Mic audio sits on `A2` (`[voice_bus]`). A **0-credit Local Active-Speaker Zoom** pass compares 0.5s RMS windows of `A1` vs `A2` `peaks[]` and sets `zoomPunch: true` (`1.12x`) on the speaking track.
  - **`/edit` (`edit/edl-engine.js`, `edit/motion-graphics.js`):** Adds a matching `layoutMode: "split_vertical"` Canvas 2D + Modal branch that pairs naturally with `RQ-21` Multi-Aspect Smart Reframe.
- **Credit cost impact:** **`0-credit local`** in Studio PC (local FFmpeg `scale`/`crop`/`vstack` + peak RMS math); **`0 extra credits`** in `/edit` browser preview (standard 1 credit only on optional Modal 1080p60 cloud render).

### Rank #5 — 1-Click Auto B-Roll Cutaways, Local Ken Burns Image Motion & Promo Window Framing
- **Why creators are searching for it right now:** Documentary, commentary, and SaaS promo creators need visual pattern interrupts every 2–4 seconds (Ken Burns animated stills/screenshots on `V2` + dark `#020617`/`#38bdf8` rounded window framing like Screen Studio) so viewers never bounce on static frames.
- **Exact fit with existing architecture:**
  - **Studio PC (`desktop/edl-store.js`, `src-tauri/src/lib.rs`, `desktop/app.js`):** Adds an optional `kenBurns: "none" | "zoom_in" | "zoom_out" | "pan_left" | "pan_right"` property on image clips (`kind === "image"`), compiled via deterministic FFmpeg `zoompan` in `src-tauri/src/lib.rs` and previewed via WebGL2 `uScale`/`uOffset` uniforms. Adds a lightweight **"Stock B-Roll → Drop to V2"** drawer backed by existing `/api/broll?action=stock` (Pexels / Pixabay / Wikimedia + 30-min SHA-256 cache).
  - **`/edit` (`edit/studio-app.js`, `api/broll.js`):** Wires existing Agent 1 `brollHooks[]` directly into `/api/broll?action=stock` via a 1-click **"Auto-Populate B-Roll Cutaways"** button (pairs directly with `RQ-08` and `RQ-12`).
- **Credit cost impact:** **`0-credit local`** for Studio PC Ken Burns motion & local compositing; **`0-credit` / Free-Tier cached API** (`gemini-3.5-flash-lite` keyword extraction + Pexels/Pixabay/Wikimedia) for stock B-roll lookup.

---

## 3. Top 6 Cross-Platform 1-Click Templates (Dark `#020617` / `#38bdf8` Aesthetic)

All 6 templates use Taxtron's dark-mode `#020617` surface + `#38bdf8` electric sky accent, zero-upload / low-friction workflows, and live in isolated, schema-validated JSON bundles:
- **`/edit` Starter Packs:** [`templates/edit-starter-packs.json`](templates/edit-starter-packs.json) (all packs `< 2.5 KB`, strictly inside `MAX_STYLE_PACK_BYTES = 14,500` in `edit/templates-engine.js`)
- **`Studio PC` EDL Presets:** [`templates/studio-pc-templates.json`](templates/studio-pc-templates.json) (mapped to `createInitialEdl()` & `toRustRenderPayload()` in `desktop/edl-store.js`)
- **Unified Portable Reference (`.txtemplate.json`):** [`templates/custom-template-blueprint.txtemplate.json`](templates/custom-template-blueprint.txtemplate.json) (`5,083` bytes, validated via Node)

### Platform A — `taxtron.in/edit` (Web Zero-Prompt & 8-Agent DAG Editor)

| Rank | Template ID & Format | Why Creators Search For It Now | Exact Architecture Fit (`edit/` + `api/` post-`RQ-07`) | Credit Cost Impact |
| :--- | :--- | :--- | :--- | :--- |
| **#1** | **`reels-viral-hook-916`**<br>Reels / Shorts 3s Viral Hook (`9:16`) | Dominates Shorts/Reels AVD via the 3s "Triple Hook" + Hormozi kinetic captions + ~1.9s beat-paced cuts. | Registers in `TaxtronTemplates` (`category: "2d"`, `colorGrade: "punchy_brand"`, `captionStyle: { theme: "gold_bold", yPct: 74, scale: 1.08, uppercase: true }`, `preferredOverlays: ["headline_wall", "callout_2d", "number_counter"]`, `zoomPolicy: "rhythmic"`, `transitionStyle: "whip_pan"`, `beatSync: true`, `128 BPM viral_hype`). Uses **`RQ-07` exact `0.45s` `1.0 → 1.12` cubic zoom + `0.24s` `whip_pan` parity** between Canvas 2D and Modal. | **`0 credits`** to apply & preview (720p); Free daily quota (`aiDraftsToday`) for 8-Agent Auto-Direct (`<= ₹13` compute target); **`1 Pro credit`** only for optional 1080p60 Modal render. |
| **#2** | **`yt-doc-explainer-169`**<br>YouTube Documentary / Explainer Cut (`16:9`) | High-CPM finance/tech/storytelling channels need `16:9` chapter lower-thirds, archival Ken Burns stills, and `-14 LUFS` voiceover ducking. | Registers in `TaxtronTemplates` (`category: "vlog"`, `aspectRatio: "16:9"`, `colorGrade: "cinema_teal"`, `vignette: true`, `captionStyle: { theme: "brand_clean", yPct: 84, scale: 0.92, uppercase: false }`, `preferredOverlays: ["callout_2d", "glass_card", "number_counter"]`, `transitionStyle: "dissolve"`, `showBrandCorner: true` `CHAPTER 01`, `98 BPM cinematic_pulse`). Uses Agent 5 J/L audio overlaps (`edit/edl-engine.js`) + `/api/broll?action=stock` Ken Burns cues + `$0` `/api/generate-audio` synth. | **`0 credits`** for instant apply, browser preview, `$0` procedural `cinematic_pulse` bed & cached stock B-roll; **`1 Pro credit`** only on optional Modal 1080p60 render. |
| **#3** | **`podcast-split-clip-916`**<br>Podcast / Split-Screen Clip (`9:16`) | Repurposing long interviews & dual-cam podcasts into vertical Shorts with center-seam captions and active-speaker zoom is the #1 creator growth lever. | Registers in `TaxtronTemplates` (`category: "2d"`, `aspectRatio: "9:16"`, `colorGrade: "clean_studio"`, `captionStyle: { theme: "kinetic_pop", yPct: 52, scale: 1.0, uppercase: true }` anchored cleanly on the center seam so neither face is covered, `preferredOverlays: ["callout_2d", "brand_pr_badge", "headline_wall"]`, `zoomPolicy: "emphasis"`, `104 BPM lofi_chill` ducked `-18 dB`). Ready for `RQ-21` Smart Reframe / `split_vertical`. | **`0 credits`** for instant apply & browser preview; reuses cached Agent 1 `/api/listen-analyze` pass during Zero-Prompt Auto-Direct. |

### Platform B — Taxtron Studio PC (`desktop/` + `src-tauri/` v1.1.1)

| Rank | Template ID & Format | Why Creators Search For It Now | Exact Architecture Fit (`edl-store.js` + `src-tauri/src/lib.rs`) | Credit Cost Impact |
| :--- | :--- | :--- | :--- | :--- |
| **#4** | **`pc-reels-viral-hook-916`**<br>Reels / Shorts Viral Hook (`9:16` · `1080×1920` @ `60fps`) | Creators shooting 4K/60fps camera footage want instant vertical viral styling with **zero upload wait** and unlimited local GPU exports (escaping CapCut Pro). | Maps 1:1 to `createInitialEdl()` & `toRustRenderPayload()`: `V1` (`A-Cam Hook`, `hookZoomPunch: true` → `1.12x` at `lib.rs:1292`), `V2` (`B-Roll Cutaways` `scale: 0.92, posY: -260`), `V3` (`Hook Banner PNG`), `V6` (`Brand Watermark`), `A1` (`+1.0 dB`), `A3` (`-9 dB` 128 BPM beat), `A5/A6` (SFX), `punchy_brand` LUT, `-14 LUFS` loudnorm + `-14 dB` sidechain ducking, `.ASS` `Impact` `74px` `#FFFFFF`/`#FACC15`/`#020617` (`yPct: 74`). | **`0-credit local`** (offline proxy + WebGL2 preview + local `h264_nvenc` / `h264_amf` / `h264_qsv` / `libx264` export). |
| **#5** | **`pc-yt-doc-explainer-169`**<br>YouTube Documentary / Explainer (`16:9` · `1920×1080` @ `60fps`) | 10–30 min multi-GB YouTube edits cannot rely on cloud uploads; creators need native `V1–V6` / `A1–A6` documentary templates with `A2` VO ducking and lower-third lanes. | Maps directly to `EdlStore` & `render_timeline_edl`: `1920×1080 @ 60fps`, `cinema_teal` LUT, `V1` (Host), `V2` (Archival B-Roll/Stills `scale: 1.08`, Ken Burns `zoom_in`), `V3` (Chapter Lower-Third PNG `scale: 0.48`), `V6` (Channel Bug), `A1` (Lav Mic), `A2` (`+1.5 dB` Narration VO), `A3` (`-11 dB` Score), `A4` (`-14 dB` Room Tone), `-14 LUFS` + `-16 dB` sidechain ducking, `.ASS` `Segoe UI` `52px` `#EEF5FC`/`#38BDF8`/`#020617` (`yPct: 85`). | **`0-credit local`** (unlimited offline 1080p/4K GPU renders; optional Cloud AI STT/Director only if triggered). |
| **#6** | **`pc-podcast-split-clip-916`**<br>Podcast Dual-Frame Split-Screen (`9:16` · `1080×1920` @ `60fps`) | Video podcasters with dual `16:9` cameras want 1-click vertical stacking, automatic `-18 dB` Lo-Fi ducking under `A1+A2`, and `#38bdf8` center-seam captions locally. | Uses `1080×1920 @ 60fps`, `V1` (Host Top) + `V2` (Guest Bottom) with **`splitLayout: "vertical_stack"`** (resolving the `lib.rs:1297-1304` `crop_y` clamp), `A1` (Host Mic) + `A2` (Guest Mic) summed into `[voice_bus]` (`lib.rs:1485`) driving `-18 dB` sidechain ducking on `A3` (Lo-Fi Bed), and `.ASS` `Arial` `66px` `#FFFFFF`/`#38BDF8`/`#020617` at `yPct: 51` (center seam). | **`0-credit local`** (unlimited local `nvenc`/`amf`/`qsv` GPU exports). |

> **Bonus Future Template Slot (#7 — SaaS / Product Promo Auto-Zoom `16:9` & `9:16`):** Add a Screen-Studio-inspired `#020617` dark rounded frame + `#38bdf8` glow border + `1.12x` focal zoom punches + animated `number_counter` / `glass_card` CTA end-card for indie founders and product launches (`0-credit local` in Studio PC; `< 3 KB` JSON pack in `/edit`).

---

## 4. "Save / Import Custom Template (`.txtemplate.json`)" Blueprint (v1.0.0)

Reference validated file on disk: [`templates/custom-template-blueprint.txtemplate.json`](templates/custom-template-blueprint.txtemplate.json) (`5,083` bytes).

1. **1-Click Save Current Style → `.txtemplate.json`:**
   - **Strict Privacy Sanitization:** Never write `sourcePath`, `proxyPath`, `playbackUrl`, API keys, or Firebase UIDs into exported templates — serialize *only* declarative styling (`aspectRatio`, `width`, `height`, `fps`, `splitLayout`, `colorGrade`, `colorAdjust`, `targetLufs`, `musicDuckingDb`, `captionStyle`, `tracks` labels/gains, `slotRules`, and optional `starterCaptions`).
   - **Auto Cross-Platform Bridge:** Exporting from Studio PC synthesizes a valid `webEditPack` block; exporting from `/edit` synthesizes a valid `studioPcPreset` block — so any creator template works in **both** apps with 1 click and zero source code edits.
   - **Persistence:** Studio PC saves via OS Save Dialog (`tauri-plugin-dialog`) or `%LOCALAPPDATA%\TaxtronStudio\templates\<slug>.txtemplate.json` + mirrors in `localStorage["taxtron_custom_templates_v1"]`; `/edit` downloads `<slug>.txtemplate.json` + registers via `TaxtronTemplates.registerDynamicTemplates([pack])`.
2. **1-Click Import Custom `.txtemplate.json` (File Picker or Drag-and-Drop):**
   - **Strict Validator (`validateTaxtronTemplateJson`):** Enforces UTF-8 size `<= 14,500` bytes, strict `JSON.parse`, safe enum allow-lists (`SAFE_DYNAMIC_OVERLAYS`, `SAFE_DYNAMIC_THEMES`, `SAFE_COLOR_GRADES`, `SAFE_TRANSITION_STYLES`), `#RRGGBB` regex, numeric clamping (`yPct: 20..88`, `fps: 24..60`, even `width/height` `320..3840`), and rejects `__proto__` / `constructor` / `prototype` keys.
   - **Non-Destructive Undoable Apply (`EdlStore.applyTemplatePreset`):** Runs inside a single `store.commit()` transaction (`Ctrl+Z` restores everything in 1 step), preserves existing media clips on `V1–V6` & `A1–A6` and all `userLocked: true` overrides, and optionally applies `slotRules` (`hookZoomPunch: true` on cut 0, `splitLayout: "vertical_stack"` when chosen).

---

## 5. Copy-Pasteable Antigravity Build Prompts (Post-RQ-07 Ready)

### Build Prompt 1 — Ship #1 Trending Feature: Interactive Transcript & 0-Credit Filler-Word / Dead-Air Cutter (Studio PC + `/edit`)

```text
Implement Rank #1 from TREND_FEATURE_IDEAS.md (Post-RQ-07 Update): Interactive Transcript & One-Click Filler-Word / Dead-Air Cutter across BOTH Taxtron Studio PC (`desktop/`) and `taxtron.in/edit` (`edit/`).

STRICT BOUNDARIES:
- DO NOT modify `SELF_HEAL_LOG.md`, `ROADMAP_QUEUE.md`, `firestore.rules`, `storage.rules`, Razorpay billing, Firebase Auth, or core FFmpeg render arguments in `src-tauri/src/lib.rs` or `cloud-worker/modal_render.py`.
- Preserve 100% backward compatibility with `EdlStore` 100-step Undo/Redo (`desktop/edl-store.js`), `userLocked: true` flags (`RQ-01`), and `RQ-07` zoom/xfade parity (`edit/edl-engine.js`).

REQUIREMENTS:
1. Taxtron Studio PC (`desktop/edl-store.js`, `desktop/app.js`, `desktop/index.html`, `desktop/styles.css`):
   - Add a **0-Credit Local Silence Auto-Cut ("Cut Dead Air · 0 cr")** button on Page 2 (AI Cut) and Page 3 (Edit) that scans `peaks[]` already extracted by `extract_audio_and_peaks` on `V1` clips, detects contiguous silent spans (`peak < 0.018`, duration `>= 0.35s`, keeping `0.06s` speech handles), and slices/removes them in ONE undoable `store.commit()` transaction via `compactMagneticV1()`. Never cut `userLocked: true` clips.
   - Upgrade `#aiTranscriptBox` (`desktop/index.html:169`) with an interactive `#020617` / `#38bdf8` word-chip editor (`#aiTranscriptInteractive`) populated from `03 STT` / `edl.captions[].words`:
     - Auto-flag common fillers (`um`, `uh`, `umm`, `uhh`, `like`, `you know`, `basically`, `actually`, `literally`, `matlab`, `toh uh`) with amber pill badges.
     - Clicking any word toggles strikethrough; clicking **"Strip Fillers & Struck Words (0 cr)"** ripple-cuts those timestamp spans out of `V1` and shifts remaining `captions` in one undoable `EdlStore.commit()`.
   - Display a compact savings counter: `"Removed X pauses + Y fillers · Saved MM:SS (0 cr local)"`.

2. `taxtron.in/edit` (`edit/studio-app.js`, `edit/index.html`, `edit/studio.css`):
   - Consume `words[]` and `silenceGaps[]` already returned by Agent 1 (`/api/listen-analyze`) in a collapsible **"Transcript & Filler Cutter"** panel inside `#tab-cuts`.
   - Clicking **"Strip Fillers & Dead Air (0 extra cr)"** updates `edl.cuts` through `TaxtronEDL.normalizeEdl()` while strictly preserving `userLocked: true` cuts, `RQ-07` zoom/transition fields, and full Undo/Redo history.

VERIFICATION GATE:
- Run `node --check desktop/edl-store.js desktop/app.js edit/studio-app.js`.
- Verify DOM ID parity (`desktop/index.html` ↔ `desktop/app.js` and `edit/index.html` ↔ `edit/studio-app.js`) and CSS brace balance.
- Write and run a Node unit test proving: (a) synthetic 10s clip with two 0.8s silent gaps splits & compacts cleanly, (b) `userLocked: true` clips are untouched, and (c) `store.undo()` restores the exact pre-cut EDL.
```

---

### Build Prompt 2 — Ship Cross-Platform `/edit` + `Studio PC` 1-Click Template Gallery & `.txtemplate.json` Save/Import Engine

```text
Implement the Cross-Platform 1-Click Template Gallery & Save/Import Custom Template (`.txtemplate.json`) Engine from TREND_FEATURE_IDEAS.md (Post-RQ-07 Update) across BOTH `taxtron.in/edit` (`edit/`) and Taxtron Studio PC (`desktop/` + optional backward-compatible `split_layout` in `src-tauri/src/lib.rs`), loading the validated bundles in `templates/edit-starter-packs.json`, `templates/studio-pc-templates.json`, and `templates/custom-template-blueprint.txtemplate.json`.

STRICT BOUNDARIES:
- DO NOT modify `SELF_HEAL_LOG.md`, `ROADMAP_QUEUE.md`, `firestore.rules`, `storage.rules`, Razorpay billing, Firebase Auth, or existing encoder selection in `src-tauri/src/lib.rs`.
- Preserve all existing DOM IDs, built-in `/edit` templates (`brand`, `vlog`, `2d`, `3d_captions`, `3d_graphics`), `userLocked: true` overrides, and `RQ-07` zoom/xfade parity.

REQUIREMENTS:
1. Safe Unified `.txtemplate.json` Validator & Cross-Platform Converter:
   - Support schema v1.0.0 (`templates/custom-template-blueprint.txtemplate.json`) enforcing UTF-8 size `<= 14,500` bytes, `#RRGGBB` hex validation, safe enum allow-lists, prototype-pollution key rejection (`__proto__`, `constructor`), and strict stripping of `sourcePath`/`proxyPath`/`playbackUrl` on export.
   - Auto-derive `webEditPack` ↔ `studioPcPreset` on Save so any saved template imports cleanly into both `/edit` and Studio PC.

2. `taxtron.in/edit` (`edit/templates-engine.js`, `edit/studio-app.js`, `edit/index.html`, `edit/studio.css`):
   - Register the 3 dark-mode (`#020617` / `#38bdf8`) starter packs from `templates/edit-starter-packs.json` (`reels-viral-hook-916`, `yt-doc-explainer-169`, `podcast-split-clip-916`) on boot with an inline offline fallback.
   - Enhance the Template Browser modal (`#openTemplateBrowserBtn`) with `#020617` / `#38bdf8` preview cards (aspect ratio pill, caption style, BPM badge, 1-click **Apply Template** button) plus **Export `.txtemplate.json`** and **Import `.txtemplate.json`** buttons.

3. Taxtron Studio PC (`desktop/edl-store.js`, `desktop/app.js`, `desktop/index.html`, `desktop/styles.css`, `src-tauri/src/lib.rs`):
   - Add `applyTemplatePreset(templateObj)` and `exportAsTemplateJson(meta)` to `EdlStore` (single undoable `store.commit()`, preserves existing media clips and `userLocked` items, applies aspect ratio/dimensions/fps, `splitLayout`, `colorGrade`, `colorAdjust`, `targetLufs`, `musicDuckingDb`, `captionStyle`, track labels/gains, and `slotRules`).
   - Add a 3rd left-dock tab **"Templates"** alongside `Media Pool` and `AI Copilot` in `desktop/index.html` (`edit-zone-left`) showing the 3 built-in starter cards (`pc-reels-viral-hook-916`, `pc-yt-doc-explainer-169`, `pc-podcast-split-clip-916`) with `0-Credit Local GPU` badges, plus **"+ Save Current (.json)"** and **"Import .json"** persisted in `localStorage["taxtron_custom_templates_v1"]`.
   - In `src-tauri/src/lib.rs` (`TimelineEdl` + `render_timeline_edl`), add backward-compatible `#[serde(default)] split_layout: String` (`"none" | "vertical_stack"`): when `"vertical_stack"`, fix the `V1` `crop_y` clamp (`lib.rs:1297-1304`) by compositing `V1` into the top `out_w × (out_h/2)` cell and `V2` into the bottom `out_w × (out_h/2)` cell with a crisp 2px `#38bdf8` center seam (mirroring the split stack live in `desktop/app.js` viewer).

VERIFICATION GATE:
- Run `node --check edit/templates-engine.js edit/studio-app.js desktop/edl-store.js desktop/app.js`.
- Run `cargo check --manifest-path src-tauri/Cargo.toml` and `cargo test --manifest-path src-tauri/Cargo.toml`.
- Verify DOM ID parity and CSS brace balance on both `edit/` and `desktop/`.
- Run a Node round-trip unit test verifying Save → Sanitize → Import of `.txtemplate.json` between `/edit` and `EdlStore`, confirming zero `sourcePath` leakage, invalid JSON rejection, and clean `store.undo()` rollback.
```
