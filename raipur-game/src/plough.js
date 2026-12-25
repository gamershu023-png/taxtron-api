// Ploughing: a tractor, one field of paddy stubble and 75 seconds.
import * as THREE from 'three';
import { MB, rgb } from './geo.js';

export const PLOUGH_S = 75;
const C = 1.5, NX = 17, NZ = 11, N = NX * NZ, SOIL = rgb('#5a3722'), RIDGE = rgb('#8a5a3a');

/** One ploughed square: five soil ridges side by side. */
function furrows() { const m = new MB(), w = C / 5; for (let i = 0; i < 5; i++) { const z = -C / 2 + i * w, h = C / 2 + .02; m.quad([-h, .1, z], [-h, .24, z + w / 2], [h, .24, z + w / 2], [h, .1, z], RIDGE); m.quad([-h, .24, z + w / 2], [-h, .1, z + w], [h, .1, z + w], [h, .24, z + w / 2], SOIL); } return m.geo(); }
/** The cultivator behind the tractor: a frame and two rows of tines. */
function tool() { const m = new MB(), B = rgb('#2f5f9a'), G = rgb('#8e9296'); m.box(0, .62, -1.95, 1.9, .09, .09, B); m.box(0, .62, -2.4, 1.9, .09, .09, B); for (const s of [-1, 1]) { m.box(s * .9, .62, -2.17, .09, .09, .5, B); m.rod([s * .3, .45, -1.55], [s * .3, .66, -1.95], .035, G); } m.rod([0, 1.0, -1.1], [0, 1.15, -1.95], .03, G); m.rod([-.3, .68, -1.95], [0, 1.15, -1.95], .03, B); m.rod([.3, .68, -1.95], [0, 1.15, -1.95], .03, B); for (let i = 0; i < 7; i++) { const x = -.84 + i * .28, z = i % 2 ? -1.95 : -2.4; m.rod([x, .6, z], [x, .32, z - .16], .03, G); m.rod([x, .32, z - .16], [x, .06, z + .06], .035, G, .015); } return m.geo(); }

export class Plough {
  constructor(W, scene) { this.W = W; this.scene = scene; this.on = false; }
  /** The nearest stubble field with nothing standing on it, among the squares that are loaded. */
  field(x, z, r) { let best = null; for (const c of this.W.chunks.values()) for (const f of c.plots || []) if (f[3]) { const d = Math.hypot(f[0] - x, f[1] - z); if (d < r) { r = d; best = f; } } return best; }
  start(f, P) {
    if (!this.m) { this.m = new THREE.InstancedMesh(furrows(), this.W.plain, N); this.m.frustumCulled = false; this.m.receiveShadow = true; this.scene.add(this.m); this.o = new THREE.Object3D(); }
    this.f = f; this.C = Math.cos(f[2]); this.S = Math.sin(f[2]); this.done = new Uint8Array(N); this.n = 0; this.m.count = 0; this.on = this.m.visible = true; const [x, z] = this.at(-NX * C / 2 + 1.2, -NZ * C / 2 + 1); P.put(x, z, f[2] + Math.PI / 2, 0); const t = new THREE.Mesh(tool(), this.W.plain); t.castShadow = true; P.body.add(t);
  }
  at(u, v) { return [this.f[0] + u * this.C + v * this.S, this.f[1] - u * this.S + v * this.C]; }
  stop() { if (this.on) this.on = this.m.visible = false; }
  get part() { return Math.round(this.n / N * 100); }
  /** Turns the soil under the tines; returns how many new squares were ploughed. */
  step(P) {
    const X = P.x - Math.sin(P.h) * 2.1 - this.f[0], Z = P.z - Math.cos(P.h) * 2.1 - this.f[1], u = X * this.C - Z * this.S, v = X * this.S + Z * this.C, i0 = u / C + NX / 2 - .5, j0 = v / C + NZ / 2 - .5; let k = 0;
    for (let i = Math.max(0, Math.floor(i0)); i <= Math.min(NX - 1, Math.ceil(i0)); i++) for (let j = Math.max(0, Math.floor(j0)); j <= Math.min(NZ - 1, Math.ceil(j0)); j++) { const q = j * NX + i; if (this.done[q] || Math.hypot(i - i0, j - j0) > .85) continue; this.done[q] = 1; k++; const [x, z] = this.at((i + .5 - NX / 2) * C, (j + .5 - NZ / 2) * C), o = this.o; o.position.set(x, 0, z); o.rotation.y = this.f[2]; o.updateMatrix(); this.m.setMatrixAt(this.n++, o.matrix); }
    if (k) { this.m.count = this.n; this.m.instanceMatrix.needsUpdate = true; } return k;
  }
}
