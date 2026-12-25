// A made-up winter fair: a giant wheel you can ride, a merry-go-round, stalls and strings of lights.
import * as THREE from 'three';
import { board } from './balloons.js';
import { Dance } from './nacha.js';
import { MB, U, rgb, rng } from './geo.js';

const N = 12, R = 10, HUB = 12, SPEED = .23, W0 = 40, D0 = 34, WU = -9, WO = -23, CU = 11, CO = -22;
const COL = ['#d8322a', '#f2b91d', '#2f6fae', '#2f8a4a', '#c23a8a', '#ee7a1f'].map(rgb), WT = rgb('#f7f2e4'), ST = rgb('#c9cdd0'), DK = rgb('#2a2d32'), WOOD = rgb('#8a5a34'), GOLD = rgb('#d9a62e'), SAND = rgb('#c9ab7c');
export const RIDE_S = Math.PI * 2 / SPEED;

/** Everything that stands still. Returns the frame of the ground. */
export function fairGround(S, p, sign) {
  const f = S.plot(p, W0, D0, 9, true), W = S.W, m = S.m, bulbs = new MB(), r = rng(11); f.box(0, 0, -D0 / 2, W0, .05, D0, SAND);
  const solid = (u, o, k) => { const [x, z] = f.at(u, o); W.solid(x, z, k); }, bx = (u, y, o, w, h, d, c, q = 0, ...t) => { const [x, z] = f.at(u, o); m.box(x, y, z, w, h, d, c, f.a + q, ...t); }, rod = (a, b, k, c) => { const [x, z] = f.at(a[0], a[2]), [X, Z] = f.at(b[0], b[2]); m.rod([x, a[1], z], [X, b[1], Z], k, c); }, bulb = (u, y, o, c, k = .11) => { const [x, z] = f.at(u, o); bulbs.box(x, y, z, k, k, k, c, .7); };
  /** A sagging string of coloured lamps. */
  const string = (a, b, sag) => { const n = Math.round(Math.hypot(a[0] - b[0], a[2] - b[2]) / .9); let q = a; for (let i = 1; i <= n; i++) { const t = i / n, c = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]; if (i % 3 === 0 || i === n) { rod(q, c, .018, DK); q = c; } if (i < n) bulb(c[0], c[1] - .14, c[2], COL[i % 6]); } };
  // gate
  for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) bx(s * 5, i * .9, 1, .9, .9, .9, i % 2 ? COL[0] : WT); bx(s * 5, 5.4, 1, 1.2, .3, 1.2, GOLD); const [x, z] = f.at(s * 5, 1); m.ball(x, 6.1, z, .45, .5, .45, GOLD, GOLD, 9, 6); solid(s * 5, 1, .7); } bx(0, 4.4, 1, 9.2, 1.25, .4, COL[4]); f.pic(0, 4.65, 1.23, 8.6, .72, sign); for (let i = 0; i < 24; i++) for (const y of [4.38, 5.62]) bulb(-4.5 + i * 9 / 23, y, 1.25, i % 2 ? COL[1] : WT, .13);
  // fence with cloth
  for (const s of [-1, 1]) { for (let u = 6.5; u < W0 / 2; u += 2.7) { const w = Math.min(2.7, W0 / 2 - u); bx(s * (u + w / 2), 0, .6, w, 1.15, .06, COL[Math.round(u / 2.7) % 6]); solid(s * (u + w / 2), .6, .7); } for (let o = -1; o > -D0; o -= 2.7) { bx(s * W0 / 2, 0, o - .8, .06, 1.15, 2.7, COL[Math.round(-o / 2.7) % 6]); solid(s * W0 / 2, o - .8, .8); } } for (let u = -W0 / 2 + 1.35; u < W0 / 2; u += 2.7) { bx(u, 0, -D0, 2.7, 1.15, .06, COL[Math.abs(Math.round(u / 2.7)) % 6]); solid(u, -D0, .8); }
  // poles and strings of lights
  for (const s of [-1, 1]) for (const o of [-2, -12]) { rod([s * 18.6, 0, o], [s * 18.6, 6, o], .07, DK); string([s * 18.6, 6, o], [2.5, 5.4, o - 1], 1); } for (const o of [-3, -13]) { rod([2.5, 0, o], [2.5, 5.5, o], .08, DK); solid(2.5, o, .2); } string([2.5, 5.4, -3], [2.5, 5.4, -13], .8);
  // stalls down both sides, looking inwards
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const u = s * 17, o = -3.4 - i * 4, q = -s * Math.PI / 2, c = COL[(i + (s > 0 ? 3 : 0)) % 6]; bx(u, 0, o, 3.2, 2.4, .08, WOOD, q); bx(u + s * 1.3, 0, o, 3.4, 2.5, .1, c, q); bx(u - s * .9, 0, o, 3.2, .95, .7, c, q); bx(u - s * .9, .95, o, 3.4, .08, .9, WT, q); for (const k of [-1.6, 1.6]) rod([u - s * 1.3, 0, o + k], [u - s * 1.3, 2.5, o + k], .05, WT);
    for (let k = 0; k < 7; k++) { const z = o - 1.65 + (k + .5) * 3.3 / 7, a = f.at(u + s * 1.4, z - .236), b = f.at(u + s * 1.4, z + .236), d = f.at(u - s * 1.7, z + .236), e = f.at(u - s * 1.7, z - .236), C = k % 2 ? WT : c, Q = [[a[0], 3, a[1]], [b[0], 3, b[1]], [d[0], 2.45, d[1]], [e[0], 2.45, e[1]]]; m.quad(...Q, C); m.quad(...Q.reverse(), C); }
    for (let k = 0; k < 14; k++) { const [x, z] = f.at(u - s * (.7 + (k % 2) * .4), o - 1.4 + (k >> 1) * .46), C = COL[(k * 5 + i) % 6]; if (i === 0) m.ball(x, 1.12, z, .13, .1, .13, C, C, 6, 4); else if (i === 1) m.cyl(x, 1.03, z, .1, .1 + (k % 3) * .1, C, 7); else m.box(x, 1.03, z, .24, .2, .2, C, f.a + k); } bulb(u - s * .4, 2.3, o, WT, .2); solid(u, o - 1, 1.5); solid(u, o + 1, 1.5);
  }
  board(S, f); Dance.build(S, f);
  // balloon seller
  { const [x, z] = f.at(4, -5.5); m.rod([x, 0, z], [x, 2.7, z], .03, WOOD); for (let i = 0; i < 13; i++) { const t = i * 2.4, k = .16 + (i % 3) * .17; m.ball(x + Math.sin(t) * k, 2.1 + (i % 5) * .22, z + Math.cos(t) * k, .15, .18, .15, COL[i % 6], COL[i % 6], 7, 5); } }
  // legs of the wheel
  for (const e of [-1.7, 1.7]) { for (const s of [-1, 1]) { rod([WU + s * 6, 0, WO + e * 1.3], [WU, HUB, WO + e], .2, ST); solid(WU + s * 6, WO + e * 1.3, .5); } rod([WU - 3.4, 5.2, WO + e * 1.13], [WU + 3.4, 5.2, WO + e * 1.13], .1, ST); } bx(WU, 0, WO, 4.4, .5, 3.4, DK); bx(WU, .5, WO, 4.5, .06, 3.5, COL[1]); for (let i = 0; i < 4; i++) solid(WU - 7.5 + i * 5, WO, 2.2);
  { const [x, z] = f.at(CU, CO); m.cyl(x, .02, z, 5.6, .3, COL[0], 28, 'y', 5.4, WOOD); W.solid(x, z, 5.6); }
  [[1.6, -4.4, 1, '#c04a8a', 0], [4.7, -5.6, 0, '#f0ece0', .4], [-14.6, -3.4, 2, '#2f6fae', -1.5], [-14.4, -7.6, 1, '#e8b53a', -1.4], [14.6, -3.6, 0, '#3f8f5f', 1.5], [14.4, -11.4, 1, '#d9482b', 1.6], [-7, -13.4, 0, '#d9482b', 3], [-8.4, -13, 1, '#8a4fc0', 3.1], [-10, -13.6, 2, '#e8b53a', 2.9], [9.4, -14.2, 1, '#2f6fae', 3], [12, -14.6, 0, '#e0861c', 3.2], [2.4, -9.6, 2, '#c04a8a', 1], [-3, -8.2, 0, '#2f8a4a', -2], [1, 4, 1, '#d9482b', 3.1]].forEach(([u, o, k, c, h]) => f.man(u, o, k, c, h));
  for (let o = 0; o > -D0; o -= 12) for (const u of [-13, 0, 13]) W.open.push([...f.at(u, o - 4), 12]); for (let i = 0; i < 6; i++) f.car('bike', -8 - i * 1.3, 4.5, Math.PI + .1); for (let i = 0; i < 3; i++) f.car('auto', 9 + i * 2.6, 5, Math.PI);
  return { f, bulbs };
}

