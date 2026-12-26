// The railway: trains on the real lines, real stations, level crossings, and rides from one map to the next.
// build-rail.py puts the lines into map.json (`lines`): for each a track one way (a), the track the other way (b, if the
// line is double), the maps at both ends and the stations on it. Platforms, name boards, gates and masts are made here,
// near the player. How the stations look, and the times, are made up: this is no timetable.
import * as THREE from 'three';
import { FONT, LITE, MB, rgb, settle } from './geo.js';
import { waiting } from './details.js';
import { REGIONS } from './places.js';

const CAR = 21, CARS = 8, HALF = CAR * CARS / 2, PLAT = HALF + 3, EXT = 700, VMAX = 42, ACC = 3, SEG = 240, TOP = .8;
/** The last stations of every line, also when they are on another map. */
const TERM = { main: [['डोंगरगढ़', 'Dongargarh'], ['बिलासपुर', 'Bilaspur']], katni: [['बिलासपुर', 'Bilaspur'], ['हर्री', 'Harri']], howrah: [['बिलासपुर', 'Bilaspur'], ['जामगा', 'Jamga']], korba: [['चांपा', 'Champa'], ['गेवरा रोड', 'Gevra Road']], ambik: [['उदलकछार', 'Udalkachhar'], ['अंबिकापुर', 'Ambikapur']], chirmiri: [['चिरमिरी', 'Chirmiri'], ['चिरमिरी', 'Chirmiri']], kk: [['किरंदुल', 'Kirandul'], ['जगदलपुर', 'Jagdalpur']], rajim: [['मंदिर हसौद', 'Mandir Hasaud'], ['राजिम', 'Rajim']], kurud: [['मंदिर हसौद', 'Mandir Hasaud'], ['कुरूद', 'Kurud']], arang: [['रायपुर', 'Raipur'], ['कोमाखान', 'Komakhan']], dalli: [['दुर्ग', 'Durg'], ['अंतागढ़', 'Antagarh']], maroda: [['दुर्ग', 'Durg'], ['मरोदा', 'Marauda']] };
/** Stations that have a front on the street (sites.js): station id, place id. */
const FRONT = { r: 'station', durg: 'durg', bqr: 'bhstn', nrp: 'nstn', rjn: 'nstn', tld: 'tstn', krx: 'kstn', byt: 'bstn', bsp: 'bspst', kgb: 'kargst', jrm: 'jairst' };
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** A track: a chain of points, measured in metres from its start. It runs straight on beyond both ends, so trains don't vanish in view. */
class Track {
  constructor(l, open) {
    const on = (p, q) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1; return [p[0] + (p[0] - q[0]) / d * EXT, p[1] + (p[1] - q[1]) / d * EXT]; };
    this.p = l; if (open[0]) l.unshift(on(l[0], l[1])); if (open[1]) l.push(on(l[l.length - 1], l[l.length - 2]));
    this.s = [0]; for (let i = 1; i < l.length; i++) this.s.push(this.s[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1])); this.len = this.s[l.length - 1];
  }
  /** [x, z, dx, dz] at s metres. */
  at(s) { const S = this.s; let a = 0, b = S.length - 2; while (a < b) { const m = (a + b + 1) >> 1; if (S[m] <= s) a = m; else b = m - 1; } const p = this.p[a], q = this.p[a + 1], L = S[a + 1] - S[a] || 1, t = (s - S[a]) / L; return [lerp(p[0], q[0], t), lerp(p[1], q[1], t), (q[0] - p[0]) / L, (q[1] - p[1]) / L]; }
  /** Metres from the start to the point of the track closest to (x, z). */
  find(x, z) { let b = 0, d = 1e18; for (let i = 0; i + 1 < this.p.length; i++) { const p = this.p[i], q = this.p[i + 1], dx = q[0] - p[0], dz = q[1] - p[1], t = clamp(((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1), e = (p[0] + dx * t - x) ** 2 + (p[1] + dz * t - z) ** 2; if (e < d) { d = e; b = this.s[i] + (this.s[i + 1] - this.s[i]) * t; } } this.off = Math.sqrt(d); return b; }
}

/** One line on this map. It answers to the same calls as the metro (metro.js), so main.js can ride on either. */
class Line {
  constructor(R, d) {
    const pts = (f) => { const o = []; for (let i = 0; i < f.length; i += 2) o.push([f[i] / 5, f[i + 1] / 5]); return o; }, a = pts(d.a), b = d.b ? pts(d.b) : null, W = R.W;
    this.R = R; this.id = d.id; this.ends = d.ends; this.rail = true; this.nose = HALF + 2;
    // An end near a station is the end of the line. Any other end is the edge of the map.
    this.open = [0, 1].map((k) => { const p = a[k ? a.length - 1 : 0]; return !!d.ends[k] || !d.st.some((s) => Math.hypot(s[3] - p[0], s[4] - p[1]) < 400); });
    this.a = new Track(a, this.open); this.b = b && new Track(b, this.open); this.len = this.a.len; this.edge = EXT + 40; this.edge2 = this.len - EXT - 40;
    this.stn = d.st.map(([id, hi, en, x, z]) => { const s = clamp(this.a.find(x, z), HALF + 6, this.len - HALF - 6); return { id, hi, en, s, px: x, pz: z }; }).sort((p, q) => p.s - q.s);
    for (const n of this.stn) { const p = R.platform(this.a, n.s, 1, n); n.s = p.s; n.m = this.a.at(n.s); n.plat = [p, p]; if (this.b) { const m = this.a.at(n.s); n.sb = this.b.find(m[0], m[1]); n.plat[1] = R.platform(this.b, n.sb, -1, n, true); } }
    // the same place on the other track
    if (this.b) { this.k = [[0, 0], ...this.stn.map((n) => [n.s, n.sb]), [this.len, this.b.len]]; }
    this.trains = []; const n = this.b ? Math.max(1, Math.round(this.len / 9000)) : 1; for (let i = 0; i < n; i++) { this.trains.push(this.train(1, this.len * (i + .22) / n)); if (this.b) this.trains.push(this.train(-1, this.len * (i + .7) / n)); }
  }
  train(dir, s) { let i = this.stn.findIndex((k) => k.s > s); if (i < 0) i = this.stn.length; if (dir < 0) i--; return { dir, s, v: 0, i: this.fit(i), wait: 0, here: -1 }; }
  fit(i) { return clamp(i, this.open[0] ? -1 : 0, this.stn.length - (this.open[1] ? 0 : 1)); }
  other(s) { const k = this.k; let i = 0; while (i < k.length - 2 && k[i + 1][0] < s) i++; const [a, b] = k[i], [c, d] = k[i + 1]; return b + (s - a) * (d - b) / (c - a || 1); }
  /** A point of the track that trains of that direction use. */
  on(dir, s) { return dir < 0 && this.b ? this.b.at(this.other(s)) : this.a.at(s); }
  goal(i) { return this.stn[i]?.s ?? (i < 0 ? 60 : this.len - 60); }
  drive(t, dt) {
    if (t.wait > 0) { t.wait -= dt; if (t.wait <= 0) { t.i += t.dir; if (t.i !== this.fit(t.i)) { t.dir *= -1; t.i += t.dir * 2; } } return; }
    const to = this.goal(t.i), left = (to - t.s) * t.dir, want = Math.min(t.cap || VMAX, Math.sqrt(Math.max(0, 1.6 * ACC * (left - .05)))); t.v += clamp(want - t.v, -ACC * 1.6 * dt, ACC * .8 * dt); t.s += t.v * dt * t.dir; if (left < .5) { t.s = to; t.v = 0; t.wait = this.stn[t.i] ? 9 : 4; t.here = t.i; }
  }
  /** The train that comes in from another map. */
  arrive(from) { const back = from && from === this.ends[1], t = this.trains.find((t) => t.dir === (back ? -1 : 1)) || this.trains[0]; Object.assign(t, { dir: back ? -1 : 1, s: back ? this.edge2 : this.edge, v: VMAX, i: back ? this.stn.length - 1 : 0, wait: 0, here: -1 }); this.clear(t); return t; }
  pos(t, ahead = 0) { const p = this.on(t.dir, t.s + ahead * t.dir); return [p[0], .12, p[1], Math.atan2(p[2] * t.dir, p[3] * t.dir)]; }
  /** Where a passenger waits: [x, y, z, and the way to face]. */
  stand(i, dir) { const p = this.stn[i].plat[dir < 0 ? 1 : 0], q = p.at(0, p.o - p.k * .9), r = p.at(0, 0); return [q[0], TOP + .1, q[1], Math.atan2(r[0] - q[0], r[1] - q[1])]; }
  /** Seconds until the next train of that direction stands at the station. */
  eta(i, dir) {
    const s = this.stn[i].s; let b = 1e9; for (const t of this.trains) {
      if (t.here === i && t.wait > 0 && t.dir === dir) return 0; const stop = (from, to) => this.stn.filter((n) => n.s > Math.min(from, to) + 1 && n.s < Math.max(from, to) - 1).length * 24;
      const A = this.open[0] ? 60 : this.stn[0].s, Z = this.open[1] ? this.len - 60 : this.stn[this.stn.length - 1].s, e1 = t.dir > 0 ? Z : A, e2 = t.dir > 0 ? A : Z, d = t.dir === dir && (s - t.s) * dir > -1 ? [[t.s, s]] : t.dir !== dir ? [[t.s, e1], [e1, s]] : [[t.s, e1], [e1, e2], [e2, s]];
      b = Math.min(b, t.wait + d.reduce((q, [x, y]) => q + Math.abs(y - x) / VMAX + stop(x, y) + 8, 0)); } return b;
  }
  /** Brings a train of that direction to the station, soon but not out of thin air. */
  call(i, dir) {
    const s = this.stn[i].s, g = (t) => (s - t.s) * dir, L = this.trains.filter((t) => t.dir === dir); let t = L.find((t) => t.here === i && t.wait > 1); if (t) { t.wait = Math.max(t.wait, 7); return t; }
    t = L.filter((t) => g(t) > 60).sort((a, b) => g(a) - g(b))[0] || L.sort((a, b) => g(a) - g(b))[0] || this.trains[0]; t.dir = dir; if (!(g(t) > 60 && g(t) < 620)) { t.s = clamp(s - dir * 560, 30, this.len - 30); if (g(t) < 200) { t.s = s; t.v = 0; t.i = i; t.here = i; t.wait = 12; return t; } t.v = 30; } t.i = i; t.wait = 0; t.here = -1; this.clear(t); return t;
  }
  /** Nobody should have to wait long: a train far out of sight comes nearer, so that it is at the station in about `sec` seconds. */
  soon(i, dir, sec, far) { const s = this.stn[i].s, x = clamp(s - dir * VMAX * sec, 60, this.len - 60); if (Math.abs(x - s) < far) return; const seen = (t) => Math.abs(t.s - s) < far, t = this.trains.filter((t) => !seen(t) && (t.dir === dir || !this.b)).sort((a, b) => Math.abs(a.s - x) - Math.abs(b.s - x))[0]; if (!t) return; Object.assign(t, { s: x, dir, v: VMAX * .8, wait: 0, here: -1, i }); while (this.stn[t.i - dir] && (this.stn[t.i - dir].s - x) * dir > 0) t.i -= dir; this.clear(t); }
  /** No other train of the line in the way. */
  clear(t) { for (const o of this.trains) if (o !== t && (o.dir === t.dir || !this.b) && Math.abs(o.s - t.s) < 900) { o.s = clamp(t.s - t.dir * 2500, 60, this.len - 60); Object.assign(o, this.train(o.dir, o.s)); } }
  /** The names for a direction: the last station of the line. */
  to(dir) { const n = this.stn[dir > 0 ? this.stn.length - 1 : 0], [hi, en] = TERM[this.id][dir > 0 ? 1 : 0]; return this.ends[dir > 0 ? 1 : 0] || n.en.startsWith(en) ? { hi, en } : n; }
  can(i, dir) { return !!(this.stn[i + dir] || this.ends[dir > 0 ? 1 : 0]); }
}

export class Railway {
  constructor(W, scene) {
    this.W = W; this.scene = scene; this.o = new THREE.Object3D(); this.cars = []; this.grid = new Map(); this.segs = new Map(); this.made = new Map(); this.ledT = -9;
    for (const f of W.map.rail) for (let i = 0; i + 3 < f.length; i += 2) { const x = f[i] / 5, z = f[i + 1] / 5, dx = f[i + 2] / 5 - x, dz = f[i + 3] / 5 - z, n = Math.ceil(Math.hypot(dx, dz) / 4) || 1; for (let j = 0; j <= n; j++) { const a = x + dx * j / n, b = z + dz * j / n, k = Math.floor(a / 8) * 8192 + Math.floor(b / 8), l = this.grid.get(k); if (l) l.push(a, b); else this.grid.set(k, [a, b]); } }
    W.track = (x, z) => this.rails(x, z, 2.4); // no grass on the rails
    this.lines = (W.map.lines || []).map((d) => new Line(this, d)); this.halts = []; for (const l of this.lines) l.stn.forEach((n, i) => { let h = this.halts.find((h) => h.id === n.id); if (!h) this.halts.push(h = { id: n.id, hi: n.hi, en: n.en, x: n.px, z: n.pz, go: [], plats: [] }); for (const p of n.plat) if (!h.plats.includes(p)) h.plats.push(p); for (const dir of [-1, 1]) if (l.can(i, dir)) h.go.push({ l, i, dir }); });
    for (const h of this.halts) { h.plats = h.plats.filter((p, i) => !h.plats.slice(0, i).some((q) => { const a = p.at(0, p.o), b = q.at(0, q.o); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 4) return false; p.same = q; return true; })); h.plats.forEach((p, i) => { p.no = i + 1; this.block(p); }); this.door(h); }
    this.crossings(); this.boards();
    // the loco comes first, then the coaches
    const N = this.N = this.lines.reduce((n, l) => n + l.trains.length, 0); this.loco = new THREE.InstancedMesh(loco(), W.shiny, Math.max(1, N)); this.co = new THREE.InstancedMesh(coach(), W.shiny, Math.max(1, N * (CARS - 1))); for (const o of [this.loco, this.co]) { o.frustumCulled = false; o.castShadow = W.q.shadow > 0; o.count = 0; scene.add(o); }
  }
  /** Is there a rail within r of the point, other than track t itself? */
  rails(x, z, r) { for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) { const l = this.grid.get((Math.floor(x / 8) + a) * 8192 + Math.floor(z / 8) + b); if (l) for (let i = 0; i < l.length; i += 2) if (Math.abs(l[i] - x) < r && Math.abs(l[i + 1] - z) < r) return true; } return false; }
  /** Looks for the best ground for a platform beside a track near s: left side first (trains keep left), free of houses, roads and other rails. */
  platform(tr, s, dir, n, still) {
    const W = this.W; let best = null; for (const sh of still ? [0] : [0, 25, -25, 50, -50, 80, -80, 120, -120]) { const c = s + sh; if (c < HALF + 5 || c > tr.len - HALF - 5) continue; for (const w of [5.4, 3]) for (const k of [dir, -dir]) {
      let sc = Math.abs(sh) * .03 + (k === dir ? 0 : 1.5) + (w < 4 ? 2.5 : 0); for (let u = -PLAT; u <= PLAT; u += 14) { const m = tr.at(c + u); for (const o of w > 4 ? [3.4, 5, 7] : [3.2, 4.6]) { const x = m[0] + m[3] * o * k, z = m[1] - m[2] * o * k; if (this.rails(x, z, 1.5)) sc += 4; if (W.hit(x, z, .8)) sc += 3; const r = W.nearest(x, z, 9, 5, 0); if (r && !r.e.br && r.d < r.e.w / 2 + 1) sc += 5; if (W.inWater(x, z)) sc += 5; } } if (!best || sc < best.sc) best = { sc, s: c, w, k }; } }
    best ||= { s: clamp(s, HALF + 5, tr.len - HALF - 5), w: 3, k: dir }; const { s: c, w, k } = best, at = (u, o) => { const m = tr.at(c + u); return [m[0] + m[3] * o, m[1] - m[2] * o, m[2], m[3]]; }; return { tr, s: c, w, k, o: k * (1.72 + w / 2), at, n };
  }
  /** Houses, trees and cars keep off the platforms. */
  block(p) { const W = this.W; for (let u = -PLAT; u <= PLAT; u += 3) { const [x, z] = p.at(u, p.o); const r = W.nearest(x, z, 9, 9, 0); if (!(r && r.d < r.e.w / 2 + 1.4)) W.solid(x, z, p.w / 2 - .1, 'plat'); } }
  /** The spot on the street from where people walk to the platforms. */
  door(h) { const f = this.W.places.find((q) => q.id === (FRONT[h.id] || this.W.reg.stns?.[h.id])); h.halt = true; h.front = !!f; const p = h.plats[0], [x, z] = p.at(0, p.o), n = this.W.nearest(x, z, 60, 5) || this.W.nearest(x, z, 400, 5) || this.W.nearest(x, z, 2000) || this.W.nearest(x, z, 9000); h.px = x; h.pz = z; h.rx = f ? f.rx : n.x; h.rz = f ? f.rz : n.z; h.e = n.e; h.dx = n.dx; h.dz = n.dz; }
  /** The station whose platform or street door is close, if any. */
  close(x, z, r = 30) { let b = null, d = r; for (const h of this.halts) { const e = Math.min(Math.hypot(h.rx - x, h.rz - z), Math.hypot(h.px - x, h.pz - z), ...h.plats.map((p) => { const s = p.tr, [a, c, dx, dz] = p.at(0, p.o), u = clamp((x - a) * dx + (z - c) * dz, -PLAT, PLAT); return Math.hypot(a + dx * u - x, c + dz * u - z) + 14; })); if (e < d) { d = e; b = h; } } return b; }

  // ----- level crossings -----
  crossings() {
    const W = this.W, seen = new Map(); this.lc = []; for (const l of this.lines) for (const tr of l.b ? [l.a, l.b] : [l.a]) { for (let s = 0; s < tr.len; s += 16) { const m = tr.at(s), q = tr.at(Math.min(tr.len, s + 16)); for (const [e, i] of W.near(m[0], m[1], 22)) { if (e.br) continue; const ax = e.x[i], az = e.z[i], bx = e.x[i + 1] - ax, bz = e.z[i + 1] - az, dx = q[0] - m[0], dz = q[1] - m[1], D = dx * bz - dz * bx; if (Math.abs(D) < 1e-6) continue; const t = ((ax - m[0]) * bz - (az - m[1]) * bx) / D, u = ((ax - m[0]) * dz - (az - m[1]) * dx) / D; if (t < 0 || t >= 1 || u < 0 || u > 1) continue; const p = e.s[i] + u * Math.hypot(bx, bz), k = seen.get(e) || []; seen.set(e, k); let c = k.find((c) => Math.abs(c.p0 - p) < 60); if (!c) { c = { e, p0: p, p1: p, x: m[0] + dx * t, z: m[1] + dz * t, on: [], a: 0, shut: false }; k.push(c); this.lc.push(c); } c.p0 = Math.min(c.p0, p); c.p1 = Math.max(c.p1, p); if (!c.on.some((o) => o.l === l)) c.on.push({ l, s: tr === l.a ? s + 16 * t : s + 16 * t }); } } }
    for (const c of this.lc) { const e = c.e, all = []; for (let s = Math.max(0, c.p0 - 45); s < Math.min(e.len, c.p1 + 45); s += 1.5) { const q = along(e, s); if (this.rails(q[0], q[1], 1.2)) all.push(s); } c.p0 = Math.max(.5, Math.min(c.p0, ...all) - 5); c.p1 = Math.min(e.len - .5, Math.max(c.p1, ...all) + 5); (e.lc ||= []).push(c); c.g = [[c.p0, 1], [c.p1, -1]].map(([s, f]) => { const [x, z, dx, dz] = along(e, s), o = (e.w / 2 + .9) * f; return { x: x + dz * -o * -1, z: z - dx * o, h: Math.atan2(dx, dz), f, w: e.w }; }); }
  }
  /** Gates close when a train is about nine seconds away. */
  watch(x, z, dt) {
    let bell = 0; this.lcN = []; for (const c of this.lc) { if (Math.abs(c.x - x) > 420 || Math.abs(c.z - z) > 420) { c.shut = false; c.a = 0; continue; } c.shut = c.on.some(({ l, s }) => l.trains.some((t) => { const g = (s - t.s) * t.dir; return g > -HALF - 12 && g < HALF + 14 + t.v * 9; })); c.a = clamp(c.a + (c.shut ? dt : -dt) / 2.6, 0, 1); this.lcN.push(c); if (c.shut && Math.hypot(c.x - x, c.z - z) < 70) bell = 1; } return bell;
  }

  // ----- pictures -----
  /** Name boards (yellow, as on the real railway) of all stations of the map in one picture; the board with the next trains in another. */
  boards() {
    const n = this.halts.length, k = LITE.v ? .5 : 1, w = 1024 * k, h = 160 * k, c = document.createElement('canvas'); c.width = w; c.height = Math.max(1, h * (n + 1)); const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle';
    this.halts.forEach((s, i) => { s.row = i; x.fillStyle = '#17181a'; x.fillRect(0, i * h, w, h); x.fillStyle = '#f7cf1d'; x.fillRect(5 * k, i * h + 5 * k, w - 10 * k, h - 10 * k); x.fillStyle = '#17181a'; x.font = `700 ${78 * k}px ${FONT}`; x.fillText(s.hi, w / 2, i * h + h * .37, w * .93); x.font = `700 ${46 * k}px ${FONT}`; x.fillText(s.en.toUpperCase(), w / 2, i * h + h * .78, w * .93); }); x.fillStyle = '#2b5f94'; x.fillRect(0, n * h, w, h); x.fillStyle = '#fff'; x.font = `700 ${66 * k}px ${FONT}`; [1, 2, 3, 4].forEach((q) => x.fillText('' + q, w * (q - .5) / 4, n * h + h * .54)); this.rows = n + 1;
    const tex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }; this.ink = new THREE.MeshBasicMaterial({ map: tex(c), color: 0xdddddd }); const L = this.led = document.createElement('canvas'); L.width = 640; L.height = 200; this.ledTex = tex(L); this.ledTex.generateMipmaps = false; this.ledTex.minFilter = THREE.LinearFilter; this.ledMat = new THREE.MeshBasicMaterial({ map: this.ledTex, toneMapped: false });
  }
  /** What the board of a station says: line by line the next trains, soonest first. */
  next(h) { return h.go.map((g) => ({ ...g, to: g.l.to(g.dir), t: g.l.eta(g.i, g.dir), no: (g.l.stn[g.i].plat[g.dir < 0 ? 1 : 0].same || g.l.stn[g.i].plat[g.dir < 0 ? 1 : 0]).no })).sort((a, b) => a.t - b.t); }
  static clock(t) { return t < 1 ? 'खड़े हे' : t > 5990 ? '' : `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`; }
  write(h) {
    const x = this.led.getContext('2d'), w = 640; x.fillStyle = '#0b0d10'; x.fillRect(0, 0, w, 200); x.textBaseline = 'middle'; x.font = `700 27px ${FONT}`; x.fillStyle = '#ffd23a'; x.textAlign = 'left'; x.fillText('आघू के गाड़ी', 16, 24); x.textAlign = 'right'; x.fillText('NEXT TRAIN', w - 16, 24); x.fillStyle = '#3a2f14'; x.fillRect(0, 45, w, 3);
    this.next(h).slice(0, 3).forEach((g, i) => { const y = 74 + i * 48; x.fillStyle = g.t < 45 ? '#6dff7a' : '#ff9a3a'; x.textAlign = 'left'; x.font = `700 33px ${FONT}`; x.fillText(`${g.no}`, 16, y); x.fillText(`${g.to.hi} ${g.to.en}`, 56, y, 430); x.textAlign = 'right'; x.fillText(Railway.clock(g.t), w - 16, y); }); this.ledTex.needsUpdate = true;
  }
  face(g, r0, r1, x, y, z, w, h, a, u0 = 0, u1 = 1) { const c = Math.cos(a), s = Math.sin(a), b = g.p.length / 3; for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { g.p.push(x + c * u * w / 2, y + v * h, z - s * u * w / 2); g.u.push(u > 0 ? u1 : u0, v ? r1 : r0); } g.i.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  station(h) {
    const m = new MB(), W = this.W, C = rgb('#cfc6b4'), E = rgb('#f3efe4'), P = rgb('#a89a86'), YE = rgb('#f0c22e'), St = rgb('#5b6b73'), R1 = rgb('#b9c4c4'), R2 = rgb('#8a3324'), DK = rgb('#22272b'), WOOD = rgb('#8a5a34'), WALL = rgb('#f0dcb4'), TR = rgb('#a4452c'), GL = rgb('#35535c'), L = rgb('#fff6d8'), g = { p: [], u: [], i: [] }, d = { p: [], u: [], i: [] }, row = h.row, r1 = 1 - row / this.rows, r0 = 1 - (row + 1) / this.rows;
    for (const p of h.plats) {
      const k = p.k, w = p.w, o = p.o, step = 8, big = w > 4, B = (u, y, off, bw, bh, bd, col, tx = 1, tz = 1) => { const [x, z, dx, dz] = p.at(u, off); m.box(x, y, z, bw, bh, bd, col, Math.atan2(dx, dz), tx, tz, true); }, A = (u, off) => p.at(u, off), ang = (u) => { const q = p.at(u, 0); return Math.atan2(q[2], q[3]); };
      for (let u = -PLAT; u < PLAT; u += step) { const a = p.at(u, 0), b = p.at(u + step, 0), q = (v, f, y) => [v[0] + v[3] * f, y, v[1] - v[2] * f], n = k * 1.72, f = k * (1.72 + w), band = (o0, y0, o1, y1, col) => k < 0 ? m.quad(q(a, o0, y0), q(b, o0, y0), q(b, o1, y1), q(a, o1, y1), col) : m.quad(q(b, o0, y0), q(a, o0, y0), q(a, o1, y1), q(b, o1, y1), col); const e = k * .35, e2 = k * .7;
        band(f, 0, f, TOP, C); band(f, TOP, n + e2, TOP, P); band(n + e2, TOP, n + e, TOP, YE); band(n + e, TOP, n, TOP, E); band(n, TOP, n, 0, C); }
      for (const s of [-1, 1]) { const q = s * (PLAT + 1.6); B(q, 0, o, w, TOP, 3.4, C, 1, .25); }
      // roof in the middle, lamps along the rest
      const len = LITE.v ? 40 : 56; for (let u = -len / 2; u <= len / 2 + .1; u += 8) { B(u, TOP, o + k * (w / 2 - .8), .22, 3.5, .22, St); B(u, TOP + 3.3, o, w + .4, .16, .16, St); if (big && !LITE.v) B(u, TOP + 3.05, o, .25, .1, 1.6, L); } for (let u = -len / 2; u < len / 2; u += 8) { B(u + 4, TOP + 3.5, o, w + 1, .14, 8.1, Math.floor((u + len) / 8) % 2 ? R1 : R2); if (big) B(u + 4, TOP + 3.47, o, w + .9, .03, 8, E); }
      for (let u = -PLAT + 8; u < PLAT; u += 24) if (Math.abs(u) > len / 2 + 3) { const [x, z] = A(u, o + k * (w / 2 - .5)); m.cyl(x, TOP, z, .07, 5, St, 6); B(u, TOP + 4.95, o + k * (w / 2 - 1.1), 1.4, .1, .3, St); B(u, TOP + 4.88, o + k * (w / 2 - 1.6), .5, .08, .26, L); }
      for (const u of big ? [-18, -6, 7, 19, -46, 46] : [-12, 12]) { B(u, TOP + .42, o + k * (w / 2 - 1.1), .5, .08, 2.2, WOOD); B(u, TOP + .5, o + k * (w / 2 - .86), .07, .5, 2.2, WOOD); for (const q of [-.9, .9]) B(u + q, TOP, o + k * (w / 2 - 1.1), .4, .42, .1, DK); }
      // yellow name boards at both ends and in the middle, set across or along the platform
      for (const [u, along] of [[-PLAT + 9, 0], [PLAT - 9, 0], [-33, 1], [33, 1]]) { const off = o + k * (w / 2 - .45), bw = along ? 5.6 : Math.min(4.6, w - .6), c = along ? off : o, [x, z] = A(u, c), a = ang(u) + (along ? Math.PI / 2 : 0); for (const q of [-1, 1]) { const e = along ? [u + q * bw * .4, c] : [u, c + q * bw * .4]; B(e[0], TOP, e[1], .14, 1.75, .14, DK); } m.box(x, TOP + 1.7, z, bw + .14, bw * .1563 + .12, .12, DK, a); for (const f of [0, Math.PI]) { const s = Math.sin(a + f) * .07, t = Math.cos(a + f) * .07; this.face(g, r0, r1, x + s, TOP + 1.76, z + t, bw, bw * .1563, a + f); } }
      // the board with the next trains, across the platform, seen from both ways
      for (const u of [-10, 10]) { const [x, z] = A(u, o), a = ang(u), bw = Math.min(3.9, w - .2); B(u, TOP + 2.35, o, bw + .16, bw * .3125 + .12, .2, DK); for (const f of [0, Math.PI]) { const s = Math.sin(a + f) * .11, t = Math.cos(a + f) * .11; this.face(d, 0, 1, x + s, TOP + 2.41, z + t, bw, bw * .3125, a + f); } }
      { const q = Math.min(4, p.no) - 1, a = ang(0), [x, z] = A(0, o); B(0, TOP + 2.45, o, .9, .8, .12, DK); for (const f of [0, Math.PI]) this.face(g, 0, 1 / this.rows, x + Math.sin(a + f) * .07, TOP + 2.5, z + Math.cos(a + f) * .07, .8, .7, a + f, q / 4 + .06, q / 4 + .19); }
      if (big) { B(-14, TOP, o + k * .3, 1.7, 2.3, 2.6, rgb('#2f6fae')); B(-14, TOP + 2.3, o + k * .3, 2.1, .14, 3, R1); B(-14, TOP + 1, o - k * .58, .06, .95, 2.2, L); for (const q of [0, .6]) B(13.6 + q, TOP, o + k * (w / 2 - .6), .45, .8, .45, q ? rgb('#2a5f9e') : rgb('#2f7a3f')); B(16, TOP, o + k * (w / 2 - .7), .8, 1, 1.4, E); }
      const list = []; for (let i = 0; i < (LITE.v ? 6 : 13); i++) { const v = (i * 37 + row * 11 + p.no * 5) % 17; list.push([-34 + i * (LITE.v ? 12 : 5.6) + v * .16, o + (v % 5 - 1.6) * .35 * k, i + row + p.no]); } waiting(m, (u, off) => A(u, off), list, TOP, ang(0));
    }
    // a small station house behind the first platform with room for it, unless the map has a station front here
    if (!h.front) for (const p of h.plats) { const k = p.k, spot = [0, 22, -22, 44, -44].find((u) => { for (const q of [-7, -2, 2, 7]) for (const e of [1.4, 3.8, 6.2]) { const [x, z] = p.at(u + q, k * (1.72 + p.w + e)); if (this.rails(x, z, 2.2) || W.hit(x, z, 1) && W.hit(x, z, 1)[3] !== 'plat' || W.inWater(x, z)) return false; const r = W.nearest(x, z, 12, 5, 0); if (r && r.d < r.e.w / 2 + 2) return false; } return true; }); if (spot === undefined) continue;
      const off = k * (1.72 + p.w + 3.6), [x, z, dx, dz] = p.at(spot, off), a = Math.atan2(dx, dz), b = (u, y, o, w, hh, dd, col, t = 1) => { const [X, Z] = p.at(spot + u, off + k * o); m.box(X, y, Z, w, hh, dd, col, a, t, 1, true); }; b(0, 0, 0, 6, 4.6, 16, WALL); b(0, 0, 0, 6.2, .9, 16.2, TR); b(0, 4.6, 0, 7.4, .3, 17.4, TR); b(0, 4.9, 0, 6, .7, 16, WALL); for (const u of [-5.6, -2.8, 2.8, 5.6]) for (const s of [-1, 1]) { b(u, 1.7, s * 3.02, .08, 1.7, 1.4, E); b(u, 1.85, s * 3.06, .08, 1.4, 1.1, GL); } for (const s of [-1, 1]) { b(0, 0, s * 3.03, .1, 3, 1.9, E); b(0, 0, s * 3.07, .1, 2.8, 1.6, DK); } for (const s of [-1, 1]) { const [X, Z] = p.at(spot, off + s * 3.12); this.face(g, r0, r1, X, 3.45, Z, 6, .94, Math.atan2(dz * s, -dx * s)); }
      if (!h.solid) { h.solid = 1; for (const u of [-5.5, -2, 2, 5.5]) { const [X, Z] = p.at(spot + u, off); W.solid(X, Z, 3); } } break; }
    const G = new THREE.Group(), me = new THREE.Mesh(m.geo(), W.still); me.castShadow = me.receiveShadow = W.q.shadow > 0; G.add(settle(me)); for (const [q, mat] of [[g, this.ink], [d, this.ledMat]]) { if (!q.i.length) continue; const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(q.p, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(q.u, 2)); b.setIndex(q.i); G.add(settle(new THREE.Mesh(b, mat))); } this.scene.add(G); return G;
  }
  /** Along the line: masts with the wire, girders where it crosses water, and the posts of the crossings. */
  piece(l, k) {
    const m = new MB(), W = this.W, St = rgb('#8b979c'), G = rgb('#7d3b2c'), CON = rgb('#a8a296'), WI = rgb('#87939b'), s0 = k * SEG, s1 = Math.min(l.len, s0 + SEG), tr = l.a, b = l.b;
    for (let s = Math.ceil(s0 / 60) * 60; s < s1; s += 60) { const q = tr.at(s), o = -3; for (const [t, sd] of b ? [[tr, 1], [b, -1]] : [[tr, 1]]) { const p = t === tr ? q : b.at(l.other(s)), nx = p[0] + p[3] * 3 * sd, nz = p[1] - p[2] * 3 * sd, a = Math.atan2(p[2], p[3]), e = t.at(Math.min(t.len, (t === tr ? s : l.other(s)) + 60)), r = W.nearest(nx, nz, 12, 5, 0); m.rod([p[0], 5.75, p[1]], [e[0], 5.75, e[1]], .025, WI, .025, 3); if (!LITE.v) m.rod([p[0], 6.6, p[1]], [e[0], 6.6, e[1]], .025, WI, .025, 3); if (r && r.d < r.e.w / 2 + .8 || this.rails(nx, nz, 1) || W.hit(nx, nz, .3)?.[3] === 'plat') continue; m.box(nx, 0, nz, .24, 7.4, .24, St, a); m.box(nx - p[3] * 1.5 * sd, 6.55, nz + p[2] * 1.5 * sd, 3, .09, .09, St, a); m.box(nx - p[3] * 1.5 * sd, 5.8, nz + p[2] * 1.5 * sd, 3, .07, .07, St, a); } }
    for (const t of b ? [tr, b] : [tr]) for (let s = s0; s < s1; s += 8) { const p = t.at(t === tr ? s + 4 : l.other(s) + 4); if (!W.inWater(p[0], p[1])) continue; const a = Math.atan2(p[2], p[3]), i = Math.round(s / 8); for (const e of [-1, 1]) { const at = (u, y) => [p[0] + p[2] * u + p[3] * e * 2.3, y, p[1] + p[3] * u - p[2] * e * 2.3]; m.box(at(0, 0)[0], .1, at(0, 0)[2], .3, .5, 8.1, G, a); m.box(at(0, 0)[0], 5.9, at(0, 0)[2], .28, .3, 8.1, G, a); m.rod(at(-4, i % 2 ? .5 : 5.9), at(4, i % 2 ? 5.9 : .5), .1, G, .1, 4); m.box(at(-4, 0)[0], .1, at(-4, 0)[2], .2, 5.9, .2, G, a); } m.box(p[0], .02, p[1], 5, .1, 8.1, CON, a); if (i % 2 === 0) m.box(p[0] - p[2] * 4, 6.1, p[1] - p[3] * 4, 4.8, .16, .2, G, a); }
    const me = new THREE.Mesh(m.geo(), W.still); me.castShadow = W.q.shadow > 1; this.scene.add(settle(me)); return me;
  }
  near(x, z, now = false) {
    const R = this.W.q.view + 40, off = (o) => { this.scene.remove(o); o.traverse((q) => q.geometry?.dispose()); };
    for (const h of this.halts) { const d = Math.hypot(h.px - x, h.pz - z) - PLAT, on = this.made.get(h); if (on && d > R + 90) { off(on); this.made.delete(h); } else if (!on && d < R) { this.made.set(h, this.station(h)); if (!now) return; } }
    for (const l of this.lines) for (let k = 0; k * SEG < l.len; k++) { const p = l.a.at((k + .5) * SEG), d = Math.hypot(p[0] - x, p[1] - z) - SEG / 2, key = l.id + k, on = this.segs.get(key); if (on && d > R + 90) { off(on); this.segs.delete(key); } else if (!on && d < R) { this.segs.set(key, this.piece(l, k)); if (!now) return; } }
  }

  // ----- every frame -----
  update(dt, P, now) {
    const W = this.W, R = W.q.view + 30, o = this.o; let a = 0, b = 0; this.cars.length = 0;
    for (const l of this.lines) for (const t of l.trains) { l.drive(t, dt); const c = l.on(t.dir, t.s); if (Math.abs(c[0] - P.x) > R + HALF || Math.abs(c[1] - P.z) > R + HALF) continue; if (this.lead && this.lead !== t && this.clash(l, t)) continue;
      for (let k = 0; k < CARS; k++) { const s = t.s + (HALF - (k + .5) * CAR) * t.dir, f = l.on(t.dir, s + 7 * t.dir), r = l.on(t.dir, s - 7 * t.dir), x = (f[0] + r[0]) / 2, z = (f[1] + r[1]) / 2, h = Math.atan2(f[0] - r[0], f[1] - r[1]); o.position.set(x, .12, z); o.rotation.set(0, h, 0); o.updateMatrix(); this.cars.push([x, z, h]); if (k) this.co.setMatrixAt(b++, o.matrix); else this.loco.setMatrixAt(a++, o.matrix); } }
    this.loco.count = a; this.co.count = b; this.loco.instanceMatrix.needsUpdate = this.co.instanceMatrix.needsUpdate = true;
    const bell = this.lc.length ? this.watch(P.x, P.z, dt) : 0; this.arms(); if (now - this.ledT > .9 || now < this.ledT) { this.ledT = now; let h = null, d = 420; for (const q of this.halts) { const e = Math.hypot(q.px - P.x, q.pz - P.z); if (e < d) { d = e; h = q; } } this.at = h; if (h) this.write(h); } return bell;
  }
  /** Two lines share the rails near a junction: a train that would stand in the one with the player isn't shown. */
  clash(l, t) { const L = this.lines.find((q) => q.trains.includes(this.lead)); if (!L || L === l) return false; const c = l.on(t.dir, t.s), q = L.on(this.lead.dir, this.lead.s); return Math.hypot(c[0] - q[0], c[1] - q[1]) < HALF * 2 + 20; }
  /** The barriers: red and white poles that come down across the road. */
  arms() {
    if (!this.arm) { const m = new MB(), R = rgb('#c4231c'), E = rgb('#f4f1ea'); for (let i = 0; i < 10; i++) m.box(0, -.05, i + .5, .1, .12, 1, i % 2 ? E : R); m.box(0, -.2, -.8, .35, .45, .9, rgb('#3a3f42')); this.arm = new THREE.InstancedMesh(m.geo(), this.W.plain, 40); this.arm.frustumCulled = false; const p = new MB(); p.box(0, 0, 0, .3, 1.15, .3, E); p.box(0, 0, .8, .9, 1.9, .8, rgb('#5b6b73')); p.box(0, 0, -.55, .09, 3.1, .09, E); p.box(0, 2.7, -.55, .12, .22, 1.5, R); p.box(0, 2.35, -.55, .3, .3, .7, rgb('#22272b')); this.post = new THREE.InstancedMesh(p.geo(), this.W.plain, 40); this.post.frustumCulled = false; this.scene.add(this.arm, this.post); this.o2 = new THREE.Object3D(); this.o2.rotation.order = 'YXZ'; }
    const o = this.o2; let n = 0; for (const c of this.lcN || []) for (const g of c.g) { if (n >= 40) break; const w = g.w + 1.4; o.position.set(g.x, 1.05, g.z); o.rotation.set(-(1 - c.a) * 1.38, g.h - g.f * Math.PI / 2, 0); o.scale.set(1, 1, w / 10); o.updateMatrix(); this.arm.setMatrixAt(n, o.matrix); o.position.y = 0; o.rotation.set(0, g.h + (g.f < 0 ? Math.PI : 0), 0); o.scale.set(1, 1, 1); o.updateMatrix(); this.post.setMatrixAt(n++, o.matrix); } this.arm.count = this.post.count = n; this.arm.instanceMatrix.needsUpdate = this.post.instanceMatrix.needsUpdate = true;
  }
  /** Moves the player out of the way of a coach. Returns the force of the knock. */
  push(P) { if (P.y > 3) return 0; for (const [x, z, h] of this.cars) { const dx = P.x - x, dz = P.z - z; if (dx * dx + dz * dz > 200) continue; const f = Math.sin(h) * dx + Math.cos(h) * dz, l = Math.cos(h) * dx - Math.sin(h) * dz, w = 1.6 + (P.onFoot ? .4 : P.S.hw); if (Math.abs(f) < 10.5 + w && Math.abs(l) < w) { const s = l >= 0 ? 1 : -1, k = (w - Math.abs(l)) * s + s * .1; P.x += Math.cos(h) * k; P.z -= Math.sin(h) * k; P.vx = Math.cos(h) * s * 4; P.vz = -Math.sin(h) * s * 4; return 7; } } return 0; }
}
/** [x, z, dx, dz] on a road, s metres from its start. */
function along(e, s) { let i = 0; while (i < e.N - 2 && e.s[i + 1] < s) i++; const dx = e.x[i + 1] - e.x[i], dz = e.z[i + 1] - e.z[i], L = Math.hypot(dx, dz) || 1, t = clamp((s - e.s[i]) / L, 0, 1); return [e.x[i] + dx * t, e.z[i] + dz * t, dx / L, dz / L]; }

