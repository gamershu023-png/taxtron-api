// What makes the streets pretty: rows of flowering trees, bougainvillea, painted trunks, flower pots, rangoli and wall paintings. Placed by chance, not map data.
import * as THREE from 'three';
import { LITE, MB, U, rgb } from './geo.js';

const W1 = rgb('#f6f1e4'), RED = rgb('#a8452f'), CLAY = rgb('#7d3421'), OCHRE = rgb('#c98a3c'), LEAF = rgb('#5d8f3c'), LEAF2 = rgb('#3c6428'), STONE = rgb('#cfc6b4'), WOOD = rgb('#8a5a34'), IRON = rgb('#3f4a4f'), POT = ['#b5563a', '#a84a32', '#e8dcc4', '#2f6fae'].map(rgb), FLOWER = ['#f2a81d', '#e8437f', '#f7f2e6', '#e0342b', '#a35ad0'].map(rgb), RANG = ['#e8437f', '#f2b91d', '#f7f2e6', '#3f9f6f', '#7a4fc0', '#e8751a'].map(rgb);
/** One kind of tree gives each street its own look. */
const ROWS = [['t4', 't0'], ['t5', 't1'], ['t3', 't0'], ['t0', 't1'], ['t5', 't4'], ['t3', 't1']];
const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return (h ^ h >>> 9) >>> 0; };

/** Trees with painted trunks on both sides of a street, flowering shrubs and now and then a bench between them. */
export function avenue(W, e, c, P, dx, dz, every, town) {
  const w = e.w / 2, a = Math.atan2(dx, dz), Lx = dz, Lz = -dx, row = ROWS[hash(e.n || e.id) % ROWS.length], step = (town ? 22 : 30) * (LITE.v > 1 ? 2 : 1), out = w + (e.k <= 2 ? 3.7 : 2.7);
  const near = c.near ||= [...W.shops.all, ...W.places.filter((p) => p.kind)].filter((p) => Math.hypot(p.x - c.cx, p.z - c.cz) < 190), clear = (x, z, r) => !near.some((p) => Math.hypot((p.rx === undefined ? p.x + Math.sin(p.a) * 5 : p.x) - x, (p.rz === undefined ? p.z + Math.cos(p.a) * 5 : p.z) - z) < r) && !W.places.some((p) => !p.kind && Math.hypot(p.x - x, p.z - z) < 24);
  const at = (x, z, s, o, r) => { if (s < 15 || s > e.len - 15) return null; const X = x + Lx * o, Z = z + Lz * o; return W.free(X, Z, r, 1.7) && !W.paved(X, Z, c) && clear(X, Z, r > .8 ? 10 : 8) ? [X, Z] : null; };
  every(step, (x, z, s) => { for (const q of [1, -1]) { const t = at(x, z, s, out * q, 1); if (!t) continue; const [X, Z] = t, k = (s / step | 0) + (q > 0 ? 0 : 1), y = .78 + ((k * 37 + e.id) % 10) * .03; W.place(c, row[k % 3 === 2 ? 1 : 0], X, Z, k * 2.4 + e.id, y); c.solids.push(W.solid(X, Z, .24)); if (town) { P.cyl(X, 0, Z, .245 * y, 1, W1, 7, 'y', .22 * y); P.cyl(X, .36, Z, .25 * y, .3, RED, 7, 'y', .24 * y); } } }, 6);
  every(step, (x, z, s) => { for (const q of [1, -1]) { const k = (s / step | 0) * 2 + (q > 0 ? 1 : 0) + e.id; if (k % 3 === 2) continue; const t = at(x, z, s, (out + .3) * q, .75); if (!t) continue; const [X, Z] = t;
    if (town && k % 9 === 0) { const b = (u, y, o, bw, h, bd, col) => P.box(X + dx * u - Lx * o * q, y, Z + dz * u - Lz * o * q, bd, h, bw, col, a); for (const u of [-.75, .75]) { b(u, 0, 0, .08, .45, .5, IRON); b(u, .45, -.24, .08, .5, .06, IRON); } for (const o of [-.14, .02, .18]) b(0, .45, o, 1.8, .05, .13, WOOD); for (const y of [.62, .8]) b(0, y, -.2, 1.8, .12, .04, WOOD); c.solids.push(W.solid(X, Z, .55)); }
    else W.place(c, k % 4 ? 'fl' : 'bush', X, Z, k * 1.7, .8 + (k % 5) * .1); } }, 6 + step / 2);
}

