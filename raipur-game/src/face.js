// The player's own face: skin, hair, moustache or beard, glasses, something on the head, and the colour of the shirt.
// Only the player and friends get this head; the people in the street keep the light one in people.js.
import { rgb } from './geo.js';

const SK = rgb('#8a5a3c'), HAIR = rgb('#15100d'), DK = rgb('#17181b');
export const SKIN = ['#e3b186', '#c98f62', '#ab744c', '#8a5a3c', '#6d452b', '#4d3020'], HAIRS = ['#15100d', '#3d2517', '#7d3114', '#8f8c88', '#ddd9d1'];
export const SHIRT = ['#d9482b', '#c21f7a', '#1f6fae', '#1f8a4d', '#f2b01e', '#6b3fa0', '#f2efe6', '#2a2d34'];
/** What can be chosen: key, number of choices, and the words on the buttons (none for colours). */
export const CHOICE = [
  ['s', SKIN.length, 'रंग', 'Skin', SKIN],
  ['h', 7, 'चूंदी', 'Hair', ['टकला|Bald', 'छोटे|Short', 'मांग|Parted', 'घुंघरालू|Curly', 'लंबा|Long', 'जूड़ा|Bun', 'बेनी|Braid']],
  ['c', HAIRS.length, 'चूंदी के रंग', 'Hair colour', HAIRS],
  ['b', 5, 'मेंछा-दाढ़ी', 'Moustache, beard', ['नइ|None', 'मेंछा|Moustache', 'अइंठे मेंछा|Curled', 'हल्का दाढ़ी|Stubble', 'दाढ़ी|Beard']],
  ['g', 4, 'चसमा', 'Glasses', ['नइ|None', 'गोल|Round', 'चौकोर|Square', 'करिया|Dark']],
  ['w', 4, 'मूड़ म', 'On the head', ['नइ|None', 'पागा|Pagri', 'खुमरी|Khumri', 'टोपी|Cap']],
  ['t', SHIRT.length, 'कुरता', 'Shirt', SHIRT],
];
const BASE = { m: { s: 2, h: 1, c: 0, b: 0, g: 0, w: 0, t: 0 }, f: { s: 2, h: 6, c: 0, b: 0, g: 0, w: 0, t: 1 } };
/** A complete face from anything: what is missing or out of range becomes the hero's usual look. */
export const faceOf = (f, g) => { const o = { ...BASE[g === 'f' ? 'f' : 'm'] }; for (const [k, n] of CHOICE) if (f && Number.isInteger(f[k]) && f[k] >= 0 && f[k] < n) o[k] = f[k]; return o; };
/** Seven digits, for sending and saving. */
export const packFace = (f) => CHOICE.map(([k]) => f[k]).join('');
export const openFace = (s, g) => faceOf(typeof s === 'string' ? Object.fromEntries(CHOICE.map(([k], i) => [k, s.length === CHOICE.length && /\d/.test(s[i]) ? +s[i] : -1])) : null, g);

/** Gives a finished body its colours: white is the shirt, the usual skin and hair colours become the chosen ones. */
export function recolour(geo, f, white = true) {
  const c = geo.attributes.color, a = c.array, to = [[SK, rgb(SKIN[f.s])], [HAIR, rgb(HAIRS[f.c])]], sh = rgb(SHIRT[f.t]); for (let i = 0; i < a.length; i += 3) {
    if (white && a[i] > .98 && a[i + 1] > .98 && a[i + 2] > .98) { a[i] = sh[0]; a[i + 1] = sh[1]; a[i + 2] = sh[2]; continue; }
    for (const [q, w] of to) if (Math.abs(a[i] - q[0]) + Math.abs(a[i + 1] - q[1]) + Math.abs(a[i + 2] - q[2]) < .002) { a[i] = w[0]; a[i + 1] = w[1]; a[i + 2] = w[2]; break; }
  } c.needsUpdate = true; return geo;
}

