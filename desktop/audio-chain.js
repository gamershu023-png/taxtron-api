/**
 * Belvoid Studio — Broadcast Loudness & Audio Chain (`desktop/audio-chain.js`)
 *
 * - Loudness targets: -14 LUFS (YouTube / Spotify), -16 LUFS (Podcast / Apple), -23 LUFS (EBU R128)
 *   rendered by FFmpeg `loudnorm` on the master bus
 * - Dialogue clean-up: noise gate (`agate`) and de-hum (50/60 Hz notch + harmonic, 70 Hz high-pass)
 * - Auto-ducking: music lowers whenever dialogue/voiceover is speaking (`sidechaincompress` on export,
 *   peak-gated volume in the preview)
 * - Live program VU meters (L/R) with peak hold, plus per-track meters in the mixer
 */

export const LOUDNESS_TARGETS = [
  { value: -14, label: "-14 LUFS · YouTube / Spotify" },
  { value: -16, label: "-16 LUFS · Podcast / Apple" },
  { value: -23, label: "-23 LUFS · Broadcast (EBU R128)" }
];

function levelToDb(lin) {
  return lin > 1e-5 ? 20 * Math.log10(lin) : -90;
}

function dbToFrac(db) {
  return Math.max(0, Math.min(1, (db + 60) / 60));
}

function drawMeter(canvas, levelsDb, peaksDb, vertical = true) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#070a11";
  ctx.fillRect(0, 0, w, h);
  const n = levelsDb.length;
  const gap = 2;
  for (let i = 0; i < n; i++) {
    const f = dbToFrac(levelsDb[i]);
    const pf = dbToFrac(peaksDb[i]);
    if (vertical) {
      const bw = (w - gap * (n - 1)) / n;
      const x = i * (bw + gap);
      const grad = ctx.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, "#22c55e");
      grad.addColorStop(0.7, "#22c55e");
      grad.addColorStop(0.85, "#eab308");
      grad.addColorStop(1, "#ef4444");
      ctx.fillStyle = grad;
      ctx.fillRect(x, h - h * f, bw, h * f);
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(x, h - h * pf, bw, 1.5);
    } else {
      const bh = (h - gap * (n - 1)) / n;
      const y = i * (bh + gap);
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "#22c55e");
      grad.addColorStop(0.7, "#22c55e");
      grad.addColorStop(0.85, "#eab308");
      grad.addColorStop(1, "#ef4444");
      ctx.fillStyle = grad;
      ctx.fillRect(0, y, w * f, bh);
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(w * pf - 1, y, 1.5, bh);
    }
  }
}

