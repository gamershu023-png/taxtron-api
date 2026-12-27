// The animals of the Jungle Safari. All drawn here from tubes and balls; one shape for each kind, moved by its shader: legs swing, the head
// goes down to graze, and a resting animal lies down. No file is loaded for them.
import * as THREE from 'three';
import { LITE, MB, rgb } from './geo.js';

const DARK = rgb('#1c1917'), WHITE = rgb('#f3efe4'), HORN = rgb('#4b4036'), mix = (a, b, t) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t), hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return s - Math.floor(s); };

/** Collects a shape; `part` is what the shader moves: [kind 0 body, 1 leg, 2 head; height and place of the joint; which leg]. */
class Shape {
  constructor() { this.m = new MB(); this.a = []; this.k = [0, 0, 0, 0]; }
  end() { for (let n = this.m.p.length / 3 - this.a.length / 4; n > 0; n--) this.a.push(...this.k); }
  part(k) { this.end(); this.k = k; }
  /** A tube through rings [x, y, z, rx, ry, lean]. up: the rings lie flat, for legs. col(u, angle) gives the colour, angle 0 is on top. */
  tube(R, col, seg = 12, up = false) {
    const m = this.m, o = [], N = R.length, q = LITE.v ? Math.max(5, Math.round(seg * .6)) : seg;
    for (let j = 0; j < N; j++) for (let i = 0; i <= q; i++) {
      const [x, y, z, rx, ry, t = 0] = R[j], a = i / q * 6.28318, s = Math.sin(a), c = Math.cos(a), A = R[Math.max(0, j - 1)], B = R[Math.min(N - 1, j + 1)], l = Math.hypot(B[1] - A[1], B[2] - A[2]) || 1, sl = ((A[3] + A[4]) - (B[3] + B[4])) / 2 / l, d = [(B[1] - A[1]) / l, (B[2] - A[2]) / l];
      const n = up ? [s, d[0] * sl, c] : [s, c * Math.cos(t) + d[0] * sl, -c * Math.sin(t) + d[1] * sl], h = Math.hypot(...n) || 1, C = typeof col === 'function' ? col(j / (N - 1), a > Math.PI ? a - 6.28318 : a, i, j) : col;
      o.push(m.v(x + s * rx, up ? y : y + c * ry * Math.cos(t), up ? z + c * ry : z - c * ry * Math.sin(t), n[0] / h, n[1] / h, n[2] / h, C));
    }
    // a triangle whose own direction disagrees with the normal at its corner is turned round
    const T = (a, b, c) => { const P = m.p, n = m.n, v = (q, r) => P[q * 3 + r], u = [0, 1, 2].map((r) => v(b, r) - v(a, r)), w = [0, 1, 2].map((r) => v(c, r) - v(a, r)), k = [0, a, b, c].slice(1).reduce((t, q) => t + (u[1] * w[2] - u[2] * w[1]) * n[q * 3] + (u[2] * w[0] - u[0] * w[2]) * n[q * 3 + 1] + (u[0] * w[1] - u[1] * w[0]) * n[q * 3 + 2], 0); k < 0 ? m.i.push(a, c, b) : m.i.push(a, b, c); };
    for (let j = 0; j + 1 < N; j++) for (let i = 0; i < q; i++) { const a = o[j * (q + 1) + i], c = o[(j + 1) * (q + 1) + i]; T(a, a + 1, c); T(a + 1, c + 1, c); }
  }
  geo() { this.end(); const g = this.m.geo(); g.setAttribute('part', new THREE.BufferAttribute(new Float32Array(this.a), 4)); return g; }
}
/** Values between the points of a list [[u, value...]]. */
const run = (L, u) => { let i = 1; while (i < L.length - 1 && L[i][0] < u) i++; const a = L[i - 1], b = L[i], t = Math.max(0, Math.min(1, (u - a[0]) / (b[0] - a[0] || 1))), e = t * t * (3 - 2 * t); return a.slice(1).map((v, k) => v + (b[k + 1] - v) * e); };

