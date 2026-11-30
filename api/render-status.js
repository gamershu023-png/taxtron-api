const VALID_STAGES = [
  "uploading",
  "transcribing",
  "directing_and_reviewing",
  "rendering",
  "ready",
  "failed"
];

// Ephemeral warm-instance job cache (authoritative state is also written to Firestore `edit_jobs/{jobId}` by Modal worker)
const JOB_STORE = globalThis.__TAXTRON_RENDER_JOBS__ || new Map();
globalThis.__TAXTRON_RENDER_JOBS__ = JOB_STORE;

export function upsertJobState(jobId, patch) {
  const prev = JOB_STORE.get(jobId) || {
    jobId,
    status: "uploading",
    stage: "uploading",
    progress: 5,
    message: "Preparing cloud render job...",
    downloadUrl: null,
    outputUrl: null,
    error: null,
    createdAt: Date.now()
  };
  const next = {
    ...prev,
    ...patch,
    updatedAt: Date.now()
  };
  JOB_STORE.set(jobId, next);

  if (JOB_STORE.size > 400) {
    const oldestKey = JOB_STORE.keys().next().value;
    if (oldestKey) JOB_STORE.delete(oldestKey);
  }
  return next;
}

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Taxtron-Webhook-Secret");
}

export default async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") return res.status(200).end();

  // POST: Callback from Modal worker updating live render progress & Firebase Storage download URL
  if (req.method === "POST") {
    try {
      const expectedSecret = process.env.MODAL_WEBHOOK_SECRET || "";
      if (expectedSecret) {
        const provided = req.headers["x-taxtron-webhook-secret"] || req.body?.webhookSecret || "";
        if (provided !== expectedSecret) {
          return res.status(403).json({ error: "Invalid webhook secret." });
        }
      }

      const body = req.body || {};
      const jobId = String(body.jobId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
      if (!jobId) {
        return res.status(400).json({ error: "Missing jobId." });
      }

      const rawStage = String(body.stage || body.status || "rendering");
      const stage = VALID_STAGES.includes(rawStage) ? rawStage : "rendering";
      const progress = Math.max(0, Math.min(100, Number(body.progress) || 0));
      const candidateUrl = body.downloadUrl || body.outputUrl;
      const validUrl = typeof candidateUrl === "string" && /^https:\/\//i.test(candidateUrl) ? candidateUrl : undefined;

      const updated = upsertJobState(jobId, {
        status: stage,
        stage,
        progress: stage === "ready" ? 100 : progress,
        message: String(body.message || `Stage: ${stage}`).slice(0, 200),
        downloadUrl: validUrl !== undefined ? validUrl : candidateUrl === null ? null : undefined,
        outputUrl: validUrl !== undefined ? validUrl : candidateUrl === null ? null : undefined,
        storagePath: body.storagePath ? String(body.storagePath).slice(0, 200) : undefined,
        sizeBytes: Number(body.sizeBytes) || undefined,
        durationSec: Number(body.durationSec) || undefined,
        width: Number(body.width) || undefined,
        height: Number(body.height) || undefined,
        fps: Number(body.fps) || 60,
        encoderUsed: body.encoderUsed ? String(body.encoderUsed).slice(0, 32) : undefined,
        beatsDetected: Number.isFinite(Number(body.beatsDetected)) ? Number(body.beatsDetected) : undefined,
        qaReport: body.qaReport && typeof body.qaReport === "object" ? body.qaReport : undefined,
        refundRecommended: Boolean(body.refundRecommended),
        selfReviewSummary: body.selfReviewSummary ? String(body.selfReviewSummary).slice(0, 240) : undefined,
        error: body.error ? String(body.error).slice(0, 300) : null
      });

      return res.status(200).json({ ok: true, job: updated });
    } catch (err) {
      console.error("[render-status POST] Error:", err);
      return res.status(500).json({ error: "Failed to update render status: " + err.message });
    }
  }

  // GET: Polled by /edit client alongside live Firestore `edit_jobs/{jobId}` listener
  if (req.method === "GET") {
    const jobId = String(req.query?.jobId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
    if (!jobId) {
      return res.status(400).json({ error: "Missing jobId query parameter." });
    }

    const job = JOB_STORE.get(jobId);
    if (!job) {
      return res.status(200).json({
        ok: true,
        job: {
          jobId,
          status: "rendering",
          stage: "rendering",
          progress: 35,
          message: "Processing on Taxtron Cloud GPU worker..."
        }
      });
    }

    return res.status(200).json({ ok: true, job });
  }

  return res.status(405).json({ error: "Method Not Allowed" });
}
