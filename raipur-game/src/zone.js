// Hand-finished places ("zones"). bake-zone.py turns open map data into one GeoJSON file and one mask per place; this file builds the
// ground, roads, kerbs and lines from it, near the player only, and throws them away again far off. See docs/location-pipeline.md.
import * as THREE from 'three';
import { LITE, U, rgb, settle } from './geo.js';
import { L, Mesher, SIZE, signSheet, surfaces, zoneMat } from './zone-mat.js';
import { Houses } from './zone-house.js';
import { Street } from './zone-street.js';

/** Which maps have such places: file under chunks/, and the id of the named place in places.js. */
export const ZONES = { raipur: ['raipur/gol-chowk'] };
export const ROAD = .1, KERB = .15; // top of the asphalt, and how much higher footpath and islands are
const CELL = 56, YEL = rgb('#d9a514'), BLK = rgb('#1b1b1c'), GREY = rgb('#bdb7ab'), ONE = [1, 1, 1];

export class Zone {
  /** Fetches the place. Returns null when it can't be had: then the ordinary city stands there, as everywhere. */
  static async open(W, id) {
    const { base = './', v } = document.documentElement.dataset, q = v ? '?v=' + v : '';
    try { const [j, mask, surf] = await Promise.all([fetch(`${base}chunks/${id}.geojson${q}`).then((r) => { if (!r.ok) throw r.status; return r.json(); }), new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `${base}chunks/${id}.webp${q}`; }), surfaces(base, q)]); return new Zone(W, j, mask, surf); } catch (e) { console.warn('zone', id, e); return null; }
  }
  constructor(W, j, mask, surf) {
    Object.assign(this, { W, rim: j.rim, ring: j.ring, place: j.place, named: [], items: [], solids: [], by: {}, meshes: null, surf }); const [x, z] = W.at(...j.center); this.x = x; this.z = z;
    const pt = (c) => { const p = W.at(c[0], c[1]); return [p[0], p[1]]; }, open = (r) => { const p = r.map(pt); const a = p[0], b = p[p.length - 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < .02) p.pop(); return p; };
    for (const f of j.features) { const g = f.geometry, k = f.properties, o = { ...k }; if (g.type === 'Polygon') o.rings = g.coordinates.map(open); else if (g.type === 'LineString') o.line = g.coordinates.map(pt); else [o.x, o.z] = pt(g.coordinates); (this.by[k.kind] ||= []).push(o); }
    for (const h of this.by.building || []) { let r = h.rings[0], a = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; }); if (a > 0) r = [...r].reverse(); h.ring = r; h.area = Math.abs(a) / 2; h.box = [Math.min(...r.map((p) => p[0])), Math.min(...r.map((p) => p[1])), Math.max(...r.map((p) => p[0])), Math.max(...r.map((p) => p[1]))]; h.top = 3.5 + (h.floors - 1) * 3.1; }
    // where the ground is raised: looked up for every step and wheel, so it is kept as a small picture of 0 and 1
    const N = this.N = 672, S = this.S = N / (2 * this.rim), c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#fff'; for (const k of ['footpath', 'front', 'median', 'island']) for (const f of this.by[k] || []) { g.beginPath(); for (const r of f.rings) { r.forEach((p, i) => g[i ? 'lineTo' : 'moveTo']((p[0] - x + this.rim) * S, (p[1] - z + this.rim) * S)); g.closePath(); } g.fill('evenodd'); } const d = g.getImageData(0, 0, N, N).data; this.high = new Uint8Array(N * N); for (let i = 0; i < N * N; i++) this.high[i] = d[i * 4] > 127 ? 1 : 0;
    // the simple boxes that stand for these houses elsewhere give way to the real outlines
    const B = W.b; for (let i = 0; i < B.n; i++) if (Math.abs(B.x[i] - x) < this.rim && Math.abs(B.z[i] - z) < this.rim && this.has(B.x[i], B.z[i], 2)) B.w[i] = B.d[i] = .01;
    this.mask = new THREE.Texture(mask); this.mask.flipY = false; this.mask.generateMipmaps = true; this.mask.minFilter = THREE.LinearMipmapLinearFilter; this.mask.needsUpdate = true;
    for (const [e] of W.near(x, z, this.rim)) { const m = Math.floor(e.N / 2); if (this.has(e.x[m], e.z[m]) || e.len > 90) e.foot = 4.4; } // people walk on the footpath, not where the edge of the narrow road used to be
  }
  has(x, z, less = 0) { const r = this.rim - less; x -= this.x; z -= this.z; return x * x + z * z < r * r; }
  up(x, z) { const i = Math.floor((x - this.x + this.rim) * this.S), j = Math.floor((z - this.z + this.rim) * this.S); return i >= 0 && j >= 0 && i < this.N && j < this.N && this.high[j * this.N + i] ? KERB : 0; }
  level(x, z) { return this.up(x, z) ? ROAD + KERB : .06; }
  static inRing(r, x, z) { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }
  inHouse(x, z, but) { return (this.by.building || []).some((h) => h !== but && x > h.box[0] && x < h.box[2] && z > h.box[1] && z < h.box[3] && Zone.inRing(h.ring, x, z)); }
  inKind(kind, x, z) { return (this.by[kind] || []).some((f) => Zone.inRing(f.rings[0], x, z) && !f.rings.slice(1).some((r) => Zone.inRing(r, x, z))); }
  /** Everything here is placed by hand, except in the corners kept for other parts of the game. */
  taken(x, z) { return !this.inKind('keep', x, z); }
  /** How far the next road lies in direction n, at most 20 m. */
  toRoad(x, z, n) { for (let d = .6; d < 20; d += .6) { const X = x + n[0] * d, Z = z + n[1] * d; if (this.inHouse(X, Z)) return 99; if (this.inKind('asphalt', X, Z)) return d; } return 99; }
  /** Pushes a circle out of the real outlines, like World.hit. */
  hit(x, z, r, y) {
    let best = null; for (const h of this.by.building || []) { const b = h.box; if (h.top < y || x < b[0] - r || x > b[2] + r || z < b[1] - r || z > b[3] + r) continue; const inside = Zone.inRing(h.ring, x, z), n = h.ring.length; let d = 1e9, nx = 0, nz = 0;
      for (let i = 0; i < n; i++) { const p = h.ring[i], q = h.ring[(i + 1) % n], ex = q[0] - p[0], ez = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * ex + (z - p[1]) * ez) / (ex * ex + ez * ez || 1))), u = x - p[0] - ex * t, v = z - p[1] - ez * t, l = Math.hypot(u, v); if (l < d) { d = l; const m = Math.hypot(ex, ez) || 1; if (l > .001) { const s = inside ? -1 : 1; nx = u / l * s; nz = v / l * s; } else { nx = -ez / m; nz = ex / m; } } }
      if (!inside && d > r) continue; const dep = inside ? d + r : r - d; if (!best || dep > best[2]) best = [nx, nz, dep]; } return best;
  }

  // ---- building and throwing away ----
  update(x, z) { const d = Math.hypot(x - this.x, z - this.z), far = this.W.q.view + this.rim; if (!this.meshes && d < far) this.raise(); else if (this.meshes && d > far + 220) this.drop(); if (this.signMat) this.signMat.emissiveIntensity = U.night.value > .3 ? 1.05 : .1; }
  drop() { for (const o of this.meshes) { this.W.group.remove(o); o.geometry.dispose(); } for (const s of this.solids) for (const l of s.in) { const i = l.indexOf(s); if (i >= 0) l.splice(i, 1); } this.solids.length = this.items.length = 0; this.meshes = null; this.signs.t.dispose(); this.signMat.dispose(); }
  m(x, z) { const k = Math.floor(x / CELL) * 512 + Math.floor(z / CELL); let m = this.cells.get(k); if (!m) this.cells.set(k, m = new Mesher()); return m; }
  sign(a, b, c, d, uv, glow) { const m = this.letters, i = m.p.length / 3; [a, b, c, d].forEach((p, k) => { m.p.push(...p); m.uv.push(k === 1 || k === 2 ? uv[2] : uv[0], k > 1 ? uv[3] : uv[1]); }); const ux = b[0] - a[0], uz = b[2] - a[2], l = Math.hypot(ux, uz) || 1; for (let k = 0; k < 4; k++) m.n.push(-uz / l, 0, ux / l); m.i.push(i, i + 1, i + 2, i, i + 2, i + 3); }
  solid(x, z, r, tag) { const s = this.W.solid(x, z, r, tag); this.solids.push(s); return s; }
  put(t, x, z, a, s = 1, y = 0, col = null) { return this.W.place(this, t, x, z, a, s, y, col); }
  raise() {
    const W = this.W, q = W.q; this.cells = new Map(); this.letters = { p: [], n: [], uv: [], i: [] }; this.wires = []; this.signs = signSheet(this.named.map((n) => [n.text, n.en || '', n.bg, n.fg, 3])); this.named.forEach((n, i) => { n.i = this.signs.n - this.named.length + i; });
    this.mat ||= zoneMat(this.surf, this.mask, { value: new THREE.Vector4(this.x, this.z, this.rim, this.rim + 2) }, q.shine); this.shine?.();
    this.ground(); const H = new Houses(this); for (const h of this.by.building || []) H.build(h, this.m((h.box[0] + h.box[2]) / 2, (h.box[1] + h.box[3]) / 2)); new Street(this).build();
    this.meshes = []; const add = (g, mat, cast) => { const o = new THREE.Mesh(g, mat); o.castShadow = cast && q.shadow > 0; o.receiveShadow = true; W.group.add(settle(o)); this.meshes.push(o); return o; };
    for (const m of this.cells.values()) if (m.i.length) add(m.geo(), this.mat, true); this.cells = null;
    { const l = this.letters, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(l.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(l.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(l.uv, 2)); g.setIndex(l.i); this.signMat = new THREE.MeshLambertMaterial({ map: this.signs.t, emissive: 0xffffff, emissiveMap: this.signs.t, emissiveIntensity: .1 }); add(g, this.signMat, false); this.letters = null; }
    if (this.wires.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.wires, 3)); const o = new THREE.LineSegments(g, W.wire); W.group.add(settle(o)); this.meshes.push(o); }
  }

  // ---- ground ----
  /** Flat face with holes. uv in metres of the map, so that neighbours fit. */
  flat(m, rings, y, s, col, turn = 0) {
    const V = (r) => r.map((p) => new THREE.Vector2(p[0], p[1])), A = V(rings[0]); if (THREE.ShapeUtils.isClockWise(A)) A.reverse(); const H = rings.slice(1).map((r) => { const h = V(r); if (!THREE.ShapeUtils.isClockWise(h)) h.reverse(); return h; }), k = SIZE[s], c = Math.cos(turn) / k, n = Math.sin(turn) / k, X = this.x, Z = this.z, o = m.p.length / 3; for (const v of [A, ...H].flat()) m.v(v.x, y, v.y, 0, 1, 0, col, (v.x - X) * c - (v.y - Z) * n, (v.x - X) * n + (v.y - Z) * c, s);
    for (const f of THREE.ShapeUtils.triangulateShape(A, H)) m.i.push(o + f[0], o + f[2], o + f[1]);
  }
  /** Goes round an outline in pieces of about `step` metres and calls fn(a, b, n, length so far, number), n pointing to the outside. */
  along(ring, step, fn, close = true) {
    let a2 = 0; ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; a2 += p[0] * q[1] - q[0] * p[1]; }); let s = 0, k = 0; for (let i = 0; i < ring.length - (close ? 0 : 1); i++) { let p = ring[i], q = ring[(i + 1) % ring.length]; const l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < .004) continue; const e = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = a2 > 0 ? [e[1], -e[0]] : [-e[1], e[0]]; let u = 0; while (u < l - .001) { const v = Math.min(l, (Math.floor(s / step + 1e-6) + 1) * step - s + u); fn([p[0] + e[0] * u, p[1] + e[1] * u], [p[0] + e[0] * v, p[1] + e[1] * v], n, s, Math.floor(s / step + 1e-6)); s += v - u; u = v; k++; if (k > 6000) return; } }
  }
  /** Edge of a raised piece. Where it meets the asphalt: a kerb of concrete with a worn corner, painted yellow and black or left grey. */
  edge(m, ring, painted) {
    const y0 = ROAD - .06, y1 = ROAD + KERB; this.along(ring, painted ? .62 : 1.2, (a, b, n, s, k) => {
      const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; if (!this.has(mx, mz, .5)) return; const road = this.inKind('asphalt', mx + n[0] * .12, mz + n[1] * .12), c = !road ? GREY : painted ? (k & 1 ? YEL : BLK) : GREY, P = (p, o, y) => [p[0] + n[0] * o, y, p[1] + n[1] * o], flip = (b[0] - a[0]) * -n[1] + (b[1] - a[1]) * n[0] > 0, q = (u, v, w, x) => flip ? m.quad(u, v, w, x, L.concrete, c) : m.quad(v, u, x, w, L.concrete, c);
      if (!road) { q(P(a, 0, 0), P(b, 0, 0), P(b, 0, y1), P(a, 0, y1)); return; } const h = y1 + .012; q(P(a, .03, y0), P(b, .03, y0), P(b, .012, h - .05), P(a, .012, h - .05)); q(P(a, .012, h - .05), P(b, .012, h - .05), P(b, -.035, h), P(a, -.035, h)); q(P(a, -.035, h), P(b, -.035, h), P(b, -.16, h), P(a, -.16, h));
    });
  }
  ground() {
    const m = this.m(this.x, this.z), G = this.by, disc = [...Array(72).keys()].map((i) => [this.x + Math.sin(i / 72 * 6.28319) * (this.rim - .2), this.z + Math.cos(i / 72 * 6.28319) * (this.rim - .2)]), top = ROAD + KERB;
    this.flat(m, [disc], .05, L.dirt, ONE); for (const f of G.green || []) this.flat(m, f.rings, .062, L.grass, [.95, 1.45, .7]); for (const f of G.asphalt || []) this.flat(m, f.rings, ROAD, L.road, ONE);
    for (const f of G.footpath || []) { this.flat(m, f.rings, top, L.paver, ONE, .4); for (const r of f.rings) this.edge(m, r, this.near(r) < 21); } for (const f of G.front || []) { this.flat(m, f.rings, top - .004, L.concrete, [.62, .57, .5]); for (const r of f.rings) this.edge(m, r, false); }
    for (const f of G.median || []) { this.flat(m, f.rings, top, L.dirt, [.9, .85, .75]); for (const r of f.rings) this.edge(m, r, true); }
    const PAINT = rgb('#cfcabb'), y = ROAD + .006, strip = (a, b, w, c = PAINT) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < .03) return; const n = [-(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2]; if (!this.has((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 2)) return; m.quad([a[0] - n[0], y, a[1] - n[1]], [a[0] + n[0], y, a[1] + n[1]], [b[0] + n[0], y, b[1] + n[1]], [b[0] - n[0], y, b[1] - n[1]], L.crack, c.map((v) => v * 3.4)); };
    const dash = (f, on, off) => { const p = f.line; let s = 0; for (let i = 0; i + 1 < p.length; i++) { const l = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]), at = (u) => [p[i][0] + (p[i + 1][0] - p[i][0]) * u / l, p[i][1] + (p[i + 1][1] - p[i][1]) * u / l]; let u = 0; while (u < l) { const c = (s + u) % (on + off), v = Math.min(l, u + (c < on ? on - c : on + off - c) + .001); if (c < on) strip(at(u), at(v), f.w); u = v; } s += l; } };
    for (const k of ['dash', 'yield']) for (const f of G[k] || []) dash(f, ...f.dash); if (!LITE.v) for (const f of G.edge || []) dash(f, 1e6, 0);
    for (const f of G.zebra || []) { const [a, b] = [f.line[0], f.line[f.line.length - 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], h = f.w / 2; for (let u = .45; u < l - .3; u += 1) { const c = [a[0] + e[0] * u, a[1] + e[1] * u]; strip([c[0] - e[1] * h, c[1] + e[0] * h], [c[0] + e[1] * h, c[1] - e[0] * h], .5); } }
    for (const f of G.breaker || []) { const [a, b] = [f.line[0], f.line[f.line.length - 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], K = 5; for (let u = .3, k = 0; u < l - .3; u += .5, k++) for (let i = 0; i < K; i++) { const o = (t) => (t / K - .5) * f.w, h = (t) => ROAD + .004 + Math.sin(t / K * 3.1416) * .06, v = Math.min(l - .3, u + .5), P = (s, t) => [a[0] + e[0] * s - e[1] * o(t), h(t), a[1] + e[1] * s + e[0] * o(t)]; m.quad(P(u, i), P(v, i), P(v, i + 1), P(u, i + 1), L.crack, k & 1 ? YEL.map((c) => c * 3.6) : [.8, .8, .8]); } }
  }
  near(ring) { let d = 1e9; for (const p of ring) d = Math.min(d, Math.hypot(p[0] - this.x, p[1] - this.z)); return d; }
}
