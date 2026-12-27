// Balloons on a board at the fair: tap them before they go away. Twenty seconds.
import * as THREE from 'three';
import { MB, rgb } from './geo.js';
import { Land } from './land.js';

export const POP_S = 20;
const NX = 4, NY = 4, N = NX * NY, STEP = .86, BU = 1, BO = -31.6, Y0 = 1.05, COL = ['#e5352b', '#2f7fd6', '#38a852', '#d8409a', '#f08a2a'].map((c) => new THREE.Color(c)), GOLD = new THREE.Color('#ffd21f');

/** The board itself, part of the fair ground. f is the frame of the fair. */
export function board(S, f) {
  const B = rgb('#1f4f7a'), R = rgb('#c8321f'), Y = rgb('#f2b91d'); f.box(BU, .5, BO - .3, 3.9, 3.8, .12, B); for (const s of [-1, 1]) { f.box(BU + s * 2, 0, BO - .28, .18, 4.7, .24, R); S.W.solid(...f.at(BU + s * 1.6, BO - .3), .6); } S.W.solid(...f.at(BU, BO - .3), .8); f.box(BU, 4.3, BO - .28, 4.2, .4, .3, Y); f.box(BU, .3, BO - .2, 4.2, .24, .4, R); for (let i = 0; i < 9; i++) f.box(BU - 1.8 + i * .45, 4.38, BO - .1, .2, .24, .06, i % 2 ? R : rgb('#f7f2e4'));
}
function balloon() { const m = new MB(), W = rgb('#ffffff'); m.ball(0, 0, 0, .29, .34, .29, W, W, 12, 9); m.cyl(0, -.4, 0, .05, .08, W, 6, 'y', .02); return m.geo(); }

export class Pop {
  constructor(W, scene, fair) { this.W = W; this.scene = scene; this.f = fair.f; this.road = fair.road; this.on = false; this.v = new THREE.Vector3(); }
  start() {
    if (!this.m) { this.m = new THREE.InstancedMesh(balloon(), this.W.plain, N); this.m.frustumCulled = false; for (let i = 0; i < N; i++) this.m.setColorAt(i, COL[0]); this.scene.add(this.m); this.o = new THREE.Object3D(); }
    this.on = this.m.visible = true; this.s = Array.from({ length: N }, () => ({ t: 0, life: 0, pop: 0, gold: false })); this.t = this.next = 0; [this.x, this.z] = this.f.at(BU, BO + 5.5);
  }
  stop() { if (this.on) this.on = this.m.visible = false; }
  spot(i) { const [x, z] = this.f.at(BU + (i % NX - (NX - 1) / 2) * STEP, BO); return [x, Y0 + (i / NX | 0) * STEP, z]; }
  /** Balloons come up faster towards the end. */
  step(dt, run) {
    if (run) { this.t += dt; this.next -= dt; if (this.next <= 0) { const q = this.s.map((s, i) => i).filter((i) => !(this.s[i].life > 0) && !(this.s[i].pop > 0)); if (q.length > 6) { const i = q[Math.random() * q.length | 0], s = this.s[i]; s.t = 0; s.life = s.max = 1.9 - this.t / POP_S * .8; s.gold = Math.random() < .14; if (s.gold) s.life = s.max = 1; this.m.setColorAt(i, s.gold ? GOLD : COL[Math.random() * COL.length | 0]); this.m.instanceColor.needsUpdate = true; } this.next = .34 - this.t / POP_S * .14; } }
    this.s.forEach((s, i) => { s.t += dt; if (s.life > 0) s.life -= dt; if (s.pop > 0) s.pop -= dt; const o = this.o, k = s.pop > 0 ? 1 + (.16 - s.pop) * 5 : s.life > 0 ? Math.min(1, s.t * 7, s.life * 7) : 0; o.position.set(...this.spot(i)); o.position.y += Math.sin(s.t * 5 + i) * .025; o.scale.set(k, s.pop > 0 ? k * .25 : k, k); o.rotation.y = this.f.a; o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); }); this.m.instanceMatrix.needsUpdate = true;
  }
  /** A tap at (x, y) on a picture w by h: points for the balloon hit, or 0. */
  tap(cam, x, y, w, h) {
    let b = -1, bd = 1e9; const px = (p) => { this.v.set(...p); this.v.y += Land.now?.up(p[0], p[2]) || 0; this.v.project(cam); return [(this.v.x + 1) / 2 * w, (1 - this.v.y) / 2 * h]; }, a = px(this.spot(0)), c = px(this.spot(1)), r = Math.max(24, Math.hypot(a[0] - c[0], a[1] - c[1]) * .56); this.s.forEach((s, i) => { if (!(s.life > 0)) return; const q = px(this.spot(i)), d = Math.hypot(q[0] - x, q[1] - y); if (d < bd) { bd = d; b = i; } }); if (b < 0 || bd > r) return 0; const s = this.s[b]; s.life = 0; s.pop = .16; return s.gold ? 3 : 1;
  }
  /** On an upright phone the board sits low, clear of the buttons and near the thumbs. */
  camera(cam) { const tall = cam.aspect < .8, d = tall ? 7.2 : 5.2, y = tall ? 3.6 : 2.5, [x, z] = this.f.at(BU, BO + d), [X, Z] = this.f.at(BU, BO); cam.position.set(x, y, z); cam.lookAt(X, y, Z); }
}
