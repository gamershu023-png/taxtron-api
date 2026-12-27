// By boat to the foot of Chitrakote Falls: out from the jetty, against the stream, into the spray and back. People really go out there in
// boats; the jetty, the boat, the people in it and the stream are made up. The falls themselves are not touched.
import * as THREE from 'three';
import { LITE, MB, rgb } from './geo.js';
import { person } from './models.js';
import { Boat } from './boat.js';

export const WET_S = 10;
const WOOD = rgb('#8a6a48'), WOOD2 = rgb('#735639'), BLUE = rgb('#2c6e9b'), WH = rgb('#f1efe6'), JACK = rgb('#f07a1c'), DK = rgb('#3a2c22'), SK = rgb('#8a5a3c'), RED = rgb('#c5342b'), YEL = rgb('#f5b81c');
/** Jetty: from the bank to its end, [across, along] as seen from the lip. */
const FROM = [-77, 101], TO = [-55, 92], cl = (v, a, b) => Math.max(a, Math.min(b, v));

function hull() {
  const m = new MB(); m.loft([[-3.1, [[0, .16], [.72, .22], [.86, .74]]], [-1.6, [[0, -.12], [.95, 0], [1.14, .68]]], [1, [[0, -.12], [.95, 0], [1.12, .7]]], [2.6, [[0, .08], [.5, .2], [.74, .86]]], [3.5, [[0, .62], [.06, .7], [.12, 1.12]]]], BLUE); m.box(0, .5, -.4, 1.62, .08, 4.8, WOOD2);
  for (const s of [-1, 1]) { m.rod([s * .86, .78, -3.05], [s * 1.14, .72, -1.6], .055, WH, .055, 5); m.rod([s * 1.14, .72, -1.6], [s * 1.12, .74, 1], .055, WH, .055, 5); m.rod([s * 1.12, .74, 1], [s * .74, .9, 2.6], .055, WH, .055, 5); m.rod([s * .74, .9, 2.6], [s * .1, 1.14, 3.5], .055, WH, .045, 5); m.cyl(s * 1.12, .7, -.35, .035, .22, DK, 5); }
  for (const z of [-2.3, -.9, .7, 1.9]) m.box(0, .72, z, z > 1.5 ? 1.3 : 1.9, .07, .42, WOOD);
  const V = [[-.42, .8, 1.9, rgb('#e9e2d0')], [.42, .8, 1.9, rgb('#7b2d5e')], [0, .8, -2.3, rgb('#2f6d4a')]]; for (const [x, y, z, c] of V) { person(m, x, y, z, c, {}); m.ball(x, y + .3, z, .2, .23, .165, JACK, JACK, 9, 6); } person(m, 0, .8, -.9, rgb('#e8dcc0'), { legs: false }); m.ball(0, 1.62, -.9, .15, .08, .15, RED, RED, 8, 5); return m.geo();
}
function oar(s) { const m = new MB(); m.rod([-s * .72, .16, 0], [s * 1.9, -.5, 0], .032, WOOD, .032, 6); m.rod([s * 1.7, -.45, 0], [s * 2.5, -.66, 0], .1, WH, .13, 6); return m.geo(); }

