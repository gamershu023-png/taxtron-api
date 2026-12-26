// More of Sirwe village (Kurud map), asked for by a player: the Gaura-Gauri chowk, the Panna brick kiln and Kuldeep Tower. The mandir of
// Sitla Mata is built by Sites.temple(). Nothing about them was found on the internet, so spots and looks are guesses; the tower is
// imagined altogether and is no home. What is true of the chowk: Gaura rides a bull and Gauri a tortoise, both are made of clay and stand
// on a seat with four posts (cgplaces.blogspot.com). Of the kiln: clay is pressed in a mould, dried in rows and fired round a chimney.
import * as THREE from 'three';
import { LITE, MB, U, rgb } from './geo.js';
import { lot } from './sirwe.js';
import { nandi, put } from './temples.js';

export const MOULD_S = 40, LIFT_S = 34;
const WT = rgb('#f8f5ec'), DK = rgb('#23262b'), ST = rgb('#9aa0a4'), WD = rgb('#8a5a34'), RED = rgb('#c8321f'), GRN = rgb('#1f8a4a'), YEL = rgb('#f2b91d'), SAF = rgb('#e8751a'), GOLD = rgb('#d9a62e'), SKIN = rgb('#c98a5c'), MUD = rgb('#a8714a'), WET = rgb('#8d7358'), DRY = rgb('#b39a7a'), BRICK = ['#b5472e', '#c05a38', '#a23d28'].map(rgb), COAL = rgb('#2d2a28');
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), mul = (c, k) => c.map((v) => Math.min(1, v * k));

/** Builds what the map has of the three. */
export function gaon(S, P, sign) {
  if (!P.sgaura) return null; return { gaura: chowk(S, P.sgaura, sign('गौरा-गौरी चौक', 'GAURA GAURI CHOWK, SIRWE', '#8a1420', '#ffe7b0')), kiln: P.sbhatta && kiln(S, P.sbhatta, sign('पन्ना ईंटा भट्ठा', 'PANNA BRICK KILN, SIRWE', '#7a2a1a', '#ffe08a')), tower: P.stower && tower(S, P.stower, sign('कुलदीप टावर', 'KULDEEP TOWER', '#a81f63', '#ffffff')) };
}

