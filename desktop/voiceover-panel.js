/**
 * Belvoid Studio — AI Voiceover panel (`desktop/voiceover-panel.js`, 2.9.0)
 *
 * Type or paste a script (or let the AI write one), translate it to Hinglish / Hindi / 10 more
 * Indian languages, pick a voice, and get a real voiceover on the Voiceover track (A2) at the
 * playhead. Runs on Belvoid credits; the price is shown before anything runs.
 *
 * Sarvam Bulbul makes the voice; if Sarvam is down, Gemini's voice takes over automatically
 * (server side, see api/_lib/ai-fallback.js). Long scripts are split into parts of up to 600
 * characters at sentence ends, made one by one, and joined into one WAV on this PC.
 */

import { openModal } from "./belvoid-shell.js";
import { isTauriRuntime, saveTempAudioAsset } from "./tauri-bridge.js";
import { AI_API_BASE } from "./firebase-wallet.js";
import {
  VOICE_LANGS,
  VOICES,
  TRANSLATE_TARGETS,
  VOICE_PRICES,
  PROVIDER_NAMES,
  splitScript,
  scriptCost,
  voiceoverCost,
  estimateSpeechSec,
  joinParts,
  wavBytes
} from "./voice-core.js";

const SETTINGS_KEY = "belvoid_voiceover_settings";
const OUT_RATE = 24000;

const CSS = `
.bv-vox{display:flex;flex-direction:column;gap:10px;min-width:min(620px,86vw)}
.bv-vox-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.bv-vox-row label{display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:#aab6cc}
.bv-vox textarea{width:100%;min-height:140px;resize:vertical;font-size:13.5px;line-height:1.5;padding:8px;border-radius:8px;background:#0c1018;color:#e6edf8;border:1px solid var(--border-strong,#2f3b55)}
.bv-vox-brief{flex:1;min-width:220px}
.bv-vox-brief input{width:100%}
.bv-vox-price{padding:8px 10px;border-radius:8px;background:rgba(56,214,196,.09);border:1px solid rgba(56,214,196,.35);font-size:12.5px}
.bv-vox-price b{color:#fff}
.bv-vox-status{font-size:12px;color:#8d9ab3;min-height:16px}
.bv-vox-status.err{color:#ff8a8a}
.bv-vox-status.ok{color:#7ce3b3}
.bv-vox-sep{height:1px;background:var(--border,#212a3d);margin:2px 0}
.bv-vox-hint{font-size:11px;color:#7d8aa3}
`;

function injectCss() {
  if (document.getElementById("bv-vox-css")) return;
  const st = document.createElement("style");
  st.id = "bv-vox-css";
  st.textContent = CSS;
  document.head.appendChild(st);
}

