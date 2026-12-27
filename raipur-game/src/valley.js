// A dam holds a lake up over a valley. On a flat map lake and fields lie at the same height, so the land below the wall is lowered here:
// 13 to 16 m at its foot, rising back to its own height over a kilometre and a half. The lines of the dams are map data, the depth of the valley is made up.
import { DAMS } from './dam.js';

const smooth = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

export class Dam {
  /** line: points on the map, G: where along it the spillway lies, in metres. */
  constructor(W, d) { this.id = d.id; this.d = d; this.E = d.h ? 13 : 16; this.on = !!d.h; this.foot = 50; this.pool = 0; this.wall = d.h ? 2.4 : 4.4; this.set(d.line.map((q) => W.at(...q))); let n = 0; for (let t = this.L * .1; t < this.L; t += this.L / 9) for (const r of [25, 60]) { const [x, z, dx, dz] = this.at(t); n += (wet(W, x + dz * r, z - dx * r) ? 1 : 0) - (wet(W, x - dz * r, z + dx * r) ? 1 : 0); } this.up = n >= 0 ? 1 : -1; }
  set(p) { this.p = p; const s = this.s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); this.L = s[s.length - 1]; this.G = this.d.gates.slice(0, 2).map((v) => v * this.L); this.R = this.L / 2 + 1560; this.x = (p[0][0] + p[p.length - 1][0]) / 2; this.z = (p[0][1] + p[p.length - 1][1]) / 2; }
  /** Point on the line t metres from its start, and its direction. */
  at(t) { const { p, s } = this; let i = 0; while (i < p.length - 2 && s[i + 1] < t) i++; const l = s[i + 1] - s[i], k = (t - s[i]) / l, dx = (p[i + 1][0] - p[i][0]) / l, dz = (p[i + 1][1] - p[i][1]) / l; return [p[i][0] + dx * l * k, p[i][1] + dz * l * k, dx, dz]; }
  /** Point u metres below the wall. */
  below(t, u) { const [x, z, dx, dz] = this.at(t); return [x - dz * this.up * u, z + dx * this.up * u]; }
  /** Where a point lies: [u metres below the wall, a metres from the nearer end of the wall]. */
  uv(x, z) {
    const { p, s } = this, n = p.length; let best = 1e9, u = 0, a = 0; for (let i = 0; i + 1 < n; i++) { const l = s[i + 1] - s[i], dx = (p[i + 1][0] - p[i][0]) / l, dz = (p[i + 1][1] - p[i][1]) / l, X = x - p[i][0], Z = z - p[i][1], t = X * dx + Z * dz, c = Math.max(0, Math.min(l, t)), D = Math.hypot(X - dx * c, Z - dz * c); if (D < best) { best = D; u = -(X * dz - Z * dx) * this.up; const q = s[i] + (i === 0 && t < 0 || i === n - 2 && t > l ? t : c); a = Math.min(q, this.L - q); } }
    return [u, a];
  }
  /** How much lower the land is here than without the valley. */
  drop(x, z) { const [u, a] = this.uv(x, z); return u <= 0 ? 0 : this.E * smooth(-(30 + u * .4), 60, a) * smooth(5, this.foot - 4, u) * (1 - smooth(260, 1500, u)); }
  /** The ground under the wall is level all along, a little higher than the lake. */
  shape(H, A, V, K, x0, z0, C, wd) {
    for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) {
      const x = x0 + i * C, z = z0 + j * C, q = j * K + i, [u, a] = this.uv(x, z), foot = u > -13 && u < 28 && a > 0, wet = wd[q] < 0 && !foot, n = u < 0 && wet ? 0 : (1 - smooth(24, u < 0 ? 60 : 110, Math.abs(u))) * smooth(-70, 10, a);
      if (!(u < 0 && wet)) { const e = H[q] - this.y, far = Math.hypot(u, Math.min(0, a)); if (Math.abs(e) > 12 && far < 1500) H[q] -= (e - Math.sign(e) * 12) * (1 - smooth(200, 1500, far)); } // the hills all round come to the lake
      if (n > 0) { const top = H[q] + A[q], was = A[q]; V[q] *= 1 - n; H[q] += (this.y - (wet ? 1.18 : foot || u < 0 ? 0 : 1.1 * (1 - smooth(6, 44, wd[q]))) - H[q]) * n; if (was) A[q] = top + (this.y - 1.1 - top) * n - H[q]; }
      const v = this.drop(x, z); if (v > 0) { H[q] -= v; V[q] += v; }
    }
  }
}
const wet = (W, x, z) => W.water.some((w) => x > w.x0 && x < w.x1 && z > w.z0 && z < w.z1 && W.constructor.wet(w, x, z));
/** No road within r metres? Bridges do not count. */
const clear = (W, x, z, r) => { for (const e of W.within(x - r, z - r, x + r, z + r)) if (!e.br) for (let i = 0; i + 1 < e.N; i++) { const ax = e.x[i], az = e.z[i], dx = e.x[i + 1] - ax, dz = e.z[i + 1] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < r + e.w / 2) return false; } return true; };