/** A seated figure of painted clay, feet at the height of the seat, looking towards +z. */
function murti(q, y, cloth, skin, lady) {
  q.ball(0, y + .14, .04, .3, .15, .26, cloth, mul(cloth, .7), 12, 7); for (const s of [-1, 1]) { q.rod([s * .14, y + .16, .1], [s * .27, y + .02, .34], .09, cloth, .07, 7); q.rod([s * .2, y + .62, 0], [s * .32, y + .4, .12], .055, skin, .045, 6); q.rod([s * .32, y + .4, .12], [s * .2, y + (lady ? .34 : .5), .3], .045, skin, .04, 6); }
  q.cyl(0, y + .2, 0, .17, .46, lady ? cloth : skin, 12, 'y', .2); q.ball(0, y + .66, 0, .22, .08, .13, lady ? cloth : skin, skin, 12, 6); q.cyl(0, y + .68, 0, .06, .1, skin, 8); q.ball(0, y + .88, 0, .13, .155, .135, skin, skin, 14, 10); for (const s of [-1, 1]) { q.ball(s * .05, y + .9, .122, .026, .015, .012, WT, WT, 7, 4); q.ball(s * .05, y + .9, .13, .011, .013, .008, DK, DK, 6, 4); } q.ball(0, y + .83, .125, .032, .01, .012, RED, RED, 6, 3); q.ball(0, y + .95, .125, .014, .02, .01, RED, RED, 6, 4);
  if (lady) { q.ball(0, y + .93, -.045, .165, .17, .13, cloth, mul(cloth, .8), 12, 8); q.cyl(0, y + 1.03, .01, .115, .13, GOLD, 10, 'y', .05); } else { q.ball(0, y + .95, -.03, .14, .13, .125, DK, DK, 12, 7); q.ball(0, y + 1.1, -.02, .075, .09, .075, DK, DK, 9, 6); q.rod([.06, y + 1.05, .07], [.14, y + 1.13, .06], .012, WT, .006, 5); q.rod([.34, y - .3, .14], [.34, y + 1.25, .14], .018, GOLD, .018, 6); for (const e of [-.08, 0, .08]) q.rod([.34 + e, y + 1.2, .14], [.34 + e * 1.2, y + 1.42, .14], .014, GOLD, .005, 5); }
  for (let i = 0; i < 13; i++) { const t = (i / 12 - .5) * 3.4; q.ball(Math.sin(t) * .15, y + .38 + (1 - Math.cos(t)) * .16, .19 - (1 - Math.cos(t)) * .04, .03, .03, .03, i % 2 ? SAF : YEL, SAF, 6, 4); }
}
/** The tortoise that carries Gauri, nose towards +z. */
function tortoise(q) {
  const SH = rgb('#5f7a3a'), S2 = rgb('#3f5426'), SK = rgb('#93a45c'); q.ball(0, .34, 0, .52, .34, .66, SH, S2, 16, 9); q.cyl(0, .22, 0, .56, .1, S2, 18); for (let i = 0; i < 6; i++) { const t = i * 1.047; q.ball(Math.sin(t) * .32, .52, Math.cos(t) * .4, .12, .06, .14, mul(SH, 1.25), SH, 6, 4); } q.rod([0, .3, .6], [0, .42, .86], .11, SK, .09, 8); q.ball(0, .46, .94, .12, .11, .16, SK, SK, 10, 7); for (const s of [-1, 1]) { q.ball(s * .08, .52, 1.02, .02, .025, .02, DK, DK, 6, 4); for (const o of [.42, -.42]) q.ball(s * .48, .12, o, .16, .12, .2, SK, SK, 9, 5); }
}
/** The seat of Gaura and Gauri where the lanes meet: a plastered platform, four posts, a roof with flowers, small lamps on the steps. */
function chowk(S, p, sg) {
  const w = 8, d = 7.4, f = lot(S, p, w, d, 2.6); if (!f) return null; const q = new MB(), B = q.box.bind(q), PL = rgb('#c98d62'), lamps = [], at = (u, y, o) => { const [x, z] = f.at(u, o); return [x, y, z]; };
  B(0, 0, -3.6, 8, .3, 7.2, PL); B(0, .3, -3.6, 6.8, .3, 6, WT); B(0, .6, -3.6, 5.6, .3, 4.8, PL); B(0, .9, -4, 4.4, .35, 2.4, WT); B(0, 1.06, -2.79, 4.42, .12, .03, RED);
  // white patterns of rice flour on the edges
  for (let i = 0; i < 13; i++) { q.ball(-3.6 + i * .6, .15, .005, .09, .09, .015, WT, WT, 7, 4); q.ball(-3 + i * .5, .45, -.6, .08, .08, .015, RED, RED, 7, 4); q.ball(-2.4 + i * .4, .75, -1.2, .07, .07, .015, WT, WT, 7, 4); }
  for (const s of [-1, 1]) for (const o of [-1.7, -5.6]) { q.cyl(s * 2.5, .9, o, .11, 3, YEL, 8); for (let i = 0; i < 5; i++) q.cyl(s * 2.5, 1.1 + i * .6, o, .125, .16, i % 2 ? GRN : RED, 8); S.W.solid(...f.at(s * 2.5, o), .3); } B(0, 3.9, -3.65, 5.8, .18, 4.7, RED); for (let i = 0; i < 4; i++) B(0, 4.08 + i * .3, -3.65, 5.8 - i * 1.4, .3, 4.7 - i * 1.15, i % 2 ? rgb('#d9b45a') : rgb('#c79a3e'), 0, .8, .8); q.ball(0, 5.42, -3.65, .2, .24, .2, GOLD, GOLD, 10, 6);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const t = i / 8, g = Math.sin(t * Math.PI) * .32, u = -2.5 + 5 * t, o = -1.7 - 3.9 * t; q.ball(...(j < 2 ? [u, 3.75 - g, j ? -1.58 : -5.7] : [j > 2 ? 2.6 : -2.6, 3.75 - g, o]), .075, .075, .075, i % 2 ? SAF : YEL, SAF, 6, 4); } for (let i = 0; i < 11; i++) for (let k = 0; k < 3; k++) q.rod([-2.6 + i * .52, 3.9, -1.32], [-2.66 + i * .52 + k * .06, 3.5, -1.3], .016, rgb('#d9b45a'), .03, 4);
  for (const [s, k] of [[-1, 0], [1, 1]]) { const m = new MB(); if (k) { tortoise(m); murti(m, .66, rgb('#c4242f'), SKIN, 1); } else { put(nandi(), m, 0, 0, 0, 0, .72); murti(m, .74, rgb('#e8b06a'), rgb('#7fa3c4'), 0); } put(m, q, s * 1.02, 1.25, -4, 0, 1.18); }
  for (const s of [-1, 1]) { q.cyl(s * 2.05, 1.25, -3.1, .13, .26, MUD, 9, 'y', .2); q.ball(s * 2.05, 1.62, -3.1, .13, .15, .13, rgb('#7a5a34'), WD, 8, 6); for (let i = 0; i < 5; i++) q.rod([s * 2.05, 1.5, -3.1], [s * 2.05 + Math.sin(i * 1.26) * .28, 1.78, -3.1 + Math.cos(i * 1.26) * .28], .035, GRN, .01, 4); }
  for (let i = 0; i < 9; i++) lamps.push([-3.4 + i * .85, .3, -.28]); for (let i = 0; i < 7; i++) lamps.push([-2.7 + i * .9, .6, -.88]); for (let i = 0; i < 5; i++) lamps.push([-1.6 + i * .8, 1.25, -2.95]); for (const [u, y, o] of lamps) q.cyl(u, y, o, .05, .05, MUD, 8, 'y', .085); put(q, S.m, ...at(0, 0, 0), f.a);
  f.box(0, 3.95, -1.2, 6, 1.05, .12, DK); f.pic(0, 4.02, -1.12, 5.8, .9, sg); for (const u of [-3, -1, 1, 3]) for (const o of [-1.4, -3.6, -5.8]) S.W.solid(...f.at(u, o), 1.15);
  f.man(-3.3, 1.4, 1, '#c4242f', 2.8); f.man(-2.5, 1.7, 2, '#e8b53a', 3.1); f.man(3, 1.5, 2, '#2f8f7a', 3.3); f.man(3.7, 1.1, 0, '#f0ece0', -2.4); { const [x, z] = f.at(3.7, 1.75); S.m.cyl(x, .75, z, .2, .42, WD, 10); S.m.cyl(x, 1.17, z, .21, .03, WT, 10); }
  return { f, p, lamps: lamps.map(([u, y, o]) => at(u, y + .1, o)), mid: f.at(0, 1.2) };
}

