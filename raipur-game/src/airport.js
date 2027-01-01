// Airports that can be used: Raipur, Bilaspur, Jagdalpur, Ambikapur, Bhilai (the airstrip at Nandini). Real: where runway, apron and taxiways lie
// (open map data), and that the first four have passenger flights; Nandini has none that we know of, its terminal, tower and flights are imagined. Made up: the buildings on the airside, the aircraft and their colours. No airline is shown.
// A flight starts on the runway, and on the other map it comes down on the runway there. "Fly over the city" lets the player steer:
// the plane can't crash, it keeps a safe height by itself and turns back before the map ends.
import * as THREE from 'three';
import { FONT, LITE, MB, U, rgb } from './geo.js';

/** For each map: the place, runway from end to end with its two numbers, aprons, taxiways, and where aircraft stand ([lon, lat, heading in degrees or null for nose to the runway, jet]). */
export const AIR = {
  raipur: { id: 'airport', hi: 'रइपुर', en: 'Raipur', run: [[81.7317325, 21.1764582], [81.7495109, 21.1864698]], no: ['06', '24'], w: 45,
    apron: [[[81.7425767, 21.1865292], [81.7416204, 21.1860275], [81.7399319, 21.1851415], [81.7403935, 21.1843273], [81.7408137, 21.1842255], [81.7422074, 21.1849791], [81.7430800, 21.1855900]], [[81.7398027, 21.1832308], [81.7401413, 21.1824914], [81.7410647, 21.1828905], [81.7407296, 21.1836138]]],
    taxi: [[[81.7413, 21.1849], [81.7420, 21.1837], [81.7425, 21.1826]], [[81.7404, 21.1845], [81.7402, 21.1831], [81.7404, 21.1826], [81.7400, 21.1812]]], stand: [[81.7410900, 21.1853200, -28, 1], [81.7407200, 21.1851100, -28, 1], [81.7403600, 21.1849000, -28, 1], [81.7403600, 21.1830500, 60, 0]], hall: [[81.7409011, 21.1855759], [81.7401763, 21.1851652]], tower: [81.7424, 21.1868] },
  bilaspur: { id: 'bilair', hi: 'बिलासपुर', en: 'Bilaspur', run: [[82.1127805, 21.9823016], [82.1097543, 21.9954304]], no: ['35', '17'], w: 30,
    apron: [[[82.1148341, 21.9931544], [82.1150778, 21.9932040], [82.1153197, 21.9934849], [82.1156338, 21.9935702], [82.1154978, 21.9941625], [82.1146438, 21.9939489]], [[82.1078777, 21.9904867], [82.1080111, 21.9899296], [82.1087036, 21.9900722], [82.1085702, 21.9906293]]],
    taxi: [[[82.1110447, 21.9898324], [82.1111887, 21.9900981], [82.1117694, 21.9904740], [82.1148517, 21.9925104], [82.1150100, 21.9929500], [82.1150600, 21.9933000]]], stand: [[82.1151500, 21.9936800, 200, 0]], tower: [82.1141, 21.9940] },
  jagdalpur: { id: 'jdair', hi: 'जगदलपुर', en: 'Jagdalpur', run: [[82.0294058, 19.0708180], [82.0437186, 19.0779501]], no: ['06', '24'], w: 30,
    apron: [[[82.0371715, 19.0760044], [82.0363088, 19.0755920], [82.0365558, 19.0751303], [82.0374187, 19.0755425]], [[82.0393904, 19.0748159], [82.0387233, 19.0744870], [82.0390781, 19.0738442], [82.0397453, 19.0741731]]],
    taxi: [[[82.0368, 19.0755], [82.0369289, 19.0746366], [82.0370, 19.0746]], [[82.0390874, 19.0746665], [82.0387168, 19.0753295], [82.038745, 19.0754718]]], stand: [[82.0369000, 19.0755700, 152, 0]], tower: [82.0361, 19.0761] },
  ambikapur: { id: 'amair', hi: 'अंबिकापुर', en: 'Ambikapur', run: [[83.1965350, 22.9865983], [83.1911791, 22.9993619]], no: ['34', '16'], w: 30,
    apron: [[[83.1975470, 22.9878571], [83.1978359, 22.9870902], [83.1987095, 22.9873624], [83.1983749, 22.9881044]], [[83.1923161, 22.9995337], [83.1923356, 22.9990884], [83.1928267, 22.9991065], [83.1928072, 22.9995519]]],
    taxi: [[[83.1978277, 22.9878367], [83.1976011, 22.9877134], [83.1965062, 22.9874131], [83.1961700, 22.9874600]]], stand: [[83.1980500, 22.9876000, 250, 0]], tower: [83.1974, 22.9884] },
  bhilai: { id: 'bhair', hi: 'भिलाई', en: 'Bhilai', run: [[81.3750847, 21.2899271], [81.3840476, 21.2985915]], no: ['05', '23'], w: 29,
    apron: [[[81.3804806, 21.2930353], [81.3809289, 21.2926306], [81.3817993, 21.2934676], [81.3814251, 21.2938054], [81.3809610, 21.2934972]], [[81.3826526, 21.2946650], [81.3818719, 21.2953594], [81.3814553, 21.2948806], [81.3816861, 21.2946977], [81.3818674, 21.2948624], [81.3823334, 21.2943640], [81.3825029, 21.2945217]]],
    taxi: [[[81.3825231, 21.2946560], [81.3811903, 21.2958294], [81.3810200, 21.2959750]], [[81.3810500, 21.2931200], [81.3807813, 21.2933245], [81.3796630, 21.2943530]]], stand: [[81.3809300, 21.2930100, 316, 0], [81.3814300, 21.2934900, 316, 0], [81.3820200, 21.2949900, 316, 0]], hall: [[81.3811500, 21.2928100], [81.3815500, 21.2931950]], tower: [81.3822, 21.2941], yard: 1 },
};
export const AIRPORTS = Object.keys(AIR);
const TAR = rgb('#4a4d50'), SHOULDER = rgb('#6d6a60'), CON = rgb('#a8a69c'), CON2 = rgb('#9b998f'), PAINT = rgb('#e9e8e0'), YELL = rgb('#d9a92a'), WH = rgb('#f4f5f3'), GREY = rgb('#c3c8cc'), DARK = rgb('#23282d'), GLASS = rgb('#27435a'), RED = rgb('#c23a2a'), SAF = rgb('#e8862a'), GRN = rgb('#2f7d4f'), LIT = rgb('#fff3cf');
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), ease = (t) => t * t * (3 - 2 * t);

