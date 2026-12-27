// The metro above the road. It is imagined: no metro runs in Raipur, Bhilai or Durg (one is only planned), and the game says so.
// One line through the maps of Raipur, Durg and Rajnandgaon, another through Dhamtari district (more.js): Kurud, Dhamtari, Nagri.
// The underground line (under.js) joins the two.
// The line follows the main road of each map on pillars. Its course is worked out from the street map when the game
// opens; pillars, deck and trains are only made near the player. `ends` names the maps before the first and after the
// last station: there the line runs on out of the map, and main.js opens the next one on the way.
import * as THREE from 'three';
import { LITE, MB, rgb, settle, grain, paintOnly } from './geo.js';
import { waiting } from './details.js';
import { REGIONS } from './places.js';

/** ends: the maps at both ends. from, to: where the line comes in and goes out ('gate' or lon, lat; without `to` it runs straight on). k: smallest kind of road it may follow. */
const LINES = {
  raipur: { ends: ['bhilai', 'naya'], from: 'gate', to: [81.7503, 21.2352], stops: ['kumhari', 'tatibandh', 'aiims', 'nit', 'ashram', 'jai', 'ghadi', 'marine', 'telibandha', 'magneto', 'zora'] },
  bhilai: { ends: ['raipur', 'rdurg'], from: 'gate', to: [81.2285, 21.164], stops: ['charoda', 'bhilai3', 'khursipar', 'power', 'supela', 'nehru', 'bit', 'busdurg', 'shivnath'] },
  naya: { ends: ['raipur', 'rraipur'], from: [81.7603, 21.2031], stops: ['cbd', 'cpark', 'mantra', 'kotni', 'paloud', ['stadium', 81.8201, 21.1999]], k: 3, v: 50 },
  rraipur: { ends: ['naya', 'mahasamund'], from: [81.859, 21.211], to: [82.0142, 21.1637], stops: ['lakholi', 'rasni', 'arang', 'mahanadi'], v: 58 },
  rdurg: { ends: ['bhilai', 'rnandgaon'], from: [81.2225, 21.1602], to: [81.2110, 21.1535], stops: ['anjora'], v: 58 },
  nandgaon: { ends: ['rnandgaon', 'dongargarh'], from: [81.087, 21.1072], to: [80.9785, 21.0929], stops: ['kanchanbagh', 'nstn', 'newbus', 'stadium', 'barfani', 'pendri'] }
};
const DS = 10, SEG = 24, TRACK = 1.95, HALF = 4.3, COACH = 18.6, VMAX = 38, FAST = 48, OUT = 900, TURN = 40;
/** The two networks, named by Raghav: the older maps and everything on the Raipur side, and the maps round Bilaspur. */
const RAIPUR = ['रइपुर कैपिटल मेट्रो', 'Raipur Capital Metro'], BILASPUR = ['बिलासपुर मेट्रो', 'Bilaspur Metro'], WITH_BILASPUR = ['bemetara', 'saja', 'nawagarh', 'mungeli', 'lormi', 'pathariya', 'bilaspur', 'ratanpur', 'masturi'];
export const netOf = (id) => (WITH_BILASPUR.includes(id) || REGIONS[id]?.net ? BILASPUR : RAIPUR);
const FONT = '"Baloo 2", "Noto Sans Devanagari", system-ui, sans-serif', TEAL = '#12707a', lerp = (a, b, t) => a + (b - a) * t;

/** The same line with a point every DS metres. */
const even = (l) => { const o = [l[0]]; let left = DS; for (let i = 1; i < l.length; i++) { let [x, z] = l[i - 1], d = Math.hypot(l[i][0] - x, l[i][1] - z); while (d >= left) { const t = left / d; x = lerp(x, l[i][0], t); z = lerp(z, l[i][1], t); o.push([x, z]); d -= left; left = DS; } left -= d; } return o; };

export class Metro {
  /** Height of the rails, length of the platforms, how hard trains brake, trains per direction, thickness of a pillar. The bullet train (bullet.js) has its own. */
  get Y() { return 12.2; }
  get pl() { return 58; }
  get acc() { return 3; }
  get n() { return 3; }
  get pr() { return .8; }
  data() { return LINES[this.W.reg.id] || this.W.reg.metro; }
  constructor(W, scene) {
    this.W = W; this.scene = scene; this.segs = new Map(); this.piers = new Map(); this.o = new THREE.Object3D(); const D = this.D = this.data(), at = (v) => v.hi ? v : Array.isArray(v) ? { x: W.at(...v)[0], z: W.at(...v)[1] } : W.places.find((p) => p.id === v); this.ends = D.ends; this.vmax = D.v || VMAX;
    const P = D.stops.map((v) => Array.isArray(v) ? { ...at(v[0]), ...at(v.slice(1)) } : at(v)); this.course([at(D.from), ...P, ...(D.to ? [at(D.to)] : [])]); this.stations(P); W.land.stops.push(...this.stn.map((n) => [n.m[0], n.m[1], 130, n.m[2], n.m[3]])); W.land.lines.push(this.l); W.land.fresh(); this.clear(); this.boards(); { const g = new Set(); for (let k = 0; k <= this.len; k += 5) { const [x, z] = this.at(k); for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) g.add((Math.floor(x / 8) + a) * 8192 + Math.floor(z / 8) + b); } const old = this.deck0 = W.deck; W.deck = (x, z) => old?.(x, z) || g.has(Math.floor(x / 8) * 8192 + Math.floor(z / 8)); } // true under the line: no trees there
   
