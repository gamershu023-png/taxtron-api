// Takes buildings apart that cut into each other or stand on a road. The map data is full of such cases, because one house with corners was
// split into several boxes. Run after build-map.py: node part-buildings.mjs [map ...]   (no name: all maps). Running it again changes next to nothing.
// A box is made smaller on the side where it cuts into the other; what would be left as a sliver goes away (width and depth 0, its number stays).
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DATA = join(dirname(fileURLToPath(import.meta.url)), 'data'), GAP = .3, MIN = 1.6, CELL = 32;

function part(dir) {
  const m = JSON.parse(readFileSync(join(dir, 'map.json'))), u = new Uint8Array(readFileSync(join(dir, 'buildings.bin'))), dv = new DataView(u.buffer, u.byteOffset), n = dv.getUint32(0, true), nc = m.nx * m.nz, o = 4 + nc * 2;
  const x = new Float64Array(n), z = new Float64Array(n), w = new Float64Array(n), d = new Float64Array(n), c = new Float64Array(n), s = new Float64Array(n), cx = new Float64Array(n), cz = new Float64Array(n), dirty = new Uint8Array(n), raw = (k, i) => u[o + k * n + i] + u[o + (k + 1) * n + i] * 256;
  for (let q = 0, i = 0; q < nc; q++) for (let e = dv.getUint16(4 + q * 2, true); e > 0; e--, i++) {
    cx[i] = q % m.nx * m.ch - m.hx; cz[i] = Math.floor(q / m.nx) * m.ch - m.hz; x[i] = m.rel ? raw(0, i) / 256 + cx[i] : raw(0, i) / 65535 * 2 * m.hx - m.hx; z[i] = m.rel ? raw(2, i) / 256 + cz[i] : raw(2, i) / 65535 * 2 * m.hz - m.hz;
    w[i] = u[o + 4 * n + i] / 8; d[i] = u[o + 5 * n + i] / 8; const a = u[o + 6 * n + i] / 256 * Math.PI; c[i] = Math.cos(a); s[i] = Math.sin(a);
  }
  const grid = new Map(), key = (a, b) => (a + 4000) * 8192 + b + 4000, reach = (i) => [Math.abs(w[i] * c[i]) + Math.abs(d[i] * s[i]), Math.abs(w[i] * s[i]) + Math.abs(d[i] * c[i])];
  for (let i = 0; i < n; i++) { if (!w[i]) continue; const [ex, ez] = reach(i); for (let a = Math.floor((x[i] - ex) / CELL); a <= Math.floor((x[i] + ex) / CELL); a++) for (let b = Math.floor((z[i] - ez) / CELL); b <= Math.floor((z[i] + ez) / CELL); b++) { const k = key(a, b), l = grid.get(k); if (l) l.push(i); else grid.set(k, [i]); } }
  let cut = 0, gone = 0; const drop = (i) => { if (w[i]) gone++; w[i] = d[i] = 0; dirty[i] = 1; };
  /** Moves one wall of box i inwards by v: along its width (t = 0) or depth (t = 1), on the side `g`. */
  const trim = (i, t, g, v) => { const h = t ? d : w, [ax, az] = t ? [-s[i], c[i]] : [c[i], s[i]]; h[i] -= v / 2; x[i] -= ax * g * v / 2; z[i] -= az * g * v / 2; dirty[i] = 1; cut++; };
  /** Overlap of i and j along an axis of box i: how deep, and on which side of i. */
  const along = (i, t, j) => { const [ax, az] = t ? [-s[i], c[i]] : [c[i], s[i]], h = t ? d[i] : w[i], p = (x[j] - x[i]) * ax + (z[j] - z[i]) * az, r = Math.abs((c[j] * ax + s[j] * az) * w[j]) + Math.abs((-s[j] * ax + c[j] * az) * d[j]); return [h + r - Math.abs(p), p < 0 ? -1 : 1]; };
  const pair = (i, j) => {
    const ways = []; for (const [a, b] of [[i, j], [j, i]]) for (const t of [0, 1]) { const [v, g] = along(a, t, b); if (v <= .02) return false; const h = t ? d[a] : w[a], side = t ? w[a] : d[a], v1 = v + GAP / 2; ways.push([(h - v1 / 2 < MIN ? 1e4 + w[a] * d[a] * 4 : v1 * side * 2), a, t, g, v1, h - v1 / 2 < MIN]); }
    const q = ways.sort((a, b) => a[0] - b[0])[0]; if (q[5]) drop(w[i] * d[i] < w[j] * d[j] ? i : j); else trim(q[1], q[2], q[3], q[4]); return true;
  };
  for (let round = 0, more = true; more && round < 12; round++) { more = false; for (const l of grid.values()) for (let a = 0; a < l.length; a++) for (let b = a + 1; b < l.length; b++) { const i = l[a], j = l[b]; if (w[i] && w[j] && Math.hypot(x[i] - x[j], z[i] - z[j]) < Math.hypot(w[i], d[i]) + Math.hypot(w[j], d[j]) && pair(i, j)) more = true; } }
  // roads: a corner on the tarmac makes the house smaller all round
  const r = readFileSync(join(dir, 'roads.bin')), rb = r.buffer.slice(r.byteOffset, r.byteOffset + r.length), [nn, ne, np] = new Uint32Array(rb, 0, 4); let at = 16; const take = (T, q) => { const v = new T(rb, at, q); at += v.byteLength; return v; };
  const nx = take(Int32Array, nn), nz = take(Int32Array, nn), A = take(Uint16Array, ne); take(Uint16Array, ne); take(Uint16Array, ne); const dx = take(Int16Array, np), dz = take(Int16Array, np), fl = take(Uint8Array, ne), wd = take(Uint8Array, ne), cn = take(Uint8Array, ne); let road = 0;
  for (let e = 0, p = 0; e < ne; e++) { const br = fl[e] >> 4 & 1; let X = nx[A[e]] + dx[p], Z = nz[A[e]] + dz[p]; for (let k = 1; k < cn[e]; k++) { const X1 = X + dx[p + k], Z1 = Z + dz[p + k]; if (!br) street(X / 5, Z / 5, X1 / 5, Z1 / 5, wd[e] / 20); X = X1; Z = Z1; } p += cn[e]; }
  function street(x0, z0, x1, z1, h) {
    const L = Math.hypot(x1 - x0, z1 - z0); if (L < .1) return; const ax = (x1 - x0) / L, az = (z1 - z0) / L, seen = new Set();
    for (let t = 0; t <= Math.ceil(L / 16); t++) { const px = x0 + ax * Math.min(L, t * 16), pz = z0 + az * Math.min(L, t * 16); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const i of grid.get(key(Math.floor(px / CELL) + a, Math.floor(pz / CELL) + b)) || []) seen.add(i); }
    for (const i of seen) { if (!w[i]) continue; for (let turn = 0; turn < 3; turn++) {
      const ex = x[i] - x0, ez = z[i] - z0, a = ex * ax + ez * az, b = -ex * az + ez * ax, ru = Math.abs((c[i] * ax + s[i] * az) * w[i]) + Math.abs((-s[i] * ax + c[i] * az) * d[i]), rv = Math.abs((-c[i] * az + s[i] * ax) * w[i]) + Math.abs((s[i] * az + c[i] * ax) * d[i]), v = h + .2 + rv - Math.abs(b); if (v <= .05 || a + ru < 0 || a - ru > L) break;
      let hit = false; for (const [f, g] of [[1, 1], [1, -1], [-1, 1], [-1, -1], [0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const qx = ex + c[i] * w[i] * f - s[i] * d[i] * g, qz = ez + s[i] * w[i] * f + c[i] * d[i] * g, l = qx * ax + qz * az; if (l > 0 && l < L && Math.abs(-qx * az + qz * ax) < h + .1) hit = true; } if (!hit) break; road++;
      const t = Math.abs(-c[i] * az + s[i] * ax) > .7 ? 0 : 1, H = t ? d[i] : w[i], k = Math.abs(t ? s[i] * az + c[i] * ax : -c[i] * az + s[i] * ax), cutBy = v / k + .1; if (H - cutBy / 2 < MIN) { drop(i); break; } const q = t ? s[i] * az + c[i] * ax : -c[i] * az + s[i] * ax; trim(i, t, (b > 0 ? -1 : 1) * Math.sign(q), cutBy); } }
  }
  const put = (k, i, v) => { v = Math.max(0, Math.min(65535, Math.round(v))); u[o + k * n + i] = v & 255; u[o + (k + 1) * n + i] = v >> 8; }; let count = 0;
  for (let i = 0; i < n; i++) if (dirty[i]) { count++; u[o + 4 * n + i] = Math.floor(w[i] * 8 + .01); u[o + 5 * n + i] = Math.floor(d[i] * 8 + .01); if (m.rel) { put(0, i, (x[i] - cx[i]) * 256); put(2, i, (z[i] - cz[i]) * 256); } else { put(0, i, (x[i] + m.hx) / (2 * m.hx) * 65535); put(2, i, (z[i] + m.hz) / (2 * m.hz) * 65535); } }
  if (count) writeFileSync(join(dir, 'buildings.bin'), u); return `${n} buildings, ${count} changed, ${gone} taken away, ${road} cuts at roads`;
}
const want = process.argv.slice(2), all = ['', ...readdirSync(DATA).filter((f) => existsSync(join(DATA, f, 'buildings.bin')))];
for (const f of want.length ? want.map((f) => (f === 'raipur' ? '' : f)) : all) console.log(f || 'raipur', part(join(DATA, f)));