export class FallBoat extends Boat {
  constructor(W, scene) {
    super(W, scene); this.F = W.falls?.find((f) => f.id === 'ckchitra'); const F = this.F; if (!F) return; const m = new MB(), A = F.at(...FROM), B = F.at(...TO), l = Math.hypot(B[0] - A[0], B[1] - A[1]), h = Math.atan2(B[0] - A[0], B[1] - A[1]), s = Math.sin(h), c = Math.cos(h); this.jet = [A, B, h];
    const up = (d) => .04 + .5 * Math.min(1, d / 5); for (let d = 0, i = 0; d < l; d += .72, i++) m.box(A[0] + s * d, up(d), A[1] + c * d, 2.3, .09, .66, i % 3 ? WOOD : WOOD2, h);
    for (let d = 2; d < l; d += 3.4) for (const e of [-1, 1]) { const x = A[0] + s * d + c * e * 1.1, z = A[1] + c * d - s * e * 1.1; m.cyl(x, -1.6, z, .1, d > l - 4 ? 3.9 : 1.7 + up(d), DK, 6); if (d > l - 4) m.cyl(x, 2.2, z, .13, .12, RED, 6); }
    for (const e of [0, 1]) { const q = l - 5 - e * 7, x = A[0] + s * q + c * 3.1, z = A[1] + c * q - s * 3.1, L = MB.prototype.loft; const b = new MB(); L.call(b, [[-2.6, [[0, .1], [.6, .18], [.74, .62]]], [.6, [[0, -.12], [.84, 0], [1, .6]]], [2.9, [[0, .5], [.05, .58], [.1, .95]]]], e ? RED : YEL); b.box(0, .5, -.4, 1.4, .06, 3.6, WOOD2); this.moor(m, b, x, .02, z, h + .06 * (e ? 1 : -1)); }
    this.pier = new THREE.Mesh(m.geo(), W.plain); this.pier.castShadow = !LITE.v; scene.add(this.pier);
  }
  /** A second builder, turned and put into the first one. */
  moor(m, b, x, y, z, h) { const s = Math.sin(h), c = Math.cos(h), n = m.p.length / 3; for (let i = 0; i < b.p.length; i += 3) { const X = b.p[i], Z = b.p[i + 2], NX = b.n[i], NZ = b.n[i + 2]; m.p.push(x + c * X + s * Z, y + b.p[i + 1], z - s * X + c * Z); m.n.push(c * NX + s * NZ, b.n[i + 1], -s * NX + c * NZ); } for (const v of b.c) m.c.push(v); for (const i of b.i) m.i.push(n + i); }
  /** Is the player on foot or in a vehicle near the jetty? */
  close(P) { const j = this.jet; return !!j && Math.min(Math.hypot(P.x - j[0][0], P.z - j[0][1]), Math.hypot(P.x - j[1][0], P.z - j[1][1])) < 46; }
  start() {
    const W = this.W, F = this.F; if (!F) return false; if (!this.m) { this.m = new THREE.Mesh(hull(), W.plain); this.oars = [-1, 1].map((s) => { const o = new THREE.Mesh(oar(s), W.plain); this.scene.add(o); return o; }); this.scene.add(this.m); }
    const [A, B] = this.jet, n = W.nearest(A[0], A[1], 200, 5) || W.nearest(A[0], A[1], 900); this.road = { id: null, x: n.x, z: n.z, e: n.e, dx: n.dx, dz: n.dz }; const p = F.at(TO[0] + 5, TO[1] - 1), q = F.at(0, -20); this.x = p[0]; this.z = p[1]; this.h = Math.atan2(q[0] - p[0], q[1] - p[1]); this.v = this.t = this.wet = this.fog = this.beat = 0; this.a = undefined; this.on = this.m.visible = true; for (const o of this.oars) o.visible = true; this.draw(); return true;
  }
  stop() { if (!this.on) return; this.on = this.m.visible = false; for (const o of this.oars) o.visible = false; }
  /** Metres to the falling water, and to the end of the jetty. */
  far(x = this.x, z = this.z) { const [u, o] = this.F.uv(x, z), a = Math.abs(u) - this.F.w / 2; return Math.max(-this.F.up(u, o), a); }
  home() { const [, B] = this.jet; return Math.hypot(this.x - B[0], this.z - B[1]); }
  open(x, z) { const [u, o] = this.F.uv(x, z); if (this.far(x, z) < 7 || o > 128 || Math.abs(u) > this.F.w / 2 + 6) return false; for (let k = 0; k < 8; k++) if (!this.W.inWater(x + Math.sin(k * .785) * 2.6, z + Math.cos(k * .785) * 2.6)) return false; return true; }
  /** Returns 'bump', 'wet' while the boat is in the spray, or 'stroke' when the oars go in. */
  step(dt, inp) {
    const F = this.F; let r = ''; this.t += dt; const g = inp.gas - inp.brake * .6; this.v += (g * 4.6 - this.v * (.62 + inp.hand * 1.2)) * dt; this.h += inp.steer * (.5 + Math.min(1, Math.abs(this.v) / 3) * .6) * dt;
    const D = this.far(), k = Math.exp(-Math.max(0, D - 7) / 17), push = 4.7 * k + .35, sway = Math.sin(this.t * .7) * 1.2 * k, dx = F.s * push + F.c * sway, dz = F.c * push - F.s * sway; for (const [vx, vz] of [[Math.sin(this.h) * this.v, Math.cos(this.h) * this.v], [dx, dz]]) { const x = this.x + vx * dt, z = this.z + vz * dt; if (this.open(x, z)) { this.x = x; this.z = z; } else if (vx !== dx) { if (Math.abs(this.v) > 1.4) r = 'bump'; this.v *= -.3; } }
    const was = this.beat; this.beat += dt * (Math.abs(g) > .1 ? 4.2 : 1.1); if (Math.abs(g) > .1 && Math.floor(this.beat / 6.283) !== Math.floor(was / 6.283)) r ||= 'stroke'; this.k = k; this.fog += (cl((30 - D) / 18, 0, 1) - this.fog) * Math.min(1, dt * 1.4); if (D < 22) { this.wet += dt; r ||= 'wet'; } this.draw(); return r;
  }
  draw() {
    const t = this.t, k = this.k || 0, m = this.m; m.position.set(this.x, .02 + Math.sin(t * 1.5) * (.05 + k * .16), this.z); m.rotation.set(Math.sin(t * 1.9) * (.02 + k * .09), this.h, Math.sin(t * 1.3 + 1) * (.025 + k * .08)); const c = Math.cos(this.h), s = Math.sin(this.h);
    this.oars.forEach((o, i) => { const e = i ? 1 : -1, b = this.beat; o.position.set(this.x + c * e * 1.12 + s * -.35, m.position.y + .92, this.z - s * e * 1.12 + c * -.35); o.rotation.set(0, this.h + e * Math.cos(b) * .55, e * (Math.sin(b) * .16 + .02), 'YXZ'); });
  }
  camera(cam, dt, look) {
    const tall = cam.aspect < .8, d = tall ? 13 : 10, a = this.h + look, e = dt > .5 ? 1 : Math.min(1, dt * 2.6), k = this.k || 0; this.a = this.a === undefined || dt > .5 ? a : this.a + Math.atan2(Math.sin(a - this.a), Math.cos(a - this.a)) * e; cam.position.set(this.x - Math.sin(this.a) * d, (tall ? 5 : 4) + Math.sin(this.t * 9) * .03 * k, this.z - Math.cos(this.a) * d); cam.lookAt(this.x + Math.sin(this.a) * 9, 1.8 + k * 3.5, this.z + Math.cos(this.a) * 9);
  }
}
