import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

const MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];

const EDL_RESPONSE_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    projectTitle: {
      type: SchemaType.STRING,
      description: "Punchy short title for this Reel/Short edit project"
    },
    stylePreset: {
      type: SchemaType.STRING,
      description: "Active editing style preset name"
    },
    cuts: {
      type: SchemaType.ARRAY,
      description: "Ordered list of video clip segments to stitch sequentially into the edited timeline",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          clipId: { type: SchemaType.STRING, description: "Exact clipId from clipsManifest" },
          startSec: { type: SchemaType.NUMBER, description: "Start time inside source clip in seconds (>= 0)" },
          endSec: { type: SchemaType.NUMBER, description: "End time inside source clip in seconds (<= clip.durationSec)" },
          zoomPunch: { type: SchemaType.BOOLEAN, description: "True to apply viral 1.0x -> 1.18x smooth zoom punch on hook/emphasis beats" }
        },
        required: ["clipId", "startSec", "endSec", "zoomPunch"]
      }
    },
    captions: {
      type: SchemaType.ARRAY,
      description: "Kinetic caption phrases of 2-4 words synced to the EDITED timeline timestamps",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          startSec: { type: SchemaType.NUMBER, description: "Phrase start time on the edited timeline in seconds" },
          endSec: { type: SchemaType.NUMBER, description: "Phrase end time on the edited timeline in seconds" },
          words: {
            type: SchemaType.ARRAY,
            items: {
              type: SchemaType.OBJECT,
              properties: {
                text: { type: SchemaType.STRING, description: "Single word (UPPERCASE for punchy kinetic style)" },
                startSec: { type: SchemaType.NUMBER, description: "Word start time on edited timeline in seconds" },
                endSec: { type: SchemaType.NUMBER, description: "Word end time on edited timeline in seconds" },
                highlight: { type: SchemaType.BOOLEAN, description: "True for key power words, numbers, or hook words" }
              },
              required: ["text", "startSec", "endSec", "highlight"]
            }
          }
        },
        required: ["startSec", "endSec", "words"]
      }
    },
    overlays: {
      type: SchemaType.ARRAY,
      description: "Motion graphic overlays synced to key moments on the edited timeline",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          type: {
            type: SchemaType.STRING,
            format: "enum",
            enum: ["number_counter", "headline_wall", "glass_card"],
            description: "Motion graphic template type"
          },
          startSec: { type: SchemaType.NUMBER, description: "Overlay start time on edited timeline in seconds" },
          endSec: { type: SchemaType.NUMBER, description: "Overlay end time on edited timeline in seconds" },
          title: { type: SchemaType.STRING, description: "Headline or badge title" },
          subtitle: { type: SchemaType.STRING, description: "Supporting subtitle text" },
          bullets: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING },
            description: "Up to 3 concise bullet points (used for glass_card)"
          },
          fromValue: { type: SchemaType.NUMBER, description: "Counter starting value (used for number_counter)" },
          toValue: { type: SchemaType.NUMBER, description: "Counter target value (used for number_counter)" },
          prefix: { type: SchemaType.STRING, description: "Numeric prefix such as ₹, $, +" },
          suffix: { type: SchemaType.STRING, description: "Numeric suffix such as %, +, K, L" },
          accentColor: { type: SchemaType.STRING, description: "Hex color e.g. #38d6c4 or #f5a524" }
        },
        required: ["type", "startSec", "endSec", "title", "accentColor"]
      }
    },
    directorNotes: {
      type: SchemaType.STRING,
      description: "Concise 2-3 sentence explanation of pacing, cuts, captions, and motion graphics choices"
    }
  },
  required: ["projectTitle", "stylePreset", "cuts", "captions", "overlays", "directorNotes"]
};

