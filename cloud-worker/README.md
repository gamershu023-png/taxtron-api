# Taxtron Cloud Render Worker (Modal + Firebase Storage + GitHub Actions)

This worker powers **Cloud 1080p 60fps H.264/AAC WhatsApp-compatible Pro Exports** for `taxtron.in/edit` (`Single Pro Export ₹50` and `Creator Pack ₹199`), using your existing **`taxtron-ai` Firebase Storage & Firestore** project and **automatic GitHub Actions deployment** — **100% configurable from your browser (no terminal required)**.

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
| `GEMINI_API_KEY` | AI Director (`gemini-3.8-flash` / `gemini-4-argon`), Lyria music, Gemini TTS & Gemini B-roll image generation |
| `SARVAM_API_KEY` | Indian-language AI voiceovers (Hindi, Marathi, Tamil, Telugu, Bengali, Gujarati, etc.) via `/api/generate-audio` |
| `MODAL_WEBHOOK_URL` | Your live `trigger_render` HTTPS URL from Modal (enables L4 GPU Cloud 1080p 60fps mode) |
| `FIREBASE_STORAGE_BUCKET` | `taxtron-ai.firebasestorage.app` *(or `taxtron-ai.appspot.com`)* |
| `FIREBASE_SERVICE_ACCOUNT` | *(Optional)* Same Firebase Admin JSON if needed by future server routes |
| `MODAL_WEBHOOK_SECRET` | *(Optional)* Must match the value in Modal `taxtron-render-secrets` |
| `RAZORPAY_KEY_ID` | Razorpay Key ID (for `₹50` / `₹199` Pro credit packs) |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret |

Redeploy Vercel once after saving env vars.

---

## Pipeline Architecture

1. **Direct Firebase Storage Upload (`/edit` + `/api/upload-url`):** Authenticated browser uploads raw clip(s) directly via Firebase Storage Web SDK to `edit-uploads/{uid}/{jobId}/input.mp4` (max 150 MB video) and AI creative assets (music, voiceovers, B-roll images) to `edit-assets/{uid}/` (max 30 MB).
2. **Orchestration (`/api/cloud-render`):** Vercel dispatches the EDL + Firebase Storage path(s) + LUT grade + beat-sync + AI audio/B-roll tracks to `MODAL_WEBHOOK_URL`.
3. **GPU Cloud Render (`modal_render.py` on Modal `L4` GPU):** Downloads from Firebase Storage → runs `faster-whisper` word-level timing + `librosa` beat-onset snapping → composites Ken Burns B-roll, LUT color grading, `xfade` transitions, word-by-word `ASS/libass` kinetic subtitles, cubic-bezier Chromium motion FX, and FFmpeg `sidechaincompress` audio ducking via **`h264_nvenc`** (with automatic CPU `libx264` fallback) → runs **ffprobe A/V sync + 5-frame luminance + Gemini Multimodal QA** (up to 2 auto-repair retries) → uploads verified 1080p 60fps MP4 to `edit-renders/{uid}/{jobId}/output.mp4` → deletes temporary `edit-uploads/` immediately → updates Firestore `edit_jobs/{jobId}` (`status: "ready"`, `downloadUrl`, `qaReport`) & increments `edit_templates` telemetry.
4. **Live Sync & Credit Safety:** `/edit` listens live to `edit_jobs/{jobId}` (plus `/api/render-status`), validates the playable MP4 URL, and deducts 1 Pro credit **only** when `status === "ready"` and playback metadata passes.
5. **Orphan Safety Cleanup:** `cleanup_temp_uploads` runs every 6 hours on Modal to purge any abandoned files in `edit-uploads/` older than 24 hours.
