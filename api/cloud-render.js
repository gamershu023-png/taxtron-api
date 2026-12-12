import crypto from "node:crypto";
import { upsertJobState } from "./render-status.js";
import { setCors } from "./_lib/cors.js";
import { resolveVerifiedUid } from "./_lib/firebase-admin.js";
import { enforceRateLimit, isSafeFetchUrl } from "./_lib/security.js";

const CALLBACK_HOSTS = /^(([a-z0-9-]+\.)?belvoid\.com|([a-z0-9-]+\.)?taxtron\.in|project-0wxuy(-[a-z0-9-]+)?\.vercel\.app)$/i;

/** Where the worker reports progress. Never built from an arbitrary Host header. */
function resolveCallbackUrl(req) {
  const forwarded = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim().toLowerCase();
  const host = CALLBACK_HOSTS.test(forwarded) ? forwarded : "project-0wxuy.vercel.app";
  return `https://${host}/api/render-status`;
}

/** Keep only storage paths inside this user's own folders. */
function ownPath(raw, uid) {
  const p = String(raw || "").trim().replace(/^\/+/, "").slice(0, 220);
  if (!p || p.includes("..")) return "";
  return /^edit-(uploads|assets|renders)\//.test(p) && p.split("/")[1] === uid ? p : "";
}

function safeUrl(raw) {
  const u = String(raw || "").trim().slice(0, 600);
  return isSafeFetchUrl(u) ? u : "";
}

function cleanMap(obj, fn) {
  const out = {};
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const [k, v] of Object.entries(obj).slice(0, 20)) {
    const key = String(k).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32);
    const val = fn(v);
    if (key && val) out[key] = val;
  }
  return out;
}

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

    // Cloud renders use paid GPU time: signed-in users only, and their own files only.
    let verifiedUid = "";
    try {
      verifiedUid = (await resolveVerifiedUid(req)).uid;
    } catch {
      verifiedUid = "";
    }
    if (!verifiedUid) {
      return res.status(200).json({
        cloudConfigured: false,
        fallback: "browser",
        reason: "Sign in with Google to use cloud rendering; rendering in your browser instead."
      });
    }
    if (
      await enforceRateLimit(req, res, [
        { name: "cloud-render", key: `uid:${verifiedUid}`, limit: 8, windowSec: 3600 },
        { name: "cloud-render-day", key: `uid:${verifiedUid}`, limit: 30, windowSec: 86400 }
      ])
    ) return;

    if (!edl || typeof edl !== "object" || !Array.isArray(edl.cuts) || edl.cuts.length === 0 || edl.cuts.length > 500) {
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
        error: `Timeline duration (${Math.round(effectiveDuration)}s) exceeds the 3-minute (180s) Web Cloud render cap. Download Belvoid Studio (v2.7.0) for unlimited 0-credit local 4K exports with no duration cap.`
      });
    }

    const jobId =
      String(rawJobId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) ||
      `job_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;
    const safeUid = verifiedUid;
    const callbackUrl = resolveCallbackUrl(req);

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

    // Always the project's own bucket; a client-chosen bucket is ignored.
    const resolvedBucket = storageBucket;

    const cleanBroll = Array.isArray(brollAssets)
      ? brollAssets.slice(0, 12).map((b) => ({
          url: safeUrl(b?.url),
          storagePath: ownPath(b?.storagePath, safeUid),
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

    // Web brand kit logo: a small picture (PNG/JPEG/WebP data URL) drawn in one corner of every frame.
    function cleanBrandLogo(b) {
      if (!b || typeof b !== "object") return null;
      const corners = ["top-right", "top-left", "bottom-right", "bottom-left"];
      const png = String(b.png || "");
      if (!corners.includes(b.corner) || png.length > 900_000 || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(png)) return null;
      const n = (v, d, lo, hi) => (Number.isFinite(Number(v)) ? Math.max(lo, Math.min(hi, Number(v))) : d);
      return { corner: b.corner, size: n(b.size, 0.14, 0.06, 0.3), opacity: n(b.opacity, 0.9, 0.2, 1), png };
    }

    const dispatchPayload = {
      jobId,
      userId: safeUid,
      projectTitle: String(projectTitle).slice(0, 80),
      edl,
      captionOptions,
      aspectRatio: String(aspectRatio || "9:16").slice(0, 8),
      quality: String(quality || "1080p").slice(0, 8),
      fps: Math.max(1, Math.min(60, Number(fps) || 60)),
      watermark: Boolean(watermark),
      storageBucket: resolvedBucket,
      inputPaths: cleanMap(inputPaths, (v) => ownPath(v, safeUid)),
      inputUrls: cleanMap(inputUrls, safeUrl),
      outputPath: `edit-renders/${safeUid}/${jobId}/output.mp4`,
      musicUrl: safeUrl(musicUrl),
      voiceoverUrl: safeUrl(voiceoverUrl),
      brollAssets: cleanBroll,
      brandLogo: cleanBrandLogo(req.body?.brandLogo),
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
      // Never taken from the client: a forged "true" made failed jobs refund credits that were never paid.
      creditPreDeducted: false,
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