// Height above the chin, half width, half depth, how far forward.
const R = [[-.012, .012, .014, .024], [0, .034, .038, .034], [.012, .048, .054, .028], [.04, .066, .078, .017], [.08, .077, .093, .006], [.12, .083, .1, 0], [.17, .087, .104, -.004], [.215, .083, .099, -.008], [.25, .067, .08, -.012], [.275, .04, .048, -.014], [.286, .003, .003, -.014]];
const ring = (h) => { let i = 0; while (i < R.length - 2 && h > R[i + 1][0]) i++; const a = R[i], b = R[i + 1], t = Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0]))); return [1, 2, 3].map((k) => a[k] + (b[k] - a[k]) * t); };
const G = (x, h, x0, h0, sx, sh) => Math.exp(-(((x - x0) / sx) ** 2) - ((h - h0) / sh) ** 2);
/** How far the face stands out (metres) at x to the side and height h. */
const relief = (x, h) => { const s = Math.abs(x); return .009 * G(x, h, 0, .135, .008, .024) + .021 * G(x, h, 0, .105, .0115, .013) + .009 * G(s, h, .012, .099, .007, .007) - .009 * G(s, h, .033, .136, .016, .012) + .005 * G(s, h, .03, .157, .022, .009) + .004 * G(s, h, .048, .103, .02, .018) + .006 * G(x, h, 0, .071, .026, .014) - .003 * G(x, h, 0, .047, .02, .008) + .007 * G(x, h, 0, .02, .022, .015); };
/** A point of the head: a = angle from the front, h = height, out = metres above the skin. */
const at = (a, h, out = 0, plain) => { const [w, d, z] = ring(h), sa = Math.sin(a), ca = Math.cos(a), x = sa * w; return [x + sa * out, h, ca * d + z + ca * out + (ca > 0 && !plain ? relief(x, h) * Math.min(1, ca * 2.5) : 0)]; };

function skin(m, P, C, wrap) { // P[row][column], smooth, seen from outside; rows go up, columns to the left
  const J = P.length, K = P[0].length, o = P.map((r, j) => r.map((p, k) => { const a = P[Math.max(0, j - 1)][k], b = P[Math.min(J - 1, j + 1)][k], c = r[k ? k - 1 : wrap ? K - 2 : 0], d = r[k < K - 1 ? k + 1 : wrap ? 1 : K - 1], u = b.map((q, i) => q - a[i]), v = d.map((q, i) => q - c[i]); let n = [v[1] * u[2] - v[2] * u[1], v[2] * u[0] - v[0] * u[2], v[0] * u[1] - v[1] * u[0]]; const l = Math.hypot(...n); n = l > 1e-9 ? n.map((q) => q / l) : [0, 1, 0]; return m.v(...p, ...n, C(j, k)); }));
  for (let j = 0; j < J - 1; j++) for (let k = 0; k < K - 1; k++) m.i.push(o[j][k], o[j][k + 1], o[j + 1][k], o[j][k + 1], o[j + 1][k + 1], o[j + 1][k]);
}
const mix = (a, b, t) => a.map((q, i) => q + (b[i] - q) * t);