/** In front of a house: a rangoli at the door and pots with flowers along the wall. a points away from the wall. */
export function porch(W, P, x, z, a, i, L) {
  const s = Math.sin(a), k = Math.cos(a), at = (u, o) => [x + k * u + s * o, z - s * u + k * o], n = W.nearest(x, z, 20), room = n ? n.d - n.e.w / 2 : 20; if (room < .9) return;
  const pots = 2 + (i >> 1) % 2; if (i % 3 === 1 && room < 14) for (let q = 0; q < pots; q++) { const u = (i % 2 ? 1 : -1) * (L / 2 - .5 - q * .62), [X, Z] = at(u, .42), c = POT[(i + q) % 4]; if (Math.abs(u) < .8 || W.onRoad(null, X, Z, .3)) continue; P.cyl(X, 0, Z, .15, .3, c, 5, 'y', .21); P.ball(X, .5, Z, .25, .26, .25, LEAF, LEAF2, 5, 3); if ((i + q) % 4) for (let j = 0; j < 3; j++) { const g = j * 2.1 + i; P.box(X + Math.sin(g) * .16, .58 + j * .06, Z + Math.cos(g) * .16, .13, .11, .13, FLOWER[(i + q) % 5], g, .6, .6); } }
  if (i % 4 !== 1 || room < 2.6) return; const [X, Z] = at(((i >> 2) % 3 - 1) * Math.min(1.6, L / 5), 1.5); if (W.onRoad(null, X, Z, 1.1) || W.hit(X, Z, .8)) return; const y = .055, N = 8, ring = (r0, r1, w, h, col, ph) => { for (let j = 0; j < N; j++) { const g = (j + ph) / N * 6.2832, S = Math.sin(g), C = Math.cos(g), m = (r0 + r1) / 2; P.quad([X + S * r0, h, Z + C * r0], [X + S * m - C * w, h, Z + C * m + S * w], [X + S * r1, h, Z + C * r1], [X + S * m + C * w, h, Z + C * m - S * w], col, [0, 1, 0]); } };
  ring(.45, .98, .19, y, RANG[i % 6], 0); ring(.4, .8, .12, y + .004, RANG[(i + 2) % 6], .5); ring(.02, .52, .15, y + .008, RANG[(i + 1) % 6], 0); ring(.02, .3, .08, y + .012, W1, .5);
}