/** A truck being loaded with red bricks, nose towards the road. */
function truck(f, u, o) {
  const C = rgb('#d9822b'); f.box(u, .55, o, 2.3, .25, 7.4, DK); f.box(u, .8, o + 2.8, 2.3, 1.9, 1.7, C); f.box(u, 1.65, o + 3.67, 2, .85, .05, rgb('#5b7f9c')); f.box(u, .8, o - 1, 2.4, .9, 5.4, rgb('#2f6fae')); f.box(u, 1.7, o - 1.4, 2.1, .55, 4.2, BRICK[0]); f.box(u, 2.7, o + 2.8, 1.6, .28, .3, YEL);
  for (const e of [-1, 1]) for (const v of [2.6, -1.4, -2.7]) { f.box(u + e * 1.05, .05, o + v, .3, .95, .55, DK); f.box(u + e * 1.05, .25, o + v, .32, .55, .95, DK); } for (const v of [2.4, 0, -2.4]) f.solid(u, o + v, 1.4);
}
/** The kiln: a long oval of bricks with the chimney in its middle, green bricks drying in rows, red ones stacked, the moulding floor in front. */
function kiln(S, p, sg) {
  const W0 = 58, D0 = 46, f = S.plot(p, W0, D0, 5, true); if (!f) return null; const W = S.W, m = S.m, at = f.at, n = LITE.v ? 10 : 18; f.solid = (u, o, r) => W.solid(...at(u, o), r); const xyz = (u, y, o) => { const [x, z] = at(u, o); return [x, y, z]; }; f.box(0, 0, -D0 / 2, W0, .035, D0, rgb('#b98a63'));
  // the oval, its earth cover, the fire holes on top and the chimney
  { const KU = 7, KO = -31, L = 16, r = 7.4; f.box(KU, 0, KO, L, 2.3, r * 2, BRICK[2], 0, 1, .94); f.box(KU, 2.3, KO, L, .25, r * 1.86, MUD); for (const s of [-1, 1]) { const [x, , z] = xyz(KU + s * L / 2, 0, KO); m.cyl(x, 0, z, r, 2.3, BRICK[2], n, 'y', r * .94); m.cyl(x, 2.3, z, r * .93, .25, MUD, n); W.solid(x, z, r + .1); } W.solid(...at(KU, KO), r + .1); W.solid(...at(KU - 4, KO), r); W.solid(...at(KU + 4, KO), r);
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { f.box(KU - 7 + i * 1.75, .1, KO + s * (r + .02), 1.1, 1.5, .3, i % 4 === 1 ? COAL : BRICK[i % 3]); const [x, , z] = xyz(KU - 7 + i * 1.75, 0, KO + s * 4.6); m.cyl(x, 2.55, z, .2, .14, ST, 8); } const [cx, , cz] = xyz(KU, 0, KO); f.box(KU, 2.5, KO, 4.4, 1.6, 4.4, BRICK[0]); m.cyl(cx, 4, cz, 1.55, 21, BRICK[1], n, 'y', .95); for (const [y, r1] of [[8, 1.5], [14, 1.33], [20, 1.16], [24.4, 1.08]]) m.cyl(cx, y, cz, r1, .35, y > 24 ? WT : BRICK[2], n); f.kiln = [cx, 25, cz]; }
  // rows of green bricks drying, each a low wall with gaps for the wind
  const stack = (u, o, len, rows, cs, deep = .46) => { const s = LITE.v ? .9 : .5; for (let j = 0; j < rows; j++) for (let i = 0; i < len / s; i++) f.box(u - len / 2 + (i + .5) * s, j * .2, o + (j % 2 ? .03 : -.03), s * .84, .17, deep, cs[(i * 3 + j) % cs.length]); for (let i = .5; i < len; i += 1.2) W.solid(...at(u - len / 2 + i, o), .5); };
  for (let i = 0; i < 5; i++) stack(-18.5, -20.5 - i * 4.4, 15, 4, [DRY, mul(DRY, .92), WET]); for (const [u, o, l, r] of [[22.5, -8, 7, 7], [22.5, -9.1, 7, 6], [22.5, -11.6, 7, 7], [22.5, -15.4, 7, 5]]) stack(u, o, l, r, BRICK, .9);
  // coal and husk for the fire, clay pit with water, sand
  for (const [u, o, r, h, c] of [[24.5, -33, 2.8, 2, COAL], [-25, -11, 2.4, 1.6, WET], [-20.4, -13.6, 1.5, .8, rgb('#d9c08a')]]) { const [x, , z] = xyz(u, 0, o); m.cyl(x, 0, z, r, h, c, n, 'y', .3); W.solid(x, z, r * .9); } { const [x, , z] = xyz(-25.4, 0, -5.4); m.cyl(x, .02, z, 2.5, .05, rgb('#7d6a52'), n); m.cyl(x, .05, z, 1.8, .03, rgb('#8fa7ae'), n); for (let i = 0; i < 14; i++) m.ball(x + Math.sin(i * .449) * 2.6, .1, z + Math.cos(i * .449) * 2.6, .5, .28, .5, MUD, WET, 6, 4); } for (const u of [-14, -13.2]) { const [x, , z] = xyz(u, 0, -12.8); m.cyl(x, 0, z, .32, .9, rgb('#2f6fae'), 10); W.solid(x, z, .4); }
  // finished bricks on the moulding floor beside the player's row
  for (let j = 0; j < 4; j++) for (let i = 0; i < (LITE.v ? 9 : 18); i++) f.box(-9.8 + i * .46, .035, -13 - j * .75, .36, .13, .19, (i + j) % 5 ? WET : DRY); const row = (u, y, o) => xyz(-6 + u, y + .035, -7 + o); f.box(-6, .036, -7.4, 5.6, .012, 3.2, rgb('#cdb48e'));
  f.box(13, 0, -5.4, 6, 2.7, 4, BRICK[1]); f.box(13, 2.7, -5, 7.2, .14, 5.8, ST); f.box(11.6, .1, -3.36, 1, 2, .08, WD); f.box(14.4, 1, -3.36, 1.5, 1, .06, DK); for (const u of [11.5, 14.5]) W.solid(...at(u, -5.4), 2);
  for (const s of [-1, 1]) { f.box(s * 4.2, 0, .3, .7, 4.4, .7, BRICK[0]); W.solid(...at(s * 4.2, .3), .5); } f.box(0, 3.7, .74, 9.6, 1.25, .2, DK); f.pic(0, 3.8, .86, 9.2, 1.05, sg);
  [[-3.2, -13.8, 0, '#e8b53a', -1.4], [-11, -14.4, 2, '#c04a8a', 1.2], [-20.5, -9.6, 0, '#3f8f5f', -1.3], [-11.4, -24, 2, '#e8842b', -1.6], [18, -10.4, 0, '#8fb7d6', 1.5], [13.2, -1.6, 0, '#f0ece0', .2], [17.8, -22, 0, '#d9482b', .9]].forEach((q) => f.man(...q)); f.car('tractor', 14.6, -14, 1.2); truck(f, 22.4, -21); for (const u of [-18, 0, 18]) for (const o of [-6, -20, -36]) W.open.push([...at(u, o), 13]); return { f, p, row, top: f.kiln, mid: at(-6, -5.2) };
}

