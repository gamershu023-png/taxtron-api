// Sirwe near Bhakhara (Kurud map), asked for by a player. The village is real: 722 people in 157 houses (census 2011), pin
// 493770, its own panchayat. Open map data has its houses but not its name. The spot was worked out from the distances to the
// villages round it (Kumhari, Purena, Singdehi, Khapri, Semra, Anwari), which fit one group of houses only. The shops in
// more.js stand for what a village like this has; their names say what they sell and belong to nobody. Six places are real and
// were named by the player: a doctor, a shop, a cycle store, two gaming centres and the cricket ground. Nothing about them was
// found on the internet, so how they look and where exactly they stand are guesses. Looks of panchayat and school are made up.
import { LITE, rgb } from './geo.js';

const BLUE = rgb('#14407a'), POST = rgb('#8e9296'), EDGE = rgb('#f4f1ea');

const ALONE = 25; // metres to the nearest house, at least
/**
 * A board where the road comes into the village that says who lives in this village. It belongs to the village, not to a house:
 * it stands on open ground, far from every building, and must stay so. `board` in more.js holds the words: without that line
 * there is none.
 */
export function board(S, p, top, sign) {
  const W = S.W, m = S.m, B = W.b, L = []; for (let i = 0; i < B.w.length; i++) if (B.w[i] >= .1 && Math.hypot(B.x[i] - p.x, B.z[i] - p.z) < 420) L.push(i);
  const far = (x, z) => L.reduce((d, i) => Math.min(d, Math.hypot(B.x[i] - x, B.z[i] - z) - Math.hypot(B.w[i], B.d[i])), 99); let b = null;
  for (let i = 0; i < 9000 && !b; i++) { const r = Math.sqrt(i) * 4, t = i * 2.4, n = W.nearest(p.x + Math.sin(t) * r, p.z + Math.cos(t) * r, 30, 5); if (!n || n.e.br || n.e.w < 4.5) continue; for (const g of [1, -1]) { const o = (n.e.w / 2 + 3.6) * g, x = n.x + n.dz * o, z = n.z - n.dx * o; if (far(x, z) < ALONE || !W.free(x, z, 3, 1) || W.hit(x, z, 14) || S.shopAt?.some((q) => Math.hypot(q[0] - x, q[1] - z) < 45)) continue; b = [x, z, Math.atan2(n.dx, n.dz)]; break; } }
  if (!b) return; const [x, z, a] = b, c = Math.cos(a), s = Math.sin(a); for (const u of [-2.4, 2.4]) { const X = x + c * u, Z = z - s * u; m.box(X, 0, Z, .16, 3.75, .16, POST, a); W.solid(X, Z, .2); } m.box(x, 1.45, z, 4.65, 2.25, .1, EDGE, a); m.box(x, 1.52, z, 4.5, 2.11, .12, BLUE, a); for (const q of [-9, 0, 9]) W.open.push([x + s * q, z + c * q, 8]); S.board = [x, z, a, far(x, z), p.x, p.z];
  for (const [y, h, w, t, l] of [[2.94, .56, 3.2, top, 14], [2.22, .66, 4.1, sign, 14], [1.6, .54, 4.1, sign, 526]]) for (const f of [1, -1]) S.pic(x + s * .07 * f, y, z + c * .07 * f, w, h, f > 0 ? a : a + Math.PI, [l, t[1] + 3, 484, t[3] - 6]);
}