/** An aircraft that stands on the ground at the origin with its nose towards +z. jet: two engines below the wing; else a high wing with propellers. */
function craft(m, jet, spin = true) {
  const R = jet ? 1.95 : 1.42, L = jet ? 36 : 26, H = jet ? 3.5 : 2.55, N = LITE.v ? 10 : 16, z0 = -L / 2, col = (a) => Math.cos(a) > .25 ? WH : Math.cos(a) > -.15 ? WH : GREY;
  // body: rings from the tail to the nose, [part of the length, size, lift]
  const S = [[0, .08, .95], [.05, .3, .8], [.14, .62, .42], [.24, .9, .12], [.32, 1, 0], [.82, 1, 0], [.89, .93, -.03], [.945, .72, -.1], [.98, .42, -.19], [1, .08, -.27]].map(([t, k, y]) => Array.from({ length: N + 1 }, (_, i) => { const a = i / N * 6.2832; return [Math.sin(a) * R * k, H + y * R + Math.cos(a) * R * k, z0 + t * L, a]; }));
  for (let i = 0; i + 1 < S.length; i++) for (let j = 0; j < N; j++) { const a = S[i][j], b = S[i + 1][j], c = S[i + 1][j + 1], d = S[i][j + 1], u = (a[3] + d[3]) / 2, side = Math.sin(u); let k = col(u); if (i < 3 && !jet) k = SAF; if (i < 2 && jet) k = GRN; if (i === 6 && Math.cos(u) > .25 && Math.cos(u) < .95) k = GLASS; const y = Math.cos(u); if (i === 4 && y < .05 && y > -.35 && Math.abs(side) > .5) k = jet ? GRN : SAF; m.quad(d, c, b, a, k); }
  const nw = jet ? 26 : 17; for (const s of [1, -1]) for (let i = 0; i < nw; i++) { const z = z0 + L * (.33 + .47 * i / (nw - 1)); m.box(s * R * .965, H + R * .24, z, .06, .42, .28, GLASS); } for (const s of [1, -1]) { m.box(s * R * .97, H - R * .38, z0 + L * .8, .07, 1.75, .8, GREY); if (jet) m.box(s * R * .97, H - R * .38, z0 + L * .28, .07, 1.75, .8, GREY); }
  // a flat part between two profiles: [x, y, z front, chord, thickness]
  const wing = (A, B, c, tip) => { for (const s of [1, -1]) { const q = ([x, y, z, ch, t]) => [[x * s, y, z], [x * s, y + t, z - ch * .35], [x * s, y + t * .2, z - ch], [x * s, y - t * .25, z - ch * .4]], a = q(A), b = q(B); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, p = [a[i], a[j], b[j], b[i]]; if (s < 0) p.reverse(); m.quad(...p, c); } const e = [...b]; if (s > 0) e.reverse(); m.quad(...e, tip || c); } };
  if (jet) { wing([1.2, H - 1, z0 + L * .6, 7.2, .8], [16.6, H + .5, z0 + L * .4, 1.8, .25], GREY, GRN); wing([.4, H + 1, z0 + L * .13, 3.8, .4], [6, H + 1.5, z0 + L * .06, 1.4, .15], GREY); for (const s of [1, -1]) { const x = s * 5.6, z = z0 + L * .555; m.rod([x, H - 1.6, z - 1.6], [x, H - 1.6, z + 2.2], .98, GRN, 1.02, 14); m.rod([x, H - 1.6, z + 2.2], [x, H - 1.6, z + 2.5], 1.02, GREY, .95, 14); m.rod([x, H - 1.6, z + 2.26], [x, H - 1.6, z + 2.52], .8, DARK, .8, 14); m.rod([x, H - 1.6, z - 2.6], [x, H - 1.6, z - 1.6], .5, DARK, .85, 12); m.box(x, H - .9, z, .25, .8, 3, WH); m.box(s * 16.6, H + .45, z0 + L * .37, .12, 1.6, 1.3, GRN, 0, .7, .6); } }
  else { const y = H + R * .92; m.box(0, y - .35, z0 + L * .57, 2.1, .75, 4.4, WH, 0, .8, .8); wing([.8, y + .3, z0 + L * .63, 2.9, .42], [5, y + .3, z0 + L * .63, 2.9, .42], GREY); wing([5, y + .3, z0 + L * .63, 2.9, .42], [13.4, y + .45, z0 + L * .605, 1.6, .22], GREY, SAF); for (const s of [1, -1]) { const x = s * 4, z = z0 + L * .63; m.rod([x, y - .05, z - 3.2], [x, y - .05, z + 1.9], .5, WH, .58, 12); m.rod([x, y - .05, z + 1.9], [x, y - .05, z + 2.5], .5, DARK, .12, 12); if (!spin) for (let i = 0; i < 6; i++) { const a = i * 1.0472 + .3; m.rod([x, y - .05, z + 2.1], [x + Math.sin(a) * 1.9, y - .05 + Math.cos(a) * 1.9, z + 2.1], .07, DARK, .11, 4); } } }
  // fin, and for the propeller plane the tail on top of it
  { const h = jet ? 6.2 : 4.6, y = H + R * .7, zb = z0 + L * (jet ? .16 : .19), c0 = jet ? 5.4 : 4.4, c1 = jet ? 2.2 : 2.3, zt = z0 + L * .045 + c1 * .5, f = jet ? GRN : SAF; for (const s of [1, -1]) { const a = [.16 * s, y, zb], b = [.09 * s, y + h, zt], c = [.09 * s, y + h, zt - c1], d = [.16 * s, y, zb - c0]; s > 0 ? m.quad(a, d, c, b, f) : m.quad(a, b, c, d, f); m.quad([0, y, zb + .35], ...(s > 0 ? [[.16, y, zb], [.09, y + h, zt], [0, y + h, zt + .2]] : [[0, y + h, zt + .2], [-.09, y + h, zt], [-.16, y, zb]]), WH); } m.box(0, y + h, zt - c1 / 2, .3, .1, c1, WH); if (!jet) wing([.1, y + h, zt + .1, 2, .2], [3.7, y + h, zt - .3, 1.2, .12], GREY); }
  // wheels
  const W0 = (x, z, r) => { m.cyl(x - .16, r, z, r, .32, DARK, 10, 'x'); m.rod([x, r, z], [x * .8, H - R * .6, z], .1, GREY, .1, 5); }; for (const x of [-.22, .22]) W0(x, z0 + L * .87, jet ? .42 : .34); for (const x of jet ? [-3.2, -2.5, 2.5, 3.2] : [-1.95, 1.95]) W0(x, z0 + L * (jet ? .45 : .5), jet ? .58 : .45); if (!jet) for (const s of [1, -1]) m.box(s * 1.5, H - R - .15, z0 + L * .5, 1.1, .8, 3.6, WH, 0, .8, .7);
  return m;
}

