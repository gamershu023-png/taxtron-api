/**
 * Belvoid beat sync — pure helpers (desktop panel, tests).
 *
 * detectBeats(): tempo + beat times from mono PCM (onset strength -> tempo by autocorrelation ->
 * best phase -> each beat nudged to the nearest onset peak). Runs on this PC, free.
 * snapCutsToBeats(): move each main-video cut to the nearest beat (within maxShift), trimming or
 * extending the clip's tail when the source allows. clipsOnBeats(): make every main-video clip
 * last N beats (montages / photo slideshows). Both keep V1 gap-free and return a report.
 */

const HOP = 512;

/** Onset strength envelope (spectral-flux-like, on band energies) at rate/HOP frames per second. */
export function onsetEnvelope(samples, rate) {
  const n = Math.floor(samples.length / HOP);
  const env = new Float32Array(n);
  // Cheap 3-band energy split with one-pole filters (low = kick, mid, high = hats).
  let lp = 0;
  let lp2 = 0;
  let prev = [0, 0, 0];
  const aLow = Math.exp((-2 * Math.PI * 150) / rate);
  const aMid = Math.exp((-2 * Math.PI * 2000) / rate);
  for (let f = 0; f < n; f++) {
    let eLow = 0;
    let eMid = 0;
    let eHigh = 0;
    for (let i = f * HOP; i < (f + 1) * HOP; i++) {
      const x = samples[i];
      lp = aLow * lp + (1 - aLow) * x;
      lp2 = aMid * lp2 + (1 - aMid) * x;
      eLow += lp * lp;
      eMid += (lp2 - lp) * (lp2 - lp);
      eHigh += (x - lp2) * (x - lp2);
    }
    const cur = [Math.log1p(eLow * 100), Math.log1p(eMid * 100), Math.log1p(eHigh * 100)];
    env[f] = Math.max(0, cur[0] - prev[0]) * 1.4 + Math.max(0, cur[1] - prev[1]) + Math.max(0, cur[2] - prev[2]) * 0.6;
    prev = cur;
  }
  // Remove the slow trend so loud sections don't dominate.
  const w = Math.max(1, Math.round((rate / HOP) * 0.5));
  const out = new Float32Array(n);
  let acc = 0;
  for (let i = 0; i < n; i++) {
    acc += env[i];
    if (i >= w) acc -= env[i - w];
    const mean = acc / Math.min(i + 1, w);
    out[i] = Math.max(0, env[i] - mean);
  }
  return out;
}

/**
 * Beats from mono samples. Returns { bpm, beats: [sec], confidence 0..1 } or null when the audio
 * is too short or has no steady beat.
 */