export function installAudioChain(host) {
  const { store, state } = host;

  // ---- Mastering panel additions (Color & Audio page)
  const master = document.querySelector("#page-color .panel:nth-of-type(2) .panel-body .inspector-section");
  if (master) {
    const extra = document.createElement("div");
    extra.className = "bv-audio-extra";
    extra.innerHTML = `
      <div class="field-row"><label for="bvLufsTarget">Loudness Target</label>
        <select id="bvLufsTarget" style="grid-column:2 / span 2;">${LOUDNESS_TARGETS.map((t) => `<option value="${t.value}">${t.label}</option>`).join("")}</select></div>
      <label class="bv-check" title="Noise gate on dialogue tracks"><input type="checkbox" id="bvNoiseGate"/> Silence room hiss between words</label>
      <div class="field-row"><label for="bvGateDb" title="Noise gate threshold: sound quieter than this is muted">Hiss level</label><input type="range" id="bvGateDb" min="-60" max="-20" step="1" value="-42"/><span class="field-val" id="bvGateDbVal">-42 dB</span></div>
      <label class="bv-check" title="De-hum: mains notch filter + rumble high-pass"><input type="checkbox" id="bvDeHum"/> Remove electrical hum and low rumble</label>
      <div class="field-row"><label for="bvDenoise" title="Clear voice: removes steady background noise (fan, AC, traffic) under speech. Heard in the export.">Clear voice</label>
        <select id="bvDenoise" style="grid-column:2 / span 2;"><option value="0">Off</option><option value="1">Light</option><option value="2">Medium</option><option value="3">Strong</option></select></div>
      <div class="field-row"><label for="bvHumFreq" title="Mains frequency">Power in your country</label>
        <select id="bvHumFreq" style="grid-column:2 / span 2;"><option value="50">50 Hz (India, EU, UK)</option><option value="60">60 Hz (US, Canada)</option></select></div>`;
    master.appendChild(extra);
    const commit = (fn, reason) => store.commit(fn, { reason, trackManualAction: "audioEdits" });
    extra.querySelector("#bvLufsTarget").addEventListener("change", (e) => commit((d) => { d.targetLufs = Number(e.target.value); d.enableLoudnorm = true; }, "lufs"));
    extra.querySelector("#bvNoiseGate").addEventListener("change", (e) => commit((d) => { d.noiseGate = e.target.checked; }, "gate"));
    extra.querySelector("#bvGateDb").addEventListener("input", (e) => commit((d) => { d.noiseGateDb = Number(e.target.value); }, "gate-db"));
    extra.querySelector("#bvDeHum").addEventListener("change", (e) => commit((d) => { d.deHum = e.target.checked; }, "dehum"));
    extra.querySelector("#bvDenoise").addEventListener("change", (e) => commit((d) => { d.voiceDenoise = Number(e.target.value); }, "denoise"));
    extra.querySelector("#bvHumFreq").addEventListener("change", (e) => commit((d) => { d.humFreq = Number(e.target.value); }, "hum-freq"));
  }

  // ---- Inspector: clean-up quick toggles (Creator + Pro)
  const insp = document.getElementById("inspectorBody");
  if (insp) {
    const sec = document.createElement("div");
    sec.className = "inspector-section";
    sec.id = "bvAudioQuick";
    sec.innerHTML = `<h4>Audio Polish</h4>
      <div class="field-row"><label for="bvQuickLufs">Loudness</label>
        <select id="bvQuickLufs" style="grid-column:2 / span 2;"><option value="off">Off</option>${LOUDNESS_TARGETS.map((t) => `<option value="${t.value}">${t.label}</option>`).join("")}</select></div>
      <label class="bv-check" title="Noise gate"><input type="checkbox" id="bvQuickGate"/> Cut hiss between words</label>
      <label class="bv-check" title="De-hum"><input type="checkbox" id="bvQuickHum"/> Remove hum</label>
      <label class="bv-check" title="Clear voice: removes fan, AC and traffic noise under speech (in the export)"><input type="checkbox" id="bvQuickDenoise"/> Clear voice (remove background noise)</label>
      <label class="bv-check"><input type="checkbox" id="bvQuickDuck"/> Auto-duck music under voice</label>`;
    insp.appendChild(sec);
    sec.querySelector("#bvQuickLufs").addEventListener("change", (e) => {
      const v = e.target.value;
      store.commit((d) => {
        d.enableLoudnorm = v !== "off";
        if (v !== "off") d.targetLufs = Number(v);
      }, { reason: "lufs", trackManualAction: "audioEdits" });
    });
    sec.querySelector("#bvQuickGate").addEventListener("change", (e) => store.commit((d) => { d.noiseGate = e.target.checked; }, { reason: "gate" }));
    sec.querySelector("#bvQuickHum").addEventListener("change", (e) => store.commit((d) => { d.deHum = e.target.checked; }, { reason: "dehum" }));
    sec.querySelector("#bvQuickDenoise").addEventListener("change", (e) => store.commit((d) => { d.voiceDenoise = e.target.checked ? Math.max(2, Number(d.voiceDenoise) || 0) : 0; }, { reason: "denoise" }));
    sec.querySelector("#bvQuickDuck").addEventListener("change", (e) => store.commit((d) => { d.enableSidechainDucking = e.target.checked; }, { reason: "duck" }));
  }

  const sync = () => {
    const e = store.edl;
    const set = (id, prop, val) => {
      const el = document.getElementById(id);
      if (el && document.activeElement !== el) el[prop] = val;
    };
    set("bvLufsTarget", "value", String(LOUDNESS_TARGETS.some((t) => t.value === Number(e.targetLufs)) ? e.targetLufs : -14));
    set("bvNoiseGate", "checked", Boolean(e.noiseGate));
    set("bvGateDb", "value", String(e.noiseGateDb ?? -42));
    const gv = document.getElementById("bvGateDbVal");
    if (gv) gv.textContent = `${e.noiseGateDb ?? -42} dB`;
    set("bvDeHum", "checked", Boolean(e.deHum));
    set("bvHumFreq", "value", String(Number(e.humFreq) === 60 ? 60 : 50));
    set("bvQuickLufs", "value", e.enableLoudnorm ? String(LOUDNESS_TARGETS.some((t) => t.value === Number(e.targetLufs)) ? e.targetLufs : -14) : "off");
    set("bvQuickGate", "checked", Boolean(e.noiseGate));
    set("bvQuickHum", "checked", Boolean(e.deHum));
    set("bvQuickDuck", "checked", Boolean(e.enableSidechainDucking));
    set("bvDenoise", "value", String(Math.max(0, Math.min(3, Number(e.voiceDenoise) || 0))));
    set("bvQuickDenoise", "checked", Number(e.voiceDenoise) > 0);
  };
  store.subscribe(sync);
  sync();

  // ---- VU meters
  const transport = document.querySelector(".viewer-transport");
  let master_canvas = null;
  let readout = null;
  if (transport) {
    const box = document.createElement("div");
    box.className = "bv-vu";
    box.title = "Program level (dBFS) · L / R";
    box.innerHTML = '<canvas id="bvVuMaster" width="70" height="14"></canvas><span id="bvVuReadout">-∞</span>';
    transport.appendChild(box);
    master_canvas = box.querySelector("canvas");
    readout = box.querySelector("span");
  }

  const smooth = { master: [-90, -90], peak: [-90, -90], peakAt: [0, 0], tracks: {} };
  const dbGain = (db) => Math.pow(10, Math.max(-60, Math.min(12, Number(db) || 0)) / 20);

  const tick = () => {
    const playing = state.shuttleSpeed > 0;
    const sec = state.playheadSec;
    let sumSq = 0;
    const perTrack = {};
    if (playing) {
      const vids = host.getActiveVideoClipsAt(sec).filter((c) => !c.muteAudio);
      const auds = host.getActiveAudioClipsAt(sec);
      const voiceLive = [...vids.filter((c) => c.track === "V1"), ...auds.filter((c) => (store.edl.tracks[c.track]?.role || c.role) === "dialogue")].some(
        (c) => host.clipPeakAt(c, sec) > 0.06
      );
      for (const c of vids) {
        const trk = c.track === "V1" ? "A1" : c.track;
        if (c.track === "V1" && !host.isTrackAudible("A1")) continue;
        const g = dbGain((c.gainDb || 0) + (c.track === "V1" ? store.edl.tracks.A1?.gainDb || 0 : -6));
        const lvl = host.clipPeakAt(c, sec) * g;
        perTrack[trk] = Math.max(perTrack[trk] || 0, lvl);
        sumSq += lvl * lvl;
      }
      for (const c of auds) {
        const cfg = store.edl.tracks[c.track] || {};
        const isMusic = (cfg.role || c.role) === "music";
        const duck = isMusic && voiceLive && store.edl.enableSidechainDucking ? Number(store.edl.musicDuckingDb) || -14 : 0;
        const lvl = host.clipPeakAt(c, sec) * dbGain((c.gainDb || 0) + (cfg.gainDb || 0) + duck);
        perTrack[c.track] = Math.max(perTrack[c.track] || 0, lvl);
        sumSq += lvl * lvl;
      }
    }
    const masterDb = levelToDb(Math.sqrt(sumSq));
    const now = performance.now();
    for (let ch = 0; ch < 2; ch++) {
      // tiny channel decorrelation so the stereo bars read naturally from a mono-summed level
      const target = masterDb + (ch === 0 ? 0 : -0.4);
      smooth.master[ch] = target > smooth.master[ch] ? target : Math.max(target, smooth.master[ch] - 1.2);
      if (smooth.master[ch] > smooth.peak[ch] || now - smooth.peakAt[ch] > 1500) {
        smooth.peak[ch] = smooth.master[ch];
        smooth.peakAt[ch] = now;
      }
    }
    if (master_canvas) drawMeter(master_canvas, smooth.master, smooth.peak, false);
    if (readout) readout.textContent = smooth.peak[0] > -60 ? `${smooth.peak[0].toFixed(1)} dB` : "-∞";

    // Per-track mixer meters
    document.querySelectorAll("#audioMixerGrid .mixer-channel").forEach((ch, i) => {
      const trk = `A${i + 1}`;
      let cv = ch.querySelector("canvas.bv-trk-meter");
      if (!cv) {
        cv = document.createElement("canvas");
        cv.className = "bv-trk-meter";
        cv.width = 10;
        cv.height = 60;
        ch.appendChild(cv);
      }
      const db = levelToDb(perTrack[trk] || 0);
      const prev = smooth.tracks[trk] ?? -90;
      const next = db > prev ? db : Math.max(db, prev - 1.5);
      smooth.tracks[trk] = next;
      drawMeter(cv, [next], [next], true);
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return {};
}
