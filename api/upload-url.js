import crypto from "node:crypto";
import { setCors } from "./_lib/cors.js";
import { resolveVerifiedUid } from "./_lib/firebase-admin.js";
import { handleAccount } from "./_lib/account.js";
import { handleProof } from "./_lib/proof.js";

const DEFAULT_FIREBASE_BUCKET = "taxtron-ai.firebasestorage.app";

function getFirebaseStorageBucket() {
  return (process.env.FIREBASE_STORAGE_BUCKET || DEFAULT_FIREBASE_BUCKET).trim().replace(/^gs:\/\//, "").replace(/\/+$/, "");
}

/**
 * Resolve Firebase Storage upload targets (`edit-uploads/{uid}/{jobId}/input.mp4`)
 * for Taxtron AI Video Studio. Frontend uploads directly via Firebase Storage Web SDK.
 * Gracefully falls back to local browser MP4 export when MODAL_WEBHOOK_URL is unset.
 */
export default async function handler(req, res) {
  setCors(req, res);

  // /api/proof (Belvoid Proof: sealed live recordings) shares this function too.
  if (req.query?.mode === "proof" || String(req.url || "").startsWith("/api/proof")) return handleProof(req, res);
  if (req.method === "OPTIONS") return res.status(200).end();
  // /api/account (data export + account deletion) shares this function to stay under the Vercel cap.
  if (req.query?.mode === "account" || String(req.url || "").startsWith("/api/account")) return handleAccount(req, res);
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const modalWebhookUrl = (process.env.MODAL_WEBHOOK_URL || "").trim();
    const bucket = getFirebaseStorageBucket();

    if (!modalWebhookUrl) {
      return res.status(200).json({
        cloudConfigured: false,
        fallback: "browser",
        reason: "MODAL_WEBHOOK_URL is not configured yet; falling back to local browser MP4 export."
      });
    }

    const { userId = "guest", jobId = "", files = [] } = req.body || {};
    // Prefer the verified sign-in so paths always point into the caller's own folder.
    const verified = await resolveVerifiedUid(req).catch(() => ({ uid: "" }));
    const safeUid = String(verified.uid || userId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 128) || "guest";
    const safeJobId =
      String(jobId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) ||
      `job_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;

    if (!Array.isArray(files) || files.length === 0) {
      return res.status(400).json({ error: "Provide at least one clip in `files` to prepare Firebase Storage upload paths." });
    }

    const MAX_CLIP_BYTES = 150 * 1024 * 1024;
    const clippedFiles = files.slice(0, 20);
    for (const f of clippedFiles) {
      const sz = Number(f?.sizeBytes || f?.size || 0);
      if (sz > MAX_CLIP_BYTES) {
        return res.status(413).json({
          error: `Clip "${String(f?.fileName || "video").slice(0, 60)}" exceeds the 150 MB limit per 1 Pro export credit.`
        });
      }
    }

    const uploads = clippedFiles.map((f, idx) => {
      const clipId = String(f.clipId || `clip_${idx + 1}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32);
      const rawName = String(f.fileName || "input.mp4");
      const extMatch = rawName.match(/\.(mp4|mov|webm|mkv|m4v)$/i);
      const ext = extMatch ? extMatch[1].toLowerCase() : "mp4";
      const contentType = String(f.contentType || "video/mp4").split(";")[0].trim() || "video/mp4";

      // Single-clip standard path: edit-uploads/{uid}/{jobId}/input.mp4
      const filePart = clippedFiles.length === 1 ? `input.${ext}` : `input_${clipId}.${ext}`;
      const storagePath = `edit-uploads/${safeUid}/${safeJobId}/${filePart}`;

      return {
        clipId,
        storagePath,
        bucket,
        contentType
      };
    });

    return res.status(200).json({
      cloudConfigured: true,
      storageMode: "firebase",
      bucket,
      jobId: safeJobId,
      outputPath: `edit-renders/${safeUid}/${safeJobId}/output.mp4`,
      uploads
    });
  } catch (err) {
    console.error("[upload-url] Error:", err);
    return res.status(500).json({ error: "Failed to prepare cloud upload. Please try again." });
  }
}