const PINK = rgb('#ee6fa8'), P2 = rgb('#d94f8e'), P3 = rgb('#f7a8cb'), GL = rgb('#5b7f9c'), GD = rgb('#3c5a76'), FL = 3.5, TOP = 32 * FL;
/** Kuldeep Tower: 34 floors in pink with a glass lift in front and a deck on the roof. Wholly imagined. */
function tower(S, p, sg) {
  const f = S.plot(p, 30, 26, 9, true); if (!f) return null; const W = S.W, m = S.m, O = -13, B = f.box; B(0, 0, -11, 30, .06, 34, rgb('#c9c2ba')); for (let i = -3; i <= 3; i++) B(i * 4.2, .06, 1.4, .08, .02, 8.4, P2);
  B(0, 0, O, 25, .5, 21, WT); B(0, .5, O, 24, 5, 20, GL); for (let i = 0; i <= 8; i++) for (const s of [-1, 1]) B(-12 + i * 3, .5, O + s * 10, .5, 5, .5, PINK); for (let i = 0; i <= 6; i++) for (const s of [-1, 1]) B(s * 12, .5, O - 10 + i * 3.33, .5, 5, .5, PINK); B(0, 5.5, O, 25.4, .9, 21.4, PINK); B(0, 6.4, O, 24.6, .3, 20.6, WT);
  // floors: a band of glass and a pink edge, narrower from the 21st up
  for (let i = 2; i < 32; i++) { const hi = i > 20, w = hi ? 13.6 : 17.6, d = hi ? 11.6 : 15, y = i * FL; B(0, y, O, w, FL - .8, d, i % 2 ? GL : GD); B(0, y + FL - .8, O, w + .8, .8, d + .8, i % 5 ? PINK : P3); if (!LITE.v || i % 2) for (let k = 0; k < 3; k++) { const s = (i * 7 + k * 5) % 9 - 4; if (Math.abs(s) > 1) for (const e of [1, -1]) S.g.box(...((c) => [c[0], y + .5, c[1]])(f.at(s * w / 10, O + e * (d / 2 + .02))), w / 14, 1.5, .05, rgb('#fff0c4'), f.a); } }
  for (const [y0, h, w, d] of [[7, 14 * FL + 21, 17.6, 15], [21 * FL, 11 * FL, 13.6, 11.6]]) { for (const s of [-1, 1]) for (const e of [-1, 1]) B(s * (w / 2 + .1), y0, O + e * (d / 2 + .1), 1.5, h, 1.5, P2); for (const u of [-w / 4, w / 4]) for (const e of [-1, 1]) B(u, y0, O + e * (d / 2 + .25), .5, h, .5, P3); for (const e of [-1, 1]) B(e * (w / 2 + .25), y0, O, .5, h, .7, P3); } B(0, 21 * FL - .2, O, 19.4, 1.1, 16.8, WT);
  // the glass lift shaft in front, the deck, the crown and the needle
  for (const s of [-1, 1]) B(s * 1.5, 0, O + 8.9, .22, TOP + 1, .22, WT); for (let i = 2; i <= 32; i += LITE.v ? 4 : 2) B(0, i * FL, O + 8.9, 3.2, .16, .3, WT); B(0, TOP, O, 16.6, .5, 15, WT); for (const s of [-1, 1]) { B(0, TOP + .5, O + s * 7.3, 16.4, 1, .1, P3); B(s * 8.1, TOP + .5, O, .1, 1, 14.6, P3); } B(0, TOP + .5, O, 6.4, 7, 5.4, PINK, 0, .8, .8); B(0, TOP + 7.5, O, 6, .4, 5, WT); { const [x, z] = f.at(0, O); m.cyl(x, TOP + 7.9, z, .42, 14, P3, 9, 'y', .06); S.g.ball(x, TOP + 22, z, .4, .4, .4, RED, RED, 8, 6); }
  // the name: over the door and high up, front and back
  B(0, 4.3, -2.4, 9.4, .3, 2.6, PINK); f.pic(0, 4.65, -1.05, 9, 1.5, sg); B(0, 4.6, -1.2, 9.3, 1.6, .2, P2); for (const e of [1, -1]) { const [x, z] = f.at(0, O + e * 6.5), Y = TOP - 7.4; S.m.box(x, Y - .15, z, 11.6, 3.5, .5, P2, f.a); const [X, Z] = f.at(0, O + e * 6.82); S.pic(X, Y, Z, 11.2, 3.2, f.a + (e > 0 ? 0 : Math.PI), sg); } B(0, .5, -2.9, 3.4, 3.2, .1, GD); B(0, .5, -2.84, .08, 3.2, .06, WT);
  for (const s of [-1, 1]) for (const o of [-1, 4]) { const [x, z] = f.at(s * 9, o); m.cyl(x, .06, z, 1.1, .6, P3, 12); m.ball(x, 1.2, z, .95, .85, .95, rgb('#7fae4a'), rgb('#4a7a2a'), 9, 6); W.solid(x, z, 1.1); } for (const u of [-9.5, -4.8, 0, 4.8, 9.5]) for (const o of [-6, -10, -15, -20]) W.solid(...f.at(u, o), 2.7); f.man(-3.4, 1.6, 1, '#2f6fae', .4); f.man(3, 2.4, 0, '#f2b91d', -.5); f.man(5.4, .6, 2, '#2f8f7a', .2); W.open.push([...f.at(0, -11), 24], [...f.at(0, 5), 12]);
  const [px, pz] = f.at(0, 0); Object.assign(p, { x: px, z: pz }); return { f, p, mid: f.at(0, 1.5), lift: f.at(0, O + 10.2), O };
}

