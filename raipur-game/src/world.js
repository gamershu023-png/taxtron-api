// The city: reads the map files, answers "what is here?" and builds what is near the player.
import * as THREE from 'three';
import { boards, openShops, readShops } from './shops.js';
import { APP, MB, U, rgb, rng, paintOnly, canvas, ctex, LITE, facadeTex, roadTex, groundTex, grassTex, arrayMat, earth, rich, settle, grain, leafMat, crownMat, FONT } from './geo.js';
import * as M from './models.js';
import { cowMat } from './people.js';
import { Sites } from './sites.js';
import { roadside, yard } from './details.js';
import { ledLamp, median, planned } from './modern.js';
import { avenue, mural, porch } from './bloom.js';

const GF = 3.3, FL = 3.2, SC = 25, TL = 8, YR = [.15, .14, .125, .11, .095, .08];
const MODERN = ['#ffffff', '#f2f5f6', '#dfe6ea', '#eef0ea', '#cfd8dd', '#f6f1e6'].map(rgb);
const PAL = ['#f3ead8', '#efe0bd', '#f0cfae', '#e8b99a', '#d9a27a', '#f2d98c', '#cfe0cf', '#b9d4c4', '#c5dbe6', '#a9c6da', '#e7c4cb', '#f7f4ec', '#f7f4ec', '#d8cfc2', '#dfb7a0', '#e9d3b0'].map(rgb);
const m0 = (P, x, z, c) => P.cyl(x, 0, z, .13, 6, c, 6);
const CYCLE = [.42, 1.5, 1.3], EDGE = [2.4, 2.4, 2.4];
const mix = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

/** One stretch of road. x, z, y (height) and s (metres from the start) are made on first use. */
class Edge {
  constructor(R, id, a, b, f, w, n, N, p, h) { this.id = id; this.a = a; this.b = b; this.k = f & 7; this.w = w; this.o = f >> 3 & 1; this.n = n; this.N = N; this.br = !!(f & 16); this.len = 0; this.shut = 0; this.sg = null; this.R = R; this.p = p; this.h = h; this._x = this._z = this._y = this._s = null; }
  get x() { return this._x || this.un()._x; } get z() { return this._z || this.un()._z; } get y() { return this._y || this.un()._y; } get s() { return this._s || this.un()._s; }
  /** Draws the line on a flat map without unpacking it. */
  trace(c, X, Z) { const { R, p } = this; let x = R.nx[this.a] + R.dx[p], z = R.nz[this.a] + R.dz[p]; c.moveTo(X(x / 5), Z(z / 5)); for (let i = 1; i < this.N; i++) { x += R.dx[p + i]; z += R.dz[p + i]; c.lineTo(X(x / 5), Z(z / 5)); } }
  un() { const { R, N, p } = this, x = new Float32Array(N), z = new Float32Array(N), y = new Float32Array(N), s = new Float32Array(N); let X = R.nx[this.a], Z = R.nz[this.a]; for (let i = 0; i < N; i++) { X += R.dx[p + i]; Z += R.dz[p + i]; x[i] = X / 5; z[i] = Z / 5; if (this.br) y[i] = R.h[this.h + i] / 10; if (i) s[i] = s[i - 1] + Math.hypot(x[i] - x[i - 1], z[i] - z[i - 1]); } this._x = x; this._z = z; this._y = y; this._s = s; this.len = s[N - 1]; return this; }
}