export function detectBeats(samples, rate, { minBpm = 70, maxBpm = 180 } = {}) {
  if (!samples || samples.length < rate * 4) return null;
  const env = onsetEnvelope(samples, rate);
  const fps = rate / HOP;
  const minLag = Math.floor((60 / maxBpm) * fps);
  const maxLag = Math.ceil((60 / minBpm) * fps);
  let best = 0;
  let bestLag = 0;
  let energy = 0;
  for (let i = 0; i < env.length; i++) energy += env[i] * env[i];
  if (energy <= 1e-9) return null;
  const score = new Float64Array(maxLag + 2);
  for (let lag = minLag; lag <= maxLag; lag++) {
    let s = 0;
    for (let i = lag; i < env.length; i++) s += env[i] * env[i - lag];
    // Mild preference for 90-140 BPM (where most pop / reels music sits).
    const bpm = (60 * fps) / lag;
    const pref = Math.exp(-0.5 * Math.pow(Math.log2(bpm / 118) / 0.9, 2));
    score[lag] = s;
    if (s * (0.6 + 0.4 * pref) > best) {
      best = s * (0.6 + 0.4 * pref);
      bestLag = lag;
    }
  }
  if (!bestLag) return null;
  // Half-time check: a kick on every other beat makes the slow tempo look strongest. If the points
  // half-way between the slow beats are nearly as strong as the beats (a snare on 2 and 4), the
  // music is really at the double tempo.
  const half = Math.round(bestLag / 2);
  if (half >= minLag) {
    const comb = (ph, step) => {
      let s = 0;
      let k = 0;
      for (let t = ph; t < env.length; t += step) {
        const c = Math.round(t);
        s += Math.max(env[c - 1] || 0, env[c] || 0, env[c + 1] || 0);
        k++;
      }
      return k ? s / k : 0;
    };
    let ph = 0;
    let phSum = -1;
    for (let k = 0; k < bestLag; k++) {
      const v = comb(k, bestLag);
      if (v > phSum) {
        phSum = v;
        ph = k;
      }
    }
    const mid = comb(ph + bestLag / 2, bestLag);
    const fastBpm = (60 * fps) / half;
    if (fastBpm <= maxBpm && phSum > 0 && mid / phSum > 0.33) {
      const a = score[half - 1] || 0;
      const b = score[half] || 0;
      const c = score[half + 1] || 0;
      bestLag = a > b && a >= c ? half - 1 : c > b ? half + 1 : half;
    }
  }
  // Parabolic refinement of the lag for a precise tempo.
  const y0 = score[bestLag - 1] || 0;
  const y1 = score[bestLag];
  const y2 = score[bestLag + 1] || 0;
  const den = y0 - 2 * y1 + y2;
  const lag = den < 0 ? bestLag + (0.5 * (y0 - y2)) / den : bestLag;
  const dur = samples.length / rate;
  // Beat tracking by dynamic programming (each beat follows the last by about one period, on
  // onsets): follows small tempo drift and played-by-hand music instead of a rigid grid that
  // slides off the beat after a minute.
  const n = env.length;
  const cum = new Float64Array(n);
  const from = new Int32Array(n).fill(-1);
  const tight = 100;
  let peak = 0;
  for (let i = 0; i < n; i++) if (env[i] > peak) peak = env[i];
  const norm = peak > 0 ? 1 / peak : 1;
  for (let i = 0; i < n; i++) {
    let best = 0;
    let arg = -1;
    const lo = Math.max(0, Math.floor(i - 2 * lag));
    const hi = Math.floor(i - lag / 2);
    for (let p = lo; p <= hi; p++) {
      const v = cum[p] - tight * Math.pow(Math.log((i - p) / lag), 2);
      if (arg < 0 || v > best) {
        best = v;
        arg = p;
      }
    }
    cum[i] = env[i] * norm + (arg >= 0 ? Math.max(0, best) : 0);
    from[i] = arg >= 0 && best > 0 ? arg : -1;
  }
  // Best end point within the last beat period, then walk back.
  let endAt = Math.max(0, n - 1);
  for (let i = Math.max(0, Math.floor(n - lag)); i < n; i++) if (cum[i] > cum[endAt]) endAt = i;
  const back = [];
  for (let i = endAt; i >= 0; i = from[i]) {
    back.push(i);
    if (from[i] < 0) break;
  }
  back.reverse();
  // The walk can stop one beat short at the very start: add earlier beats while there is an onset.
  if (back.length > 2) {
    let avg = 0;
    for (const i of back) avg += env[i];
    avg /= back.length;
    const win = Math.max(1, Math.round(0.05 * fps));
    for (let guard = 0; guard < 4; guard++) {
      const c = Math.round(back[0] - lag);
      if (c < -win) break;
      let bi = -1;
      for (let i = Math.max(0, c - win); i <= Math.min(n - 1, c + win); i++) if (bi < 0 || env[i] > env[bi]) bi = i;
      if (bi < 0 || env[bi] < avg * 0.3 || bi >= back[0]) break;
      back.unshift(bi);
    }
  }
  const beats = back.map((i) => Math.round((i / fps) * 1000) / 1000).filter((t) => t < dur - 0.05);
  // Tempo from the tracked beats (least squares), finer than the frame-sized lag.
  let period = lag / fps; // seconds per beat
  if (beats.length >= 8) {
    const m = beats.length;
    let sx = 0, sy = 0, sxx = 0, sxy = 0;
    beats.forEach((t, k) => { sx += k; sy += t; sxx += k * k; sxy += k * t; });
    const slope = (m * sxy - sx * sy) / (m * sxx - sx * sx);
    if (slope > 0 && Math.abs(slope - period) / period < 0.06) period = slope;
  }
  const zeroLag = energy;
  const confidence = Math.max(0, Math.min(1, (score[bestLag] / zeroLag) * 1.6));
  return { bpm: Math.round((60 / period) * 10) / 10, period: Math.round(period * 10000) / 10000, beats, confidence: Math.round(confidence * 100) / 100 };
}