/** What moves at the three places and what a player can do there. The same calls as Jubilee, so that main.js needs one path for both. */
export class Gaon {
  constructor(W, scene) {
    const J = W.sites.gaon; this.W = W; this.on = ''; this.show = 0; this.village = 1; if (!J) return; this.J = { ...J, A: 0 }; this.g = new THREE.Group(); scene.add(this.g); const o = this.o = new THREE.Object3D(), G = this.spots = [['gaura', J.gaura], ['kiln', J.kiln], ['tower', J.tower]].filter((q) => q[1]); this.set(G[0][1]);
    const N = J.gaura ? J.gaura.lamps.length : 0; { const m = new MB(); m.cyl(0, 0, 0, .035, .05, rgb('#ffb02e'), 6, 'y', .045); m.cyl(0, .05, 0, .045, .16, rgb('#ffe08a'), 6, 'y', .004); this.fl = new THREE.InstancedMesh(m.geo(), new THREE.MeshBasicMaterial({ vertexColors: true }), Math.max(1, N)); this.fl.frustumCulled = false; this.fl.count = 0; this.g.add(this.fl); } this.lit = 0;
    { const m = new MB(); m.box(0, 0, 0, .36, .13, .19, WET); this.br = new THREE.InstancedMesh(m.geo(), W.plain, 40); this.br.frustumCulled = false; this.br.count = 0; this.g.add(this.br); const k = new MB(); for (const s of [-1, 1]) { k.box(0, 0, s * .13, .5, .15, .05, WD); k.box(s * .215, 0, 0, .05, .15, .3, WD); k.box(s * .32, .06, 0, .2, .05, .07, WD); } this.mould = new THREE.Mesh(k.geo(), W.plain); this.mould.visible = false; this.g.add(this.mould); const t = new MB(); t.box(0, 0, 0, .42, .012, .25, YEL); this.goal = new THREE.Mesh(t.geo(), W.plain); this.goal.visible = false; this.g.add(this.goal); }
    this.smoke = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshLambertMaterial({ color: '#b9b2ab', transparent: true, opacity: .32, depthWrite: false }), 12); this.smoke.frustumCulled = false; this.g.add(this.smoke); o.rotation.order = 'YXZ'; this.t = this.n0 = 0;
  }
  set(s) { this.at = s; this.road = { x: s.p.rx, z: s.p.rz, e: s.p.e, dx: s.p.dx, dz: s.p.dz }; if (this.J) this.J.A = s.f.a; }
  /** Which of the three is within reach. */
  close(P) { if (!this.J) return ''; for (const [k, s] of this.spots) if (Math.hypot(P.x - s.mid[0], P.z - s.mid[1]) < (k === 'gaura' ? 9 : 13)) return k; return ''; }
  /** Where a game is played, before the player is taken there. */
  goto(k) { this.set(k === 'lift' ? this.J.tower : this.J.kiln); }
  start(k) { this.on = this.was = k; this.t = this.n0 = this.i = this.w = 0; this.br.count = k === 'eenta' ? 0 : this.br.count; this.sit(); }
  stop() { if (!this.J) return; this.on = ''; this.mould.visible = this.goal.visible = false; }
  out() { return this.was === 'lift' ? this.J.tower.f.at(0, 2) : this.J.kiln.f.at(-6, -4); }
  spot(i) { return [-1.75 + (i % 8) * .5, -.05 - (i >> 3) * .48]; }
  sit() {
    if (this.on === 'eenta') { [this.px, , this.pz] = this.J.kiln.row(0, 0, 1.9); this.py = 0; this.ph = this.J.A + Math.PI; }
    else { const t = this.t, up = cl(t / 11, 0, 1), dn = cl((t - 26) / 7, 0, 1), e = (k) => k * k * (3 - 2 * k); this.high = TOP * (e(up) - e(dn)); [this.px, this.pz] = this.J.tower.lift; this.py = this.high; this.ph = this.J.A; }
  }
  /** Where the mould is now, to the left or right of the marked spot. */
  get off() { return Math.sin(this.w) * .62; }
  tap() {
    if (this.on !== 'eenta' || this.wait > 0 || this.i >= 32) return 0; const d = this.off, [u, o] = this.spot(this.i), ok = Math.abs(d) < .1, q = this.o; q.position.set(...this.J.kiln.row(u + (ok ? 0 : cl(d, -.4, .4)), 0, o)); q.rotation.set(0, this.J.A + (ok ? 0 : d * 1.6), 0); q.scale.set(1, ok ? 1 : .55, ok ? 1 : 1.2); q.updateMatrix(); this.br.setMatrixAt(this.i, q.matrix); this.i++; this.br.count = this.i; this.br.instanceMatrix.needsUpdate = true; if (ok) this.n0++; this.wait = .34; return ok ? 1 : 0;
  }
  step(dt) { this.t += dt; if (this.on === 'eenta') { this.wait = Math.max(0, (this.wait || 0) - dt); if (!this.wait) this.w += dt * (2.3 + this.i * .07); return this.t >= MOULD_S || this.i >= 32 && !this.wait; } this.sit(); return this.t >= LIFT_S; }
  /** Good bricks, or the height of the lift in metres. */
  get score() { return this.on === 'lift' ? Math.round(this.high) : this.n0; }
  /** Lights the lamps of the chowk one after another. */
  play() { this.show = 60; this.lit = 0; }
  update(dt, P, time, snd) {
    const J = this.J; if (!J) return; const near = !!this.on || Math.hypot(P.x - this.spots[0][1].mid[0], P.z - this.spots[0][1].mid[1]) < 900; this.g.visible = near; if (!near) return; const o = this.o, N = J.gaura ? J.gaura.lamps.length : 0, night = U.night.value > .35;
    if (this.show > 0) { this.show -= dt; const b = this.lit | 0; this.lit = Math.min(N, this.lit + dt * 5); if ((this.lit | 0) > b) { const f = 523 * 2 ** ([0, 2, 4, 7, 9][b % 5] / 12); snd.tone(f, .3, .07, 'triangle', f); } } else this.lit = night ? N : Math.max(0, this.lit - dt * 6);
    this.fl.count = this.lit | 0; for (let i = 0; i < this.fl.count; i++) { o.position.set(...J.gaura.lamps[i]); o.rotation.set(0, 0, 0); o.scale.set(1, 1 + Math.sin(time * 9 + i * 2.3) * .18, 1); o.updateMatrix(); this.fl.setMatrixAt(i, o.matrix); } this.fl.instanceMatrix.needsUpdate = true;
    if (J.kiln) for (let i = 0; i < 12; i++) { const f = (time * .07 + i / 12) % 1, [x, y, z] = J.kiln.top, s = (.9 + f * 4.6) * Math.min(1, (1 - f) * 3); o.position.set(x + f * 16 + Math.sin(i * 2 + time * .3) * f * 2, y + f * 15, z + f * 7); o.rotation.set(0, i, 0); o.scale.setScalar(Math.max(.001, s)); o.updateMatrix(); this.smoke.setMatrixAt(i, o.matrix); } this.smoke.instanceMatrix.needsUpdate = true;
    if (this.on === 'eenta') { const full = this.i >= 32, [u, v] = this.spot(Math.min(31, this.i)), drop = this.wait > .17 ? 0 : 1; this.mould.visible = this.goal.visible = !full; this.goal.position.set(...J.kiln.row(u, .01, v)); this.goal.rotation.y = this.mould.rotation.y = J.A; this.mould.position.set(...J.kiln.row(u + this.off, .3 * drop, v)); }
  }
  camera(cam, look) {
    const tall = cam.aspect < .8, eenta = this.on === 'eenta', f = eenta ? tall ? 74 : 54 : tall ? 78 : 66; if (Math.abs(cam.fov - f) > .1) { cam.fov = f; cam.updateProjectionMatrix(); }
    if (eenta) { const r = this.J.kiln.row, v = (this.i >> 3) * -.48, c = tall ? this.spot(Math.min(31, this.i))[0] : 0; this.cu = (this.cu ?? c) + (c - (this.cu ?? c)) * .12; const u = this.cu; cam.position.set(...r(u, tall ? 2.9 : 2.1, 2.3 + v * .5)); cam.lookAt(...r(u, 0, (tall ? -.1 : -.7) + v * .5)); return; }
    const t = this.t, turn = t > 11 && t < 26 ? (t - 11) / 15 * 6.2832 : 0, T = this.J.tower, k = cl((t - 11) / 1.5, 0, 1) * cl((26 - t) / 1.5, 0, 1), h = this.J.A + turn + look, [ux, uz] = T.f.at(0, T.O), R = 7.2, dx = Math.sin(this.J.A + turn) * R, dz = Math.cos(this.J.A + turn) * R, x = this.px + (ux + dx - this.px) * k, z = this.pz + (uz + dz - this.pz) * k, y = this.high + 1.6 + k * 1.2; cam.position.set(x, y, z); cam.lookAt(x + Math.sin(h) * 10, y - 1 - 2.2 * (this.high / TOP), z + Math.cos(h) * 10);
  }
}
