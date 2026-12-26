// A minute in a swan boat: steer over the lake and pick lotus flowers.
import * as THREE from 'three';
import { MB, rgb } from './geo.js';
import { swan } from './parks.js';

export const BOAT_S = 60;
const N = 16, SPAN = 80;

function lotus() {
  const m = new MB(), L = rgb('#4f8a3c'), P1 = rgb('#f08ab4'), P2 = rgb('#fbe3ec'), Y = rgb('#f2c14e'); m.cyl(0, .02, 0, 1, .04, L, 12, 'y', .96, rgb('#5f9d48')); m.cyl(.95, .015, .55, .6, .04, L, 10, 'y', .57, rgb('#548f40'));
  for (const [n, r, y, k, o] of [[8, .34, .16, .46, 0], [6, .19, .26, .5, .4]]) for (let i = 0; i < n; i++) { const a = i / n * 6.283 + o, s = Math.sin(a), c = Math.cos(a); m.rod([s * .06, .06, c * .06], [s * r, y + .1, c * r], .13, P2, .11, 5); m.rod([s * r, y + .1, c * r], [s * (r + .1), y + k * .62, c * (r + .1)], .11, P1, .012, 5); } m.ball(0, .3, 0, .11, .12, .11, Y, Y, 7, 5); return m.geo();
}

export class Boat {
  constructor(W, scene) { this.W = W; this.scene = scene; this.on = false; }
  /** Puts the player on the water of the lake next to (x, z). False when there is none. */
  start(x, z) {
    const W = this.W, b = W.sites.lakes.close(x, z); if (!b) return false; if (!this.m) { this.m = new THREE.Mesh(swan(), W.plain); this.f = new THREE.InstancedMesh(lotus(), W.plain, N); this.f.frustumCulled = false; this.scene.add(this.m, this.f); this.o = new THREE.Object3D(); }
    this.b = b; W.sites.lakes.mine = b; const n = W.nearest(b.x, b.z, 200, 5) || W.nearest(b.x, b.z, 500) || W.nearest(b.x, b.z, 3000); this.road = { id: null, x: n.x, z: n.z, e: n.e, dx: n.dx, dz: n.dz }; this.x = b.x; this.z = b.z; this.h = Math.atan2(b.x - n.x, b.z - n.z); this.v = 0; this.t = 0; this.at = []; for (let i = 0; i < N; i++) this.at.push(this.spot(i < 3 ? 9 + i * 9 : 0)); this.on = this.m.visible = this.f.visible = true; this.draw(); return true;
  }
  open(x, z, r) { for (let k = 0; k < 8; k++) if (!this.W.inWater(x + Math.sin(k * .785) * r, z + Math.cos(k * .785) * r)) return false; return !this.W.hit(x, z, r); }
  spot(d) { for (let i = 0; i < 60; i++) { const a = d ? this.h + (Math.random() - .5) * (.5 + i * .1) : Math.random() * 6.283, r = d || 14 + Math.random() * (SPAN - 14), x = (d ? this.x : this.b.x) + Math.sin(a) * r, z = (d ? this.z : this.b.z) + Math.cos(a) * r; if (Math.hypot(x - this.x, z - this.z) > 8 && this.open(x, z, 4) && !this.at.some((q) => Math.hypot(q[0] - x, q[1] - z) < 5)) return [x, z, Math.random() * 6]; } return [this.b.x, this.b.z, 0]; }
  stop() { if (!this.on) return; this.on = this.m.visible = this.f.visible = false; this.W.sites.lakes.mine = null; }
  /** Returns 'pick' or 'bump' when that happens. */
  step(dt, inp) {
    let r = ''; this.t += dt; const g = inp.gas - inp.brake * .6; this.v += (g * 3.4 - this.v * (.42 + inp.hand * 1.2)) * dt; this.h += inp.steer * (.55 + Math.min(1, Math.abs(this.v) / 3) * .75) * dt; const x = this.x + Math.sin(this.h) * this.v * dt, z = this.z + Math.cos(this.h) * this.v * dt; if (this.open(x, z, 1.7)) { this.x = x; this.z = z; } else { if (Math.abs(this.v) > 1.2) r = 'bump'; this.v *= -.4; }
    this.at.forEach((q, i) => { if (Math.hypot(q[0] - this.x, q[1] - this.z) < 2.1) { this.at[i] = this.spot(0); r = 'pick'; } }); this.draw(); return r;
  }
  draw() {
    const m = this.m, t = this.t; m.position.set(this.x, .1 + Math.sin(t * 1.6) * .04, this.z); m.rotation.set(Math.sin(t * 1.2) * .02 - this.v * .006, this.h, Math.sin(t * .9) * .03); this.at.forEach(([x, z, a], i) => { const o = this.o; o.position.set(x, .06 + Math.sin(t * 1.4 + a) * .02, z); o.rotation.y = a; o.scale.setScalar(1.25); o.updateMatrix(); this.f.setMatrixAt(i, o.matrix); }); this.f.instanceMatrix.needsUpdate = true;
  }
  camera(cam, dt, look) {
    const tall = cam.aspect < .8, d = tall ? 11 : 8.5, a = this.h + look, k = dt > .5 ? 1 : Math.min(1, dt * 3.2); this.a = this.a === undefined || dt > .5 ? a : this.a + Math.atan2(Math.sin(a - this.a), Math.cos(a - this.a)) * k; cam.position.set(this.x - Math.sin(this.a) * d, tall ? 5 : 4, this.z - Math.cos(this.a) * d); cam.lookAt(this.x + Math.sin(this.a) * 6, 1, this.z + Math.cos(this.a) * 6);
  }
}