/** Four legs, a body, neck, head and tail. H: height at the shoulder, L: length of the body, all in metres. */
function four(o) {
  const S = new Shape(), { H, L, r, leg = r * .3, col, belly = col, sock = col, neck = .5, up = .9, head = .3, hw = .1, snout = .55, tail = .4, tr = .03, tc = col, coat, hump = 0, rump = 1, muzzle = col } = o, y = H - r, N = LITE.v ? 14 : coat ? 40 : 18, z0 = -L / 2;
  const skin = (u, a, i, j) => { const b = Math.abs(a), k = b > 2.2 ? 1 : b > 1.75 ? (b - 1.75) / .45 : 0, c = coat ? coat(u, a, i, j) : col; return k ? mix(c, belly, k) : c; };
  const prof = [[0, .12, .14, .1], [.05, .55, .6, .06], [.16, .88, .92 * rump, .03], [.35, .93, .9, 0], [.6, .98, 1, -.02], [.8, 1, 1.06, hump], [.93, .8, .92, hump * .7 + .04], [1, .42, .55, .12]];
  S.tube(Array.from({ length: N }, (_, j) => { const u = j / (N - 1), [a, b, h] = run(prof, u); return [0, y + h * r, z0 + u * L, a * r * .82, b * r]; }), skin, o.dots ? 30 : 14);
  // tail
  S.tube(Array.from({ length: 6 }, (_, j) => { const u = j / 5; return [0, y + r * .55 - u * tail * (o.flat ? .25 : .9), z0 + .02 - u * tail * (o.flat ? 1 : .32), tr * (1 - u * (o.tuft ? .35 : .75)), tr * (1 - u * (o.tuft ? .35 : .75)), o.flat ? 0 : -1]; }), coat && !o.plain ? (u, a) => u > .4 && Math.sin(u * 22) > .1 ? DARK : tc : tc, 7);
  if (o.tuft) S.m.ball(0, y + r * .55 - tail * .92, z0 - tail * .32, tr * 2, tr * 3.4, tr * 2, DARK, DARK, 7, 5);
  // legs: 0 and 3 swing together, as in a walk
  const zl = [L / 2 - r * .42, -L / 2 + r * .5]; for (let i = 0; i < 4; i++) { const f = i < 2 ? 0 : 1, s = i % 2 ? 1 : -1, x = s * r * .46, z = zl[f], top = y - r * .1; S.part([1, top, z, f === (i % 2) ? 0 : 3.1416]); const k = f ? 1.25 : 1, back = f ? -.05 * H : 0; S.tube([[x * .8, top + r * .62, z, leg * .3, leg * .4], [x * .9, top + r * .4, z, leg * 1.25 * k, leg * 1.7 * k], [x * .95, top + r * .1, z, leg * 1.5 * k, leg * 2 * k], [x, top - r * .35, z, leg * 1.25 * k, leg * 1.5 * k], [x, top * .52, z + (f ? .02 : 0), leg * .72, leg * .85], [x, top * .42, z + back, leg * .66, leg * .72], [x, H * .1, z + back * .8, leg * .52, leg * .56], [x, H * .045, z + back * .6 + leg * .2, leg * .78, leg * .95], [x, 0, z + back * .6 + leg * .3, leg * .85, leg * 1.15]], (u) => u > .7 ? sock : u > .6 ? mix(col, sock, .6) : col, 8, true); }
  // neck and head in one piece that can bow
  const ny = y + r * (.35 + hump * .5), nz = L / 2 - r * .35; S.part([2, ny, nz, 0]); const e = [0, ny + Math.sin(up) * neck, nz + Math.cos(up) * neck], nr = r * (o.nk || .5);
  S.tube(Array.from({ length: 7 }, (_, j) => { const u = j / 6; return [0, ny + (e[1] - ny) * u, nz - r * .1 + (e[2] - nz + r * .1) * u, nr * (1 - u) + hw * .8 * u, nr * 1.25 * (1 - u) + hw * .95 * u, up * .75]; }), (u, a, i, j) => Math.abs(a) > 2.3 ? belly : coat && !o.plain ? coat(.86 + u * .2, a, i, j) : col, 11);
  const hz = head * 1.02, d = o.down ?? .28, hp = [[0, .7, .75, -.25], [.14, 1, 1, -.05], [.38, .98, .95, 0], [.6, snout, snout * 1.02, .02], [.88, snout * .82, snout * .72, .02], [1, snout * .4, snout * .4, .04]], pt = (u) => { const [a, b, q] = run(hp, u); return [0, e[1] - u * hz * d - q * hw * .3, e[2] - hw * .5 + u * hz, a * hw, b * hw]; };
  S.tube(Array.from({ length: 12 }, (_, j) => pt(j / 11)), (u, a, i, j) => u > .93 ? (o.nose || DARK) : Math.abs(a) > 1.9 ? (o.jaw || belly) : u > .6 ? muzzle : coat && !o.plain ? coat(u * .4, a, i, j) : col, 12);
  const at = (u, a, k = 1) => { const [x, Y, z, rx, ry] = pt(u); return [x + Math.sin(a) * rx * k, Y + Math.cos(a) * ry * k, z]; };
  for (const s of [-1, 1]) { const E = at(.4, s * 1.0, .96); S.m.ball(...E, hw * .13, hw * .13, hw * .13, o.eye || DARK, DARK, 6, 5); const [x, Y, z] = at(.1, s * .75, .9), q = o.ear || .5; if (o.round) S.m.ball(x, Y + hw * q * .5, z, hw * q, hw * q, hw * q * .35, col, DARK, 8, 6); else { const t = [x + s * hw * q * 1.5, Y + hw * q * 1.25, z - hw * .3], b = [x + s * hw * .05, Y + hw * .3, z], c = [x + s * hw * .5, Y - hw * .12, z - hw * .1]; S.m.quad(b, c, t, t, col); S.m.quad(c, b, t, t, mix(col, WHITE, .35)); } }
  if (o.horn) for (const s of [-1, 1]) for (const P of o.horn) { const b = at(.12, s * .4, .8); for (let i = 1; i < P.length; i++) { const A = P[i - 1], B = P[i]; S.m.rod([b[0] + s * A[0], b[1] + A[1], b[2] + A[2]], [b[0] + s * B[0], b[1] + B[1], b[2] + B[2]], A[3], o.hc || HORN, B[3], 6); } }
  if (o.mane) { const A = rgb('#8a5426'), B = rgb('#3f2616'); S.tube(Array.from({ length: 12 }, (_, j) => { const u = j / 11, k = Math.sin(Math.min(1, u * 1.12) * 2.9) ** .6 * (j % 2 ? 1 : .9), q = -.12 + u * 1.12; return [0, ny + (e[1] - ny) * q - r * .1, nz - r * .25 + (e[2] - nz + r * .2) * q, nr * (.55 + 1.05 * k), nr * (.6 + 1.25 * k), up * .75]; }), (u, a, i) => mix(i % 2 ? A : B, B, Math.max(0, .75 - u)), 22); }
  if (o.vee) { const Y = ny - nr * .35, Z = nz + r * .32; for (const s of [-1, 1]) S.m.quad([0, Y - .12, Z + .05], [s * .2, Y + .1, Z - .05], [s * .17, Y + .15, Z - .05], [0, Y - .04, Z + .06], WHITE), S.m.quad([0, Y - .04, Z + .06], [s * .17, Y + .15, Z - .05], [s * .2, Y + .1, Z - .05], [0, Y - .12, Z + .05], WHITE); }
  return { geo: S.geo(), leg: y - r * .1, H, L };
}
/** Crocodile and gharial: long and flat, the belly nearly on the ground. */
function croc({ L, col, belly, snout }) {
  const S = new Shape(), y = .24, P = [[0, .02, .03], [.2, .05, .1], [.42, .15, .16], [.55, .26, .2], [.68, .25, .19], [.76, .14, .13]]; S.tube(Array.from({ length: 26 }, (_, j) => { const u = j / 25 * .76, [a, b] = run(P, u); return [0, y * (.55 + .45 * Math.min(1, u * 2.4)), (u - .55) * L, a * L / 3.4, b * L / 3.6]; }), (u, a, i, j) => Math.abs(a) > 1.9 ? belly : j % 2 ? col : mix(col, DARK, .3), 11);
  for (let i = 0; i < 16; i++) for (const s of [-1, 1]) { const u = .05 + i * .042, [a, b] = run(P, u); S.m.cyl(s * a * L / 3.4 * .45, y * (.55 + .45 * Math.min(1, u * 2.4)) + b * L / 3.6 * .8, (u - .55) * L, .035, .07, mix(col, DARK, .4), 4, 'y', .005); }
  for (const [z, s, p] of [[.62, 1, 0], [.62, -1, 3.1416], [.45, 1, 3.1416], [.45, -1, 0]]) { S.part([1, y, (z - .55) * L, p]); S.m.rod([s * .2 * L / 3.4, y, (z - .55) * L], [s * .42 * L / 3.4, y * .8, (z - .555) * L], .075, col, .06, 6); S.m.rod([s * .42 * L / 3.4, y * .8, (z - .555) * L], [s * .46 * L / 3.4, .02, (z - .53) * L], .055, col, .06, 6); }
  S.part([0, 0, 0, 0]); const g = snout ? [[0, .13, .1], [.25, .14, .11], [.42, .05, .05], [.92, .035, .035], [1, .055, .05]] : [[0, .13, .11], [.3, .16, .12], [.7, .1, .06], [1, .07, .045]]; S.tube(Array.from({ length: 12 }, (_, j) => { const [a, b] = run(g, j / 11); return [0, y + .02, .205 * L + j / 11 * L * .24, a * L / 3.4, b * L / 3.4]; }), (u, a) => Math.abs(a) > 1.8 ? belly : col, 10); for (const s of [-1, 1]) S.m.ball(s * .08 * L / 3.4, y + .13 * L / 3.4, .26 * L, .04, .045, .05, rgb('#c9a83a'), DARK, 6, 5);
  return { geo: S.geo(), leg: y, H: .5, L };
}
/** A duck that swims and a white egret that stands at the water. */
function bird(tall) { const S = new Shape(), m = S.m; if (tall) { m.ball(0, .62, 0, .1, .11, .22, WHITE, WHITE, 9, 7); S.part([2, .66, .14, 0]); m.rod([0, .66, .14], [0, .88, .2], .035, WHITE, .025, 6); m.rod([0, .88, .2], [0, 1.02, .16], .025, WHITE, .022, 6); m.ball(0, 1.04, .19, .035, .035, .06, WHITE, WHITE, 7, 5); m.rod([0, 1.04, .23], [0, 1.02, .38], .014, rgb('#d9a62e'), .004, 5); for (const s of [-1, 1]) { S.part([1, .55, 0, s > 0 ? 0 : 3.1416]); m.rod([s * .04, .55, 0], [s * .04, 0, .02], .012, DARK, .01, 5); } } else { const B = rgb('#8a5a34'); m.ball(0, .08, 0, .13, .11, .24, B, rgb('#6b4426'), 10, 7); m.quad([-.05, .12, -.2], [.05, .12, -.2], [.02, .2, -.36], [-.02, .2, -.36], DARK); m.quad([.05, .12, -.2], [-.05, .12, -.2], [-.02, .2, -.36], [.02, .2, -.36], DARK); m.rod([0, .13, .15], [0, .3, .22], .045, B, .035, 7); m.ball(0, .33, .25, .055, .05, .07, rgb('#d9b27a'), B, 8, 6); m.rod([0, .32, .3], [0, .31, .4], .025, DARK, .015, 5); } return { geo: S.geo(), leg: .5, H: 1, L: .4 }; }

