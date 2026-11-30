/**
 * Taxtron AI Video Studio — AI Music (Gemini Lyria) & Voiceover (Gemini TTS + Sarvam Indian Languages)
 * Modes:
 *   - "music"      : Gemini lyria-3.5 / lyria-3-clip background music & loop generation (GEMINI_API_KEY)
 *   - "tts_gemini" : Gemini gemini-3.8-flash-tts / gemini-2.5-flash-preview-tts voiceover (GEMINI_API_KEY)
 *   - "tts_sarvam" : Sarvam AI Indian language voiceover (Hindi, Tamil, Telugu, Marathi, etc.) (SARVAM_API_KEY)
 */

const MUSIC_MODELS = ["lyria-3.5", "lyria-3-clip", "lyria-realtime-exp"];
const GEMINI_TTS_MODELS = ["gemini-3.8-flash-tts", "gemini-2.5-flash-preview-tts"];

const SARVAM_LANGS = new Set([
  "hi-IN", "en-IN", "bn-IN", "kn-IN", "ml-IN", "mr-IN", "od-IN", "pa-IN", "ta-IN", "te-IN", "gu-IN"
]);

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

/**
 * Wrap raw 16-bit signed little-endian PCM into a valid RIFF WAV buffer so both browsers & FFmpeg decode it natively.
 */
function pcm16ToWavBuffer(pcmBuffer, sampleRate = 24000, channels = 1) {
  const byteRate = sampleRate * channels * 2;
  const blockAlign = channels * 2;
  const dataSize = pcmBuffer.length;
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(16, 34); // bits per sample
  header.write("data", 36);
  header.writeUInt32LE(dataSize, 40);
  return Buffer.concat([header, pcmBuffer]);
}

function parseSampleRateFromMime(mimeType) {
  const m = String(mimeType || "").match(/rate=(\d+)/i);
  return m ? Math.max(8000, Math.min(96000, Number(m[1]))) : 24000;
}

async function generateGeminiMusic({ prompt, mood, bpm, durationSec, apiKey }) {
  const cleanPrompt =
    String(prompt || "").trim() ||
    `Instrumental ${mood || "modern upbeat"} background music loop at ${bpm || 118} BPM, clean bass, punchy drums for short-form Reels, no vocals`;

  let lastError = null;
  for (const modelName of MUSIC_MODELS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `${cleanPrompt}. Target tempo: ${Number(bpm) || 118} BPM. Target duration: ${Math.max(8, Math.min(45, Number(durationSec) || 20))} seconds. Return instrumental audio only.`
                }
              ]
            }
          ],
          generationConfig: {
            responseModalities: ["AUDIO"]
          }
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        lastError = new Error(data?.error?.message || `Lyria ${modelName} returned HTTP ${res.status}`);
        continue;
      }

      const parts = data?.candidates?.[0]?.content?.parts || [];
      const audioPart = parts.find((p) => p?.inlineData?.data);
      if (!audioPart) {
        lastError = new Error(`Model ${modelName} returned no audio payload.`);
        continue;
      }

      let mimeType = String(audioPart.inlineData.mimeType || "audio/wav");
      let audioBase64 = audioPart.inlineData.data;

      if (/audio\/(L16|pcm)/i.test(mimeType)) {
        const sr = parseSampleRateFromMime(mimeType);
        const wavBuf = pcm16ToWavBuffer(Buffer.from(audioBase64, "base64"), sr, 1);
        audioBase64 = wavBuf.toString("base64");
        mimeType = "audio/wav";
      }

      return {
        ok: true,
        mode: "music",
        model: modelName,
        mimeType,
        audioBase64,
        bpm: Number(bpm) || 118,
        mood: String(mood || "upbeat")
      };
    } catch (err) {
      lastError = err;
    }
  }

  // Graceful procedural beat-loop fallback descriptor so client studio can still synthesize a real WAV loop cleanly
  return {
    ok: true,
    mode: "music",
    model: "procedural-beat-fallback",
    fallbackProcedural: true,
    reason: lastError ? lastError.message : "Lyria model unavailable on current API key tier.",
    bpm: Math.max(70, Math.min(165, Number(bpm) || 118)),
    mood: String(mood || "upbeat"),
    durationSec: Math.max(8, Math.min(45, Number(durationSec) || 20))
  };
}

async function generateGeminiTts({ text, voiceName, apiKey }) {
  const cleanText = String(text || "").trim().slice(0, 1200);
  if (!cleanText) {
    throw new Error("Voiceover script text is required.");
  }

  let lastError = null;
  for (const modelName of GEMINI_TTS_MODELS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: cleanText }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: String(voiceName || "Kore").slice(0, 32)
                }
              }
            }
          }
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        lastError = new Error(data?.error?.message || `Gemini TTS ${modelName} returned HTTP ${res.status}`);
        continue;
      }

      const parts = data?.candidates?.[0]?.content?.parts || [];
      const audioPart = parts.find((p) => p?.inlineData?.data);
      if (!audioPart) {
        lastError = new Error(`Model ${modelName} returned no audio data.`);
        continue;
      }

      let mimeType = String(audioPart.inlineData.mimeType || "audio/L16;rate=24000");
      let audioBase64 = audioPart.inlineData.data;
      if (/audio\/(L16|pcm)/i.test(mimeType)) {
        const sr = parseSampleRateFromMime(mimeType);
        const wavBuf = pcm16ToWavBuffer(Buffer.from(audioBase64, "base64"), sr, 1);
        audioBase64 = wavBuf.toString("base64");
        mimeType = "audio/wav";
      }

      return {
        ok: true,
        mode: "tts_gemini",
        model: modelName,
        mimeType,
        audioBase64
      };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error("Gemini TTS generation failed.");
}

async function generateSarvamTts({ text, languageCode, speaker, pace, apiKey }) {
  const cleanText = String(text || "").trim().slice(0, 500);
  if (!cleanText) {
    throw new Error("Voiceover text is required for Sarvam Indian-language TTS.");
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
  maxDuration: 45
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
        return res.status(503).json({ error: "SARVAM_API_KEY is not configured on Vercel." });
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

    const geminiKey = (process.env.GEMINI_API_KEY || "").trim();
    if (!geminiKey) {
      return res.status(503).json({ error: "GEMINI_API_KEY is not configured on Vercel." });
    }

    if (mode === "tts_gemini") {
      const result = await generateGeminiTts({
        text: body.text,
        voiceName: body.voiceName || "Kore",
        apiKey: geminiKey
      });
      return res.status(200).json(result);
    }

    const result = await generateGeminiMusic({
      prompt: body.prompt,
      mood: body.mood || "upbeat",
      bpm: body.bpm || 118,
      durationSec: body.durationSec || 20,
      apiKey: geminiKey
    });
    return res.status(200).json(result);
  } catch (err) {
    console.error("[generate-audio] Error:", err);
    return res.status(500).json({ error: err.message || "Audio generation failed." });
  }
}