function wheel() {
  const m = new MB(), l = new MB(); for (const e of [-1.05, 1.05]) { const K = 36, P = (i, r) => [Math.sin(i / K * 6.28319) * r, Math.cos(i / K * 6.28319) * r, e]; for (let i = 0; i < K; i++) { m.rod(P(i, R), P(i + 1, R), .09, COL[(i / 3 | 0) % 6], .09, 5); if (i % 2) m.rod(P(i, R * .62), P(i + 2, R * .62), .05, ST, .05, 4); const [x, y] = P(i, R + .02); l.box(x, y - .09, e * 1.12, .2, .2, .2, COL[(i + 2) % 6]); } for (let i = 0; i < N; i++) { const [x, y] = P(i * 3, R); m.rod([0, 0, e * 1.3], [x, y, e], .06, WT, .06, 4); for (const t of [.25, .4, .55, .7, .85]) l.box(x * t, y * t - .06, e * 1.2, .14, .14, .14, t > .5 ? COL[i % 6] : WT); } }
  for (let i = 0; i < N; i++) { const a = i / N * 6.28319; m.rod([Math.sin(a) * R, Math.cos(a) * R, -1.05], [Math.sin(a) * R, Math.cos(a) * R, 1.05], .06, DK, .06, 5); } m.rod([0, 0, -2], [0, 0, 2], .32, GOLD, .32, 10); return [m.geo(), l.geo()];
}
/** One cabin, hung from its axle at the origin. White takes the colour of the instance. */
function cabin() { const m = new MB(), P = rgb('#ffffff'); m.tube([[-2.05, .5, .5, 0, 0, P], [-1.95, .8, .72, 0, 0, P], [-1.35, .9, .82, 0, 0, P], [-1.28, .92, .84, 0, 0, WT]], 12); m.box(0, -1.9, 0, 1.2, .06, 1.1, WOOD); m.box(0, -1.62, -.5, 1.2, .08, .4, WOOD); for (const s of [-1, 1]) m.rod([s * .8, -1.3, 0], [s * .72, -.5, 0], .035, ST); m.cyl(0, -.55, 0, 1.05, .36, P, 12, 'y', .12); m.rod([0, -.25, 0], [0, .05, 0], .08, DK); return m.geo(); }
function carousel() {
  const m = new MB(), n = 16, T = 6.28319; m.cyl(0, .32, 0, 5.2, .1, WOOD, 28); m.cyl(0, .4, 0, .7, 3.6, WT, 12); for (let i = 0; i < 8; i++) { const a = i / 8 * T; m.box(Math.sin(a) * .72, .6, Math.cos(a) * .72, .3, 3, .06, COL[i % 6], a); }
  for (let i = 0; i < n; i++) { const a = i / n * T, b = (i + 1) / n * T, p = [Math.sin(a) * 5.5, 3.7, Math.cos(a) * 5.5], q = [Math.sin(b) * 5.5, 3.7, Math.cos(b) * 5.5], c = i % 2 ? WT : COL[0], t = [0, 5.4, 0], d = (v) => [v[0], 3.25, v[2]]; m.quad(p, q, t, t, c); m.quad(q, p, [0, 3.9, 0], [0, 3.9, 0], GOLD); m.quad(d(p), d(q), q, p, i % 2 ? COL[1] : COL[2]); m.quad(d(q), d(p), p, q, i % 2 ? COL[1] : COL[2]); } m.ball(0, 5.6, 0, .28, .34, .28, GOLD, GOLD, 8, 6);
  for (let i = 0; i < 8; i++) { const a = i / 8 * T, S = Math.sin(a), C = Math.cos(a), y = 1.25 + (i % 2) * .3, at = (u, v, w) => [S * (3.9 + u) + C * w, y + v, C * (3.9 + u) - S * w], c = i % 2 ? WT : rgb('#5a3a28'), k = COL[(i * 5 + 1) % 6]; m.rod([S * 3.9, .4, C * 3.9], [S * 3.9, 3.8, C * 3.9], .04, GOLD); m.rod(at(0, 0, -.45), at(0, .05, .42), .24, c, .25, 8); m.rod(at(0, .1, .42), at(0, .62, .72), .16, c, .11, 7); m.rod(at(0, .62, .68), at(0, .46, 1.02), .11, c, .07, 6); m.rod(at(0, .2, .3), at(0, .74, .62), .06, k); m.rod(at(0, 0, -.6), at(0, -.35, -.85), .07, k, .03); m.rod(at(0, .16, -.2), at(0, .17, .16), .27, k, .27, 8); for (const [u, w, z] of [[.13, .4, .75], [-.13, .4, .6], [.13, -.45, -.7], [-.13, -.45, -.55]]) m.rod(at(u, -.1, w), at(u, -.72, z), .07, c, .045, 5); }
  return m.geo();
}

