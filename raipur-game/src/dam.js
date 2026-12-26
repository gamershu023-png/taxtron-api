// The dams of Dhamtari, Balod, Mungeli and Bilaspur districts. Their lines are real map data (Kharkhara: the straight shore in the satellite picture); height, gates, colours and the falling water are a sketch.
// The road over Gangrel dam is built like a bridge (CREST in build-map.py), and the wall here follows its height.
import { LITE, rgb } from './geo.js';
import { CG_DAMS } from './cg.js';

/** line: lon, lat from one end to the other. gates: where along it (0 to 1) the spillway lies, and how many gates. h: height where no road runs on top. */
export const DAMS = {
  dhamtari: [{ id: 'gangrel', line: [[81.5606, 20.61695], [81.5782, 20.61695]], gates: [.13, .34, 14], hi: 'गंगरेल बांध', en: 'GANGREL DAM' }],
  nagri: [{ id: 'madam', line: [[81.6640, 20.5411], [81.6655, 20.5417], [81.6664, 20.54205], [81.6682, 20.5427]], h: 5, gates: [.3, .62, 8], hi: 'माडमसिल्ली बांध', en: 'MADAMSILLI DAM' },
    { id: 'sondur', line: [[82.0886, 20.2272], [82.0911, 20.2278], [82.1207, 20.2283]], h: 5.6, gates: [.48, .53, 5], hi: 'सोंढूर बांध', en: 'SONDUR DAM' },
    { id: 'dudhawa', line: [[81.7564, 20.2946], [81.7561, 20.296], [81.7545, 20.2995], [81.7543, 20.3007], [81.7554, 20.3044], [81.7577, 20.3064], [81.7592, 20.319]], h: 5.6, gates: [.29, .35, 5], hi: 'दुधावा बांध', en: 'DUDHAWA DAM' }],
  balod: [{ id: 'tandula', line: [[81.2001, 20.7034], [81.1899, 20.7165], [81.1902, 20.7180]], h: 5.8, gates: [.4, .5, 8], hi: 'तांदुला बांध', en: 'TANDULA DAM' },
    { id: 'admabad', line: [[81.2306, 20.7015], [81.2058, 20.7038]], h: 5.6, gates: [.45, .5, 5], hi: 'आदमाबाद बांध', en: 'ADMABAD DAM' }],
  dalli: [{ id: 'gondli', line: [[81.1250, 20.7509], [81.1321, 20.7431], [81.1359, 20.7343], [81.1358, 20.7332], [81.1331, 20.7295]], h: 5.6, gates: [.55, .61, 6], hi: 'गोंदली बांध', en: 'GONDLI DAM' },
    { id: 'boirdih', line: [[81.0315, 20.5307], [81.0311, 20.5291]], h: 5, gates: [.3, .7, 5], hi: 'बोइरडीह बांध', en: 'BOIRDIH DAM' }, { id: 'rajdam', line: [[81.0613, 20.5978], [81.0607, 20.5947], [81.0585, 20.5917]], h: 5, gates: [.42, .5, 4], hi: 'राजहरा बांध', en: 'RAJHARA DAM' },
    { id: 'khark', line: [[80.9893, 20.8370], [80.9970, 20.8060]], h: 5.6, gates: [.4, .46, 8], hi: 'खरखरा बांध', en: 'KHARKHARA DAM' }],
  lormi: [{ id: 'khudiya', line: [[81.5884, 22.3927], [81.5895, 22.3916], [81.6000, 22.3891], [81.6070, 22.3909]], h: 5.6, gates: [.3, .36, 6], hi: 'खुड़िया बांध', en: 'KHUDIYA DAM' }],
  ratanpur: [{ id: 'khuta', line: [[82.2130, 22.2945], [82.2168, 22.2935], [82.2173, 22.2910], [82.2196, 22.2882], [82.2280, 22.2871]], h: 5.6, gates: [.42, .5, 7], hi: 'खूंटाघाट बांध', en: 'KHUTAGHAT DAM' },
    { id: 'ghongha', line: [[81.9745, 22.3048], [81.9802, 22.3053], [81.9835, 22.3072]], h: 5, gates: [.45, .55, 5], hi: 'घोंघा बांध', en: 'GHONGHA DAM' }],
  ...CG_DAMS
};
const mul = (c, k) => c.map((v) => v * k);
const CON = rgb('#b9b6ac'), CON2 = rgb('#9c988d'), PITCH = rgb('#8f8270'), GRASS = rgb('#7f8f4a'), GATE = rgb('#3f6f8f'), HOIST = rgb('#e0b23a'), WAT = rgb('#e9f4f6'), WAT2 = rgb('#b7d6df'), CREST = rgb('#a89b84');

