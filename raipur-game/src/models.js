// Everything that moves or gets repeated: vehicles, people, cows, trees, street furniture. All original, no real brands.
import * as THREE from 'three';
import { faceOn } from './face.js';
import { MB, rgb, rng } from './geo.js';
import { headOn, trunkOn } from './people.js';
const DK = rgb('#17181b'), GL = rgb('#1c2a33'), TY = rgb('#1a1a1c'), RIM = rgb('#b9bdc0'), WH = rgb('#ffffff'), RED = rgb('#d01818'), AMB = rgb('#ff9a1f'), HEAD = rgb('#fff6d8'), SK = rgb('#8a5a3c'), HAIR = rgb('#15100d');
/** Tyre with rounded shoulders and an alloy rim: a ring, five split spokes and a hub, the same from both sides. */
function alloy(m, x, y, z, r, w, seg = 16) {
  const P = (s, h, a, q) => [x + s * h, y + Math.cos(a) * q, z + Math.sin(a) * q], T = 6.28319, face = (s, a, col) => m.quad(...(s > 0 ? a : a.slice().reverse()), col);
  m.cyl(x - w * .36, y, z, r, w * .72, TY, seg, 'x'); for (const s of [1, -1]) {
    const h = w / 2; for (let k = 0; k < seg; k++) { const a = k / seg * T, b = (k + 1) / seg * T, ring = (h0, q0, h1, q1, c) => face(s, [P(s, h0, a, q0), P(s, h0, b, q0), P(s, h1, b, q1), P(s, h1, a, q1)], c); ring(w * .36, r, h, r * .9, TY); ring(h, r * .9, h, r * .7, TY); ring(h + .004, r * .72, h + .004, r * .62, RIM); ring(h + .004, r * .62, h * .93, r * .6, DK); ring(h * .93, r * .6, h * .93, 0, DK); }
    for (let k = 0; k < 5; k++) for (const e of [-.13, .13]) { const a = k / 5 * T + e, c = k / 5 * T; face(s, [P(s, h + .006, a - .075, r * .66), P(s, h + .006, a + .075, r * .66), P(s, h, c + .22 + e * .8, r * .15), P(s, h, c - .22 + e * .8, r * .15)], RIM); }
    for (let k = 0; k < 8; k++) face(s, [P(s, h + .008, k / 8 * T, r * .17), P(s, h + .008, (k + 1) / 8 * T, r * .17), P(s, h + .012, 0, 0), P(s, h + .012, 0, 0)], RIM);
  }
}
export function wheel(r = .31, w = .2) { const m = new MB(); if (w < .06) thin(m, 0, 0, 0, r, w); else alloy(m, 0, 0, 0, r, w, 20); return m.geo(); }
/** Cycle wheel: a tyre, a rim and spokes, open in between. */
function thin(m, x, y, z, r, w) { const N = 18, P = (a, q, s) => [x + s, y + Math.cos(a) * q, z + Math.sin(a) * q]; for (let i = 0; i < N; i++) { const a = i / N * 6.283, b = (i + 1) / N * 6.283; for (const [q, h, c] of [[r, w / 2, TY], [r * .9, w * .3, RIM]]) { const i0 = q * .92; for (const s of [1, -1]) { const f = [P(a, q, s * h), P(b, q, s * h), P(b, i0, s * h), P(a, i0, s * h)]; if (s < 0) f.reverse(); m.quad(...f, c); } m.quad(P(a, q, -h), P(b, q, -h), P(b, q, h), P(a, q, h), c); m.quad(P(b, i0, -h), P(a, i0, -h), P(a, i0, h), P(b, i0, h), c); } if (i % 2) for (const s of [.004, -.004]) { const k = .006 / r, f = [P(a - k, r * .85, s), P(a + k, r * .85, s), P(a + .3, .02, s), P(a - .3, .02, s)]; if (s < 0) f.reverse(); m.quad(...f, RIM); } } m.cyl(x - .04, y, z, .028, .08, RIM, 6, 'x'); }
const wh = (m, x, y, z, r, w = .2) => { if (w < .045) return thin(m, x, y, z, r, w); alloy(m, x, y, z, r, w, 10); };
/** Cart wheel: a plain tyre and hub. */
const spoked = (m, x, y, z, r, w = .1) => { m.cyl(x - w / 2, y, z, r, w, TY, 12, 'x'); m.cyl(x - w / 2 - .012, y, z, r * .6, w + .024, RIM, 8, 'x'); };
const sec = (hw, y0, y1, r = .1) => [[hw * .8, y0], [hw, y0 + r], [hw, (y0 + y1) / 2], [hw * .985, y1 - r], [hw * .88, y1]];
const top = (h0, y0, h1, y1) => [[h0, y0], [h1 + (h0 - h1) * .12, y1 - .07], [h1 - .07, y1]];
export function person(m, x, y, z, shirt, o = {}) { // seated
  trunkOn(m, y + .04, shirt, { x, z, seg: 9 }); headOn(m, y + .6, o.helmet ? 0 : 1, { x, z, seg: 9 }); if (o.helmet) { m.ball(x, y + .77, z - .005, .135, .135, .15, o.helmet, o.helmet, 10, 7); m.box(x, y + .7, z + .1, .18, .1, .06, rgb('#1c2a33')); }
  if (o.legs !== false) for (const s of [-1, 1]) { const c = o.pants || rgb('#2d3444'), a = [x + s * .09, y + .03, z], b = [x + s * .13, y - .02, z + .4]; m.rod(a, b, .09, c, .07, 7); m.ball(...b, .072, .072, .072, c, c, 7, 5); m.rod(b, [x + s * .12, y - .42, z + .36], .068, c, .05, 7); m.ball(x + s * .12, y - .43, z + .41, .05, .045, .12, DK, DK, 7, 5); }
  for (const s of [-1, 1]) { const e = [x + s * .25, y + .24, z + .1]; m.rod([x + s * .18, y + .48, z], e, .055, shirt, .045, 7); m.rod(e, [x + s * .2, y + .22, z + .38], .042, o.arms || SK, .033, 7); m.ball(x + s * .2, y + .22, z + .4, .04, .04, .05, SK, SK, 6, 4); }
}
const body = (hw, y0, y1) => { const h = y1 - y0; return [[hw * .8, y0], [hw * .955, y0 + h * .07], [hw * .992, y0 + h * .26], [hw, y0 + h * .55], [hw * .985, y0 + h * .78], [hw * .945, y0 + h * .92], [hw * .84, y1]]; };
/** Flat strip between two points, for pillars and seams, facing out from the side s. */
const strip = (m, a, b, wa, wb, s, col) => { const q = [[a[0], a[1], a[2] - wa], [a[0], a[1], a[2] + wa], [b[0], b[1], b[2] + wb], [b[0], b[1], b[2] - wb]]; if (s > 0) q.reverse(); m.quad(...q, col); };
function car(m, o, w) {
  const hw = o.w / 2, L = o.l / 2, y0 = .24, b = o.belt, P = WH, c = o.cab, box = o.box ? 1 : 0, CH = rgb('#c9cdd0');
  m.loft([[-L, body(hw * .84, y0 + .16, b - .16)], [-L + .05, body(hw * .92, y0 + .06, b - .06)], [-L + .2, body(hw * .98, y0, b)], [-L * .5, body(hw, y0 - .02, b + .02)], [L * .3, body(hw, y0 - .02, b + .01)], [c[3] + .02, body(hw * .995, y0 - .01, b - .02)], [L * .78, body(hw * .975, y0, b - .08 - (1 - box) * .04)], [L - .2, body(hw * .93, y0 + .02, b - .15 - (1 - box) * .06)], [L - .06, body(hw * .86, y0 + .06, b - .19 - (1 - box) * .04)], [L, body(hw * .8, y0 + .12, b - .26 - (1 - box) * .02)]], P);
  const lo = hw * .9, hi = hw * .73, y1 = o.h - .05;
  m.loft([[c[0], top(hw * .86, b - .06, hw * .7, b)], [c[1], top(lo + .02, b - .06, hi + .01, y1)], [c[2], top(lo + .02, b - .06, hi + .01, y1)], [c[3], top(hw * .88, b - .14, hw * .74, b - .02)]], GL);
  const roof = (k, y) => [[hi * k + .035, y - .075], [hi * k + .02, y - .02], [hi * k * .8, y + .012], [hi * k * .4, y + .03]]; m.loft([[c[1] - .16, roof(.94, y1 - .035)], [c[1] + .05, roof(1, y1 + .01)], [(c[1] + c[2]) / 2, roof(1.01, y1 + .035)], [c[2] - .1, roof(1, y1 + .01)], [c[2] + .1, roof(.95, y1 - .05)]], P);
  for (const s of [-1, 1]) {
    const X = (t) => s * (lo + .045 + (hi - lo) * t), z1 = c[1], z2 = c[2], mid = (z1 + z2) / 2 + .12;
    strip(m, [X(0), b - .03, c[3] - .1], [X(1), y1 - .03, z2 + .02], .055, .05, s, P); strip(m, [X(0), b - .03, mid], [X(1), y1 - .03, mid - .04], .05, .045, s, DK); strip(m, [X(0), b - .03, z1 - .02 + (box ? -.05 : .1)], [X(1), y1 - .03, z1 + .1], box ? .15 : .24, .16, s, P);
    m.box(s * (lo + .035), b - .035, (c[3] + z1) / 2, .03, .035, c[3] - z1 + .1, DK);
    for (const z of [o.wz, -o.wz]) { m.cyl(s * hw - (s > 0 ? .1 : -.085), .33, z, .4, .017, DK, 18, 'x'); if (w) wh(m, s * (hw - .09), .31, z, .31); }
    m.ball(s * hw * .66, b - .36, L - .09, .17, .08, .12, HEAD, HEAD, 12, 6); m.ball(s * hw * .66, b - .36, L - .092, .186, .096, .114, DK, DK, 12, 6); m.ball(s * hw * .74, y0 + .17, L - .06, .075, .055, .07, DK, DK, 8, 5); m.ball(s * hw * .74, y0 + .17, L - .045, .055, .04, .07, HEAD, HEAD, 8, 5);
    m.box(s * (hw - .17), b - .44, -L + .075, .2, .32, .13, RED, -s * .3); m.box(s * (hw - .17), b - .3, -L + .07, .21, .05, .135, WH, -s * .3);
    m.box(s * (hw + .1), b + .0, c[2] + .16, .2, .14, .1, P); m.box(s * (hw + .1), b + .015, c[2] + .105, .16, .1, .02, GL); m.box(s * (hw + .02), b + .02, c[2] + .17, .12, .04, .05, DK);
    for (const z of [mid - .06, c[2] + .28, z1 + .18]) m.box(s * hw * .994, y0 + .2, z, .018, b - y0 - .28, .014, DK);
    for (const z of [mid + .1, z1 + .34]) m.box(s * (hw + .002), b - .2, z, .025, .035, .17, CH);
    m.box(s * hw * .985, y0 + .03, 0, .05, .1, o.wz * 1.38, DK); m.box(s * hw * .998, y0 + .3, 0, .02, .05, o.wz * 1.32, DK);
  }
  m.box(0, b - .45, L - .05, o.w * .42, .15, .1, DK); for (const h of [.42, .37, .32]) m.box(0, b - h, L - .042, o.w * .4, .014, .1, CH); m.box(0, y0 + .1, L - .06, o.w * .52, .13, .1, DK); m.box(0, y0 - .02, L - .14, o.w * .74, .05, .2, DK); 
  m.box(0, y0 + .03, -L + .09, o.w * .82, .13, .17, DK); m.box(0, b - .2, -L + .02, o.w * .36, .03, .06, CH); m.box(0, y1 - .03, c[1] - .16, hw * 1.2, .035, .16, P); m.box(0, y1 - .055, c[1] - .235, .3, .022, .02, RED);
  m.box(0, y0 + .26, L + .0, .44, .1, .03, WH); m.box(0, y0 + .3, -L - .005, .44, .1, .03, WH); m.cyl(-.3, y1 + .02, c[1] + .12, .008, .32, DK, 4);
}
const B = {
  car(m, w) { car(m, { w: 1.66, l: 3.75, belt: .92, h: 1.5, wz: 1.16, cab: [-1.8, -1.35, .3, 1.02] }, w); },
  suv(m, w) { car(m, { w: 1.8, l: 4.25, belt: 1.06, h: 1.74, wz: 1.32, cab: [-2.02, -1.8, .4, 1.05], box: 1 }, w); const CH = rgb('#c9cdd0'); for (const s of [-1, 1]) {
      m.box(s * .62, 1.75, -.7, .05, .06, 1.7, DK); m.box(s * .57, .56, 2.1, .34, .23, .16, DK, s * .22); m.box(s * .565, .6, 2.115, .25, .14, .16, HEAD, s * .22); m.box(s * .6, .3, 2.08, .16, .1, .12, HEAD, s * .3); m.box(s * .905, .26, 0, .05, .13, 1.95, DK); m.box(s * .8, .34, -2.0, .2, .2, .24, DK);
      for (const z of [1.32, -1.32]) { let p; for (let i = 0; i <= 8; i++) { const t = -.25 + i / 8 * 3.64, q = [s * .915, .33 + Math.sin(t) * .43, z + Math.cos(t) * .43]; if (p) m.rod(p, q, .035, DK, .035, 5); p = q; } }
    }
    m.box(0, .62, 2.12, .86, .17, .13, DK); for (const y of [.65, .7, .75]) m.box(0, y, 2.18, .8, .018, .03, CH); m.box(0, .24, 2.06, 1.5, .2, .2, DK); m.box(0, .29, 2.15, .62, .07, .05, CH); m.box(0, .3, -2.1, 1.5, .16, .1, DK); },
  police(m, w) { B.suv(m, w); m.box(0, 1.76, -.1, 1.2, .07, .22, DK); m.box(-.36, 1.83, -.1, .42, .13, .2, rgb('#ff2020')); m.box(.36, 1.83, -.1, .42, .13, .2, rgb('#2050ff')); for (const s of [-1, 1]) m.box(s * .905, .62, -.1, .012, .2, 2.6, rgb('#1c3f9e')); },
  ambulance(m, w) { const R = rgb('#c81e28'), BL = rgb('#2050ff'), hw = .95, L = 2.45; m.loft([[-L, sec(hw * .97, .34, 2.18, .12)], [-L + .1, sec(hw, .3, 2.24, .14)], [.95, sec(hw, .3, 2.24, .14)], [1.45, sec(hw * .99, .3, 1.75, .12)], [1.62, sec(hw * .98, .3, 1.2, .12)], [L - .1, sec(hw * .92, .34, 1.02, .12)], [L, sec(hw * .82, .4, .9, .1)]], WH); m.quad([-.76, 1.24, 1.66], [.76, 1.24, 1.66], [.74, 1.72, 1.5], [-.74, 1.72, 1.5], GL); m.quad([-.74, 1.72, 1.5], [.74, 1.72, 1.5], [.7, 2.08, 1.15], [-.7, 2.08, 1.15], GL); m.box(0, .74, L, .8, .15, .06, DK); for (const y of [.77, .82]) m.box(0, y, L + .035, .74, .018, .02, rgb('#c9cdd0')); m.box(0, .96, L - .2, 1.3, .1, .3, R); m.box(0, .66, -L - .02, .025, 1.42, .05, DK); m.box(0, .26, -L - .1, 1.2, .06, .2, DK); for (const s of [-1, 1]) { m.box(s * (hw + .004), 1.3, .95, .02, .5, .7, GL); m.box(s * (hw + .004), 1.0, -.6, .015, .16, 3.5, R); m.box(s * .62, .67, L - .07, .34, .24, .18, DK, s * .25); m.box(s * .62, .7, L - .05, .27, .17, .18, HEAD, s * .25); m.box(s * (hw + .12), 1.24, 1.36, .22, .24, .1, DK); m.box(s * (hw + .005), .42, 1.0, .015, .8, .02, DK); m.box(s * (hw + .005), .42, .55, .015, 1.3, .02, DK); m.box(s * (hw + .012), 1.02, .68, .025, .04, .16, DK); m.box(s * .8, .9, -L, .16, .4, .05, RED); m.box(s * .42, 2.24, .5, .5, .16, .24, s > 0 ? BL : R); for (const z of [1.5, -1.5]) { m.cyl(s * hw - (s > 0 ? .1 : -.085), .36, z, .42, .015, DK, 14, 'x'); if (w) wh(m, s * (hw - .09), .34, z, .34); } } m.box(0, 1.35, -L, 1.5, .55, .04, GL); m.box(0, .3, L - .04, 1.6, .14, .12, DK); m.box(0, .3, -L, 1.7, .14, .1, DK); },
  auto(m, w) {
    const G = WH, Y = rgb('#f2c313'), K = rgb('#1d1e20');
    m.loft([[1.28, sec(.2, .42, .86, .05)], [1.1, sec(.38, .34, 1.02)], [.72, sec(.6, .3, 1.08)], [.55, sec(.64, .28, 1.06)]], G);
    m.box(0, .28, -.25, 1.24, .1, 1.7, K); m.loft([[-.35, sec(.65, .3, .86)], [-1.28, sec(.64, .34, .92)], [-1.36, sec(.55, .42, .86)]], G);
    m.box(0, .86, -.72, 1.12, .12, .5, K); m.box(0, .95, -1.0, 1.12, .5, .12, K); m.box(0, .62, .22, .52, .1, .36, K);
    m.loft([[.86, [[.5, 1.58], [.52, 1.66], [.42, 1.74]]], [.3, [[.64, 1.6], [.65, 1.72], [.5, 1.84]]], [-1.1, [[.65, 1.55], [.65, 1.7], [.5, 1.84]]], [-1.4, [[.6, 1.3], [.58, 1.5], [.46, 1.64]]]], K); m.box(0, 1.56, .83, .98, .07, .06, Y);
    m.quad([-.52, 1.06, .74], [.52, 1.06, .74], [.47, 1.6, .84], [-.47, 1.6, .84], GL); m.quad([.5, .9, -1.345], [-.5, .9, -1.345], [-.5, 1.35, -1.41], [.5, 1.35, -1.41], K);
    for (const s of [-1, 1]) { m.box(s * .56, 1.0, .75, .05, .62, .05, K, 0); m.box(s * .62, .84, -.36, .05, .78, .05, K); m.box(s * .62, .84, -1.24, .05, .72, .08, K); m.rod([s * .5, 1.02, .78], [s * .72, 1.16, .8], .012, K, .012, 4); m.box(s * .74, 1.1, .8, .1, .14, .03, K); m.box(s * .655, .56, -.8, .02, .05, .95, K); m.cyl(s * .34 - .001, .93, 1.02, .045, .06, rgb('#f0861c'), 6); m.box(s * .45, .5, -1.36, .16, .12, .05, RED); if (w) wh(m, s * .56, .23, -.95, .23, .14); }
    if (w) wh(m, 0, .23, 1.02, .23, .12); m.cyl(0, .72, 1.2, .14, .12, K, 14, 'z'); m.cyl(0, .72, 1.24, .112, .095, HEAD, 14, 'z'); m.box(0, 1.02, .8, 1.0, .04, .05, K);
    if (w) person(m, 0, .74, .18, rgb('#a8875a'), { pants: rgb('#8a7049') });
  },
  bike(m, w) {
    m.box(0, .5, .02, .22, .22, .55, DK); m.loft([[.42, sec(.1, .74, .98, .04)], [.15, sec(.17, .7, 1.02, .05)], [-.15, sec(.14, .72, .92, .04)]], WH); m.loft([[-.1, sec(.13, .76, .88, .03)], [-.85, sec(.11, .84, .97, .03)]], K2); m.loft([[-.35, sec(.12, .56, .78, .03)], [-.98, sec(.06, .78, .9, .03)]], WH);
    if (w) { m.box(0, .34, .62, .08, .7, .08, RIM, 0); m.box(0, 1.03, .5, .64, .05, .05, DK); m.box(0, .82, .7, .18, .2, .1, HEAD); } m.box(0, .8, -1.0, .12, .08, .05, RED); m.cyl(-.17, .36, -.5, .055, .06, RIM, 8, 'x'); m.box(.16, .32, -.45, .08, .09, .7, RIM);
    if (w) { wh(m, 0, .3, .68, .3, .1); wh(m, 0, .3, -.62, .3, .12); }
  },
  cycle(m, w) { // plain roadster with a carrier
    const tube = (a, b, r, c) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), n = 6, o = [], u = [1, 0, 0], v = [0, d[2] / l, -d[1] / l]; for (let i = 0; i <= n; i++) { const t = i / n * 6.283, x = Math.cos(t), y = Math.sin(t), q = [u[0] * x, v[1] * y, v[2] * y]; for (const p of [a, b]) o.push(m.v(p[0] + q[0] * r, p[1] + q[1] * r, p[2] + q[2] * r, ...q, c)); } for (let i = 0; i < n; i++) { const k = i * 2; m.i.push(o[k], o[k + 1], o[k + 2], o[k + 1], o[k + 3], o[k + 2], o[k], o[k + 2], o[k + 1], o[k + 1], o[k + 2], o[k + 3]); } };
    tube([0, .32, .02], [0, .86, -.24], .02, WH); tube([0, .32, .02], [0, .8, .42], .02, WH); tube([0, .82, -.22], [0, .84, .42], .02, WH); for (const s of [-1, 1]) { tube([s * .05, .32, .02], [s * .06, .33, -.52], .012, WH); tube([s * .04, .82, -.22], [s * .06, .33, -.52], .012, WH); m.box(s * .07, .68, -.62, .015, .02, .44, DK); } m.box(0, .69, -.62, .16, .02, .44, DK); m.box(0, .88, -.3, .15, .07, .26, DK, 0, .8, .8); m.box(0, .56, -.86, .07, .06, .03, RED); m.box(0, .64, -.52, .07, .02, .4, K2);
    if (w) { wh(m, 0, .33, .56, .33, .04); wh(m, 0, .33, -.52, .33, .04); m.box(0, .33, .54, .05, .72, .05, RIM); m.box(0, 1.02, .4, .5, .03, .03, DK); person(m, 0, .94, -.28, rgb('#4f7f5a'), { pants: rgb('#c9bda0') }); }
  },
  jeep(m, w) { // open top
    const hw = .84, L = 1.85, P = WH, C = rgb('#c9cdd0'), K = rgb('#1d1e20'), T = rgb('#6b4a34');
    m.loft([[.62, sec(hw * .8, .42, 1.0, .06)], [.8, sec(hw * .8, .42, 1.04, .08)], [L - .1, sec(hw * .72, .42, .98, .08)], [L, sec(hw * .7, .46, .94, .06)]], P); m.box(0, .38, -.45, hw * 1.9, .1, 2.3, K);
    for (const s of [-1, 1]) { m.box(s * (hw - .03), .46, -1.2, .07, .56, 1.2, P); m.box(s * (hw - .03), .46, -.32, .07, .3, .7, P); m.box(s * (hw - .03), .46, .34, .07, .56, .62, P); m.box(s * hw * .9, .8, 1.28, .34, .07, .92, P); m.box(s * hw * .9, .62, .84, .34, .24, .08, P); m.box(s * hw * .9, .84, -1.2, .3, .06, .95, P); m.cyl(s * .42 - .1, .78, L - .02, .12, .0, HEAD, 10, 'x'); m.box(s * .4, .68, L + .005, .2, .2, .04, HEAD); m.box(s * (hw - .1), .56, -L + .04, .16, .2, .06, RED); m.box(s * .72, 1.02, .6, .05, .56, .05, K); m.box(s * .72, 1.0, -.95, .06, .72, .06, K); m.box(s * .72, 1.36, -1.34, .06, .06, .84, K); m.box(s * .72, 1.0, -1.74, .06, .4, .06, K); m.box(s * .36, .48, -.32, .5, .24, .5, T); m.box(s * .36, .7, -.62, .5, .58, .13, T); if (w) for (const z of [1.18, -1.18]) wh(m, s * (hw - .06), .36, z, .36, .22); }
    m.box(0, .46, -L + .06, hw * 1.9, .56, .07, P); m.box(0, .72, -1.5, 1.4, .1, .4, T); m.box(0, 1.55, .6, 1.49, .05, .05, K); m.box(0, 1.02, .6, 1.49, .05, .05, K); m.box(0, 1.67, -.95, 1.5, .06, .06, K); m.box(0, .96, .5, 1.44, .14, .26, K); for (let i = -3; i <= 3; i++) m.box(i * .08, .6, L + .005, .035, .26, .03, K); m.box(0, .4, L + .06, 1.5, .13, .1, C); m.box(0, .4, -L - .02, 1.5, .13, .1, C); m.cyl(-.09, .82, -L - .06, .33, .18, TY, 14, 'x');
    if (w) person(m, -.36, .74, -.3, rgb('#e9e4d6'));
  },
  bus(m, w) {
    const hw = 1.2, L = 4.9, Bl = WH; m.loft([[-L, sec(hw * .97, .38, 2.95, .2)], [-L + .15, sec(hw, .34, 3.05, .2)], [L - .3, sec(hw, .34, 3.05, .2)], [L, sec(hw * .95, .4, 2.9, .25)]], Bl);
    for (const s of [-1, 1]) { m.box(s * (hw + .003), 1.45, -.2, .02, .95, 8.9, GL); for (let z = -4.2; z < 4.4; z += 1.42) m.box(s * (hw + .01), 1.45, z, .02, .95, .1, Bl); m.box(s * (hw + .006), .95, 0, .02, .22, 9.4, rgb('#e9e4d6')); for (const z of [3.1, -2.9]) { m.cyl(s * hw - (s > 0 ? .1 : -.085), .5, z, .58, .015, DK, 14, 'x'); if (w) wh(m, s * (hw - .14), .48, z, .48, .26); } m.box(s * .85, .7, L + .0, .3, .2, .06, HEAD); m.box(s * .95, .9, -L, .2, .4, .05, RED); }
    m.box(0, 1.35, L - .03, 2.05, 1.15, .06, GL); m.box(0, 2.56, L - .06, 1.7, .28, .1, rgb('#ffb02e')); m.box(0, 1.6, -L + .01, 1.8, .9, .05, GL);
    const CRM = rgb('#e9e4d6'), GR = rgb('#5d6268'); m.box(0, 1.27, -L - .005, 2.3, .2, .05, CRM); m.box(0, .36, -L - .04, 2.3, .2, .12, DK); m.box(0, .42, L + .03, 2.2, .2, .12, DK); m.box(0, .98, -L - .03, .62, .17, .03, CRM); m.box(0, 1.03, -L - .05, .46, .06, .01, DK); for (let i = 0; i < 4; i++) m.box(0, .62 + i * .08, -L - .02, 1.1, .035, .03, GR); m.box(0, 2.6, -L + .02, 1.3, .24, .08, rgb('#ffb02e'));
    for (const s of [-1, 1]) { m.box(s * 1.02, 1.36, -L - .01, .13, .16, .05, AMB); m.box(s * 1.05, 2.72, -L + .04, .12, .08, .05, RED); m.rod([s * 1.12, 2.3, L - .05], [s * 1.36, 2.1, L + .22], .025, DK); m.box(s * 1.38, 1.72, L + .22, .1, .4, .2, DK); m.rod([s * .25, 1.38, L + .02], [s * .7, 2.0, L + .02], .016, DK); }
    for (const z of [-2.6, 1.4]) m.box(0, 3.04, z, .9, .1, .9, CRM, 0, .9, .9); // hatches on the roof
    for (const z of [3.95, -4.05]) { m.box(hw + .012, .5, z, .03, 2.05, .86, GR); for (const k of [-.21, .21]) m.box(hw + .022, .62, z + k, .03, 1.8, .36, GL); } // doors on the left
  },
  erick(m, w) { // electric rickshaw: driver in front, two benches face to face, a flat roof on thin posts
    const K = rgb('#1f2124'), S = rgb('#c9cdd0'), Y = rgb('#f2c313'), hw = .5; m.loft([[.8, sec(.46, .34, 1.02)], [.86, sec(.46, .34, 1.1)], [1.14, sec(.36, .4, 1.08)], [1.3, sec(.2, .5, .98, .05)]], WH); m.box(0, .3, -.24, .98, .08, 2.16, K); m.box(0, .38, -.24, .96, .02, 2.1, S);
    for (const s of [-1, 1]) {
      m.box(s * hw, .38, -.9, .03, .42, .84, WH); m.box(s * hw, .38, .18, .03, .34, .5, WH); m.box(s * (hw + .012), .62, -.9, .012, .07, .8, Y); for (const z of [.78, -.42, -1.3]) m.rod([s * .47, z > 0 ? 1 : .4, z], [s * .47, 1.78, z > 0 ? .62 : z], .018, S, .018, 6);
      m.box(s * .4, .5, -1.34, .12, .14, .05, RED); m.rod([s * .4, 1.02, .9], [s * .6, 1.2, .92], .012, K, .012, 4); m.box(s * .62, 1.14, .92, .1, .14, .03, K); m.rod([s * .47, .95, -.42], [s * .47, .95, -1.3], .015, S, .015, 5); if (w) wh(m, s * .43, .24, -.86, .24, .1);
    }
    m.box(0, 1.76, -.32, 1.1, .07, 2.12, WH, 0, .97, .98); m.box(0, 1.72, .72, 1.06, .1, .05, Y); m.box(0, 1.72, -1.37, 1.06, .1, .05, Y); for (const [z, h, d] of [[.22, .34, .34], [-.22, .3, .3], [-1.14, .3, .3]]) { m.box(0, .4, z, .84, h, d, K); m.box(0, .4 + h, z, .86, .08, d + .04, RED); } m.box(0, .86, -1.32, .92, .4, .06, RED); m.box(0, .8, .0, .9, .34, .05, RED);
    m.quad([-.42, 1.08, .86], [.42, 1.08, .86], [.42, 1.68, .66], [-.42, 1.68, .66], GL); m.rod([0, .8, 1.06], [0, 1.14, .8], .025, K); m.rod([-.26, 1.14, .8], [.26, 1.14, .8], .02, K); m.cyl(0, .82, 1.24, .11, .1, HEAD, 12, 'y'); m.box(0, .5, 1.06, .16, .06, .42, WH); if (w) { wh(m, 0, .24, 1.04, .24, .09); person(m, 0, .8, .2, rgb('#7d8a96'), { pants: rgb('#4a4436') }); person(m, .22, .78, -1.08, rgb('#c04a8a')); person(m, -.22, .78, -1.08, rgb('#e8b53a')); }
  },
  tractor(m, w) { // bonnet, open seat, big mudguards at the back
    const P = WH, K = rgb('#25272b'), G = rgb('#8e9296'), hw = .3; m.loft([[.3, sec(hw, .78, 1.42, .08)], [1.35, sec(hw, .78, 1.38, .1)], [1.62, sec(hw * .92, .8, 1.3, .1)], [1.68, sec(hw * .8, .84, 1.24, .08)]], P);
    m.box(0, .5, .2, .42, .36, 2.3, K); m.box(0, .42, 1.12, 1.1, .12, .14, K); m.box(0, .45, -.78, 1.0, .34, .34, K); m.box(0, .86, 1.69, .4, .3, .03, K); for (let i = 0; i < 5; i++) m.box(0, .88 + i * .06, 1.71, .36, .02, .02, G);
    for (const s of [-1, 1]) {
      m.box(s * .305, .92, 1.0, .02, .2, .7, K); m.box(s * .305, 1.2, .95, .015, .06, .9, rgb('#f3e6b8')); m.ball(s * .4, 1.16, 1.5, .11, .11, .09, K, K, 10, 7); m.cyl(s * .4, 1.09, 1.52, .085, .075, HEAD, 10, 'y'); m.box(s * .36, 1.14, 1.5, .1, .05, .05, K);
      // Mudguards bend over the back wheels.
      const N = 8, R = .76, a0 = -1.35, a1 = 1.25; for (let i = 0; i < N; i++) { const a = a0 + (a1 - a0) * i / N, b = a0 + (a1 - a0) * (i + 1) / N, p = (t, x, r) => [x, .64 + Math.cos(t) * r, -.78 + Math.sin(t) * r], x0 = Math.min(s * .46, s * .92), x1 = Math.max(s * .46, s * .92); m.quad(p(a, x0, R), p(b, x0, R), p(b, x1, R), p(a, x1, R), P); m.quad(p(a, x1, R - .03), p(b, x1, R - .03), p(b, x0, R - .03), p(a, x0, R - .03), K); const q = [p(a, s * .46, R), p(b, s * .46, R), p(b, s * .46, .3), p(a, s * .46, .3)]; m.quad(...q, P); m.quad(...q.reverse(), P); }
      m.box(s * .7, 1.16, -1.44, .2, .1, .05, RED); m.box(s * .5, .52, .02, .34, .05, .42, K); m.box(s * .42, 1.36, -.82, .04, .22, .4, K);
      if (w) { wh(m, s * .72, .62, -.78, .62, .36); wh(m, s * .62, .37, 1.12, .37, .2); }
    }
    m.box(0, 1.02, -.72, .5, .08, .44, K); m.box(0, 1.08, -.93, .48, .34, .07, K); m.box(0, .78, -.7, .2, .26, .2, K); m.rod([0, 1.0, .28], [0, 1.3, .06], .03, K); m.box(0, 1.4, .3, .4, .1, .1, K);
    m.cyl(.2, 1.4, .85, .035, .62, K, 8, 'y'); m.cyl(.2, 1.98, .85, .05, .08, G, 8, 'y'); m.box(0, .5, -1.5, .1, .08, .36, G); for (const s of [-1, 1]) m.rod([s * .22, .6, -.95], [s * .3, .42, -1.6], .025, G);
    if (w) person(m, 0, 1.1, -.62, rgb('#e9e4d6'));
  },
  truck(m, w) {
    const O = WH, W2 = rgb('#7a4a2a'); m.loft([[3.6, sec(1.0, .55, 2.25, .15)], [3.45, sec(1.1, .5, 2.4, .15)], [2.1, sec(1.1, .5, 2.45, .15)]], O); m.box(0, 1.45, 3.58, 1.85, .72, .06, GL); m.box(0, 2.45, 2.75, 2.1, .45, 1.2, rgb('#f0c020'), 0, .96, .8);
    m.box(0, .55, -.8, .9, .25, 6, DK); m.box(0, .8, -.95, 2.3, .15, 5.6, DK); for (const s of [-1, 1]) { m.box(s * 1.13, .95, -.95, .08, 1.35, 5.6, W2); for (let z = -3.4; z < 1.8; z += .86) m.box(s * 1.18, .9, z, .06, 1.45, .1, rgb('#e2b13c')); m.box(s * 1.112, 1.5, 2.8, .02, .6, .8, GL); m.box(s * .8, .75, 3.6, .3, .22, .08, HEAD); m.box(s * .95, .7, -3.78, .22, .16, .06, RED); for (const z of [2.8, -1.7, -2.8]) wh(m, s * .95, .48, z, .48, .3); }
    m.box(0, .95, -3.75, 2.3, 1.35, .08, rgb('#d4552a')); m.box(0, .95, 1.82, 2.3, 1.35, .08, W2); m.box(0, 1.9, -.95, 2.16, .3, 5.4, rgb('#b79a6a'), 0, .7, .92);
    const Y = rgb('#f0c020'), CH = rgb('#c9cdd0'), BL = rgb('#2358a8'), GR = rgb('#2f8a4a'); m.box(0, .82, 3.6, 1.1, .5, .07, DK); for (let i = 0; i < 5; i++) m.box(0, .87 + i * .09, 3.645, 1.04, .025, .03, CH); m.box(0, .4, 3.62, 2.24, .26, .24, DK); for (let i = 0; i < 6; i++) m.box(-.94 + i * .376, .41, 3.745, .19, .24, .012, Y); m.box(0, 1.36, 3.63, 2.0, .07, .05, BL); m.box(0, 1.42, 3.64, .05, .74, .04, DK); m.box(0, 2.62, 3.37, 1.7, .2, .06, BL);
    for (const s of [-1, 1]) { m.box(s * .8, .7, 3.59, .4, .32, .06, DK); m.rod([s * 1.08, 2.1, 3.4], [s * 1.36, 2.05, 3.55], .02, DK, .02, 4); m.box(s * 1.38, 1.6, 3.56, .06, .46, .2, DK); m.box(s * 1.118, .62, 2.3, .015, 1.7, .02, DK); m.box(s * 1.118, 1.32, 2.78, .02, .09, 1.24, Y); m.cyl(s * .98 - .24, .42, .6, .3, .48, CH, 12, 'x'); m.box(s * .95, .12, -3.35, .42, .62, .03, DK); for (let i = 0; i < 6; i++) m.box(s * 1.215, 1.42, -3 + i * .86, .02, .3, .5, [BL, GR, Y][i % 3]); }
    m.box(0, 1.35, -3.8, 1.7, .5, .02, Y); m.box(0, 1.42, -3.815, 1.5, .36, .02, BL); for (const x of [-.55, 0, .55]) m.ball(x, 1.6, -3.82, .13, .13, .02, Y, Y, 10, 6); m.box(0, .5, -3.78, 2.2, .16, .1, DK);
  },
};
const K2 = rgb('#202124');
export const SPEC = {
  car: { n: 'Hatchback', hw: .83, hl: 1.88, top: 33, acc: 8.2, grip: 8, wb: 2.32, r: .31, track: .74, ch: 1.35, cd: 6.2, tone: 1, cols: ['#d8dadc', '#c5342b', '#2f5f9e', '#e9e6dd', '#6f7478', '#e0a21c', '#1f2a36', '#8c2f39'] },
  suv: { n: 'SUV', hw: .9, hl: 2.13, top: 36, acc: 8.6, grip: 6.6, wb: 2.64, r: .31, track: .81, ch: 1.5, cd: 6.9, tone: .85, cols: ['#f1f1ee', '#23262a', '#5a2d2d', '#4c5a48', '#a7adb2'] },
  auto: { n: 'Auto', hw: .65, hl: 1.33, top: 17.5, acc: 5.2, grip: 7, wb: 2, r: .23, track: .56, ch: 1.4, cd: 5.2, tone: 1.7, cols: ['#1f7a3d', '#1f7a3d', '#262729', '#2b6cb0'] },
  bike: { n: 'Bike', hw: .33, hl: 1.0, top: 35, acc: 11, grip: 9, wb: 1.3, r: .3, track: 0, ch: 1.35, cd: 4.6, tone: 1.5, cols: ['#b3201c', '#1d1f24', '#2353a5', '#e07b1a'] },
  cycle: { n: 'Cycle', hw: .28, hl: .92, top: 9.5, acc: 4.2, grip: 10, wb: 1.08, r: .33, track: 0, ch: 1.4, cd: 4, tone: 0, cols: ['#1f2a36', '#a3231d', '#1f6a3d', '#2353a5'] },
  erick: { n: 'E-rickshaw', hw: .55, hl: 1.36, top: 10.5, acc: 3.8, grip: 8, wb: 1.9, r: .24, track: .43, ch: 1.4, cd: 5.2, tone: 2.4, cols: ['#b3201c', '#1f6fae', '#2f8f4a', '#e8e6de'] },
  bela: { n: 'Bullock cart', hw: .8, hl: 2.3, top: 3.4, acc: 1.2, grip: 8, wb: 2, r: .6, track: .7, ch: 1.6, cd: 7, tone: 0, cols: ['#ffffff'] }, // traffic only, see cartGeo()
  jeep: { n: 'Jeep', hw: .84, hl: 1.9, top: 31, acc: 8, grip: 6.4, wb: 2.36, r: .36, track: .78, ch: 1.55, cd: 6, tone: .8, cols: ['#4c5a38', '#b03a26', '#e0a21c', '#d8d2c0', '#2b4f6e'] },
  tractor: { n: 'Tractor', hw: .92, hl: 1.72, top: 13, acc: 5, grip: 9, wb: 1.9, r: .62, track: .72, ch: 1.9, cd: 6.4, tone: .42, cols: ['#c8321f', '#2563a8', '#2f7d3a', '#e0861c'] },
  bus: { n: 'City bus', hw: 1.2, hl: 4.95, top: 21, acc: 3.6, grip: 6, wb: 6, r: .48, track: 1.06, ch: 2.9, cd: 13, tone: .5, cols: ['#2f8fc4', '#c94436', '#3d8f5a'] },
  truck: { n: 'Truck', hw: 1.18, hl: 3.8, top: 20, acc: 3.4, grip: 6, wb: 4.6, r: .48, track: .95, ch: 2.6, cd: 11, tone: .45, cols: ['#e06a1f', '#c23a2a', '#d99a1c'] },
  ambulance: { n: 'Ambulance', hw: .95, hl: 2.45, top: 34, acc: 8, grip: 6.8, wb: 3, r: .34, track: .86, ch: 2, cd: 7.6, tone: .75, cols: ['#f7f7f5'] },
  police: { n: 'Police', hw: .9, hl: 2.13, top: 34, acc: 9.4, grip: 7.4, wb: 2.64, r: .31, track: .81, ch: 1.5, cd: 6.9, tone: .85, cols: ['#f4f5f7'] },
};
const memo = {};
export function vehicleGeo(t, wheels, parked) { const k = t + (wheels ? 1 : 0) + (parked ? 'p' : ''); if (!memo[k]) { const m = new MB(); B[t](m, wheels || t === 'truck'); if (t === 'bike' && wheels && !parked) person(m, 0, .92, -.3, rgb('#4a6a8a'), { helmet: rgb('#c9c9c9') }); memo[k] = m.geo(); } return memo[k]; }
/** A dupatta: round the neck and over both shoulders, its ends hanging in front, `y` at the shoulders. */
export function scarf(m, y, col) {
  for (const s of [-1, 1]) { const L = [[0, -.092, .062], [.055, -.07, .056], [.1, 0, .052], [.105, .06, .045], [.1, .112, -.03], [.094, .128, -.15], [.088, .13, -.28], [.086, .128, -.4], [.085, .128, -.46]], W = [.05, .05, .046, .04, .036, .036, .038, .04, .042]; for (let i = 0; i < L.length - 1; i++) { const f = (k, u) => { const [x, z, h] = L[k], over = k < 4 ? 1 : 0; return [s * (x + u * W[k] * (k < 1 ? 0 : k < 2 ? .4 : 1)), y + h - (over ? u * .02 : 0) + (k < 2 ? u * .03 : 0), z + (over ? 0 : -u * u * .012)]; }; for (const [a, b] of [[-1, 0], [0, 1]]) { const q = [f(i, a), f(i, b), f(i + 1, b), f(i + 1, a)]; m.quad(...(s > 0 ? q.reverse() : q), col); m.quad(...q.slice().reverse(), col); } } }
}
/** Walking person. White clothes take the instance colour. */
/** `bare`: without shoes, for the inside of a temple. `face`: the player's or a friend's chosen face. */
export function walkerGeo(kind, bare, face) {
  const m = new MB(false, true), sari = kind === 'sari', she = sari || kind === 'kurti', Y = rgb('#f2c14e'), GO = rgb('#f0c84a'), pants = rgb({ kurta: '#e6e0d2', kurti: '#f2c14e' }[kind] || '#2b3345'), arm = kind === 'shirt' ? SK : WH, half = kind === 'shirt', T = (rings, col, seg = 10, g) => m.tube(rings.map(([y, a, b, x = 0, z = 0]) => [y, a, b, x, z, col]), seg, g);
  if (sari) { T([[.05, .235, .25], [.075, .24, .255], [.3, .215, .225], [.6, .195, .19], [.8, .185, .165], [.95, .162, .125]], WH, 26, (a, j) => 1 + Math.cos(a * 11) * [.05, .05, .045, .03, .012, 0][j]); T([[.05, .242, .257], [.1, .24, .254]], GO, 26, (a) => 1 + Math.cos(a * 11) * .05); for (const s of [-1, 1]) { m.lw = [s, .86]; m.ball(s * .09, .045, .13, .045, .035, .12, SK, SK, 7, 5); } }
  else { for (const s of [-1, 1]) { m.lw = [s, .86]; const x = s * .095; T([[.085, .062, .066, x], [.13, .06, .064, x], [.3, .068, .076, x, -.006], [.47, .072, .078, x], [.62, .085, .092, x], [.78, .098, .108, s * .09], [.9, .09, .1, s * .085]], pants); if (bare) foot(m, x, 0, 0, s); else { m.ball(x, .052, .045, .052, .048, .135, DK, DK, 8, 6); m.ball(x, .06, -.035, .048, .058, .055, DK, DK, 8, 5); m.box(x, .004, .035, .078, .02, .2, rgb('#3a2c22')); } } m.lw = [0, 0]; T([[.78, .1, .09], [.84, .155, .112], [.92, .15, .105]], pants); }
  m.lw = [0, 0]; const y = .9, long = kind === 'kurta' || kind === 'kurti'; trunkOn(m, y, WH, { she, hem: long ? .28 : sari ? .0 : .07, fold: long });
  if (half) { for (const [h, z] of [[.93, .11], [1.02, .105], [1.11, .11], [1.2, .117], [1.29, .114]]) m.ball(0, h, z, .008, .008, .006, DK, DK, 5, 3); for (const s of [-1, 1]) if (face) { m.quad([s * .004, 1.375, .098], [s * .06, 1.39, .082], [s * .066, 1.432, .03], [s * .012, 1.415, .072], WH); m.quad([s * .012, 1.415, .072], [s * .066, 1.432, .03], [s * .06, 1.39, .082], [s * .004, 1.375, .098], WH); } else m.box(s * .03, 1.385, .055, .05, .035, .03, WH, s * .5); m.box(.085, 1.2, .108, .07, .075, .01, WH); } if (kind === 'kurta') m.box(0, 1.16, .112, .03, .24, .012, rgb('#8d8878'));
  if (face) faceOn(m, 1.43, face); else headOn(m, 1.43, she ? 2 : 1, { mo: kind === 'kurta' }); if (she && !face) m.ball(0, 1.602, .118, .009, .009, .006, rgb('#b3201c'), rgb('#b3201c'), 5, 4);
  if (sari) { const e = .012, st = (a, b, w, c) => m.quad([a[0] - w, a[1], a[2]], [a[0] + w, a[1], a[2]], [b[0] + w * .8, b[1], b[2]], [b[0] - w * .8, b[1], b[2]], c); st([-.09, .93, .128], [.03, 1.2, .134], .075, WH); st([.03, 1.2, .134], [.12, 1.385, .075 + e], .075, WH); st([-.0, .93, .13], [.115, 1.2, .132], .012, GO); m.box(.13, .72, -.115, .15, .68, .02, WH, 0, .8, 1); m.box(.13, .7, -.115, .152, .05, .024, GO); }
  if (kind === 'kurti' && face) { scarf(m, 1.38, Y); } else if (kind === 'kurti') { { m.cyl(0, 1.02, -.15, .02, .5, HAIR, 6, 'y', .042); m.ball(0, 1.0, -.15, .034, .05, .034, Y, Y, 6, 4); } for (const s of [-1, 1]) { m.box(s * .1, .92, .115, .08, .46, .03, Y, 0, .8, .6); m.box(s * .1, 1.37, .02, .08, .045, .18, Y); m.ball(s * .092, 1.51, .0, .014, .024, .014, rgb('#e8b53a'), rgb('#e8b53a'), 5, 4); } }
  for (const s of [-1, 1]) { m.lw = [-s, 1.38]; const x = s * .215; T([[.84, .031, .034, x], [.95, .038, .042, x], [1.06, .042, .046, x], [1.1, .043, .046, x], [1.22, .049, .054, x], [1.34, .055, .062, s * .207]], arm, 9); m.ball(s * .195, 1.36, 0, .066, .056, .068, WH, WH, 8, 6); m.ball(x, .8, .004, .03, .062, .042, SK, SK, 7, 5); m.ball(x - s * .02, .81, .035, .014, .036, .016, SK, SK, 5, 4); if (half || sari) T([[half ? 1.15 : 1.2, .064, .07, x], [1.25, .062, .068, x], [1.35, .06, .066, s * .205]], WH, 9); if (sari) T([[.86, .038, .04, x], [.885, .038, .04, x]], GO, 9); }
  return m.geo();
}
/** Two white bullocks under one yoke, a wooden cart with hay and its driver. The legs carry a limb mark, so that they can walk. */
export function cartGeo() {
  const m = new MB(false, true), W = rgb('#ebe4d6'), D = rgb('#c2b292'), H = rgb('#4a4038'), T = rgb('#8a5f38'), T2 = rgb('#6d4a2b'), HAY = rgb('#d2ab4e'), CL = rgb('#d9482b'), s = (w, a, b) => [[w * .5, a], [w, a + (b - a) * .3], [w, a + (b - a) * .7], [w * .45, b]];
  for (const k of [-1, 1]) {
    const st = m.p.length / 3; m.loft([[-.98, s(.1, .9, 1.2)], [-.85, s(.2, .74, 1.27)], [-.4, s(.24, .62, 1.27)], [.45, s(.23, .68, 1.34)], [.75, s(.16, .82, 1.26)]], W); m.ball(0, 1.36, .42, .12, .16, .2, W, W); m.loft([[.7, s(.13, .95, 1.34)], [1.05, s(.12, 1.1, 1.42)], [1.3, s(.08, 1.08, 1.27)]], W); m.box(0, 1.06, 1.32, .13, .13, .08, D);
    for (const e of [-1, 1]) { m.rod([e * .07, 1.4, 1.02], [e * .16, 1.62, .98], .032, H, .02, 6); m.rod([e * .16, 1.62, .98], [e * .11, 1.8, 1.02], .02, H, .006, 6); m.box(e * .18, 1.3, 1.0, .16, .05, .09, D); m.box(e * .08, 1.26, 1.17, .03, .05, .04, DK); }
    m.box(0, .5, -.98, .04, .7, .05, D); m.box(0, .4, -.98, .08, .15, .07, H); m.ball(0, 1.0, .82, .05, .06, .05, rgb('#d9a62e'), rgb('#8a6212'), 7, 5); for (let i = 0; i < 9; i++) { const t = (i - 4) * .42; m.ball(Math.sin(t) * .13, 1.18 - Math.cos(t) * .14, .82, .028, .028, .028, i % 2 ? CL : rgb('#e8b53a'), RED, 5, 3); }
    for (const [e, z, w] of [[-1, .5, 1], [1, .5, -1], [-1, -.68, -1], [1, -.68, 1]]) { m.lw = [w * k, .8]; m.cyl(e * .12, .06, z, .045, .78, D, 7, 'y', .075); m.cyl(e * .12, 0, z, .055, .07, H, 7); } m.lw = [0, 0]; for (let i = st; i < m.p.length / 3; i++) { m.p[i * 3] += k * .42; m.p[i * 3 + 2] += 1; }
    m.rod([k * .45, .78, -2.1], [k * .1, 1.2, 1.2], .04, T, .035, 6); const X = k * .74, at = (a, r) => [X, .62 + Math.cos(a) * r, -1.1 + Math.sin(a) * r]; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; m.rod(at(a, .57), at(a + .393, .57), .05, T2, .05, 6); if (i % 2) m.rod([X, .62, -1.1], at(a, .55), .025, T, .025, 5); } m.cyl(X - .08, .62, -1.1, .1, .16, T2, 10, 'x');
    m.box(k * .56, .86, -1.1, .04, .34, 2, T); for (let i = 0; i < 5; i++) m.rod([k * .56, .84, -2 + i * .45], [k * .6, 1.42, -2 + i * .45], .022, T2, .02, 5); m.rod([k * .6, 1.4, -2.1], [k * .6, 1.4, -.1], .022, T2, .022, 5);
  }
  m.rod([-.8, 1.44, 1.72], [.8, 1.44, 1.72], .045, T2, .045, 7); m.rod([0, .72, -.3], [0, 1.38, 1.76], .05, T, .04, 7); m.cyl(-.7, .62, -1.1, .05, 1.4, T2, 7, 'x'); m.box(0, .82, -1.1, 1.14, .06, 2.1, T); m.ball(0, 1.18, -1.3, .54, .42, .85, HAY, rgb('#a8843a'), 12, 7); m.ball(.1, 1.36, -1.55, .4, .32, .5, HAY, rgb('#b8923f'), 10, 6);
  person(m, 0, .96, -.28, rgb('#f0ece0'), { pants: rgb('#e6dfcf') }); m.tube([[1.72, .11, .12, 0, -.28, CL], [1.78, .125, .135, 0, -.28, CL], [1.84, .1, .11, 0, -.28, CL], [1.87, .03, .03, 0, -.28, CL]], 12); m.rod([.22, 1.24, .1], [.4, 1.6, 1], .012, T2, .008, 4); return m.geo();
}
/** A water buffalo that stands in a pond up to its belly. */
export function buffaloGeo() {
  const m = new MB(), W = rgb('#3a3637'), D = rgb('#262324'), H = rgb('#5a534c'), y = -.62, s = (w, a, b) => [[w * .5, a + y], [w, a + y + (b - a) * .3], [w, a + y + (b - a) * .7], [w * .45, b + y]];
  m.loft([[-.98, s(.14, .85, 1.18)], [-.85, s(.32, .65, 1.26)], [-.4, s(.4, .5, 1.28)], [.45, s(.36, .55, 1.32)], [.75, s(.24, .7, 1.24)]], W); m.loft([[.7, s(.2, .85, 1.3)], [1.1, s(.16, .98, 1.32)], [1.42, s(.1, .98, 1.16)]], W); m.box(0, .97 + y, 1.44, .18, .15, .08, D);
  for (const k of [-1, 1]) { m.rod([k * .12, 1.28 + y, 1.02], [k * .36, 1.3 + y, .86], .05, H, .035, 7); m.rod([k * .36, 1.3 + y, .86], [k * .34, 1.42 + y, .6], .035, H, .01, 7); m.box(k * .27, 1.16 + y, 1.04, .2, .06, .1, D); m.box(k * .1, 1.18 + y, 1.24, .04, .04, .04, DK); } return m.geo();
}
/** A bare foot with toes, s: 1 left, -1 right. */
export function foot(m, x, y, z, s) { m.rod([x, y + .05, z - .02], [x, y + .16, z - .015], .036, SK, .04, 8); m.ball(x, y + .038, z - .035, .038, .038, .045, SK, SK, 8, 5); m.ball(x, y + .036, z + .05, .042, .032, .09, SK, SK, 8, 6); for (let i = 0; i < 5; i++) m.ball(x - s * (.032 - i * .0165), y + .018, z + .142 - i * i * .003, i ? .009 : .014, i ? .011 : .015, i ? .017 : .021, SK, SK, 6, 4); }
export function cowGeo() {
  const m = new MB(), W = rgb('#e9e0d0'), D = rgb('#bda88a'); const s = (w, a, b) => [[w * .5, a], [w, a + (b - a) * .3], [w, a + (b - a) * .7], [w * .45, b]];
  m.loft([[.75, s(.2, .85, 1.35)], [.45, s(.3, .68, 1.42)], [-.4, s(.32, .62, 1.36)], [-.85, s(.26, .74, 1.36)], [-.98, s(.12, .95, 1.3)]], W); m.ball(0, 1.42, .4, .16, .17, .22, W, W);
  m.loft([[1.3, s(.09, 1.2, 1.38)], [1.05, s(.14, 1.2, 1.52)], [.7, s(.16, 1.0, 1.42)]], W); m.box(0, 1.18, 1.32, .15, .14, .08, D);
  for (const k of [-1, 1]) { m.box(k * .17, 0, .5, .12, .8, .14, D); m.box(k * .18, 0, -.68, .13, .85, .16, D); m.box(k * .22, 1.4, 1.02, .2, .05, .1, D); m.cyl(k * .1, 1.5, 1.0, .035, .22, rgb('#4a4038'), 5, 'y', .005); m.box(k * .1, 1.36, 1.17, .04, .05, .04, DK); }
  m.box(0, .55, -.98, .05, .75, .05, D); m.box(0, .45, -.98, .09, .16, .08, DK); return m.geo();
}
export function treeGeo(kind) {
  const m = new MB(), R = rng(kind * 31 + 3), T = rgb('#5d4632');
  if (kind === 2) { // palm
    for (let i = 0; i < 7; i++) m.cyl(Math.sin(i * .3) * .16, i * 1.0, i * .06, .17 - i * .008, 1.05, rgb(i % 2 ? '#7d6a52' : '#8a765c'), 6);
    for (let k = 0; k < 17; k++) { const a = k / 17 * 6.283 + R() * .3, c = Math.sin(a), s = Math.cos(a), len = 2.5 + R() * .6; let px = .15, py = 7, w = .12; for (let j = 1; j <= 4; j++) { const t = j / 4, r = .15 + t * len, y = 7 + Math.sin(t * 2.4) * .75 - t * t * 1.5, w2 = j === 4 ? .02 : .23; const q = (r0, y0, ww, sd) => [c * r0 + s * ww * sd, y0 - ww * .35, s * r0 - c * ww * sd + .36], col = rgb(j % 2 ? '#4f7030' : '#5e8038'); for (const sd of [1, -1]) { const A = [c * px, py, s * px + .36], Bq = q(px, py, w, sd), C = q(r, y, w2, sd), D = [c * r, y, s * r + .36]; m.quad(A, Bq, C, D, col, [0, 1, 0]); m.quad(D, C, Bq, A, col, [0, 1, 0]); } px = r; py = y; w = w2; } }
    return m.geo();
  }
  const pal = [['#7f9c3f', '#3c5422'], ['#8fae49', '#465f26'], 0, ['#e2562a', '#6b6a28'], 0, ['#edc23a', '#74782c'], ['#e795bf', '#7d4d66']][kind].map(rgb), H = [3.1, 2.5, 0, 2.7, 0, 2.7, 2.9][kind];
  m.cyl(0, 0, 0, .2, H, T, 6, 'y', .13); for (const a of [.6, 2.7, 4.7]) { const x = Math.sin(a) * .5, z = Math.cos(a) * .5; m.quad([-.06, H - .7, 0], [.06, H - .7, 0], [x + .05, H + .6, z], [x - .05, H + .6, z], T, [0, 0, 1]); m.quad([x - .05, H + .6, z], [x + .05, H + .6, z], [.06, H - .7, 0], [-.06, H - .7, 0], T, [0, 0, 1]); }
  const N = kind === 3 ? 8 : 9; for (let i = 0; i < N; i++) { const a = i * 2.4, r = i ? .55 + R() * 1.25 : 0, y = H + .5 + (i ? R() * 1.5 : 1.5) * (kind === 3 ? .55 : 1), s = .85 + R() * .55, k = .8 + R() * .35; m.ball(Math.sin(a) * r, y, Math.cos(a) * r, s * 1.08, s * .74, s * 1.08, pal[0].map((q) => q * k), pal[1].map((q) => q * k), 8, 5, .34, R); }
  return m.geo();
}
/** Trees and bushes with real leaf outlines, for the better graphics levels. */
export function leafyGeo(kind, far = false) {
  const m = new MB(true), R = rng(kind * 31 + 5), T = rgb('#4e4238'), bush = kind === 4 || kind === 7, pal = [['#8ea556', '#343f1e'], ['#a3b562', '#3f5025'], 0, ['#dd6a3c', '#6e5c26'], ['#90ab50', '#3b5022'], ['#f0c53c', '#7a7026'], ['#ee9cc4', '#80506a'], ['#e0489f', '#6e2c56'], ['#6f9a45', '#22381a']][kind].map(rgb), H = [3.2, 2.6, 0, 2.7, .1, 2.8, 3, .1, 1.2][kind], rx = [2.5, 2.1, 0, 2.5, .85, 2.1, 2.2, .95, .72][kind], ry = [1.75, 1.9, 0, 1.15, .6, 1.6, 1.5, .8, 3.4][kind], leaves = { 3: [.38, .42, 1.15, .8], 5: [.34, .5, .95, .9], 6: [.24, .52, 1.45, .42], 7: [.36, .42, 3.2, .4] }[kind], cy = bush ? .45 : kind === 8 ? 4.3 : H + ry * .62;
  const put = (a, b, c, d, n, k, uv) => { const q = [a, b, c, d].map((p, i) => m.v(p[0], p[1], p[2], n[0], n[1], n[2], k[i], uv[i][0], uv[i][1])); m.i.push(q[0], q[1], q[2], q[0], q[2], q[3], q[0], q[2], q[1], q[0], q[3], q[2]); }, W = [[.03, .03], [.06, .03], [.06, .06], [.03, .06]];
  if (!bush) { const st = m.p.length / 3; m.cyl(0, 0, 0, kind === 8 ? .13 : .21, kind === 8 ? 4 : H + .5, T, far ? 4 : 7, 'y', kind === 8 ? .06 : .12); if (!far && kind !== 8) for (const a of [.6, 2.7, 4.7]) { const x = Math.sin(a) * 1.1, z = Math.cos(a) * 1.1; put([-.07, H - .7, 0], [.07, H - .7, 0], [x + .04, H + .9, z], [x - .04, H + .9, z], [0, .3, 1], [T, T, T, T], W); } for (let i = st; i < m.p.length / 3; i++) { m.f[i * 3] = .04; m.f[i * 3 + 1] = .04; } }
  { const st = m.p.length / 3; m.ball(0, cy, 0, rx * (kind === 8 ? .3 : .42), ry * .5, rx * (kind === 8 ? .3 : .42), pal[1].map((v) => v * 1.25), pal[1].map((v) => v * .6), 7, 5, .4, R); for (let i = st; i < m.p.length / 3; i++) { m.f[i * 3] = .04; m.f[i * 3 + 1] = .04; } }
  const N = bush ? (far ? 4 : 9) : far ? 11 : kind === 8 ? 60 : 58, S = bush ? .75 : kind === 8 ? (far ? 1.1 : .78) : far ? 1.9 : 1, LB = [...Array(5).keys()].map((i) => { const a = i * 1.2566 + R(); return [Math.sin(a) * rx * .46, (R() - .35) * ry * .7, Math.cos(a) * rx * .46]; }); // five boughs, so that a crown isn't a ball
  for (let i = 0; i < N; i++) {
    const y = 1 - (i + .5) / N * 1.8, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996 + R() * .4, d = [Math.sin(a) * r, y, Math.cos(a) * r], k = .72 + R() * .2, b = bush ? [0, 0, 0] : LB[i % 5], e = bush ? k : k * .68, c = [b[0] + d[0] * rx * e, cy + b[1] + d[1] * ry * e, b[2] + d[2] * rx * e], gr = leaves && R() < leaves[0] ? leaves.slice(1) : [1, 1, 1], s = S * (.8 + R() * .5);
    let f = [d[0] + (R() - .5) * .9, d[1] + (R() - .5) * .9 + .25, d[2] + (R() - .5) * .9]; const l = Math.hypot(...f) || 1; f = f.map((v) => v / l); let u = [f[2], 0, -f[0]]; const lu = Math.hypot(...u) || 1; u = u.map((v) => v / lu); const w = [f[1] * u[2] - f[2] * u[1], f[2] * u[0] - f[0] * u[2], f[0] * u[1] - f[1] * u[0]], P = (p, q) => [0, 1, 2].map((e) => c[e] + (u[e] * p + w[e] * q) * s);
    const nn = [d[0] * .8, d[1] * .7 + .45, d[2] * .8], ln = Math.hypot(...nn), n = nn.map((v) => v / ln), br = .85 + R() * .3, col = (yy) => { const t = Math.max(0, Math.min(1, (yy - cy + ry) / (2 * ry))); return [0, 1, 2].map((e) => (pal[1][e] + (pal[0][e] - pal[1][e]) * t) * br * 1.25 * gr[e]); }, A = P(-1, -1), B = P(1, -1), C = P(1, 1), D = P(-1, 1);
    put(A, B, C, D, n, [col(A[1]), col(B[1]), col(C[1]), col(D[1])], [[.12, .12], [.96, .06], [.96, .96], [.06, .96]]);
  }
  const g = m.geo(), f = g.attributes.fuv, uv = new Float32Array(f.count * 2); for (let i = 0; i < f.count; i++) { uv[i * 2] = f.getX(i) / 2 + (kind === 1 || kind === 8 || bush ? .5 : 0); uv[i * 2 + 1] = f.getY(i); } g.deleteAttribute('fuv'); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g;
}
export function lampGeo() { const m = new MB(), P = rgb('#8f979c'); m.cyl(0, 0, 0, .1, 7.4, P, 6, 'y', .06); for (const s of [-1, 1]) { m.quad([0, 7.2, -.04], [s * 1.7, 7.75, -.04], [s * 1.7, 7.83, -.04], [0, 7.3, -.04], P); m.quad([s * 1.7, 7.75, .04], [0, 7.2, .04], [0, 7.3, .04], [s * 1.7, 7.83, .04], P); m.box(s * 1.85, 7.7, 0, .7, .12, .24, P); m.box(s * 1.85, 7.66, 0, .6, .05, .2, HEAD, 0, 1, 1, true); } return m.geo(); }
export function poleGeo() { const m = new MB(), P = rgb('#a39c90'); m.cyl(0, 0, 0, .13, 7.6, P, 6, 'y', .09); m.box(0, 7.0, 0, 1.5, .1, .1, rgb('#55504a')); m.box(0, 6.3, 0, 1.1, .1, .1, rgb('#55504a')); for (const x of [-.65, 0, .65]) m.cyl(x, 7.1, 0, .05, .16, rgb('#f0ece4'), 5); return m.geo(); }
export function thelaGeo() { // street cart with an umbrella
  const m = new MB(), W = rgb('#9a6a3c'); m.box(0, .72, 0, 1.1, .1, 1.9, W); for (const s of [-1, 1]) { m.box(s * .52, .8, 0, .05, .22, 1.9, rgb('#c23a2a')); spoked(m, s * .5, .36, .5, .36, .05); spoked(m, s * .5, .36, -.5, .36, .05); }
  const R = rng(3), c = ['#e8b53a', '#d9682c', '#7fae3d', '#c93b32', '#f0e3c0'].map(rgb); for (let i = 0; i < 24; i++) m.ball((i % 4 - 1.5) * .25, .88 + R() * .06, (Math.floor(i / 4) - 2.5) * .29, .12, .11, .12, c[(i / 5) | 0], undefined, 5, 4); m.cyl(0, .8, 0, .025, 1.6, RIM, 5);
  for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283, b = (k + 1) / 8 * 6.283, q = rgb(k % 2 ? '#f6f0e0' : '#e2632b'), P = (t, r, y) => [Math.sin(t) * r, y, Math.cos(t) * r]; m.quad(P(a, 1.35, 2.05), P(b, 1.35, 2.05), P(b, .02, 2.5), P(a, .02, 2.5), WH.map((v, i) => q[i])); m.quad(P(b, 1.35, 2.05), P(a, 1.35, 2.05), P(a, .02, 2.48), P(b, .02, 2.48), q.map((v) => v * .6)); } return m.geo();
}

export { HEAD };
