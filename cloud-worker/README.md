# Taxtron Cloud Render Worker (Modal + Cloudflare R2)

This worker powers **1080p 60fps H.264/AAC WhatsApp-compatible Cloud Exports** for `taxtron.in/edit` (`Single Pro Export ₹50` and `Creator Pack ₹199`), with automatic **Whisper** word-level transcription, **Chromium HTML5 Canvas** transparent motion graphics (2D/3D captions, Brand PR badges, ₹ counters), automated 5-checkpoint visual self-review/repair, **Cloudflare R2** delivery, and 24-hour temporary upload cleanup.

> **Graceful Hybrid Fallback:** Until these environment variables are configured in Vercel + Modal, `taxtron.in/edit` automatically falls back to its built-in client-side WebCodecs/MediaRecorder H.264/AAC MP4 renderer with zero broken flows.

---

## 1. Required Environment Variables

### A. Vercel Project (`https://project-0wxuy.vercel.app`)
Add these in **Vercel → Project Settings → Environment Variables**:

| Variable | Purpose |
| --- | --- |
| `MODAL_WEBHOOK_URL` | Public HTTPS URL printed after running `modal deploy cloud-worker/modal_render.py` (`trigger_render` endpoint) |
| `MODAL_WEBHOOK_SECRET` | *(Recommended)* Shared random secret verified by both Modal and `/api/render-status` |
| `R2_ACCOUNT_ID` | Cloudflare Account ID (32-char hex) |
| `R2_ACCESS_KEY_ID` | Cloudflare R2 S3 API Access Key ID |
| `R2_SECRET_ACCESS_KEY` | Cloudflare R2 S3 API Secret Access Key |
| `R2_BUCKET_NAME` | Cloudflare R2 bucket name (e.g., `taxtron-studio-media`) |
| `R2_PUBLIC_URL` | Public R2 custom domain or `https://pub-xxxx.r2.dev` URL (no trailing slash) |
| `RAZORPAY_KEY_ID` | Live/Test Razorpay Key ID (for `₹50` / `₹199` orders) |
| `RAZORPAY_KEY_SECRET` | Live/Test Razorpay Key Secret |

### B. Modal Secret (`taxtron-render-secrets`)
Create the Modal secret once from your terminal:

```bash
modal secret create taxtron-render-secrets \
  R2_ACCOUNT_ID="your_r2_account_id" \
  R2_ACCESS_KEY_ID="your_r2_access_key_id" \
  R2_SECRET_ACCESS_KEY="your_r2_secret_access_key" \
  R2_BUCKET_NAME="taxtron-studio-media" \
  R2_PUBLIC_URL="https://media.taxtron.in" \
  MODAL_WEBHOOK_SECRET="choose-a-strong-random-secret"
```

---

## 2. Cloudflare R2 Bucket CORS Policy

In **Cloudflare Dashboard → R2 → your bucket → Settings → CORS Policy**, add:

```json
[
  {
    "AllowedOrigins": [
      "https://taxtron.in",
      "https://www.taxtron.in",
      "http://localhost:3000"
    ],
    "AllowedMethods": ["PUT", "GET", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag", "Content-Length", "Content-Type"],
    "MaxAgeSeconds": 3600
  }
]
```

---

## 3. Deploy the Cloud Worker (One Command)

```bash
pip install modal
modal setup
modal deploy cloud-worker/modal_render.py
```

Copy the printed `trigger_render` HTTPS endpoint URL into `MODAL_WEBHOOK_URL` on Vercel and redeploy Vercel.

---

## 4. Pipeline Architecture

1. **Direct Upload (`/api/upload-url`):** Browser requests AWS SigV4 presigned `PUT` URLs and uploads source clips directly to R2 `uploads/{uid}/{jobId}/{clipId}.mp4` (never hitting Vercel's 4.5MB body limit).
2. **Orchestration (`/api/cloud-render`):** Vercel initializes job state (`uploading` → `transcribing` → `directing_and_reviewing` → `rendering` → `ready`) and dispatches to `MODAL_WEBHOOK_URL`.
3. **Cloud Render (`modal_render.py`):** Downloads clips from R2 → runs `faster-whisper` word-level timing if captions need alignment → renders transparent Chromium HTML5 Canvas overlays → composites via FFmpeg (`libx264 high@4.1 yuv420p 60fps +faststart`, `aac 48kHz 192k`) → runs 5-checkpoint visual self-review (auto-repairs up to 2 passes) → uploads final MP4 to R2 `exports/{uid}/{jobId}.mp4`.
4. **Status & Credit Safety (`/api/render-status` + `/edit`):** Client polls progress and verifies `status === "ready"` plus playable MP4 metadata before deducting a single paid credit.
5. **Automatic Cleanup:** `cleanup_temp_uploads` runs every 6 hours on Modal and deletes raw files in `uploads/` older than 24 hours.