/** Everything on the ground. Called while the places are built; S.sign and S.pic as for the others. */
export function airfield(S, P) {
  const W = S.W, D = AIR[W.reg.id], p = D && P[D.id]; if (!p) return null;
  const at = ([a, b]) => W.at(a, b), A = at(D.run[0]), B = at(D.run[1]), len = Math.hypot(B[0] - A[0], B[1] - A[1]), h = Math.atan2(B[0] - A[0], B[1] - A[1]), sx = Math.sin(h), sz = Math.cos(h), on = (s, o) => [A[0] + sx * s + sz * o, A[1] + sz * s - sx * o], m = new MB(), l = new MB(), apron = D.apron.map((q) => q.map(at)), taxi = D.taxi.map((q) => q.map(at));
  // what stands in the way goes: houses, trees and fields
  const keep = [], line = (a, b, r) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / (r * .9))); for (let i = 0; i <= n; i++) keep.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, r]); }; line(on(-60, 0), on(len + 60, 0), D.w / 2 + 34); for (const t of taxi) for (let i = 1; i < t.length; i++) line(t[i - 1], t[i], 24); for (const q of apron) { const x = q.reduce((s, v) => s + v[0], 0) / q.length, z = q.reduce((s, v) => s + v[1], 0) / q.length; keep.push([x, z, Math.max(...q.map((v) => Math.hypot(v[0] - x, v[1] - z))) + 10]); }
  const b = W.b, x0 = Math.min(...keep.map((k) => k[0] - k[2])), x1 = Math.max(...keep.map((k) => k[0] + k[2])), z0 = Math.min(...keep.map((k) => k[1] - k[2])), z1 = Math.max(...keep.map((k) => k[1] + k[2])); for (let i = 0; i < b.n; i++) if (b.x[i] > x0 && b.x[i] < x1 && b.z[i] > z0 && b.z[i] < z1 && keep.some((k) => Math.hypot(k[0] - b.x[i], k[1] - b.z[i]) < k[2] + 2)) b.w[i] = b.d[i] = .01; W.open.push(...keep);
  // the runway and its paint, in pieces, because fog and light are worked out at the corners
  const strip = (M, s0, s1, o0, o1, y, c, step = 60) => { for (let s = s0; s < s1 - .01; s += step) { const e = Math.min(s1, s + step), q = [on(s, o0), on(e, o0), on(e, o1), on(s, o1)].map(([x, z]) => [x, y, z]); M.quad(q[0], q[1], q[2], q[3], c, [0, 1, 0]); } }, half = D.w / 2;
  strip(m, -60, len + 60, -half - 7, half + 7, .05, SHOULDER); strip(m, 0, len, -half, half, .07, TAR);
  strip(l, 30, len - 30, -half + .4, -half + 1.3, .09, PAINT); strip(l, 30, len - 30, half - 1.3, half - .4, .09, PAINT); for (let s = 110; s < len - 130; s += 50) strip(l, s, s + 30, -.45, .45, .09, PAINT);
  for (const e of [0, 1]) { const f = (s) => e ? len - s : s, bar = (a, c, o, w) => strip(l, Math.min(f(a), f(c)), Math.max(f(a), f(c)), o - w / 2, o + w / 2, .09, PAINT); for (let k = 0; k < D.w / 7.5; k++) for (const s of [-1, 1]) bar(8, 38, s * (2.6 + k * 3.4), 1.8); for (const s of [-1, 1]) { bar(300, 345, s * 8, 5); for (const k of [150, 450]) bar(k, k + 22, s * 7.5, 3); } }
  // aprons, taxiways, lines on them
  for (const q of apron) { const v = q.map(([x, z]) => new THREE.Vector2(x, z)); for (const t of THREE.ShapeUtils.triangulateShape(v, [])) { const a = t.map((i) => [q[i][0], .08, q[i][1]]), up = (a[1][2] - a[0][2]) * (a[2][0] - a[0][0]) - (a[1][0] - a[0][0]) * (a[2][2] - a[0][2]); if (up < 0) a.reverse(); m.quad(a[0], a[1], a[2], a[2], CON, [0, 1, 0]); } }
  const way = (M, t, w, y, c) => { for (let i = 1; i < t.length; i++) { const [a, b] = [t[i - 1], t[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = (b[0] - a[0]) / d, v = (b[1] - a[1]) / d, n = Math.ceil(d / 50); for (let k = 0; k < n; k++) { const e = (s, o) => [a[0] + u * s + v * o, y, a[1] + v * s - u * o], p0 = d * k / n, p1 = d * (k + 1) / n; M.quad(e(p0, -w / 2), e(p1, -w / 2), e(p1, w / 2), e(p0, w / 2), c, [0, 1, 0]); } } }; for (const t of taxi) { way(m, t, 16, .065, CON2); for (const q of t.slice(1, -1)) m.cyl(q[0], 0, q[1], 8, .065, CON2, 16); way(l, t, .35, .1, YELL); }
  // aircraft that stand here; the first small one is the player's
  const M3 = S.m, put = (jet, x, z, a) => { const t = craft(new MB(), jet, false), c = Math.cos(a), s = Math.sin(a), st = M3.p.length / 3; for (let i = 0; i < t.p.length; i += 3) { const [X, Y, Z] = [t.p[i], t.p[i + 1], t.p[i + 2]], [u, v, w] = [t.n[i], t.n[i + 1], t.n[i + 2]]; M3.p.push(x + X * c + Z * s, Y, z - X * s + Z * c); M3.n.push(u * c + w * s, v, -u * s + w * c); M3.c.push(t.c[i], t.c[i + 1], t.c[i + 2]); } for (const i of t.i) M3.i.push(i + st); const L = jet ? 34 : 24; for (let k = -L / 2 + 2; k <= L / 2 - 2; k += 3) W.solid(x + s * k, z + c * k, jet ? 1.9 : 1.4); };
  for (const [a, b, d, jet] of D.stand) { const [x, z] = at([a, b]); put(jet, x, z, Math.PI - d * Math.PI / 180); }
  const box = (x, y, z, w, H, d, c, a, ...r) => S.m.box(x, y, z, w, H, d, c, a, ...r);
  // Raipur: a long glass hall behind the noses, with a bridge to each jet
  if (D.hall) { const [a, c] = D.hall.map(at), d = Math.hypot(c[0] - a[0], c[1] - a[1]), t = Math.atan2(c[0] - a[0], c[1] - a[1]), n = [Math.cos(t), -Math.sin(t)], far = Math.sign((on(len / 2, 0)[0] - a[0]) * n[0] + (on(len / 2, 0)[1] - a[1]) * n[1]) || 1, H = (u, o) => [(a[0] + c[0]) / 2 + Math.sin(t) * u - n[0] * far * o, (a[1] + c[1]) / 2 + Math.cos(t) * u - n[1] * far * o], w = d + 44, face = Math.atan2(n[0] * far, n[1] * far);
    const q = (u, y, o, bw, bh, bd, k) => { const [x, z] = H(u, o); box(x, y, z, bw, bh, bd, k, face); }; q(0, 0, 13, w, 1, 18, GREY); q(0, 1, 13, w - 1, 8.4, 17, GLASS); for (let u = -w / 2 + .5; u <= w / 2; u += 5.4) for (const o of [4.4, 21.6]) q(u, .5, o, .35, 9, .35, WH); q(0, 4.9, 13, w - .4, .7, 17.8, WH); q(0, 9.4, 13, w + 5, .5, 24, WH); q(0, 9.9, 13, w * .8, 1.1, 12, GREY); for (let u = -w / 2 + 4; u < w / 2; u += 8) { const [x, z] = H(u, 13); W.solid(x, z, 9); }
    for (const [lo, la, , jet] of D.stand) if (jet) { const [x, z] = at([lo, la]), u = (x - (a[0] + c[0]) / 2) * Math.sin(t) + (z - (a[1] + c[1]) / 2) * Math.cos(t) + 6.4; q(u, 3.4, -5, 2.6, 2.7, 20, GREY); q(u, 4, -5, 2.7, 1.2, 18, GLASS); q(u, 0, -12, .7, 3.4, .7, DARK); q(u - 1.6, 3.2, -14.2, 4, 3.1, 3.4, WH); { const [X, Z] = H(u, -12); W.solid(X, Z, .8); } } }
  // the tower
  { let [x, z] = at(D.tower); for (let r = 0; r < 60 && (W.onRoad(null, x, z, 5) || W.inWater(x, z)); r += 6) { x += sz * 6; z -= sx * 6; } const n = LITE.v ? 10 : 16; box(x, 0, z, 11, 4, 9, WH, h); box(x, 4, z, 11.6, .4, 9.6, SAF, h); S.m.cyl(x, 0, z, 2.6, 17, WH, n, 'y', 2.2); for (const y of [7, 11, 15]) S.m.cyl(x, y, z, 2.62, .5, SAF, n); S.m.cyl(x, 17, z, 2.3, 1.4, GREY, 8, 'y', 4); S.m.cyl(x, 18.4, z, 3.7, 2.6, GLASS, 8, 'y', 4.3); S.m.cyl(x, 21, z, 4.8, .5, WH, 8); S.m.cyl(x, 21.5, z, .12, 4, RED, 5); W.solid(x, z, 6); }
  // Bhilai: the terminal stands in open land, so it gets a paved yard with parking lines down to the road, hedges and lamps (made up)
  { const q = D.yard && S.standsAt?.find((k) => k[0] === D.id); if (q) { const f = q[1], w = q[2] + 6, [fx, fz] = f.at(0, 0), far = Math.max(14, Math.min(44, Math.hypot(p.rx - fx, p.rz - fz) - 4)); for (let u = -w / 2; u <= w / 2; u += 9) for (let o = 4; o < far; o += 9) W.open.push([...f.at(u, o), 9]);
    const flat = (u, o, a, b, y, c, M = l) => { const k = [[u - a / 2, o - b / 2], [u + a / 2, o - b / 2], [u + a / 2, o + b / 2], [u - a / 2, o + b / 2]].map(([i, j]) => { const [x, z] = f.at(i, j); return [x, y, z]; }), up = (k[1][2] - k[0][2]) * (k[2][0] - k[0][0]) - (k[1][0] - k[0][0]) * (k[2][2] - k[0][2]); if (up < 0) k.reverse(); M.quad(...k, c, [0, 1, 0]); };
    flat(0, 5, w, 9, .07, CON, m); flat(0, 9.5 + (far - 9.5) / 2, w, far - 9.5, .06, TAR, m); for (let u = -w / 2 + 3; u <= w / 2 - 3; u += 3) if (Math.abs(u) > 9) flat(u, far - 5.5, .12, 5, .09, PAINT); for (let u = -6; u <= 6; u += 1.2) flat(u, 12, .6, 3, .09, PAINT);
    for (const s of [-1, 1]) { for (let u = 9; u < w / 2; u += 5) { const [x, z] = f.at(s * (u + 2), far - 1.6); if (!W.onRoad(null, x, z, 1)) S.m.box(x, 0, z, 4.6, .8, 1, rgb('#4f7d34'), f.a); } const [x, z] = f.at(s * (w / 2 - 1), 10.5); S.m.rod([x, 0, z], [x, 7, z], .09, GREY, .06, 6); S.m.box(x, 7, z, 1.6, .15, .4, LIT, f.a); } } }
  // windsock beside the runway
  { const [x, z] = on(len * .5, half + 26); S.m.cyl(x, 0, z, .09, 6, WH, 6); for (let i = 0; i < 5; i++) S.m.rod([x + i * .62, 5.8 - i * .06, z], [x + (i + 1) * .62, 5.8 - (i + 1) * .06, z], .42 - i * .05, i % 2 ? WH : SAF, .37 - i * .05, 8); }
  const lamps = []; for (let s = 0; s <= len; s += 60) for (const o of [-half - 2, half + 2]) { const [x, z] = on(s, o); lamps.push(x, .5, z); }
  const field = { D, p, len, h, on, w: D.w, m, l, lamps, stand: at(D.stand.find((q) => !q[3])), sign: S.sign };
  return field;
}

const V0 = 66, GO = 62, SLOPE = .088;
/** The player's aircraft and what it does. on: '' | 'go' (to another map) | 'free' | 'land'. */
export class Air {
  constructor(W, scene) {
    this.W = W; this.scene = scene; this.on = ''; const F = this.F = W.sites.air; if (!F) return; { const [a, b] = AIR[W.reg.id].run.map((q) => W.at(...q)); W.land.stops.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 + 150]); W.land.fresh(); } this.top = cl(W.q.view * .3, 84, 170);
    const lay = (m, k, pic) => { const o = new THREE.Mesh(m.geo(), new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -k, polygonOffsetUnits: -k * 4 })); o.receiveShadow = true; o.renderOrder = k; scene.add(o); return o; }; lay(F.m, 2); lay(F.l, 4); F.m = F.l = null;
    // the runway's numbers
    F.D.no.forEach((t, e) => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#e9e8e0'; x.font = `700 200px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 128, 136); const q = new THREE.CanvasTexture(c); q.colorSpace = THREE.SRGBColorSpace; q.anisotropy = 4; const o = new THREE.Mesh(new THREE.PlaneGeometry(16, 22).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: q, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -20 })), [X, Z] = F.on(e ? F.len - 62 : 62, 0); o.position.set(X, .1, Z); o.rotation.y = F.h + (e ? 0 : Math.PI); o.renderOrder = 5; scene.add(o); });
    this.lamp = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(F.lamps, 3)), new THREE.PointsMaterial({ color: 0xffe9b0, size: 1.5 })); scene.add(this.lamp);
    // Which way to start: where more of the map lies ahead. Landing goes the other way round, so that the way in is over the map too.
    const room = (s, d) => { const [x, z] = F.on(s, 0), u = Math.sin(F.h) * d, v = Math.cos(F.h) * d; return Math.min(u > 0 ? (W.hx - x) / u : (-W.hx - x) / u, v > 0 ? (W.hz - z) / v : (-W.hz - z) / v); }; this.dir = room(0, 1) > room(F.len, -1) ? 1 : -1;
  }
  body() {
    if (this.root) return; const g = this.root = new THREE.Group(), o = new THREE.Mesh(craft(new MB(), 0).geo(), new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 40, specular: 0x333333, side: THREE.DoubleSide })); o.castShadow = this.W.q.shadow > 0; g.add(o); g.rotation.order = 'YXZ'; const m = new THREE.MeshBasicMaterial({ color: 0x20242a, transparent: true, opacity: .28, side: THREE.DoubleSide, depthWrite: false }), b = new THREE.MeshLambertMaterial({ color: 0x23282d }); this.prop = [1, -1].map((s) => { const q = new THREE.Group(); q.add(new THREE.Mesh(new THREE.CircleGeometry(1.95, 24), m)); for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(.16, 3.8, .05), b); f.rotation.z = i * 1.0472; q.add(f); } q.position.set(s * 4, 2.55 + 1.42 * .92 - .05, 13 * -1 + 26 * .63 + 2.15); g.add(q); return q; });
    this.shade = new THREE.Mesh(new THREE.PlaneGeometry(22, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .2, depthWrite: false, map: blot() })); this.scene.add(g, this.shade);
  }
  /** Is the player at the terminal, or beside the plane? */
  close(P) { const F = this.F; if (!F || P.y > 3) return false; const p = F.p; return Math.min(Math.hypot(p.x - P.x, p.z - P.z), Math.hypot(p.rx - P.x, p.rz - P.z)) < 30 || Math.hypot(F.stand[0] - P.x, F.stand[1] - P.z) < 26; }
  /** Towards another map (`to`), or over this one. */
  start(to, way = 0) { this.body(); this.to = to || null; this.way = way; this.left = 0; this.on = to ? 'go' : 'free'; this.t = this.s = this.v = this.y = this.vy = this.bank = this.pitch = this.air = 0; this.h = this.F.h + (this.dir > 0 ? 0 : Math.PI); this.place(this.dir > 0 ? 20 : this.F.len - 20); this.root.visible = this.shade.visible = true; this.done = false; this.back = 0; }
  place(s) { [this.x, this.z] = this.F.on(s, 0); }
  /** Down to the runway. The plane comes in from where the map is. */
  land() { this.body(); const F = this.F, d = -this.dir; this.on = 'land'; this.done = false; this.h = F.h + (d > 0 ? 0 : Math.PI); this.v = GO - 6; this.bank = 0; this.pitch = 0; this.air = 1; this.rest = 1150; this.touch = 170; this.end = d; this.t = 0; this.root.visible = this.shade.visible = true; this.fall(0); }
  /** On the way down: `rest` metres are left to the point of touchdown. */
  fall(dt) { const F = this.F; this.rest -= this.v * dt; const s = this.touch - this.rest; this.place(this.end > 0 ? s : F.len - s); const y = Math.max(0, this.rest) * SLOPE, f = this.rest < 90 ? ease(cl(this.rest / 90, 0, 1)) : 1; this.y = Math.max(y * f, this.rest > 90 ? this.over() : 0); this.pitch = this.rest < 0 ? this.pitch * Math.exp(-dt * 2) : this.rest < 120 ? .09 * (1 - this.rest / 120) - .03 : -.03; if (this.rest <= 0) { if (this.air) { this.air = 0; this.bump = 1; } this.v = Math.max(7, this.v - 5.2 * dt); if (this.v <= 7.1) this.done = true; } }
  /** The lowest height that is safe here: above houses, towers and hills. */
  over() { const W = this.W; return (W.hills?.length ? W.mound(this.x, this.z) : 0) + 14; }
  /** Returns 'gone' when the plane has left for the next map, 'down' after landing, 'bump' at the touch of the wheels. */
  step(dt, inp, zone) {
    if (!this.on) return ''; this.t += dt; this.bump = 0;
    if (this.on === 'land') { this.fall(dt); if (this.done) { this.on = ''; return 'down'; } return this.bump ? 'bump' : ''; }
    if (!this.air) { this.v = Math.min(V0, this.v + 5.4 * dt); if (this.v > 50) this.pitch += (.14 - this.pitch) * dt * 1.6; if (this.v > 57) { this.air = 1; this.t = 0; } }
    else {
      const free = this.on === 'free', low = this.t < 7; let want = 0, to = this.top; if (free && !low) { want = inp.steer; this.aim = cl((this.aim ?? this.top) + ((inp.gas ? 1 : 0) - (inp.brake ? 1 : 0)) * 22 * dt, 34, this.top * 1.3); to = this.aim; } else if (!free && this.t > 5) { const c = wrap(this.way - this.h); want = Math.abs(c) < .15 ? 0 : Math.sign(c); } else this.aim = this.top;
      // before the map ends the plane turns round by itself
      const W = this.W, a = 700, out = Math.max(Math.abs(this.x) - W.hx, Math.abs(this.z) - W.hz) > -a, q = free && !low && (out || (this.back > 0 ? 0 : zone && !zone(this.x + Math.sin(this.h) * 450, this.z + Math.cos(this.h) * 450))); if (q) this.back = 4; if (this.back > 0) { this.back -= dt; const c = wrap(Math.atan2(-this.x, -this.z) - this.h); want = Math.abs(c) < .15 ? 0 : Math.sign(c); if (!want) this.back = 0; }
      this.bank += (want * .5 - this.bank) * Math.min(1, dt * 1.8); this.h = wrap(this.h + this.bank * .62 * dt); this.v += (GO - this.v) * Math.min(1, dt * .4); to = Math.max(to, this.over() + 20); const vy = cl((to - this.y) * .35, -13, low ? 11 : 13); this.vy += (vy - this.vy) * Math.min(1, dt * 1.2); this.pitch += (this.vy / this.v * 1.1 - this.pitch) * Math.min(1, dt * 2); this.y = Math.max(this.y + this.vy * dt, 0); if (!free && this.t > 15 && !this.left) { this.left = 1; return 'gone'; }
    }
    this.x += Math.sin(this.h) * this.v * dt; this.z += Math.cos(this.h) * this.v * dt; return '';
  }
  draw(P) {
    const F = this.F; if (!F) return; this.lamp.visible = U.night.value > .3; if (!this.root) return; if (!this.on) return; const r = this.root; r.position.set(this.x, this.y, this.z); r.rotation.set(-this.pitch, this.h, -this.bank); for (const p of this.prop) p.rotation.z += .9; this.shade.position.set(this.x, .16, this.z); this.shade.rotation.y = this.h; this.shade.material.opacity = .34 * cl(1 - this.y / 90, 0, 1); if (P) { P.x = this.x; P.z = this.z; P.y = this.y; P.h = this.h; P.vx = Math.sin(this.h) * this.v; P.vz = Math.cos(this.h) * this.v; P.vf = this.v; }
  }
  /** 0 from behind, 1 beside the wing, 2 out of the front window. */
  camera(cam, look, mode, dt) {
    const { x, z, h } = this, y = this.y, tall = cam.aspect < .8; if (mode === 2) { cam.position.set(x + Math.sin(h) * 13.4, y + 3.6, z + Math.cos(h) * 13.4); cam.lookAt(x + Math.sin(h + look) * 60, y + 3.6 + Math.sin(this.pitch - .16) * 47, z + Math.cos(h + look) * 60); cam.rotateZ(this.bank * .8); }
    else { const lag = this.lag ??= 0, a = h + look + (mode === 1 ? -1.9 : -this.bank * .45), D = (mode === 1 ? 24 : 33) * (tall ? 1.35 : 1), H = mode === 1 ? 5.5 : 9.5 + Math.min(6, y * .06); this.lag = lag; cam.position.set(x - Math.sin(a) * D, Math.max(1.4, y + H), z - Math.cos(a) * D); cam.lookAt(x + (mode === 1 ? 0 : Math.sin(h) * 9), y + (mode === 1 ? 3 : 2.6 - Math.min(9, y * .09)), z + (mode === 1 ? 0 : Math.cos(h) * 9)); }
    const f = tall ? 74 : 60; if (Math.abs(cam.fov - f) > .1) { cam.fov = f; cam.updateProjectionMatrix(); }
  }
  /** Where the player stands after getting off: at the terminal. */
  exit() { const p = this.F.p; return [p.rx ?? p.x, p.rz ?? p.z]; }
  stop() { this.on = ''; this.done = false; if (this.root) this.root.visible = this.shade.visible = false; }
}
let BLOT; function blot() { if (BLOT) return BLOT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.filter = 'blur(3px)'; x.fillRect(29, 6, 6, 52); x.fillRect(4, 27, 56, 7); x.fillRect(22, 50, 20, 4); return BLOT = new THREE.CanvasTexture(c); }
