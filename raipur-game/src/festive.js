// Lights, trees and banners around Christmas and New Year, 20 December to 5 January by India's date.
import * as THREE from 'three';
import { MB, U, rgb } from './geo.js';

const COL = ['#ff4a3a', '#ffd23a', '#4a9aff', '#58d870', '#ff62b8', '#ffa040'].map(rgb), WARM = rgb('#ffe2a0'), G1 = rgb('#2f6b3a'), G2 = rgb('#24552e'), GOLD = rgb('#e8b82e'), DK = rgb('#2a2d32'), RED = rgb('#c22a24'), WT = rgb('#f7f2e4');
/** The year being welcomed, or 0 out of season. */
export function season(t = Date.now()) { const d = new Date(t + 198e5), m = d.getUTCMonth(), k = d.getUTCDate(), y = d.getUTCFullYear(); return m === 11 && k >= 20 ? y + 1 : m === 0 && k <= 5 ? y : 0; }

export class Festive {
  constructor(S, P, sign) {
    this.S = S; this.b = [new MB(), new MB()]; this.n = 0; this.arches = []; for (const q of S.fronts) this.front(...q);
    for (const id of ['jai', 'ghadi', 'supela']) if (P[id]?.tower || id === 'jai' && P.jai) this.tent(P[id].tower || [P[id].x, P[id].z], id === 'jai' ? 7 : 13.4, id === 'jai' ? 4.6 : 6.5);
    for (const id of ['marine', 'ghadi', 'gol', 'civic', 'globe', 'gandhid']) if (P[id]) this.arch(P[id], sign);
    this.m = this.b.map((m) => { const o = new THREE.MeshBasicMaterial({ vertexColors: true }); S.W.split(m.geo(), o); return o; });
  }
  bulb(x, y, z, c, k = .19) { this.b[this.n++ % 2].box(x, y, z, k, k, k, c, .6); }
  string(a, b, sag, c) { const n = Math.max(2, Math.round(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / .8)); for (let i = 0; i <= n; i++) { const t = i / n; this.bulb(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t, c || COL[i % 6]); } }
  /** Curtains of lamps down a shop front and a tree before it. */
  front(f, w, H, o) {
    for (let u = -w / 2 + .6, i = 0; u <= w / 2 - .5; u += 1.5, i++) { const [x, z] = f.at(u, o), n = 3 + (i * 7) % 4; for (let k = 0; k < n; k++) this.bulb(x, H - .3 - k * .5, z, WARM); } for (const s of [-1, 1]) { const a = f.at(s * (w / 2 - .2), o); this.string([a[0], H, a[1]], [a[0], .6, a[1]], 0); }
    for (const u of [w * .3, -w * .3, w * .4, -w * .4, w * .2, -w * .2]) for (const d of [10, 7.5, 12.5]) { const [x, z] = f.at(u, d); if (this.S.W.free(x, z, 1.9, 1.4)) return this.tree(x, z); }
  }
  tree(x, z) {
    const m = this.S.m; m.cyl(x, 0, z, .9, .6, RED, 12, 'y', 1.1); m.cyl(x, .5, z, .2, .8, rgb('#6b4a2a'), 7); [[1.1, 1.75, 2.4], [2.5, 1.4, 2.1], [3.8, 1.05, 1.9], [5, .7, 1.7]].forEach(([y, r, h], i) => { m.cyl(x, y, z, r, h, i % 2 ? G2 : G1, 12, 'y', .08); for (let k = 0; k < 9 - i; k++) { const a = k / (9 - i) * 6.283 + i; this.bulb(x + Math.sin(a) * r * .98, y + .05, z + Math.cos(a) * r * .98, COL[(k + i) % 6], .17); } }); for (const a of [0, 1.571]) m.box(x, 6.6, z, .62, .62, .12, GOLD, a); this.bulb(x, 6.8, z, WARM, .34);
    [[1.3, .5, 0, 3], [-1.2, .8, 2, 4], [.4, 1.4, 4, 5], [-.6, -1.4, 1, 0]].forEach(([u, o, c, r], i) => { const h = .36 + (i % 2) * .16; m.box(x + u, 0, z + o, .5, h, .5, COL[c], i); m.box(x + u, 0, z + o, .12, h + .02, .52, WT, i); }); this.S.W.solid(x, z, 1.5);
  }
  /** Strings from the top of a tower or pillar to a ring round it. */
  tent([x, z], h, r) { for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; this.string([x + Math.sin(a) * .9, h, z + Math.cos(a) * .9], [x + Math.sin(a) * r, 1.4, z + Math.cos(a) * r], .5, k % 2 ? WARM : COL[(k >> 1) % 6]); } }
  /** A cloth arch over the road with the greeting on both sides. */
  arch(p, sign) {
    const S = this.S, W = S.W, m = S.m; for (const d of [45, -45, 60, -60, 32, -32, 80, -80]) {
      const n = W.nearest(p.rx + p.dx * d, p.rz + p.dz * d, 12, 5); if (!n || n.e.br || n.e.w > 18 || n.e.w < 5) continue; const o = n.e.w / 2 + 1.3, a = Math.atan2(n.dx, n.dz), at = (u, y) => [n.x + n.dz * u, y, n.z - n.dx * u]; if ([-1, 1].some((s) => { const q = at(s * o, 0), g = W.nearest(q[0], q[2], 20); return W.hit(q[0], q[2], .5) || W.inWater(q[0], q[2]) || g && g.d < g.e.w / 2 + .6; }) || W.nearest(n.x + n.dx * 12, n.z + n.dz * 12, 8)?.e !== n.e || W.nearest(n.x - n.dx * 12, n.z - n.dz * 12, 8)?.e !== n.e || W.hit(n.x, n.z, 2)) continue;
      this.arches.push([n.x, n.z, n.dx, n.dz, p.id]);
      for (const s of [-1, 1]) { const [x, , z] = at(s * o, 0); for (let i = 0; i < 7; i++) m.cyl(x, i, z, .24, 1, i % 2 ? WT : RED, 9); m.ball(x, 7.2, z, .34, .34, .34, GOLD, GOLD, 8, 6); W.solid(x, z, .4); } const w = o * 2 - .5; m.box(n.x, 5.5, n.z, w, 1.3, .22, RED, a); const iw = Math.min(w - .4, 13); for (const s of [-1, 1]) S.pic(n.x + n.dx * .13 * s, 5.68, n.z + n.dz * .13 * s, iw, iw * .075, s > 0 ? a : a + Math.PI, sign);
      for (const s of [-.16, .16]) for (const y of [5.44, 6.86]) this.string([at(-w / 2, y)[0] + n.dx * s, y, at(-w / 2, y)[2] + n.dz * s], [at(w / 2, y)[0] + n.dx * s, y, at(w / 2, y)[2] + n.dz * s], 0); return true;
    } return false;
  }
  update(t) { const n = U.night.value; this.m.forEach((o, i) => o.color.setScalar(.62 + n * (1 + .7 * Math.sin(t * 2.4 + i * 3.14)))); }
}
