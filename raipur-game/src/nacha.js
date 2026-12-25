// A folk dance circle at the fair: drums, dancers in a ring, and a game of tapping on the beat.
import { MB, rgb } from './geo.js';

export const DANCE_S = 30;
/** Half a beat, in seconds; how long a mark takes to reach the ring; how far off a tap may be for 2 points and for 1. */
const E = .27, LEAD = 1.9, GOOD = .085, OK = .17, CU = -7.5, CO = -9.2, N = 8;
const KINDS = [[1, '#f0ece0'], [2, '#d9482b'], [1, '#e8b53a'], [2, '#2f8a4a'], [1, '#f0ece0'], [2, '#c04a8a'], [1, '#e0861c'], [2, '#e8b53a']];
/** Bars of eight half beats, easy ones first. */
const BARS = ['x...x...', 'x.x.x...', 'x.x.x.x.', 'x...x.x.', 'x.x.xxx.', 'x.xxx.x.', 'xxx.x.x.', 'x.xxxxx.'];
/** Our own tune: steps of a five-note scale, one per half beat; -1 holds. */
const TUNE = [0, -1, 2, 3, 4, -1, 3, 2, 3, -1, 2, 0, 1, -1, 0, -1, 4, -1, 5, 4, 3, -1, 2, 3, 2, 1, 0, -1, 0, -1, -1, -1], SCALE = [392, 440, 494, 587, 659, 784];

