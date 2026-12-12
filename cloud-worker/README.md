# Taxtron Cloud Render Worker (Modal + Firebase Storage + GitHub Actions)

This worker powers **Cloud 1080p 60fps H.264/AAC WhatsApp-compatible Pro Exports** for `taxtron.in/edit` (the old `Single Pro Export ₹50` / `Creator Pack ₹199` purchases are no longer sold since 2.12.0; earlier ones still verify), using your existing **`taxtron-ai` Firebase Storage & Firestore** project and **automatic GitHub Actions deployment** — **100% configurable from your browser (no terminal required)**.

> **Zero-Downtime Hybrid Fallback:** Until `MODAL_WEBHOOK_URL` is added to Vercel, `taxtron.in/edit` automatically falls back to its built-in client-side WebCodecs/MediaRecorder H.264/AAC MP4 renderer.

---

## Browser-Only Setup Guide (4 Quick Steps)

### Step 1 — Enable Firebase Storage & Paste `storage.rules`
1. Open **Firebase Console → `taxtron-ai` → Build → Storage → Get Started** (production mode).
2. Note your exact bucket name shown at the top of Storage (e.g., `taxtron-ai.firebasestorage.app` or `taxtron-ai.appspot.com`).
3. Open **Storage → Rules**, paste the contents of [`storage.rules`](../storage.rules) from this repo, and click **Publish**.
4. Open **Project Settings → Service accounts → Generate new private key** to download the Firebase Admin JSON file.

---

