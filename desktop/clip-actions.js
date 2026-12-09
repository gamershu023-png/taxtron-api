/**
 * Belvoid Studio — Everyday clip actions (`desktop/clip-actions.js`)
 *
 * The editing moves creators reach for in every video, wired through the command registry so the
 * menus, Ctrl+K palette, keyboard shortcuts and the right-click menu all run the same code:
 *  - Copy / Paste / Duplicate clips, captions and graphics
 *  - Freeze frame, Detach audio, Mirror (flip), Fill / Fit / Blurred background framing
 *  - Fit music to the video's length
 *  - Timeline markers (M) and "Copy YouTube chapters"
 *  - Record a voiceover from the microphone straight onto the Voiceover track
 */

import { openModal } from "./belvoid-shell.js";
import { isTauriRuntime, saveTempAudioAsset } from "./tauri-bridge.js";

const FIT_LABELS = { fill: "Fill frame", fit: "Fit whole picture", blur: "Fit + blurred background" };

/** "m:ss" (or "h:mm:ss") as YouTube chapters expect. */
export function formatChapterTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
}

/**
 * YouTube chapter text from markers. YouTube needs the first chapter at 0:00, at least three
 * chapters and each at least 10 seconds long; `problems` lists what is not met.
 */
export function buildYouTubeChapters(markers, totalSec) {
  const list = [...(markers || [])].filter((m) => Number(m.t) < Math.max(0, totalSec - 0.5)).sort((a, b) => a.t - b.t);
  if (!list.length || list[0].t >= 1) list.unshift({ t: 0, label: "Intro" });
  else list[0] = { ...list[0], t: 0 };
  const lines = list.map((m, i) => `${formatChapterTime(m.t)} ${String(m.label || "").trim() || (i === 0 ? "Intro" : `Chapter ${i + 1}`)}`);
  const problems = [];
  if (list.length < 3) problems.push("YouTube needs at least 3 chapters: add more markers (press M).");
  const short = list.some((m, i) => (i + 1 < list.length ? list[i + 1].t : totalSec) - m.t < 10);
  if (short) problems.push("Each chapter must be at least 10 seconds long on YouTube.");
  return { text: lines.join("\n"), problems, count: list.length };
}

/** 16-bit PCM mono WAV from an AudioBuffer (channels are mixed down). */
export function encodeWavMono(audioBuffer) {
  const n = audioBuffer.length;
  const rate = audioBuffer.sampleRate;
  const chans = audioBuffer.numberOfChannels;
  const mono = new Float32Array(n);
  for (let c = 0; c < chans; c++) {
    const d = audioBuffer.getChannelData(c);
    for (let i = 0; i < n; i++) mono[i] += d[i] / chans;
  }
  const buf = new ArrayBuffer(44 + n * 2);
  const v = new DataView(buf);
  const str = (o, s) => [...s].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
  str(0, "RIFF");
  v.setUint32(4, 36 + n * 2, true);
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
  v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) {
    const x = Math.max(-1, Math.min(1, mono[i]));
    v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7fff, true);
  }
  return { bytes: new Uint8Array(buf), mono, durationSec: n / rate };
}

function peaksFromSamples(samples, buckets = 160) {
  const out = [];
  const step = Math.max(1, Math.floor(samples.length / buckets));
  let max = 0.0001;
  for (let b = 0; b < buckets; b++) {
    let p = 0;
    for (let i = b * step; i < Math.min(samples.length, (b + 1) * step); i++) p = Math.max(p, Math.abs(samples[i]));
    out.push(p);
    max = Math.max(max, p);
  }
  return out.map((p) => Math.round((p / max) * 1000) / 1000);
}

function bytesToBase64(bytes) {
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  return btoa(bin);
}