export class Dance {
  constructor(W, scene, fair) {
    this.W = W; this.f = fair.f; this.road = fair.road; this.on = false; this.b = 0; this.k = -1; this.hits = []; [this.x, this.z] = this.f.at(CU, CO);
    const man = (k, c, x) => ({ x: this.x, z: this.z, k, c, h: 0, ph: 0, sv: 0, talk: 1, jump: 0, ...x }); this.ring = KINDS.map(([k, c]) => man(k, c, { sv: 1, dance: 1 })); this.drums = [-1.1, 1.1].map((u, i) => { const [x, z] = this.f.at(CU + u, CO - 4.1); return man(1, i ? '#d9482b' : '#e8b53a', { x, z, h: this.f.a, warm: 1, ph: i }); }); W.sites.folk.unshift(...this.ring, ...this.drums); this.place(0);
  }
  /** What stands still: a painted floor and the two drums. */
  static build(S, f) { const m = S.m, [x, z] = f.at(CU, CO); m.cyl(x, .04, z, 3.7, .03, rgb('#8a3a24'), 26, 'y', 3.7); m.cyl(x, .05, z, 3.4, .03, rgb('#c98a4a'), 26, 'y', 3.4); m.cyl(x, .06, z, 1.3, .03, rgb('#f2e6c8'), 20, 'y', 1.3); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; m.cyl(x + Math.sin(a) * 2.6, .07, z + Math.cos(a) * 2.6, .2, .025, rgb(i % 2 ? '#f2e6c8' : '#d8322a'), 8, 'y', .2); } for (const u of [-1.1, 1.1]) { const [a, b] = f.at(u + CU - .42, CO - 3.72), [c, d] = f.at(u + CU + .42, CO - 3.72); m.rod([a, .98, b], [c, .98, d], .2, rgb('#a8482a'), .15, 10); for (const [p, q, e, g] of [[a, b, c, d], [c, d, a, b]]) m.rod([p, .98, q], [p + (e - p) * .05, .98, q + (g - q) * .05], .205, rgb('#efe4cc'), .205, 10); } S.W.solid(...f.at(CU, CO - 4), 1.5); }
  place(t) { const a0 = t * .32; this.ring.forEach((p, i) => { const a = a0 + i / N * 6.283, r = 2.6 + Math.sin(this.b * 1.5708) * .22; p.x = this.x + Math.sin(a) * r; p.z = this.z + Math.cos(a) * r; p.h = a + Math.PI - .5; p.ph = this.b * 3.1416 + i * 3.1416; }); }
  start() { this.on = true; this.t = -LEAD - 1; this.n = this.run = this.best = 0; this.word = ''; this.wt = 0; this.hits = []; let s = 0; for (let bar = 0; (bar + 1) * 8 * E < DANCE_S - .5; bar++) { const top = Math.min(BARS.length, 2 + bar), p = BARS[(Math.max(0, top - 5) + Math.random() * Math.min(5, top)) | 0]; for (let i = 0; i < 8; i++, s++) if (p[i] === 'x') this.hits.push({ t: s * E, s: 0 }); } this.b = 0; this.k = -1; }
  stop() { this.on = false; }
  /** A tap: 2, 1 or 0 points for the closest mark. */
  tap() { let b = null, d = OK; for (const q of this.hits) { const e = Math.abs(q.t - this.t); if (!q.s && e < d) { d = e; b = q; } } if (!b) { this.run = 0; return 0; } const p = d < GOOD ? 2 : 1; b.s = p; this.n += p; this.run++; this.best = Math.max(this.best, this.run); this.word = p > 1 ? 'सुघ्घर!' : 'बने!'; this.wt = .45; return p; }
  /** Moves everything on and plays the drums. The beat follows the marks during the game. */
  update(dt, P, snd) {
    const d = Math.hypot(P.x - this.x, P.z - this.z); if (d > 110 && !this.on) return; if (this.on) { this.t += dt; this.wt -= dt; for (const q of this.hits) if (!q.s && q.t < this.t - OK) { q.s = -1; this.run = 0; } this.b = Math.max(0, (this.t + LEAD + 1) / E - (LEAD + 1) / E % 1) / 2; } else this.b += dt / E / 2; this.clock = (this.clock || 0) + dt; this.place(this.clock);
    const at = this.on ? this.t / E : this.b * 2, k = Math.floor(at); if (k !== this.k) { this.k = k; const v = this.on ? 1 : Math.max(0, 1 - d / 42) * .45; if (v > .02 && dt > 0) { const i = ((k % 8) + 8) % 8; if (i === 0 || i === 3 || i === 6) snd.dhol(1, v); else if (i % 2 === 0 || i === 7) snd.dhol(0, v * .7); const n = TUNE[((k % 32) + 32) % 32]; if (n >= 0) snd.tone(SCALE[n], E * 1.5, .045 * v, 'sawtooth', SCALE[n] * 1.004); } }
  }
  camera(cam) { const tall = cam.aspect < .8, d = tall ? 9.4 : 7, [x, z] = this.f.at(CU + .8, CO + d), [X, Z] = this.f.at(CU, CO); cam.position.set(x, tall ? 4.1 : 3.3, z); cam.lookAt(X, tall ? .1 : .75, Z); }
  /** The strip with marks that run to the ring. */
  draw(c) {
    const w = c.clientWidth, h = c.clientHeight, k = Math.min(2, devicePixelRatio || 1); if (!w) return; if (c.width !== Math.round(w * k)) { c.width = Math.round(w * k); c.height = Math.round(h * k); } const x = c.getContext('2d'), R = h * .3, X = h * .62, V = (w - X) / LEAD; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(28,20,16,.82)'; x.fillRect(0, 0, w, h); x.fillStyle = '#f08a24'; x.fillRect(0, h - 3, w, 3);
    for (const q of this.hits) { const e = q.t - this.t; if (q.s > 0 || e > LEAD || e < -.3) continue; x.beginPath(); x.arc(X + e * V, h / 2, R * .74, 0, 7); x.fillStyle = q.s < 0 ? 'rgba(180,170,160,.4)' : '#ffc21f'; x.fill(); }
    x.lineWidth = 4; x.strokeStyle = this.wt > 0 ? '#58d870' : '#fff'; x.beginPath(); x.arc(X, h / 2, R * (this.wt > 0 ? 1.12 : 1), 0, 7); x.stroke(); x.font = `700 ${Math.round(h * .36)}px Baloo2, "Baloo 2", sans-serif`; x.textBaseline = 'middle'; x.textAlign = 'right'; x.shadowColor = '#000'; x.shadowBlur = 5; x.fillStyle = '#fff'; if (this.wt > 0) x.fillText(this.word, w - 12, h / 2 + 2); else if (this.run > 4) x.fillText(`${this.run}x`, w - 12, h / 2 + 2); x.shadowBlur = 0;
  }
}
