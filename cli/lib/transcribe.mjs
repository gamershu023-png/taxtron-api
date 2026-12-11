/**
 * Word-level transcripts for the CLI, the same way the app's AI menu makes them
 * (desktop/ai-studio.js): 120 s audio pieces with 2 s overlap, sent to /api/transcribe
 * (1 credit per minute, cached on the server), word times tightened against the real
 * speech in the audio, stored in `edl.transcripts[mediaId]` in SOURCE seconds.
 */
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { promises as fs } from "node:fs";
import {
  TRANSCRIPT_VERSION,
  normalizeWords,
  planChunks,
  mergeChunkWords,
  refineWordTimes,
  speechMaskFromPcm,
  transcribeCost,
  timelineWords
} from "../../desktop/transcript-core.js";
import { runEngine } from "./engine.mjs";
import { postAi } from "./auth.mjs";

const CHUNK_SEC = 120;
const PARALLEL = 3;

/** Media on V1 that has sound (what the app transcribes). */
export function transcribableMedia(proj) {
  const ids = [];
  for (const c of [...proj.edl.videoClips].sort((a, b) => a.timelineStartSec - b.timelineStartSec)) {
    if (c.track !== "V1") continue;
    const m = proj.media.find((x) => x.id === c.mediaId);
    if (m && m.kind !== "image" && m.hasAudio !== false && !ids.includes(m.id)) ids.push(m.id);
  }
  return ids.map((id) => proj.media.find((m) => m.id === id));
}

export function transcriptEstimate(proj, { force = false } = {}) {
  const have = proj.edl.transcripts || {};
  const todo = transcribableMedia(proj).filter((m) => force || !have[m.id]?.words?.length);
  const credits = todo.reduce((n, m) => n + transcribeCost(m.durationSec || 0, CHUNK_SEC), 0);
  return { media: todo.map((m) => ({ id: m.id, name: m.name, durationSec: m.durationSec })), credits, alreadyDone: transcribableMedia(proj).length - todo.length };
}

function pcmFromWav(buf) {
  // Find the "data" chunk of a 16-bit mono WAV.
  let off = 12;
  while (off + 8 <= buf.length) {
    const id = buf.toString("ascii", off, off + 4);
    const size = buf.readUInt32LE(off + 4);
    if (id === "data") {
      const n = Math.floor(Math.min(size, buf.length - off - 8) / 2);
      const out = new Float32Array(n);
      for (let i = 0; i < n; i++) out[i] = buf.readInt16LE(off + 8 + i * 2) / 32768;
      return out;
    }
    off += 8 + size + (size % 2);
  }
  return new Float32Array(0);
}

async function transcribeOne(media, { scriptPref = "auto", vocabulary = "", onProgress, post = postAi }) {
  const dur = Math.max(0.5, Number(media.durationSec) || 0);
  const chunks = planChunks(dur, CHUNK_SEC, 2);
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "belvoid-tr-"));
  const jobId = crypto.randomBytes(5).toString("hex");
  const results = new Array(chunks.length);
  let language = "";
  let next = 0;
  let done = 0;
  let credits = 0;
  try {
    const worker = async () => {
      while (next < chunks.length) {
        const chunk = chunks[next++];
        const mp3 = path.join(tmp, `c${chunk.index}.mp3`);
        const wav = path.join(tmp, `c${chunk.index}.wav`);
        const range = ["--start", String(chunk.startSec), "--dur", String(chunk.durSec)];
        await runEngine(["audio-chunk", media.sourcePath, mp3, ...range]);
        await runEngine(["audio-chunk", media.sourcePath, wav, ...range]);
        const b64 = (await fs.readFile(mp3)).toString("base64");
        let data;
        for (let attempt = 0; ; attempt++) {
          try {
            data = await post("transcribe", {
              audioBase64: b64,
              audioMimeType: "audio/mpeg",
              durationSec: chunk.durSec,
              runId: `cli_${jobId}_${chunk.index}_${attempt}`,
              scriptPref,
              vocabulary
            });
            break;
          } catch (err) {
            if (attempt >= 1 || [400, 401, 402, 413].includes(err.status)) throw err;
            await new Promise((r) => setTimeout(r, 1500));
          }
        }
        credits += Number(data.creditsCharged) || 0;
        let words = normalizeWords(data.words || []);
        try {
          const mask = speechMaskFromPcm(pcmFromWav(await fs.readFile(wav)), 16000, 0.02);
          if (mask) words = refineWordTimes(words, mask, 0.02);
        } catch {
          /* keep the AI's own times */
        }
        words = words.map((w) => ({ t: w.t, s: w.s + chunk.startSec, e: w.e + chunk.startSec }));
        results[chunk.index] = { chunk, words };
        if (!language && data.language && data.language !== "unknown") language = data.language;
        done += 1;
        onProgress?.({ mediaId: media.id, name: media.name, done, total: chunks.length });
      }
    };
    await Promise.all(Array.from({ length: Math.min(PARALLEL, chunks.length) }, worker));
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
  return {
    transcript: { v: TRANSCRIPT_VERSION, words: mergeChunkWords(results), language: language || "unknown", scriptPref, durationSec: dur, createdAt: new Date().toISOString() },
    credits
  };
}

/** Transcribe every V1 media that has no transcript yet (or all with `force`). Mutates proj.edl. */
export async function transcribeProject(proj, { force = false, scriptPref = "auto", vocabulary = "", onProgress, post } = {}) {
  const est = transcriptEstimate(proj, { force });
  let charged = 0;
  const done = [];
  for (const m of est.media) {
    const full = proj.media.find((x) => x.id === m.id);
    const { transcript, credits } = await transcribeOne(full, { scriptPref, vocabulary, onProgress, post });
    proj.edl.transcripts = { ...(proj.edl.transcripts || {}), [m.id]: transcript };
    charged += credits;
    done.push({ mediaId: m.id, name: m.name, words: transcript.words.length, language: transcript.language });
  }
  return { transcribed: done, estimatedCredits: est.credits, creditsCharged: charged, alreadyDone: est.alreadyDone };
}

/** Transcript as the agent sees it: timeline-time words (after cuts) plus readable text. */
export function readTranscript(proj, { fromSec = 0, toSec = Infinity, maxWords = 4000 } = {}) {
  const words = timelineWords(proj.edl, proj.edl.transcripts || {}).filter((w) => w.te > fromSec && w.ts < toSec);
  const shown = words.slice(0, maxWords);
  let text = "";
  let lastStamp = -999;
  for (const w of shown) {
    if (w.ts - lastStamp >= 15) {
      const mm = Math.floor(w.ts / 60);
      const ss = (w.ts % 60).toFixed(1).padStart(4, "0");
      text += `${text ? "\n" : ""}[${mm}:${ss}] `;
      lastStamp = w.ts;
    }
    text += `${w.t} `;
  }
  return {
    wordCount: words.length,
    truncated: words.length > shown.length,
    text: text.trim(),
    words: shown.map((w) => ({ t: w.t, ts: w.ts, te: w.te, clipId: w.clipId }))
  };
}