/** The course of the raised road along a line: the wall has to stand right under it. */
function onTop(W, [a, b]) {
  const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 12), out = []; for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n; let g = null; for (const [e, j] of W.near(x, z, 40)) if (e.br) { const q = W.proj(e, j, x, z); if (q.d < 40 && (!g || q.d < g.d)) g = q; } if (g && (!out.length || Math.hypot(g.x - out[out.length - 1][0], g.z - out[out.length - 1][1]) > 3)) out.push([g.x, g.z]); }
  return out.length > 1 ? out : [a, b];
}
export function dams(S, P) {
  const W = S.W, m = S.m, list = DAMS[W.reg.id]; if (!list) return;
  for (const d of list) {
    let p = d.line.map((q) => W.at(...q)); const s = [0]; if (!d.h) p = onTop(W, p); for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const L = s[s.length - 1], G = d.gates.slice(0, 2).map((v) => v * L), step = (G[1] - G[0]) / d.gates[2];
    const at = (t) => { let i = 0; while (i < p.length - 2 && s[i + 1] < t) i++; const k = (t - s[i]) / (s[i + 1] - s[i]), dx = (p[i + 1][0] - p[i][0]) / (s[i + 1] - s[i]), dz = (p[i + 1][1] - p[i][1]) / (s[i + 1] - s[i]); return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, dx, dz]; };
    let lake = 0; for (let t = L * .1; t < L; t += L / 9) { const [x, z, dx, dz] = at(t); for (const r of [25, 60]) lake += (W.inWater(x + dz * r, z - dx * r) ? 1 : 0) - (W.inWater(x - dz * r, z + dx * r) ? 1 : 0); } const up = lake >= 0 ? 1 : -1; // which side the water stands on
    const road = !d.h, top = (t) => { if (road) { const [x, z] = at(t); return Math.max(0, W.height(x, z, 40) - .55); } const e = Math.min(t, L - t) / 42; return d.h * Math.min(1, e) ** .7; }, w = road ? 4.4 : 2.4;
    const free = (q, sd, want) => { for (let u = 1; u < want; u += 1.5) { const r = W.nearest(q[0] + q[3] * up * sd * (w + u), q[1] - q[2] * up * sd * (w + u), 9, 9); if (r && !r.e.br && r.d < r.e.w / 2 + 1.5) return u - 1; } return want; }; // a slope ends before a road that runs along its foot
    const cuts = [0]; for (let t = 0; t < L - .1;) { const n = t < G[0] - .1 ? Math.min(G[0], t + 14) : t < G[1] - .1 ? t + step : Math.min(L, t + 14); cuts.push(t = n); }
    for (let i = 0; i + 1 < cuts.length; i++) {
      const a = cuts[i], b = Math.min(L, cuts[i + 1]), mid = (a + b) / 2, A = at(a), B = at(b), M = at(mid), ya = top(a), yb = top(b), y = (ya + yb) / 2; if (y < .25) continue; const n = [M[3] * up, -M[2] * up]; // n looks at the lake
      const near = W.nearest(M[0], M[1], 9, 9); if (near && !near.e.br && near.d < near.e.w / 2 + 3) continue; const ang = Math.atan2(M[2], M[3]), len = b - a, spill = mid > G[0] && mid < G[1], pt = (q, u, h) => [q[0] + n[0] * u, h, q[1] + n[1] * u], face = (e, f, g, h, c) => { m.quad(h, g, f, e, c); m.quad(e, f, g, h, c); };
      if (!road) m.box(M[0], y - .25, M[1], w * 2, .3, len + .2, spill ? CON : CREST, ang);
      const up1 = w + free(A, 1, ya * 1.7), up2 = w + free(B, 1, yb * 1.7); face(pt(A, w, ya), pt(B, w, yb), pt(B, up2, -.1), pt(A, up1, -.1), spill ? CON2 : i % 2 ? PITCH : mul(PITCH, .95));
      if (!spill) { const o1 = w + free(A, -1, ya * 2.3), o2 = w + free(B, -1, yb * 2.3); face(pt(B, -w, yb), pt(A, -w, ya), pt(A, -o1, 0), pt(B, -o2, 0), i % 2 ? GRASS : mul(GRASS, .94)); if (y > 2) for (const u of [0, w + y * .8, -w - y * 1.1]) { const X = M[0] + n[0] * u, Z = M[1] + n[1] * u, q = W.nearest(X, Z, 14, 9), h = q && !q.e.br ? Math.min(6.6, q.d - q.e.w / 2 - .5) : 6.6; if (h > 1) W.solid(X, Z, h); } continue; }
      // the spillway: a pier, a gate and the water that shoots out below it
      const box = (u, h, o, bw, bh, bd, c, ...r) => m.box(M[0] + n[0] * u + M[2] * o, h, M[1] + n[1] * u + M[3] * o, bw, bh, bd, c, ang, ...r); box(0, 0, 0, w * 2, .9, len, CON2); box(-w + .6, 2.1, 0, .35, y - 2.1, len - 1.4, GATE); for (const h of [2.6, 3.6, 4.6]) if (h < y - .3) box(-w + .3, h, 0, .3, .18, len - 1.4, mul(GATE, .7));
      { const e = [A[0] + M[2] * .8, A[1] + M[3] * .8], f = [B[0] - M[2] * .8, B[1] - M[3] * .8], q = [[w - .7, 2.1], [w + 1.2, 1.85], [w + 2.6, 1.2], [w + 3.6, .45], [w + 6.5, .12], [w + 12, .06]]; for (let k = 0; k + 1 < q.length; k++) for (let v = 0; v < 4; v++) { const mix = (t) => [e[0] + (f[0] - e[0]) * t, e[1] + (f[1] - e[1]) * t], c = mix(v / 4), g = mix((v + 1) / 4); face(pt(g, -q[k][0], q[k][1]), pt(c, -q[k][0], q[k][1]), pt(c, -q[k + 1][0], q[k + 1][1]), pt(g, -q[k + 1][0], q[k + 1][1]), (v + k + i) % 3 ? WAT : WAT2); } if (LITE.v < 2) for (let v = 0; v < 5; v++) { const t = (v + .5) / 5, x = e[0] + (f[0] - e[0]) * t - n[0] * (w + 4 + v % 2), z = e[1] + (f[1] - e[1]) * t - n[1] * (w + 4 + v % 2); m.ball(x, .15, z, 1.1, .55 + (v % 3) * .15, 1, WAT, WAT2, 7, 4); } }
      for (const [o, k] of i + 2 < cuts.length && cuts[i + 2] <= G[1] + .1 ? [[-len / 2, 1]] : [[-len / 2, 1], [len / 2, 1]]) { box(-w - 1.4, 0, o, 5, y - .1, 1.5, CON); box(-w - 4.6, 0, o, 1.6, y * .55, 1.5, CON2); box(-w - .5, y - .1, o, 1, 3.6 * k, .8, CON); box(-w - .5, y + 3.4, o, 1.4, .3, 1.2, HOIST); } box(-w - .5, y + 3.2, 0, .5, .4, len, HOIST); box(-w - .5, y + 3.6, 0, 1.3, .9, 1.6, HOIST); box(-w - .5, y + 4.5, 0, 1.6, .12, 2, CON2);
      for (const u of [0, w, -w - 3]) W.solid(M[0] + n[0] * u, M[1] + n[1] * u, len * .62);
    }
    { const q = P[d.id]; if (q) { const t = (G[0] + G[1]) / 2, [x, z, dx, dz] = at(t), a = Math.atan2(-dz * up, dx * up), y = top(t), u = w + 1.06; S.pic(x - dz * up * u, Math.max(1, y - .1) + 3.55, z + dx * up * u, 9.6, 1.05, a, S.sign(d.hi, d.en, '#1f4f7f', '#ffffff')); } }
  }
}

