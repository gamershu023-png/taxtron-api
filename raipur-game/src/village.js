// What nearly every village here has: a panchayat house or a school, a water tower, a shrine under a big tree, a hand pump
// with a trough. The villages and their names are real; which of these stands where, and how it looks, is made up.
import { LITE, rgb } from './geo.js';
import { board } from './sirwe.js';

const CREAM = rgb('#f3e3bd'), PINKW = rgb('#e8b9a0'), BLUEW = rgb('#bcd6dc'), RED = rgb('#a8402f'), WHITE = rgb('#fbf7ee'), DARK = rgb('#2a2624'), GREY = rgb('#b9b4a8'), STONE = rgb('#9d968a'), BARK = rgb('#5d4632'), LEAF = rgb('#6f9440'), LEAF2 = rgb('#35501f'), SAFF = rgb('#f08a24'), TANK = rgb('#d8d2c4'), GREEN = rgb('#3f7a4a');

export function villages(S, list) {
  const W = S.W, m = S.m; if (!list.length) return; const sg = [S.sign('ग्राम पंचायत भवन', 'GRAM PANCHAYAT', '#1f5a3a', '#ffffff'), S.sign('शासकीय प्राथमिक शाला', 'PRIMARY SCHOOL', '#1c4f8c', '#fff3c4')];
  const near = (p, r, far) => { for (let i = 6; i < 900; i++) { const d = Math.sqrt(i) * 3.2, a = i * 2.4 + p.x, x = p.x + Math.sin(a) * d, z = p.z + Math.cos(a) * d; if (d > far) return null; if (W.free(x, z, r, r * .6 + 1) && !S.byRail(x, z, r + 4)) return [x, z]; } return null; };
  list.forEach((p, k) => {
    if (S.W.reg.board?.[0] === p.id) { const [, hi, en] = S.W.reg.board; board(S, p, S.sign(p.hi + ' गांव', p.en.toUpperCase() + ' VILLAGE', '#14407a', '#ffd84a'), S.sign(hi, en, '#14407a', '#ffffff')); house(S, p, 0, S.sign('ग्राम पंचायत ' + p.hi, 'GRAM PANCHAYAT ' + p.en.toUpperCase(), '#1f5a3a', '#ffffff')); house(S, p, 1, sg[1]); } else house(S, p, k, sg[k % 2]);
    { const t = near(p, 4.4, 95); if (t) tower(m, W, ...t, k); }
    { const t = near(p, 5, 95); if (t) shrine(m, W, ...t, p); }
  });
}
/** A long low house with a verandah, a flag pole and steps. */
function house(S, p, k, sign) {
  const w = 17, d = 7.4, f = S.plot(p, w, d, 7); if (!f) return; const c = [CREAM, PINKW, BLUEW][k % 3], t = k % 2 ? rgb('#1c4f8c') : RED;
  f.box(0, 0, -d / 2, w + .5, .55, d + .5, STONE); f.box(0, .55, -d / 2 - .9, w, 3.5, d - 1.8, c); f.box(0, .55, -d / 2 - .9, w + .04, .8, d - 1.76, t); f.box(0, 4.05, -d / 2, w + .9, .32, d + .9, GREY); f.box(0, 4.37, -d / 2, w + .7, .5, d + .7, c); f.box(0, 4.42, -d / 2, w + .1, .47, d + .1, GREY);
  for (let i = 0; i < 6; i++) f.box(-w / 2 + .4 + i * (w - .8) / 5, .55, -.25, .32, 3.5, .32, WHITE); for (const u of [-6, -2.4, 2.4, 6]) { f.box(u, .55, -1.78, 1.15, 2.25, .08, i4(u) ? GREEN : DARK); f.box(u + 1.75, 1.55, -1.78, 1, 1.1, .08, DARK); } f.box(0, .28, .55, 3, .28, .9, STONE); f.box(0, 0, 1.1, 3.4, .28, 1, STONE);
  f.pic(0, 4.35, .52, 8.4, .8, sign); { const [x, z] = f.at(-w / 2 - 1.6, 3); m0(S).cyl(x, 0, z, .7, .35, WHITE, 10); m0(S).cyl(x, .35, z, .05, 6.6, GREY, 6); const [X, Z] = f.at(-w / 2 - .95, 3); for (const [y, col] of [[6.55, rgb('#ff9933')], [6.3, WHITE], [6.05, rgb('#138808')]]) S.m.box(X, y, Z, 1.2, .25, .03, col, f.a); S.W.solid(x, z, .7); }
}
const i4 = (u) => Math.abs(u) > 4, m0 = (S) => S.m;
/** Overhead water tank on six legs, about 14 m tall. */
function tower(m, W, x, z, k) {
  const n = LITE.v ? 10 : 16, c = [TANK, rgb('#cfe0e4'), rgb('#ead9b0')][k % 3]; for (let i = 0; i < 6; i++) { const a = i * 1.047, X = x + Math.sin(a) * 2.5, Z = z + Math.cos(a) * 2.5; m.cyl(X, 0, Z, .24, 9.4, GREY, 6); } for (const y of [3, 6.2]) for (let i = 0; i < 6; i++) { const a = i * 1.047, b = a + 1.047; m.rod([x + Math.sin(a) * 2.5, y, z + Math.cos(a) * 2.5], [x + Math.sin(b) * 2.5, y, z + Math.cos(b) * 2.5], .13, GREY, .13, 5); }
  m.cyl(x, 0, z, .28, 9.6, rgb('#5f6a70'), 7); m.cyl(x, 9.2, z, 2.7, .9, c, n, 'y', 3.7); m.cyl(x, 10.1, z, 3.7, 2.7, c, n); m.cyl(x, 11, z, 3.74, .5, rgb('#2f74a8'), n); m.cyl(x, 12.8, z, 3.8, .9, c, n, 'y', .5); m.cyl(x, 13.6, z, .3, .5, c, 8); W.solid(x, z, 2.9);
}
/** A large peepal with a round seat of stone and red threads round the trunk. */
export function peepal(m, W, x, z) {
  const n = LITE.v ? 12 : 20; m.cyl(x, 0, z, 2.9, .5, STONE, n); m.cyl(x, .5, z, 2.7, .1, RED, n); m.cyl(x, .6, z, 2.45, .02, STONE, n); m.cyl(x, .55, z, .62, 4.4, BARK, 9, 'y', .36); m.cyl(x, 1.5, z, .6, .22, RED, 9); m.cyl(x, 1.9, z, .57, .1, SAFF, 9); for (const [e, f] of [[1.6, .4], [-1.5, -.6], [.2, 1.6]]) m.rod([x, 4.2, z], [x + e, 6, z + f], .2, BARK, .12, 5);
  for (const [u, y, o, r] of [[0, 7.6, 0, 2.9], [2.2, 6.4, .5, 2], [-2.1, 6.5, -.8, 2.1], [.3, 6.2, 2.3, 1.9], [-.4, 6.1, -2.4, 1.8]]) m.ball(x + u, y, z + o, r, r * .8, r, LEAF, LEAF2, LITE.v ? 7 : 10, LITE.v ? 5 : 7, .35); W.solid(x, z, 2.9);
}
/** A round platform with a peepal tree and a small white shrine; saffron flag. */
function shrine(m, W, x, z, p) {
  const n = LITE.v ? 10 : 16, a = Math.atan2(p.rx - x, p.rz - z), s = Math.sin(a), c = Math.cos(a); m.cyl(x, 0, z, 3.6, .55, STONE, n); m.cyl(x, .55, z, 3.35, .1, RED, n); m.cyl(x - s * .9, .6, z - c * .9, .5, 4.6, BARK, 8, 'y', .3); for (const [u, y, o, r] of [[0, 6.6, -.9, 2.9], [2, 5.6, -.2, 1.9], [-2, 5.7, -.6, 2], [.4, 5.4, -2.8, 1.9]]) m.ball(x + c * u + s * o, y, z - s * u + c * o, r, r * .78, r, LEAF, LEAF2, LITE.v ? 7 : 9, LITE.v ? 5 : 6, .35);
  const X = x + s * 1.5, Z = z + c * 1.5; m.box(X, .65, Z, 1.5, .3, 1.5, STONE, a); m.box(X, .95, Z, 1.2, 1.35, 1.2, WHITE, a); m.box(X + s * .61, .98, Z + c * .61, .55, .95, .04, DARK, a); m.ball(X + s * .62, 1.3, Z + c * .62, .16, .22, .06, SAFF, SAFF, 7, 5); m.box(X, 2.3, Z, 1.35, .14, 1.35, RED, a); m.box(X, 2.44, Z, 1.1, 1.3, 1.1, WHITE, a, .15, .15); m.cyl(X, 3.7, Z, .05, .3, rgb('#d9a62e'), 6); m.cyl(X + c * .8, .6, Z - s * .8, .035, 4, BARK, 5); m.box(X + c * .8 + .42, 4, Z - s * .8, .8, .5, .03, SAFF); W.solid(x, z, 3.6);
}