    this.steel = W.steel ||= ((m) => { m.defines = { ...m.defines, LAND_SP: '' }; return m; })(grain(paintOnly(new THREE.MeshLambertMaterial({ vertexColors: true })))); this.shade = W.shade ||= Object.assign(new THREE.MeshDepthMaterial(), { defines: { LAND_SP: '' } }); this.trains = []; const L = this.len, n = this.n; for (let i = 0; i < n; i++) { this.trains.push(this.train(1, L * (i + .3) / n), this.train(-1, L * (i + .7) / n)); }
    this.cars();
  }
  cars() {
    const W = this.W, scene = this.scene, n = this.n;
    const mk = (cab) => {
      const m = new MB(), A = rgb('#e6ecef'), T = rgb(TEAL), G = rgb('#1c2a33'), D = rgb('#26292c'), O = rgb('#f08a24'), l = COACH - .5; m.box(0, .55, 0, 2.8, 1.25, l, A); m.box(0, 1.8, 0, 2.8, 1.05, l, G); m.box(0, 2.85, 0, 2.8, .55, l, A, 0, .82, .99); m.box(0, .95, 0, 2.84, .3, l + .02, T); m.box(0, 1.28, 0, 2.84, .07, l + .02, O); m.box(0, .1, 0, 2.2, .5, l - 2, D); m.box(0, 3.4, 0, 1.5, .25, 5, rgb('#b9c2c6'));
      for (const s of [-1, 1]) for (const z of [-6.6, -2.2, 2.2, 6.6]) { m.box(s * 1.4, .62, z, .05, 2.25, 1.5, A); m.box(s * 1.42, 1.65, z, .05, 1.05, 1.1, G); } for (const s of [-1, 1]) for (const z of [-4.4, 0, 4.4]) m.box(s * 1.4, 1.8, z, .04, 1.05, .16, A);
      if (cab) { const f = l / 2; m.box(0, .55, f + .3, 2.7, 1.2, .7, T, 0, .94, .5); m.box(0, 1.75, f + .2, 2.5, 1.25, .5, G, 0, .9, .3); m.box(0, 3, f + .1, 1.7, .34, .3, O); for (const s of [-1, 1]) m.box(s * .95, .95, f + .64, .42, .2, .1, rgb('#fff6d8')); } return m.geo();
    };
    this.mid = new THREE.InstancedMesh(mk(false), W.shiny, n * 2); this.cab = new THREE.InstancedMesh(mk(true), W.shiny, n * 4); for (const o of [this.mid, this.cab]) { o.frustumCulled = false; o.castShadow = W.q.shadow > 0; scene.add(o); }
  }
  train(dir, s) { let i = this.stn.findIndex((k) => k.s > s); if (i < 0) i = this.stn.length - (this.ends[1] ? 0 : 1); if (dir < 0) i--; return { dir, s, v: 0, i, wait: 0 }; }

  // ----- course -----
  /** Shortest way along main roads through all the stops, moved to the middle of double roads and smoothed. */
  course(P) {
    const W = this.W, K = this.D.k || 2, main = (p) => { for (const r of [120, 300, 700, 1500]) for (let k = 1; k <= K; k++) { const n = W.nearest(p.x, p.z, r, k); if (n) return n; } }, at = P.map(main), out = [];
    for (let i = 0; i + 1 < at.length; i++) { const l = this.way(at[i], at[i + 1]); out.push(...(l || [[at[i].x, at[i].z], [at[i + 1].x, at[i + 1].z]])); }
    let L = even(out); for (let i = 0; i < L.length; i++) for (let j = Math.min(L.length - 1, i + 160); j > i + 5; j--) if (Math.hypot(L[i][0] - L[j][0], L[i][1] - L[j][1]) < 28) { L.splice(i + 1, j - i - 1); break; } /* no there-and-back to a stop off the line */ const mid = L.map(([x, z], i) => {
      const a = L[Math.max(0, i - 2)], b = L[Math.min(L.length - 1, i + 2)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, n = W.nearest(x, z, 12, K); if (!n || !n.e.o) return n ? [n.x, n.z] : [x, z]; let c = null;
      for (const [e, j] of W.near(x, z, 32)) { if (e.k > K || !e.o || e === n.e) continue; const q = W.proj(e, j, x, z), side = Math.abs((q.x - x) * dx + (q.z - z) * dz); if (q.dx * n.dx + q.dz * n.dz > -.85 || q.d > 30 || side > 6) continue; if (!c || q.d < c.d) c = q; } return c ? [(n.x + c.x) / 2, (n.z + c.z) / 2] : [n.x, n.z];
    });
    this.lay(mid, W.sites.gateAt, OUT);
  }
  /** Takes the points of the line, lets it run on beyond both ends, rounds it off. out: how far beyond the start. */
  lay(L, gate, out) {
    const dir = (a, b) => { const l = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return { dx: (a[0] - b[0]) / l, dz: (a[1] - b[1]) / l }; }, g = gate || dir(L[0], L[12]), e = dir(L[L.length - 1], L[L.length - 13]); for (let d = DS; d <= out; d += DS) L.unshift([L[0][0] + g.dx * DS, L[0][1] + g.dz * DS]); if (this.ends[1]) for (let d = DS; d <= OUT; d += DS) L.push([L[L.length - 1][0] + e.dx * DS, L[L.length - 1][1] + e.dz * DS]); L = L.map((p) => { for (const q of this.W.hills) { const x = p[0] - q.x, z = p[1] - q.z, d = Math.hypot(x, z) || 1, r = q.r + 34; if (d < r) return [q.x + x / d * r, q.z + z / d * r]; } return p; }); /* round a temple hill, never into it */ for (let k = 0; k < 9; k++) L = L.map((p, i) => { let x = 0, z = 0, n = 0; const w = Math.min(4, i, L.length - 1 - i); for (let j = i - w; j <= i + w; j++) { x += L[j][0]; z += L[j][1]; n++; } return [x / n, z / n]; });
    this.l = even(L); this.len = (this.l.length - 1) * DS; this.edge = out - 40; this.edge2 = this.len - OUT + 40; let b = 1e9; if (gate) this.l.forEach((p, i) => { const d = Math.hypot(p[0] - g.x, p[1] - g.z); if (d < b) { b = d; this.edge = i * DS - 40; } });
  }
  way(A, B) {
    const W = this.W, g = new Map(), from = new Map(), open = new Map(), H = (n) => Math.hypot(W.nodes[n].x - B.x, W.nodes[n].z - B.z), put = (n, d, f) => { if (d < (g.get(n) ?? 1e9)) { g.set(n, d); from.set(n, f); open.set(n, d + H(n)); } }; put(A.e.a, A.s, null); put(A.e.b, A.e.len - A.s, null);
    for (let it = 0; it < 30000 && open.size; it++) { let n = -1, b = 1e9; for (const [k, v] of open) if (v < b) { b = v; n = k; } open.delete(n); if (n === B.e.a || n === B.e.b) { const part = (p, c) => { const e = p.e, i = [...Array(e.N).keys()], len = [0]; for (let k = 1; k < e.N; k++) len.push(len[k - 1] + Math.hypot(e.x[k] - e.x[k - 1], e.z[k] - e.z[k - 1])); return (c === e.a ? i.filter((k) => len[k] < p.s).reverse() : i.filter((k) => len[k] > p.s)).map((k) => [e.x[k], e.z[k]]); }; /* the bit of the road from a point on it to its end */ const o = [[B.x, B.z], ...part(B, n)]; for (let c = n; ;) { const f = from.get(c); o.push([W.nodes[c].x, W.nodes[c].z]); if (!f) { o.push(...part(A, c).reverse()); break; } const e = f[1], p = [...Array(e.N).keys()].map((i) => [e.x[i], e.z[i]]); if (e.a === c) o.push(...p); else o.push(...p.reverse()); c = f[0]; } o.push([A.x, A.z]); return o.reverse(); } for (const e of W.nodes[n].e) if (e.k <= 3) put(e.a === n ? e.b : e.a, g.get(n) + e.len * [1, 1, 1.25, 2.2][e.k], [n, e]); }
    return null;
  }
  /** Point of the line at s metres: [x, z, dx, dz], moved o metres to the left of the direction of growing s. */
  at(s, o = 0) { const L = this.l, f = Math.max(0, Math.min(this.len - .01, s)) / DS, i = Math.floor(f), t = f - i, d = (k) => { const a = L[Math.max(0, k - 1)], b = L[Math.min(L.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, p = d(i), q = d(i + 1); let dx = lerp(p[0], q[0], t), dz = lerp(p[1], q[1], t); const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; return [lerp(L[i][0], L[i + 1][0], t) + dz * o, lerp(L[i][1], L[i + 1][1], t) - dx * o, dx, dz]; }

  // ----- stations -----
  stations(P) {
    const W = this.W; this.stn = P.map((p) => { let b = 0, bd = 1e9; this.l.forEach((q, i) => { const d = Math.hypot(q[0] - p.x, q[1] - p.z); if (d < bd) { bd = d; b = i * DS; } }); b = Math.max(this.pl / 2 + 45, Math.min(this.len - this.pl / 2 - 45, b));
      let best = null; for (let o = -240; o <= 240; o += 10) { const s = b + o; if (s < this.pl / 2 + 40 || s > this.len - this.pl / 2 - 40) continue; const m = this.at(s), a = this.at(s - 30), c = this.at(s + 30); let sc = Math.abs(o) * .02 + (1 - (a[2] * c[2] + a[3] * c[3])) * 900; for (let u = -28; u <= 28; u += 7) for (const w of [-7, 7]) { const h = W.hit(m[0] + m[2] * u + m[3] * w, m[1] + m[3] * u - m[2] * w, 1.5, this.Y - 3); if (h && !h[3]) sc += 6; } const t = this.tower(m); sc += t ? Math.abs(t.o) * .12 : 60; if (!best || sc < best.sc) best = { sc, s, m, t }; }
      const { s, m, t } = best; const r = { id: p.id, hi: p.hi.split(',')[0], en: p.en.split(',')[0], s, m, h: Math.atan2(m[2], m[3]), t }; if (t) { W.solid(t.x, t.z, 2.9); W.open.push([t.x, t.z, 9]); r.x = t.fx; r.z = t.fz; } else { r.x = m[0] + m[3] * 9; r.z = m[1] - m[2] * 9; } return r; }).sort((a, b) => a.s - b.s);
  }
  /** Free ground beside the road for the stair tower: along u and across o from the middle of the station. */
  tower(m) { const W = this.W; for (let o = 9.5; o <= 25; o += 1.5) for (const u of [0, 8, -8, 16, -16, 24, -24]) for (const k of [1, -1]) { const x = m[0] + m[2] * u + m[3] * o * k, z = m[1] + m[3] * u - m[2] * o * k; if (W.hit(x, z, 3.3) || W.inWater(x, z)) continue; let ok = true; for (const [e, i] of W.near(x, z, 14)) if (W.proj(e, i, x, z).d < e.w / 2 + 3) { ok = false; break; } if (ok) return { x, z, u, o: o * k, fx: x + m[2] * 4.6, fz: z + m[3] * 4.6 }; } return null; }
  boards() {
    const n = this.stn.length, go = [0, 1].map((i) => REGIONS[this.ends[i]] || this.stn[i ? n - 1 : 0]), c = document.createElement('canvas'), k = LITE.v ? .5 : 1, w = 1024 * k, h = 100 * k; c.width = w; c.height = h * (n + 3); const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle';
    const row = (i, a, b, bg) => { x.fillStyle = bg; x.fillRect(0, i * h, w, h); x.fillStyle = '#f08a24'; x.fillRect(0, i * h + h * .9, w, h * .1); x.fillStyle = '#fff'; x.font = `700 ${46 * k}px ${FONT}`; x.fillText(a, w / 2, i * h + h * .32, w * .95); x.font = `600 ${27 * k}px ${FONT}`; x.fillText(b, w / 2, i * h + h * .71, w * .95); }; this.stn.forEach((s, i) => row(i, s.hi, s.en, TEAL)); { const [a, b] = this.net = netOf(this.W.reg.id), q = 3.3; x.fillStyle = '#b3401c'; x.fillRect(0, n * h, w, h); x.fillStyle = '#f08a24'; x.fillRect(0, (n + .92) * h, w, h * .08); x.save(); x.scale(q, 1); x.fillStyle = '#fff'; for (const [t, s, y] of [[a, 34, .26], [b, 26, .57], ['कल्पना · imagined', 15, .81]]) { x.font = `700 ${s * k}px ${FONT}`; x.fillText(t, w / 2 / q, (n + y) * h, w * .94 / q); } x.restore(); } /* this board is three times as wide as high */ go.forEach((g, i) => row(n + 1 + i, (i ? '' : '← ') + g.hi + (i ? ' →' : ''), 'To ' + g.en, '#17324f'));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; this.ink = Object.assign(new THREE.MeshBasicMaterial({ map: t, color: 0xdddddd }), { defines: { LAND_SP: '' } }); this.rows = n + 3;
  }
  sign(g, i, x, y, z, w, h, a) { const c = Math.cos(a), s = Math.sin(a), v0 = 1 - (i + 1) / this.rows, v1 = 1 - i / this.rows, b = g.p.length / 3; for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { g.p.push(x + c * u * w / 2, y + v * h, z - s * u * w / 2); g.u.push((u + 1) / 2, v ? v1 : v0); } g.i.push(b, b + 1, b + 2, b, b + 2, b + 3); }

  /** Buildings that would reach into the deck get fewer floors. Heights are approximate anyway. */
  clear() { const W = this.W, B = W.b; for (let s = 0; s <= this.len; s += DS) { const [x, z] = this.at(s), r = this.stn.some((n) => Math.abs(n.s - s) < this.pl / 2 + 12) ? 9.5 : 5.5; for (let c = Math.floor((x - r) / 25); c <= Math.floor((x + r) / 25); c++) for (let d = Math.floor((z - r) / 25); d <= Math.floor((z + r) / 25); d++) for (const i of W.cell(c, d) || []) { if (W.bh(i) < this.Y - 3.2) continue; const dx = x - B.x[i], dz = z - B.z[i], u = Math.abs(dx * B.c[i] + dz * B.s[i]), v = Math.abs(dz * B.c[i] - dx * B.s[i]); if (u < B.w[i] + r && v < B.d[i] + r) while (B.f[i] > 1 && W.bh(i) >= this.Y - 3.2) B.f[i]--; } } }

  // ----- deck and pillars, made one piece at a time -----
  pier(k) {
    if (this.piers.has(k)) return this.piers.get(k); const W = this.W, G = W.sites.gateAt, free = (x, z) => { if (G && Math.hypot(x - G.x, z - G.z) < 6) return false; if (W.inWater(x, z) || W.hit(x, z, .8) || this.deck0?.(x, z) || W.track?.(x, z)) return false; for (const [e, i] of W.near(x, z, 16)) { const p = W.proj(e, i, x, z); if (p.d < e.w / 2 + .75) return false; } return true; }; let r = null;
    for (const ds of [0, 5, -5, 9, -9]) { const q = this.at(k * 30 + 15 + ds), at = (o) => [q[0] + q[3] * o, q[1] - q[2] * o], ok = (o) => free(...at(o)); let c = null; for (const o of [0, .8, -.8, 1.6, -1.6, 2.4, -2.4]) if (ok(o)) { c = o; break; } if (c !== null) { r = { q, o: [c] }; break; } let a = null, b = null; for (let o = 3; o <= 19 && (a === null || b === null); o++) { if (a === null && ok(o)) a = o; if (b === null && ok(-o)) b = -o; } if (a !== null && b !== null && (!r || a - b < r.o[0] - r.o[1])) r = { q, o: [a, b] }; }
    if (!r) { const q = this.at(k * 30 + 15); if (W.inWater(q[0], q[1])) r = { q, o: [0] }; } /* in the river */ if (r) for (const o of r.o) W.solid(r.q[0] + r.q[3] * o, r.q[1] - r.q[2] * o, .85); this.piers.set(k, r); return r;
  }
  /** Pillars painted in the bands of village walls. */
  paint(m, x, z, r, j) { const q = LITE.v ? 8 : 12, c = [['#b5402c', '#f4ead2', '#1f6f7a'], ['#e0952a', '#f4ead2', '#7a2140'], ['#2f7a4a', '#f4ead2', '#c4582a']][((j % 3) + 3) % 3].map(rgb); m.cyl(x, .5, z, r + .03, .5, c[0], q); m.cyl(x, 1, z, r + .03, .22, c[1], q); m.cyl(x, 1.22, z, r + .03, .9, c[2], q); m.cyl(x, 2.12, z, r + .03, .22, c[1], q); m.cyl(x, 2.34, z, r + .03, .3, c[0], q); }
  build(k) {
    const m = new MB(), C = rgb('#b9b6ad'), C2 = rgb('#a29f97'), D = rgb('#77756f'), R = rgb('#5b4636'), S = rgb('#c9ccd0'), T = rgb(TEAL), s0 = k * SEG * DS / 2, s1 = Math.min(this.len, s0 + SEG * DS / 2), q = []; for (let s = s0; s < s1 + .01; s += DS / 2 * (LITE.v ? 2 : 1)) q.push(this.at(s));
    const band = (o0, y0, o1, y1, col) => { for (let i = 0; i + 1 < q.length; i++) { const a = q[i], b = q[i + 1], p = (v, o, y) => [v[0] + v[3] * o, y, v[1] - v[2] * o]; m.quad(p(a, o0, y0), p(b, o0, y0), p(b, o1, y1), p(a, o1, y1), col); } }, yb = this.Y - 1.7;
    band(2.3, yb, -2.3, yb, D); band(HALF, this.Y - .35, 2.3, yb, C2); band(-2.3, yb, -HALF, this.Y - .35, C2); band(HALF, this.Y + .75, HALF, this.Y - .35, C); band(-HALF, this.Y - .35, -HALF, this.Y + .75, C); band(HALF - .25, this.Y, HALF - .25, this.Y + .75, C2); band(-HALF + .25, this.Y + .75, -HALF + .25, this.Y, C2); band(HALF - .25, this.Y + .75, HALF, this.Y + .75, C); band(-HALF, this.Y + .75, -HALF + .25, this.Y + .75, C); band(-HALF + .25, this.Y, HALF - .25, this.Y, D);
    for (const t of [-TRACK, TRACK]) { band(t - .95, this.Y + .04, t + .95, this.Y + .04, R); for (const g of [-.75, .75]) band(t + g - .06, this.Y + .13, t + g + .06, this.Y + .13, S); }
    for (let j = Math.ceil((s0 - 15) / 30); j * 30 + 15 < s1; j++) { const r = this.pier(j); if (!r) continue; const [x, z, dx, dz] = r.q, a = Math.atan2(dx, dz); if (r.o.length === 1) { const o = r.o[0], X = x + dz * o, Z = z - dx * o; m.cyl(X, 0, Z, this.pr, yb - 1.5, C, LITE.v ? 8 : 12); this.paint(m, X, Z, this.pr, j); m.box(X, 0, Z, 2, .5, 2, C2, a); m.box(x + dz * o / 2, yb - 1.5, z - dx * o / 2, 2.4 + Math.abs(o), 1.5, 1.7, C, a); m.box(x, yb - .5, z, 5.4, .5, 1.7, C, a); } else { for (const o of r.o) { m.cyl(x + dz * o, 0, z - dx * o, this.pr - .08, yb - 1.4, C, LITE.v ? 8 : 12); this.paint(m, x + dz * o, z - dx * o, this.pr - .08, j); } const o = (r.o[0] + r.o[1]) / 2; m.box(x + dz * o, yb - 1.4, z - dx * o, r.o[0] - r.o[1] + 1.7, 1.4, 1.6, C, a); } }
    const g = { p: [], u: [], i: [] }; this.stn.forEach((n, i) => { if (n.s >= s0 && n.s < s0 + SEG * DS / 2) this.station(m, g, n, i, T); });
    this.extra?.(m, s0, s1); const stiff = (o) => { const p = o.geometry.attributes.position, a = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const X = p.getX(i), Z = p.getZ(i); let b = 1e9; for (let j = 0; j + 1 < q.length; j++) { const [x, z] = q[j], dx = q[j + 1][0] - x, dz = q[j + 1][1] - z, t = Math.max(0, Math.min(1, ((X - x) * dx + (Z - z) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(x + dx * t - X, z + dz * t - Z); if (d < b) { b = d; a[i * 2] = x + dx * t; a[i * 2 + 1] = z + dz * t; } } } o.geometry.setAttribute('spine', new THREE.BufferAttribute(a, 2)); o.customDepthMaterial = this.shade; return settle(o); };
    const me = new THREE.Mesh(m.geo(), this.steel); me.castShadow = me.receiveShadow = this.W.q.shadow > 0; const G = new THREE.Group(); G.add(stiff(me));
    if (g.i.length) { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(g.u, 2)); b.setIndex(g.i); G.add(stiff(new THREE.Mesh(b, this.ink))); } this.scene.add(G); return G;
  }
  station(m, g, n, i, T) {
    const [x, z, dx, dz] = n.m, a = n.h, A = (u, o) => [x + dx * u + dz * o, z + dz * u - dx * o], C = rgb('#d5d1c6'), C2 = rgb('#b4b0a6'), F = rgb('#c9b48c'), Y2 = rgb('#f0c22e'), S = rgb('#dfe6e8'), St = rgb('#5d6a70'), GL = rgb('#35535c'), top = this.Y + 5.6, B = (u, y, o, w, h, d, c, tx = 1) => { const [X, Z] = A(u, o); m.box(X, y, Z, w, h, d, c, a, tx, 1, true); };
    for (const s of [-1, 1]) {
      B(0, this.Y - .5, s * 6.05, 3.7, 1.35, this.pl, C2); B(0, this.Y + .85, s * 6.05, 3.7, .08, this.pl, F); B(0, this.Y + .93, s * 4.55, .4, .03, this.pl, Y2); B(0, this.Y + .9, s * 7.95, .18, 1.15, this.pl, C); B(0, this.Y + 2.05, s * 7.95, .24, .12, this.pl, T); for (let u = -24; u <= 24; u += 12) { B(u, this.Y + .9, s * 7.4, .3, 4.7, .3, St); if (u !== 0) B(u + 6, this.Y + .93, s * 7, .7, .45, 2.4, T); }
      for (let u = -21; u <= 21; u += 21) { const [X, Z] = A(u, s * 7.84); this.sign(g, i, X, this.Y + 2.35, Z, 9, .9, a + (s > 0 ? -Math.PI / 2 : Math.PI / 2)); const [X1, Z1] = A(u, s * 8.1); this.sign(g, i, X1, this.Y + 2.35, Z1, 9, .9, a + (s > 0 ? Math.PI / 2 : -Math.PI / 2)); B(u, this.Y + 2.3, s * 7.97, .16, 1, 9.2, St); }
    }
    { const p = (u, o, y) => { const [X, Z] = A(u, o); return [X, y, Z]; }, e = this.pl / 2 + 2, R = [[8.8, top - .5], [5, top + .7], [0, top + 1.2], [-5, top + .7], [-8.8, top - .5]]; for (let k = 0; k < 4; k++) { const [o0, y0] = R[k], [o1, y1] = R[k + 1], c = k === 0 || k === 3 ? T : S; m.quad(p(-e, o0, y0), p(e, o0, y0), p(e, o1, y1), p(-e, o1, y1), c); m.quad(p(-e, o1, y1 - .12), p(e, o1, y1 - .12), p(e, o0, y0 - .12), p(-e, o0, y0 - .12), S); } for (let u = -24; u <= 24; u += 12) B(u, top - .35, 0, 15, .3, .3, St); }
    for (const e of [-1, 1]) { const [X, Z] = A(e * (this.pl / 2 + 2.05), 0); this.sign(g, i, X, top - .5, Z, 9.4, 1.15, a + (e > 0 ? 0 : Math.PI)); }
    this.fit(m, g, n, i, A, B, a, top);
    if (n.t) { const { u, o } = n.t, s = Math.sign(o); B(u, 0, o, 5, this.Y + 4, 5, GL); for (const [p, q] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) B(u + p, 0, o + q, .5, this.Y + 4.1, .5, C); for (let y = 3.6; y < this.Y + 3; y += 3.1) B(u, y, o, 5.2, .35, 5.2, C); B(u, this.Y + 4.05, o, 5.8, .3, 5.8, T); const w = Math.abs(o) - 2.4 - 7.8; if (w > 0) { B(u, this.Y + .4, s * (7.8 + w / 2), w + .3, .5, 3, C2); for (const e of [-1.5, 1.5]) B(u + e, this.Y + .9, s * (7.8 + w / 2), w + .3, 1.1, .1, T); B(u, this.Y + 3.4, s * (7.8 + w / 2), w + .4, .2, 3.4, T); } B(u + 2.55, 0, o, 2.6, 2.7, .15, rgb('#141c20')); B(u + 3.3, 2.9, o, 4.4, .16, 1.8, T); for (const e of [1, -1]) { const [X, Z] = A(u + e * 2.68, o); this.sign(g, this.rows - 3, X, 3.7, Z, 4.6, 1.5, a + (e > 0 ? 0 : Math.PI)); } }
  }
  /** What stands on the platforms: boards with the direction, gates at the edge, a map, a drinks machine, plants, bins and people. */
  fit(m, g, n, i, A, B, a, top) {
    const G = rgb('#a9cdd6'), St = rgb('#5d6a70'), D = rgb('#20272c'), LE = rgb('#5d8f3c'), LE2 = rgb('#3c6428'), POT = rgb('#b5563a'), L = rgb('#fff6d8'), R = rgb('#c4342b'), y = this.Y + .93;
    for (const s of [-1, 1]) {
      for (const u of [-14, 14]) { B(u, this.Y + 3.55, s * 6, 3.7, .95, .12, D); for (const q of [-1.6, 1.6]) B(u, this.Y + 4.5, s * 6 + q, .06, 1, .06, St); for (const e of [-1, 1]) { const [X, Z] = A(u + e * .075, s * 6); this.sign(g, this.rows - (s > 0 ? 1 : 2), X, this.Y + 3.6, Z, 3.6, .85, a + (e > 0 ? 0 : Math.PI)); } }
      for (let u = -27; u <= 27; u += 3) { const door = ((u + 27) / 3) % 3 === 1; B(u - 1.5, y, s * 4.42, .1, 1.25, .14, St); if (!door) { B(u, y + .12, s * 4.42, .05, 1, 2.8, G); B(u, y + 1.14, s * 4.42, .1, .06, 2.9, St); } }
      if (!LITE.v) for (let u = -27; u <= 27; u += 6) B(u, top - .5, s * 6, .3, .1, 3.4, L);
      for (const u of [-26.5, 26.5]) { B(u, y, s * 7.2, .8, .5, .8, POT, 1); const [X, Z] = A(u, s * 7.2); m.ball(X, y + .95, Z, .5, .6, .5, LE, LE2, 7, 5); }
      B(9, y, s * 7.45, .7, 1.9, 1.1, R); B(9, y + .75, s * 7.08, .04, .95, .8, D); B(-9, y + .5, s * 7.68, .08, 1.5, 2, D); B(-9, y + .62, s * 7.62, .04, 1.25, 1.75, L); for (const q of [0, .6]) B(3 + q, y, s * 7.4, .45, .8, .45, q ? rgb('#2a5f9e') : rgb('#2f7a3f'));
      const P = []; for (let k = 0; k < (LITE.v ? 4 : 9); k++) { const h = (i * 13 + k * 7 + (s > 0 ? 3 : 0)) % 17; P.push([-24 + k * (LITE.v ? 13 : 5.7) + h * .12, s * (5.5 + (h % 5) * .3), i + k * 5 + (s > 0 ? 2 : 0)]); } waiting(m, A, P, y, a);
    }
    if (!n.t) return; const { u, o } = n.t, s = Math.sign(o); for (const q of [-3.4, 3.4]) { const [X, Z] = A(u + 3.4, o + q); if (this.W.hit(X, Z, .1)?.[3]) continue; B(u + 3.4, 0, o + q, .8, .55, .8, POT); m.ball(X, .95, Z, .48, .55, .48, LE, LE2, 7, 5); } B(u + 2.62, 1.05, o - 1.9 * s, .06, 1.2, .8, L);
  }
  /** Makes and removes pieces of the line round (x, z). `now` builds them all at once. */
  near(x, z, now = false) {
    const R = this.W.q.view + 60, step = SEG * DS / 2, n = Math.ceil(this.len / step); let best = null; for (let k = 0; k < n; k++) { const p = this.at((k + .5) * step), d = Math.hypot(p[0] - x, p[1] - z) - step / 2, has = this.segs.get(k); if (has) { if (d > R + 120) { this.scene.remove(has); has.traverse((o) => o.geometry?.dispose()); this.segs.delete(k); } } else if (d < R) { if (now) this.segs.set(k, this.build(k)); else if (!best || d < best[0]) best = [d, k]; } } if (best) this.segs.set(best[1], this.build(best[1]));
  }

  // ----- trains -----
  drive(t, dt) {
    if (t.wait > 0) { t.wait -= dt; if (t.wait <= 0) { t.i += t.dir; if (t.i < -1 || t.i >= this.stn.length + (this.ends[1] ? 1 : 0)) { t.dir *= -1; t.i += t.dir * 2; } } return; }
    const S = this.stn, to = S[t.i]?.s ?? (t.i < 0 ? TURN : this.len - TURN), left = (to - t.s) * t.dir, want = Math.min(t.cap || (t.s < S[0].s || t.s > S[S.length - 1].s ? Math.max(FAST, this.vmax) : this.vmax), Math.sqrt(Math.max(0, 2 * this.acc * .8 * (left - .05)))); t.v += Math.max(-this.acc * 1.6 * dt, Math.min(this.acc * dt, want - t.v)); t.s += t.v * dt * t.dir; if (left < .5) { t.s = to; t.v = 0; t.wait = t.hold || 4; t.here = t.i; }
  }
  update(dt, P) {
    if (dt) for (const t of this.trains) this.drive(t, dt); const o = this.o; let c = 0, m = 0; const R = this.W.q.view + 40;
    for (const t of this.trains) { const q = this.at(t.s), ok = Math.hypot(q[0] - P.x, q[1] - P.z) < R; for (const k of [1, 0, -1]) { const p = this.at(t.s + k * COACH * t.dir, TRACK * t.dir); o.position.set(p[0], ok ? this.Y + .1 : -80, p[1]); o.rotation.set(0, Math.atan2(p[2], p[3]) + (k * t.dir < 0 ? Math.PI : 0), 0); o.updateMatrix(); if (k) this.cab.setMatrixAt(c++, o.matrix); else this.mid.setMatrixAt(m++, o.matrix); } } this.cab.instanceMatrix.needsUpdate = this.mid.instanceMatrix.needsUpdate = true;
  }
  /** The train that comes in from another map. */
  arrive(from) {
    if (from && from === this.ends[1]) { const t = this.trains.find((t) => t.dir < 0) || this.trains[0]; t.dir = -1; t.s = this.edge2; t.v = FAST; t.i = this.stn.length - 1; t.wait = 0; t.here = -1; return t; }
    const t = this.trains.find((t) => t.dir > 0) || this.trains[0]; t.dir = 1; t.s = this.edge; t.v = FAST; t.i = 0; t.wait = 0; t.here = -1; return t; }
  /** Position of a train: [x, y, z, heading]. */
  pos(t, ahead = 0) { const p = this.at(t.s + ahead * t.dir, TRACK * t.dir); return [p[0], this.Y + .1, p[1], Math.atan2(p[2] * t.dir, p[3] * t.dir)]; }
  /** Where a passenger waits. People board on the left side, as trains keep left. */
  stand(i, dir) { const [x, z, dx, dz] = this.stn[i].m; return [x + dz * 5.4 * dir, this.Y + .93, z - dx * 5.4 * dir]; }
  /** Brings a train of that direction to the station, soon but not out of thin air. */
  call(i, dir) { const s = this.stn[i].s, L = this.trains.filter((t) => t.dir === dir), g = (t) => (s - t.s) * dir; let t = L.find((t) => t.here === i && t.wait > 1); if (t) { t.wait = Math.max(t.wait, 5); return t; } t = L.filter((t) => g(t) > 40 && g(t) < 420).sort((a, b) => g(a) - g(b))[0] || L.sort((a, b) => Math.abs(g(b)) - Math.abs(g(a)))[0]; if (!t) { t = this.trains.slice().sort((a, b) => Math.abs(g(b)) - Math.abs(g(a)))[0]; t.dir = dir; } /* trains turn round at the ends, so at times all run the other way */ if (!(g(t) > 40 && g(t) < 420)) { t.s = Math.max(20, Math.min(this.len - 20, s - dir * 300)); t.v = 22; } t.i = i; t.wait = 0; t.here = -1; return t; }
  /** Where a train on its way to stop i is going to. */
  goal(i) { return this.stn[i]?.s ?? (i < 0 ? TURN : this.len - TURN); }
  /** The station at this point: at its door, or anywhere on the road below it, also when that road is a bridge. */
  close(x, z, r) { let b = -1, d = r; this.stn.forEach((n, i) => { const [mx, mz, dx, dz] = n.m, u = Math.max(-45, Math.min(45, (x - mx) * dx + (z - mz) * dz)), e = Math.min(Math.hypot(n.x - x, n.z - z), Math.hypot(mx + dx * u - x, mz + dz * u - z) + 6); if (e < d) { d = e; b = i; } }); return b; }
}
