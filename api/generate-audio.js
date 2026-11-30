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

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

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
  const res = await fetch("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      inputs: [cleanText],
      target_language_code: targetLang,
      speaker: String(speaker || "anushka").slice(0, 32),
      pace: Math.max(0.6, Math.min(1.6, Number(pace) || 1.05)),
      speech_sample_rate: 22050,
      enable_preprocessing: true,
      model: "bulbul:v2"
    })
  });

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
    model: "sarvam-bulbul-v2",
    languageCode: targetLang,
    mimeType: "audio/wav",
    audioBase64
  };
}

export const config = {
  maxDuration: 30
};

export default async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const body = req.body || {};
    const mode = String(body.mode || "music").toLowerCase();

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

    if (mode === "tts_free" || mode === "tts_gemini") {
      const cleanText = String(body.text || "").trim().slice(0, 600);
      if (!cleanText) {
        return res.status(400).json({ error: "Voiceover script text is required." });
      }
      // Zero-cost voiceover mode: synthesized via free Edge/Browser Speech engine or Modal free TTS
      return res.status(200).json({
        ok: true,
        mode: "tts_free",
        model: "zero-cost-speech-engine",
        clientSynthesize: true,
        text: cleanText,
        voiceName: String(body.voiceName || "en-US").slice(0, 32)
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
    return res.status(500).json({ error: err.message || "Audio generation failed." });
  }
}