function v1Sorted(d) {
  return (d.videoClips || []).filter((c) => c.track === "V1").sort((a, b) => (a.timelineStartSec || 0) - (b.timelineStartSec || 0));
}
const clipDur = (c) => Math.max(0.05, ((Number(c.endSec) || 0) - (Number(c.startSec) || 0)) / Math.max(0.25, Number(c.speed) || 1));
const round = (v) => Math.round(v * 1000) / 1000;

function nearest(beats, t) {
  let lo = 0;
  let hi = beats.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (beats[mid] < t) lo = mid + 1;
    else hi = mid;
  }
  const a = beats[Math.max(0, lo - 1)];
  const b = beats[lo];
  return Math.abs(a - t) <= Math.abs(b - t) ? a : b;
}

/**
 * Move each cut between main-video clips onto the nearest beat (timeline seconds, the music's
 * beats already shifted to where the music sits). `mediaDur(clip)` = source length for limits.
 */
export function snapCutsToBeats(d, beats, { maxShift = 0.35, minClip = 0.5, mediaDur = () => Infinity } = {}) {
  const list = v1Sorted(d);
  const report = { moved: 0, kept: 0, shifts: [] };
  if (!beats?.length || list.length < 2) return report;
  let t = Number(list[0].timelineStartSec) || 0;
  list.forEach((c, i) => {
    c.timelineStartSec = round(t);
    let dur = clipDur(c);
    if (i < list.length - 1) {
      const cut = t + dur;
      const b = nearest(beats, cut);
      const delta = b - cut;
      const speed = Math.max(0.25, Number(c.speed) || 1);
      const isImage = c.kind === "image";
      const room = isImage ? Infinity : Math.max(0, (mediaDur(c) - c.endSec) / speed);
      if (Math.abs(delta) > 0.004 && Math.abs(delta) <= maxShift && dur + delta >= minClip && delta <= room + 1e-6) {
        c.endSec = round(c.startSec + (dur + delta) * speed);
        dur = clipDur(c);
        report.moved += 1;
        report.shifts.push(round(delta));
      } else report.kept += 1;
    }
    t += dur;
  });
  return report;
}

/** Make every main-video clip last `every` beats (from the first beat after the video starts). */
export function clipsOnBeats(d, beats, { every = 2, minClip = 0.4, mediaDur = () => Infinity } = {}) {
  const list = v1Sorted(d);
  const report = { changed: 0, short: 0 };
  if (!beats?.length || !list.length) return report;
  let t = Number(list[0].timelineStartSec) || 0;
  let bi = beats.findIndex((b) => b >= t - 0.02);
  if (bi < 0) return report;
  list.forEach((c) => {
    c.timelineStartSec = round(t);
    const speed = Math.max(0.25, Number(c.speed) || 1);
    const target = beats[bi + every] !== undefined ? beats[bi + every] : t + (beats[1] - beats[0]) * every;
    let want = Math.max(minClip, target - t);
    const maxLen = c.kind === "image" ? Infinity : Math.max(minClip, (mediaDur(c) - c.startSec) / speed);
    if (want > maxLen) {
      want = maxLen;
      report.short += 1;
    }
    const before = clipDur(c);
    c.endSec = round(c.startSec + want * speed);
    if (Math.abs(clipDur(c) - before) > 0.004) report.changed += 1;
    t += clipDur(c);
    while (bi < beats.length - 1 && beats[bi] < t - 0.02) bi += 1;
  });
  return report;
}
