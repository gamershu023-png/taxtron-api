// A made-up weekly market: vegetables in heaps on cloths under coloured tarpaulins.
import { LITE, rgb, rng } from './geo.js';

const W0 = 42, D0 = 26, TARP = ['#2f74c0', '#e8b22c', '#d5483a', '#3c9a5c', '#e07a2c', '#7a5ab0'].map(rgb), POLE = rgb('#a5814f'), MAT = ['#d9c39a', '#c46a4a', '#7fa0b8', '#e6dcc4'].map(rgb), BASKET = rgb('#a8763e'), EARTH = rgb('#b99a6d'), SACK = rgb('#cdb58a');
/** Name of the heap: colour, colour below, size of one piece, how flat it is. */
const VEG = [['#d23b2a', '#a82a20', .075, 1], ['#4e2a5e', '#3a1f48', .1, .8], ['#e6d9b4', '#c4a877', .085, .9], ['#4f8f36', '#376a26', .11, .5], ['#f0ede0', '#cfd8b0', .15, .9], ['#e8842a', '#b85e1c', .13, .7], ['#8cb84a', '#5f8a30', .12, .6], ['#b5542e', '#8a3c20', .07, 1], ['#f2c832', '#c99a1c', .08, .7]].map(([a, b, r, f]) => [rgb(a), rgb(b), r, f]);

export function haat(S, p, sign) {
  const f = S.plot(p, W0, D0, 7, true), W = S.W, m = S.m, R = rng(23), at = f.at; f.box(0, 0, -D0 / 2, W0, .04, D0, EARTH);
  const rod = (a, b, k, c) => { const [x, z] = at(a[0], a[2]), [X, Z] = at(b[0], b[2]); m.rod([x, a[1], z], [X, b[1], Z], k, c, k, 5); };
  /** A cone of round things. */
  const heap = (u, o, v, h) => { const [x, z] = at(u, o), [a, b, r, fl] = VEG[v]; m.cyl(x, .06, z, h, h * .55, b, LITE.v ? 6 : 9, 'y', h * .3); for (let i = 0; i < (LITE.v ? 4 : 6); i++) { const t = i * 2.4, k = h * (.95 - i * (LITE.v ? .24 : .15)), y = .1 + (1 - k / h) * h * .62; m.ball(x + Math.sin(t) * k, y, z + Math.cos(t) * k, r * 1.25, r * fl * 1.25, r * 1.25, a, b, 5, 3); } };
  /** One stall: cloth on the ground, heaps, baskets, scales and a tarpaulin on four sticks. s turns it round. */
  const stall = (u, o, s, i) => {
    f.box(u, .03, o, 3.8, .03, 2.1, MAT[i % 4]); for (let k = 0; k < 6; k++) heap(u - 1.35 + (k % 3) * 1.35, o + s * (.55 - (k > 2 ? .85 : 0)), (i * 2 + k) % 9, .34 + R() * .08);
    { const [x, z] = at(u + 1.55, o - s * 1.35); m.cyl(x, 0, z, .26, .34, BASKET, 9, 'y', .36); m.ball(x, .34, z, .3, .16, .3, VEG[(i + 3) % 9][0], VEG[(i + 3) % 9][1], 7, 4); const [X, Z] = at(u - 1.6, o - s * 1.4); m.ball(X, .3, Z, .32, .36, .3, SACK, SACK, 7, 5); W.solid(...at(u, o), 1.1); W.solid(...at(u + 1.2, o), .9); W.solid(...at(u - 1.2, o), .9); }
    const c = TARP[(i * 5 + 1) % 6], y0 = 2.15, y1 = 2.75, a = [-2.1, 2.1], q = (du, dz, y) => { const [x, z] = at(u + du, o + dz); return [x, y, z]; }; for (const d of a) { rod([u + d, 0, o + s * 1.4], [u + d, y0, o + s * 1.4], .035, POLE); rod([u + d, 0, o - s * 2], [u + d, y1, o - s * 2], .035, POLE); }
    for (let k = 0; k < 4; k++) { const e0 = -2.2 + k * 1.1, e1 = e0 + 1.1, sg = (e) => .16 * (1 - (e / 2.2) ** 2), P = [q(e0, s * 1.5, y0 - sg(e0)), q(e1, s * 1.5, y0 - sg(e1)), q(e1, -s * 2.1, y1 - sg(e1)), q(e0, -s * 2.1, y1 - sg(e0))]; m.quad(...P, c); m.quad(...P.slice().reverse(), c); }
    f.man(u + (i % 2 ? .3 : -.3), o - s * 1.55, i % 3, ['#e8b53a', '#c04a8a', '#2f6fae', '#f0ece0', '#3f8f5f'][i % 5], s > 0 ? 0 : Math.PI);
  };
  let i = 0; for (const [o, s] of [[-4.6, 1], [-12.4, -1], [-15.8, 1], [-23.2, -1]]) for (const u of [-15.6, -10.4, -5.2, 5.2, 10.4, 15.6]) stall(u, o, s, i++);
  // way in: two sticks and a cloth
  for (const s of [-1, 1]) { rod([s * 3.4, 0, .6], [s * 3.4, 4.3, .6], .08, POLE); W.solid(...at(s * 3.4, .6), .2); } f.box(0, 3.3, .6, 6.7, .95, .08, rgb('#1f6a4a')); f.pic(0, 3.52, .66, 6.4, .5, sign);
  // shoppers
  [[-1, -3, 1, '#d9482b', .4], [.8, -6.8, 0, '#2f6fae', 2], [-12.8, -8.4, 2, '#8a4fc0', 0], [-10, -8.8, 1, '#e8b53a', 3], [-6.4, -8.2, 0, '#f0ece0', .2], [5.8, -8.6, 2, '#c04a8a', 3.1], [9.6, -8.3, 0, '#3f8f5f', .1], [14.6, -8.7, 1, '#d9482b', 2.9], [-14, -19.3, 1, '#2f6fae', .2], [-8.2, -19.6, 0, '#e0861c', 3], [-4.4, -19.2, 2, '#1f8a8a', .1], [6.4, -19.5, 1, '#e8b53a', 3], [11.8, -19.3, 0, '#d9482b', .2], [1.2, -15, 2, '#c04a8a', 1.4], [-1.4, -21, 0, '#f0ece0', -1]].forEach(([u, o, k, c, h]) => f.man(u, o, k, c, h));
  for (let j = 0; j < 7; j++) f.car('bike', -6.5 - j * 1.4, 3.6, Math.PI + .1); f.car('auto', 8, 4.2, Math.PI); f.car('auto', 10.8, 4.2, Math.PI);
  for (let o = -3; o > -D0; o -= 10) for (const u of [-14, 0, 14]) W.open.push([...at(u, o), 11]); return f;
}