/** The front of the coach is +z. No emblem of any railway on them. */
function loco() {
  const m = new MB(), R = rgb('#c4452e'), W = rgb('#efe9da'), D = rgb('#1b1d20'), G = rgb('#22303a'), Y = rgb('#e9c84a'), S = rgb('#8d979c'); m.box(0, .85, 0, 2.95, 1.1, 19.2, R); m.box(0, 1.95, 0, 2.95, .32, 19.2, W); m.box(0, 2.27, 0, 2.95, 1.35, 19.2, R); m.box(0, 3.62, 0, 2.95, .5, 19.2, S, 0, .72, .99); for (const s of [-1, 1]) { m.box(0, .85, s * 9.75, 2.75, 1.3, .7, R, 0, .95, .5); m.box(0, 2.15, s * 9.65, 2.7, 1.5, .5, R, 0, .9, .2); m.box(0, 2.5, s * 9.86, 2.2, .8, .3, G, 0, .92, .3); m.box(0, 1.75, s * 10.02, 2.6, .3, .16, Y); for (const u of [-.85, .85]) m.box(u, 1.35, s * 10.05, .36, .26, .14, rgb('#fff6d8')); m.box(0, 3.55, s * 9.6, .5, .28, .3, rgb('#fff6d8')); m.box(0, .3, s * 9.7, 2.6, .5, .4, D, 0, .9, .6); }
  for (const s of [-1, 1]) { for (const z of [-8.3, 8.3]) { m.box(s * 1.48, 2.45, z, .04, .85, 1, G); m.box(s * 1.48, 1, z - Math.sign(z) * 1.5, .04, 2.4, .75, D); } for (let z = -5; z <= 5; z += 2) m.box(s * 1.48, 2.55, z, .04, .75, 1.5, D); } for (const z of [-5.8, 5.8]) { m.box(0, .3, z, 2.5, .55, 5, D); for (const u of [-1.8, 0, 1.8]) for (const s of [-.85, .72]) m.cyl(s, .5, z + u, .5, .13, S, LITE.v ? 8 : 14, 'x'); } m.box(0, .4, 0, 2.3, .5, 4.5, D);
  for (const z of [-5.5, 5.5]) { m.box(0, 4.1, z, 1.6, .16, 1.8, S); const y = z > 0 ? 5.7 : 4.5; m.rod([0, 4.2, z - .8], [0, (y + 4.3) / 2, z + .9], .05, D, .05, 4); m.rod([0, (y + 4.3) / 2, z + .9], [0, y, z - .2], .05, D, .05, 4); m.box(0, y, z - .2, 1.7, .06, .3, D); } return m.geo();
}
function coach() {
  const m = new MB(), B = rgb('#2b5c9e'), L = rgb('#dfe6ea'), D = rgb('#1b1d20'), G = rgb('#1f2b33'), S = rgb('#a5afb3'), Y = rgb('#e9c84a'); m.box(0, .95, 0, 2.95, .95, 20.4, B); m.box(0, 1.9, 0, 2.97, 1, 20.4, L); m.box(0, 2.9, 0, 2.95, .55, 20.4, B); m.box(0, 3.45, 0, 2.95, .5, 20.4, S, 0, .62, .99); m.box(0, 1.84, 0, 2.99, .07, 20.42, Y); m.box(0, .5, 0, 2.3, .5, 9, D); for (const z of [-7.2, 7.2]) { m.box(0, .35, z, 2.4, .5, 3.6, D); for (const u of [-1.2, 1.2]) for (const s of [-.85, .72]) m.cyl(s, .47, z + u, .46, .13, S, LITE.v ? 8 : 12, 'x'); }
  for (const s of [-1, 1]) { for (let z = -7.6; z <= 7.7; z += 1.52) { m.box(s * 1.49, 2.08, z, .03, .68, 1.02, G); if (!LITE.v) for (const y of [2.25, 2.42, 2.59]) m.box(s * 1.51, y, z, .02, .035, 1.02, S); } for (const z of [-9.3, 9.3]) { m.box(s * 1.49, 1, z, .03, 2.35, .95, rgb('#1d4276')); m.box(s * 1.51, 2.2, z, .03, .75, .5, G); m.box(s * 1.5, .55, z, .3, .08, .9, D); for (const e of [-.58, .58]) m.box(s * 1.53, 1.2, z + e, .05, 1.5, .05, Y); } } for (const s of [-1, 1]) m.box(0, 1, s * 10.3, 1.3, 2.3, .5, D); for (let z = -8; z <= 8; z += 4) m.box(0, 3.92, z, .7, .16, .7, S); return m.geo();
}
export const clockOf = Railway.clock;