export class Fair {
  constructor(W, scene) {
    const g = W.sites.fair; this.W = W; this.f = g.f; this.a = 0; this.on = false; const [x, z] = g.f.at(WU, WO), [cx, cz] = g.f.at(CU, CO); this.x = x; this.z = z; this.lamp = new THREE.MeshBasicMaterial({ vertexColors: true }); const [w, l] = wheel();
    this.g = new THREE.Group(); this.g.visible = false; scene.add(this.g); const mesh = (q, mt) => { const o = new THREE.Mesh(q, mt); this.g.add(o); return o; }; this.w = mesh(w, W.plain); this.w.position.set(x, HUB, z); this.w.rotation.order = 'YXZ'; this.w.castShadow = true; this.l = new THREE.Mesh(l, this.lamp); this.w.add(this.l); mesh(g.bulbs.geo(), this.lamp);
    this.c = new THREE.InstancedMesh(cabin(), W.plain, N); this.c.frustumCulled = false; this.c.castShadow = true; this.g.add(this.c); for (let i = 0; i < N; i++) this.c.setColorAt(i, new THREE.Color(['#e23a30', '#f2b91d', '#3a7fc4', '#38a05a', '#d0468f', '#f08a2a'][i % 6])); this.r = mesh(carousel(), W.plain); this.r.position.set(cx, .02, cz); this.r.castShadow = true; this.o = new THREE.Object3D(); { const m = new MB(), C = rgb('#5e1614'), G = rgb('#7a5a18'); m.tube([[-1.5, .8, .8, 0, 0, C], [-.86, .98, .98, 0, 0, C], [-.8, 1, 1, 0, 0, G], [-.76, .96, .96, 0, 0, G], [-.8, .92, .92, 0, 0, G], [-1.5, .75, .75, 0, 0, C]], 24); this.rail = mesh(m.geo(), W.plain); this.rail.visible = false; } this.road = W.nearest(...g.f.at(0, 9), 60, 5) || W.nearest(...g.f.at(0, 9), 200);
  }
  /** The middle of cabin i. */
  spot(i) { const t = this.a + i / N * 6.28319, u = Math.sin(t) * R, c = Math.cos(this.f.a), s = Math.sin(this.f.a); return [this.x + u * c, HUB - Math.cos(t) * R, this.z - u * s]; }
  close(P, r = 30) { const [x, z] = this.f.at(0, -8); return Math.min(Math.hypot(P.x - this.x, P.z - this.z), Math.hypot(P.x - x, P.z - z), Math.hypot(P.x - this.road.x, P.z - this.road.z)) < r; }
  start() { this.on = true; this.a = 0; this.t = 0; this.sw = 0; this.place(); }
  stop() { this.on = this.rail.visible = false; }
  place() { const [x, y, z] = this.spot(0); this.px = x; this.py = y - 1.9; this.pz = z; }
  /** True when the round is over. */
  step(dt) { this.t += dt; this.place(); return this.t >= RIDE_S; }
  update(dt, P) {
    const n = this.on || Math.hypot(P.x - this.x, P.z - this.z) < 520; this.g.visible = n; if (!n) return; this.a += dt * SPEED; this.lamp.color.setScalar(.75 + U.night.value * 1.1); this.w.rotation.set(0, this.f.a, this.a); this.r.rotation.y += dt * .7;
    for (let i = 0; i < N; i++) { const [x, y, z] = this.spot(i), o = this.o; o.position.set(x, y, z); o.rotation.set(0, this.f.a, Math.sin(this.a * 5 + i * 1.7) * .05); o.updateMatrix(); this.c.setMatrixAt(i, o.matrix); } this.c.instanceMatrix.needsUpdate = true; if (this.on) this.place();
  }
  /** The eye sits just in front of the rim, or the rim would cross the picture; a rail of the cabin goes round it. */
  camera(cam, look) { const A = this.f.a, h = A + look, x = this.px + Math.sin(A) * 1.9, y = this.py + 1.35, z = this.pz + Math.cos(A) * 1.9; cam.position.set(x, y, z); cam.lookAt(x + Math.sin(h) * 10, y - 1.7 - this.py * .07, z + Math.cos(h) * 10); this.rail.position.set(x, y, z); this.rail.rotation.y = A; this.rail.visible = true; }
}