/** The head from the chin (y) up, facing +z. `helmet`: hair and hats stay off the crown. */
export function faceOn(m, y, f, o = {}) {
  const z0 = o.z ?? .012, put = (p) => [p[0], p[1] + y, p[2] + z0], sk = rgb(SKIN[f.s]), hc = rgb(HAIRS[f.c]), K = 48, A = Array.from({ length: K + 1 }, (_, k) => { const t = k / K * 2 - 1; return Math.PI * (.5 * t + .5 * t * t * t); }), H = [-.012, 0, .01, .02, .031, .042, .052, .061, .07, .079, .088, .096, .104, .112, .121, .13, .139, .148, .157, .168, .185, .21, .235, .258, .275, .286];
  // Beard: thicker towards the chin, up to the ears at the sides, open round the mouth.
  const beard = (a, h) => { if (f.b < 3) return 0; const s = Math.abs(a), top = s < .5 ? .058 : s < 1.35 ? .058 + (s - .5) * .06 : .115, k = Math.max(0, Math.min(1, (top - h) / .022 + .5)) * (s > 1.75 ? 0 : s > 1.45 ? (1.75 - s) / .3 : 1), lip = s < .75 && h > .04 ? Math.min(1, Math.max(0, (Math.hypot(Math.sin(a) * .08 / .03, (h - .07) / .017) - 1) * 2.5)) : 1; const mo = s < .42 ? Math.max(0, 1 - Math.abs(h - .087) / .009) : 0; return Math.max(k * lip, mo); };
  const lip = mix(sk, rgb('#8c3a35'), .5), warm = mix(sk, rgb('#a8472f'), .22), dim = mix(sk, rgb('#1a0f0a'), .3);
  skin(m, H.map((h) => A.map((a) => { const b = beard(a, h); return put(at(a, h, b * (f.b === 4 ? .009 + .012 * Math.max(0, .03 - h) / .03 : .0015))); })), (j, k) => { const a = A[k], h = H[j], x = Math.sin(a) * .08, s = Math.abs(x), ca = Math.cos(a), b = beard(a, h); let c = sk; if (ca > 0) { c = mix(c, warm, Math.min(1, G(s, h, .046, .1, .018, .016) * .7 + G(x, h, 0, .1, .014, .012) * .5)); c = mix(c, dim, Math.min(1, G(s, h, .033, .135, .018, .012) * .55)); } return b > .02 ? mix(c, hc, Math.min(1, b * (f.b === 4 ? 1.3 : .55))) : c; }, true);
  const B = (x, h, out, rx, ry, rz, c, a = 8, b = 6) => { const p = put(at(Math.asin(Math.max(-1, Math.min(1, x / ring(h)[0]))), h, out)); m.ball(p[0], p[1], p[2], rx, ry, rz, c, c, a, b); }, W = rgb('#efe9e0'), IR = rgb(f.s < 2 ? '#5b3a1e' : '#2e1a10');
  B(0, .0752, .0005, .0215, .0052, .0065, mix(lip, sk, .15), 12, 5); B(0, .0672, .0008, .019, .0058, .0072, lip, 12, 5); B(0, .0712, .0042, .0175, .0011, .0035, mix(lip, DK, .7), 10, 4);
  for (const s of [-1, 1]) { B(s * .033, .1365, -.0085, .0155, .0098, .0125, W, 12, 8); B(s * .0325, .1362, .0012, .0068, .0072, .0036, IR, 10, 6); B(s * .0325, .1362, .0035, .0034, .0036, .0024, DK, 8, 5); B(s * .031, .1385, .0052, .0012, .0013, .0011, W, 5, 4); B(s * .033, .1445, -.0062, .0172, .0052, .0125, dim, 12, 6); B(s * .0335, .1423, -.0012, .0162, .0015, .0085, DK, 10, 4); B(s * .033, .1282, -.0075, .0155, .0036, .012, mix(sk, dim, .5), 10, 5);
    { const Q = (i) => { const x = s * (.013 + i * .0062); return put(at(Math.asin(x / ring(.16)[0]), .1565 + Math.sin(i / 6 * 2.5 + .3) * .0055, .0008)); }, th = (i) => (f.h < 5 ? .0034 : .0024) * (1 - Math.abs(i - 2) * .13); for (let i = 0; i < 6; i++) m.rod(Q(i), Q(i + 1), th(i), mix(HAIR, hc, .8), th(i + 1), 6); }
    const e = put([s * .087, .118, -.012]); m.ball(e[0], e[1], e[2], .011, .029, .019, sk, sk, 8, 7); m.ball(e[0] + s * .007, e[1] + .002, e[2] + .005, .006, .017, .009, dim, dim, 7, 5); if (f.h > 4) m.ball(e[0] + s * .006, e[1] - .031, e[2] + .004, .0055, .0055, .0055, rgb('#e8b53a'), rgb('#e8b53a'), 6, 5); }
  if (f.b === 1 || f.b === 2 || f.b === 4) for (const s of [-1, 1]) { const n = 9, c2 = f.b === 2, Q = (i) => { const t = i / n, x = s * (.002 + t * (c2 ? .036 : .026)); return put(at(Math.asin(x / ring(.087)[0]), .0868 - t * t * (c2 ? .004 : .009) + (c2 ? Math.max(0, t - .5) ** 2 * .085 : 0), .003 + (c2 ? t * .004 : 0))); }, th = (i) => (c2 ? .0066 : .0054) * (1 - (i / n) ** 2 * .85); for (let i = 0; i < n; i++) m.rod(Q(i), Q(i + 1), th(i), hc, th(i + 1), 7); }
  if (f.g) { const E = f.g === 2 ? rgb('#101114') : f.g === 3 ? rgb('#17181b') : rgb('#b98a3a'), w = f.g === 1 ? .0014 : .0024, zf = at(0, .137)[2] + .013, q = f.g === 1 ? .0205 : .0205, n = f.g === 1 ? 16 : 24, P = (s, a) => { const k = f.g === 1 ? 1 : (Math.abs(Math.cos(a)) ** 5 + Math.abs(Math.sin(a)) ** 5) ** -.2; return put([s * .034 + Math.cos(a) * q * k * (f.g === 1 ? 1 : 1.12), .135 + Math.sin(a) * q * k * (f.g === 1 ? 1 : .82), zf - Math.abs(Math.cos(a) * s > 0 ? Math.cos(a) * .005 : 0)]); };
    for (const s of [-1, 1]) { for (let i = 0; i < n; i++) m.rod(P(s, i / n * 6.2832), P(s, (i + 1) / n * 6.2832), w, E, w, 5); m.rod(put([s * .058, .139, zf - .004]), put([s * .09, .136, .004]), w, E, w, 5); if (f.g === 3) { const c = put([s * .034, .135, zf]); { const l = Array.from({ length: 24 }, (_, i) => P(s, i / 24 * 6.2832)), o = m.v(...c, 0, 0, 1, DK), v = l.map((p) => m.v(...p, s * (p[0] - c[0]) * 8, 0, 1, DK)); for (let i = 0; i < 24; i++) m.i.push(o, v[i], v[(i + 1) % 24]); }; } } m.rod(put([-.0125, .14, zf]), put([.0125, .14, zf]), w, E, w, 5); }
  hair(m, f, put, hc, o.helmet || f.w); if (!o.helmet && f.w) hat(m, f.w, put);
}
/** Hair as a shell over the skull, from the crown down to the hairline of the style. `flat`: something is worn on top of it. */
function hair(m, f, put, c, flat) {
  if (!f.h) return; const h = f.h, N = 32, J = 12, line = (a) => { const s = Math.abs(a); if (s < .75) return .212 - (h === 2 ? a * .012 : 0) - s * .012; if (s < 1.25) return .203 - (s - .75) * .1; if (s < 1.62) return h > 3 ? .13 : .152 - (s - 1.25) * .12; if (h < 4) return .131 - Math.min(1, (s - 1.62) / .75) * .08; if (h === 4) return -.12 + Math.max(0, 1.8 - s) * 1.1; return .13 - Math.min(1, (s - 1.62) / .5) * .07; }, thick = { 1: .008, 2: .013, 3: .024, 4: .012, 5: .008, 6: .008 }[h] * (flat ? .45 : 1), hi = mix(c, [1, .9, .75], .035);
  const P = [], C = []; for (let j = 0; j <= J; j++) { const r = [], q = []; for (let k = 0; k <= N; k++) { const a = -Math.PI + k / N * 6.28319, bot = line(a), t = j / J, y = bot + (.286 - bot) * (1 - (1 - t) ** (h === 4 ? 1.7 : 1.35)), lift = Math.min(1, t * 5 + (h === 4 && bot < 0 ? .8 : .12)), wave = h === 3 ? .006 * Math.sin(a * 9 + j * 2.4) * Math.sin(j * 1.9 + k) : .0016 * Math.sin(a * 23 + (h === 2 ? j * .8 : 0)), top = h === 2 && !flat ? .012 * Math.max(0, Math.cos(a - .5)) * Math.max(0, 1 - Math.abs(y - .25) / .06) : 0; const p = at(a, Math.max(y, .09), (thick + wave) * lift + top, true); p[1] = y + (y > .2 ? thick * .9 * Math.min(1, (y - .2) / .06) : 0); if (y < .09) { const w = (.09 - y) / .22; p[0] *= 1 + w * 1.15; p[2] = p[2] * (1 - w * .25) - w * .006; } r.push(put(p)); q.push((k + (h === 3 ? j : 0)) % 3 ? c : hi); } P.push(r); C.push(q); }
  skin(m, P, (j, k) => C[j][k], true); if (h === 4) skin(m, P.map((r) => r.slice().reverse()), () => mix(c, [0, 0, 0], .4), true); // long hair is seen from inside too, beside the neck
  if (h === 3 && !flat) for (let i = 0; i < 46; i++) { const a = i * 2.39996, y = .17 + (i % 23) / 23 * .115; if (y < line(((a + Math.PI) % 6.28319) - Math.PI) + .01) continue; const p = put(at(a, y, .017, true)); m.ball(p[0], p[1] + .008, p[2], .016, .015, .016, i % 3 ? c : hi, c, 6, 5); }
  if (h === 5) { const p = put([0, .2, -.135]); m.ball(...p, .05, .048, .042, c, c, 12, 9); m.ball(p[0], p[1], p[2] - .008, .026, .025, .04, hi, hi, 10, 7); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; m.ball(p[0] + Math.cos(a) * .045, p[1] + Math.sin(a) * .043, p[2] + .012, .009, .009, .008, rgb('#fff2d8'), rgb('#fff2d8'), 5, 4); } }
  if (h === 6) { for (let i = 0; i < 9; i++) { const p = put([(i % 2 ? .007 : -.007), .06 - i * .047, -.112 - Math.sin(i / 8 * 2.2) * .04]); m.ball(...p, .025 - i * .0011, .031, .023 - i * .001, i % 2 ? c : hi, c, 8, 6); } const p = put([0, -.375, -.152]); m.ball(...p, .022, .02, .022, rgb('#e8b53a'), rgb('#e8b53a'), 7, 5); m.ball(p[0], p[1] - .045, p[2], .017, .036, .017, c, c, 7, 5); }
}
/** Pagri, the bamboo rain hat of the fields (khumri), or a cap. */
function hat(m, k, put) {
  const T = (l, seg = 24, g) => { const [, y, z] = put([0, 0, 0]); m.tube(l.map(([h, a, b, c, dz = -.006]) => [y + h, a, b, 0, z + dz, c]), seg, g); };
  if (k === 1) { const a = rgb('#c1272d'), b = rgb('#f3ead6'); for (let i = 0; i < 5; i++) { const h = .185 + i * .021, r = .113 - i * i * .0036; T([[h - .012, r - .016, r + .001, i % 2 ? b : a], [h - .006, r, r + .017, i % 2 ? b : a], [h + .006, r + .002, r + .018, i % 2 ? b : a], [h + .016, r - .016, r + .001, i % 2 ? b : a]], 24, (q, j) => 1 + (j && j < 3 ? .025 * Math.sin(q * 3 + i * 1.7) : 0)); } T([[.27, .07, .085, a], [.292, .045, .055, a], [.3, .004, .004, a]]); const p = put([.03, .05, -.125]); m.box(p[0], p[1], p[2], .055, .15, .012, a, .1); m.box(p[0], p[1], p[2] - .001, .057, .018, .014, b, .1); }
  if (k === 2) { const a = rgb('#d9b56a'), b = rgb('#a97c37'); T([[.192, .262, .262, b], [.2, .272, .272, b], [.21, .262, .262, a], [.235, .19, .19, a], [.262, .12, .12, a], [.3, .055, .055, b], [.326, .012, .012, b], [.33, .002, .002, b]], 28, (q, j) => 1 + (j > 1 && j < 6 ? .012 * Math.cos(q * 14) : 0)); T([[.2, .27, .27, b], [.205, .1, .1, b], [.21, .004, .004, b]]); for (const [h, r] of [[.222, .23], [.248, .158]]) T([[h, r, r, b], [h + .004, r + .002, r + .002, b], [h + .008, r - .012, r - .012, b]], 28); }
  if (k === 3) { const a = rgb('#1f4f8a'), b = rgb('#f0b429'); T([[.186, .094, .111, a], [.2, .097, .114, a], [.235, .092, .108, a], [.266, .07, .084, a], [.287, .036, .044, a], [.293, .003, .003, a]], 24); m.ball(...put([0, .294, -.006]), .009, .006, .009, b, b, 7, 5); const y = .19, l = []; for (let i = 0; i <= 10; i++) { const q = -1.15 + i * .23; l.push([Math.sin(q) * .093, Math.cos(q) * .108 - .006, Math.sin(q) * .088, Math.cos(q) * .108 + .066 * Math.cos(q * 1.25)]); } for (let i = 0; i < 10; i++) { const [x0, z0, X0, Z0] = l[i], [x1, z1, X1, Z1] = l[i + 1], d = (x) => y - .012 - x * x * 1.2; m.quad(put([x0, y + .004, z0]), put([X0, d(X0) + .004, Z0]), put([X1, d(X1) + .004, Z1]), put([x1, y + .004, z1]), a); m.quad(put([x0, y, z0]), put([x1, y, z1]), put([X1, d(X1), Z1]), put([X0, d(X0), Z0]), a); m.quad(put([X0, d(X0), Z0]), put([X1, d(X1), Z1]), put([X1, d(X1) + .004, Z1]), put([X0, d(X0) + .004, Z0]), b); } }
}
