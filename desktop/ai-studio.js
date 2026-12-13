/**
 * Belvoid Studio — AI Studio (`desktop/ai-studio.js`)
 *
 * The creator AI features that work on real speech:
 *  - Transcribe: word-by-word, any length (2-minute pieces in parallel), Hindi / Hinglish / English,
 *    word timings tightened against the actual audio. 1 credit per minute.
 *  - Edit by text: select words and press Delete to cut them from the video (Descript-style),
 *    click a word to jump there, fix a misheard word by double-clicking it.
 *  - Clean up (free): remove um/uh/hmm and stutters, optional "basically / matlab / you know",
 *    shorten long pauses.
 *  - Captions from the real voice (free once transcribed), karaoke timing per word.
 *  - Find best clips: picks self-contained Shorts with a hook from a long video (Claude).
 *  - Smart Reframe: 16:9 -> 9:16 that follows the speaker (subject tracking on sampled frames).
 *
 * Transcripts are stored per media file in source time on `edl.transcripts`, so they survive any
 * cut, trim, undo or project save. All edits are single undo steps.
 */

import { openModal } from "./belvoid-shell.js";
import { isTauriRuntime, invokeCommand } from "./tauri-bridge.js";
import { AI_API_BASE } from "./firebase-wallet.js";
import {
  TRANSCRIPT_VERSION,
  normalizeWords,
  planChunks,
  mergeChunkWords,
  refineWordTimes,
  speechMaskFromPcm,
  findFillerIndexes,
  timelineWords,
  removalRangesForWords,
  pauseRanges,
  keepRangesFromRemovals,
  removalsToKeepOnly,
  buildCaptions,
  sentencesFromWords,
  sanitizeHighlights,
  transcriptText,
  reframeKeyframes,
  transcribeCost,
  chunkCost,
  AI_PRICES
} from "./transcript-core.js";

const SETTINGS_KEY = "belvoid_ai_studio_settings";
const PARALLEL = 3;

function loadSettings() {
  try {
    return { scriptPref: "auto", vocabulary: "", softFillers: false, pauseSec: 0.7, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") || {}) };
  } catch {
    return { scriptPref: "auto", vocabulary: "", softFillers: false, pauseSec: 0.7 };
  }
}

function fmt(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] || "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** 16 kHz mono 16-bit WAV from a Float32 slice (browser preview path). */
function wavFromFloat(samples, rate) {
  const buf = new ArrayBuffer(44 + samples.length * 2);
  const v = new DataView(buf);
  const str = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, "RIFF");
  v.setUint32(4, 36 + samples.length * 2, true);
  str(8, "WAVE");
  str(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  str(36, "data");
  v.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) v.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, Math.round(samples[i] * 32767))), true);
  return new Blob([buf], { type: "audio/wav" });
}

async function decodeToMono16k(arrayBuffer) {
  const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ctx = new Ctx(1, 16000, 16000);
  const audio = await ctx.decodeAudioData(arrayBuffer);
  return audio.getChannelData(0);
}


const AI_STUDIO_CSS = `
.bv-ai-drawer{position:fixed;top:44px;right:0;bottom:40px;width:min(400px,92vw);z-index:850;display:flex;flex-direction:column;background:#0f131d;border-left:1px solid var(--border-strong,#2f3b55);box-shadow:-18px 0 40px rgba(0,0,0,.45);transform:translateX(105%);transition:transform .18s ease-out;color:#dbe4f3;font-size:12.5px}
.bv-ai-drawer.open{transform:none}
body.bv-has-banner .bv-ai-drawer{top:74px}
.bv-ai-head{display:flex;justify-content:space-between;align-items:flex-start;padding:12px 14px 10px;border-bottom:1px solid var(--border,#212a3d)}
.bv-ai-title{font-weight:700;font-size:14px}
.bv-ai-sub,.bv-ai-muted{color:#8d9ab3}
.bv-ai-small{font-size:11px;line-height:1.45;margin-top:6px}
.bv-ai-body{flex:1;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-height:0}
.bv-ai-card{background:#141a27;border:1px solid var(--border,#212a3d);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px}
.bv-ai-card p{margin:0;line-height:1.5}
.bv-ai-card-title{font-weight:700;font-size:13px}
.bv-ai-field{display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:#aab6cc}
.bv-ai-field select,.bv-ai-field input{width:100%}
.bv-ai-wide{width:100%;justify-content:center}
.bv-ai-progress{height:6px;border-radius:4px;background:#1f2738;overflow:hidden}
.bv-ai-progress-fill{height:100%;width:3%;background:linear-gradient(90deg,#38d6c4,#7c5cff);transition:width .3s}
.bv-ai-tools{display:flex;flex-wrap:wrap;gap:6px}
.bv-ai-options{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:11.5px;color:#aab6cc;align-items:center}
.bv-ai-options label{display:flex;gap:5px;align-items:center}
.bv-ai-searchrow{display:flex;gap:6px}
.bv-ai-searchrow input{flex:1;min-width:0}
.bv-ai-selbar{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:6px 8px;border-radius:8px;background:rgba(124,92,255,.14);border:1px solid rgba(124,92,255,.4)}
.bv-ai-selbar[hidden]{display:none}
.bv-ai-selcount{font-weight:600;margin-right:auto}
.bv-ai-words{flex:1;min-height:180px;overflow:auto;line-height:1.95;font-size:14px;padding:4px 2px;outline:none;user-select:none}
.bv-ai-words:focus-visible{box-shadow:0 0 0 2px rgba(56,214,196,.5);border-radius:6px}
.bv-ai-para{margin:0 0 10px}
.bv-ai-stamp{display:inline-block;font-size:10.5px;color:#6f7d96;margin-right:6px;font-variant-numeric:tabular-nums}
.bv-w{cursor:pointer;border-radius:4px;padding:1px 1px}
.bv-w:hover{background:rgba(255,255,255,.07)}
.bv-w.now{background:rgba(56,214,196,.28);color:#fff}
.bv-w.sel{background:rgba(124,92,255,.55);color:#fff}
.bv-w.filler{text-decoration:underline wavy rgba(255,170,80,.75);text-underline-offset:4px}
.bv-w.hit{outline:1px solid #f5c84c}
.bv-w-edit{font-size:13px;width:9em;padding:1px 4px}
.bv-ai-error{color:#ff8a8a}
body.bv-ai-drawer-open #studioToast{right:416px}
.bv-hl-form{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-bottom:10px}
.bv-hl-form label{display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:#aab6cc}
.bv-hl-notes{flex:1;min-width:200px}
.bv-hl-results{display:flex;flex-direction:column;gap:8px;max-height:52vh;overflow:auto}
.bv-hl-item{display:flex;gap:10px;align-items:flex-start;background:#141a27;border:1px solid var(--border,#212a3d);border-radius:10px;padding:10px}
.bv-hl-score{min-width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-weight:800;background:linear-gradient(135deg,#38d6c4,#7c5cff);color:#07090f}
.bv-hl-main{flex:1;min-width:0}
.bv-hl-title{font-weight:700}
.bv-hl-hook{font-style:italic;margin-top:4px;color:#cfd8ea}
.bv-hl-actions{display:flex;flex-direction:column;gap:5px}
`;