export function installClipActions(host, registry) {
  const { store, state, $, showToast } = host;
  const esc = host.escapeHtml;
  let clipboard = [];

  const refresh = () => {
    host.renderTimeline();
    host.renderInspector();
    host.renderPreviewNow();
    syncInspectorBlock();
  };
  const select = (id) => {
    if (id) state.selectedItemId = id;
    refresh();
  };
  const selected = () => host.findSelectedItem();
  const selectedVideo = () => {
    const s = selected();
    return s && s.kind === "video" ? s.item : null;
  };
  /** The selected video clip, or else the main-track clip under the playhead. */
  const targetVideo = () =>
    selectedVideo() ||
    host.getActiveVideoClipsAt(state.playheadSec).find((c) => c.track === "V1") ||
    host.getActiveVideoClipsAt(state.playheadSec)[0] ||
    null;
  const trackLocked = (item) => Boolean(item?.track && store.edl.tracks[item.track]?.locked);
  const needVideo = (what) => {
    const c = targetVideo();
    if (!c) showToast(`Select a video clip first to ${what}.`);
    else if (trackLocked(c)) {
      showToast(`Track ${c.track} is locked. Unlock it (L) to ${what}.`, "error");
      return null;
    }
    return c;
  };
  const setClipProp = (clip, patch, reason, label) => {
    store.commit(
      (edl) => {
        const c = edl.videoClips.find((x) => x.id === clip.id);
        if (c) Object.assign(c, patch);
      },
      { reason, trackManualAction: "framingEdits" }
    );
    select(clip.id);
    if (label) showToast(label);
  };
  const reg = (id, title, group, run, extra = {}) => registry.register({ id, title, group, run, ...extra });
  const hasSel = () => Boolean(selected());

  // ---------------------------------------------------------------- copy / paste / duplicate
  reg("edit.copy", "Copy", "Edit", () => {
    const s = selected();
    if (!s) return showToast("Select a clip, caption or graphic to copy.");
    clipboard = store.copyItems([s.item.id]);
    showToast(`Copied “${(s.item.name || s.item.text || s.item.type || "item").slice(0, 40)}”. Press Ctrl+V to paste at the playhead.`);
  }, { enabled: hasSel, keywords: "clipboard" });
  reg("edit.paste", "Paste at Playhead", "Edit", () => {
    if (!clipboard.length) return showToast("Nothing copied yet. Select a clip and press Ctrl+C.");
    const ids = store.pasteItems(clipboard, state.playheadSec);
    if (ids[0]) {
      select(ids[0]);
      showToast("Pasted at the playhead.");
    }
  }, { enabled: () => clipboard.length > 0, keywords: "clipboard insert" });
  reg("edit.duplicate", "Duplicate", "Edit", () => {
    const s = selected();
    if (!s) return showToast("Select a clip, caption or graphic to duplicate.");
    if (trackLocked(s.item)) return showToast(`Track ${s.item.track} is locked.`, "error");
    const id = store.duplicateItem(s.item.id);
    if (id) {
      select(id);
      showToast("Duplicated. The copy is right after the original.");
    }
  }, { enabled: hasSel, keywords: "copy clone repeat" });

  // ---------------------------------------------------------------- clip tools
  reg("clip.freeze", "Freeze Frame (2s)", "Clip", () => {
    const c = needVideo("freeze a frame");
    if (!c) return;
    if (c.kind === "image") return showToast("Photos are already still. Drag the clip's edge to show it longer.");
    const id = store.insertFreezeFrame(c.id, Math.max(c.timelineStartSec || 0, state.playheadSec), 2);
    if (id) {
      select(id);
      showToast("Freeze frame added (2s) at the playhead. Drag its edge to hold it longer.");
    }
  }, { keywords: "still hold pause frame" });
  reg("clip.detachAudio", "Detach Audio", "Clip", () => {
    const c = needVideo("detach its audio");
    if (!c) return;
    if (c.muteAudio) return showToast("This clip's sound is already off or detached.");
    if (c.freeze || c.kind === "image") return showToast("This clip has no sound to detach.");
    const media = state.mediaPool.get(c.mediaId);
    const audioMediaId = ensureAudioMedia(media);
    const id = store.detachAudio(c.id, audioMediaId);
    if (id) {
      select(id);
      showToast(`Audio detached to ${c.track === "V1" ? "A1" : "A2"}. Move or trim it on its own.`);
    }
  }, { keywords: "separate split sound extract" });
  reg("clip.flipH", "Mirror Left–Right", "Clip", () => {
    const c = needVideo("mirror it");
    if (c) setClipProp(c, { flipH: !c.flipH }, "flip", c.flipH ? "Mirror off." : "Mirrored left–right.");
  }, { checked: () => Boolean(selectedVideo()?.flipH), keywords: "flip horizontal" });
  reg("clip.flipV", "Flip Upside-Down", "Clip", () => {
    const c = needVideo("flip it");
    if (c) setClipProp(c, { flipV: !c.flipV }, "flip", c.flipV ? "Flip off." : "Flipped upside-down.");
  }, { checked: () => Boolean(selectedVideo()?.flipV), keywords: "flip vertical" });
  for (const mode of ["fill", "fit", "blur"]) {
    reg(`clip.fit.${mode}`, `Framing: ${FIT_LABELS[mode]}`, "Clip", () => {
      const c = needVideo("change its framing");
      if (c) setClipProp(c, { fitMode: mode }, "fit-mode", `Framing: ${FIT_LABELS[mode]}.`);
    }, { checked: () => (selectedVideo()?.fitMode || "fill") === mode, keywords: "fit fill letterbox blur background landscape vertical" });
  }
  reg("clip.fitAllBlur", "Blurred Background for All Clips", "Clip", () => {
    const n = store.edl.videoClips.filter((c) => c.track === "V1" && c.fitMode !== "blur").length;
    if (!n) return showToast("All main clips already use a blurred background.");
    store.commit((edl) => {
      for (const c of edl.videoClips) if (c.track === "V1") c.fitMode = "blur";
    }, { reason: "fit-mode-all", trackManualAction: "framingEdits" });
    refresh();
    showToast(`Whole picture + blurred background on ${n} clip${n === 1 ? "" : "s"}.`);
  }, { keywords: "landscape to vertical shorts reels tiktok" });
  reg("audio.fitMusic", "Fit Music to Video Length", "Audio", () => {
    const n = store.fitMusicToVideo();
    refresh();
    showToast(n ? `Music trimmed to the end of the video with a fade-out (${n} clip${n === 1 ? "" : "s"}).` : "Music already ends with the video.");
  }, { keywords: "trim song fade out end" });

  // ---------------------------------------------------------------- markers
  const seek = (t) => {
    state.playheadSec = Math.max(0, t);
    host.updatePlayheadUi();
    host.renderPreviewNow();
  };
  reg("marker.add", "Add Marker at Playhead", "Markers", () => {
    store.addMarker(state.playheadSec);
    renderMarkers();
    showToast(`Marker at ${formatChapterTime(state.playheadSec)}. Double-click it to name it.`);
  }, { keywords: "chapter bookmark note" });
  reg("marker.prev", "Previous Marker", "Markers", () => {
    const m = [...(store.edl.markers || [])].reverse().find((x) => x.t < state.playheadSec - 0.01);
    if (m) seek(m.t);
  });
  reg("marker.next", "Next Marker", "Markers", () => {
    const m = (store.edl.markers || []).find((x) => x.t > state.playheadSec + 0.01);
    if (m) seek(m.t);
  });
  reg("marker.chapters", "Copy YouTube Chapters…", "Markers", () => openChapters(), { keywords: "markers timestamps description" });
  reg("marker.clear", "Remove All Markers", "Markers", () => {
    if (!(store.edl.markers || []).length) return showToast("There are no markers.");
    store.commit((edl) => {
      edl.markers = [];
    }, { reason: "marker-clear" });
    renderMarkers();
  });

  function renameMarker(m) {
    const dlg = openModal({
      title: "Name this marker",
      subtitle: `At ${formatChapterTime(m.t)} · used as the chapter title`,
      bodyHtml: `<input type="text" id="bvMarkerName" maxlength="80" style="width:100%" value="${esc(m.label || "")}" placeholder="e.g. Unboxing" autofocus />`,
      actions: [
        { label: "Delete Marker", kind: "danger", onClick: () => { store.removeMarker(m.id); renderMarkers(); } },
        { label: "Save", kind: "primary", onClick: () => { store.updateMarker(m.id, { label: dlg.body.querySelector("#bvMarkerName").value }); renderMarkers(); } }
      ]
    });
    const input = dlg.body.querySelector("#bvMarkerName");
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        store.updateMarker(m.id, { label: input.value });
        renderMarkers();
        dlg.close();
      }
    });
    setTimeout(() => input.select(), 30);
  }

  function openChapters() {
    const total = store.getTotalDuration();
    if (!(store.edl.markers || []).length) {
      showToast("Add markers first: move the playhead to where a part starts and press M.");
      return;
    }
    const ch = buildYouTubeChapters(store.edl.markers, total);
    const dlg = openModal({
      title: "YouTube chapters",
      subtitle: "Paste this into your video description",
      bodyHtml: `<textarea id="bvChaptersText" rows="${Math.min(14, ch.count + 1)}" style="width:100%;font-family:ui-monospace,monospace" readonly>${esc(ch.text)}</textarea>
        ${ch.problems.length ? `<div class="bv-note warn" style="margin-top:8px;font-size:12px;color:var(--gold)">${ch.problems.map(esc).join("<br>")}</div>` : ""}`,
      actions: [
        { label: "Close" },
        {
          label: "Copy",
          kind: "primary",
          onClick: async () => {
            const ta = dlg.body.querySelector("#bvChaptersText");
            try {
              await navigator.clipboard.writeText(ta.value);
            } catch {
              ta.select();
              document.execCommand("copy");
            }
            showToast("Chapters copied.");
          }
        }
      ]
    });
  }

  function renderMarkers() {
    const ruler = $("timelineRuler");
    if (!ruler) return;
    ruler.querySelectorAll(".bv-marker").forEach((n) => n.remove());
    for (const m of store.edl.markers || []) {
      const el = document.createElement("div");
      el.className = "bv-marker";
      el.style.left = `${m.t * state.pxPerSec}px`;
      el.title = `${m.label || "Marker"} · ${formatChapterTime(m.t)} — click to jump, double-click to name, right-click to delete`;
      el.innerHTML = `<span class="bv-marker-flag"></span>${m.label ? `<span class="bv-marker-label">${esc(m.label)}</span>` : ""}`;
      el.addEventListener("mousedown", (e) => {
        e.stopPropagation();
        e.preventDefault();
        seek(m.t);
      });
      el.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        renameMarker(m);
      });
      el.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        e.stopPropagation();
        store.removeMarker(m.id);
        renderMarkers();
        showToast("Marker removed.");
      });
      ruler.appendChild(el);
    }
  }

  // ---------------------------------------------------------------- detached-audio media
  /** An audio-only twin of a video in the media pool, so a detached sound plays on its own element. */
  function ensureAudioMedia(media) {
    if (!media) return null;
    const twinId = `${media.id}__audio`;
    if (state.mediaPool.has(twinId)) return twinId;
    host.ingestMediaEntries(
      [
        {
          restoreId: twinId,
          name: `${media.name.replace(/\.[^.]+$/, "")} (audio).${(media.name.split(".").pop() || "mp4").toLowerCase()}`,
          kind: "audio",
          path: media.sourcePath,
          isNativePath: isTauriRuntime() && Boolean(media.sourcePath),
          objectUrl: media.playbackUrl,
          durationSec: media.durationSec,
          durationProbed: true,
          hasAudio: true,
          peaks: media.peaks || []
        }
      ],
      { autoPlace: false }
    );
    return twinId;
  }

  // ---------------------------------------------------------------- voiceover recorder
  let voCount = 0;
  reg("voiceover.record", "Record Voiceover…", "Audio", () => openRecorder(), { keywords: "mic microphone narration voice record" });

  async function openRecorder() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      showToast("Recording is not available on this computer.", "error");
      return;
    }
    const startAt = Math.max(0, state.playheadSec);
    let stream = null;
    let rec = null;
    let chunks = [];
    let audioCtx = null;
    let meterRaf = 0;
    let t0 = 0;
    let phase = "idle"; // idle | countdown | recording | saving
    const dlg = openModal({
      title: "Record a voiceover",
      subtitle: `Starts at ${formatChapterTime(startAt)} on the Voiceover track (A2)`,
      bodyHtml: `
        <div class="bv-vo">
          <div class="bv-vo-status" id="bvVoStatus">Asking for your microphone…</div>
          <div class="bv-vo-meter"><div id="bvVoLevel"></div></div>
          <div class="bv-vo-time" id="bvVoTime">0:00</div>
          <label class="bv-vo-opt"><input type="checkbox" id="bvVoPlay" checked /> Play the video while I record (its sound is muted)</label>
          <div class="bv-vo-tip">Tip: speak about a hand's width from the mic. Press Stop when you are done.</div>
          <button type="button" class="btn btn-primary bv-vo-btn" id="bvVoBtn" disabled>● Record</button>
        </div>`,
      actions: [{ label: "Close" }],
      onClose: () => cleanup(true)
    });
    const statusEl = dlg.body.querySelector("#bvVoStatus");
    const levelEl = dlg.body.querySelector("#bvVoLevel");
    const timeEl = dlg.body.querySelector("#bvVoTime");
    const btn = dlg.body.querySelector("#bvVoBtn");

    function cleanup(discard) {
      cancelAnimationFrame(meterRaf);
      if (discard && rec && rec.state !== "inactive") {
        rec.onstop = null;
        rec.stop();
      }
      if (state.voRecording) {
        state.voRecording = false;
        state.shuttleSpeed = 0;
        host.updatePlayheadUi();
      }
      stream?.getTracks().forEach((t) => t.stop());
      audioCtx?.close().catch(() => {});
      stream = null;
    }

    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch (err) {
      statusEl.textContent = /denied|NotAllowed/i.test(String(err?.name || err)) ? "Microphone access was blocked. Allow it in Windows Settings › Privacy › Microphone, then try again." : `No microphone found (${err?.message || err}).`;
      statusEl.classList.add("err");
      return;
    }
    if (!document.body.contains(dlg.el)) return cleanup(true);
    statusEl.textContent = "Microphone ready. Press Record.";
    btn.disabled = false;
    audioCtx = new AudioContext();
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 1024;
    audioCtx.createMediaStreamSource(stream).connect(analyser);
    const data = new Float32Array(analyser.fftSize);
    const tick = () => {
      analyser.getFloatTimeDomainData(data);
      let p = 0;
      for (const x of data) p = Math.max(p, Math.abs(x));
      levelEl.style.width = `${Math.min(100, Math.round(Math.sqrt(p) * 100))}%`;
      levelEl.classList.toggle("hot", p > 0.95);
      if (phase === "recording") timeEl.textContent = formatChapterTime((performance.now() - t0) / 1000);
      meterRaf = requestAnimationFrame(tick);
    };
    tick();

    btn.addEventListener("click", async () => {
      if (phase === "idle") {
        phase = "countdown";
        btn.disabled = true;
        for (const n of [3, 2, 1]) {
          statusEl.textContent = `Recording in ${n}…`;
          await new Promise((r) => setTimeout(r, 700));
          if (!stream) return;
        }
        chunks = [];
        rec = new MediaRecorder(stream);
        rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        rec.onstop = () => finish();
        rec.start(250);
        t0 = performance.now();
        phase = "recording";
        statusEl.textContent = "Recording… press Stop when you are done.";
        statusEl.classList.add("live");
        btn.textContent = "■ Stop";
        btn.classList.add("btn-danger");
        btn.disabled = false;
        if (dlg.body.querySelector("#bvVoPlay").checked && store.edl.videoClips.length) {
          state.playheadSec = startAt;
          state.voRecording = true;
          state.shuttleSpeed = 1;
          host.updatePlayheadUi();
        }
      } else if (phase === "recording") {
        phase = "saving";
        btn.disabled = true;
        statusEl.classList.remove("live");
        statusEl.textContent = "Saving your voiceover…";
        rec.stop();
      }
    });

    async function finish() {
      const blob = new Blob(chunks, { type: rec?.mimeType || "audio/webm" });
      state.voRecording = false;
      state.shuttleSpeed = 0;
      host.updatePlayheadUi();
      try {
        const decodeCtx = new AudioContext();
        const audioBuf = await decodeCtx.decodeAudioData(await blob.arrayBuffer());
        decodeCtx.close().catch(() => {});
        const wav = encodeWavMono(audioBuf);
        if (wav.durationSec < 0.3) throw new Error("The recording is too short.");
        voCount += 1;
        const name = `Voiceover ${voCount}.wav`;
        let entry;
        if (isTauriRuntime()) {
          const path = await saveTempAudioAsset(name, bytesToBase64(wav.bytes));
          entry = { name, kind: "audio", path, isNativePath: true };
        } else {
          const url = URL.createObjectURL(new Blob([wav.bytes], { type: "audio/wav" }));
          entry = { name, kind: "audio", path: name, isNativePath: false, objectUrl: url };
        }
        Object.assign(entry, { durationSec: wav.durationSec, durationProbed: true, hasAudio: true, peaks: peaksFromSamples(wav.mono) });
        const [asset] = await host.ingestMediaEntries([entry], { autoPlace: false });
        const id = store.addMediaToTimeline(asset, "A2");
        store.commit(
          (edl) => {
            const c = edl.audioClips.find((x) => x.id === id);
            if (c) {
              c.timelineStartSec = Math.round(startAt * 1000) / 1000;
              c.role = "dialogue";
            }
          },
          { reason: "voiceover-place", skipUndo: true }
        );
        select(id);
        showToast(`${name} added at ${formatChapterTime(startAt)} (${wav.durationSec.toFixed(1)}s). Music ducks under it automatically.`);
        cleanup(false);
        dlg.close();
      } catch (err) {
        phase = "idle";
        btn.disabled = false;
        btn.textContent = "● Record";
        btn.classList.remove("btn-danger");
        statusEl.textContent = `Could not save the recording: ${err?.message || err}`;
        statusEl.classList.add("err");
      }
    }
  }

  // ---------------------------------------------------------------- right-click menu
  let menuEl = null;
  const closeMenu = () => {
    menuEl?.remove();
    menuEl = null;
  };
  function openContextMenu(x, y, items) {
    closeMenu();
    menuEl = document.createElement("div");
    menuEl.className = "bv-ctx-menu bv-menu-list";
    menuEl.setAttribute("role", "menu");
    for (const it of items) {
      if (it === "-") {
        menuEl.appendChild(Object.assign(document.createElement("div"), { className: "bv-menu-sep" }));
        continue;
      }
      const cmd = registry.get(it);
      if (!cmd) continue;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "bv-menu-item";
      b.setAttribute("role", "menuitem");
      const checked = typeof cmd.checked === "function" && cmd.checked();
      b.innerHTML = `<span>${checked ? "✓ " : ""}${esc(cmd.title)}</span>${cmd.keys ? `<kbd>${esc(cmd.keys)}</kbd>` : ""}`;
      b.disabled = typeof cmd.enabled === "function" && !cmd.enabled();
      b.addEventListener("click", () => {
        closeMenu();
        registry.run(it);
      });
      menuEl.appendChild(b);
    }
    document.body.appendChild(menuEl);
    const r = menuEl.getBoundingClientRect();
    menuEl.style.left = `${Math.max(4, Math.min(x, window.innerWidth - r.width - 6))}px`;
    menuEl.style.top = `${Math.max(4, Math.min(y, window.innerHeight - r.height - 6))}px`;
  }
  document.addEventListener("mousedown", (e) => {
    if (menuEl && !menuEl.contains(e.target)) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
  window.addEventListener("blur", closeMenu);

  $("timelineTracksContainer")?.parentElement?.addEventListener("contextmenu", (e) => {
    const lane = e.target.closest?.(".track-lane, .timeline-clip, #timelineTracksContainer");
    if (!lane) return;
    e.preventDefault();
    const clipEl = e.target.closest(".timeline-clip[data-item-id]");
    if (clipEl) {
      state.selectedItemId = clipEl.dataset.itemId;
      refresh();
    }
    const s = selected();
    let items;
    if (clipEl && s?.kind === "video") {
      items = ["edit.split", "edit.copy", "edit.paste", "edit.duplicate", "edit.rippleDelete", "-", "clip.freeze", "clip.detachAudio", "-", "clip.fit.fill", "clip.fit.fit", "clip.fit.blur", "-", "clip.flipH", "clip.flipV"];
    } else if (clipEl && s?.kind === "audio") {
      items = ["edit.split", "edit.copy", "edit.paste", "edit.duplicate", "edit.rippleDelete", "-", "audio.fitMusic"];
    } else if (clipEl && s) {
      items = ["edit.copy", "edit.paste", "edit.duplicate", "edit.rippleDelete"];
    } else {
      items = ["edit.paste", "marker.add", "-", "voiceover.record", "audio.fitMusic"];
    }
    openContextMenu(e.clientX, e.clientY, items);
  });

  // ---------------------------------------------------------------- inspector: framing + clip tools
  const framingSection = $("inspScale")?.closest(".inspector-section");
  const block = document.createElement("div");
  block.id = "bvClipTools";
  block.className = "bv-clip-tools";
  block.innerHTML = `
    <div class="bv-ct-label">Frame</div>
    <div class="bv-fitseg" role="group" aria-label="Framing">
      <button type="button" class="bv-fitseg-btn" data-fit="fill" title="Fill the whole frame (edges may be cut off)">Fill</button>
      <button type="button" class="bv-fitseg-btn" data-fit="fit" title="Show the whole picture with dark bars">Fit</button>
      <button type="button" class="bv-fitseg-btn" data-fit="blur" title="Show the whole picture on a blurred copy of itself">Blur bg</button>
    </div>
    <div class="bv-ct-row">
      <button type="button" class="btn btn-xs" data-cmd="clip.flipH" title="Mirror left–right">⇋ Mirror</button>
      <button type="button" class="btn btn-xs" data-cmd="clip.flipV" title="Flip upside-down">⇅ Flip</button>
      <button type="button" class="btn btn-xs" data-cmd="clip.freeze" title="Hold the frame at the playhead for 2 seconds">❄ Freeze</button>
      <button type="button" class="btn btn-xs" data-cmd="clip.detachAudio" title="Move this clip's sound to its own audio clip">♪ Detach audio</button>
    </div>`;
  if (framingSection) framingSection.querySelector("h4")?.after(block);
  block.addEventListener("click", (e) => {
    const fit = e.target.closest("[data-fit]")?.dataset.fit;
    const cmd = e.target.closest("[data-cmd]")?.dataset.cmd;
    if (fit) registry.run(`clip.fit.${fit}`);
    else if (cmd) registry.run(cmd);
  });
  function syncInspectorBlock() {
    const c = selectedVideo();
    block.style.display = c ? "" : "none";
    if (!c) return;
    block.querySelectorAll("[data-fit]").forEach((b) => b.classList.toggle("on", (c.fitMode || "fill") === b.dataset.fit));
    block.querySelector('[data-cmd="clip.flipH"]').classList.toggle("on", Boolean(c.flipH));
    block.querySelector('[data-cmd="clip.flipV"]').classList.toggle("on", Boolean(c.flipV));
    const det = block.querySelector('[data-cmd="clip.detachAudio"]');
    det.disabled = Boolean(c.muteAudio || c.freeze || c.kind === "image");
    block.querySelector('[data-cmd="clip.freeze"]').disabled = c.kind === "image";
  }

  // Music longer than the video: offer the one-click fix once per project
  let musicHintShown = false;
  store.subscribe((_edl, reason) => {
    if (reason === "replace" || reason === "load") musicHintShown = false;
    if (musicHintShown || reason !== "add-clip") return;
    const videoEnd = store.edl.videoClips.reduce((m, c) => Math.max(m, (c.timelineStartSec || 0) + (c.endSec - c.startSec) / Math.max(0.25, c.speed || 1)), 0);
    const longMusic = store.edl.audioClips.some((a) => (store.edl.tracks[a.track]?.role || a.role) === "music" && (a.timelineStartSec || 0) + (a.endSec - a.startSec) / Math.max(0.25, a.speed || 1) > videoEnd + 1);
    if (videoEnd > 0 && longMusic) {
      musicHintShown = true;
      showToast("Your music is longer than the video. Right-click the music › Fit Music to Video Length to trim it with a fade-out.");
    }
  });

  document.addEventListener("belvoid:timeline-rendered", () => {
    renderMarkers();
    syncInspectorBlock();
  });
  renderMarkers();
  syncInspectorBlock();

  return { renderMarkers, openRecorder, openChapters };
}
