/**
 * Belvoid Studio — AI dubbing (`desktop/dub-panel.js`, 2.13.0)
 *
 * "Dub into another language…" (AI menu): pick the language and voice; the window shows the real
 * provider cost first (Sarvam translate + Sarvam voice, plus listening when there's no transcript
 * yet), then what you pay (at cost from your AI balance with a plan, or credits). Start: the
 * sentences are translated, each line is spoken at the moment it was said on the Voiceover track
 * (A2), a line longer than its slot plays up to 1.3x faster with the pitch kept, and the original
 * voice is turned down (-24 dB) or muted. Every dubbed line is a normal audio clip you can move,
 * trim or delete.
 */

import { openModal } from "./belvoid-shell.js";
import { formatInr } from "./ai-prices.js";
import { VOICES } from "./voice-core.js";
import { DUB_TARGETS, dubSegments, translateBatches, splitTranslation, fitSpeed, dubPrice, voiceLanguageFor } from "./dub-core.js";

export function installDub(host, registry) {
  const { store, state, showToast, walletClient } = host;
  const api = { open, run, lastRun: null };

  function scopeRange(scope) {
    const sel = host.findSelectedItem?.()?.item;
    const clip = sel && store.edl.videoClips.find((c) => c.id === sel.id && c.track === "V1");
    if (scope === "clip" && clip) {
      const t0 = Number(clip.timelineStartSec) || 0;
      return { from: t0, to: t0 + (clip.endSec - clip.startSec) / Math.max(0.25, Number(clip.speed) || 1), clipIds: [clip.id], label: clip.name || "this clip" };
    }
    const v1 = store.edl.videoClips.filter((c) => c.track === "V1");
    return { from: 0, to: Infinity, clipIds: v1.map((c) => c.id), label: "the whole video" };
  }
  const v1Seconds = () => store.edl.videoClips.filter((c) => c.track === "V1").reduce((s, c) => s + (c.endSec - c.startSec) / Math.max(0.25, Number(c.speed) || 1), 0);

  function priceFor(scope) {
    const r = scopeRange(scope);
    const has = host.ai?.hasTranscript?.();
    const segs = has ? dubSegments(host.ai.timelineWords(), r) : [];
    // No transcript yet: guess the text from the length (≈ 14 characters a second of speech).
    const guess = has ? segs : [{ text: "x".repeat(Math.round(Math.min(v1Seconds(), r.to - r.from) * 14)), ts: 0, te: 1, slot: 1 }];
    return { range: r, segs, has, price: dubPrice(guess, { needsTranscript: !has, durationSec: v1Seconds() }) };
  }

  /**
   * Dub. opts: { scope: "clip"|"video", target, voice, original: "quiet"|"mute", onProgress(label) }.
   * Returns { lines, sped, credits, provider }.
   */
  async function run({ scope = "video", target = "hi-IN", voice = "priya", original = "quiet", onProgress = () => {} } = {}) {
    const vo = host.voiceover;
    if (!vo?.makeVoiceover || !vo.translate) throw new Error("The AI voice is not ready yet.");
    if (!host.ai?.hasTranscript?.()) {
      onProgress("Listening to the video first…");
      const okT = await host.ai?.transcribeAll?.();
      if (!okT || !host.ai.hasTranscript()) throw new Error("Studio needs to hear the speech first: press AI → Transcribe, then Dub again.");
    }
    const range = scopeRange(scope);
    const segs = dubSegments(host.ai.timelineWords(), range);
    if (!segs.length) throw new Error("No speech was found in this part of the video.");
    const price = dubPrice(segs);
    if (host.ownAi && !host.ownAi.gate(price.credits, "Dubbing", "voiceover")) throw Object.assign(new Error("Not enough credits."), { status: 402 });
    if (!host.ownAi) {
      const b = Number(walletClient?.wallet?.balance);
      if (Number.isFinite(b) && b < price.credits) throw Object.assign(new Error(`Dubbing needs about ${price.credits} credits and you have ${b}.`), { status: 402 });
    }
    const language = voiceLanguageFor(target);
    const lines = new Array(segs.length);
    let credits = 0;
    let provider = "";
    const batches = translateBatches(segs);
    for (let b = 0; b < batches.length; b++) {
      onProgress(`Translating${batches.length > 1 ? ` (${b + 1} of ${batches.length})` : ""}…`);
      const batch = batches[b];
      const data = await vo.translate(batch.map((s) => s.text).join("\n"), target);
      credits += Number(data.creditsCharged) || 0;
      provider = data.provider || provider;
      let out = splitTranslation(data.text, batch.length);
      if (!out) {
        // The translator merged lines: do this batch one sentence at a time.
        out = [];
        for (const s of batch) {
          const one = await vo.translate(s.text, target);
          credits += Number(one.creditsCharged) || 0;
          out.push(String(one.text || "").trim() || s.text);
        }
      }
      batch.forEach((s, k) => (lines[s.i] = out[k]));
    }
    // One Undo removes the whole dub: keep only the snapshot taken before the first line.
    const undoDepth = store.undoStack ? store.undoStack.length : 0;
    const made = [];
    let sped = 0;
    for (let i = 0; i < segs.length; i++) {
      onProgress(`AI voice: line ${i + 1} of ${segs.length}`);
      const r = await vo.makeVoiceover(lines[i], { language, voice, startAt: segs[i].ts });
      credits += Number(r.credits) || 0;
      const speed = fitSpeed(r.durationSec, segs[i].slot);
      if (speed > 1) sped++;
      store.commit(
        (d) => {
          const c = d.audioClips.find((x) => x.id === r.id);
          if (!c) return;
          c.speed = speed;
          c.preservePitch = true;
          c.role = "dialogue";
          c.aiDub = { target, line: i, text: lines[i].slice(0, 200) };
          c.name = `Dub ${i + 1}: ${lines[i].slice(0, 40)}`;
        },
        { reason: "ai-dub-line", skipUndo: true }
      );
      made.push(r.id);
    }
    // The original voice: quieter or muted, only on the dubbed clips.
    store.commit(
      (d) => {
        for (const c of d.videoClips) {
          if (!range.clipIds.includes(c.id)) continue;
          if (original === "mute") c.muteAudio = true;
          else c.gainDb = -24;
          c.userLocked = true;
        }
      },
      { reason: "ai-dub-original" }
    );
    if (store.undoStack && store.undoStack.length > undoDepth + 1) store.undoStack.length = undoDepth + 1;
    walletClient?.refreshWallet?.().catch?.(() => {});
    host.renderTimeline?.();
    host.renderPreviewNow?.();
    api.lastRun = { lines: made.length, sped, credits, provider, target, texts: lines };
    return api.lastRun;
  }

  function open() {
    if (!store.edl.videoClips.some((c) => c.track === "V1")) {
      showToast("Put a video with speech on the main track (V1) first.", "error");
      return null;
    }
    const sel = host.findSelectedItem?.()?.item;
    const clipSelected = Boolean(sel && store.edl.videoClips.some((c) => c.id === sel.id && c.track === "V1"));
    let busy = false;
    const dlg = openModal({
      title: "Dub into another language",
      subtitle: "Translate what is said and speak it with an AI voice, in time with the video",
      bodyHtml: `
        <div class="bv-bgr" style="min-width:min(560px,86vw)">
          <div class="bv-bgr-row">
            <label>Dub ${clipSelected ? `<select id="bvDubScope"><option value="clip">This clip</option><option value="video">The whole video</option></select>` : `<select id="bvDubScope"><option value="video">The whole video</option></select>`}</label>
            <label>Into <select id="bvDubTarget">${DUB_TARGETS.map(([v, l]) => `<option value="${v}"${v === "hi-IN" ? " selected" : ""}>${l}</option>`).join("")}</select></label>
            <label>Voice <select id="bvDubVoice">${VOICES.map((v) => `<option value="${v.id}">${v.label}</option>`).join("")}</select></label>
            <label>Original voice <select id="bvDubOrig"><option value="quiet">Keep it quietly underneath</option><option value="mute">Mute it</option></select></label>
          </div>
          <div class="bv-bgr-note" id="bvDubPrice"></div>
          <div class="bv-bgr-status" id="bvDubStatus"></div>
        </div>`,
      actions: [
        { label: "Cancel" },
        {
          label: "Dub",
          kind: "primary",
          id: "bvDubGo",
          onClick: () => {
            if (busy) return false;
            busy = true;
            const q = (s) => dlg.body.querySelector(s);
            const st = q("#bvDubStatus");
            const go = document.getElementById("bvDubGo");
            if (go) go.disabled = true;
            run({
              scope: q("#bvDubScope").value,
              target: q("#bvDubTarget").value,
              voice: q("#bvDubVoice").value,
              original: q("#bvDubOrig").value,
              onProgress: (l) => {
                st.textContent = l;
                st.className = "bv-bgr-status";
              }
            })
              .then((r) => {
                dlg.close();
                showToast(`Dubbed ${r.lines} line${r.lines === 1 ? "" : "s"} on the Voiceover track${r.sped ? ` (${r.sped} sped up to fit)` : ""}. Each line is a clip you can move or delete.`);
              })
              .catch((err) => {
                busy = false;
                if (go) go.disabled = false;
                st.textContent = String(err?.message || err);
                st.className = "bv-bgr-status err";
              });
            return false;
          }
        }
      ]
    });
    const q = (s) => dlg.body.querySelector(s);
    const showPrice = () => {
      const { price, has, segs } = priceFor(q("#bvDubScope").value);
      const atCost = host.ownAi?.atCost;
      q("#bvDubPrice").innerHTML = `<b>${price.text}</b>${has ? "" : " (estimate: Studio listens to the video first)"}<br>${price.rows.map((r) => `· ${r.label}: ${formatInr(r.inr)}`).join("<br>")}<br>You pay: <b>${atCost ? `the real cost from your AI balance (≈ ${formatInr(price.providerInr)})` : `about ${price.credits} credits`}</b>${has ? ` · ${segs.length} line${segs.length === 1 ? "" : "s"}` : ""}. Lines that come out longer than the original play up to 1.3x faster.`;
    };
    ["#bvDubScope", "#bvDubTarget"].forEach((s) => q(s).addEventListener("change", showPrice));
    showPrice();
    return dlg;
  }

  registry.register({
    id: "ai.dub",
    title: "Dub into another language…",
    group: "AI",
    run: () => open(),
    keywords: "dub dubbing translate voice over language hindi english tamil telugu ai voice lip"
  });
  host.dub = api;
  if (typeof window !== "undefined" && window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.dub = api;
  return api;
}
