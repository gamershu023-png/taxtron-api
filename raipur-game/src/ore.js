// Iron ore from the mines of Dalli Rajhara to the railway: a full truck, and lumps that fall off in a crash and in fast bends.
// The loading yard is made up: its spot, look and people are ours. That ore goes from here by rail to the steel plant at Bhilai is real.
import * as THREE from 'three';
import { LITE, MB, rgb, rng } from './geo.js';

export const TONS = 20;
const RED = ['#8c4128', '#a5553a', '#74341f', '#b0623f'].map(rgb), FLOOR = rgb('#b26a4a'), STEEL = rgb('#6f7478'), DARK = rgb('#33363a'), YEL = rgb('#e2a820'), WAG = rgb('#7a3a26'), WALL = rgb('#efe3c4'), ROOF = rgb('#8f979c'), WOOD = rgb('#7a5433'), PALE = rgb('#f4f1ea');
const cl = (v, a, b) => Math.max(a, Math.min(b, v));

/** The yard: heaps of ore, a belt up to the hopper, three open wagons on a siding, a weighbridge and an office. */
export function oreYard(S, p, sign) {
  const W0 = 40, D0 = 28, f = S.plot(p, W0, D0, 7, true), W = S.W, m = S.m, at = f.at, n = LITE.v ? 9 : 16; f.box(0, 0, -D0 / 2, W0, .04, D0, FLOOR);
  const heap = (u, o, r, h, c) => { const [x, z] = at(u, o); m.cyl(x, 0, z, r, h, RED[c], n, 'y', .3); m.cyl(x, 0, z, r * 1.12, h * .3, RED[(c + 2) % 4], n, 'y', r * .7); W.solid(x, z, r * .9); };
  heap(-14.5, -9, 4, 3.6, 0); heap(-14, -16.6, 3.2, 2.8, 1); heap(-7.4, -14.6, 2.8, 2.3, 3);
  // the siding with three open wagons, full of ore
  for (const e of [-.84, .84]) f.box(0, .1, -24.4 + e, W0 - 2, .14, .08, STEEL); for (let u = -18.4; u < 19; u += LITE.v ? 1.8 : .9) f.box(u, .04, -24.4, .24, .08, 2.6, WOOD);
  for (let i = 0; i < 3; i++) { const u = -12 + i * 12; f.box(u, .85, -24.4, 10.6, .3, 2.7, DARK); f.box(u, 1.15, -24.4, 10.4, 1.7, 2.9, WAG); for (let k = -4; k <= 4; k += 2) for (const e of [-1, 1]) f.box(u + k, 1.15, -24.4 + e * 1.48, .14, 1.7, .08, DARK); f.box(u, 2.85, -24.4, 9.8, .5, 2.4, RED[i], 0, .9, .5); for (const k of [-3.8, -2.4, 2.4, 3.8]) for (const e of [-.84, .84]) { const [x, y] = [u + k, .24]; f.box(x, y, -24.4 + e, .8, .66, .14, STEEL); } for (const k of [-4, 0, 4]) W.solid(...at(u + k, -24.4), 1.9); }
  // hopper over the middle wagon and the belt that feeds it
  for (const u of [-2, 2]) for (const o of [-27, -21.8]) f.box(u, 0, o, .4, 6.2, .4, STEEL); f.box(0, 5.4, -24.4, 4.6, 3, 5.6, YEL, 0, 1.12, 1.1); f.box(0, 8.4, -24.4, 5.4, .3, 6.4, ROOF); for (const u of [-2, 2]) W.solid(...at(u, -21.8), .4);
  { const P = (u, y, o) => { const [x, z] = at(u, o); return [x, y, z]; }; m.rod(P(-7.4, 1.4, -14.6), P(-.6, 8.2, -22.4), .6, DARK, .6, 6); m.rod(P(-7.4, 1.9, -14.6), P(-.6, 8.7, -22.4), .34, RED[1], .34, 5); m.rod(P(-4, 0, -18.5), P(-4, 4.8, -18.5), .16, STEEL); W.solid(...at(-4, -18.5), .4); }
  // weighbridge, office
  f.box(4.6, .04, -7.6, 4, .14, 9, STEEL); f.box(4.6, .18, -7.6, 3.4, .03, 8.6, DARK);
  f.box(14, 0, -13.4, 7.4, 3.2, 5.6, WALL); f.box(14, 0, -13.4, 7.5, .6, 5.7, WAG); f.box(14, 3.2, -13, 8.4, .18, 7, ROOF); f.box(12.6, .1, -10.55, 1.1, 2.1, .08, WOOD); f.box(15.4, 1, -10.55, 2, 1.2, .08, STEEL); for (const u of [11.8, 14, 16.2]) W.solid(...at(u, -13.4), 2.7);
  // way in
  for (const s of [-1, 1]) { f.box(s * 4.4, 0, .4, .34, 5, .34, WAG); W.solid(...at(s * 4.4, .4), .28); } f.box(0, 3.7, .4, 8.8, 1.2, .14, WAG); f.pic(0, 3.92, .48, 8.4, .76, sign);
  [[8.4, -6.4, 0, '#e8b53a', -1.4], [8.6, -9.2, 0, '#f0ece0', -1.7], [-9.6, -8.4, 0, '#e8751a', 1.2], [-2.6, -18.6, 0, '#e8b53a', 2.6], [10.6, -8.6, 1, '#3f8f5f', -2.2], [15.4, -8.4, 0, '#8fb7d6', .4]].forEach((q) => f.man(...q)); for (const [u, o] of [[8.4, -6.4], [8.6, -9.2], [-9.6, -8.4], [-2.6, -18.6]]) { const [x, z] = at(u, o); if (!LITE.v) m.ball(x, 1.76, z, .16, .11, .18, u < 0 ? YEL : PALE, u < 0 ? YEL : PALE, 8, 5); }
  for (const u of [-12, 0, 12]) for (const o of [-4, -14, -23]) W.open.push([...at(u, o), 11]); return f;
}