function injectCss() {
  if (document.getElementById("bv-ai-studio-css")) return;
  const st = document.createElement("style");
  st.id = "bv-ai-studio-css";
  st.textContent = AI_STUDIO_CSS;
  document.head.appendChild(st);
}

export function installAiStudio(host, registry) {
  injectCss();
  const { store, state, showToast, escapeHtml: esc, walletClient } = host;
  let settings = loadSettings();
  const saveSettings = () => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  };

  // ------------------------------------------------------------ transcript storage
  let cache = { ...(store.edl.transcripts || {}) };
  store.subscribe((edl, reason) => {
    if (reason === "replace") {
      cache = { ...(edl.transcripts || {}) };
    } else if (Object.keys(cache).length) {
      // Undo/redo snapshots taken before a transcription must not lose it.
      edl.transcripts = { ...cache, ...(edl.transcripts || {}) };
    }
    scheduleRender();
  });
  const transcripts = () => ({ ...cache, ...(store.edl.transcripts || {}) });
  function saveTranscript(mediaId, tr) {
    cache[mediaId] = tr;
    store.commit((d) => {
      d.transcripts = { ...(d.transcripts || {}), [mediaId]: tr };
    }, { reason: "transcript", skipUndo: true });
  }

  const v1MediaIds = () => {
    const ids = [];
    for (const c of [...store.edl.videoClips].filter((c) => c.track === "V1").sort((a, b) => a.timelineStartSec - b.timelineStartSec)) {
      const m = state.mediaPool.get(c.mediaId);
      if (m && m.kind !== "image" && m.hasAudio !== false && !ids.includes(c.mediaId)) ids.push(c.mediaId);
    }
    return ids;
  };
  const missingMedia = () => v1MediaIds().filter((id) => !transcripts()[id]);
  const tlWords = () => timelineWords(store.edl, transcripts());

  // ------------------------------------------------------------ cloud calls
  async function bearer() {
    let token = await walletClient.getBearerToken(false);
    if (!token) {
      showToast("Sign in with Google first (AI Cut panel → Sign In). New accounts get 30 free credits.", "error");
      return null;
    }
    return token;
  }

  /** AI calls go through "AI & costs": own key, Belvoid at cost, or credits, with the cost shown. */
  async function postAi(path, body, opts = {}) {
    if (host.ownAi) return host.ownAi.route(path, body, (b) => postAiServer(path, b, opts));
    return postAiServer(path, body, opts);
  }

  async function postAiServer(path, body, { timeoutMs = 90_000 } = {}) {
    let token = await bearer();
    if (!token) throw Object.assign(new Error("Please sign in to use AI tools."), { silent: true });
    const send = (tok) =>
      host.fetchWithTimeout(
        `${AI_API_BASE}/${path}`,
        { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${tok}` }, body: JSON.stringify(body) },
        timeoutMs
      );
    let res = await send(token);
    if (res.status === 401) {
      const fresh = await walletClient.getBearerToken(true);
      if (fresh) res = await send(fresh);
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || `The AI service answered ${res.status}.`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  const balance = () => {
    const b = Number(walletClient?.wallet?.balance);
    return Number.isFinite(b) ? b : null;
  };

  /** "3 credits", or "≈ ₹0.42 at cost" / "≈ ₹0.42 on your Gemini" for plan holders. */
  const priceText = (task, input, credits) =>
    host.ownAi ? host.ownAi.priceLabel(task, input, credits) : `${credits} credit${credits === 1 ? "" : "s"}`;
  const onPlan = () => Boolean(host.ownAi?.atCost || host.byok?.plan === "own_ai");

  function creditCheck(cost, what, task) {
    if (host.ownAi) return host.ownAi.gate(cost, what, task);
    const b = balance();
    if (b !== null && b < cost) {
      showToast(`${what} needs ${cost} credits and you have ${b}. Get Belvoid AI at cost (3 months or Lifetime, real provider prices) in AI & costs, or use the free tools.`, "error");
      document.querySelector("[data-buy-credits]")?.click?.();
      return false;
    }
    return true;
  }

  // ------------------------------------------------------------ transcription
  let job = null;

  async function audioChunkBase64(media, chunk) {
    if (isTauriRuntime() && media.sourcePath && !/^(blob:|https?:|data:)/i.test(media.sourcePath)) {
      const src = media.audioPath || media.sourcePath;
      const b64 = await invokeCommand("extract_audio_chunk", { inputPath: src, startSec: chunk.startSec, durSec: chunk.durSec });
      return { b64, mime: "audio/mpeg" };
    }
    // Browser preview: decode once, cut 16 kHz WAV pieces.
    media.__pcm16k ||= await fetch(media.playbackUrl).then((r) => r.arrayBuffer()).then(decodeToMono16k);
    const pcm = media.__pcm16k;
    const a = Math.floor(chunk.startSec * 16000);
    const b = Math.min(pcm.length, Math.floor((chunk.startSec + chunk.durSec) * 16000));
    return { b64: await blobToBase64(wavFromFloat(pcm.subarray(a, b), 16000)), mime: "audio/wav", pcm: pcm.subarray(a, b) };
  }

  async function speechMaskFor(b64, mime, pcm) {
    try {
      const samples = pcm || (await decodeToMono16k(base64ToBytes(b64).buffer));
      return speechMaskFromPcm(samples, 16000, 0.02);
    } catch {
      return null;
    }
  }

  async function transcribeMedia(mediaId, onProgress) {
    const media = state.mediaPool.get(mediaId);
    if (!media) throw new Error("That media file is no longer in the project.");
    const dur = Math.max(0.5, Number(media.durationSec) || 0);
    const browser = !isTauriRuntime();
    const chunks = planChunks(dur, browser ? 60 : 120, 2);
    const results = new Array(chunks.length);
    let done = 0;
    let language = "";
    const jobId = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    let next = 0;
    const worker = async () => {
      while (next < chunks.length) {
        if (job?.cancelled) throw Object.assign(new Error("Stopped."), { silent: true });
        const chunk = chunks[next++];
        const { b64, mime, pcm } = await audioChunkBase64(media, chunk);
        let data;
        for (let attempt = 0; ; attempt++) {
          try {
            data = await postAi("transcribe", {
              audioBase64: b64,
              audioMimeType: mime,
              durationSec: chunk.durSec,
              runId: `${jobId}_${chunk.index}_${attempt}`,
              scriptPref: settings.scriptPref,
              vocabulary: settings.vocabulary
            });
            break;
          } catch (err) {
            if (attempt >= 1 || [400, 401, 402, 413].includes(err.status)) throw err;
            await new Promise((r) => setTimeout(r, 1500));
          }
        }
        let words = normalizeWords(data.words || []);
        const mask = await speechMaskFor(b64, mime, pcm);
        if (mask) words = refineWordTimes(words, mask, 0.02);
        words = words.map((w) => ({ t: w.t, s: w.s + chunk.startSec, e: w.e + chunk.startSec }));
        results[chunk.index] = { chunk, words };
        if (!language && data.language && data.language !== "unknown") language = data.language;
        done += 1;
        onProgress?.(done, chunks.length);
      }
    };
    await Promise.all(Array.from({ length: Math.min(PARALLEL, chunks.length) }, worker));
    const words = mergeChunkWords(results);
    const tr = {
      v: TRANSCRIPT_VERSION,
      words,
      language: language || "unknown",
      scriptPref: settings.scriptPref,
      durationSec: dur,
      createdAt: new Date().toISOString()
    };
    saveTranscript(mediaId, tr);
    return tr;
  }

  async function transcribeAll({ force = false } = {}) {
    if (job) {
      showToast("A transcription is already running.");
      return false;
    }
    const ids = force ? v1MediaIds() : missingMedia();
    if (!ids.length) {
      if (!v1MediaIds().length) showToast("Put a video with speech on the main video track (V1) first.", "error");
      return Boolean(v1MediaIds().length);
    }
    const totalSec = ids.reduce((n, id) => n + (Number(state.mediaPool.get(id)?.durationSec) || 0), 0);
    const cost = ids.reduce((n, id) => n + transcribeCost(state.mediaPool.get(id)?.durationSec || 0, isTauriRuntime() ? 120 : 60), 0);
    if (!creditCheck(cost, "Transcription", "transcribe")) return false;
    if (!(await bearer())) return false;
    job = { cancelled: false, done: 0, total: 0, label: "" };
    renderDrawer();
    try {
      for (let k = 0; k < ids.length; k++) {
        const media = state.mediaPool.get(ids[k]);
        job.label = ids.length > 1 ? `${media?.name || "clip"} (${k + 1}/${ids.length})` : media?.name || "";
        await transcribeMedia(ids[k], (d, t) => {
          job.done = d;
          job.total = t;
          renderProgress();
        });
      }
      walletClient.refreshWallet?.().catch?.(() => {});
      const n = tlWords().length;
      showToast(n ? `Transcribed ${fmt(totalSec)} of speech: ${n} words, ${cost} credit${cost === 1 ? "" : "s"}.` : "No speech was found in this video. Nothing useful to cut by text.");
      return true;
    } catch (err) {
      if (!err.silent) showToast(plainError(err, "Transcription"), "error");
      walletClient.refreshWallet?.().catch?.(() => {});
      return false;
    } finally {
      job = null;
      renderDrawer();
    }
  }

  function plainError(err, what) {
    if (err?.status === 402) {
      const d = err.data || {};
      return `${what} needs ${d.required ?? "more"} credits and you have ${d.balance ?? 0}. Get Belvoid AI at cost (3 months or Lifetime, real provider prices) in AI & costs.`;
    }
    if (err?.status === 429) return "Too many AI requests in a short time. Please wait a few minutes.";
    if (err?.name === "AbortError") return `${what} took too long. Please check your internet and try again. Unused credits go back automatically.`;
    if (err?.name === "TypeError" || navigator.onLine === false) return "No internet connection. Your project is safe; try again when you are online.";
    return String(err?.message || `${what} failed. Please try again.`);
  }

  // ------------------------------------------------------------ edits
  function applyRemovals(byClip, label) {
    const ids = Object.keys(byClip || {});
    if (!ids.length) return 0;
    const clips = store.edl.videoClips.filter((c) => ids.includes(c.id));
    // Right-to-left so earlier timeline positions stay valid while V1 re-packs.
    clips.sort((a, b) => (b.timelineStartSec || 0) - (a.timelineStartSec || 0));
    const before = store.getTotalDuration();
    store.snapshotForUndo();
    for (const clip of clips) {
      const live = store.edl.videoClips.find((c) => c.id === clip.id);
      if (!live) continue;
      const keeps = keepRangesFromRemovals(live, byClip[clip.id]);
      if (!keeps.length) {
        store.commit((d) => {
          d.videoClips = d.videoClips.filter((c) => c.id !== live.id);
        }, { reason: "transcript-cut", skipUndo: true, trackManualAction: "cutsDeleted" });
        continue;
      }
      store.applyKeepRanges(live.id, keeps, { skipUndo: true });
      // Linked audio twins (detached audio of the same media on A tracks) follow the cut.
    }
    const removed = Math.max(0, before - store.getTotalDuration());
    rebuildCaptionsIfAuto();
    host.renderTimeline();
    host.renderPreviewNow();
    if (label) showToast(`${label} Removed ${removed.toFixed(1)} s. Ctrl+Z to undo.`);
    return removed;
  }

  function cutSelection() {
    const words = tlWords();
    const idx = [...selection].filter((i) => i < words.length);
    if (!idx.length) return;
    selection.clear();
    applyRemovals(removalRangesForWords(words, idx, store.edl), `Cut ${idx.length} word${idx.length === 1 ? "" : "s"}.`);
  }

  function keepOnlySelection() {
    const words = tlWords();
    const idx = [...selection].sort((a, b) => a - b);
    if (!idx.length) return;
    const t0 = Math.max(0, words[idx[0]].ts - 0.1);
    const t1 = words[idx[idx.length - 1]].te + 0.2;
    selection.clear();
    applyRemovals(removalsToKeepOnly(store.edl, t0, t1), "Kept only the selected part.");
  }

  function fillerPlan() {
    const words = tlWords();
    const idx = findFillerIndexes(words, { soft: settings.softFillers });
    return { words, idx };
  }

  function removeFillers() {
    const { words, idx } = fillerPlan();
    if (!idx.length) {
      showToast("No filler words or stutters found.");
      return;
    }
    const sample = [...new Set(idx.map((i) => words[i].t.toLowerCase()))].slice(0, 5).join(", ");
    applyRemovals(removalRangesForWords(words, idx, store.edl, { padSec: 0.02 }), `Removed ${idx.length} filler word${idx.length === 1 ? "" : "s"} (${sample}).`);
  }

  function shortenPauses() {
    const plan = pauseRanges(tlWords(), store.edl, { minPauseSec: settings.pauseSec, keepSec: 0.3 });
    const n = Object.values(plan).reduce((k, r) => k + r.length, 0);
    if (!n) {
      showToast(`No pauses longer than ${settings.pauseSec} s between words.`);
      return;
    }
    applyRemovals(plan, `Shortened ${n} pause${n === 1 ? "" : "s"}.`);
  }

  let autoCaptions = false;
  function makeCaptions({ silent = false } = {}) {
    const words = tlWords();
    if (!words.length) {
      if (!silent) showToast("Transcribe first: captions are made from the real speech.", "error");
      return 0;
    }
    const caps = buildCaptions(words, { aspectRatio: store.edl.aspectRatio });
    const devanagari = words.some((w) => /[ऀ-ॿ]/.test(w.t));
    store.commit(
      (d) => {
        const locked = (d.captions || []).filter((c) => c.userLocked);
        const free = caps.filter((c) => !locked.some((l) => l.startSec < c.endSec && l.endSec > c.startSec));
        d.captions = [...locked, ...free.map((c) => ({ id: `cap_${Math.random().toString(36).slice(2, 9)}`, ...c, userLocked: false, fromTranscript: true }))].sort((a, b) => a.startSec - b.startSec);
        d.burnCaptions = true;
        if (devanagari) d.captionStyle.fontName = "Noto Sans Devanagari";
      },
      { reason: "transcript-captions", trackManualAction: "captionEdits", skipUndo: silent }
    );
    autoCaptions = true;
    host.renderPreviewNow();
    if (!silent) showToast(`${caps.length} caption lines added from the real voice. Press Play to check them.`);
    return caps.length;
  }

  /** Keep transcript captions in step after cuts (only if they came from the transcript). */
  function rebuildCaptionsIfAuto() {
    const hasAuto = (store.edl.captions || []).some((c) => c.fromTranscript);
    if (autoCaptions || hasAuto) makeCaptions({ silent: true });
  }

  function editWord(i, text) {
    const w = tlWords()[i];
    if (!w) return;
    const tr = transcripts()[w.mediaId];
    if (!tr?.words?.[w.wi]) return;
    const words = tr.words.map((x, k) => (k === w.wi ? { ...x, t: text } : x));
    saveTranscript(w.mediaId, { ...tr, words });
    rebuildCaptionsIfAuto();
  }

  // ------------------------------------------------------------ drawer UI
  const selection = new Set();
  let anchor = -1;
  let drawer = null;
  let renderPending = false;
  let lastActive = -1;
  let searchTerm = "";

  function scheduleRender() {
    if (!drawer || renderPending) return;
    renderPending = true;
    requestAnimationFrame(() => {
      renderPending = false;
      renderDrawer();
    });
  }

  function ensureDrawer() {
    if (drawer) return drawer;
    drawer = document.createElement("aside");
    drawer.className = "bv-ai-drawer";
    drawer.setAttribute("aria-label", "Transcript editor");
    drawer.innerHTML = `
      <div class="bv-ai-head">
        <div><div class="bv-ai-title">Transcript</div><div class="bv-ai-sub">Edit the video by editing the text</div></div>
        <button type="button" class="bv-icon-btn" data-ai="close" aria-label="Close transcript">✕</button>
      </div>
      <div class="bv-ai-body"></div>`;
    document.body.appendChild(drawer);
    drawer.addEventListener("click", onDrawerClick);
    drawer.addEventListener("dblclick", onDrawerDblClick);
    drawer.addEventListener("keydown", onDrawerKey);
    drawer.addEventListener("input", (e) => {
      const t = e.target;
      if (t.dataset.ai === "search") {
        searchTerm = t.value.trim().toLowerCase();
        renderWords();
      } else if (t.dataset.ai === "vocab") {
        settings.vocabulary = t.value.slice(0, 300);
        saveSettings();
      }
    });
    drawer.addEventListener("change", (e) => {
      const t = e.target;
      if (t.dataset.ai === "script") {
        settings.scriptPref = t.value;
        saveSettings();
      } else if (t.dataset.ai === "soft") {
        settings.softFillers = t.checked;
        saveSettings();
        renderDrawer();
      } else if (t.dataset.ai === "pause") {
        settings.pauseSec = Number(t.value) || 0.7;
        saveSettings();
        renderDrawer();
      }
    });
    tickPlayhead();
    return drawer;
  }

  function openDrawer() {
    ensureDrawer().classList.add("open");
    document.body.classList.add("bv-ai-drawer-open");
    renderDrawer();
  }
  function closeDrawer() {
    drawer?.classList.remove("open");
    document.body.classList.remove("bv-ai-drawer-open");
  }
  const isOpen = () => Boolean(drawer?.classList.contains("open"));

  function renderProgress() {
    const fillEl = drawer?.querySelector(".bv-ai-progress-fill");
    const labelEl = drawer?.querySelector(".bv-ai-progress-label");
    if (!fillEl || !labelEl || !job) return;
    const pct = job.total ? Math.round((job.done / job.total) * 100) : 3;
    fillEl.style.width = `${Math.max(3, pct)}%`;
    labelEl.textContent = `Listening… ${job.label} ${job.total ? `${job.done}/${job.total} parts` : ""}`;
  }

  function renderDrawer() {
    if (!drawer) return;
    const body = drawer.querySelector(".bv-ai-body");
    const ids = v1MediaIds();
    const missing = missingMedia();
    const words = tlWords();
    if (job) {
      body.innerHTML = `
        <div class="bv-ai-card">
          <div class="bv-ai-progress"><div class="bv-ai-progress-fill"></div></div>
          <div class="bv-ai-progress-label bv-ai-muted">Listening…</div>
          <p class="bv-ai-muted">Long videos are sent in 2-minute pieces, three at a time. You can keep editing.</p>
          <button type="button" class="btn btn-xs" data-ai="stop">Stop</button>
        </div>`;
      renderProgress();
      return;
    }
    if (!ids.length) {
      body.innerHTML = `<div class="bv-ai-card"><p>Put a video with speech on the main track (V1), then come back here.</p><p class="bv-ai-muted">Import with <b>+ Import</b> or Ctrl+I.</p></div>`;
      return;
    }
    if (missing.length) {
      const dur = missing.reduce((n, id) => n + (Number(state.mediaPool.get(id)?.durationSec) || 0), 0);
      const cost = missing.reduce((n, id) => n + transcribeCost(state.mediaPool.get(id)?.durationSec || 0, isTauriRuntime() ? 120 : 60), 0);
      const b = balance();
      body.innerHTML = `
        <div class="bv-ai-card">
          <div class="bv-ai-card-title">Turn the speech into text</div>
          <p class="bv-ai-muted">Word-by-word, with exact timing. Then delete words to cut the video, remove fillers, and make captions that follow the voice.</p>
          <label class="bv-ai-field">Write Hindi as
            <select data-ai="script">
              <option value="auto"${settings.scriptPref === "auto" ? " selected" : ""}>As spoken (Hindi in Devanagari, English in English)</option>
              <option value="latin"${settings.scriptPref === "latin" ? " selected" : ""}>Hinglish in English letters (kya baat hai)</option>
              <option value="devanagari"${settings.scriptPref === "devanagari" ? " selected" : ""}>Hindi in Devanagari (क्या बात है)</option>
            </select>
          </label>
          <label class="bv-ai-field">Names or words to spell exactly (optional)
            <input type="text" data-ai="vocab" maxlength="300" placeholder="e.g. Belvoid, Raipur, SIP, Nifty" value="${esc(settings.vocabulary)}">
          </label>
          <button type="button" class="btn btn-primary bv-ai-wide" data-ai="transcribe">Transcribe ${fmt(dur)} · ${priceText("transcribe", { durationSec: dur }, cost)}</button>
          <div class="bv-ai-muted bv-ai-small">${onPlan() ? "You pay the real AI price, shown before and after. If anything fails, you pay nothing." : `1 credit per minute of video${b !== null ? ` · You have ${b}` : ""}. If anything fails, the credits go back automatically.`}</div>
        </div>
        ${words.length ? renderEditorHtml(words) : ""}`;
      if (words.length) renderWords();
      return;
    }
    body.innerHTML = renderEditorHtml(words);
    renderWords();
  }

  function renderEditorHtml(words) {
    const fill = findFillerIndexes(words, { soft: settings.softFillers }).length;
    const pauses = Object.values(pauseRanges(words, store.edl, { minPauseSec: settings.pauseSec })).reduce((n, r) => n + r.length, 0);
    const reframeable = reframeTargets().length;
    return `
      <div class="bv-ai-tools">
        <button type="button" class="btn btn-xs" data-ai="fillers" title="Cuts um, uh, hmm and repeated words">Remove fillers${fill ? ` (${fill})` : ""} · free</button>
        <button type="button" class="btn btn-xs" data-ai="pauses" title="Shortens gaps between words to 0.3 s">Shorten pauses${pauses ? ` (${pauses})` : ""} · free</button>
        <button type="button" class="btn btn-xs btn-primary" data-ai="captions" title="Word-by-word captions timed to the voice">Make captions · free</button>
        <button type="button" class="btn btn-xs" data-ai="highlights" title="Finds the best self-contained Shorts in a long video">Find best clips · ${AI_PRICES.highlights}+ cr</button>
        <button type="button" class="btn btn-xs" data-ai="reframe" title="Keeps the speaker in frame when a wide video is shown vertically"${reframeable ? "" : " disabled"}>Smart Reframe · ~1 cr/30 s</button>
      </div>
      <div class="bv-ai-options">
        <label><input type="checkbox" data-ai="soft"${settings.softFillers ? " checked" : ""}> Also "basically", "matlab", "you know"</label>
        <label>Pauses over <select data-ai="pause">${[0.5, 0.7, 1, 1.5].map((v) => `<option value="${v}"${settings.pauseSec === v ? " selected" : ""}>${v} s</option>`).join("")}</select></label>
      </div>
      <div class="bv-ai-searchrow">
        <input type="search" data-ai="search" placeholder="Find in transcript…" value="${esc(searchTerm)}" aria-label="Find in transcript">
        <button type="button" class="btn btn-xs" data-ai="copy" title="Copy the transcript with timestamps">Copy</button>
        <button type="button" class="btn btn-xs" data-ai="retranscribe" title="Transcribe again (uses credits)">Redo</button>
      </div>
      <div class="bv-ai-selbar" hidden>
        <span class="bv-ai-selcount"></span>
        <button type="button" class="btn btn-xs btn-danger" data-ai="cut">Cut words (Del)</button>
        <button type="button" class="btn btn-xs" data-ai="keeponly">Keep only this</button>
        <button type="button" class="btn btn-xs" data-ai="clearsel">Clear</button>
      </div>
      <div class="bv-ai-words" tabindex="0" role="listbox" aria-multiselectable="true" aria-label="Transcript words. Click to jump, Shift+click to select, Delete to cut."></div>
      <div class="bv-ai-muted bv-ai-small">Click a word to jump there · Shift+click or drag to select · Delete cuts it from the video · Double-click fixes a word · Ctrl+Z undoes</div>`;
  }

  function renderWords() {
    const box = drawer?.querySelector(".bv-ai-words");
    if (!box) return;
    const words = tlWords();
    const fillers = new Set(findFillerIndexes(words, { soft: settings.softFillers }));
    let html = "";
    let lastTs = -99;
    words.forEach((w, i) => {
      if (w.ts - lastTs > 1.2 || i === 0) html += `${i ? "</p>" : ""}<p class="bv-ai-para"><span class="bv-ai-stamp">${fmt(w.ts)}</span>`;
      const cls = ["bv-w"];
      if (selection.has(i)) cls.push("sel");
      if (fillers.has(i)) cls.push("filler");
      if (searchTerm && w.t.toLowerCase().includes(searchTerm)) cls.push("hit");
      html += `<span class="${cls.join(" ")}" data-i="${i}">${esc(w.t)}</span> `;
      lastTs = w.te;
    });
    box.innerHTML = words.length ? `${html}</p>` : `<p class="bv-ai-muted">No speech on the timeline yet.</p>`;
    lastActive = -1;
    updateSelBar();
  }

  function updateSelBar() {
    const bar = drawer?.querySelector(".bv-ai-selbar");
    if (!bar) return;
    bar.hidden = selection.size === 0;
    const words = tlWords();
    const idx = [...selection].sort((a, b) => a - b);
    if (idx.length) {
      const secs = words[idx[idx.length - 1]]?.te - words[idx[0]]?.ts;
      bar.querySelector(".bv-ai-selcount").textContent = `${idx.length} word${idx.length === 1 ? "" : "s"} · ${Number.isFinite(secs) ? secs.toFixed(1) : "0"} s`;
    }
    drawer.querySelectorAll(".bv-w").forEach((el) => el.classList.toggle("sel", selection.has(Number(el.dataset.i))));
  }

  function seekTo(sec) {
    state.playheadSec = Math.max(0, sec);
    host.updatePlayheadUi();
    host.renderPreviewNow();
  }

  let dragFrom = -1;
  function onDrawerClick(e) {
    const btn = e.target.closest("[data-ai]");
    const word = e.target.closest(".bv-w");
    if (word) {
      const i = Number(word.dataset.i);
      if (e.shiftKey && anchor >= 0) {
        selection.clear();
        for (let k = Math.min(anchor, i); k <= Math.max(anchor, i); k++) selection.add(k);
      } else if (e.ctrlKey || e.metaKey) {
        selection.has(i) ? selection.delete(i) : selection.add(i);
        anchor = i;
      } else {
        selection.clear();
        anchor = i;
        const w = tlWords()[i];
        if (w) seekTo(w.ts);
      }
      updateSelBar();
      drawer.querySelector(".bv-ai-words")?.focus({ preventScroll: true });
      return;
    }
    if (!btn) return;
    const a = btn.dataset.ai;
    if (a === "close") closeDrawer();
    else if (a === "transcribe") transcribeAll();
    else if (a === "retranscribe") {
      const cost = v1MediaIds().reduce((n, id) => n + transcribeCost(state.mediaPool.get(id)?.durationSec || 0), 0);
      openModal({
        title: "Transcribe again?",
        bodyHtml: `<p>This replaces the current transcript (your word fixes too) and uses about <b>${cost} credits</b>. Your cuts stay as they are.</p>`,
        actions: [
          { label: "Cancel" },
          { label: `Transcribe again · ${cost} cr`, kind: "primary", onClick: () => { transcribeAll({ force: true }); } }
        ]
      });
    } else if (a === "stop" && job) job.cancelled = true;
    else if (a === "fillers") removeFillers();
    else if (a === "pauses") shortenPauses();
    else if (a === "captions") makeCaptions();
    else if (a === "highlights") openHighlights();
    else if (a === "reframe") openReframe();
    else if (a === "cut") cutSelection();
    else if (a === "keeponly") keepOnlySelection();
    else if (a === "clearsel") {
      selection.clear();
      updateSelBar();
    } else if (a === "copy") {
      const text = transcriptText(tlWords());
      navigator.clipboard?.writeText(text).then(
        () => showToast("Transcript copied with timestamps."),
        () => showToast("Could not copy. Select the text and press Ctrl+C.", "error")
      );
    }
  }

  function onDrawerDblClick(e) {
    const word = e.target.closest(".bv-w");
    if (!word) return;
    const i = Number(word.dataset.i);
    const w = tlWords()[i];
    if (!w) return;
    const input = document.createElement("input");
    input.type = "text";
    input.className = "bv-w-edit";
    input.value = w.t;
    input.setAttribute("aria-label", "Fix this word");
    word.replaceWith(input);
    input.focus();
    input.select();
    let done = false;
    const finish = (save) => {
      if (done) return;
      done = true;
      const v = input.value.replace(/\s+/g, " ").trim();
      if (save && v && v !== w.t) editWord(i, v);
      renderWords();
    };
    input.addEventListener("keydown", (ev) => {
      ev.stopPropagation();
      if (ev.key === "Enter") finish(true);
      if (ev.key === "Escape") finish(false);
    });
    input.addEventListener("blur", () => finish(true));
  }

  function onDrawerKey(e) {
    if (e.target.matches("input, select, textarea")) return;
    if ((e.key === "Delete" || e.key === "Backspace") && selection.size) {
      e.preventDefault();
      e.stopPropagation();
      cutSelection();
    } else if (e.key === "Escape" && selection.size) {
      e.preventDefault();
      selection.clear();
      updateSelBar();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a" && drawer.querySelector(".bv-ai-words")?.contains(e.target)) {
      e.preventDefault();
      tlWords().forEach((_, i) => selection.add(i));
      updateSelBar();
    }
  }

  // Drag-select across words.
  document.addEventListener("mousedown", (e) => {
    const w = e.target.closest?.(".bv-ai-drawer .bv-w");
    dragFrom = w && !e.shiftKey && !e.ctrlKey ? Number(w.dataset.i) : -1;
  });
  document.addEventListener("mouseover", (e) => {
    if (dragFrom < 0 || !(e.buttons & 1)) return;
    const w = e.target.closest?.(".bv-ai-drawer .bv-w");
    if (!w) return;
    const i = Number(w.dataset.i);
    if (i === dragFrom) return;
    selection.clear();
    for (let k = Math.min(dragFrom, i); k <= Math.max(dragFrom, i); k++) selection.add(k);
    anchor = dragFrom;
    updateSelBar();
  });
  document.addEventListener("mouseup", () => {
    dragFrom = -1;
  });

  function tickPlayhead() {
    const step = () => {
      if (drawer && isOpen()) {
        const words = drawer.querySelectorAll(".bv-w");
        if (words.length) {
          const tl = tlWords();
          const t = state.playheadSec;
          let lo = 0;
          let hi = tl.length - 1;
          let found = -1;
          while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            if (tl[mid].ts <= t) {
              found = mid;
              lo = mid + 1;
            } else hi = mid - 1;
          }
          if (found >= 0 && t > tl[found].te + 0.4) found = -1;
          if (found !== lastActive) {
            drawer.querySelector(".bv-w.now")?.classList.remove("now");
            const el = drawer.querySelector(`.bv-w[data-i="${found}"]`);
            if (el) {
              el.classList.add("now");
              if (state.isPlaying || state.shuttleSpeed) el.scrollIntoView({ block: "nearest" });
            }
            lastActive = found;
          }
        }
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ------------------------------------------------------------ best clips
  async function ensureTranscript() {
    if (!missingMedia().length && tlWords().length) return true;
    openDrawer();
    showToast("First let's turn the speech into text (needed for this tool).");
    return false;
  }

  function openHighlights() {
    if (!tlWords().length) {
      ensureTranscript();
      return;
    }
    const sentences = sentencesFromWords(tlWords());
    const total = sentences.length ? sentences[sentences.length - 1].te - sentences[0].ts : 0;
    const cost = Math.max(1, Math.ceil(total / 1200)) * AI_PRICES.highlights;
    let results = null;
    const modal = openModal({
      title: "Find best clips",
      subtitle: "Self-contained Shorts with a strong hook, picked from what is said",
      wide: true,
      bodyHtml: `
        <div class="bv-hl-form">
          <label>How many <select data-hl="count">${[3, 5, 8].map((n) => `<option${n === 5 ? " selected" : ""}>${n}</option>`).join("")}</select></label>
          <label>Length <select data-hl="len">
            <option value="15-35">15–35 s (Shorts)</option>
            <option value="25-60" selected>25–60 s (Reels)</option>
            <option value="45-90">45–90 s</option>
          </select></label>
          <label class="bv-hl-notes">What to look for (optional) <input type="text" data-hl="notes" maxlength="200" placeholder="e.g. money tips, funny moments, the product demo"></label>
        </div>
        <div class="bv-hl-results"><p class="bv-ai-muted">Uses ${priceText("highlights", { sentences: Math.ceil(total / 6) }, cost)} for this ${fmt(total)} video${onPlan() ? "" : " (3 per 20 minutes)"}. Nothing is cut until you choose a clip.</p></div>`,
      actions: [
        { label: "Close" },
        {
          label: `Find clips · ${onPlan() ? priceText("highlights", { sentences: Math.ceil(total / 6) }, cost) : `${cost} cr`}`,
          kind: "primary",
          onClick: async () => {
            if (!creditCheck(cost, "Finding clips", "highlights")) return false;
            const root = modal.el;
            const box = root.querySelector(".bv-hl-results");
            const [minSec, maxSec] = root.querySelector("[data-hl=len]").value.split("-").map(Number);
            box.innerHTML = `<p class="bv-ai-muted">Reading the whole video… this takes 10–40 seconds.</p>`;
            try {
              const data = await postAi("ai-assist", {
                task: "highlights",
                sentences: sentences.map((s) => ({ text: s.text, ts: s.ts, te: s.te })),
                count: Number(root.querySelector("[data-hl=count]").value),
                minSec,
                maxSec,
                notes: root.querySelector("[data-hl=notes]").value,
                runId: Date.now().toString(36)
              }, { timeoutMs: 75_000 });
              results = sanitizeHighlights(data.clips, sentences, { minSec: Math.max(3, minSec - 10), maxSec: maxSec + 10 });
              walletClient.refreshWallet?.().catch?.(() => {});
              box.innerHTML = results.length
                ? results
                    .map(
                      (h, k) => `
                  <div class="bv-hl-item">
                    <div class="bv-hl-score" title="How likely it is to hold attention">${h.score}</div>
                    <div class="bv-hl-main">
                      <div class="bv-hl-title">${esc(h.title)}</div>
                      <div class="bv-ai-muted bv-ai-small">${fmt(h.ts)}–${fmt(h.te)} · ${(h.te - h.ts).toFixed(0)} s</div>
                      ${h.hook ? `<div class="bv-hl-hook">“${esc(h.hook)}”</div>` : ""}
                      ${h.reason ? `<div class="bv-ai-muted bv-ai-small">${esc(h.reason)}</div>` : ""}
                    </div>
                    <div class="bv-hl-actions">
                      <button type="button" class="btn btn-xs" data-hl-play="${k}">▶ Preview</button>
                      <button type="button" class="btn btn-xs btn-primary" data-hl-use="${k}">Keep only this</button>
                    </div>
                  </div>`
                    )
                    .join("")
                : `<p>No strong clips were found. Try a different length or describe what to look for.</p>`;
            } catch (err) {
              if (!err.silent) box.innerHTML = `<p class="bv-ai-error">${esc(plainError(err, "Finding clips"))}</p>`;
            }
            return false;
          }
        }
      ]
    });
    const root = modal.el;
    root.addEventListener("click", (e) => {
      const play = e.target.closest("[data-hl-play]");
      const use = e.target.closest("[data-hl-use]");
      if (play && results) {
        const h = results[Number(play.dataset.hlPlay)];
        seekTo(h.ts);
        if (!state.isPlaying) host.togglePlayPause?.();
      } else if (use && results) {
        const h = results[Number(use.dataset.hlUse)];
        if (state.isPlaying || state.shuttleSpeed) host.togglePlayPause?.();
        applyRemovals(removalsToKeepOnly(store.edl, h.ts, h.te), `Kept “${h.title}”.`);
        if (h.title && /^Untitled/i.test(store.edl.projectTitle || "Untitled")) {
          store.commit((d) => {
            d.projectTitle = h.title.slice(0, 64);
          }, { reason: "title", skipUndo: true });
        }
        seekTo(0);
        modal.close();
        showToast("Clip kept. Next: Smart Reframe for 9:16, Make captions, then Export (Ctrl+E). Ctrl+Z brings the full video back.");
      }
    });
  }

  // ------------------------------------------------------------ smart reframe
  function reframeTargets() {
    const ar = store.edl.width / Math.max(1, store.edl.height);
    return store.edl.videoClips.filter((c) => {
      if (c.track !== "V1") return false;
      const m = state.mediaPool.get(c.mediaId);
      if (!m || m.kind !== "video") return false;
      const w = Number(m.width) || 0;
      const h = Number(m.height) || 0;
      return w > 0 && h > 0 && w / h > ar * 1.15;
    });
  }

  function reframePlan() {
    return reframeTargets().map((c) => {
      const srcLen = Math.max(0.1, c.endSec - c.startSec);
      const n = Math.max(2, Math.min(90, Math.round(srcLen / 1.0)));
      return { clip: c, n };
    });
  }

  function openReframe() {
    const plan = reframePlan();
    if (!plan.length) {
      showToast("Smart Reframe is for wide videos in a taller frame. Switch the project to 9:16 (View → Aspect 9:16) with a 16:9 video on V1.", "error");
      return;
    }
    const cost = Math.max(1, Math.ceil(plan.reduce((n, p) => n + p.n, 0) / 30)) * AI_PRICES.reframePer30Frames;
    openModal({
      title: "Smart Reframe",
      subtitle: `Keep the speaker in a ${store.edl.aspectRatio} frame`,
      bodyHtml: `<p>Belvoid looks at about one frame per second of ${plan.length} clip${plan.length === 1 ? "" : "s"} on V1, finds the person speaking (or the main subject) and moves the frame smoothly to follow them, like a camera operator.</p>
        <p class="bv-ai-muted">Uses <b>${priceText("reframe", { frames: plan.reduce((n, p) => n + p.n, 0) }, cost)}</b>. You can fine-tune the position afterwards in the Inspector (Position X keyframes). Ctrl+Z undoes it.</p>`,
      actions: [
        { label: "Cancel" },
        { label: `Reframe · ${cost} cr`, kind: "primary", onClick: () => { runReframe(plan, cost); } }
      ]
    });
  }

  async function grabFrames(media, times) {
    const v = document.createElement("video");
    v.muted = true;
    v.preload = "auto";
    v.crossOrigin = "anonymous";
    v.src = media.playbackUrl;
    await new Promise((res, rej) => {
      v.onloadeddata = res;
      v.onerror = () => rej(new Error("Could not open the video to look at it."));
      setTimeout(() => rej(new Error("The video took too long to open.")), 15000);
    });
    const W = 320;
    const H = Math.round((W * (v.videoHeight || 9)) / (v.videoWidth || 16));
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const out = [];
    for (const t of times) {
      await new Promise((res) => {
        const done = () => {
          v.removeEventListener("seeked", done);
          res();
        };
        v.addEventListener("seeked", done);
        v.currentTime = Math.min(Math.max(0, t), Math.max(0, (v.duration || t) - 0.05));
        setTimeout(done, 3000);
      });
      ctx.drawImage(v, 0, 0, W, H);
      const blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.72));
      out.push(blob ? await blobToBase64(blob) : "");
    }
    v.removeAttribute("src");
    v.load();
    return out;
  }

  async function runReframe(plan, cost) {
    if (!creditCheck(cost, "Smart Reframe", "reframe")) return;
    if (!(await bearer())) return;
    const results = [];
    showToast("Smart Reframe: looking at the video…");
    try {
      // 1) Sample frames from every clip, 2) send them in shared batches of 30 (1 credit each).
      const all = [];
      for (const p of plan) {
        const media = state.mediaPool.get(p.clip.mediaId);
        const srcLen = p.clip.endSec - p.clip.startSec;
        const times = Array.from({ length: p.n }, (_, i) => p.clip.startSec + (srcLen * (i + 0.5)) / p.n);
        const frames = await grabFrames(media, times);
        frames.forEach((jpegBase64, k) => all.push({ plan: p, t: times[k], jpegBase64 }));
      }
      const points = new Array(all.length).fill(null);
      for (let b = 0; b < all.length; b += 30) {
        const batch = all.slice(b, b + 30);
        const data = await postAi("ai-assist", { task: "reframe", frames: batch.map((f) => ({ t: f.t, jpegBase64: f.jpegBase64 })), runId: `${Date.now().toString(36)}_${b}` });
        (data.points || []).forEach((pt, k) => {
          if (b + k < points.length) points[b + k] = pt;
        });
      }
      for (const p of plan) {
        const media = state.mediaPool.get(p.clip.mediaId);
        const sp = Math.max(0.25, Number(p.clip.speed) || 1);
        const samples = all
          .map((f, k) => (f.plan === p ? { t: (f.t - p.clip.startSec) / sp, x: points[k]?.x ?? null } : null))
          .filter(Boolean);
        const scale = Math.max(1, Number(p.clip.scale) || 1) * (p.clip.zoomPunch ? 1.12 : 1);
        const r = reframeKeyframes(samples, {
          srcW: Number(media.width) || 1920,
          srcH: Number(media.height) || 1080,
          canvasW: store.edl.width,
          canvasH: store.edl.height,
          scale
        });
        if (r) results.push({ clipId: p.clip.id, ...r });
      }
    } catch (err) {
      if (!err.silent) showToast(plainError(err, "Smart Reframe"), "error");
      walletClient.refreshWallet?.().catch?.(() => {});
      if (!results.length) return;
    }
    store.commit(
      (d) => {
        for (const r of results) {
          const c = d.videoClips.find((x) => x.id === r.clipId);
          if (!c) continue;
          c.fitMode = "fill";
          c.keyframes = { ...(c.keyframes || {}) };
          if (r.keys.length >= 2) {
            c.keyframes.posX = r.keys;
            c.posX = r.keys[0].v;
          } else {
            delete c.keyframes.posX;
            c.posX = r.keys[0]?.v || 0;
          }
          c.userLocked = true;
        }
      },
      { reason: "smart-reframe", trackManualAction: "transformEdits" }
    );
    walletClient.refreshWallet?.().catch?.(() => {});
    host.renderTimeline();
    host.renderInspector?.();
    host.renderPreviewNow();
    showToast(`Smart Reframe done on ${results.length} clip${results.length === 1 ? "" : "s"}. Press Play to check. Ctrl+Z undoes it.`);
  }

  // ------------------------------------------------------------ AI Auto-Cut integration
  /** Compact timed transcript for the AI Director (source time per clip). */
  function directorTranscript() {
    const trs = transcripts();
    const out = [];
    for (const [mediaId, tr] of Object.entries(trs)) {
      if (!state.mediaPool.has(mediaId) || !tr?.words?.length) continue;
      out.push({ clipId: mediaId, words: tr.words.slice(0, 2500).map((w) => [w.t, w.s, w.e]) });
    }
    return out.length ? out : null;
  }

  /** After the AI Director applies its cut, replace its guessed captions with voice-timed ones. */
  function afterAutoCut() {
    if (!tlWords().length) return false;
    autoCaptions = true;
    makeCaptions({ silent: true });
    return true;
  }

  // ------------------------------------------------------------ commands
  const reg = (id, title, run, extra = {}) => registry.register({ id, title, group: "AI", run, ...extra });
  reg("ai.transcript", "Transcript Editor (edit video by text)", () => (isOpen() ? closeDrawer() : openDrawer()), { keywords: "text based editing descript words speech to text stt", checked: () => isOpen() });
  reg("ai.transcribe", "Transcribe Speech (price shown first)", () => {
    openDrawer();
    transcribeAll();
  }, { keywords: "speech to text stt subtitles hindi hinglish" });
  reg("ai.captions", "Captions from Speech", async () => {
    if (!tlWords().length) {
      openDrawer();
      if (!(await transcribeAll())) return;
    }
    makeCaptions();
  }, { keywords: "subtitles karaoke word by word auto captions" });
  reg("ai.fillers", "Remove Filler Words (um, uh)", () => (tlWords().length ? removeFillers() : ensureTranscript()), { keywords: "um uh hmm stutter clean" });
  reg("ai.pauses", "Shorten Pauses Between Words", () => (tlWords().length ? shortenPauses() : ensureTranscript()), { keywords: "silence gaps dead air" });
  reg("ai.highlights", "Find Best Clips (long video → Shorts)", () => openHighlights(), { keywords: "highlights clips shorts reels viral moments opus" });
  reg("ai.reframe", "Smart Reframe (follow the speaker)", () => openReframe(), { keywords: "auto reframe 9:16 vertical crop track face subject" });

  return {
    openDrawer,
    closeDrawer,
    isOpen,
    transcribeAll,
    makeCaptions,
    removeFillers,
    openHighlights,
    openReframe,
    directorTranscript,
    afterAutoCut,
    hasTranscript: () => tlWords().length > 0,
    timelineWords: tlWords
  };
}