const WT = rgb('#f8f5ec'), DK = rgb('#23262b'), ST = rgb('#9aa0a4'), WD = rgb('#8a5a34'), CON = rgb('#b9b1a2'), TIN = rgb('#8fa0a8'), RED = rgb('#c8321f'), GRN = rgb('#1f8a4a'), YEL = rgb('#f2b91d'), SKY = rgb('#2f6fae'), PINK = rgb('#e0379a'), CYAN = rgb('#28c4d9'), VIO = rgb('#4a2a8a'), GLOW = rgb('#8fe3ff'), MIX = [RED, YEL, SKY, GRN, PINK, WT];
/** Free ground of w by d metres beside a road, as near to the place as it goes. */
function lot(S, p, w, d, gap) {
  const W = S.W, X0 = p.x, Z0 = p.z; for (let i = 0; i < 5200; i++) { const r = Math.sqrt(i) * 1.6, t = i * 2.4, x = X0 + Math.sin(t) * r, z = Z0 + Math.cos(t) * r, n = W.nearest(x, z, 30, 5); if (!n || n.e.br) continue; const q = n.d - n.e.w / 2; if (q < gap || q > gap + 3) continue;
    const a = Math.atan2(n.x - x, n.z - z), c = Math.cos(a), s = Math.sin(a); let ok = !S.byRail(x, z, w); for (let u = -w / 2 - .6; u <= w / 2 + .6 && ok; u += 1.6) for (let o = -d - .6; o <= gap && ok; o += 1.6) { const X = x + c * u + s * o, Z = z - s * u + c * o; ok = !W.hit(X, Z, .9) && !W.inWater(X, Z) && !W.onRoad(null, X, Z, .4) && !W.byGate(X, Z); } if (!ok) continue;
    const f = S.frame(p, x, z, a, w, n, 1); W.open.push([...f.at(0, -d / 2), Math.hypot(w, d) / 2 + 1], [...f.at(0, gap), w / 2 + 1]); (S.shopAt ||= []).push([x, z]); return f; }
  return null;
}
/** A shop with an open front that can be walked into: floor, three walls, roof and a board over the front. */
function room(S, f, w, d, h, wall, low, roof, sign, bw = w) {
  const T = .2; f.box(0, 0, -d / 2, w + .5, .05, d + .8, CON); f.box(0, .05, -d + T / 2, w, h, T, wall); f.box(0, .05, -d + T + .02, w - .4, 1, .05, low); for (const s of [-1, 1]) { f.box(s * (w / 2 - T / 2), .05, -d / 2, T, h, d, wall); f.box(s * (w / 2 + .02), .05, -d / 2, .04, .9, d, low); f.box(s * (w / 2 - .2), .05, -.1, .42, h, .42, low); }
  f.box(0, h, -d / 2 + .5, w + .7, .22, d + 1.7, roof, 0, 1, 1, true); f.box(0, h + .22, .1, bw + .3, 1.45, .22, DK); f.pic(0, h + .33, .23, bw, 1.24, sign);
  const solid = (u, o) => S.W.solid(...f.at(u, o), .42); for (let u = -w / 2 + .2; u <= w / 2; u += .8) solid(u, -d + .1); for (const s of [-1, 1]) for (let o = -d + .8; o < .2; o += .8) solid(s * (w / 2 - .1), o);
}
const kitOf = (S, f) => ({ cyl: (u, y, o, r, h, c, n = 8, r2 = r) => { const [X, Z] = f.at(u, o); S.m.cyl(X, y, Z, r, h, c, LITE.v ? Math.max(5, n * .7 | 0) : n, 'y', r2); }, ball: (u, y, o, r, h, c) => { const [X, Z] = f.at(u, o); S.m.ball(X, y, Z, r, h, r, c, c, 8, 6); }, rod: (p, q, r, c) => { const [X, Z] = f.at(p[0], p[2]), [A, B] = f.at(q[0], q[2]); S.m.rod([X, p[1], Z], [A, q[1], B], r, c, r, 5); }, solid: (u, o, r) => S.W.solid(...f.at(u, o), r) });
/** A wheel in the plane of a wall (flat) or along the way out of the shop. */
const wheel = (k, u, y, o, r, flat, c = DK, th = .028) => { const n = LITE.v ? 8 : 14; for (let i = 0; i < n; i++) { const p = i / n * 6.2832, q = (i + 1) / n * 6.2832, at = (t) => flat ? [u + Math.cos(t) * r, y + Math.sin(t) * r, o] : [u, y + Math.sin(t) * r, o + Math.cos(t) * r]; k.rod(at(p), at(q), th, c); } };
const cycle = (k, u, o, c) => { for (const q of [-.52, .52]) { wheel(k, u, .36, o + q, .32); for (let i = 0; i < 3; i++) { const t = i * 1.047; k.rod([u, .36 - Math.sin(t) * .3, o + q - Math.cos(t) * .3], [u, .36 + Math.sin(t) * .3, o + q + Math.cos(t) * .3], .008, ST); } } for (const [a, b] of [[[.36, -.52], [.84, -.2]], [[.84, -.2], [.84, .36]], [[.84, .36], [.32, -.02]], [[.36, -.52], [.32, -.02]], [[.32, -.02], [.95, -.26]]]) k.rod([u, a[0], o + a[1]], [u, b[0], o + b[1]], .024, c); k.rod([u, 1, o + .32], [u, .36, o + .52], .024, ST); k.rod([u - .24, 1.02, o + .3], [u + .24, 1.02, o + .3], .02, DK); };
/** A television with a game on it. */
const screen = (f, u, y, o, w, h, i) => { f.box(u, y - .05, o, w + .12, h + .1, .08, DK); f.box(u, y, o + .05, w, h, .02, [SKY, VIO, GRN][i % 3]); f.box(u, y, o + .07, w, h * .34, .01, [GRN, DK, YEL][i % 3]); f.box(u - w * .2, y + h * .2, o + .085, w * .18, h * .26, .01, RED); f.box(u + w * .2, y + h * .42, o + .085, w * .14, h * .2, .01, i % 2 ? WT : YEL); };