/** The ore on the player's truck, one lump for each tonne. */
export class Ore {
  constructor(W, scene) { this.W = W; this.scene = scene; this.on = false; this.n = 0; this.max = TONS; }
  build() {
    this.g = new THREE.Group(); const m = new MB(); m.box(0, 2.16, -.95, 2.12, .1, 5.3, RED[2]); this.g.add(new THREE.Mesh(m.geo(), this.W.plain));
    const k = new MB(); k.ball(0, 0, 0, .5, .34, .46, RED[0], RED[2], 5, 4, .5, rng(5)); k.ball(.3, -.08, .2, .3, .26, .3, RED[1], RED[2], 5, 3, .5, rng(6)); this.s = new THREE.InstancedMesh(k.geo(), this.W.plain, TONS); this.s.castShadow = true; this.s.frustumCulled = false; const o = new THREE.Object3D();
    for (let i = 0; i < TONS; i++) { const low = i < 12, q = low ? i : i - 12, c = q % 2 ? .5 : -.5; o.position.set(low ? c : c * .7, low ? 2.38 : 2.86, (low ? -3.2 : -2.5) + (q >> 1) * (low ? .9 : 1.02)); o.rotation.set(i * 1.7, i * 2.3, i * .9); o.scale.setScalar(.9 + (i * 7 % 5) * .06); o.updateMatrix(); this.s.setMatrixAt(i, o.matrix); } this.g.add(this.s); this.scene.add(this.g);
  }
  start(P) { if (!this.g) this.build(); this.on = this.g.visible = true; this.sway = 0; this.set(0); this.step(.001, P); }
  stop() { if (this.on) this.on = this.g.visible = false; }
  set(n) { this.n = cl(n, 0, TONS); this.s.count = this.n; }
  /** Keeps the load on the truck; returns true when a bend was so fast that a lump rolls off. */
  step(dt, P) {
    P.body.updateWorldMatrix(true, false); P.body.matrixWorld.decompose(this.g.position, this.g.quaternion, this.g.scale);
    const v = P.vx * Math.sin(P.h) + P.vz * Math.cos(P.h), pull = Math.abs(v * (P.yr || 0)); this.sway = Math.max(0, this.sway + (pull > 9.5 || (P.off && P.speed > 11) ? dt : -dt * 1.5)); if (this.sway > .7 && this.n) { this.sway = 0; return true; } return false;
  }
}
