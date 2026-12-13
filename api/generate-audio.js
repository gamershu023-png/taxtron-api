import { setCors } from "./_lib/cors.js";
import { enforceRateLimit } from "./_lib/security.js";
import { guardAnonymousSpend } from "./_lib/abuse.js";
import { resolveVerifiedUid } from "./_lib/firebase-admin.js";

/**
 * Taxtron AI Video Studio — Zero-Bleed Audio Engine
 * Modes:
 *   - "music"      : $0 procedural royalty-free beat + ambient synth & riser/whoosh SFX blueprint
 *                    (synthesized directly in browser Web Audio API & Modal Python scipy/numpy — $0 API cost)
 *   - "tts_sarvam" : Sarvam AI Indian-language voiceover (Hindi, Marathi, Tamil, Telugu, etc.)
 *                    Invoked ONLY when user explicitly clicks Indian AI Voiceover (SARVAM_API_KEY)
 *   - "tts_free"   : $0 English voiceover metadata for free browser / Edge-TTS fallback
 */

const SARVAM_LANGS = new Set([
  "hi-IN", "en-IN", "bn-IN", "kn-IN", "ml-IN", "mr-IN", "od-IN", "pa-IN", "ta-IN", "te-IN", "gu-IN"
]);

function inferMusicMood(prompt) {
  const p = String(prompt || "").toLowerCase();
  if (/lofi|lo-fi|chill|calm|vlog|study|ambient/.test(p)) return "lofi_chill";
  if (/hype|trap|energy|viral|fast|sport|gym|finance/.test(p)) return "viral_hype";
  if (/cinematic|epic|dark|dramatic|trailer/.test(p)) return "cinematic_pulse";
  return "modern_upbeat";
}

async function generateSarvamTts({ text, languageCode, speaker, pace, apiKey }) {
  const cleanText = String(text || "").trim().slice(0, 500);
  if (!cleanText) {
    throw new Error("Voiceover script text is required for Sarvam Indian-language TTS.");
  }

  const targetLang = SARVAM_LANGS.has(languageCode) ? languageCode : "hi-IN";
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);
  let res;
  try {
    res = await fetch("https://api.sarvam.ai/text-to-speech", {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
        "Content-Type": "application/json"
      },
      signal: controller.signal,
      // Bulbul v3 request shape (v2's `inputs` / `target_language_code` were retired).
      body: JSON.stringify({
        text: cleanText,
        language_code: targetLang,
        speaker: /^[a-z]{2,20}$/.test(String(speaker || "")) && speaker !== "anushka" ? speaker : "priya",
        pace: Math.max(0.6, Math.min(1.6, Number(pace) || 1.05)),
        speech_sample_rate: 22050,
        enable_preprocessing: true,
        model: String(process.env.SARVAM_TTS_MODEL || "bulbul:v3")
      })
    });
  } catch (fetchErr) {
    if (fetchErr?.name === "AbortError") {
      const timeoutErr = new Error("Sarvam TTS request timed out. Please retry.");
      timeoutErr.statusCode = 504;
      throw timeoutErr;
    }
    throw fetchErr;
  } finally {
    clearTimeout(timeoutId);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || data?.message || `Sarvam TTS returned HTTP ${res.status}`);
  }

  const audioBase64 = Array.isArray(data.audios) ? data.audios[0] : data.audio;
  if (!audioBase64) {
    throw new Error("Sarvam TTS returned an empty audio payload.");
  }

  return {
    ok: true,
    mode: "tts_sarvam",
    model: "sarvam-bulbul",
    languageCode: targetLang,
    mimeType: "audio/wav",
    audioBase64
  };
}

export const config = {
  maxDuration: 30
};

