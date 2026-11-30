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
| `MODAL_WEBHOOK_URL` | Your live `trigger_render` HTTPS URL from Modal (enables Cloud 1080p 60fps mode) |
| `FIREBASE_STORAGE_BUCKET` | `taxtron-ai.firebasestorage.app` *(or `taxtron-ai.appspot.com`)* |
| `FIREBASE_SERVICE_ACCOUNT` | *(Optional)* Same Firebase Admin JSON if needed by future server routes |
| `MODAL_WEBHOOK_SECRET` | *(Optional)* Must match the value in Modal `taxtron-render-secrets` |
| `RAZORPAY_KEY_ID` | Razorpay Key ID (for `₹50` / `₹199` Pro credit packs) |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret |

Redeploy Vercel once after saving env vars.

---

## Pipeline Architecture

1. **Direct Firebase Storage Upload (`/edit` + `/api/upload-url`):** Authenticated browser uploads raw clip(s) directly via Firebase Storage Web SDK to `edit-uploads/{uid}/{jobId}/input.mp4` (max 150 MB video, bypassing Vercel's 4.5 MB body limit).
2. **Orchestration (`/api/cloud-render`):** Vercel dispatches the EDL + Firebase Storage path(s) to `MODAL_WEBHOOK_URL`.
3. **Cloud Render (`modal_render.py`):** Modal worker downloads from Firebase Storage → runs `faster-whisper` word-level timing if needed → renders transparent Chromium HTML5 Canvas overlays → composites 1080p 60fps H.264 (`yuv420p`, `+faststart`) + 48kHz AAC MP4 via FFmpeg → runs 5-frame visual self-review (auto-repairs up to 2 passes) → uploads final MP4 to `edit-renders/{uid}/{jobId}/output.mp4` → deletes temporary `edit-uploads/{uid}/{jobId}/input.mp4` immediately → updates Firestore `edit_jobs/{jobId}` (`status: "ready"`, `downloadUrl`).
4. **Live Sync & Credit Safety:** `/edit` listens live to `edit_jobs/{jobId}` (plus `/api/render-status`), validates the playable MP4 URL, and deducts 1 Pro credit **only** when `status === "ready"` and playback metadata passes.
5. **Orphan Safety Cleanup:** `cleanup_temp_uploads` runs every 6 hours on Modal to purge any abandoned files in `edit-uploads/` older than 24 hours.