const stripe = (base, dark) => (u, a) => { const k = Math.sin(u * 62 + Math.sin(a * 2.3 + u * 9) * 1.5 + Math.abs(a) * .9), b = Math.abs(a); return b < 2.3 && k > .52 ? dark : b < .25 ? mix(base, dark, .12) : base; };
const spots = (base, spot, p, top = 2) => (u, a, i, j) => Math.abs(a) < top && j % 3 === 1 && (i + (j / 3 | 0) * 2) % 4 === 0 && hash(i, j) < p ? spot : base;
const TAWNY = rgb('#c49a5e'), SPIRAL = [[.02, 0, 0, .025], [.07, .16, -.06, .022], [.05, .3, -.1, .018], [.13, .42, -.15, .014], [.13, .55, -.2, .006]], TINE = (k) => [[[.01, 0, 0, .02 * k], [.14 * k, .26 * k, -.1 * k, .018 * k], [.24 * k, .52 * k, -.12 * k, .014 * k], [.18 * k, .8 * k, -.04 * k, .005]], [[.03, .05, 0, .014 * k], [.08 * k, .2 * k, .14 * k, .004]], [[.24 * k, .52 * k, -.12 * k, .012 * k], [.36 * k, .7 * k, -.24 * k, .004]]];
/** Every kind: [Hindi or Chhattisgarhi name, English name, how to build it, walking speed, how fast it runs away (0: it does not)]. */
export const KIND = {
  chital: ['चीतल', 'Spotted deer', () => four({ H: .92, L: 1.12, r: .25, leg: .062, col: rgb('#b5713a'), belly: WHITE, sock: rgb('#d9c09a'), neck: .42, up: 1.0, head: .27, hw: .085, tail: .24, tc: WHITE, ear: .95, dots: 1, coat: spots(rgb('#b5713a'), WHITE, .95, 1.9), plain: 1, horn: TINE(.72) }), 1, 9],
  hiran: ['चीतल', 'Spotted deer', () => four({ H: .82, L: 1.02, r: .22, leg: .055, col: rgb('#bd7d45'), belly: WHITE, sock: rgb('#d9c09a'), neck: .4, up: 1.0, head: .25, hw: .078, tail: .22, tc: WHITE, ear: 1, dots: 1, coat: spots(rgb('#bd7d45'), WHITE, .95, 1.9), plain: 1 }), 1, 9],
  sambar: ['सांभर', 'Sambar deer', () => four({ H: 1.38, L: 1.7, r: .38, leg: .09, col: rgb('#6b4d37'), belly: rgb('#8a7055'), sock: rgb('#a08564'), neck: .55, up: .95, nk: .55, head: .38, hw: .12, tail: .28, tc: DARK, ear: .95, horn: TINE(1.15) }), 1, 8],
  nilgai: ['नीलगाय', 'Nilgai', () => four({ H: 1.42, L: 1.75, r: .4, leg: .085, col: rgb('#6d7279'), belly: rgb('#8d9196'), sock: WHITE, neck: .62, up: .95, nk: .5, head: .4, hw: .115, tail: .5, tc: rgb('#6d7279'), tuft: 1, hump: .14, rump: .88, ear: .8, horn: [[[.02, 0, 0, .03], [.04, .2, .02, .006]]] }), 1, 8],
  karsayal: ['करिया हिरन', 'Blackbuck', () => four({ H: .8, L: 1.05, r: .21, leg: .05, col: rgb('#3a2a20'), belly: WHITE, sock: rgb('#8a6a4a'), neck: .4, up: 1.05, head: .24, hw: .075, tail: .16, jaw: WHITE, ear: .9, horn: [SPIRAL] }), 1, 11],
  kotri: ['कोटरी', 'Barking deer', () => four({ H: .58, L: .82, r: .17, leg: .042, col: rgb('#a4562a'), belly: rgb('#e2c9a4'), neck: .26, up: .85, head: .2, hw: .062, tail: .16, ear: .85, horn: [[[.02, 0, 0, .014], [.03, .12, -.05, .005]]] }), .9, 8],
  bhalu: ['भालू', 'Sloth bear', () => four({ H: .82, L: 1.45, r: .4, leg: .13, col: rgb('#211d1c'), belly: rgb('#2b2625'), neck: .3, up: .3, nk: .75, head: .42, hw: .17, snout: .48, muzzle: rgb('#a8967c'), jaw: rgb('#8f7f68'), tail: .1, ear: .5, round: 1, vee: 1, hump: .12, sock: DARK }), .9, 0],
  bagh: ['बाघ', 'Royal Bengal tiger', () => four({ H: 1, L: 1.85, r: .33, leg: .12, col: rgb('#d9822b'), belly: WHITE, neck: .32, up: .55, nk: .74, head: .38, hw: .175, snout: .62, muzzle: WHITE, jaw: WHITE, nose: rgb('#b5706a'), tail: .85, tr: .055, eye: rgb('#c9a02a'), ear: .4, round: 1, coat: stripe(rgb('#d9822b'), DARK) }), 1.2, 0],
  safed: ['सफेद बाघ', 'White tiger', () => four({ H: 1, L: 1.85, r: .33, leg: .12, col: rgb('#efebe0'), belly: WHITE, neck: .32, up: .55, nk: .74, head: .38, hw: .175, snout: .62, muzzle: WHITE, jaw: WHITE, nose: rgb('#c98a86'), tail: .85, tr: .055, eye: rgb('#6fa3c4'), ear: .4, round: 1, coat: stripe(rgb('#efebe0'), rgb('#4a4038')) }), 1.1, 0],
  sher: ['सिंह', 'Asiatic lion', () => four({ H: 1.08, L: 1.8, r: .33, leg: .12, col: TAWNY, belly: rgb('#dcc39a'), neck: .36, up: .6, nk: .74, head: .4, hw: .18, snout: .64, muzzle: rgb('#dcc39a'), nose: rgb('#5a3a30'), tail: .85, tr: .04, tuft: 1, eye: rgb('#b8862a'), ear: .38, round: 1, mane: 1 }), 1.1, 0],
  sherni: ['सिंहनी', 'Lioness', () => four({ H: .96, L: 1.65, r: .29, leg: .105, col: TAWNY, belly: rgb('#dcc39a'), neck: .32, up: .55, nk: .72, head: .35, hw: .155, snout: .64, muzzle: rgb('#dcc39a'), nose: rgb('#5a3a30'), tail: .8, tr: .036, tuft: 1, eye: rgb('#b8862a'), ear: .45, round: 1 }), 1.1, 0],
  tendua: ['तेंदुआ', 'Leopard', () => four({ H: .68, L: 1.3, r: .22, leg: .075, col: rgb('#d2a04a'), belly: WHITE, neck: .24, up: .55, nk: .72, head: .27, hw: .115, snout: .62, muzzle: WHITE, jaw: WHITE, tail: .8, tr: .04, ear: .4, round: 1, dots: 1, coat: spots(rgb('#d2a04a'), DARK, .97, 2.3) }), 1.1, 0],
  himal: ['हिमालयी भालू', 'Himalayan black bear', () => four({ H: .88, L: 1.5, r: .42, leg: .14, col: rgb('#1a1817'), belly: rgb('#1f1c1b'), neck: .3, up: .4, nk: .78, head: .38, hw: .18, snout: .5, muzzle: rgb('#5a4636'), tail: .09, ear: .6, round: 1, vee: 1, sock: DARK }), .8, 0],
  gaur: ['गौर, बनभैंसा', 'Gaur', () => four({ H: 1.75, L: 2.4, r: .55, leg: .13, col: rgb('#30221b'), belly: rgb('#3d2c22'), sock: rgb('#d9cdb4'), neck: .5, up: .35, nk: .62, head: .5, hw: .19, snout: .68, muzzle: rgb('#6a5444'), tail: .85, tuft: 1, hump: .3, rump: .82, ear: .7, hc: rgb('#c9b98a'), horn: [[[.04, 0, 0, .06], [.24, .08, 0, .05], [.36, .26, .04, .035], [.28, .44, .08, .01]]] }), .8, 0],
  hippo: ['दरियाई घोड़ा', 'Hippopotamus', () => four({ H: 1.35, L: 2.9, r: .72, leg: .2, col: rgb('#766065'), belly: rgb('#b58c86'), neck: .4, up: .15, nk: .72, head: .82, hw: .34, snout: 1.02, muzzle: rgb('#94757a'), jaw: rgb('#b58c86'), nose: rgb('#94757a'), tail: .25, ear: .22, round: 1, down: .2 }), .5, 0],
  bhediya: ['भेड़िया', 'Indian wolf', () => four({ H: .68, L: 1.0, r: .19, leg: .05, col: rgb('#9a8468'), belly: rgb('#cbbba0'), neck: .27, up: .7, nk: .62, head: .29, hw: .09, snout: .48, tail: .42, tr: .055, ear: .75 }), 1.2, 0],
  magar: ['मगरमच्छ', 'Crocodile', () => croc({ L: 3.2, col: rgb('#5f6245'), belly: rgb('#b9ae83') }), .35, 0],
  gharial: ['घड़ियाल', 'Gharial', () => croc({ L: 3.6, col: rgb('#74734f'), belly: rgb('#c9bf94'), snout: 1 }), .35, 0],
  batak: ['बतख', 'Duck', () => bird(false), .5, 0], bagula: ['बगुला', 'Egret', () => bird(true), .4, 0],
};