export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const body = req.body || {};
    const mode = String(body.mode || "music").toLowerCase();

    if (
      mode !== "music" &&
      (await enforceRateLimit(req, res, [
        { name: "tts", limit: 20, windowSec: 600 },
        { name: "tts-day", limit: 120, windowSec: 86400 }
      ]))
    ) return;
    if (mode !== "music" && (await guardAnonymousSpend(req, res, "tts"))) return;

    if (mode === "tts_sarvam") {
      const sarvamKey = (process.env.SARVAM_API_KEY || "").trim();
      if (!sarvamKey) {
        return res.status(503).json({
          error: "SARVAM_API_KEY is not configured on Vercel. Switch to Free English Voiceover or add SARVAM_API_KEY."
        });
      }
      const result = await generateSarvamTts({
        text: body.text,
        languageCode: body.languageCode || "hi-IN",
        speaker: body.speaker || "anushka",
        pace: body.pace || 1.05,
        apiKey: sarvamKey
      });
      return res.status(200).json(result);
    }

    if (mode === "tts_edge" || mode === "tts_free" || mode === "tts_gemini") {
      const cleanText = String(body.text || "").trim().slice(0, 600);
      if (!cleanText) {
        return res.status(400).json({ error: "Voiceover script text is required." });
      }
      const voiceName = String(body.voiceName || body.voice || "en-US-JennyNeural").slice(0, 48);

      // Try $0 Modal Edge-TTS CPU worker for real exportable MP3 voiceover when Modal is configured
      const explicitTtsUrl = (process.env.MODAL_TTS_WEBHOOK_URL || "").trim();
      const renderWebhook = (process.env.MODAL_WEBHOOK_URL || "").trim();
      const edgeTtsUrl =
        explicitTtsUrl ||
        (renderWebhook.includes("trigger-render")
          ? renderWebhook.replace("trigger-render", "generate-edge-tts")
          : renderWebhook.includes("trigger_render")
          ? renderWebhook.replace("trigger_render", "generate_edge_tts")
          : "");

      if (mode === "tts_edge" && edgeTtsUrl) {
        const edgeController = new AbortController();
        const edgeTimeoutId = setTimeout(() => edgeController.abort(), 12000);
        try {
          const edgeRes = await fetch(edgeTtsUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: edgeController.signal,
            body: JSON.stringify({
              text: cleanText,
              voice: voiceName,
              // Files land under this user's folder: only trust a verified sign-in.
              userId: (await resolveVerifiedUid(req).catch(() => ({ uid: "" }))).uid || "guest",
              webhookSecret: (process.env.MODAL_WEBHOOK_SECRET || "").trim()
            })
          });
          const edgeData = await edgeRes.json().catch(() => ({}));
          if (edgeRes.ok && edgeData.ok && (edgeData.audioBase64 || edgeData.downloadUrl)) {
            return res.status(200).json({
              ok: true,
              mode: "tts_edge",
              model: "edge-tts-neural",
              audioUrl: edgeData.downloadUrl || "",
              storagePath: edgeData.storagePath || "",
              audioBase64: edgeData.audioBase64 || "",
              mimeType: edgeData.mimeType || "audio/mpeg",
              voiceName
            });
          }
        } catch (edgeErr) {
          console.warn("[generate-audio] Edge-TTS worker fallback to browser preview:", edgeErr.message);
        } finally {
          clearTimeout(edgeTimeoutId);
        }
      }

      // Zero-cost graceful fallback: client browser speech synthesis preview
      return res.status(200).json({
        ok: true,
        mode: "tts_free",
        model: "zero-cost-speech-engine",
        clientSynthesize: true,
        text: cleanText,
        voiceName
      });
    }

    // Zero-cost procedural music + beat-sync + riser/whoosh SFX recipe ($0 API cost)
    const bpm = Math.max(90, Math.min(140, Math.round(Number(body.bpm) || 118)));
    const mood = inferMusicMood(body.prompt || body.mood);
    const durationSec = Math.max(8, Math.min(45, Math.round(Number(body.durationSec) || 20)));

    return res.status(200).json({
      ok: true,
      mode: "music",
      model: "zero-cost-procedural-synth",
      procedural: true,
      bpm,
      mood,
      durationSec,
      includeWhooshSfx: body.includeWhooshSfx !== false
    });
  } catch (err) {
    console.error("[generate-audio] Error:", err);
    const rawStatus = Number(err?.statusCode || err?.status);
    const status = Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus <= 599 ? rawStatus : 500;
    return res.status(status).json({ error: err.message || "Audio generation failed." });
  }
}