/** A wall painting: white dancers hand in hand on red earth, as on village houses. (ax, az) and (bx, bz) are the ends of the wall, (nx, nz) points out. */
export function mural(P, ax, az, bx, bz, nx, nz, i) {
  const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, w = Math.min(L - .5, 6), s0 = (L - w) / 2, pt = (u, y, o) => [ax + ux * (s0 + u) + nx * o, y, az + uz * (s0 + u) + nz * o], N = [nx, 0, nz], q = (p, c, o = .05) => { const v = p.map(([u, y]) => pt(u, y, o)); P.quad(v[0], v[1], v[2], v[3], c, N); P.quad(v[3], v[2], v[1], v[0], c, N); }, bar = (u, y, bw, h, c, o) => q([[u, y], [u + bw, y], [u + bw, y + h], [u, y + h]], c, o), line = (a, b, t) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, X = -dy / l * t, Y = dx / l * t; q([[a[0] + X, a[1] + Y], [a[0] - X, a[1] - Y], [b[0] - X, b[1] - Y], [b[0] + X, b[1] + Y]], W1, .07); };
  bar(0, .45, w, 1.95, i % 2 ? CLAY : OCHRE, .04); bar(0, .45, w, .1, W1, .06); bar(0, 2.3, w, .1, W1, .06); for (let u = .1; u < w - .3; u += .32) q([[u, 2.28], [u + .28, 2.28], [u + .14, 2.1], [u + .14, 2.1]], W1, .06);
  const n = Math.floor((w - .3) / .72), m = (w - n * .72) / 2 + .36; for (let k = 0; k < n; k++) { const u = m + k * .72, up = (k + i) % 2 * .08; q([[u - .17, 1.62 + up], [u + .17, 1.62 + up], [u + .02, 1.3 + up], [u - .02, 1.3 + up]], W1, .06); q([[u - .02, 1.32 + up], [u + .02, 1.32 + up], [u + .15, 1.02 + up], [u - .15, 1.02 + up]], W1, .06); q([[u - .075, 1.79 + up], [u, 1.71 + up], [u + .075, 1.79 + up], [u, 1.88 + up]], W1, .06); line([u - .08, 1.03 + up], [u - .14, .7], .018); line([u + .08, 1.03 + up], [u + .16, .7], .018); if (k < n - 1) { const v = u + .72, d = (k + 1 + i) % 2 * .08; line([u + .16, 1.6 + up], [u + .36, 1.36], .017); line([u + .36, 1.36], [v - .16, 1.6 + d], .017); } }
}

/** Butterflies over the flowering shrubs near the player, by day and in dry weather. */
export class Flutter {
  constructor(scene, n = 18) {
    const m = new MB(), w = W1, d = rgb('#3a2c28'); for (const q of [1, -1]) { m.quad([0, 0, -.02], [q * .11, 0, -.1], [q * .13, 0, .03], [0, 0, .03], w, [0, 1, 0]); m.quad([0, 0, .02], [q * .12, 0, .03], [q * .08, 0, .12], [0, 0, .05], w, [0, 1, 0]); } m.box(0, -.008, 0, .014, .016, .13, d);
    this.m = new THREE.InstancedMesh(m.geo(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), n); this.m.frustumCulled = false; this.m.count = 0; scene.add(this.m); this.b = Array.from({ length: n }, (_, i) => ({ i, x: 0, z: 0, at: null })); const c = new THREE.Color(); for (const o of this.b) this.m.setColorAt(o.i, c.setRGB(...FLOWER[o.i % 5])); this.o = new THREE.Object3D(); this.t = 0; }
  update(dt, W, x, z) {
    this.m.visible = U.night.value < .4 && U.wet.value < .2 && dt < 1; if (!this.m.visible) return; this.t += dt; const L = W.T.fl.list, near = (this.k = (this.k || 0) + 1) % 40 === 1 ? L.filter((f) => Math.hypot(f.x - x, f.z - z) < 38) : null, o = this.o; let n = 0;
    for (const b of this.b) { if (near && (!b.at || Math.hypot(b.at.x - x, b.at.z - z) > 45)) b.at = near.length ? near[b.i % near.length] : null; if (!b.at) continue; const t = this.t * (.5 + b.i % 4 * .12) + b.i * 2.3, X = Math.sin(t) * 1.3 + Math.sin(t * 2.7) * .4, Z = Math.cos(t * .8) * 1.2 + Math.sin(t * 3.1) * .3; o.position.set(b.at.x + X, 1.25 + Math.sin(t * 1.9) * .35 + Math.sin(t * 5) * .08, b.at.z + Z); o.rotation.set(-.3, t * 1.3 + b.i, 0); o.scale.set(.25 + Math.abs(Math.sin(this.t * 13 + b.i)) * 1.1, 1.3, 1.3); o.updateMatrix(); this.m.setMatrixAt(n++, o.matrix); }
    this.m.count = n; this.m.instanceMatrix.needsUpdate = true; }
}