/** The rocky hills of Sihawa. Their places and names are map data; height and shape are a guess. A hill keeps clear of roads, houses and water. */
export function hills(S, list) {
  const W = S.W, m = S.m, R0 = rgb('#8d7f6c'), R1 = rgb('#6f6455'), G = [rgb('#5f7a35'), rgb('#4f6a2e'), rgb('#7d8f45')];
  for (const [lon, lat, r0, h0] of list) {
    const [x0, z0] = W.at(lon, lat), room = (x, z) => { const n = W.nearest(x, z, r0 + 20); let r = n ? Math.min(r0, n.d - n.e.w / 2 - 6) : r0; for (let k = 0; k < 24 && r > 45; k++) if (W.inWater(x + Math.sin(k * .262) * r, z + Math.cos(k * .262) * r)) r -= 8; return r; };
    let x = x0, z = z0, r = 0; for (let i = 0; i < 60 && r < r0 * .85; i++) { const q = Math.sqrt(i) * 45, X = x0 + Math.sin(i * 2.4) * q, Z = z0 + Math.cos(i * 2.4) * q, v = room(X, Z); if (v > r + 12) { r = v; x = X; z = Z; } } if (r < 45) continue; const h = h0 * r / r0, B = W.b; for (let i = 0; i < B.n; i++) if (Math.hypot(B.x[i] - x, B.z[i] - z) < r + 2) B.w[i] = B.d[i] = .01;
    const N = LITE.v ? 26 : 48, K = LITE.v ? 9 : 16, bump = (a, q) => Math.sin(a * 3 + lon * 900) * .5 + Math.sin(a * 5 + lat * 700 + q * 6) * .3 + Math.sin(a * 11 + q * 17) * .2, pt = (i, k) => { const a = i / N * 6.283, q = 1 - k / K, b = bump(a, q), s = q * r / 1.2 * (1 + .16 * Math.sin(a * 3 + lon * 900) * q); return [x + Math.sin(a) * s, h * Math.max(0, Math.cos(q * 1.5708)) ** 1.35 * (1 + b * .24 * Math.min(1, 3 * q * (1 - q) + .1)) - .3, z + Math.cos(a) * s, b]; }, b0 = m.p.length / 3;
    for (let k = 0; k <= K; k++) for (let i = 0; i < N; i++) { const p = pt(i, k), e = pt(i + 1, k), u = pt(i, Math.min(K, k + 1)), d = pt(i, Math.max(0, k - 1)), t = [e[0] - p[0], e[1] - p[1], e[2] - p[2]], w = [u[0] - d[0], u[1] - d[1], u[2] - d[2]]; let n = [t[1] * w[2] - t[2] * w[1], t[2] * w[0] - t[0] * w[2], t[0] * w[1] - t[1] * w[0]]; const l = Math.hypot(...n) || 1, q = n[1] < 0 ? -1 / l : 1 / l; n = k === K ? [0, 1, 0] : n.map((v) => v * q); const f = Math.max(0, Math.min(1, .5 + p[3] * .9 + Math.sin(i * 2.3 + k * 1.7) * .25)), c = G[1].map((v, o) => v + ((f > .5 ? R0 : G[2])[o] - v) * (f > .5 ? (f - .5) * 1.7 : f)); m.v(p[0], p[1], p[2], ...n, c); }
    for (let k = 0; k < K; k++) for (let i = 0; i < N; i++) { const a = b0 + k * N + i, b = b0 + k * N + (i + 1) % N; m.i.push(a, b, b + N, a, b + N, a + N); }
    for (let i = 0; i < (LITE.v ? 90 : 300); i++) { const [X, y, Z] = pt((i * 2.4 / 6.283 * N) % N, K * (.04 + (i * 37 % 100) / 100 * .9)); if (i % 5 === 0) m.ball(X, y, Z, 2.6 + i % 4, 2 + i % 3, 2.8, R0, R1, 7, 5, .4); else { m.cyl(X, y - 1, Z, .16, 3.4, rgb('#5d4632'), 4); m.ball(X, y + 3.4, Z, 2.3, 1.9, 2.3, G[2], G[1], 6, 4, .3); } }
    for (let a = 0; a < 6.283; a += 7 / r) W.solid(x + Math.sin(a) * r * .8, z + Math.cos(a) * r * .8, 6); W.solid(x, z, 1);
  }
}
