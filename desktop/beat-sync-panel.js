/**
 * Belvoid Studio — Beat sync (`desktop/beat-sync-panel.js`, 2.9.0)
 *
 * Finds the beat of the music on your timeline (on this PC, free) and either moves each main-video
 * cut onto the nearest beat, or makes every clip last 1, 2 or 4 beats (montages and photo
 * slideshows). Optional beat markers on every bar. One Undo step.
 */

import { openModal } from "./belvoid-shell.js";
import { detectBeats, snapCutsToBeats, clipsOnBeats } from "./beat-core.js";

const RATE = 22050;

async function decodeMono(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not read the music file (${res.status}).`);
  const bytes = await res.arrayBuffer();
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  let buf;
  try {
    buf = await ctx.decodeAudioData(bytes);
  } finally {
    ctx.close?.().catch?.(() => {});
  }
  const Off = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const off = new Off(1, Math.max(1, Math.ceil(Math.min(buf.duration, 600) * RATE)), RATE);
  const src = off.createBufferSource();
  src.buffer = buf;
  src.connect(off.destination);
  src.start();
  return (await off.startRendering()).getChannelData(0);
}

export function installBeatSync(host, registry) {
  const { store, state, showToast, escapeHtml: esc } = host;
  const cache = new Map(); // mediaId -> beats in source seconds

  const musicClips = () => {
    const list = store.edl.audioClips.filter((c) => !c.mute && state.mediaPool.get(c.mediaId));
    const isMusic = (c) => c.role === "music" || /music|song|beat|bgm/i.test(c.name || "") || ["A3", "A4"].includes(c.track);
    return [...list.filter(isMusic), ...list.filter((c) => !isMusic(c))];
  };

  async function beatsFor(clip) {
    const m = state.mediaPool.get(clip.mediaId);
    if (!cache.has(m.id)) {
      const url = m.playbackUrl || m.objectUrl;
      if (!url) throw new Error("This music file can't be read here.");
      const pcm = await decodeMono(url);
      const r = detectBeats(pcm, RATE);
      if (!r) throw new Error("No steady beat found in this music. Try a track with drums.");
      cache.set(m.id, r);
    }
    const r = cache.get(m.id);
    const speed = Math.max(0.25, Number(clip.speed) || 1);
    const t0 = Number(clip.timelineStartSec) || 0;
    const tl = r.beats
      .filter((b) => b >= clip.startSec && b <= clip.endSec)
      .map((b) => Math.round((t0 + (b - clip.startSec) / speed) * 1000) / 1000);
    return { ...r, timeline: tl };
  }

  const mediaDur = (c) => {
    const m = state.mediaPool.get(c.mediaId);
    return m?.kind === "image" ? Infinity : Number(m?.durationSec) || Infinity;
  };

  /** Run beat sync directly (Autopilot / tests). mode: "snap" | "every"; every: 1 | 2 | 4. */
  async function run({ clipId = null, mode = "snap", every = 2, markers = false } = {}) {
    const clip = clipId ? store.edl.audioClips.find((c) => c.id === clipId) : musicClips()[0];
    if (!clip) throw new Error("Add music to the timeline first (Media → Web, or import a song).");
    if (!store.edl.videoClips.some((c) => c.track === "V1")) throw new Error("Add your video or photos first.");
    const b = await beatsFor(clip);
    if (b.timeline.length < 4) throw new Error("The music on the timeline is too short to find a beat.");
    let report = null;
    store.commit(
      (d) => {
        report = mode === "every" ? clipsOnBeats(d, b.timeline, { every, mediaDur }) : snapCutsToBeats(d, b.timeline, { mediaDur });
        if (markers) {
          const bars = b.timeline.filter((_, i) => i % 4 === 0).slice(0, 200);
          const keep = (d.markers || []).filter((m) => !m.beat);
          d.markers = [...keep, ...bars.map((t, i) => ({ id: `beat_${i}_${Math.round(t * 1000)}`, t, label: `Bar ${i + 1}`, beat: true }))].sort((x, y) => x.t - y.t);
        }
        d.beatSync = { bpm: b.bpm, mode, every, at: new Date().toISOString() };
      },
      { reason: "beat-sync", trackManualAction: "trimEdits" }
    );
    host.renderTimeline?.();
    host.renderPreviewNow?.();
    return { ...report, bpm: b.bpm, beats: b.timeline.length, confidence: b.confidence };
  }

  function open() {
    const clips = musicClips();
    if (!clips.length) {
      showToast("Add music to the timeline first (Media → Web for free music, or import a song).", "error");
      return null;
    }
    const opts = clips.map((c) => `<option value="${esc(c.id)}">${esc(c.name || "Music")} (${esc(c.track)})</option>`).join("");
    const dlg = openModal({
      title: "Beat sync",
      subtitle: "Cuts land on the music's beat · free, runs on your PC",
      bodyHtml: `
        <div style="display:flex;flex-direction:column;gap:10px;min-width:min(480px,86vw)">
          <label style="display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:#aab6cc">Music<select id="bvBeatClip">${opts}</select></label>
          <div id="bvBeatInfo" style="font-size:12.5px;color:#8d9ab3">Finding the beat…</div>
          <label style="display:flex;gap:8px;align-items:center"><input type="radio" name="bvBeatMode" value="snap" checked /> Move my cuts onto the nearest beat (up to 0.35 s each)</label>
          <label style="display:flex;gap:8px;align-items:center"><input type="radio" name="bvBeatMode" value="every" /> Cut every
            <select id="bvBeatEvery"><option value="1">1 beat</option><option value="2" selected>2 beats</option><option value="4">4 beats (1 bar)</option></select>
            (montages, photo slideshows)</label>
          <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="bvBeatMarkers" /> Add a marker on every bar</label>
        </div>`,
      actions: [
        { label: "Close" },
        {
          label: "Sync to the beat",
          kind: "primary",
          onClick: () => {
            const mode = dlg.body.querySelector('input[name="bvBeatMode"]:checked').value;
            run({ clipId: dlg.body.querySelector("#bvBeatClip").value, mode, every: Number(dlg.body.querySelector("#bvBeatEvery").value), markers: dlg.body.querySelector("#bvBeatMarkers").checked })
              .then((r) =>
                showToast(
                  mode === "every"
                    ? `Every clip now lasts ${dlg.body.querySelector("#bvBeatEvery").value} beat(s) at ${r.bpm} BPM${r.short ? ` (${r.short} short video${r.short === 1 ? "" : "s"} kept their length)` : ""}. Ctrl+Z undoes it.`
                    : `${r.moved} cut${r.moved === 1 ? "" : "s"} moved onto the beat (${r.bpm} BPM)${r.kept ? `, ${r.kept} kept (too far or no room)` : ""}. Ctrl+Z undoes it.`
                )
              )
              .catch((e) => showToast(e.message || String(e), "error"));
          }
        }
      ]
    });
    const info = dlg.body.querySelector("#bvBeatInfo");
    const analyse = async () => {
      info.textContent = "Finding the beat…";
      try {
        const clip = store.edl.audioClips.find((c) => c.id === dlg.body.querySelector("#bvBeatClip").value);
        const b = await beatsFor(clip);
        info.textContent = `${b.bpm} BPM · ${b.timeline.length} beats under your video${b.confidence < 0.25 ? " · the beat is soft, results may be loose" : ""}`;
      } catch (e) {
        info.textContent = e.message || String(e);
      }
    };
    dlg.body.querySelector("#bvBeatClip").addEventListener("change", analyse);
    analyse();
    return dlg;
  }

  registry.register({ id: "audio.beatSync", title: "Beat sync: cut to the music…", group: "Audio", run: () => open(), keywords: "beat sync bpm rhythm music cuts montage snap" });
  const api = { open, run, beatsFor };
  if (window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.beatSync = api;
  return api;
}