function loadSettings() {
  try {
    return { language: "hi-IN", voice: "priya", pace: 1, target: "hinglish", seconds: 30, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") || {}) };
  } catch {
    return { language: "hi-IN", voice: "priya", pace: 1, target: "hinglish", seconds: 30 };
  }
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function bytesToBase64(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

function peaks(samples, buckets = 160) {
  const out = [];
  const step = Math.max(1, Math.floor(samples.length / buckets));
  for (let b = 0; b < buckets; b++) {
    let m = 0;
    for (let i = b * step; i < Math.min(samples.length, (b + 1) * step); i++) m = Math.max(m, Math.abs(samples[i]));
    out.push(Math.round(m * 100) / 100);
  }
  return out;
}

/** Decode any audio bytes and resample to mono OUT_RATE. */
async function decodeMono(bytes) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  let buf;
  try {
    buf = await ctx.decodeAudioData(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  } finally {
    ctx.close?.().catch?.(() => {});
  }
  const Off = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const off = new Off(1, Math.max(1, Math.ceil(buf.duration * OUT_RATE)), OUT_RATE);
  const src = off.createBufferSource();
  src.buffer = buf;
  src.connect(off.destination);
  src.start();
  const rendered = await off.startRendering();
  return rendered.getChannelData(0).slice();
}

export function installVoiceover(host, registry) {
  injectCss();
  const { store, state, showToast, escapeHtml: esc, walletClient } = host;
  let settings = loadSettings();
  let made = 0;
  const save = () => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  };

  const balance = () => {
    const b = Number(walletClient?.wallet?.balance);
    return Number.isFinite(b) ? b : null;
  };

  const costNote = (d) => (d?.cost ? `real cost ₹${Number(d.cost.inr || 0).toFixed(2)}` : "no credits");

  async function postAssist(body, timeoutMs = 60_000) {
    if (host.ownAi) return host.ownAi.route("ai-assist", body, (b) => postAssistServer(b, timeoutMs));
    return postAssistServer(body, timeoutMs);
  }

  async function postAssistServer(body, timeoutMs = 60_000) {
    let token = await walletClient.getBearerToken(false);
    if (!token) {
      const err = new Error("Sign in with Google first (AI Cut panel → Sign In). New accounts get 30 free credits.");
      err.status = 401;
      throw err;
    }
    const send = (tok) =>
      host.fetchWithTimeout(
        `${AI_API_BASE}/ai-assist`,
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

  const providerNote = (data) => {
    const by = PROVIDER_NAMES[data?.provider] || data?.provider || "AI";
    const fell = (data?.fellBack || []).map((p) => PROVIDER_NAMES[p] || p);
    return fell.length ? `${by} (stood in for ${fell.join(", ")})` : by;
  };

  async function addToTimeline(samples, startAt, label) {
    const bytes = wavBytes(samples, OUT_RATE);
    const durationSec = samples.length / OUT_RATE;
    made += 1;
    const name = `${label} ${made}.wav`;
    let entry;
    if (isTauriRuntime()) {
      const path = await saveTempAudioAsset(name, bytesToBase64(bytes));
      entry = { name, kind: "audio", path, isNativePath: true };
    } else {
      const url = URL.createObjectURL(new Blob([bytes], { type: "audio/wav" }));
      entry = { name, kind: "audio", path: name, isNativePath: false, objectUrl: url };
    }
    Object.assign(entry, { durationSec, durationProbed: true, hasAudio: true, peaks: peaks(samples) });
    const [asset] = await host.ingestMediaEntries([entry], { autoPlace: false });
    const id = store.addMediaToTimeline(asset, "A2");
    store.commit(
      (edl) => {
        const c = edl.audioClips.find((x) => x.id === id);
        if (c) {
          c.timelineStartSec = Math.round(startAt * 1000) / 1000;
          c.role = "dialogue";
          c.aiVoice = true;
        }
      },
      { reason: "ai-voiceover-place", skipUndo: true }
    );
    host.renderTimeline?.();
    host.renderPreviewNow?.();
    return { name, durationSec, id };
  }

  /**
   * Make a voiceover from `text` (any length). Exposed for Autopilot / Get top output.
   * Returns { name, durationSec, credits, provider } or throws.
   */
  async function makeVoiceover(text, { language = settings.language, voice = settings.voice, pace = settings.pace, startAt = state.playheadSec, onProgress = null } = {}) {
    const parts = splitScript(text);
    if (!parts.length) throw new Error("Type the voiceover script first.");
    const cost = scriptCost(text);
    const b = balance();
    // Plan holders pay the real price (AI balance or their own key), never credits.
    if (!host.ownAi?.atCost && b !== null && b < cost) {
      const err = new Error(`This voiceover needs ${cost} credits and you have ${b}. Get Belvoid AI at cost (3 months or Lifetime, real provider prices) in AI & costs.`);
      err.status = 402;
      throw err;
    }
    const runBase = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    const chunks = [];
    let credits = 0;
    let last = null;
    let failure = null;
    for (let i = 0; i < parts.length; i++) {
      onProgress?.(i, parts.length);
      try {
        const data = await postAssist({ task: "voiceover", text: parts[i], language, voice, pace, runId: `${runBase}_${i}` });
        credits += Number(data.creditsCharged) || 0;
        last = data;
        chunks.push(await decodeMono(base64ToBytes(String(data.audioBase64 || ""))));
      } catch (err) {
        failure = err;
        break;
      }
    }
    walletClient.refreshWallet?.().catch?.(() => {});
    if (!chunks.length) throw failure || new Error("The voiceover could not be made.");
    const samples = joinParts(chunks, OUT_RATE);
    const placed = await addToTimeline(samples, Math.max(0, startAt), "AI Voiceover");
    return { ...placed, credits, provider: last?.provider, fellBack: last?.fellBack || [], partial: failure ? { made: chunks.length, of: parts.length, error: failure } : null, note: providerNote(last) };
  }

  function open(prefill = "") {
    const startAt = Math.max(0, state.playheadSec);
    const langOpts = Object.entries(VOICE_LANGS).map(([k, v]) => `<option value="${k}"${k === settings.language ? " selected" : ""}>${esc(v)}</option>`).join("");
    const voiceOpts = VOICES.map((v) => `<option value="${v.id}"${v.id === settings.voice ? " selected" : ""}>${esc(v.label)}</option>`).join("");
    const targetOpts = TRANSLATE_TARGETS.map(([k, v]) => `<option value="${k}"${k === settings.target ? " selected" : ""}>${esc(v)}</option>`).join("");
    const dlg = openModal({
      title: "AI Voiceover",
      subtitle: `Real Indian voices (Hindi, Hinglish, English + 9 languages). Lands on the Voiceover track at ${Math.floor(startAt / 60)}:${String(Math.floor(startAt % 60)).padStart(2, "0")}.`,
      wide: true,
      bodyHtml: `
        <div class="bv-vox" id="bvVox">
          <div class="bv-vox-row">
            <label class="bv-vox-brief">No script yet? Tell the AI what the video is about
              <input type="text" id="bvVoxBrief" maxlength="600" placeholder="e.g. Diwali offer at my sweet shop, 20% off kaju katli till Sunday" />
            </label>
            <label>Length
              <select id="bvVoxSecs">${[15, 30, 45, 60].map((s) => `<option value="${s}"${s === Number(settings.seconds) ? " selected" : ""}>${s} s</option>`).join("")}</select>
            </label>
            <button type="button" class="btn" id="bvVoxWrite">Write script (${VOICE_PRICES.scriptPerRun} credit)</button>
          </div>
          <textarea id="bvVoxText" placeholder="Type or paste your voiceover script. Hinglish works: 'Doston, aaj ka offer miss mat karna!'">${esc(prefill)}</textarea>
          <div class="bv-vox-row">
            <label>Translate to
              <select id="bvVoxTarget">${targetOpts}</select>
            </label>
            <button type="button" class="btn" id="bvVoxTranslate">Translate (${VOICE_PRICES.translatePerRun} credit)</button>
            <span class="bv-vox-hint">Hinglish keeps Hindi in English letters, like creators type.</span>
          </div>
          <div class="bv-vox-sep"></div>
          <div class="bv-vox-row">
            <label>Spoken language<select id="bvVoxLang">${langOpts}</select></label>
            <label>Voice<select id="bvVoxVoice">${voiceOpts}</select></label>
            <label>Speed <input type="range" id="bvVoxPace" min="0.7" max="1.4" step="0.05" value="${Number(settings.pace) || 1}" /></label>
          </div>
          <div class="bv-vox-price" id="bvVoxPrice"></div>
          <div class="bv-vox-status" id="bvVoxStatus"></div>
        </div>`,
      actions: [
        { label: "Close" },
        { label: "Make voiceover", kind: "primary", id: "bvVoxGo", onClick: () => { go(); return false; } }
      ]
    });
    const q = (sel) => dlg.body.querySelector(sel) || document.querySelector(sel);
    const textEl = q("#bvVoxText");
    const statusEl = q("#bvVoxStatus");
    const priceEl = q("#bvVoxPrice");
    const goBtn = document.getElementById("bvVoxGo") || [...document.querySelectorAll(".bv-modal-actions button")].find((b) => b.textContent.startsWith("Make voiceover"));
    let busy = false;

    const setStatus = (msg, kind = "") => {
      statusEl.textContent = msg;
      statusEl.className = `bv-vox-status${kind ? ` ${kind}` : ""}`;
    };
    const updatePrice = () => {
      const text = textEl.value;
      const parts = splitScript(text);
      const cost = scriptCost(text);
      const b = balance();
      if (!parts.length) {
        priceEl.innerHTML = `Price: <b>1 credit per ${VOICE_PRICES.voiceoverCharsPerCredit} characters</b>. Nothing is charged if the voice can't be made.`;
      } else {
        priceEl.innerHTML = `About <b>${estimateSpeechSec(text, Number(q("#bvVoxPace").value))} s</b> of voice${parts.length > 1 ? ` in ${parts.length} parts` : ""} · costs <b>${host.ownAi ? host.ownAi.priceLabel("voiceover", { text }, cost) : `${cost} credit${cost === 1 ? "" : "s"}`}</b>${b === null || host.ownAi?.atCost ? "" : ` · you have ${b}`}`;
      }
      if (goBtn) {
        goBtn.textContent = parts.length ? `Make voiceover (${host.ownAi ? host.ownAi.priceLabel("voiceover", { text }, cost) : `${cost} credit${cost === 1 ? "" : "s"}`})` : "Make voiceover";
        goBtn.disabled = busy || !parts.length;
      }
    };
    const remember = () => {
      settings = {
        ...settings,
        language: q("#bvVoxLang").value,
        voice: q("#bvVoxVoice").value,
        pace: Number(q("#bvVoxPace").value) || 1,
        target: q("#bvVoxTarget").value,
        seconds: Number(q("#bvVoxSecs").value) || 30
      };
      save();
    };
    textEl.addEventListener("input", updatePrice);
    q("#bvVoxPace").addEventListener("input", updatePrice);
    ["#bvVoxLang", "#bvVoxVoice", "#bvVoxTarget", "#bvVoxSecs"].forEach((s) => q(s).addEventListener("change", remember));

    // Picking Hinglish / Hindi output also picks the Hindi voice language.
    q("#bvVoxTarget").addEventListener("change", () => {
      const t = q("#bvVoxTarget").value;
      q("#bvVoxLang").value = t === "hinglish" ? "hi-IN" : VOICE_LANGS[t] ? t : q("#bvVoxLang").value;
      remember();
    });

    const fail = (err) => {
      if (err?.status === 402) document.querySelector("[data-buy-credits]")?.click?.();
      setStatus(err?.message || String(err), "err");
    };

    q("#bvVoxWrite").addEventListener("click", async () => {
      if (busy) return;
      const brief = q("#bvVoxBrief").value.trim();
      if (brief.length < 4) return setStatus("Write a few words about the video first.", "err");
      busy = true;
      setStatus("Writing your script…");
      try {
        const target = q("#bvVoxTarget").value;
        const language = target === "hinglish" ? "Hinglish" : VOICE_LANGS[target] || "Hinglish";
        const data = await postAssist({ task: "voice_script", brief, seconds: Number(q("#bvVoxSecs").value) || 30, language, runId: `vs${Date.now().toString(36)}` });
        textEl.value = data.text || "";
        setStatus(`Script written by ${providerNote(data)} (${data.billing === "credits" || data.creditsCharged ? `${data.creditsCharged || 0} credit` : costNote(data)}). Edit it if you like, then make the voiceover.`, "ok");
        walletClient.refreshWallet?.().catch?.(() => {});
      } catch (err) {
        fail(err);
      } finally {
        busy = false;
        updatePrice();
      }
    });

    q("#bvVoxTranslate").addEventListener("click", async () => {
      if (busy) return;
      const text = textEl.value.trim();
      if (!text) return setStatus("Type the script first.", "err");
      if (text.length > 2000) return setStatus("Translate up to 2000 characters at a time.", "err");
      busy = true;
      setStatus("Translating…");
      try {
        const data = await postAssist({ task: "translate", text, target: q("#bvVoxTarget").value, runId: `tl${Date.now().toString(36)}` });
        textEl.value = data.text || text;
        setStatus(`Translated by ${providerNote(data)} (${data.billing === "credits" || data.creditsCharged ? `${data.creditsCharged || 0} credit` : costNote(data)}).`, "ok");
        walletClient.refreshWallet?.().catch?.(() => {});
      } catch (err) {
        fail(err);
      } finally {
        busy = false;
        updatePrice();
      }
    });

    async function go() {
      if (busy) return;
      remember();
      busy = true;
      updatePrice();
      try {
        const r = await makeVoiceover(textEl.value, {
          startAt,
          onProgress: (i, n) => setStatus(n > 1 ? `Making the voice: part ${i + 1} of ${n}…` : "Making the voice…")
        });
        if (r.partial) {
          setStatus(`Made ${r.partial.made} of ${r.partial.of} parts (${r.credits} credits) and added them. The rest failed: ${r.partial.error?.message || "AI busy"}. Nothing was charged for the failed parts.`, "err");
        } else {
          setStatus(`Done: ${r.name}, ${r.durationSec.toFixed(1)} s, by ${r.note}. ${r.credits ? `${r.credits} credits used.` : "Real cost shown in AI & costs."}`, "ok");
          showToast(`${r.name} added on the Voiceover track (${r.durationSec.toFixed(1)} s). Music ducks under it. Ctrl+Z undoes it.`);
          dlg.close?.();
        }
      } catch (err) {
        fail(err);
      } finally {
        busy = false;
        updatePrice();
      }
    }

    updatePrice();
    textEl.focus();
    return dlg;
  }

  registry.register({
    id: "ai.voiceover",
    title: "AI Voiceover (Hindi, Hinglish, English…)",
    group: "AI",
    run: () => open(),
    keywords: "tts text to speech narration voice over sarvam hindi hinglish dub speak"
  });

  /** Translate text (Sarvam first, Claude/Gemini stand in). Used by Dub. */
  async function translate(text, target) {
    return postAssist({ task: "translate", text, target, runId: `tl${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}` });
  }
  const api = { open, makeVoiceover, translate, cost: scriptCost, partCost: voiceoverCost };
  if (window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.voiceover = api;
  return api;
}