export class World {
  constructor(map, bin, roads, scene, q, reg) {
    Object.assign(this, { map, scene, q, reg, hx: map.hx, hz: map.hz, chunks: new Map(), items: {}, tiles: [], open: [], decks: [], hills: [], solidY: 0, ghats: [], parked: [], solids: new Map(), queue: [] });
    this.readRoads(roads); this.readBuildings(bin); this.shops = readShops(this);
    this.water = map.water.flatMap(([n, ps, river]) => ps.filter((p) => p[0].length > 5).map((p) => { const r = p.map((a) => a.map((v) => v / 5)); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < r[0].length; i += 2) { x0 = Math.min(x0, r[0][i]); x1 = Math.max(x1, r[0][i]); z0 = Math.min(z0, r[0][i + 1]); z1 = Math.max(z1, r[0][i + 1]); } return { n, r, x0, x1, z0, z1, river }; })); this.waterAt = this.grid(this.water);
    this.green = map.green.flatMap(([k, n, ps]) => ps.filter((p) => p[0].length > 5).map((p) => { const r = p.map((a) => a.map((v) => v / 5)); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < r[0].length; i += 2) { x0 = Math.min(x0, r[0][i]); x1 = Math.max(x1, r[0][i]); z0 = Math.min(z0, r[0][i + 1]); z1 = Math.max(z1, r[0][i + 1]); } return { k, r, x0, x1, z0, z1 }; })); this.greenAt = this.grid(this.green);
    this.wire = new THREE.LineBasicMaterial({ color: 0x1b1b1d, transparent: true, opacity: .75 });
    this.group = new THREE.Group(); scene.add(this.group);
  }
  /** Surfaces and everything that never unloads, one part at a time, so that a slow phone never stands still for long. */
  async raise(pause) {
    const q = this.q; await pause();
    this.fac = arrayMat(q.tex ? facadeTex(q.tex) : null, true, q.tex > 200); this.leaf = q.leaf ? leafMat() : null; this.road = arrayMat(q.tex ? roadTex(q.tex > 256 ? 512 : 256) : null); this.plain = paintOnly(new THREE.MeshLambertMaterial({ vertexColors: true })); this.still = grain(paintOnly(new THREE.MeshLambertMaterial({ vertexColors: true }))); this.shiny = q.shine ? paintOnly(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .36, metalness: .12, envMapIntensity: .8 }), { glow: true }) : paintOnly(new THREE.MeshLambertMaterial({ vertexColors: true }), { glow: true });
    this.crown = !q.leaf && q.tex ? crownMat() : this.plain; await pause(); this.fixed(); await pause(); this.instancers(); await pause(); this.landmarks(); await pause();
  }
  /** Finds ponds, rivers and parks by 400 m square: a district has thousands. */
  grid(list) { const g = new Map(), S = 400; for (const w of list) for (let i = Math.floor((w.x0 - 2) / S); i <= Math.floor((w.x1 + 2) / S); i++) for (let j = Math.floor((w.z0 - 2) / S); j <= Math.floor((w.z1 + 2) / S); j++) { const k = i * 4096 + j; let l = g.get(k); if (!l) g.set(k, l = []); l.push(w); } return (x, z) => g.get(Math.floor(x / S) * 4096 + Math.floor(z / S)) || []; }
  lonlat(x, z) { const m = this.map; return [m.lon0 + x / m.kx, m.lat0 - z / m.kz]; }
  at(lon, lat) { const m = this.map; return [(lon - m.lon0) * m.kx, -(lat - m.lat0) * m.kz]; }

  // ----- roads -----
  /** Roads come packed in one file. Points are unpacked when somebody first asks for them, and the street index is made one 200 m tile at a time. */
  readRoads(buf) {
    const m = this.map, H = new Uint32Array(buf, 0, 4), [nn, ne, np] = H; let o = 16; const take = (T, n) => { const a = new T(buf, o, n); o += a.byteLength; return a; };
    const nx = take(Int32Array, nn), nz = take(Int32Array, nn), A = take(Uint16Array, ne), B = take(Uint16Array, ne), nm = take(Uint16Array, ne), R = this.raw = { dx: take(Int16Array, np), dz: take(Int16Array, np), nx, nz }, fl = take(Uint8Array, ne), wd = take(Uint8Array, ne), cn = take(Uint8Array, ne); R.h = new Uint8Array(buf, o);
    this.nodes = new Array(nn); for (let i = 0; i < nn; i++) this.nodes[i] = { x: nx[i] / 5, z: nz[i] / 5, e: [], w: 0 };
    this.segs = new Map(); this.segT = new Map(); this.segD = new Set(); this.edges = new Array(ne); const T = SC * TL; let p = 0, h = 0;
    for (let id = 0; id < ne; id++) {
      const e = this.edges[id] = new Edge(R, id, A[id], B[id], fl[id], wd[id] / 10, m.names[nm[id]], cn[id], p, h), r = e.w / 2 + 2; let X = nx[e.a] + R.dx[p], Z = nz[e.a] + R.dz[p], len = 0, last = null;
      for (let i = 1; i < e.N; i++) { const X1 = X + R.dx[p + i], Z1 = Z + R.dz[p + i]; len += Math.hypot(X1 - X, Z1 - Z); const x0 = Math.floor((Math.min(X, X1) / 5 - r) / T), x1 = Math.floor((Math.max(X, X1) / 5 + r) / T), z0 = Math.floor((Math.min(Z, Z1) / 5 - r) / T), z1 = Math.floor((Math.max(Z, Z1) / 5 + r) / T); for (let c = x0; c <= x1; c++) for (let d = z0; d <= z1; d++) { const k = c * 4096 + d; if (k === last && x0 === x1 && z0 === z1) continue; last = k; let l = this.segT.get(k); if (!l) this.segT.set(k, l = []); if (l[l.length - 1] !== id && !(l.length > 1 && l.indexOf(id, Math.max(0, l.length - 12)) >= 0)) l.push(id); } X = X1; Z = Z1; }
      e.len = len / 5; p += e.N; if (e.br) h += e.N; this.nodes[e.a].e.push(e); if (e.b !== e.a) this.nodes[e.b].e.push(e); for (const v of [e.a, e.b]) this.nodes[v].w = Math.max(this.nodes[v].w, e.w);
    }
  }
  /** Street pieces in one 25 m cell. */
  seg(c, d) {
    const tc = Math.floor(c / TL), td = Math.floor(d / TL), k = tc * 4096 + td, l = this.segT.get(k);
    if (l && !this.segD.has(k)) { this.segD.add(k); const c0 = tc * TL, d0 = td * TL; for (const id of l) { const e = this.edges[id], r = e.w / 2 + 2, { x, z } = e; for (let i = 0; i < e.N - 1; i++) { const x0 = Math.max(c0, Math.floor((Math.min(x[i], x[i + 1]) - r) / SC)), x1 = Math.min(c0 + TL - 1, Math.floor((Math.max(x[i], x[i + 1]) + r) / SC)), z0 = Math.max(d0, Math.floor((Math.min(z[i], z[i + 1]) - r) / SC)), z1 = Math.min(d0 + TL - 1, Math.floor((Math.max(z[i], z[i + 1]) + r) / SC)); for (let q = x0; q <= x1; q++) for (let w = z0; w <= z1; w++) { const key = q * 4096 + w; let g = this.segs.get(key); if (!g) this.segs.set(key, g = []); g.push(e, i); } } } }
    return this.segs.get(c * 4096 + d);
  }
  /** Streets that touch a rectangle, by 200 m tile. */
  within(x0, z0, x1, z1) { const s = new Set(), T = SC * TL; for (let c = Math.floor(x0 / T); c <= Math.floor(x1 / T); c++) for (let d = Math.floor(z0 / T); d <= Math.floor(z1 / T); d++) for (const id of this.segT.get(c * 4096 + d) || []) s.add(this.edges[id]); return s; }
  /** Street pieces near a point, each one once: [edge, piece]. */
  near(x, z, r) {
    const o = [], c0 = Math.floor((x - r) / SC), c1 = Math.floor((x + r) / SC), d0 = Math.floor((z - r) / SC), d1 = Math.floor((z + r) / SC), one = c0 === c1 && d0 === d1, s = one ? null : new Set();
    for (let c = c0; c <= c1; c++) for (let d = d0; d <= d1; d++) { const l = this.seg(c, d); if (l) for (let i = 0; i < l.length; i += 2) { if (s) { const k = l[i].id * 512 + l[i + 1]; if (s.has(k)) continue; s.add(k); } o.push([l[i], l[i + 1]]); } }
    return o;
  }
  proj(e, i, x, z) { const ax = e.x[i], az = e.z[i], dx = e.x[i + 1] - ax, dz = e.z[i + 1] - az, L = dx * dx + dz * dz || 1e-6, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L)), px = ax + dx * t, pz = az + dz * t, l = Math.sqrt(L); return { e, i, t, x: px, z: pz, d: Math.hypot(x - px, z - pz), dx: dx / l, dz: dz / l, y: e.y[i] + (e.y[i + 1] - e.y[i]) * t, s: e.s[i] + l * t }; }
  /** The street at a point, wide ones first. Asked thousands of times while a map is made, so it makes no lists and works out only the best one in full. */
  nearest(x, z, r = 40, kmax = 9, y = null) {
    let b = null, bi = 0, best = 1e9; const c1 = Math.floor((x + r) / SC), d0 = Math.floor((z - r) / SC), d1 = Math.floor((z + r) / SC);
    for (let c = Math.floor((x - r) / SC); c <= c1; c++) for (let d = d0; d <= d1; d++) {
      const l = this.seg(c, d); if (!l) continue;
      for (let q = 0; q < l.length; q += 2) {
        const e = l[q], i = l[q + 1]; if (e.k > kmax) continue; const X = e.x, Z = e.z, ax = X[i], az = Z[i], dx = X[i + 1] - ax, dz = Z[i + 1] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-6))), u = x - ax - dx * t, v = z - az - dz * t, D = Math.sqrt(u * u + v * v);
        if (D >= r || D - e.w * .3 >= best || y !== null && Math.abs(e.y[i] + (e.y[i + 1] - e.y[i]) * t - y) > 2.2) continue; best = D - e.w * .3; b = e; bi = i;
      }
    }
    if (!b) return null; const p = this.proj(b, bi, x, z); p.sc = p.d - b.w * .3; return p;
  }
  /** Height of the drivable surface under (x, z) for something that is at height y now. */
  height(x, z, y) { let h = 0; const l = this.seg(Math.floor(x / SC), Math.floor(z / SC)); if (l) for (let i = 0; i < l.length; i += 2) if (l[i].br) { const p = this.proj(l[i], l[i + 1], x, z); if (p.d < l[i].w / 2 + .7 && p.y < y + 1.5 && p.y > h) h = p.y; } for (const d of this.decks) if (d[3] > h && d[3] < (y || 0) + 1.5 && Math.hypot(d[0] - x, d[1] - z) < d[2]) h = d[3]; for (const q of this.hills) { const e = q.step(x, z); if (e > h && e < (y || 0) + 1.5) h = e; } return h; }
  /** Height of a hill with steps at (x, z), 0 on the plain. */
  mound(x, z) { let h = 0; for (const q of this.hills) h = Math.max(h, q.y(x, z)); return h; }
  /** Is (x, z) on the slope of a hill, where only the steps lead up? */
  barred(x, z, y) { return this.hills.some((q) => q.y(x, z) > .5 && !(Math.abs(q.step(x, z) - y) < 2)); }

  /** Nearest road that is not a path across a lake. */
  dry(x, z, r, k) { let b = null; for (const [e, i] of this.near(x, z, r)) { if (e.k > k || e.br) continue; const p = this.proj(e, i, x, z); if (p.d < r && (!b || p.d < b.d) && !this.inWater(p.x, p.z)) b = p; } return b; }
  // ----- buildings -----
  readBuildings(buf) {
    const m = this.map, u8 = new Uint8Array(buf), n = new DataView(buf).getUint32(0, true), nc = m.nx * m.nz; this.start = new Uint32Array(nc + 1); const cnt = new DataView(buf, 4); for (let i = 0; i < nc; i++) this.start[i + 1] = this.start[i] + cnt.getUint16(i * 2, true);
    const o = 4 + nc * 2, B = this.b = { n, x: new Float32Array(n), z: new Float32Array(n), w: new Float32Array(n), d: new Float32Array(n), c: new Float32Array(n), s: new Float32Array(n), f: new Uint8Array(n), k: new Uint8Array(n) };
    for (let i = 0; i < n; i++) { B.x[i] = (u8[o + i] + u8[o + n + i] * 256) / 65535 * 2 * m.hx - m.hx; B.z[i] = (u8[o + 2 * n + i] + u8[o + 3 * n + i] * 256) / 65535 * 2 * m.hz - m.hz; B.w[i] = u8[o + 4 * n + i] / 8; B.d[i] = u8[o + 5 * n + i] / 8; const a = u8[o + 6 * n + i] / 256 * Math.PI; B.c[i] = Math.cos(a); B.s[i] = Math.sin(a); const k = u8[o + 7 * n + i]; B.f[i] = k & 15; B.k[i] = k >> 4; }
    if (m.rel) for (let j = 0, c = 0; j < m.nz; j++) for (let i = 0; i < m.nx; i++, c++) for (let q = this.start[c]; q < this.start[c + 1]; q++) { B.x[q] = (u8[o + q] + u8[o + n + q] * 256) / 256 + i * m.ch - m.hx; B.z[q] = (u8[o + 2 * n + q] + u8[o + 3 * n + q] * 256) / 256 + j * m.ch - m.hz; } // districts: counted from the corner of each square
    this.bg = new Map(); this.bgT = new Set();
  }
  /** Buildings that touch one 25 m cell. The list is made one 200 m tile at a time. */
  cell(c, d) {
    const tc = Math.floor(c / TL), td = Math.floor(d / TL), k = tc * 4096 + td;
    if (!this.bgT.has(k)) { this.bgT.add(k); const m = this.map, B = this.b, S = m.ch, c0 = tc * TL, d0 = td * TL, ci = (v, h, n) => Math.max(0, Math.min(n - 1, Math.floor((v + h) / S)));
      for (let j = ci(d0 * SC - 34, m.hz, m.nz); j <= ci((d0 + TL) * SC + 34, m.hz, m.nz); j++) for (let i = ci(c0 * SC - 34, m.hx, m.nx); i <= ci((c0 + TL) * SC + 34, m.hx, m.nx); i++) for (let q = this.start[j * m.nx + i]; q < this.start[j * m.nx + i + 1]; q++) { const ex = Math.abs(B.w[q] * B.c[q]) + Math.abs(B.d[q] * B.s[q]), ez = Math.abs(B.w[q] * B.s[q]) + Math.abs(B.d[q] * B.c[q]); for (let e = Math.max(c0, Math.floor((B.x[q] - ex) / SC)); e <= Math.min(c0 + TL - 1, Math.floor((B.x[q] + ex) / SC)); e++) for (let f = Math.max(d0, Math.floor((B.z[q] - ez) / SC)); f <= Math.min(d0 + TL - 1, Math.floor((B.z[q] + ez) / SC)); f++) { const key = e * 4096 + f; let l = this.bg.get(key); if (!l) this.bg.set(key, l = []); l.push(q); } } }
    return this.bg.get(c * 4096 + d);
  }
  bh(i) { return GF + (this.b.f[i] - 1) * FL + .7; }
  /** Pushes a circle out of walls and posts. Returns [nx, nz, depth] or null. */
  hit(x, z, r, y = 0) {
    const B = this.b; let best = null;
    for (let c = Math.floor((x - r) / SC); c <= Math.floor((x + r) / SC); c++) for (let d = Math.floor((z - r) / SC); d <= Math.floor((z + r) / SC); d++) {
      for (const i of this.cell(c, d) || []) { if (B.w[i] < .1 || this.bh(i) < y) continue; const dx = x - B.x[i], dz = z - B.z[i], u = dx * B.c[i] + dz * B.s[i], v = -dx * B.s[i] + dz * B.c[i], w = B.w[i], h = B.d[i]; if (Math.abs(u) > w + r || Math.abs(v) > h + r) continue;
        const cu = Math.max(-w, Math.min(w, u)), cv = Math.max(-h, Math.min(h, v)); let nu = u - cu, nv = v - cv, l = Math.hypot(nu, nv), dep;
        if (l > r) continue; if (l > 1e-4) { dep = r - l; nu /= l; nv /= l; } else { const a = w - Math.abs(u), b = h - Math.abs(v); if (a < b) { nu = Math.sign(u) || 1; nv = 0; dep = a + r; } else { nu = 0; nv = Math.sign(v) || 1; dep = b + r; } }
        if (!best || dep > best[2]) best = [nu * B.c[i] - nv * B.s[i], nu * B.s[i] + nv * B.c[i], dep]; }
      if (y < 1.5 || this.hills.length) for (const s of this.solids.get(c * 4096 + d) || []) { const b = s.y || 0; if (y >= b + 1.5 || y < b - 2) continue; const dx = x - s[0], dz = z - s[1], l = Math.hypot(dx, dz), dep = r + s[2] - l; if (dep > 0 && (!best || dep > best[2])) best = [dx / (l || 1), dz / (l || 1), dep, s[3]]; }
    }
    return best;
  }
  /** Keeps lamps and poles out of the view of the gates and landmarks. */
  byGate(x, z) { for (const o of this.open) { const u = o[0] - x, v = o[1] - z; if (u * u + v * v < o[2] * o[2]) return true; } const g = this.sites?.gateAt; return g && Math.hypot(g.x - g.dx * 12 - x, g.z - g.dz * 12 - z) < 34; }
  solid(x, z, r, tag) { const a = [x, z, r, tag]; a.in = []; if (this.solidY) a.y = this.solidY; for (let c = Math.floor((x - r) / SC); c <= Math.floor((x + r) / SC); c++) for (let d = Math.floor((z - r) / SC); d <= Math.floor((z + r) / SC); d++) { const k = c * 4096 + d; let l = this.solids.get(k); if (!l) this.solids.set(k, l = []); l.push(a); a.in.push(l); } return a; }
  static pip(r, x, z) { let c = false; for (const p of r) for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > z) !== (p[j + 1] > z) && x < (p[j] - p[i]) * (z - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) c = !c; return c; }
  /** The same for a pond or river, which can have thousands of corners: its sides are sorted once into strips of 32 m. */
  static wet(w, x, z) {
    if (!w.rows) { w.rows = []; for (const p of w.r) for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const a = p[i + 1], b = p[j + 1]; if (a !== b) for (let k = Math.floor((Math.min(a, b) - w.z0) / 32); k <= Math.floor((Math.max(a, b) - w.z0) / 32); k++) (w.rows[k] ||= []).push(p[i], a, p[j], b); } }
    let c = false; const l = w.rows[Math.floor((z - w.z0) / 32)]; if (l) for (let i = 0; i < l.length; i += 4) if ((l[i + 1] > z) !== (l[i + 3] > z) && x < (l[i + 2] - l[i]) * (z - l[i + 1]) / (l[i + 3] - l[i + 1]) + l[i]) c = !c; return c;
  }
  inWater(x, z) {
    let w = null; for (const q of this.waterAt(x, z)) if (x > q.x0 && x < q.x1 && z > q.z0 && z < q.z1 && World.wet(q, x, z)) { w = q; break; } if (!w) return null; // most places are dry: jetties and decks only matter over water
    return this.dryland?.some(([a, b, c, s, w, l]) => Math.abs((x - a) * c - (z - b) * s) < w && Math.abs((x - a) * s + (z - b) * c) < l) || this.decks.some((d) => Math.hypot(d[0] - x, d[1] - z) < d[2]) ? null : w;
  }
  /** Ground that belongs to a shop: pumps, temples, small houses and what stands in front. */
  inLot(x, z, r = 0) { return this.shops.lots.some((l) => { const s = l.s, dx = x - s.x, dz = z - s.z; if (Math.abs(dx) + Math.abs(dz) > 60) return false; const S = Math.sin(s.a), C = Math.cos(s.a), o = dx * S + dz * C; return Math.abs(dx * C - dz * S) < s.size[0] / 2 + r && o < 4 + r && o > -s.size[1] - r; }); }
  free(x, z, r, road = 1) { if (this.bare?.(x, z, r) || this.hills.some((q) => Math.hypot(q.x - x, q.z - z) < q.r + r) || this.decks.some((d) => Math.hypot(d[0] - x, d[1] - z) < d[2] + r) || this.byGate(x, z) || this.inLot(x, z, r) || this.hit(x, z, r)) return false; const n = this.nearest(x, z, 14); if (n && n.d < n.e.w / 2 + road) return false; return !this.inWater(x, z); }

  // ----- things that never unload -----
  fixed() {
    const g = this.ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400, 48, 48).rotateX(-Math.PI / 2), earth(new THREE.MeshLambertMaterial({ map: groundTex(true) }))); g.material.map.repeat.set(240, 240); g.receiveShadow = true; this.scene.add(g);
    const flat = (list, y, col) => { const p = [], uv = [], c = [], ix = []; for (const it of list) { const V = (a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push(new THREE.Vector2(a[i], a[i + 1])); return o; }; const A = V(it.r[0]); if (THREE.ShapeUtils.isClockWise(A)) A.reverse(); const H = it.r.slice(1).map((h) => { const q = V(h); if (!THREE.ShapeUtils.isClockWise(q)) q.reverse(); return q; }); const base = p.length / 3, q = [A, ...H].flat(), cc = col(it); for (const v of q) { p.push(v.x, y, v.y); uv.push(v.x / 9, v.y / 9); c.push(...cc); } for (const f of THREE.ShapeUtils.triangulateShape(A, H)) ix.push(base + f[0], base + f[2], base + f[1]); }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); G.setIndex(ix); G.computeVertexNormals(); return G; };
    const gc = [rgb('#ffffff'), rgb('#f0d09a'), rgb('#e8d8a4')], sand = this.green.filter((g) => g.k === 3); this.sandMat = new THREE.MeshLambertMaterial({ map: groundTex(), vertexColors: true, color: '#ffffff' }); if (sand.length) this.split(flat(sand, .03, () => [1.45, 1.3, .98]), this.sandMat); this.split(flat(this.green.filter((g) => g.k !== 3), .035, (i) => gc[i.k]), this.grassMat = rich(new THREE.MeshLambertMaterial({ map: grassTex(), vertexColors: true })));
    this.waterMat = new THREE.ShaderMaterial({ fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { time: { value: 0 }, sky: { value: new THREE.Color() }, deep: { value: new THREE.Color() }, sun: { value: new THREE.Vector3() }, sunc: { value: new THREE.Color() } }]),
      vertexShader: '#include <common>\n#include <fog_pars_vertex>\nvarying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; vec4 mvPosition = viewMatrix * q; gl_Position = projectionMatrix * mvPosition; #include <fog_vertex>\n}'.replace('; #include <fog', ';\n#include <fog'),
      fragmentShader: `#include <common>\n#include <fog_pars_fragment>\nuniform float time; uniform vec3 sky, deep, sun, sunc; varying vec3 w;
        vec2 rip(vec2 p, float t){ return vec2(sin(p.x*1.1+t+sin(p.y*.7+t*.6)*1.4), cos(p.y*1.3-t*.8+cos(p.x*.6-t*.5)*1.5)); }
        void main(){ vec3 v = normalize(cameraPosition - w); float d = length(cameraPosition - w); vec2 r = (rip(w.xz, time) * .5 + rip(w.zx*2.7+3., time*1.6) * .35 ${LITE.v ? '' : '+ rip(w.xz*6.1, time*2.3) * .15'}) * .07 / (1. + d*.006);
        vec3 n = normalize(vec3(r.x, 1., r.y)); float f = .06 + .94 * pow(1. - max(dot(n, v), 0.), 4.); vec3 c = mix(deep, sky, clamp(f, 0., .62)); vec3 h = normalize(v + sun); c += sunc * pow(max(dot(n, h), 0.), 260.) * 2.5; gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>\n#include <colorspace_fragment>\n#include <fog_fragment>\n}` });
    this.waterLite = LITE.v > 1 ? new THREE.MeshLambertMaterial({ color: '#3f7f8c' }) : null; // the mirror of the sky costs too much on phones
    if (this.water.length) this.split(flat(this.water, .05, () => [1, 1, 1]), this.waterLite || this.waterMat);
    const rl = new MB(true); for (const f of this.map.rail) this.ribbon(rl, f.map((v) => v / 5), 3.2, .06, 5, 5); if (rl.p.length) this.split(rl.geo(), this.road);
  }
  /** Steps round the ponds of one square; rivers get reeds instead. */
  banks(c, wx, wz, H, s, R) {
    const S1 = rgb('#c9b79a'), S2 = rgb('#a8583c'), G = [rgb('#7d8f45'), rgb('#a39a55'), rgb('#5f7a3a')], seen = new Set(); for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) for (const w of this.waterAt(wx + i * H, wz + j * H)) { if (seen.has(w)) continue; seen.add(w); if (w.x1 < wx - H || w.x0 > wx + H || w.z1 < wz - H || w.z0 > wz + H) continue;
      for (const r of w.r) for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length, ax = r[i], az = r[i + 1], bx = r[j], bz = r[j + 1], L = Math.hypot(bx - ax, bz - az); if (L < .5) continue; if (w.river && (Math.abs(ax - bx) < .3 && Math.abs(ax / 600 - Math.round(ax / 600)) < .001 || Math.abs(az - bz) < .3 && Math.abs(az / 600 - Math.round(az / 600)) < .001)) continue; // a cut between two pieces of the river, not a bank
        const a = Math.atan2(-(bz - az), bx - ax), n = Math.ceil(L / 6); for (let k = 0; k < n; k++) { const t = (k + .5) / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t; if (Math.abs(x - wx) > H || Math.abs(z - wz) > H) continue; const nr = this.nearest(x, z, 8); if (nr && nr.d < nr.e.w / 2 + .6 || this.ghats.some((g) => Math.hypot(g[0] - x, g[1] - z) < 7)) continue;
          if (!w.river && !(this.map.wood && w.x1 - w.x0 > 700)) { s.box(x, 0, z, L / n + .1, .3, 1.5, S1, a); s.box(x, .3, z, L / n + .1, .42, .22, S2, a); if ((this.reg.rural || /^(nandgaon|dhamtari)$/.test(this.reg.id)) && R() < .035) for (const g of [-1, 1]) for (const q of [3.4, 6]) { const u = x + Math.sin(a) * g * q + Math.cos(a) * (q - 4), v = z + Math.cos(a) * g * q - Math.sin(a) * (q - 4); if (R() < .8 && this.inWater(u, v)) this.place(c, 'buff', u, v, R() * 6.3); } } else if (R() < (LITE.v ? .3 : .55)) for (let q = 0; q < 5; q++) { const u = x + (R() - .5) * 5, v = z + (R() - .5) * 3.4, h = .7 + R() * 1.1; for (let b = 0; b < (LITE.v ? 2 : 5); b++) { const f = b * 1.9 + q, l = .1 + R() * .3, H1 = h * (.65 + R() * .5), X = u + Math.sin(f) * .16, Z = v + Math.cos(f) * .16; s.rod([X, -.05, Z], [X + Math.sin(f) * l, H1, Z + Math.cos(f) * l], .035, G[(q + b) % 3], .006, 3); } } } } }
  }
  addPlain(m, cast = false) { this.split(m.geo(), this.still, cast); }
  /** Things that never unload are cut into 600 m squares, and only the near ones are drawn. */
  split(g, mat, cast = false) {
    const at = Object.entries(g.attributes), pos = g.attributes.position.array, I = g.index.array, S = 600, B = new Map(), at1 = new Int32Array(pos.length / 3).fill(-1); for (let i = 0; i < I.length; i += 3) { const k = Math.floor(pos[I[i] * 3] / S) * 4096 + Math.floor(pos[I[i] * 3 + 2] / S); let b = B.get(k); if (!b) B.set(k, b = []); b.push(I[i], I[i + 1], I[i + 2]); }
    for (const b of B.values()) { const src = [], ix = b.map((v) => { let n = at1[v]; if (n < 0) { at1[v] = n = src.length; src.push(v); } return n; }), G = new THREE.BufferGeometry(); for (const [name, A] of at) { const n = A.itemSize, o = new A.array.constructor(src.length * n); for (let i = 0; i < src.length; i++) for (let j = 0, f = src[i] * n; j < n; j++) o[i * n + j] = A.array[f + j]; G.setAttribute(name, new THREE.BufferAttribute(o, n, A.normalized)); } for (const v of src) at1[v] = -1; G.setIndex(ix); G.computeBoundingSphere(); const o = new THREE.Mesh(G, mat); o.receiveShadow = true; o.castShadow = cast && this.q.shadow > 0; const c = G.boundingSphere, X = c.center.x, Z = c.center.z; this.scene.add(settle(o)); this.tiles.push([o, X, Z, c.radius]); }
    g.dispose();
  }
  ribbon(m, f, w, y, layer, per) { let s = 0; for (let i = 0; i < f.length - 2; i += 2) { const dx = f[i + 2] - f[i], dz = f[i + 3] - f[i + 1], L = Math.hypot(dx, dz); if (L < .01) continue; const nx = dz / L * w / 2, nz = -dx / L * w / 2, W = [1, 1, 1]; const a = m.v(f[i] - nx, y, f[i + 1] - nz, 0, 1, 0, W, 1, s / per, layer), b = m.v(f[i] + nx, y, f[i + 1] + nz, 0, 1, 0, W, 0, s / per, layer), c = m.v(f[i + 2] + nx, y, f[i + 3] + nz, 0, 1, 0, W, 0, (s + L) / per, layer), d = m.v(f[i + 2] - nx, y, f[i + 3] - nz, 0, 1, 0, W, 1, (s + L) / per, layer); m.i.push(a, d, b, b, d, c); s += L; } }

  // ----- repeated models -----
  instancers() {
    const T = {}, add = (n, g, max, dist, far) => { const mk = (G) => { const o = new THREE.InstancedMesh(G, G.attributes.uv ? this.leaf : M.SPEC[n] ? this.shiny : /^(t\d|bush|fl)$/.test(n) ? this.crown : this.plain, max); o.frustumCulled = false; o.count = 0; o.receiveShadow = false; o.castShadow = !far && this.q.shadow > 0; this.scene.add(o); return o; }; T[n] = { m: mk(g), dist, max, list: [], far: far && { m: mk(far), dist: this.q.view } }; if (far) T[n].m.castShadow = this.q.shadow > 0; };
    const low = (c1, c2, h) => { const m = new MB(); m.cyl(0, 0, 0, .18, h, rgb('#5d4632'), 4); m.ball(0, h + 1.1, 0, 2, 1.5, 2, rgb(c1), rgb(c2), 6, 4, .3, rng(3)); return m.geo(); };
    const D = this.q.treeNear, many = this.map.wood ? 2.4 : 1, tr = (k, c1, c2, h) => this.leaf ? [M.leafyGeo(k), M.leafyGeo(k, true)] : [M.treeGeo(k), low(c1, c2, h)], [a0, b0] = tr(0, '#7f9c3f', '#3c5422', 3), [a1, b1] = tr(1, '#8fae49', '#465f26', 2.4), [a3, b3] = tr(3, '#d9582c', '#6b6a28', 2.7); add('t0', a0, 160 * many, D, b0); add('t1', a1, 160 * many, D, b1); add('t2', M.treeGeo(2), 100, this.q.view * .7); add('t3', a3, 80 * many, D, b3); const [a4, b4] = tr(5, '#e9bd35', '#6f7a2c', 2.6), [a5, b5] = tr(6, '#e58fbb', '#7a4a62', 2.8); add('t4', a4, 80 * many, D, b4); add('t5', a5, 80 * many, D, b5);
    for (const k of ['t0', 't1', 't3', 't4', 't5']) { T[k].far.max = 700; const o = T[k].far.m; const n = new THREE.InstancedMesh(o.geometry, o.material, 700); n.frustumCulled = false; this.scene.remove(o); this.scene.add(n); T[k].far.m = n; }
    { const b = new MB(), r = rng(8), c1 = rgb('#7f9a45'), c2 = rgb('#44592a'); for (let i = 0; i < 4; i++) b.ball((r() - .5) * 1.1, .3 + r() * .25, (r() - .5) * 1.1, .55, .5, .55, c1, c2, 6, 4, .4, r); add('bush', this.leaf ? M.leafyGeo(4) : b.geo(), 260, D * 1.5); const f = new MB(), q = rng(12), d1 = rgb('#d83f98'), d2 = rgb('#6a2f55'); for (let i = 0; i < 5; i++) { const g = i === 2; f.ball((q() - .5) * 1.1, .35 + q() * .4, (q() - .5) * 1.1, .5, .48, .5, g ? c1 : d1, g ? c2 : d2, 6, 4, .4, q); } add('fl', this.leaf ? M.leafyGeo(7) : f.geo(), 200, D * 1.7); }
    add('lamp', this.reg.id === 'naya' ? ledLamp(M.HEAD) : M.lampGeo(), 160, this.q.view * .8); add('pole', M.poleGeo(), 260, this.q.view * .55); add('thela', M.thelaGeo(), 30, 180); add('cow', M.cowGeo(), 24, 200); T.cow.m.material = cowMat(); add('buff', M.buffaloGeo(), 20, 190); T.buff.m.material = T.cow.m.material;
    for (const k of ['car', 'suv', 'auto', 'bike']) add(k, M.vehicleGeo(k, true, true), 60, this.q.view * .45); add('bus', M.vehicleGeo('bus', true, true), 12, this.q.view * .6); if (this.reg.big.some((b) => b[0] === 'kendra')) add('tractor', M.vehicleGeo('tractor', true, true), 6, 170);
    this.T = T;
    // Soft light pools for street lamps at night.
    const gl = ctex(canvas(64, 64, (x) => { const r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,214,140,1)'); r.addColorStop(.25, 'rgba(255,190,100,.45)'); r.addColorStop(1, 'rgba(255,170,80,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); }));
    this.glow = new THREE.InstancedMesh(new THREE.PlaneGeometry(17, 17).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: gl, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .5, fog: false }), 160); this.glow.frustumCulled = false; this.glow.count = 0; this.scene.add(this.glow);
    this.halo = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(960), 3)), new THREE.PointsMaterial({ map: gl, size: 3.4, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); this.halo.frustumCulled = false; this.scene.add(this.halo);
  }
  place(ch, t, x, z, a = 0, s = 1, y = 0, col = null) { const c = Math.cos(a) * s, n = Math.sin(a) * s, it = { x, z, y, a, m: [c, 0, -n, 0, 0, s, 0, 0, n, 0, c, 0, x, y, z, 1], col: col && rgb(col), t, c: col }; ch.items.push(it); return it; }
  refill(cx, cz, dx, dz) {
    for (const k in this.T) this.T[k].list.length = 0;
    for (const i of this.parked) { const ux = i.x - cx, uz = i.z - cz; i.d = ux * ux + uz * uz; if (i.d < 90000 && ux * dx + uz * dz > -14) this.T[i.t].list.push(i); }
    for (const c of this.chunks.values()) if (c.done) { if ((c.cx - cx) * dx + (c.cz - cz) * dz < -190) continue; for (const i of c.items) if (!i.gone) { const ux = i.x - cx, uz = i.z - cz; if (ux * dx + uz * dz < -14) continue; i.d = ux * ux + uz * uz; this.T[i.t].list.push(i); } }
    for (const k in this.T) { const t = this.T[k]; let n = 0, f = 0; const D = t.dist * t.dist; if (t.list.length > t.max) t.list.sort((a, b) => a.d - b.d);
      for (const i of t.list) { if (k === 'thela' && i.d < 20) continue; if (i.d < D && n < t.max) { // a cart's umbrella right in front of the camera would hide the player
        t.m.instanceMatrix.array.set(i.m, n * 16); if (i.col) { if (!t.m.instanceColor) t.m.setColorAt(0, new THREE.Color()); t.m.instanceColor.array.set(i.col, n * 3); } n++; } else if (t.far && f < t.far.max) { t.far.m.instanceMatrix.array.set(i.m, f * 16); f++; } }
      t.m.count = n; t.m.instanceMatrix.needsUpdate = true; if (t.m.instanceColor) t.m.instanceColor.needsUpdate = true; if (t.far) { t.far.m.count = f; t.far.m.instanceMatrix.needsUpdate = true; } }
    const L = this.T.lamp.list, on = U.night.value > .3; let n = 0; const P = this.halo.geometry.attributes.position; if (on) for (const i of L) { if (n >= 160) break; for (const s of [-1, 1]) { if (n >= 160) break; const m = i.m; const x = m[12] + m[0] * 1.85 * s, z = m[14] + m[2] * 1.85 * s; this.glow.instanceMatrix.array.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, i.y + .24, z, 1], n * 16); P.setXYZ(n, x, i.y + 7.7, z); n++; } } this.glow.count = n; this.glow.instanceMatrix.needsUpdate = true; P.needsUpdate = true; this.halo.geometry.setDrawRange(0, n);
  }

  // ----- streaming -----
  update(x, z, budget = 1) {
    const m = this.map, R = this.q.view + 60, S = m.ch; for (const [o, ox, oz, r] of this.tiles) o.visible = Math.hypot(ox - x, oz - z) - r < R + 60; this.ground.position.set(Math.round(x / 10) * 10, 0, Math.round(z / 10) * 10);
    const cx = Math.floor((x + m.hx) / S), cz = Math.floor((z + m.hz) / S), r = Math.ceil(R / S); const want = [];
    for (let i = cx - r; i <= cx + r; i++) for (let j = cz - r; j <= cz + r; j++) { if (i < 0 || j < 0 || i >= m.nx || j >= m.nz) continue; const wx = (i + .5) * S - m.hx, wz = (j + .5) * S - m.hz, d = Math.hypot(wx - x, wz - z); if (d < R + 100) { const k = j * m.nx + i; if (!this.chunks.has(k)) want.push([d, k, wx, wz]); } }
    for (const [k, c] of this.chunks) if (Math.hypot(c.cx - x, c.cz - z) > R + 260) { this.drop(c); this.chunks.delete(k); }
    want.sort((a, b) => a[0] - b[0]); for (const [, k, wx, wz] of want.slice(0, budget)) this.chunks.set(k, this.build(k, wx, wz)); return want.length;
  }
  drop(c) { for (const o of c.meshes) { this.group.remove(o); o.geometry.dispose(); if (o.own) { o.material.map.dispose(); o.material.dispose(); } } for (const s of c.solids) for (const l of s.in) { const i = l.indexOf(s); if (i >= 0) l.splice(i, 1); } }
  build(id, wx, wz) {
    const c = { cx: wx, cz: wz, items: [], meshes: [], solids: [], pav: [], done: true }, H = this.map.ch / 2, R = rng(id * 7919 + 13), F = new MB(true), P = new MB(), D = new MB(true), W = [], A = { p: [], uv: [], ix: [] }; openShops(this, id);
    for (let i = this.start[id]; i < this.start[id + 1]; i++) this.house(i, F, P, D, c);
    const seen = new Set();
    for (const [e, i] of this.near(wx, wz, H)) { const mx = (e.x[i] + e.x[i + 1]) / 2, mz = (e.z[i] + e.z[i + 1]) / 2; if (Math.abs(mx - wx) <= H && Math.abs(mz - wz) <= H) { this.roadSeg(e, i, D, P, c, R, W); if (e.k <= 1 && !e.br && e.len > 90 && i === Math.floor(e.N / 2) - 1 && (e.id * 7) % 5 < 2) this.hoarding(e, P, c, A); } for (const n of [e.a, e.b]) if (!seen.has(n)) { seen.add(n); const q = this.nodes[n]; if (Math.abs(q.x - wx) <= H && Math.abs(q.z - wz) <= H) this.junction(q, D); } }
    this.banks(c, wx, wz, H, P, R); this.nature(c, wx, wz, H, R, this.start[id + 1] - this.start[id] < 20 && P); boards(this, id, c, P, D);
    const add = (m, mat, cast) => { if (!m.p.length) return; const o = new THREE.Mesh(m.geo(), mat); o.castShadow = cast && this.q.shadow > 0; o.receiveShadow = true; this.group.add(settle(o)); c.meshes.push(o); };
    if (A.p.length) { const o = new THREE.Mesh(this.flatGeo(A), this.boardMat); this.group.add(settle(o)); c.meshes.push(o); }
    add(F, this.fac, true); add(P, this.still, true); add(D, this.road, false);
    if (W.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(W, 3)); const o = new THREE.LineSegments(g, this.wire); this.group.add(settle(o)); c.meshes.push(o); }
    return c;
  }
  paved(x, z, c) { const t = (k) => k.pav.some((q) => World.pip([q], x, z)); if (c && t(c)) return true; for (const k of this.chunks.values()) if (Math.abs(k.cx - x) < 130 && Math.abs(k.cz - z) < 130 && t(k)) return true; return false; }
  /** Paved ground between a shop front and the road, with parked bikes. a and b are the ends of the wall, (nx, nz) points out. */
  forecourt(a, b, nx, nz, D, c, R, bare) {
    const L = Math.hypot(a[0] - b[0], a[1] - b[1]), reach = (p) => { const n = this.nearest(p[0] + nx * .5, p[1] + nz * .5, 22, 4); if (!n) return 0; const t = ((n.x - p[0]) * nx + (n.z - p[1]) * nz); return t < 0 ? 0 : Math.min(15, Math.max(0, n.d - n.e.w / 2 + .6)); }, d0 = reach(a), d1 = reach(b); if (d0 < 1.2 || d1 < 1.2) return; const A = [a[0] + nx * d0, a[1] + nz * d0], B = [b[0] + nx * d1, b[1] + nz * d1]; if (this.inWater(...A) || this.inWater(...B) || [A, B, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]].some((p) => this.hit(...p, .1)?.length === 3)) return; c.pav.push([a, b, B, A].flat());
    const y = .042, col = [.86, .8, .72], q = [[a, 0, 0], [b, L / 4, 0], [B, L / 4, d1 / 4], [A, 0, d0 / 4]].map(([p, u, v]) => D.v(p[0], y, p[1], 0, 1, 0, col, u, v, 7)); D.i.push(q[0], q[2], q[1], q[0], q[3], q[2]);
    const d = Math.min(d0, d1), ang = Math.atan2(nx, nz); if (d > 3.4 && !bare) for (let u = 1.2; u < L - 1; u += .95 + R() * .5) { if (R() > .34) { u += 1.6; continue; } const o = 1.7 + R() * .3, x = b[0] + (a[0] - b[0]) * u / L + nx * o, z = b[1] + (a[1] - b[1]) * u / L + nz * o; if (this.hit(x, z, .4) || this.onRoad(null, x, z, .6)) continue; const cs = M.SPEC.bike.cols, it = this.place(c, 'bike', x, z, ang + Math.PI + (R() - .5) * .3, 1, 0, cs[R() * cs.length | 0]); it.solid = this.solid(x, z, .5); c.solids.push(it.solid); }
  }
  house(i, F, P, D, c0) {
    if (this.b.w[i] < .1) return; // taken away for a big model
    const B = this.b, x = B.x[i], z = B.z[i], w = B.w[i], d = B.d[i], c = B.c[i], s = B.s[i], fl = B.f[i], k = B.k[i], R = rng(i * 131 + 7), area = w * d * 4, h = this.bh(i);
    let col = k === 2 ? rgb('#fff6e2') : area > 500 && k === 1 ? rgb('#eef1f0') : R() < .06 ? rgb('#ffffff') : PAL[R() * PAL.length | 0], raw = col === PAL[13] && R() < .5;
    let up = k === 2 ? 5 : k === 1 ? (area > 420 && fl > 2 ? 4 : [0, 2, 3, 2, 1][R() * 5 | 0]) : k === 3 ? 3 : [0, 1, 1, 2, 0, 3][R() * 6 | 0]; if (raw || (k === 0 && R() < .07)) up = 7; const mod = k < 2 && planned(this, x, z); if (mod) { up = area > 260 || k === 1 ? 4 : i % 3 ? 3 : 4; col = MODERN[i % MODERN.length]; } const named = this.named?.has(i), tint = this.tint?.get(i); const camp = this.campus?.get(i); if (tint || camp) [col, up] = [rgb((camp || tint)[0]), (camp || tint)[1]];
    const nr = this.nearest(x, z, 45, k === 1 ? 3 : 9); let fx = 0, fz = 1; if (nr) { const l = nr.d || 1; fx = (nr.x - x) / l; fz = (nr.z - z) / l; }
    const C = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([u, v]) => [x + u * c - v * s, z + u * s + v * c]), white = [1, 1, 1], gc = up === 7 ? [1, 1, 1] : col, uc = up === 7 ? [1, 1, 1] : col, y1 = GF, sh = 10 + (R() * 6 | 0);
    for (let q = 0; q < 4; q++) {
      const a = C[(q + 1) % 4], b = C[q], L = Math.hypot(a[0] - b[0], a[1] - b[1]), nx = -(a[1] - b[1]) / L * -1, nz = (a[0] - b[0]) / L * -1, f = nx * fx + nz * fz, front = f > .6 || (k === 1 && f > -.25 && L > 5.5), n = Math.max(1, Math.round(L / 3.2)) / 2, off = (i % 5) / 2;
      const gl = k === 2 ? 16 : k === 1 && front ? sh + 0 : front ? 8 + (i & 1) : L < 2.4 || !(f > -.3) ? 6 : 6, ul = L < 2.2 ? 6 : front || k > 1 || up === 4 ? up : (R() < .34 ? 6 : up === 1 ? 0 : up);
      const g0 = k === 1 && front ? white : gc, lo = mix(g0, .62), shopN = k === 1 && front ? Math.max(1, Math.round(L / 3.6)) / 2 : n;
      if (k === 1 && front) { const n2 = Math.ceil(shopN); for (let t = 0; t < n2; t++) { const u0 = t / shopN, u1 = Math.min(1, (t + 1) / shopN), PX = (u) => [b[0] + (a[0] - b[0]) * u, b[1] + (a[1] - b[1]) * u], p = PX(u1), r = PX(u0), l2 = 10 + (sh + t * 5 + q * 2 + i) % 6, uE = (u1 - u0) * shopN, A = F.v(p[0], 0, p[1], nx, 0, nz, lo, 0, 0, l2), E = F.v(r[0], 0, r[1], nx, 0, nz, lo, uE, 0, l2), G = F.v(r[0], y1, r[1], nx, 0, nz, g0, uE, 1, l2), Hh = F.v(p[0], y1, p[1], nx, 0, nz, g0, 0, 1, l2); F.i.push(A, E, G, A, G, Hh); } }
      else { const A = F.v(a[0], 0, a[1], nx, 0, nz, lo, off, 0, gl), E = F.v(b[0], 0, b[1], nx, 0, nz, lo, off + shopN, 0, gl), G = F.v(b[0], y1, b[1], nx, 0, nz, g0, off + shopN, gl === 6 ? .5 : 1, gl), Hh = F.v(a[0], y1, a[1], nx, 0, nz, g0, off, gl === 6 ? .5 : 1, gl); F.i.push(A, E, G, A, G, Hh); }
      if (k === 1 && f > .35 && L > 5) this.forecourt(a, b, nx, nz, D, c0, R, named);
      if (front && L > 4 && this.q.detail) { const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, ry = Math.atan2(nx, nz), at = (o) => [mx + nx * o, mz + nz * o];
        if (k === 1 && !named) { const bay = shopN * 2, cw = L / bay, ax = (a[0] - b[0]) / L, az = (a[1] - b[1]) / L; for (let t = 0; t < bay; t++) { const r = R(); if (r > .55) continue; const cc = rgb(['#c8402f', '#2f7f5a', '#2d65a0', '#e0a02a', '#efe7d2'][r * 1000 % 5 | 0]), Q = (s, o, y) => [b[0] + ax * cw * (t + s) + nx * o, y, b[1] + az * cw * (t + s) + nz * o], e = [Q(.05, .02, 2.42), Q(.95, .02, 2.42), Q(.95, 1.15, 2.08), Q(.05, 1.15, 2.08)]; P.quad(e[0], e[3], e[2], e[1], cc, [nx * .3, .95, nz * .3]); P.quad(e[1], e[2], e[3], e[0], mix(cc, .55), [0, -1, 0]); } }
        const proj = k === 0 && fl > 1 && R() < .62 && !(nr && nr.d < nr.e.w / 2 + 1.5); for (let f = 1; f < fl; f++) { const y = GF + (f - 1) * FL; if (proj) { const [p, q2] = at(.5), [p2, q3] = at(.98), W2 = L * .92; P.box(p, y - .12, q2, W2, .14, 1, mix(col, .95), ry, 1, 1, true); P.box(p2, y, q3, W2, .82, .06, R() < .5 ? mix(col, .85) : rgb('#7b7f82'), ry); } else if (f % 2) { const [p, q2] = at(.12); P.box(p, y - .1, q2, L, .14, .28, mix(uc, .97), ry, 1, 1, true); } } }
      if (this.map.rel && front && k === 0 && fl < 3 && L > 3.4 && nr?.d < 34 && f > .85) yard(this, P, c0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(nx, nz), i, L);
      if (this.q.detail && front && k === 0 && L > 3.4 && !named && nr?.d < 34 && f > .85) porch(this, P, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(nx, nz), i, L); if (this.q.detail && k === 0 && !front && !named && L > 4.6 && nr?.d < 26 && f > -.5 && (i * 13 + q) % 11 === 0) mural(P, a[0], a[1], b[0], b[1], nx, nz, i);
      const v1 = (h - y1) / 6.4, uu = mix(uc, .9), I = F.v(a[0], y1, a[1], nx, 0, nz, uu, off, 0, ul), J = F.v(b[0], y1, b[1], nx, 0, nz, uu, off + n, 0, ul), K = F.v(b[0], h, b[1], nx, 0, nz, uc, off + n, v1, ul), Q = F.v(a[0], h, a[1], nx, 0, nz, uc, off, v1, ul); F.i.push(I, J, K, I, K, Q);
    }
    const an = Math.atan2(-s, c), rc = rgb(['#a99f90', '#b8ad9c', '#9c8f80', '#a8604a'][R() * 4 | 0]), T = (u, v) => [x + u * c - v * s, z + u * s + v * c];
    if (this.map.rel && k === 0 && fl === 1 && area < 190 && R() < .62) { // village houses with a roof of baked tiles
      const tc = rgb(['#a8512f', '#94482c', '#b5633c', '#7f4a35'][R() * 4 | 0]), L = w >= d, rise = Math.min(w, d) * .62 + .35; P.box(x, h - .78, z, w * 2 + .9, rise, d * 2 + .9, tc, an, L ? .97 : .06, L ? .06 : .97, true); P.box(x, h - .78 + rise - .06, z, L ? w * 1.96 + .8 : .34, .16, L ? .34 : d * 1.96 + .8, mix(tc, .8), an); return;
    }
    const rf = h - .75; { const q = C.map((p) => P.v(p[0], rf, p[1], 0, 1, 0, rc)); P.i.push(q[0], q[2], q[1], q[0], q[3], q[2]); const pc = mix(col, .7); for (let e = 0; e < 4; e++) { const a = C[e], b = C[(e + 1) % 4]; P.quad([a[0], rf, a[1]], [b[0], rf, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], pc); } }
    if (area > 45) {
      if (R() < .6) { const [a, b] = T((R() - .5) * w, (R() - .5) * d); P.box(a, rf, b, 2.6, 2.3, 2.9, mix(col, .92), an); }
      const nt = area > 260 ? 3 : 1; for (let t = 0; t < nt; t++) if (R() < .75) { const [a, b] = T((R() - .5) * w * 1.4, (R() - .5) * d * 1.4), tc = rgb(['#1b1c1e', '#1b1c1e', '#e8e8e4', '#2d6fa8'][R() * 4 | 0]); P.box(a, rf, b, 1.1, .6, 1.1, rgb('#b0a797'), an); P.cyl(a, rf + .6, b, .56, 1.05, tc, 8, 'y', .56); P.cyl(a, rf + 1.65, b, .56, .22, tc, 8, 'y', .2); }
      if (k !== 1 && fl < 4 && R() < .35) for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const [a, b] = T(u * (w - .3), v * (d - .3)); P.box(a, rf, b, .28, .9, .28, rgb('#a59c8d'), an); }
    }
  }
  roadSeg(e, i, D, P, c, R, W) {
    const x0 = e.x[i], z0 = e.z[i], x1 = e.x[i + 1], z1 = e.z[i + 1], L = e.s[i + 1] - e.s[i]; if (L < .01) return; const dx = (x1 - x0) / L, dz = (z1 - z0) / L, w = e.w / 2, yo = YR[e.k] + this.level(e) * .0012, mod = !e.br && planned(this, (x0 + x1) / 2, (z0 + z1) / 2), kk = mod && e.k === 3 ? 2 : e.k;
    const J = (j) => { if (j <= 0 || j >= e.N - 1) return [j <= 0 ? dz : dz, -dx]; const a = Math.hypot(e.x[j] - e.x[j - 1], e.z[j] - e.z[j - 1]) || 1, b = Math.hypot(e.x[j + 1] - e.x[j], e.z[j + 1] - e.z[j]) || 1; let nx = (e.z[j] - e.z[j - 1]) / a + (e.z[j + 1] - e.z[j]) / b, nz = -(e.x[j] - e.x[j - 1]) / a - (e.x[j + 1] - e.x[j]) / b; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; const k = Math.min(1.8, 1 / Math.max(.4, nx * dz - nz * dx)); return [nx * k, nz * k]; };
    const n0 = J(i), n1 = J(i + 1), y0 = e.y[i] + yo, y1 = e.y[i + 1] + yo, lay = mod && e.k <= 3 && e.o ? 9 : mod ? 10 : e.k <= 3 ? (e.o ? 1 : 0) : e.k === 5 && this.concrete(e.x[0], e.z[0]) ? 7 : 2, cl0 = lay === 7 ? [.92, .88, .82] : [1, 1, 1], per = 8;
    const in0 = this.inner(e, i), in1 = this.inner(e, i + 1), strip = (o0, o1, ya, yb, la, t0 = 0, t1 = 1, pv = per, u0 = 1, u1 = 0, cl = cl0) => { const q = (t, o) => { if (o < .35 - w) o += in0 + (in1 - in0) * t; const n = [n0[0] + (n1[0] - n0[0]) * t, n0[1] + (n1[1] - n0[1]) * t]; return [x0 + (x1 - x0) * t + n[0] * o, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t + n[1] * o]; }; const a = q(t0, o0), b = q(t0, o1), d = q(t1, o1), f = q(t1, o0), s0 = (e.s[i] + L * t0) / pv, s1 = (e.s[i] + L * t1) / pv, V = (p, y, u, v) => D.v(p[0], p[1] + y, p[2], 0, 1, 0, cl, u, v, la); const A = V(a, ya, u0, s0), Bb = V(b, yb, u1, s0), Dd = V(d, yb, u1, s1), Ff = V(f, ya, u0, s1); D.i.push(A, Ff, Bb, Bb, Ff, Dd); };
    // offsets grow to the left of travel: o0 is the right edge, o1 the left
    strip(-w, w, 0, 0, lay);
    const e0 = this.nodes[e.a].e.length > 2, e1 = this.nodes[e.b].e.length > 2, cut = (gap) => { const a = e0 ? Math.max(0, gap - e.s[i]) : 0, b = e1 ? Math.max(0, gap - (e.len - e.s[i + 1])) : 0; return a + b >= L - .5 ? null : [a / L, 1 - b / L]; }, high = e.y[i] > .3 || e.y[i + 1] > .3;
    const town = this.town((x0 + x1) / 2, (z0 + z1) / 2); if (kk <= 2 && !high) {
      const g = cut(6.5), K = g && town ? Math.max(1, Math.ceil((g[1] - g[0]) * L / 9)) : 0; for (const s of e.o ? [1] : [1, -1]) for (let k = 0; k < K; k++) { // in short pieces, none where another road runs
        const t = [g[0] + (g[1] - g[0]) * k / K, g[0] + (g[1] - g[0]) * (k + 1) / K], m = (t[0] + t[1]) / 2 * L, X = x0 + dx * m + dz * s * (w + 1), Z = z0 + dz * m - dx * s * (w + 1); if (this.onRoad(e, X, Z)) continue; const a = s * (w + .1), b = s * (w + 2); s > 0 ? strip(a, b, .14, .14, 4, t[0], t[1], 2) : strip(b, a, .14, .14, 4, t[0], t[1], 2); s > 0 ? strip(a - .2, a, -.05, .14, 6, t[0], t[1], 6) : strip(a, a + .2, .14, -.05, 6, t[0], t[1], 6); if (mod && e.o) { const g = w + 2.7; strip(g, g + 2, .1, .1, 3, t[0], t[1], per, 1, 0, CYCLE); strip(g - .14, g, .105, .105, 3, t[0], t[1], per, 1, 0, EDGE); strip(g + 2, g + 2.14, .105, .105, 3, t[0], t[1], per, 1, 0, EDGE); } }
      if (e.o && e.k <= 1 && !mod && !this.twin(e, i, w, dx, dz)) { const m = cut(9); if (m) { strip(-w - .55, -w - .5, -.1, .32, 6, m[0], m[1], 6); strip(-w - .5, -w + .1, .32, .32, 6, m[0], m[1], 6); strip(-w + .1, -w + .15, .32, -.1, 6, m[0], m[1], 6); } }
      if (kk <= 2) for (const [on, end, dist] of [[e0, i === 0, 0], [e1, i === e.N - 2, 1]]) if (on && end && L > 14) { const nd = this.nodes[dist ? e.b : e.a]; if (nd.e.some((q) => q.k <= 3 && q !== e && Math.abs(this.dirAt(q, nd)[0] * dx + this.dirAt(q, nd)[1] * dz) < .6)) { const a = 7 / L, b = 10 / L; const t = dist ? [1 - b, 1 - a] : [a, b]; const sv = y0; strip(-w + .3, w - .3, .015, .015, 8, t[0], t[1], 8); } }
    }
    const every = (st, fn, ph = 0) => { for (let s = Math.ceil((e.s[i] - ph) / st) * st + ph; s < e.s[i + 1]; s += st) { const t = (s - e.s[i]) / L; fn(x0 + dx * L * t, z0 + dz * L * t, s, e.y[i] + (e.y[i + 1] - e.y[i]) * t); } }, ang = Math.atan2(dx, dz), Lx = dz, Lz = -dx;
    if (e.br) {
      const G = rgb('#b3aca0'), G2 = rgb('#8f887d'), a = [e.y[i], e.y[i + 1]], decks = Math.max(...a) > .25 ? [...this.near((x0 + x1) / 2, (z0 + z1) / 2, L / 2 + 12)].filter(([d]) => d !== e && d.br) : [];
      for (const s of [1, -1]) { const X = (t, o) => t ? [x1 + n1[0] * o, z1 + n1[1] * o] : [x0 + n0[0] * o, z0 + n0[1] * o]; const A = X(0, s * w), Bq = X(1, s * w), A2 = X(0, s * (w - .28)), B2 = X(1, s * (w - .28)), bot = a.map((y) => y < 3.2 ? -.1 : y - 1.1), tp = a.map((y) => y > .25 ? y + 1 : y + .1); const o = [Lx * s, 0, Lz * s], q = [-Lx * s, 0, -Lz * s];
        const f = (p, r, u, v, n, cc) => { const g = [P.v(p[0], u[0], p[1], ...n, cc), P.v(r[0], u[1], r[1], ...n, cc), P.v(r[0], v[1], r[1], ...n, cc), P.v(p[0], v[0], p[1], ...n, cc)]; P.i.push(g[0], g[1], g[2], g[0], g[2], g[3], g[0], g[2], g[1], g[0], g[3], g[2]); };
        // where two flyovers meet, no side wall may stand across the other one's roadway: such stretches are left out
        const inner = !(e0 && i < 1) && !(e1 && i > e.N - 3), n = decks.length ? Math.ceil(L / 3) : 1, mix = (p, r, t) => p.map((v, j) => v + (r[j] - v) * t);
        for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n, m = mix(A, Bq, (t0 + t1) / 2), my = a[0] + (a[1] - a[0]) * (t0 + t1) / 2; if (decks.some(([d, j]) => { const p = this.proj(d, j, m[0], m[1]); return p.d < d.w / 2 - .2 && Math.abs(p.y - my) < 1.4; })) continue; const b2 = [mix([bot[0]], [bot[1]], t0)[0], mix([bot[0]], [bot[1]], t1)[0]], tp2 = [mix([tp[0]], [tp[1]], t0)[0], mix([tp[0]], [tp[1]], t1)[0]], a3 = [mix([a[0]], [a[1]], t0)[0], mix([a[0]], [a[1]], t1)[0]]; f(mix(A, Bq, t0), mix(A, Bq, t1), b2, tp2, o, G); if (inner) f(mix(A2, B2, t0), mix(A2, B2, t1), a3, tp2, q, rgb('#d9d2c4')); } }
      const u = [[x0 - n0[0] * w, a[0] - 1.1, z0 - n0[1] * w], [x0 + n0[0] * w, a[0] - 1.1, z0 + n0[1] * w], [x1 + n1[0] * w, a[1] - 1.1, z1 + n1[1] * w], [x1 - n1[0] * w, a[1] - 1.1, z1 - n1[1] * w]]; if (Math.max(...a) > 3.2) P.quad(u[0], u[1], u[2], u[3], G2, [0, -1, 0]);
      every(26, (x, z, s, y) => { if (y > 3.6) { const under = this.nearest(x, z, 9, 5, 0); if (under && under.d < under.e.w / 2 + .3) return; P.box(x, 0, z, 1.3, y - 1.6, 1.7, G, ang); P.box(x, y - 1.8, z, e.w * .9, .7, 1.5, G2, ang); c.solids.push(this.solid(x, z, .95)); } });
      if (e.k <= 1) every(34, (x, z, s, y) => { if (y > 2 && e.o && !this.byGate(x, z)) this.place(c, 'lamp', x - Lx * (w - .1), z - Lz * (w - .1), ang, 1, y); });
      return;
    }
    if (mod && e.o && e.k <= 3) median(this, e, i, c, P, dx, dz, every);
    if (kk <= 2 && e.len > 30 && (town || mod)) every(36, (x, z, s) => { if (s < 10 || s > e.len - 10) return; let o = e.o && !mod ? -w - .25 : w + 1.5; if (o < 0 && this.onRoad(e, x + Lx * o, z + Lz * o, .1)) o = w + 1.5; const px = x + Lx * o, pz = z + Lz * o; if (this.onRoad(e, px, pz, .1) || this.hit(px, pz, .3) || this.byGate(px, pz) || this.inLot(px, pz, 1)) return; this.place(c, 'lamp', px, pz, ang); c.solids.push(this.solid(px, pz, .14)); }, 12);
    if (e.k >= 3 && !mod && e.len > 34) { let last = null; const o = w + .75; every(31, (x, z, s) => { const px = x + Lx * o, pz = z + Lz * o; if (s < 3 || s > e.len - 3 || this.onRoad(e, px, pz, .1) || this.hit(px, pz, .2) || this.byGate(px, pz) || this.inLot(px, pz, 1) || this.inWater(px, pz)) { last = null; return; } this.place(c, 'pole', px, pz, ang); c.solids.push(this.solid(px, pz, .14)); if (last && Math.hypot(last[0] - px, last[1] - pz) < 36) for (const [q, hh] of [[-.65, 7.2], [0, 7.2], [.65, 7.2], [-.4, 6.4]]) { const ax = last[0] + Lx * q, az = last[1] + Lz * q, bx = px + Lx * q, bz = pz + Lz * q; for (let k = 0; k < 5; k++) { const a = k / 5, b = (k + 1) / 5; W.push(ax + (bx - ax) * a, hh - 3 * a * (1 - a), az + (bz - az) * a, ax + (bx - ax) * b, hh - 3 * b * (1 - b), az + (bz - az) * b); } } last = [px, pz]; }, 6); }
    if (!mod && e.len > 40 && e.k <= 3) roadside(this, e, c, P, dx, dz, every, town);
    if (!mod && e.o && e.k <= 3 && town) median(this, e, i, c, P, dx, dz, every);
    if (!mod && e.len > 50 && e.k <= 4) avenue(this, e, c, P, dx, dz, every, town);
    // parked vehicles, carts, cows
    if (e.k >= 3 || !e.o) every(23, (x, z, s) => { const r = R(); if (s < 9 || s > e.len - 9 || r > .5) return; const sd = R() < .5 ? 1 : -1, t = ['bike', 'bike', 'car', 'auto', 'bike', 'suv', 'car'][R() * 7 | 0], hw = M.SPEC[t].hw, o = e.k <= 3 ? w + (e.k <= 2 ? 1 : .7) : w + hw * .85, px = x + Lx * o * sd, pz = z + Lz * o * sd; if (e.w < 5 && t !== 'bike') return; if (this.hit(px, pz, hw + .15) || this.inWater(px, pz) || this.onRoad(e, px, pz, hw)) return; const cs = M.SPEC[t].cols, a = t === 'bike' ? ang + 1.2 * sd : ang + (sd < 0 ? Math.PI : 0); const it = this.place(c, t, px, pz, a, 1, 0, cs[R() * cs.length | 0]); it.solid = this.solid(px, pz, hw * .95); c.solids.push(it.solid); });
    if (e.k <= 4) every(74, (x, z, s) => { if (s < 14 || s > e.len - 14 || R() > .5) return; const o = w + (mod ? 6 : e.k <= 2 ? 3 : 1.7), px = x + Lx * o, pz = z + Lz * o; if (this.free(px, pz, .9, .6)) { const i = this.place(c, 'thela', px, pz, ang); c.solids.push(i.solid = this.solid(px, pz, .8)); } }, 20);
    if (e.k >= 2) every(170, (x, z, s) => { if (s < 12 || s > e.len - 12 || R() > .5) return; const o = (R() < .5 ? -1 : 1) * (e.w < 7 ? e.w / 2 + .5 + R() * .6 : e.w * (.48 + R() * .14)), px = x + Lx * o, pz = z + Lz * o; if (this.hit(px, pz, .5)) return; this.place(c, 'cow', px, pz, R() * 6.3); c.solids.push(this.solid(px, pz, .75, 'cow')); }, 70);
  }
  /** In the districts footpaths and street lamps end where the houses end. */
  town(x, z) { const m = this.map; if (!m.rel) return true; const i = Math.floor((x + m.hx) / m.ch), j = Math.floor((z + m.hz) / m.ch), k = j * m.nx + i; return i >= 0 && j >= 0 && i < m.nx && j < m.nz && this.start[k + 1] - this.start[k] > 42; }
  /** Does (x, z) lie on a road on the ground? For something beside road e: closer than `m` to any other road, or on e itself where it bends round. */
  onRoad(e, x, z, m = .4) { for (const [q, j] of this.near(x, z, 2)) if (!q.br && this.proj(q, j, x, z).d < q.w / 2 + (q === e ? .1 : m)) return true; return false; }
  /** Two carriageways that nearly touch share one divider: the one with the lower number builds it. */
  twin(e, i, w, dx, dz) { const o = -w - .2, x = (e.x[i] + e.x[i + 1]) / 2 + dz * o, z = (e.z[i] + e.z[i + 1]) / 2 - dx * o; for (const [q, j] of this.near(x, z, 2)) if (q.id < e.id && q.o && q.k <= 1 && !q.br) { const p = this.proj(q, j, x, z); if (p.d < q.w / 2 + .9 && p.dx * dx + p.dz * dz < -.7) return true; } return false; }
  /** Roads of one kind that cover each other, at a crossing or side by side, lie on different levels, a hair apart. Otherwise they would flicker. */
  level(e) { if (e.lv !== undefined) return e.lv; const on = new Set(); for (let i = 0; i + 1 < e.N; i++) { const L = e.s[i + 1] - e.s[i], n = Math.ceil(L / 12) || 1; for (let k = 0; k <= n; k++) { const x = e.x[i] + (e.x[i + 1] - e.x[i]) * k / n, z = e.z[i] + (e.z[i + 1] - e.z[i]) * k / n; for (const [q, j] of this.near(x, z, e.w)) if (q !== e && q.k === e.k && q.lv !== undefined && !on.has(q.lv) && this.proj(q, j, x, z).d < (q.w + e.w) / 2 + 1) on.add(q.lv); } } let l = 0; while (l < 5 && on.has(l)) l++; return e.lv = l; }
  /** The same for the discs in the middle of junctions that stand close together. */
  discLevel(q) { if (q.lv !== undefined) return q.lv; const on = new Set(); for (const [e] of this.near(q.x, q.z, 24)) for (const n of [this.nodes[e.a], this.nodes[e.b]]) if (n !== q && n.lv !== undefined && Math.hypot(n.x - q.x, n.z - q.z) < 24) on.add(n.lv); let l = 0; while (l < 3 && on.has(l)) l++; return q.lv = l; }
  /** Two carriageways drawn wider than the map has them apart meet in the middle: so much is taken off the inner side of road e at its point j. */
  inner(e, j) {
    if (!e.o || e.br) return 0; const l = e.inn ||= []; if (l[j] !== undefined) return l[j]; const x = e.x[j], z = e.z[j], a = Math.max(0, j - 1), b = Math.min(e.N - 1, j + 1), L = Math.hypot(e.x[b] - e.x[a], e.z[b] - e.z[a]) || 1, dx = (e.x[b] - e.x[a]) / L, dz = (e.z[b] - e.z[a]) / L; let m = e.w / 2;
    for (const [q, i] of this.near(x, z, e.w)) { if (q === e || !q.o || q.br) continue; const p = this.proj(q, i, x, z), o = (p.x - x) * dz - (p.z - z) * dx; if (p.dx * dx + p.dz * dz < -.85 && o < -1 && Math.abs((p.x - x) * dx + (p.z - z) * dz) < 1.5) m = Math.min(m, p.d * e.w / (e.w + q.w)); } return l[j] = e.w / 2 - Math.max(m, e.w * .2);
  }
  dirAt(e, n) { const a = this.nodes[e.a] === n; const i = a ? 0 : e.N - 1, j = a ? 1 : e.N - 2, dx = e.x[j] - e.x[i], dz = e.z[j] - e.z[i], l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l]; }
  /** Whole neighbourhoods have concrete lanes, others asphalt. A guess, not map data. */
  concrete(x, z) { const s = Math.sin(Math.floor(x / 420) * 12.9 + Math.floor(z / 420) * 78.2) * 43758.5; return s - Math.floor(s) < .4; }
  junction(q, D) {
    if (q.e.length < 3) return; const s = q.e.slice().sort((a, b) => a.k - b.k); if (s[2].k > s[0].k + 1 && s[2].k > 3 || s[0].br) return; if (q.e.some((e) => e.br)) return;
    const r = s[Math.min(2, s.length - 1)].w * .52, y = YR[s[0].k] + .007 + this.discLevel(q) * .0009, ly = s[0].k === 5 ? (this.concrete(s[0].x[0], s[0].z[0]) ? 7 : 2) : 3, cc = ly === 7 ? [.92, .88, .82] : [1, 1, 1], m = D.v(q.x, y, q.z, 0, 1, 0, cc, .5, .5, ly), ring = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * 6.2832; ring.push(D.v(q.x + Math.sin(a) * r, y, q.z + Math.cos(a) * r, 0, 1, 0, cc, .5 + Math.sin(a) * .3, .5 + Math.cos(a) * .3, ly)); } for (let k = 0; k < 12; k++) D.i.push(m, ring[k], ring[k + 1]);
  }
  /** Fields on open land outside the city, as in December: wheat and gram, mustard in flower, paddy stubble with haystacks, ploughed soil. Made up, not map data. */
  fields(c, wx, wz, H, P, skip) {
    if (this.places.some((p) => ['bsp', 'airport', 'bilair', 'jdair', 'amair', 'iim', 'safari', 'stadium'].includes(p.id) && Math.hypot(p.x - wx, p.z - wz) < 1300)) return null; const B = 800, hash = (a, b) => { const s = Math.sin(a * 12.9 + b * 78.2 + 3) * 43758.5; return s - Math.floor(s); }, bx = Math.floor(wx / B), bz = Math.floor(wz / B); const ox = (bx + .5) * B, oz = (bz + .5) * B, a = hash(bz, bx) * 1.5, C = Math.cos(a), S = Math.sin(a), PW = 27, PD = 19, A = { p: [], n: [], c: [], uv: [], i: [] }, all = [], BUND = rgb('#8f7a55'), HAY = rgb('#d9b45a');
    const lx = (wx - ox) * C - (wz - oz) * S, lz = (wx - ox) * S + (wz - oz) * C, r = H * 1.42; for (let i = Math.floor((lx - r) / PW); i * PW < lx + r; i++) for (let j = Math.floor((lz - r) / PD); j * PD < lz + r; j++) {
      const u = i * PW, v = j * PD, x = ox + u * C + v * S, z = oz - u * S + v * C; if (Math.abs(x - wx) > H || Math.abs(z - wz) > H || Math.abs(x - ox) > B / 2 - 17 || Math.abs(z - oz) > B / 2 - 17) continue; const w = PW / 2 - .5, d = PD / 2 - .5, at = (p, q) => [x + p * C + q * S, z - p * S + q * C]; if (!this.free(x, z, 15, 15) || [[0, 0], [-w, -d], [w, -d], [w, d], [-w, d], [0, d], [0, -d], [w, 0], [-w, 0]].some(([p, q]) => { const [X, Z] = at(p, q); return this.inWater(X, Z) || skip(X, Z); })) continue;
      const k = hash(i + bx * 7, j + bz * 13), [col, h] = k < .3 ? [[.95, 1.08, .8], .34] : k < .42 ? [[3, 1.75, .4], .55] : k < .82 ? [[2.9, 1.5, 1.7], .07] : [[1.5, .66, 1], .06], q = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([p, e]) => at(p, e)), b = A.p.length / 3; for (const [X, Z] of q) { A.p.push(X, h, Z); A.n.push(0, 1, 0); A.c.push(...col); A.uv.push(X / 9, Z / 9); } A.i.push(b, b + 2, b + 1, b, b + 3, b + 2);
      if (h > .1) for (let e = 0; e < 4; e++) { const [m, n] = [q[e], q[(e + 1) % 4]]; P.quad([n[0], 0, n[1]], [m[0], 0, m[1]], [m[0], h, m[1]], [n[0], h, n[1]], k < .3 ? rgb('#5f7a35') : rgb('#8a8a2a')); }
      { const [X, Z] = at(0, -PD / 2), [Y, V] = at(-PW / 2, 0); P.box(X, 0, Z, PW + .5, .3, .7, BUND, a, .99, .5); P.box(Y, 0, V, .7, .3, PD, BUND, a, .5, .99); }
      const e = hash(j + 5, i + bx); if (k >= .42 && k < .82 && e < .16) { const [X, Z] = at((e * 50 % 1 - .5) * w, d * .4); P.cyl(X, 0, Z, 1.9, 1.7, HAY, 10, 'y', 2.2); P.cyl(X, 1.7, Z, 2.35, 1.5, rgb('#c9a24a'), 10, 'y', .15); c.solids.push(this.solid(X, Z, 2.1)); } else if (k < .42 && e < .12) { const [X, Z] = at(w * .3, 0), I = rgb('#6b4a2a'); P.box(X, 0, Z, .09, 1.9, .09, I, a); P.box(X, 1.35, Z, 1.7, .08, .08, I, a); P.box(X, .85, Z, .55, .65, .2, rgb(e < .06 ? '#b03a2a' : '#2f5f9a'), a, 1.2, 1); P.ball(X, 1.86, Z, .2, .22, .2, rgb('#2a2624'), rgb('#2a2624'), 7, 5); }
      all.push([x, z, a, k >= .42 && k < .82 && e >= .16]); }
    if (!all.length) return null; c.plots = all; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(A.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(A.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(A.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(A.uv, 2)); g.setIndex(A.i); g.computeBoundingSphere(); const o = new THREE.Mesh(g, this.grassMat); o.receiveShadow = true; this.group.add(o); c.meshes.push(o);
    return (x, z) => all.some(([X, Z]) => { const p = (x - X) * C - (z - Z) * S, q = (x - X) * S + (z - Z) * C; return Math.abs(p) < PW / 2 && Math.abs(q) < PD / 2; });
  }
  /** The planned city is green everywhere. Lies just over the ground, under parks, water and roads. */
  lawn(c, x, z, H) { const g = new THREE.PlaneGeometry(H * 2, H * 2, 4, 4).rotateX(-Math.PI / 2).translate(x, .022, z), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 9, p.getZ(i) / 9); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3).fill(.95), 3)); g.computeBoundingSphere(); const o = new THREE.Mesh(g, this.grassMat); o.receiveShadow = true; this.group.add(o); c.meshes.push(o); }
  /** How much of a 200 m square lies under trees, 0 to 9, seen by satellite; -1 where the map does not say. */
  woodAt(x, z) { const m = this.map; if (!m.wood) return -1; const i = Math.floor((x + m.hx) / m.ch), j = Math.floor((z + m.hz) / m.ch); return i >= 0 && j >= 0 && i < m.nx && j < m.nz ? +m.wood[j * m.nx + i] : 0; }
  nature(c, wx, wz, H, R, open) {
    const gs = [...new Set([-1, 1].flatMap((i) => [-1, 1].flatMap((j) => this.greenAt(wx + i * H, wz + j * H))))].sort((a, b) => a.k - b.k);
    const rails = this.map.rail.filter((f) => { let a = 1e9, b = -1e9, d = 1e9, e = -1e9; for (let i = 0; i < f.length; i += 2) { a = Math.min(a, f[i]); b = Math.max(b, f[i]); d = Math.min(d, f[i + 1]); e = Math.max(e, f[i + 1]); } return a / 5 < wx + H + 6 && b / 5 > wx - H - 6 && d / 5 < wz + H + 6 && e / 5 > wz - H - 6; }), nearRail = (x, z) => rails.some((f) => { for (let i = 0; i < f.length - 2; i += 2) { const ax = f[i] / 5, az = f[i + 1] / 5, dx = f[i + 2] / 5 - ax, dz = f[i + 3] / 5 - az, L = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L)); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < 5) return true; } return false; });
    const near = this.shops.all.filter((p) => Math.abs(p.x - wx) < H + 9 && Math.abs(p.z - wz) < H + 9), byShop = (x, z) => this.inLot(x, z, 1) || this.places.some((p) => p.kind && Math.hypot((p.x + p.rx) / 2 - x, (p.z + p.rz) / 2 - z) < (p.kind === 'big' ? 26 : 10)) || this.places.some((p) => p.kind === 'big' && Math.hypot(p.x - x, p.z - z) < 28) || near.some((p) => Math.hypot(p.x + Math.sin(p.a) * 5 - x, p.z + Math.cos(p.a) * 5 - z) < 7); // keep the old shops' signs in view
    const wood = this.woodAt(wx, wz), deep = this.forest?.(wx, wz), N = Math.round(this.q.trees * (deep ? 1.5 : wood < 0 ? 1 : .55 + wood * .2)); const city = planned(this, wx, wz); if (city) this.lawn(c, wx, wz, H); const crop = (open && !city && wood < 4 && this.fields(c, wx, wz, H, open, (x, z) => nearRail(x, z) || byShop(x, z) || gs.some((g) => World.pip(g.r, x, z)))) || (() => false);
    for (let k = 0; k < N; k++) { const x = wx + (R() - .5) * 2 * H, z = wz + (R() - .5) * 2 * H, g = gs.find((q) => World.pip(q.r, x, z)), r = R(); if (g ? g.k === 1 || g.k === 3 || (g.k === 2 && r > .5) : r > (wood > 3 || deep ? .95 : .62)) continue; if (!this.free(x, z, 1.5, .9) || nearRail(x, z) || byShop(x, z) || (k % 4 && crop(x, z)) || this.paved(x, z, c)) continue; const t = R(), kind = t < .45 ? 't0' : t < .8 ? 't1' : t < .9 ? 't2' : 't3'; this.place(c, kind, x, z, R() * 6.3, .75 + R() * .6); c.solids.push(this.solid(x, z, .22)); }
    for (let k = 0; k < this.q.trees; k++) { const x = wx + (R() - .5) * 2 * H, z = wz + (R() - .5) * 2 * H, s = .6 + R() * .8; if (!gs.some((q) => q.k === 3 && World.pip(q.r, x, z)) && this.free(x, z, .7, .5) && !nearRail(x, z) && !byShop(x, z) && !crop(x, z) && !this.paved(x, z, c)) this.place(c, 'bush', x, z, R() * 6.3, s); }
  }

  // ----- landmarks. Positions are real; the models are simple sketches of the real thing. -----
  landmarks() {
    const g = this.reg, hub = g.places[0]; this.places = [...g.places, ...g.more.map((p) => [...p.slice(0, 5), '', '', '', '', '', 1]), ...g.shops, ...g.local.map(([id, hi, en, , , tag, bg, fg, kind, sign]) => [id, hi, en, hub[3], hub[4], '', bg, fg, kind, tag, 0, sign]), ...g.big.map(([id, hi, en, lon, lat]) => [id, hi, en, lon, lat, '', '', '', 'big', 'big'])].map(([id, hi, en, lon, lat, old, bg, fg, kind, tag, more, sign]) => { let [x, z] = this.at(lon, lat); const n = this.dry(x, z, 120, id === 'gol' ? 9 : 4) || this.nearest(x, z, 200) || this.nearest(x, z, 500) || this.nearest(x, z, 1500) || this.nearest(x, z, 4000); if (this.map.rel && (!kind || kind === 'big') && n.d > 70) { x = n.x + (x - n.x) / n.d * 12; z = n.z + (z - n.z) / n.d * 12; } /* a village's point in the data can lie in its fields */ return { id, hi, en, old, tag, bg, fg, kind, more, sign, x, z, rx: n.x, rz: n.z, dx: n.dx, dz: n.dz, w: n.e.w, e: n.e, y: n.y }; });
    const P = Object.fromEntries(this.places.map((p) => [p.id, p])); for (const b of g.big) { P[b[0]].side = b[5]; P[b[0]].along = b[6]; } this.hub = P[g.hub]; this.stars = [];
    if (g.id === 'raipur') this.raipur(P); this.boards(P); this.oldShops(); this.sites = new Sites(this, P);
  }
  raipur(P) {
    const m = new MB(), LOCAL = this.reg.local, W = rgb('#efe9dc'), S = rgb('#b9ab95'), Gd = rgb('#c79a3a'), Rd = rgb('#a4452c'), G = rgb('#5f8a34');
    const isl = (x, z, r) => { m.cyl(x, 0, z, r, .34, rgb('#e6d9bd'), 24); m.cyl(x, .34, z, r - .35, .1, G, 24); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; m.ball(x + Math.sin(a) * (r - 1), .6, z + Math.cos(a) * (r - 1), .45, .4, .45, rgb(k % 2 ? '#d8436a' : '#f0b52e'), G, 6, 4); } this.solid(x, z, r); };
    // Gole Chowk, DD Nagar and Jaistambh Chowk are real roundabouts in the map.
    const mid = (es) => { const p = es.flatMap((e) => [...e.x].map((v, i) => [v, e.z[i]])); const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]); return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2]; };
    { // As described by a resident: a round platform about 3 m across and 1 m high with grass, and a bust of Deendayal Upadhyaya down to the shoulders.
      const [x, z] = mid(this.edges.filter((e) => e.n === 'Goal chowk')); P.gol.x = x; P.gol.z = z; for (const [id, , , ox, oz] of LOCAL) { P[id].x = P[id].rx = x + ox; P[id].z = P[id].rz = z + oz; } const Bz = rgb('#8f6a3a'), Bd = rgb('#54391c'), Cr = rgb('#efe6d2'), Wt = rgb('#d9cfbb');
      m.cyl(x, 0, z, 10.8, .13, rgb('#8c8780'), 40); m.cyl(x, .13, z, 2.6, .06, rgb('#b5654a'), 28); m.cyl(x, 0, z, 1.62, .94, Cr, 32); m.cyl(x, .94, z, 1.7, .1, Rd, 32); m.cyl(x, 1.04, z, 1.5, .05, rgb('#6f9a3a'), 32);
      const g = rng(77); for (let k = 0; k < 150; k++) { const a = g() * 6.283, r = .5 + Math.sqrt(g()) * .95, px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r, b = g() * 6.28, h = .1 + g() * .1, c = rgb(['#5f8a30', '#7ba53f', '#88b04a'][k % 3]), s1 = Math.sin(b) * .04, c1 = Math.cos(b) * .04; if (r > 1.45) continue; for (const f of [1, -1]) m.quad([px - s1 * f, 1.08, pz - c1 * f], [px + s1 * f, 1.08, pz + c1 * f], [px + s1 * f * .2, 1.08 + h, pz], [px - s1 * f * .2, 1.08 + h, pz], c, [0, 1, 0]); }
      m.box(x, 1.05, z, .92, .16, .92, Wt); m.box(x, 1.21, z, .72, 1.25, .72, Cr, 0, .92, .92); m.box(x, 2.46, z, .86, .12, .86, Wt);
      // the bust, facing the main approach
      const e = this.edges.filter((q) => q.n === 'Goal chowk')[0], a0 = Math.atan2(e.x[0] - x, e.z[0] - z), A = Math.cos(a0), S0 = Math.sin(a0), q = new MB(), o = (n, y, d, rx, ry, rz, c = Bz, c2 = Bz) => q.ball(n, y, d, rx, ry, rz, c, c2, 14, 10);
      q.loft([[-.2, [[.2, 2.6], [.33, 2.78], [.27, 2.98], [.08, 3.06]]], [-.1, [[.3, 2.58], [.45, 2.78], [.36, 3.03], [.1, 3.14]]], [.06, [[.3, 2.58], [.45, 2.78], [.35, 3.02], [.1, 3.12]]], [.2, [[.2, 2.6], [.32, 2.76], [.22, 2.94], [.06, 3.0]]]], Bz);
      q.cyl(0, 3.0, 0, .115, .2, Bz, 12, 'y', .1); o(0, 3.36, 0, .165, .225, .19, Bz, Bd); o(0, 3.24, .06, .125, .12, .12); o(0, 3.5, -.03, .172, .11, .185, Bd, Bd); o(0, 3.335, .185, .026, .05, .032); for (const s of [-1, 1]) { o(s * .165, 3.35, -.01, .022, .05, .035); q.box(s * .068, 3.375, .172, .085, .058, .02, Bd); q.box(s * .068, 3.383, .177, .062, .04, .02, rgb('#b98f56')); q.box(s * .13, 3.4, .1, .012, .014, .17, Bd); } q.box(0, 3.4, .186, .05, .012, .012, Bd); o(0, 3.268, .172, .062, .02, .025, Bd, Bd); q.box(0, 3.222, .165, .06, .012, .02, Bd); q.box(0, 2.72, .2, .02, .3, .02, Bd); for (const s of [-1, 1]) q.box(s * .07, 3.02, .13, .1, .05, .06, Bd, s * .5);
      const st = m.p.length / 3; for (let k = 0; k < q.p.length; k += 3) { const X = q.p[k], Z = q.p[k + 2], N = q.n[k], O = q.n[k + 2]; m.p.push(x + X * A + Z * S0, q.p[k + 1], z - X * S0 + Z * A); m.n.push(N * A + O * S0, q.n[k + 1], -N * S0 + O * A); m.c.push(q.c[k], q.c[k + 1], q.c[k + 2]); } for (const t of q.i) m.i.push(t + st); this.solid(x, z, 1.7); this.golBoard = { x: x + S0 * .368, z: z + A * .368, a: a0 };
      for (let k = 0; k < 4; k++) { const a = a0 + .785 + k * 1.571, px = x + Math.sin(a) * 9.6, pz = z + Math.cos(a) * 9.6; m.cyl(px, 0, pz, .07, 5.2, rgb('#3c4448'), 7); m.ball(px, 5.35, pz, .24, .24, .24, rgb('#fff2c4'), rgb('#fff2c4'), 8, 6); this.solid(px, pz, .15); } }
    { const [x, z] = mid(this.edges.filter((q) => q.n === 'Jaistambh Chowk')); P.jai.x = x; P.jai.z = z; this.solid(x, z, 5.5); }
    // Clock tower: beside the junction, on the nearest free ground.
    const spot = (p, rad, far = 60) => { for (let r = 6; r < far; r += 2) for (let k = 0; k < 20; k++) { const a = k / 20 * 6.283, x = p.x + Math.sin(a) * r, z = p.z + Math.cos(a) * r; if (this.free(x, z, rad, rad + 1.5)) return [x, z]; } return [p.x, p.z]; };
    { const [x, z] = spot(P.ghadi, 2.4); P.ghadi.tower = [x, z]; this.solid(x, z, 2.5); }
    { const p = P.tanki, x = p.x, z = p.z, cc = rgb('#d9d2c2'); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; m.cyl(x + Math.sin(a) * 5, 0, z + Math.cos(a) * 5, .35, 15, cc, 6); } for (const y of [5, 10]) m.cyl(x, y, z, 5.3, .4, S, 16); m.cyl(x, 15, z, 5.4, 1.6, cc, 20, 'y', 7.4); m.cyl(x, 16.6, z, 7.4, 4.2, rgb('#e8e2d2'), 20); m.cyl(x, 18, z, 7.44, .9, rgb('#2f7fb8'), 20); m.cyl(x, 20.8, z, 7.6, 1.6, cc, 20, 'y', 1); this.solid(x, z, 5.6); }
    { // Station front, turned to face the station road
      const p = P.station, L = [p.dz, -p.dx], s = ((p.x - p.rx) * L[0] + (p.z - p.rz) * L[1]) > 0 ? 1 : -1; this.stationAt = [p.x, p.z]; }
    { // NIT gate, over the approach road
      const [gx, gz] = this.at(81.60375, 21.24815), [sp, ty] = spot({ x: gx, z: gz }, 1, 40), r = P.nit, a = Math.atan2(r.dx, r.dz); const lx = r.dz, lz = -r.dx, s = ((gx - r.rx) * lx + (gz - r.rz) * lz) >= 0 ? 1 : -1; const o = r.w / 2 + 6, x = r.rx + lx * s * o, z = r.rz + lz * s * o; for (const k of [-1, 1]) { const px = x + r.dx * 6 * k, pz = z + r.dz * 6 * k; m.box(px, 0, pz, 1.4, 6.4, 1.4, rgb('#b5563a'), a); this.solid(px, pz, 1); } m.box(x, 6.4, z, 1.6, 1.7, 14.6, rgb('#f1e6cc'), a); this.nitBoard = { x, z, a: a + Math.PI / 2, o: s }; }
    this.addPlain(m, true);
    // Telibandha flag, on the bank next to Marine Drive
    { const p = P.marine, l = this.water.filter((w) => w.n === 'Telibandha Talab')[0]; let b = null; const r = l.r[0]; for (let i = 0; i < r.length; i += 2) { const d = Math.hypot(r[i] - p.x, r[i + 1] - p.z); if (!b || d < b[0]) b = [d, r[i], r[i + 1]]; } const cx = (l.x0 + l.x1) / 2, cz = (l.z0 + l.z1) / 2, k = Math.hypot(cx - b[1], cz - b[2]), x = b[1] + (cx - b[1]) / k * 7, z = b[2] + (cz - b[2]) / k * 7, q = new MB(); q.cyl(x, 0, z, 5, 1.1, W, 20); q.cyl(x, 1.1, z, .75, 81, rgb('#dfe3e5'), 10, 'y', .3); this.addPlain(q, true); this.solid(x, z, 5);
      const tex = ctex(canvas(384, 256, (c) => { c.fillStyle = '#ff9933'; c.fillRect(0, 0, 384, 86); c.fillStyle = '#fff'; c.fillRect(0, 85, 384, 86); c.fillStyle = '#138808'; c.fillRect(0, 171, 384, 85); c.strokeStyle = '#000080'; c.lineWidth = 4; c.beginPath(); c.arc(192, 128, 36, 0, 7); c.stroke(); c.lineWidth = 1.6; for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; c.beginPath(); c.moveTo(192, 128); c.lineTo(192 + Math.sin(a) * 35, 128 + Math.cos(a) * 35); c.stroke(); } })), g = new THREE.PlaneGeometry(32, 21.3, 24, 8).translate(16, 0, 0), mt = new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide }); mt.onBeforeCompile = (s) => { s.uniforms.time = U.time; s.vertexShader = 'uniform float time;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position; float k = position.x / 32.; transformed.z += sin(position.x * .42 - time * 3.2) * 1.7 * k + sin(position.x * .19 + position.y * .2 - time * 2.) * 1.3 * k; transformed.y -= k * k * 1.6;'); }; const f = this.flag = new THREE.Mesh(g, mt); f.position.set(x, 70.5, z); f.rotation.y = .5; f.frustumCulled = false; this.scene.add(f); P.marine.flag = [x, z]; }
  }
  /** Signs, awnings and a gold star over the old shops, on the building that stands there. */
  oldShops() {
    const L = this.places.filter((p) => p.kind && p.kind !== 'big'); if (!L.length) return; /* shops only in Raipur so far */ const m = new MB(), B = new MB(), R = rng(5), St = rgb('#6c7378'), p = [], uv = [], ix = [];
    const cv = canvas(1024, 1024, (x) => { x.textAlign = 'center'; x.textBaseline = 'middle'; L.forEach((q, i) => { const b = i * 97; x.fillStyle = q.bg; x.fillRect(0, b, 1024, 97); x.strokeStyle = q.fg; x.lineWidth = 6; x.strokeRect(9, b + 7, 1006, 83); x.fillStyle = q.fg; const nm = q.sign || q.hi; let s = 64; do { x.font = `700 ${s--}px ${FONT}`; } while (x.measureText(nm).width > 650); x.fillText(nm, 360, b + 53); x.fillRect(716, b + 18, 4, 61); s = 44; do { x.font = `700 ${s--}px ${FONT}`; } while (x.measureText(q.old || q.tag).width > 250); x.fillText(q.old || q.tag, 866, b + 51); }); x.fillStyle = '#efe6d2'; x.fillRect(0, 880, 1024, 144); x.fillStyle = '#3a2a1c'; x.font = `700 72px ${FONT}`; x.fillText('पं. दीनदयाल उपाध्याय', 512, 958); });
    const quad = (x, y, z, w, h, a, v0, vh) => { const c = Math.cos(a), s = Math.sin(a), b = p.length / 3; for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(x + c * u * w / 2, y + v * h, z - s * u * w / 2); uv.push((u + 1) / 2, 1 - (v0 + (1 - v) * vh) / 1024); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    L.forEach((q, i) => {
      const n = this.dry(q.x, q.z, 60, 5) || q, dx = q.x - n.x, dz = q.z - n.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d; q.rx = n.x; q.rz = n.z; if (n.e) { q.e = n.e; q.dx = n.dx; q.dz = n.dz; q.w = n.e.w; }
      let t = q.w / 2 + .6, hit = null; for (; t < d + 14; t += .25) { hit = this.hit(n.x + ux * t, n.z + uz * t, .1); if (hit) break; } let nx = -ux, nz = -uz, fx = n.x + ux * t, fz = n.z + uz * t;
      if (hit) { nx = hit[0]; nz = hit[1]; fx += nx * hit[2]; fz += nz * hit[2]; } else if (q.kind === 'class') { q.front = [q.x, q.z, Math.atan2(nx, nz)]; return; } // Sites builds the coaching centre
      else { fx = q.x; fz = q.z; const D = 2.5; m.box(q.x - nx * D, 0, q.z - nz * D, 7, 4.6, D * 2, rgb('#e9dcc0'), Math.atan2(nx, nz)); this.solid(q.x - nx * D, q.z - nz * D, 2.6); }
      const a = Math.atan2(nx, nz), tx = Math.cos(a), tz = -Math.sin(a), at = (u, o) => [fx + tx * u + nx * o, fz + tz * u + nz * o], out = q.kind === 'bank' ? 1.2 : 0, [bx, bz] = at(0, .32 + out / 2); q.x = fx; q.z = fz; // the bank's sign is the front of an entrance roof, clear of the balcony
      m.box(bx, 3.0, bz, 7.5, 1.15, .3 + out, rgb(q.bg), a, 1, 1, true); const [sx, sz] = at(0, .48 + out); quad(sx, 3.05, sz, 7.4, .9 * 1.17, a, i * 97, 97);
      if (q.kind === 'bank') { const Gl = rgb('#1c2a33'), Fr = rgb('#c9cdd0'); for (const u of [-2.4, 0, 2.4]) { const [x, z] = at(u, .06); m.box(x, .35, z, 2.2, 2.45, .1, Fr, a); const [x2, z2] = at(u, .1); m.box(x2, .45, z2, 2.0, 2.25, .1, Gl, a); } const [x, z] = at(0, .9); m.box(x, 0, z, 3, .18, 1.6, rgb('#b9b2a4'), a); }
      else for (let k = 0; k < 9; k++) { const u0 = -3.6 + k * .8, c = k % 2 ? rgb('#fff6e0') : rgb(q.kind === 'gold' ? '#8a1c2c' : '#c8402f'), A = at(u0, .1), E = at(u0 + .8, .1), F = at(u0 + .8, 1.7), G = at(u0, 1.7); m.quad([A[0], 2.95, A[1]], [G[0], 2.5, G[1]], [F[0], 2.5, F[1]], [E[0], 2.95, E[1]], c, [nx * .3, .95, nz * .3]); m.quad([E[0], 2.95, E[1]], [F[0], 2.5, F[1]], [G[0], 2.5, G[1]], [A[0], 2.95, A[1]], c.map((v) => v * .5), [0, -1, 0]); }
      if (q.kind !== 'bank') { const [x, z] = at(-1.1, .75); m.box(x, 0, z, 4, .95, .7, rgb('#8a5a34'), a); m.box(x, .95, z, 4.1, .06, .8, rgb('#d9d2c4'), a); const C = { sweet: ['#f0a52a', '#e9e2d0', '#d9742a', '#c9b04a'], food: ['#e8b53a', '#c9542a', '#efe6d0', '#8fae49'], book: ['#c0392b', '#2f6fae', '#2e8b57', '#e0a21c'], gold: ['#ffcf4a', '#ffdf7a', '#e8b030', '#fff0b0'] }[q.kind].map(rgb); for (let k = 0; k < 9; k++) { const [ox, oz] = at(-2.9 + k * .44, .75); if (q.kind === 'book') for (let j = 0; j < 4; j++) m.box(ox, 1.01 + j * .07, oz, .3, .06, .4, C[(k + j) % 4], a + (R() - .5) * .3); else for (let j = 0; j < 3; j++) for (let f = 0; f < 3 - j; f++) m.ball(ox + (f - (2 - j) / 2) * .13 * tx, 1.08 + j * .11, oz + (f - (2 - j) / 2) * .13 * tz, .075, .065, .075, C[k % 4], C[k % 4], 6, 4); } }
      if (!q.old) return; const star = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? .42 : 1, b = k / 10 * 6.283; star[k ? 'lineTo' : 'moveTo'](Math.sin(b) * r, Math.cos(b) * r); } if (!this.starG) { this.starG = new THREE.ExtrudeGeometry(star, { depth: .24, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 1 }).translate(0, 0, -.12); this.starM = new THREE.MeshLambertMaterial({ color: 0xffb81c, emissive: 0xff9a00, emissiveIntensity: .55 }); }
      const s = new THREE.Mesh(this.starG, this.starM), [ax, az] = at(0, 2.2); s.position.set(ax, 6.6, az); s.scale.setScalar(.8); this.scene.add(s); this.stars.push(s);
    });
    { const g = this.golBoard; quad(g.x, 1.75, g.z, .66, .16, g.a, 884, 136); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); const tx = ctex(cv); tx.anisotropy = 8; this.scene.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tx, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .28 }))); this.addPlain(m, true);
  }
  boards(P) {
    // Name boards for the places, plus hoardings.
    const AH = 2048, sc = LITE.v ? .5 : 1, pub = this.places.filter((p) => !p.kind), cv = canvas(1024 * sc, AH * sc, (x) => { x.scale(sc, sc); pub.forEach((p, i) => { const a = (i % 4) * 256, b = Math.floor(i / 4) * 96; x.fillStyle = '#0b5a3c'; x.fillRect(a, b, 256, 96); x.strokeStyle = '#fff'; x.lineWidth = 4; x.strokeRect(a + 6, b + 6, 244, 84); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; let s = 38; do { x.font = `700 ${s--}px ${FONT}`; } while (x.measureText(p.hi).width > 226); x.fillText(p.hi, a + 128, b + 36); s = 23; do { x.font = `600 ${s--}px ${FONT}`; } while (x.measureText(p.en).width > 226); x.fillText(p.en, a + 128, b + 70); });
      const ad = [['हॉर्न धीरे बजावव', 'गाय सुतत हे', '#f7c62f', '#3a1a10'], ['फरा चीला खावव', 'रइपुर घूमव', '#e4572e', '#fff6dc'], ...(APP ? [['जोहार!', 'बने बने जावव', '#0f2a3f', '#ffd27a'], ['सीट बेल्ट लगावव', 'हेलमेट पहिनव', '#fff3dc', '#8a2a16'], ['रुख लगावव', 'छाँव पावव', '#234f3c', '#ffe9a8']] : [['belvoid.com', 'रइपुर म बने हे', '#0f2a3f', '#ffd27a'], ['Excel ले लेबल छापव', 'belvoid.com/labels', '#fff3dc', '#8a2a16'], ['पहिली वेबसाइट, ₹199', 'belvoid.com/website-kit', '#234f3c', '#ffe9a8']]), ['छत्तीसगढ़िया', 'सबले बढ़िया', '#2d4b8e', '#ffffff']];
      ad.forEach((d, i) => { const a = (i % 3) * 341, b = 1600 + Math.floor(i / 3) * 190; x.fillStyle = d[2]; x.fillRect(a, b, 341, 188); x.strokeStyle = d[3]; x.lineWidth = 5; x.strokeRect(a + 10, b + 10, 321, 168); x.fillStyle = d[3]; let s = 60; do { x.font = `700 ${s--}px ${FONT}`; } while (x.measureText(d[0]).width > 290); x.fillText(d[0], a + 170, b + 72); s = 34; do { x.font = `600 ${s--}px ${FONT}`; } while (x.measureText(d[1]).width > 290); x.fillText(d[1], a + 170, b + 130); });
      x.fillStyle = '#f5c51c'; x.fillRect(0, 1984, 700, 40); x.fillStyle = '#111'; x.font = `700 30px ${FONT}`; x.fillText(this.reg.rail, 350, 2005); x.fillStyle = '#f1e6cc'; x.fillRect(700, 1984, 324, 40); x.fillStyle = '#7a2a18'; x.font = `700 28px ${FONT}`; x.fillText('NIT रायपुर', 862, 2005); });
    const A = { p: [], uv: [], ix: [] }, m = new MB(), St = rgb('#6c7378');
    const board = this.board = (x, y, z, w, h, a, r, { p, uv, ix } = A) => { const c = Math.cos(a), s = Math.sin(a); for (const f of [1, -1]) { const b = p.length / 3; for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(x + (c * u * w / 2 + s * .08) * f, y + v * h, z + (-s * u * w / 2 + c * .08) * f); uv.push((r[0] + (u + 1) / 2 * r[2]) / 1024, 1 - (r[1] + (1 - v) * r[3]) / AH); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); } };
    pub.forEach((q, i) => { const a = Math.atan2(q.dx, q.dz), o = q.w / 2 + 1.6; for (const [l, s, any] of [18, 21, 15, 9, 3, -6, -12].flatMap((l) => [[l, 1], [l, -1]]).concat([[9, 1, 1], [9, -1, 1]])) { const x = q.rx + q.dz * o * s + q.dx * l, z = q.rz - q.dx * o * s + q.dz * l; if (this.hit(x, z, .5) || this.inWater(x, z) || !any && [-1.2, 1.2].some((k) => this.onRoad(null, x + Math.cos(a) * k, z - Math.sin(a) * k, 0))) continue; for (const k of [-1.2, 1.2]) m.cyl(x + Math.cos(a) * k, 0, z - Math.sin(a) * k, .06, 3.6, St, 5); board(x, 2.3, z, 3.4, 1.28, a, [(i % 4) * 256, Math.floor(i / 4) * 96, 256, 96]); break; } });
    if (P[this.reg.stn]) { const q = P[this.reg.stn], a = Math.atan2(q.dx, q.dz); const [x, z] = [q.rx + q.dz * (q.w / 2 + 5) * -1 + q.dx * 22, q.rz - q.dx * (q.w / 2 + 5) * -1 + q.dz * 22]; for (const s of [-3.2, 3.2]) m.box(x + Math.cos(a) * s, 0, z - Math.sin(a) * s, .3, 3.2, .3, St, a); board(x, 1.6, z, 8, 1.5, a, [0, 1984, 700, 40]); }
    if (this.nitBoard) { const n = this.nitBoard; board(n.x + Math.sin(n.a) * .85, 6.55, n.z + Math.cos(n.a) * .85, 9, 1.35, n.a, [700, 1984, 324, 40]); board(n.x - Math.sin(n.a) * .85, 6.55, n.z - Math.cos(n.a) * .85, 9, 1.35, n.a, [700, 1984, 324, 40]); }
    const tx = ctex(cv); tx.anisotropy = 8; this.boardMat = new THREE.MeshLambertMaterial({ map: tx, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .12 }); this.split(this.flatGeo(A), this.boardMat); this.addPlain(m, true);
  }
  flatGeo({ p, uv, ix }) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; }
  /** A hoarding beside a main road, made with the street it stands on. */
  hoarding(e, P, c, A) {
    const i = Math.floor(e.N / 2) - 1, x0 = (e.x[i] + e.x[i + 1]) / 2, z0 = (e.z[i] + e.z[i + 1]) / 2, l = Math.hypot(e.x[i + 1] - e.x[i], e.z[i + 1] - e.z[i]) || 1, dx = (e.x[i + 1] - e.x[i]) / l, dz = (e.z[i + 1] - e.z[i]) / l, o = e.w / 2 + 6.5, x = x0 + dz * o, z = z0 - dx * o, St = rgb('#6c7378'); if (!this.free(x, z, 3, 2) || this.byGate(x, z) || this.hit(x, z, 9)) return;
    const a = Math.atan2(-dx, -dz) + .25, k = e.id; for (const s of [-2.6, 2.6]) { m0(P, x + Math.cos(a) * s, z - Math.sin(a) * s, St); c.solids.push(this.solid(x + Math.cos(a) * s, z - Math.sin(a) * s, .2)); } P.box(x, 4.9, z, 8.2, 4.7, .1, St, a, 1, 1, true); this.board(x, 5, z, 8, 4.4, a, [(k % 3) * 341, 1600 + Math.floor((k % 6) / 3) * 190, 341, 188], A);
  }
}
