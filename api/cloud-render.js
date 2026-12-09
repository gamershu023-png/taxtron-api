import crypto from "node:crypto";
import { upsertJobState } from "./render-status.js";
import { setCors } from "./_lib/cors.js";

const DEFAULT_FIREBASE_BUCKET = "taxtron-ai.firebasestorage.app";

export const config = {
  maxDuration: 30
};

export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const modalWebhookUrl = (process.env.MODAL_WEBHOOK_URL || "").trim();
    const storageBucket = (process.env.FIREBASE_STORAGE_BUCKET || DEFAULT_FIREBASE_BUCKET)
      .trim()
      .replace(/^gs:\/\//, "")
      .replace(/\/+$/, "");

    if (!modalWebhookUrl) {
      return res.status(200).json({
        cloudConfigured: false,
        fallback: "browser",
        reason: "MODAL_WEBHOOK_URL is not configured yet; using local browser H.264/AAC MP4 renderer."
      });
    }

    const {
      jobId: rawJobId = "",
      userId = "guest",
      projectTitle = "Taxtron Reel",
      edl = null,
      captionOptions = {},
      aspectRatio = "9:16",
      quality = "1080p",
      fps = 60,
      watermark = false,
      inputPaths = {},
      inputUrls = {},
      storageBucket: clientBucket = "",
      musicUrl = "",
      voiceoverUrl = "",
      brollAssets = [],
      colorGrade = "none",
      beatSync = true,
      musicDuckingDb = -14,
      templateId = "",
      enableGeminiQa = true
    } = req.body || {};

    if (!edl || !Array.isArray(edl.cuts) || edl.cuts.length === 0) {
      return res.status(400).json({ error: "Valid EDL with at least one cut is required for cloud rendering." });
    }

    // Margin protection: max 3 minutes (180s) for Web Cloud fallback renders (PC local exports have no limit)
    const computedDuration = edl.cuts.reduce(
      (sum, c) => sum + Math.max(0, (Number(c?.endSec) || 0) - (Number(c?.startSec) || 0)),
      0
    );
    const effectiveDuration = Math.max(Number(edl.totalDuration) || 0, computedDuration);
    if (effectiveDuration > 180.5) {
      return res.status(400).json({
        error: `Timeline duration (${Math.round(effectiveDuration)}s) exceeds the 3-minute (180s) Web Cloud render cap. Download Belvoid Studio (v2.1.0) for unlimited 0-credit local 4K exports with no duration cap.`
      });
    }

    const jobId =
      String(rawJobId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) ||
      `job_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;
    const safeUid = String(userId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64) || "guest";

    const hostHeader = req.headers["x-forwarded-host"] || req.headers.host || "project-0wxuy.vercel.app";
    const proto = req.headers["x-forwarded-proto"] || "https";
    const callbackUrl = `${proto}://${hostHeader}/api/render-status`;

    const initialJob = upsertJobState(jobId, {
      jobId,
      userId: safeUid,
      projectTitle: String(projectTitle).slice(0, 80),
      status: "transcribing",
      stage: "transcribing",
      progress: 15,
      message: "Dispatched to Taxtron Cloud GPU worker (Whisper + Beat-Sync + NVENC 1080p 60fps)...",
      quality,
      fps: Number(fps) || 60,
      aspectRatio,
      mode: "cloud",
      downloadUrl: null,
      outputUrl: null,
      error: null
    });

    const webhookHeaders = { "Content-Type": "application/json" };
    if (process.env.MODAL_WEBHOOK_SECRET) {
      webhookHeaders["X-Taxtron-Webhook-Secret"] = process.env.MODAL_WEBHOOK_SECRET;
    }

    const resolvedBucket = String(clientBucket || storageBucket).trim().replace(/^gs:\/\//, "").replace(/\/+$/, "");

    const cleanBroll = Array.isArray(brollAssets)
      ? brollAssets.slice(0, 12).map((b) => ({
          url: String(b?.url || "").slice(0, 600),
          storagePath: String(b?.storagePath || "").slice(0, 220),
          layerMode: b?.layerMode === "overlay" ? "overlay" : "fullscreen",
          xPct: Math.max(5, Math.min(95, Number(b?.xPct) || 50)),
          yPct: Math.max(5, Math.min(95, Number(b?.yPct) || 50)),
          scale: Math.max(0.12, Math.min(1.0, Number(b?.scale) || (b?.layerMode === "overlay" ? 0.34 : 1.0))),
          blendMode: ["normal", "screen", "multiply", "overlay"].includes(String(b?.blendMode || ""))
            ? String(b.blendMode)
            : "normal",
          borderRadius: Math.max(0, Math.min(48, Number(b?.borderRadius) || 0)),
          shadow: Boolean(b?.shadow),
          startSec: Math.max(0, Number(b?.startSec) || 0),
          endSec: Math.max(0.5, Number(b?.endSec) || 3),
          kenBurns: String(b?.kenBurns || "zoom_in").slice(0, 24),
          opacity: Math.max(0.15, Math.min(1, Number(b?.opacity) || 1))
        }))
      : [];

    const dispatchPayload = {
      jobId,
      userId: safeUid,
      projectTitle: String(projectTitle).slice(0, 80),
      edl,
      captionOptions,
      aspectRatio,
      quality,
      fps: Number(fps) || 60,
      watermark: Boolean(watermark),
      storageBucket: resolvedBucket,
      inputPaths,
      inputUrls,
      outputPath: `edit-renders/${safeUid}/${jobId}/output.mp4`,
      musicUrl: String(musicUrl || "").slice(0, 600),
      voiceoverUrl: String(voiceoverUrl || "").slice(0, 600),
      brollAssets: cleanBroll,
      colorGrade: String(colorGrade || edl?.colorGrade || "none").slice(0, 32),
      vignette: Boolean(req.body?.vignette ?? edl?.vignette),
      motionBlur: Boolean(req.body?.motionBlur ?? edl?.motionBlur),
      beatSync: Boolean(beatSync),
      musicDuckingDb: Math.max(-24, Math.min(-4, Number(musicDuckingDb) || -14)),
      useProceduralMusic: Boolean(req.body?.useProceduralMusic),
      musicBpm: Math.max(90, Math.min(140, Number(req.body?.musicBpm) || 118)),
      musicMood: String(req.body?.musicMood || "modern_upbeat").slice(0, 32),
      templateId: String(templateId || edl?.activeCloudTemplateId || edl?.templateId || "").slice(0, 60),
      enableGeminiQa: Boolean(enableGeminiQa),
      creditPreDeducted: Boolean(req.body?.creditPreDeducted),
      callbackUrl,
      webhookSecret: process.env.MODAL_WEBHOOK_SECRET || ""
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);
    let modalRes;
    try {
      modalRes = await fetch(modalWebhookUrl, {
        method: "POST",
        headers: webhookHeaders,
        signal: controller.signal,
        body: JSON.stringify(dispatchPayload)
      });
    } finally {
      clearTimeout(timeoutId);
    }

    const modalData = await modalRes.json().catch(() => ({}));
    if (!modalRes.ok || modalData.ok === false) {
      upsertJobState(jobId, {
        status: "failed",
        stage: "failed",
        progress: 0,
        error: modalData.error || `Modal worker rejected job (HTTP ${modalRes.status}).`
      });
      return res.status(200).json({
        cloudConfigured: false,
        fallback: "browser",
        reason: modalData.error || `Cloud worker unavailable (HTTP ${modalRes.status}); falling back to browser renderer.`
      });
    }

    return res.status(200).json({
      cloudConfigured: true,
      jobId,
      status: modalData.status || initialJob.status,
      stage: modalData.stage || initialJob.stage,
      progress: Number(modalData.progress) || 15,
      message: modalData.message || initialJob.message,
      modalCallId: modalData.callId || null,
      // Clip settings this cloud worker understands (older workers send none and ignore them).
      workerFeatures: Array.isArray(modalData.features) ? modalData.features.map(String).slice(0, 20) : []
    });
  } catch (err) {
    console.error("[cloud-render] Error:", err);
    return res.status(200).json({
      cloudConfigured: false,
      fallback: "browser",
      reason: "Cloud render worker unreachable; seamlessly falling back to browser MP4 renderer."
    });
  }
}