const SYSTEM_INSTRUCTION = `You are the Taxtron AI Video Director — an elite short-form Reels/Shorts editor specializing in viral, "Claude-style" high-retention motion graphics edits.

STRICT RULES:
1. Only reference clipId values that exist verbatim in clipsManifest.
2. Every cut's startSec and endSec MUST lie strictly inside [0, clip.durationSec], with (endSec - startSec) >= 0.4 seconds.
3. Cut dead air, pauses, filler words ("um", "uh"), and slow intros. Start immediately with a high-energy 0-3s hook (set zoomPunch: true on the hook and emphasis cuts).
4. ALL caption and overlay timestamps MUST be relative to the FINAL EDITED TIMELINE (starting at 0.0 and ending at the exact sum of all cut durations = totalEditedDuration).
5. FULL-TIMELINE COVERAGE (CRITICAL):
   - NEVER stop captions or Motion FX early (e.g. at 12-14s on a 35-45s timeline).
   - Transcribe and caption ALL spoken segments across EVERY single cut (Cut 1 through Cut N), spanning continuously from 0.0s right up to the final cut's end (at least 90% of totalEditedDuration).
   - For a 25-60s edit, generate crisp 2-4 word kinetic caption phrases across the ENTIRE duration (~1 phrase every 1.5-2.8s) and place at least 1 Motion FX overlay per cut (or every 6-10s) spanning from the opening hook through the final cut.
6. Group kinetic captions into crisp 2 to 4 word phrases. Give every word accurate sequential startSec/endSec inside its phrase, and mark high-impact keywords/numbers with highlight: true.
7. Place motion-graphic overlays tastefully across ALL cuts so they NEVER overlap simultaneously:
   - "number_counter": Whenever money, stats, growth, percentages, prices, or counts are mentioned (e.g. ₹0 -> ₹50,000).
   - "headline_wall": For dramatic topic shifts, brand PR callouts, hooks, or chapter titles (keep duration 1.8s - 3.0s).
   - "glass_card": For structured 2-3 point takeaways, specs, frameworks, or checklists (keep duration 2.8s - 4.5s).
8. Use Taxtron accent colors by default (#38d6c4 teal or #f5a524 gold) unless the user asks for another color.
9. If existingEdl is provided, treat the user prompt as an iterative refinement: preserve everything the user didn't ask to change and apply their requested tweaks cleanly.
10. Return strictly valid JSON conforming to the response schema.`;

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function isRetryableError(err) {
  if (!err) return false;
  if (err.status === 503 || err.status === 429) return true;
  const msg = String(err.message || "");
  return /\b(503|429)\b|overloaded|rate.?limit|resource.?exhausted/i.test(msg);
}

function sanitizeManifest(clipsManifest) {
  if (!Array.isArray(clipsManifest)) return [];
  return clipsManifest
    .filter((c) => c && typeof c.clipId === "string" && c.clipId.trim())
    .slice(0, 20)
    .map((c) => ({
      clipId: c.clipId.trim(),
      fileName: String(c.fileName || "clip.mp4").slice(0, 120),
      durationSec: Math.max(0.4, Math.min(300, Number(c.durationSec) || 5)),
      width: Math.max(1, Math.round(Number(c.width) || 1080)),
      height: Math.max(1, Math.round(Number(c.height) || 1920)),
      audioOffsetSec: Math.max(0, Number(c.audioOffsetSec) || 0),
      speechSegments: Array.isArray(c.speechSegments)
        ? c.speechSegments
            .filter((s) => s && Number.isFinite(Number(s.startSec)) && Number.isFinite(Number(s.endSec)))
            .slice(0, 60)
            .map((s) => ({
              startSec: Math.max(0, Number(s.startSec)),
              endSec: Math.max(0, Number(s.endSec))
            }))
        : []
    }));
}

export const config = {
  maxDuration: 60
};