### Step 2 — Create Modal Secret (`taxtron-render-secrets`)
1. Open [modal.com](https://modal.com) → **Secrets → Create new secret → Custom**.
2. Name the secret exactly: **`taxtron-render-secrets`**
3. Add these environment variables inside the secret:

| Key | Value |
| --- | --- |
| `FIREBASE_SERVICE_ACCOUNT` | Paste the **entire contents** of the Firebase Admin JSON file you downloaded in Step 1 |
| `FIREBASE_STORAGE_BUCKET` | `taxtron-ai.firebasestorage.app` *(or `taxtron-ai.appspot.com` — match your Firebase Storage bucket)* |
| `GEMINI_API_KEY` | *(Optional, recommended)* Enables post-render Gemini Multimodal frame QA cross-checking |
| `MODAL_WEBHOOK_SECRET` | *(Optional, recommended)* Any random strong string (must match Vercel if set) |

---

### Step 3 — Add GitHub Secrets for Automatic Modal Deploy
1. In [modal.com](https://modal.com) → **Settings → API Tokens → New Token**, copy your `Token ID` and `Token Secret`.
2. In your GitHub repo (**Settings → Secrets and variables → Actions → New repository secret**), add:
   - `MODAL_TOKEN_ID`
   - `MODAL_TOKEN_SECRET`
3. Open the **Actions** tab in GitHub → **Deploy Modal Cloud Worker** → click **Run workflow** (from now on, any push to `main` touching `cloud-worker/**` auto-deploys Modal automatically!).
4. Open the completed workflow log (or Modal Dashboard → Apps → `taxtron-cloud-render`) and copy the live **`trigger_render`** HTTPS URL.

---

### Step 4 — Add Environment Variables in Vercel (`project-0wxuy`)
In **Vercel → Project Settings → Environment Variables**, add:

| Variable | Purpose |
| --- | --- |
| `GEMINI_API_KEY` | Gemini Free Tier AI Director (`gemini-3.8-flash` / `gemini-3.5-flash-lite` / `gemini-3.1-flash-lite`), B-roll keywording & 6-frame contact-sheet QA |
| `SARVAM_API_KEY` | On-demand Indian-language AI voiceovers (Hindi, Marathi, Tamil, Telugu, Bengali, Gujarati, etc.) via `/api/generate-audio` |
| `MODAL_WEBHOOK_URL` | Your live `trigger_render` HTTPS URL from Modal (enables T4 GPU Cloud 1080p 60fps Pro mode) |
| `MODAL_BROLL_WEBHOOK_URL` | *(Optional)* Live `generate_pro_broll_image` Modal URL for Pro-credit SDXL-Turbo / FLUX.1-schnell B-Roll (auto-derived from `MODAL_WEBHOOK_URL` if omitted) |
| `MODAL_TTS_WEBHOOK_URL` | *(Optional)* Live `generate_edge_tts` Modal URL for `$0` neural English voiceovers (auto-derived from `MODAL_WEBHOOK_URL` if omitted) |
| `PEXELS_API_KEY` | *(Optional, free tier)* High-res free stock photos for `/api/stock-broll` (falls back automatically to Wikimedia Commons with zero keys) |
| `PIXABAY_API_KEY` | *(Optional, free tier)* Secondary free stock photo source for `/api/stock-broll` |
| `FIREBASE_STORAGE_BUCKET` | `taxtron-ai.firebasestorage.app` *(or `taxtron-ai.appspot.com`)* |
| `FIREBASE_SERVICE_ACCOUNT` | *(Optional)* Same Firebase Admin JSON if needed by future server routes |
| `MODAL_WEBHOOK_SECRET` | *(Optional)* Must match the value in Modal `taxtron-render-secrets` |
| `RAZORPAY_KEY_ID` | Razorpay Key ID (AI plans and AI balance; old ₹50 / ₹199 packs are retired) |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret |

Redeploy Vercel once after saving env vars.

---

## Zero-Bleed Sustainable Pipeline Architecture

- **Zero Idle Cost (`$0/month` idle):** Every Modal function enforces `min_containers=0`, `scaledown_window=30`, and `timeout=180`, scaling immediately to zero after a job finishes. Pre-cached Whisper & SDXL-Turbo/FLUX weights persist on Modal Volume `taxtron-model-cache` (`/cache/models`) for fast cold starts.
- **Uncompromised Paid 1080p 60fps Quality:** Paid Pro exports (max 3 min / 150 MB per 1 Pro credit) render on Modal **`gpu="T4"`** (`$0.59/hr`, billed per second) with `h264_nvenc` (high-bitrate 1080p 60fps + 48kHz 192k AAC normalized to **`-14 LUFS`** via `loudnorm`, automatic `libx264` fallback), `faster-whisper` word-level timing, `librosa` beat-onset snapping, procedural `$0` beat/riser synth + `sidechaincompress` auto-ducking, multi-layer Image/Logo/B-Roll compositing (X/Y, scale, opacity, rounded corners, drop shadow, Ken Burns/parallax), LUT/vignette/motion-blur/35mm film grain grading, `xfade` / `shake` transitions, Devanagari + Latin ASS/libass kinetic subtitles (`Lohit Devanagari` / `Noto Sans`), and cubic-bezier motion FX. Non-GPU jobs route to the lightweight CPU `libx264` worker (`render_video_job_cpu`).
- **Paid Quality Isolation & Auto-Refund:** Post-render verification runs strict `ffprobe` checks (exact `1080p`/`60fps`/`h264`/`aac`/audio-stream/A-V sync) plus a single **6-frame 3×2 contact sheet** reviewed by Free Tier **`gemini-3.5-flash-lite`** (isolated from Gemini free-tier quota errors so paid renders never fail due to free-tier 429s). Auto-retries up to 1 time on defect, and automatically refunds any pre-deducted Firestore Pro credit on fatal error.
- **Multilingual Voiceovers & Dual-Mode B-Roll:** Free users get `$0` Instant Stock B-Roll (`/api/stock-broll` with single & multi-scene auto-place), `$0` Edge-TTS Neural English voiceovers (`generate_edge_tts`), and on-demand Sarvam AI Hindi/Indian voiceovers. Paid Pro credit holders can invoke `generate_pro_broll_image` on Modal T4 (`stabilityai/sdxl-turbo` default or `BROLL_MODEL_ID=black-forest-labs/FLUX.1-schnell`).
- **Zero Storage Bloat (7-Day Auto-Expiry):** Raw `edit-uploads/` are deleted immediately after render finishes. `cleanup_temp_uploads` runs every 6 hours on Modal to purge abandoned `edit-uploads/` > 24 hours AND auto-expire `edit-renders/` and `edit-assets/` older than 7 days.