/** The six places named by the player, each with a building of its own. */
export function own(S) {
  const P = Object.fromEntries(S.W.places.map((p) => [p.id, p])), arc = S.arcades = [];
  if (P.smukti) stadium(S, P.smukti); if (P.sdoc) doctor(S, P.sdoc); if (P.shari) kirana(S, P.shari); if (P.schainu) cycles(S, P.schainu); if (P.syuv) gaming(S, P.syuv, arc, 0); if (P.skhun) gaming(S, P.skhun, arc, 1);
}
function doctor(S, p) {
  const w = 8, d = 6.4, f = lot(S, p, w, d, 3.4); if (!f) return; const k = kitOf(S, f), C = rgb('#eef6f2'), T = rgb('#2f9a78'); room(S, f, w, d, 3.1, C, T, T, S.sign('डॉक्टर दुकान', 'DOCTOR, SIRWE', '#f4faf6', '#0f6a4a'));
  // behind a half wall: the examination bed with a curtain, the doctor's table, a cupboard of medicines
  f.box(-2, .05, -3.2, 3.8, 1.05, .12, C); f.box(-2, 1.1, -3.2, 3.8, .06, .2, T); f.box(-2.4, .55, -5, 2.1, .12, .85, WT); for (const u of [-3.3, -1.5]) for (const o of [-5.3, -4.7]) f.box(u, .05, o, .06, .5, .06, ST); f.box(-3.2, .67, -5, .4, .12, .6, rgb('#cfe6f2')); f.box(-.9, .5, -5.3, .05, 1.8, 1.7, rgb('#9fd3c4'));
  f.box(1.9, .05, -4.4, 1.7, .75, .8, WD); f.box(1.9, .8, -4.4, 1.8, .06, .9, rgb('#a8703e')); f.box(1.5, .86, -4.4, .34, .05, .26, WT); k.cyl(2.4, .86, -4.3, .06, .16, SKY, 7); f.box(2.6, .05, -6.05, 2, 2.1, .3, WT); for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++) f.box(1.85 + j * .25, .45 + i * .6, -5.88, .16, .24, .1, MIX[(i * 3 + j) % 6]); f.man(1.9, -5.2, 0, '#f8f8f6');
  // waiting outside: benches, a water pot on a stand, a green cross on a post, a scooter
  for (const u of [-2.4, 2.2]) { f.box(u, .42, .8, 2.3, .07, .42, SKY); for (const s of [-.95, .95]) f.box(u + s, .05, .8, .07, .38, .36, ST); } f.man(-2.9, 1.35, 1, '#c04a8a', .5); f.man(-1.8, 1.4, 0, '#e8b53a', -.5); f.man(2.5, 1.4, 2, '#3f8f5f', 0); k.cyl(3.6, .05, .55, .26, .5, WD, 6); k.ball(3.6, .8, .55, .28, .27, rgb('#b5563a')); f.car('bike', 3.2, 2.7, .5);
  { const u = -w / 2 - 1; k.cyl(u, 0, 1.6, .06, 3.3, ST, 6); f.box(u, 3.1, 1.6, 1.3, 1.3, .16, WT); for (const s of [-.1, .1]) { f.box(u, 3.6, 1.6 + s, .9, .3, .03, GRN); f.box(u, 3.3, 1.6 + s, .3, .9, .03, GRN); } k.solid(u, 1.6, .2); }
}
function kirana(S, p) {
  const w = 8.6, d = 5.6, f = lot(S, p, w, d, 3.6); if (!f) return; const k = kitOf(S, f), C = rgb('#f6dc9a'), T = rgb('#a8401f'); room(S, f, w, d, 3.2, C, T, rgb('#c9753a'), S.sign('हरि चक्रधारी दुकान', 'HARI CHAKRADHARI, SIRWE', '#a8280f', '#fff1c2'));
  // shelves to the ceiling, a counter with jars, packets on strings, scales
  for (let i = 0; i < 4; i++) { f.box(0, .5 + i * .62, -5.05, 7.8, .05, .5, WD); for (let j = 0; j < 17; j++) f.box(-3.7 + j * .46, .55 + i * .62, -5.05, .32, .22 + (i * 5 + j * 3) % 4 * .07, .3, MIX[(i * 7 + j * 5) % 6]); } f.box(-.6, .05, -2, 5.6, .95, .7, WD); f.box(-.6, .1, -1.63, 5.3, .8, .04, YEL); f.box(-.6, 1, -2, 5.8, .06, .85, rgb('#c98a4a')); for (let i = 0; i < 8; i++) { const u = -3 + i * .42; k.cyl(u, 1.06, -2, .14, .28, [rgb('#f3d9a0'), RED, rgb('#b8763a'), GRN][i % 4], 8); k.cyl(u, 1.34, -2, .12, .06, RED, 8); } k.rod([1.1, 1.06, -2], [1.1, 1.7, -2], .025, ST); k.rod([.8, 1.65, -2], [1.4, 1.65, -2], .02, ST); for (const s of [.8, 1.4]) k.cyl(s, 1.35, -2, .15, .03, YEL, 9);
  for (let j = 0; j < 9; j++) { const u = -3.6 + j * .62; k.rod([u, 3.2, -.5], [u, 1.95, -.5], .012, WT); for (let i = 0; i < 4; i++) f.box(u, 1.95 + i * .28, -.5, .3, .24, .06, MIX[(i + j) % 6]); } f.man(-.8, -3, 0, '#f2ead8');
  // outside: sacks, a cold drinks box, oil tins, a cot under an awning, customers
  for (let i = 0; i < 5; i++) { const u = -3.7 + i * .72; k.cyl(u, .05, .75, .29, .55, rgb('#d3bd8c'), 8, .32); k.ball(u, .6, .75, .28, .15, [WT, YEL, rgb('#a8452a'), rgb('#7f9a4a'), rgb('#e8d9b0')][i]); } k.solid(-3, .75, .4); k.solid(-1.6, .75, .4); f.box(3.4, .05, .7, 1.1, .95, .65, RED); f.box(3.4, 1, .7, 1.12, .06, .67, WT); k.solid(3.4, .7, .6); for (let i = 0; i < 3; i++) f.box(2.4, .05 + i * .36, .7, .34, .34, .34, i % 2 ? YEL : ST);
  for (let i = 0; i < 9; i++) f.box(-4 + i, 2.85, 1.35, 1, .06, 1.9, i % 2 ? WT : RED); for (const s of [-1, 1]) k.cyl(s * 4.2, 0, 2.2, .05, 2.86, WD, 6); f.man(.4, 1.5, 1, '#b3307a', 3.1); f.man(1.3, 1.6, 0, '#3a80c4', 3); f.car('cycle', -4.8, 2.4, .3);
}
function cycles(S, p) {
  const w = 9, d = 6, f = lot(S, p, w, d, 4); if (!f) return; const k = kitOf(S, f), C = rgb('#bcd6e2'), T = rgb('#1f4f7f'); room(S, f, w, d, 3.2, C, T, TIN, S.sign('भगैया (चैनू) साइकिल स्टोर', 'BHAGAIYA (CHAINU) CYCLE STORE', '#ffd21f', '#14305a'));
  for (let i = 0; i < 11; i++) f.box(-4.4 + i * .88, 3.42, -d / 2 + .5, .1, .07, d + 1.7, rgb('#74858d')); // ribs of the tin roof
  for (let i = 0; i < 7; i++) wheel(k, -3.6 + i * 1.2, 2.25, -5.72, .36, true, DK, .045); for (let i = 0; i < 5; i++) wheel(k, -3 + i * 1.5, 1.35, -5.72, .3, true, ST, .02); for (let i = 0; i < 6; i++) wheel(k, -3.2 + i * 1.3, 2.75, -.7, .3, true, i % 2 ? DK : rgb('#5a3a2a'), .03); // tyres and rims on the wall, tubes over the front
  for (let i = 0; i < 5; i++) { cycle(k, -3.8 + i * .85, 1.55, [RED, SKY, GRN, VIO, PINK][i]); k.solid(-3.8 + i * .85, 1.55, .38); } for (let i = 0; i < 4; i++) cycle(k, -3.6 + i * .9, -3.4, [DK, SKY, RED, GRN][i]);
  // the repair corner: a cycle upside down, a tub of water for tubes, a pump, a tool box
  { const u = 2.2, o = -.4; for (const q of [-.52, .52]) wheel(k, u, .92, o + q, .32); for (const [a, b] of [[[.92, -.52], [.45, -.2]], [[.45, -.2], [.45, .36]], [[.45, .36], [.96, 0]], [[.92, -.52], [.96, 0]], [[.96, 0], [.08, -.26]], [[.3, .32], [.92, .52]]]) k.rod([u, a[0], o + a[1]], [u, b[0], o + b[1]], .024, RED); k.rod([u - .24, .08, o + .3], [u + .24, .08, o + .3], .02, DK); k.solid(u, o, .5); } k.cyl(3.2, .05, .6, .3, .3, ST, 10, .4); k.cyl(3.2, .33, .6, .34, .03, SKY, 10); k.cyl(1.4, .05, .7, .035, .65, YEL, 6); k.rod([1.22, .72, .7], [1.58, .72, .7], .02, DK); f.box(2.9, .05, -1.6, .7, .35, .4, RED); f.man(2.9, -.6, 0, '#3a5a8a', -1.6); f.man(3.6, 2, 2, '#e8842b', 2.6);
  for (let i = 0; i < 6; i++) k.cyl(4.1, .05 + i * .1, -.5, .36, .09, DK, 12); f.box(3.2, .05, -5, 2, 1, .7, WD); for (let i = 0; i < 6; i++) f.box(2.5 + i * .28, 1.05, -5, .2, .2 + i % 3 * .1, .3, MIX[i]);
}
/** Two gaming centres: Yuvraj, violet and pink with sofas before big screens; Khunju, dark and turquoise with arcade machines. */
function gaming(S, p, arc, n) {
  const w = n ? 9.6 : 8.8, d = 6.6, f = lot(S, p, w, d, 3.8); if (!f) return; const k = kitOf(S, f), A = n ? CYAN : PINK, C = n ? rgb('#3d6a8c') : rgb('#7a55c0'), B = n ? YEL : CYAN, h = 3.4;
  room(S, f, w, d, h, C, n ? rgb('#138094') : rgb('#b03ac0'), DK, n ? S.sign('खुंजू गेमिंग सेंटर', 'KHUNJU GAMING CENTER', '#071a24', '#3fe6ff') : S.sign('युवराज गेमिंग सेंटर', 'YUVRAJ GAMING CENTRE', '#1c0b3f', '#ff6ad0'));
  for (const s of [-1, 1]) { f.box(s * (w / 2 - .2), .1, .14, .1, h, .06, s > 0 ? A : B); f.box(s * (w / 2 + .23), h + .2, .16, .1, 1.5, .16, s > 0 ? A : B); } f.box(0, h + 1.68, .16, w + .5, .1, .16, A); f.box(0, h - .08, .14, w - .5, .08, .06, B); for (let i = 0; i < 9; i++) f.box((i - 4) * (w - .8) / 8, h - .5, -d + .28, .1, .3, .03, i % 2 ? A : B);
  // a big controller on the roof
  { const y = h + 2.05, X = n ? w / 2 - 2 : -w / 2 + 2; k.rod([X, h + .2, -.4], [X, y, -.4], .08, ST); f.box(X, y, -.4, 1.7, .75, .35, WT); for (const s of [-1, 1]) { f.box(X + s * .85, y - .35, -.4, .55, .95, .35, WT); k.ball(X + s * .42, y + .25, -.2, .15, .15, DK); } f.box(X - .75, y + .42, -.2, .34, .1, .06, DK); f.box(X - .75, y + .3, -.2, .1, .34, .06, DK); for (const [u, v, c] of [[.75, .55, GRN], [.75, .27, SKY], [.61, .41, PINK], [.89, .41, RED]]) f.box(X + u, y + v - .04, -.2, .11, .11, .06, c); }
  if (!n) for (const [i, u] of [-2.7, 0, 2.7].entries()) { screen(f, u, 1.35, -d + .32, 2, 1.15, i); f.box(u, .05, -d + .6, 1.7, .5, .5, DK); f.box(u, .55, -d + .6, .5, .1, .3, WT); f.box(u, .05, -3.6, 1.9, .42, .8, [RED, SKY, YEL][i]); f.box(u, .47, -3.28, 1.9, .5, .18, [RED, SKY, YEL][i]); k.solid(u, -3.5, .7); f.man(u - .3, -4.4, 0, ['#f2b91d', '#d9482b', '#3f8f5f'][i], 3.14); }
  else { for (const [i, u] of [-3.6, -2.2, -.8, .6].entries()) { const o = -d + .75; f.box(u, .05, o, .95, 1, .9, [RED, VIO, SKY, GRN][i]); f.box(u, 1.05, o - .2, .95, 1.05, .5, DK); screen(f, u, 1.12, o + .06, .74, .62, i); f.box(u, 1.92, o - .05, .95, .32, .7, [YEL, CYAN, PINK, YEL][i]); f.box(u, 1.02, o + .3, .9, .07, .5, DK); k.cyl(u - .2, 1.09, o + .35, .02, .14, ST, 5); k.ball(u - .2, 1.26, o + .35, .05, .05, RED); for (const q of [.08, .24]) k.cyl(u + q, 1.09, o + .35, .045, .03, YEL, 6); k.solid(u, o, .6); if (i % 2 === 0) f.man(u, o + 1.15, i ? 2 : 0, i ? '#e8b53a' : '#3a80c4', 3.14); }
    // a carrom table and a driving seat
    f.box(2.9, .75, -2.2, 1.25, .1, 1.25, WD); f.box(2.9, .85, -2.2, 1.05, .02, 1.05, rgb('#e8cf9a')); for (const a of [-.5, .5]) for (const b of [-.5, .5]) f.box(2.9 + a, .05, -2.2 + b, .07, .7, .07, WD); for (const [a, b, c] of [[0, 0, RED], [.15, .1, DK], [-.12, .16, WT], [.1, -.2, DK], [-.2, -.1, WT]]) k.cyl(2.9 + a, .87, -2.2 + b, .045, .03, c, 7); k.solid(2.9, -2.2, .7); f.man(1.9, -2.2, 0, '#b3307a', 1.57); f.man(3.85, -2.2, 2, '#4a8f4a', -1.57); }
  for (const u of n ? [-3.6, -2.8, 3.4] : [-3.2, 3, 3.8]) f.car('cycle', u, 1.8, .2); f.man(1.2, 1.4, 0, '#5a8fc4', 2.8); f.man(.4, 1.7, 2, '#d9482b', -2.6);
  const [fx, fz] = f.at(0, .8), g = n ? ['race', 'खुंजू गेमिंग सेंटर', 'Video game: car race'] : ['goal', 'युवराज गेमिंग सेंटर', 'Video game: football penalties']; arc.push({ id: p.id + '-' + g[0], k: g[0], x: f.at(0, 0)[0], z: f.at(0, 0)[1], hi: g[1], en: g[2], at: p, road: { x: p.rx, z: p.rz, e: p.e, dx: p.dx, dz: p.dz }, rx: p.rx, rz: p.rz, fx, fz, game: 1 });
}
/** The village's cricket ground: grass, a low painted wall, steps to sit on under tin roofs, a scoreboard, a tent for the commentator, lamps for night matches. The game of cricket.js is played on it. */
function stadium(S, p) {
  const W = S.W, m = S.m, R = 26, X0 = p.x, Z0 = p.z; let c = null; for (let i = 0; i < 4000 && !c; i++) { const r = Math.sqrt(i) * 5, t = i * 2.4, x = X0 + Math.sin(t) * r, z = Z0 + Math.cos(t) * r, n = W.nearest(x, z, R + 40, 5); if (!n || n.e.br || n.d - n.e.w / 2 < R + 10 || W.hit(x, z, R + 10) || S.byRail(x, z, R + 12)) continue; let ok = true; for (let j = 0; j < 24 && ok; j++) for (const q of [R * .5, R + 9]) if (W.inWater(x + Math.sin(j * .262) * q, z + Math.cos(j * .262) * q)) ok = false; if (ok) c = [x, z, n]; }
  if (!c) return; const [x, z, n] = c, A = Math.atan2(n.x - x, n.z - z), at = (t, r) => [x + Math.sin(A + t) * r, z + Math.cos(A + t) * r], sg = S.sign('मुक्तिधाम क्रिकेट स्टेडियम', 'MUKTIDHAM CRICKET STADIUM, SIRWE', '#0f3f7a', '#ffe08a');
  W.oval = { x, z, R, hi: 'मुक्तिधाम क्रिकेट स्टेडियम' }; W.open.push([x, z, R + 11], [...at(0, R + 14), 7]);
  /** A frame that stands at angle t, r metres from the middle, and looks in (or out). */
  const fr = (t, r, out) => { const [X, Z] = at(t, r), a = A + t + (out ? 0 : Math.PI), s = Math.sin(a), k = Math.cos(a), to = (u, o) => [X + k * u + s * o, Z - s * u + k * o]; return { a, to, box: (u, y, o, w, h, d, col, ...q) => { const [i, j] = to(u, o); m.box(i, y, j, w, h, d, col, a, ...q); }, pic: (u, y, o, w, h, g) => { const [i, j] = to(u, o); S.pic(i, y, j, w, h, a, g); } }; };
  const strip = 13, wd = 2 * R / strip; for (let i = 0; i < strip; i++) { const a = -R + i * wd, b = a + wd, za = Math.sqrt(Math.max(0, R * R - a * a)), zb = Math.sqrt(Math.max(0, R * R - b * b)), P = [], U = []; for (const [u, v] of [[a, -za], [b, -zb], [b, zb], [a, za]]) { P.push(x + u, .04, z + v); U.push((x + u) / 9, (z + v) / 9); } S.lawns.push([P, U]); }
  // wall, with a way in towards the road
  const N = 52; for (let i = 0; i < N; i++) { const t = (i + .5) / N * 6.2832, q = Math.min(t, 6.2832 - t); if (q < .13 || Math.abs(t - 1.571) < .42 || Math.abs(t - 4.712) < .42) continue; const f = fr(t, R + 7), L = 6.2832 * (R + 7) / N; f.box(0, 0, 0, L + .05, 1.15, .22, i % 2 ? WT : rgb('#cfe3f2')); f.box(0, 1.15, 0, L + .1, .1, .3, SKY); f.box(0, .35, .13, L * .8, .5, .02, [RED, SKY, GRN, YEL][i % 4]); for (const u of [-L / 4, L / 4]) W.solid(...f.to(u, 0), L / 4 + .15); }
  { const f = fr(0, R + 7, 1); for (const s of [-1, 1]) { f.box(s * 4.6, 0, 0, 1, 5.2, 1, WT); f.box(s * 4.6, 0, 0, 1.06, 1, 1.06, SKY); f.box(s * 4.6, 5.2, 0, 1.3, .25, 1.3, YEL); W.solid(...f.to(s * 4.6, 0), .75); } f.box(0, 4.1, 0, 11.4, 1.7, 1.3, rgb('#0b2c57')); for (const o of [1, -1]) { const [X, Z] = f.to(0, o * .68); S.pic(X, 4.25, Z, 10.2, 1.4, f.a + (o > 0 ? 0 : Math.PI), sg); } for (const s of [-1, 0, 1]) { const [X, Z] = f.to(s * 3.6, 0); m.cyl(X, 5.8, Z, .04, 1.6, ST, 5); f.box(s * 3.6 + .42, 6.8, 0, .8, .5, .03, [RED, YEL, GRN][s + 1]); } }
  // two stands: five steps, people on them, a tin roof
  let q = 0; for (const s of [1, -1]) { const f = fr(s * 1.571, R + 2); for (let i = 0; i < 5; i++) f.box(0, 0, -.6 - i * 1.05, 23, .42 * (i + 1), 1.06, i % 2 ? CON : rgb('#cbc4b4')); f.box(0, 0, -5.95, 23, 4.6, .2, rgb('#dfe9f0')); f.box(0, 0, -5.82, 23, .5, .06, SKY); f.box(0, 4.6, -3.6, 23.8, .14, 5.6, TIN, 1, 1, true); for (let i = 0; i < 5; i++) { const u = -11 + i * 5.5; f.box(u, 0, -1.1, .16, 4.6, .16, ST); for (const o of [-.8, -2.8, -4.8]) W.solid(...f.to(u, o), 1.9); W.solid(...f.to(u + 2.75, -2.8), 2.4); }
    for (let i = 0; i < (LITE.v ? 16 : 30); i++) { const st = (i * 7) % 5, u = -10.4 + (i * 3.7 + s) % 20.8, y = .42 * (st + 1), o = -.5 - st * 1.05, col = MIX[(q++ * 5) % 6], [X, Z] = f.to(u, o); f.box(u, y, o + .22, .36, .16, .5, rgb(['#2a3a5a', '#4a3a2a', '#26282b'][i % 3])); f.box(u, y + .12, o, .4, .52, .26, col, .8, .9); m.ball(X, y + .8, Z, .13, .15, .13, rgb('#8a5a3c'), DK, 7, 5); if (i % 4 === 0) for (const e of [-1, 1]) f.box(u + e * .24, y + .5, o + .05, .09, .5, .09, col); } }
  { const f = fr(3.1416, R + 4.5); for (const u of [-3.4, 3.4]) f.box(u, 0, 0, .22, 5, .22, ST); f.box(0, 1.9, 0, 7.8, 3.1, .2, rgb('#12281c')); f.pic(0, 3.7, .12, 7.2, 1.05, S.sign('सिर्वे 84/3', 'SIRWE', '#12281c', '#ffe08a')); f.pic(0, 2.25, .12, 7.2, 1.05, S.sign('पहुना 81/7', 'VISITORS', '#12281c', '#ffffff')); for (const u of [-3, 0, 3]) W.solid(...f.to(u, 0), 1); }
  { const f = fr(2.62, R + 3.6); for (const u of [-2.2, 2.2]) for (const o of [-1.5, 1.5]) f.box(u, 0, o, .08, 2.6, .08, WD); for (let i = 0; i < 6; i++) f.box(-2 + i * .8, 2.6, 0, .8, .1, 3.4, i % 2 ? YEL : RED, 1, 1, true); f.box(0, 2.35, 1.72, 4.8, .3, .04, RED); f.box(0, 0, .6, 2.6, .8, .7, WT); const [X, Z] = f.to(.4, .6); m.cyl(X, .8, Z, .02, .35, DK, 5); m.ball(X, 1.18, Z, .06, .08, .06, DK, DK, 6, 5); f.box(-2.9, 0, .8, .7, 1.7, .6, DK); W.solid(...f.to(0, .4), 1.4); W.solid(...f.to(-2.9, .8), .5); const [u, v] = f.to(.4, -.3); S.folk.push({ x: u, z: v, k: 0, c: '#f2ead8', h: f.a, ph: 2, sv: 0, talk: 1, jump: 0 }); }
  for (const t of [.72, -.72, 2.3, -2.3]) { const f = fr(t, R + 5.4), [X, Z] = f.to(0, 0); m.cyl(X, 0, Z, .24, 14, ST, 8, 'y', .13); f.box(0, 13.6, .15, 3.2, 1.7, .2, DK); for (let i = 0; i < 8; i++) f.box(-1.2 + (i % 4) * .8, 13.75 + (i >> 2) * .75, .28, .6, .55, .06, rgb('#fffbe0')); W.solid(X, Z, .4); }
  for (let i = 0; i < 20; i++) { const t = (i + .5) / 20 * 6.2832, [X, Z] = at(t, R + .5); m.cyl(X, 0, Z, .025, 1.1, WT, 5); m.box(X + .2, .8, Z, .4, .26, .02, MIX[i % 5]); }
  { const [X, Z] = at(0, R + 7); Object.assign(p, { x: X, z: Z, rx: n.x, rz: n.z, dx: n.dx, dz: n.dz, e: n.e, w: n.e.w }); }
}