export default async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY is missing in Vercel environment settings." });
    }

    const {
      clipsManifest,
      prompt,
      existingEdl = null,
      audioBase64 = null,
      audioMimeType = "audio/wav",
      audioSampleRate = 16000,
      audioDurationSec = null,
      stylePreset = ""
    } = req.body || {};

    const cleanManifest = sanitizeManifest(clipsManifest);
    if (!cleanManifest.length) {
      return res.status(400).json({ error: "clipsManifest must contain at least one valid video clip." });
    }

    const totalRawDuration = cleanManifest.reduce((acc, c) => acc + c.durationSec, 0);
    if (totalRawDuration > 305) {
      return res.status(400).json({ error: "Raw footage exceeds the 5-minute Reel tier cap (300s)." });
    }

    const userPrompt = String(prompt || "").trim() || (
      stylePreset
        ? `Apply the "${stylePreset}" style preset with tight pacing, kinetic captions, and impactful motion graphics.`
        : "Cut pauses, start with a punchy zoom hook, add energetic kinetic captions, and insert relevant motion-graphic overlays."
    );

    const parts = [];

    if (audioBase64 && typeof audioBase64 === "string") {
      const cleanBase64 = audioBase64.includes(",") ? audioBase64.split(",")[1] : audioBase64;
      // Guard against oversized audio payloads (~4MB base64 ≈ 3MB raw)
      if (cleanBase64.length > 0 && cleanBase64.length <= 4_500_000) {
        const allowedMimes = ["audio/wav", "audio/ogg", "audio/webm", "audio/mpeg", "audio/mp4"];
        const safeMime = allowedMimes.includes(audioMimeType) ? audioMimeType : "audio/wav";
        parts.push({
          inlineData: {
            data: cleanBase64,
            mimeType: safeMime
          }
        });
      }
    }

    const effectiveAudioDur = Number.isFinite(Number(audioDurationSec)) && Number(audioDurationSec) > 0
      ? Number(audioDurationSec)
      : totalRawDuration;

    const directorBrief = [
      `CLIPS MANIFEST (${cleanManifest.length} clips, total raw duration: ${totalRawDuration.toFixed(2)}s):`,
      JSON.stringify(cleanManifest, null, 2),
      audioBase64
        ? `AUDIO NOTE: The attached ${Math.round(Number(audioSampleRate) || 16000)}Hz mono audio track (${effectiveAudioDur.toFixed(2)}s total) concatenates ALL clips in exact manifest order (each clip begins at its audioOffsetSec, and speechSegments show detected voiced ranges inside each clip). Listen to the ENTIRE audio from 0.0s to ${effectiveAudioDur.toFixed(2)}s — transcribe and caption EVERY cut all the way to the end of the stitched timeline without stopping early.`
        : `AUDIO NOTE: Clips have no extracted audio track (silent or visual B-roll, total duration ${totalRawDuration.toFixed(2)}s). Design rhythmic visual cuts, high-impact hook captions, and Motion FX spanning 100% of the stitched timeline from 0.0s to the final cut's end.`,
      `COVERAGE REQUIREMENT: Ensure captions and Motion FX overlays span ALL cuts from 0.0s through the final second of the stitched timeline (sum of all cut durations). Do NOT stop captions or overlays midway.`,
      stylePreset ? `SELECTED STYLE PRESET: ${stylePreset}` : "",
      existingEdl ? `EXISTING EDL TO REFINE:\n${JSON.stringify(existingEdl)}` : "",
      `USER DIRECTION:\n${userPrompt}`
    ].filter(Boolean).join("\n\n");

    parts.push({ text: directorBrief });

    const genAI = new GoogleGenerativeAI(apiKey);
    let lastErr = null;

    for (const modelName of MODELS) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: SYSTEM_INSTRUCTION,
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: EDL_RESPONSE_SCHEMA,
            temperature: 0.35,
            maxOutputTokens: 8192
          }
        });

        const result = await model.generateContent({
          contents: [{ role: "user", parts }]
        });

        const rawText = result.response.text();
        let parsed;
        try {
          parsed = JSON.parse(rawText);
        } catch {
          const match = rawText.match(/\{[\s\S]*\}/);
          if (!match) throw new Error("AI Director returned malformed JSON.");
          parsed = JSON.parse(match[0]);
        }

        if (!parsed || !Array.isArray(parsed.cuts)) {
          throw new Error("AI Director response missing required cuts array.");
        }

        return res.status(200).json({
          edl: parsed,
          model: modelName
        });
      } catch (err) {
        lastErr = err;
        if (!isRetryableError(err)) throw err;
      }
    }

    throw lastErr || new Error("All Gemini models failed to respond.");
  } catch (err) {
    console.error("[auto-edit] Error:", err);
    const status = err.status || 500;
    return res.status(status).json({
      error: "[AI Director Error]: " + (err.message || "Unexpected server error")
    });
  }
}