/** gait: [how far the legs swing, where in the step, head down 0 to 1, lying 0 to 1]. */
const move = (m) => { m.onBeforeCompile = (s) => { s.vertexShader = `attribute vec4 part; attribute vec4 gait;
  mat2 turnx(float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)); }\n` + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position; vec2 jp = part.yz;
  if (part.x > .5 && part.x < 1.5) { float w = sin(gait.y + part.w) * gait.x, d = max(0., jp.x - position.y); vec2 q = position.yz - jp; float knee = smoothstep(.45, .75, d / jp.x); q.x += knee * max(0., cos(gait.y + part.w)) * gait.x * jp.x * .22; q = turnx(w) * q; q.x *= 1. - .74 * gait.w; q.y += gait.w * d * (jp.y > 0. ? .75 : .5); transformed.yz = jp + q; }
  else if (part.x > 1.5) { transformed.yz = jp + turnx(-gait.z) * (position.yz - jp); }
  else transformed.y += sin(gait.y * 2.) * gait.x * .035;
`); }; m.customProgramCacheKey = () => 'beast'; return m; };
let MAT, DEP; const mats = () => MAT ? [MAT, DEP] : [MAT = move(new THREE.MeshLambertMaterial({ vertexColors: true })), DEP = move(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }))];

/** All animals of one kind in one draw. Each has x, z, h, y and its gait. */
export class Pack {
  constructor(kind, n, parent, shadow) { const K = KIND[kind]; this.kind = kind; this.shape = K[2](); const [m, d] = mats(), g = this.shape.geo; this.gait = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.gait.setUsage(THREE.DynamicDrawUsage); g.setAttribute('gait', this.gait); this.mesh = new THREE.InstancedMesh(g, m, n); this.mesh.customDepthMaterial = d; this.mesh.frustumCulled = false; this.mesh.castShadow = shadow; this.mesh.count = 0; parent.add(this.mesh); this.o = new THREE.Object3D(); }
  begin() { this.mesh.count = 0; }
  add(a) { const i = this.mesh.count++, o = this.o, lie = a.lie || 0; o.position.set(a.x, (a.y || 0) - lie * this.shape.leg * .72, a.z); o.rotation.set(0, a.h, 0); o.scale.setScalar(a.k || 1); o.updateMatrix(); this.mesh.setMatrixAt(i, o.matrix); this.gait.setXYZW(i, a.sw || 0, a.ph || 0, a.bow || 0, lie); }
  end() { this.mesh.instanceMatrix.needsUpdate = this.gait.needsUpdate = true; this.mesh.visible = this.mesh.count > 0; }
}