/** Before anything is built: valleys below the dams, a pool at the foot of each spillway and a stream that leads its water on. */
export function valleys(W) {
  W.dams = (DAMS[W.reg.id] || []).map((d) => new Dam(W, d)); const add = (r) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); z0 = Math.min(z0, r[i + 1]); z1 = Math.max(z1, r[i + 1]); } W.water.push({ n: '', r: [r], x0, x1, z0, z1, river: 1 }); };
  for (const D of W.dams) {
    W.land.shape.push((a, b, H, A, V, K, x0, z0, C, wd) => { if (D.on && Math.abs(x0 + K * C / 2 - D.x) < D.R + 160 && Math.abs(z0 + K * C / 2 - D.z) < D.R + 160) D.shape(H, A, V, K, x0, z0, C, wd); });
    const mid = (D.G[0] + D.G[1]) / 2, half = (D.G[1] - D.G[0]) / 2, big = Math.min(24, 11 + half * .16), lake = [30, 60, 100].flatMap((u) => [-.6, 0, .6].map((v) => D.below(mid + v * half, -u))).map(([x, z]) => W.water.find((w) => x > w.x0 && x < w.x1 && z > w.z0 && z < w.z1 && W.constructor.wet(w, x, z))).find(Boolean); D.y = (lake && !lake.river ? W.land.level(lake) : W.land.raw(...D.below(mid, -60))[2] - 2.6) + 1.3;
    let rp = 0; for (const [f, r] of [[50, big + 4], [50, 14], [42, 14], [34, 13], [26, 11]]) { let ok = true; for (let v = -half; v <= half && ok; v += 10) if (!clear(W, ...D.below(mid + v, f - 9 + r), r + 3)) ok = false; if (ok) { D.foot = f; rp = r; break; } }
    D.E = Math.min(D.E, D.foot * .32); if (!rp) { D.foot = 16; D.E = 5; continue; } D.pool = rp; const l = []; for (let i = 0; i < 30; i++) { const t = i / 30 * 6.2832, q = 1 + Math.sin(i * 2.4) * .05; l.push(...D.below(mid + Math.sin(t) * (half + 9) * q, D.foot - 9 + rp - Math.cos(t) * rp * q)); }
    let to = null; for (let u = D.foot - 9 + rp * 2; u < 330 && !to; u += 8) for (let v = 0; v < half + u * .5 && !to; v += 10) for (const s of [1, -1]) if (!to && wet(W, ...D.below(mid + v * s, u))) to = D.below(mid + v * s, u); add(l);
    let [x, z] = D.below(mid, D.foot - 9 + rp * 1.4), [X, Z] = D.below(mid, 400), h = Math.atan2(X - x, Z - z); const Q = [], P = [], n = to ? Math.ceil((Math.hypot(to[0] - x, to[1] - z) + 14) / 9) : 46; if (to) h = Math.atan2(to[0] - x, to[1] - z);
    for (let i = 0; i < n; i++) { const r = (to ? 5.5 : 5.5 - i * .05) + Math.sin(i * 1.3) * .7, a = to ? h : h + Math.sin(i * .28) * .45; if (i > 4 && !clear(W, x, z, 9)) break; Q.push([x + Math.cos(a) * r, z - Math.sin(a) * r]); P.push([x - Math.cos(a) * r, z + Math.sin(a) * r]); x += Math.sin(a) * 9; z += Math.cos(a) * 9; }
    if (Q.length > 3) { add([...Q, ...P.reverse()].flat()); if (!to) { const o = []; for (let i = 0; i < 18; i++) { const t = i / 18 * 6.2832, r = 15 + Math.sin(i * 2) * 2; o.push(x + Math.sin(t) * r, z + Math.cos(t) * r); } if (clear(W, x, z, 20)) add(o); } }
    const B = W.b; for (let i = 0; i < B.n; i++) if (Math.abs(B.x[i] - D.x) < D.L && Math.abs(B.z[i] - D.z) < D.L && [0, 9, -9].some((q) => wet(W, B.x[i] + q, B.z[i]) || wet(W, B.x[i], B.z[i] + q)) && D.drop(B.x[i], B.z[i]) > 1) B.w[i] = B.d[i] = .01;
  }
  const chute = (x, z, m = 0) => W.dams.some((D) => { if (Math.abs(x - D.x) > D.R || Math.abs(z - D.z) > D.R) return false; const [u] = D.uv(x, z); if (u < -6 || u > D.foot + D.pool * 2 + 4) return false; const p = D.below(D.G[0], u), q = D.below(D.G[1], u), X = q[0] - p[0], Z = q[1] - p[1], t = ((x - p[0]) * X + (z - p[1]) * Z) / (X * X + Z * Z); return t > -.06 - m && t < 1.06 + m; }), B = W.b, was = W.bare; if (!W.dams.length) return; W.bare = (x, z, r) => was?.(x, z, r) || chute(x, z);
  for (let i = 0; i < B.n; i++) if (B.w[i] > .1 && chute(B.x[i], B.z[i], .04)) B.w[i] = B.d[i] = .01;
}
