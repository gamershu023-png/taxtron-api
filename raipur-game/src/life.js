// Small living things: coins on the road, a flock of birds, and tyre marks.
import * as THREE from 'three';
import { LITE, MB, rgb, U } from './geo.js';

/** Rows of gold coins on the roads near the player. */
export class Coins {
  constructor(world, scene) { const m = new MB(); m.cyl(-.05, 0, 0, .42, .1, rgb('#ffc21f'), 18, 'x'); m.cyl(-.062, 0, 0, .3, .124, rgb('#ffe27a'), 14, 'x'); this.w = world; this.n = 36; this.a = []; this.t = 0; this.o = new THREE.Object3D(); this.m = new THREE.InstancedMesh(m.geo(), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0xffa000, emissiveIntensity: .4 }), this.n); this.m.frustumCulled = false; scene.add(this.m); }
  update(dt, P, time, path, take) {
    this.t -= dt; for (let i = this.a.length - 1; i >= 0; i--) { const c = this.a[i], d = Math.hypot(c.x - P.x, c.z - P.z); if (d > 190) this.a.splice(i, 1); else if (d < (P.onFoot ? 1.2 : P.S.hw + 1.1) && Math.abs(c.y - P.y) < 2.5) { this.a.splice(i, 1); take(c); } }
    if (this.t < 0 && this.a.length <= this.n - 6) { this.t = .5; const a = P.h + (Math.random() - .5) * 2.6, d = 55 + Math.random() * 90, n = this.w.nearest(P.x + Math.sin(a) * d, P.z + Math.cos(a) * d, 40, 5); if (n && !n.e.br && n.e.len > 50 && n.e.w > 4 && !this.a.some((c) => Math.hypot(c.x - n.x, c.z - n.z) < 60)) { const s0 = Math.max(12, Math.min(n.e.len - 42, n.s)), o = n.e.o ? 0 : n.e.w / 4; for (let i = 0; i < 6; i++) { const q = path(n.e, 1, s0 + i * 5, o); this.a.push({ x: q[0], z: q[1], y: q[4] }); } } }
    const o = this.o; this.a.forEach((c, i) => { o.position.set(c.x, c.y + .95 + Math.sin(time * 3 + i) * .08, c.z); o.rotation.y = time * 3 + i * .4; o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); }); this.m.count = this.a.length; this.m.instanceMatrix.needsUpdate = true;
  }
}
/** Birds that circle over the player's part of town. The wings are moved by the graphics card. */
export class Birds {
  constructor(scene, n = 16) {
    const p = [], w = [], k = []; for (let i = 0; i < n; i++) for (const t of [[[0, 0, .3, 0], [0, 0, -.25, 0], [.62, .02, -.1, 1]], [[0, 0, -.25, 0], [0, 0, .3, 0], [-.62, .02, -.1, 1]], [[-.05, 0, -.2, 0], [.05, 0, -.2, 0], [0, .02, -.5, 0]]]) for (const v of t) { p.push(v[0], v[1], v[2]); w.push(v[3]); k.push(i); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('w', new THREE.Float32BufferAttribute(w, 1)); g.setAttribute('k', new THREE.Float32BufferAttribute(k, 1)); this.c = new THREE.Vector3();
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { time: U.time, night: U.night, c: { value: this.c }, hor: U.hor }, vertexShader: `attribute float w, k; uniform float time; uniform vec3 c; varying float d; void main(){ float r = 26. + mod(k * 7.3, 17.), a = time * (.26 + mod(k, 3.) * .012) + k * .23, g = sin(time * .4 + k); vec3 p = position * 1.15; p.y += w * (.12 + .5 * sin(time * 9. + k * 1.9) * smoothstep(-.4, .3, g)); float h = -a, s = sin(h), q = cos(h); p.xz = vec2(p.x * q + p.z * s, -p.x * s + p.z * q); vec3 o = c + vec3(cos(a) * r, 19. + mod(k * 3.7, 8.) + g * 1.5, sin(a) * r) ; vec4 m = viewMatrix * vec4(o + p, 1.); d = clamp(-m.z / 260., 0., 1.); gl_Position = projectionMatrix * m; }`, fragmentShader: 'uniform vec3 hor; varying float d; void main(){ gl_FragColor = vec4(mix(vec3(.05, .05, .06), hor, d * .8), 1.);\n#include <colorspace_fragment>\n}' })); this.m.frustumCulled = false; scene.add(this.m); this.t = 0;
  }
  update(dt, P) { this.m.visible = U.night.value < .5 && !U.wet.value; const c = this.c; if (Math.hypot(c.x - P.x, c.z - P.z) > 150) c.set(P.x + Math.sin(P.h) * 70, 0, P.z + Math.cos(P.h) * 70); else { c.x += (P.x + Math.sin(P.h) * 45 - c.x) * dt * .05; c.z += (P.z + Math.cos(P.h) * 45 - c.z) * dt * .05; } }
}
/** Dark marks where the tyres slide. The oldest are replaced first. */
export class Marks {
  constructor(scene, n = 260) { this.n = n; this.i = 0; this.last = []; const g = this.g = new THREE.BufferGeometry(), ix = []; for (let i = 0; i < n; i++) ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 12), 3)); g.setIndex(ix); this.m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x0c0b0a, transparent: true, opacity: .42, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); this.m.frustumCulled = false; this.m.renderOrder = 1; scene.add(this.m); }
  update(P) {
    if (!(P.slip > .28) || P.onFoot || P.off) { this.last.length = 0; return; } const s = Math.sin(P.h), c = Math.cos(P.h), b = -P.S.wb / 2, a = this.g.attributes.position; let w = 0;
    for (const t of P.S.track ? [P.S.track, -P.S.track] : [0]) { const x = P.x + s * b + c * t, z = P.z + c * b - s * t, l = this.last[w]; if (l) { const dx = x - l[0], dz = z - l[1], d = Math.hypot(dx, dz); if (d < .35) { w++; continue; } if (d < 4) { const nx = dz / d * .09, nz = -dx / d * .09, k = this.i * 4, y = P.y + .2, o = l[2] || [l[0] + nx, l[3], l[1] + nz, l[0] - nx, l[3], l[1] - nz], e = [x + nx, y, z + nz, x - nx, y, z - nz]; a.array.set(o, k * 3); a.array.set(e, k * 3 + 6); this.i = (this.i + 1) % this.n; a.needsUpdate = true; this.last[w++] = [x, z, e, y]; continue; } } this.last[w++] = [x, z, null, P.y + .2]; }
  }
}
/** Dry grass and stones on open ground close to the camera. Spots come from a fixed grid, so the same corner always looks the same. */
export class Ground {
  constructor(world, scene, n) {
    const m = new MB(), D = rgb('#7d7a3c'), L = rgb('#c3b56e'); for (let i = 0; i < 7; i++) { const a = i * .9, r = .05 + (i % 3) * .06, h = .22 + (i % 4) * .07, x = Math.sin(a) * r, z = Math.cos(a) * r, c = Math.cos(a) * .035, s = -Math.sin(a) * .035; m.quad([x - c, 0, z - s], [x + c, 0, z + s], [x * 2.4 + c * .2, h, z * 2.4 + s * .2], [x * 2.4 - c * .2, h, z * 2.4 - s * .2], i % 2 ? D : L, [0, 1, 0]); }
    const st = new MB(); st.ball(0, .02, 0, .16, .1, .13, rgb('#a89c86'), rgb('#7c7264'), 6, 4); st.ball(.24, .01, .1, .08, .05, .07, rgb('#9a8f7b'), rgb('#7c7264'), 5, 3);
    const gm = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); if (!LITE.v) gm.onBeforeCompile = (s) => { s.uniforms.time = U.time; s.vertexShader = s.vertexShader.replace('#include <common>', 'uniform float time;\n#include <common>').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph = instanceMatrix[3].x * .4 + instanceMatrix[3].z * .3; transformed.x += position.y * position.y * sin(time * 1.9 + ph) * .55; transformed.z += position.y * position.y * cos(time * 1.4 + ph) * .3;'); };
    this.w = world; this.n = n; this.c = new Map(); this.q = []; this.o = new THREE.Object3D(); this.k = null; const mk = (g, mt) => { const i = new THREE.InstancedMesh(g, mt, n); i.count = 0; i.frustumCulled = false; scene.add(i); return i; }; this.g = mk(m.geo(), gm); this.s = mk(st.geo(), new THREE.MeshLambertMaterial({ vertexColors: true })); this.big = world.places.filter((p) => p.kind === 'big'); this.isl = world.places.filter((p) => ['gol', 'jai'].includes(p.id));
  }
  update(x, z) {
    const S = 2.6, R = LITE.v ? 10 : 15, cx = Math.floor(x / S), cz = Math.floor(z / S), k = cx + ',' + cz;
    if (k !== this.k) { this.k = k; for (const [i, v] of this.c) if (Math.abs(v.i - cx) > R || Math.abs(v.j - cz) > R) this.c.delete(i); this.q.length = 0; for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) { const id = (cx + i) * 65536 + cz + j; if (i * i + j * j <= R * R && !this.c.has(id)) this.q.push([id, cx + i, cz + j]); } this.dirty = 1; }
    if (this.q.length) { for (let n = 0; n < (LITE.v ? 24 : 70) && this.q.length; n++) { const [id, i, j] = this.q.pop(), h = (a) => { const v = Math.sin(i * 127.1 + j * 311.7 + a * 74.7) * 43758.5453; return v - Math.floor(v); }, px = (i + h(1)) * S, pz = (j + h(2)) * S, clump = Math.sin(px * .11) + Math.cos(pz * .13 + px * .05); const v = { i, j, x: px, z: pz, a: h(3) * 6.28, s: 0, t: 0 }; if (this.w.track?.(px, pz)) { this.c.set(id, v); continue; } if (h(4) < .44 + clump * .3 && this.w.free(px, pz, .4, 3.3) && !this.w.paved(px, pz) && !this.big.some((b) => Math.hypot(b.x - px, b.z - pz) < 34) && !this.isl.some((b) => Math.hypot(b.x - px, b.z - pz) < 12)) { v.s = .9 + h(5) * 1.3; v.t = h(6) < .82 ? 1 : 2; } this.c.set(id, v); } this.dirty = 1; }
    if (!this.dirty) return; this.dirty = 0; const o = this.o; let g = 0, s = 0; for (const v of this.c.values()) { if (!v.t || (v.t === 1 ? g : s) >= this.n) continue; o.position.set(v.x, .02, v.z); o.rotation.y = v.a; o.scale.setScalar(v.s); o.updateMatrix(); if (v.t === 1) this.g.setMatrixAt(g++, o.matrix); else this.s.setMatrixAt(s++, o.matrix); } this.g.count = g; this.s.count = s; this.g.instanceMatrix.needsUpdate = this.s.instanceMatrix.needsUpdate = true;
  }
}
/** Paper kites over the rooftops in daylight, moved by the graphics card. */
export class Kites {
  constructor(scene) {
    const p = [], c = [], k = [], C = ['#e4572e', '#f3c62c', '#2f6fae', '#d8436a', '#3f8f5f'].map((v) => rgb(v)), W = rgb('#fff6dc'); for (let i = 0; i < 5; i++) { const a = C[i], tri = (t, col) => { for (const v of t) { p.push(...v); c.push(...col); k.push(i); } }; tri([[0, 1, 0], [-.8, .1, 0], [0, .1, .06]], a); tri([[0, 1, 0], [0, .1, .06], [.8, .1, 0]], W); tri([[-.8, .1, 0], [0, -.9, 0], [0, .1, .06]], W); tri([[0, .1, .06], [0, -.9, 0], [.8, .1, 0]], a); for (let j = 0; j < 4; j++) tri([[-.12, -.95 - j * .45, 0], [.12, -.95 - j * .45, 0], [0, -1.3 - j * .45, 0]], j % 2 ? W : a); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('c', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(k, 1)); this.c = new THREE.Vector3();
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { time: U.time, c: { value: this.c }, hor: U.hor }, vertexShader: 'attribute vec3 c; attribute float k; uniform float time; uniform vec3 hor; varying vec3 v; varying float d; void main(){ float t = time * .5 + k * 2.1, a = k * 1.257 + .5; vec3 p = position * 2.6; if (p.y < -2.4) p.x += sin(time * 5. + p.y * 1.6 + k) * .28; float r = sin(t * 1.7) * .45, q = cos(r), s = sin(r); p.xy = vec2(p.x * q - p.y * s, p.x * s + p.y * q); vec3 o = cc + vec3(cos(a) * (70. + k * 9.) + sin(t) * 7., 34. + k * 4. + sin(t * 1.3) * 3.5, sin(a) * (70. + k * 9.) + cos(t * .8) * 5.); vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); vec4 m = viewMatrix * vec4(o + right * p.x + vec3(0., p.y, 0.), 1.); v = c; d = clamp(-m.z / 320., 0., .7); gl_Position = projectionMatrix * m; }'.replace('uniform vec3 hor;', 'uniform vec3 cc;'), fragmentShader: 'uniform vec3 hor; varying vec3 v; varying float d; void main(){ gl_FragColor = vec4(mix(v, hor, d), 1.);\n#include <colorspace_fragment>\n}' })); this.m.material.uniforms.cc = { value: this.c }; delete this.m.material.uniforms.c; this.m.frustumCulled = false; scene.add(this.m);
  }
  update(x, z) { this.m.visible = U.night.value < .3 && !U.wet.value; const S = 190, a = (Math.floor(x / S) + .5) * S, b = (Math.floor(z / S) + .5) * S; if (Math.abs(this.c.x - x) > S * .8 || Math.abs(this.c.z - z) > S * .8) this.c.set(a, 0, b); }
}
/** White egrets at the edge of ponds and rivers, sometimes on a buffalo's back. They fly off when the player comes near. */
export class Egrets {
  constructor(world, scene, n = LITE.v ? 6 : 14) {
    this.w = world; this.n = n; this.a = []; this.t = 0; this.o = new THREE.Object3D(); const W = rgb('#f8f7f2'), Y = rgb('#e2a21f'), K = rgb('#34363a'), mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), s = new MB(), f = new MB(), w = new MB();
    s.ball(0, .36, -.02, .075, .085, .17, W, W, 8, 5); s.rod([0, .38, -.12], [0, .3, -.27], .05, W, .012, 6); s.rod([0, .4, .1], [0, .56, .16], .035, W, .026, 6); s.rod([0, .56, .16], [0, .7, .1], .026, W, .024, 6); s.ball(0, .72, .13, .03, .03, .05, W, W, 6, 4); s.rod([0, .72, .17], [0, .7, .28], .012, Y, .003, 5); for (const e of [-1, 1]) s.rod([e * .03, .3, 0], [e * .035, 0, .01], .008, K, .008, 4);
    f.ball(0, 0, 0, .07, .07, .2, W, W, 8, 5); f.ball(0, .04, .2, .04, .045, .07, W, W, 6, 4); f.rod([0, .04, .26], [0, .03, .37], .012, Y, .003, 5); f.rod([0, 0, -.15], [0, -.02, -.5], .012, K, .008, 4); f.rod([0, 0, -.14], [0, 0, -.28], .05, W, .02, 6);
    for (const [a, b, c, d] of [[[.05, 0, .1], [.3, .03, .13], [.3, .02, -.13], [.05, 0, -.12]], [[.3, .03, .13], [.62, 0, -.02], [.58, 0, -.1], [.3, .02, -.13]]]) w.quad(a, b, c, d, W);
    const mk = (m, k) => { const i = new THREE.InstancedMesh(m.geo(), mat, k); i.count = 0; i.frustumCulled = false; scene.add(i); return i; }; this.s = mk(s, n); this.f = mk(f, n); this.l = mk(w, n * 2);
  }
  /** A place in the shallows, or on a buffalo. */
  spot(P) {
    const W = this.w; if (Math.random() < .3) for (const c of W.chunks.values()) for (const i of c.items) if (i.t === 'buff' && Math.hypot(i.x - P.x, i.z - P.z) < 120 && !this.a.some((q) => q.b === i)) return [i.x - Math.sin(i.a) * .25, .68, i.z - Math.cos(i.a) * .25, i];
    const L = W.waterAt(P.x, P.z); if (!L?.length) return null; const r = L[Math.random() * L.length | 0].r[0], i = (Math.random() * (r.length / 2 - 1) | 0) * 2, t = Math.random(), a = Math.random() * 6.283, x = r[i] + (r[i + 2] - r[i]) * t, z = r[i + 1] + (r[i + 3] - r[i + 1]) * t; for (let k = 0; k < 8; k++) { const u = x + Math.sin(a + k * .785) * 1.5, v = z + Math.cos(a + k * .785) * 1.5; if (W.inWater(u, v) && !W.decks?.some((d) => Math.hypot(d[0] - u, d[1] - v) < d[2] + 1)) return [u, -.06, v]; } return null;
  }
  update(dt, P) {
    const day = U.night.value < .5 && !U.wet.value, A = this.a, o = this.o; if (day && (this.t -= dt) < 0 && A.length < this.n) { this.t = .2; let s, d; for (let k = 0; k < 10 && !(d > 28 && d < 130); k++) { s = this.spot(P); if (!s) continue; d = Math.hypot(s[0] - P.x, s[2] - P.z); } if (s && d > 28 && d < 130 && !A.some((q) => Math.hypot(q.x - s[0], q.z - s[2]) < 1.6)) A.push({ x: s[0], y: s[1], z: s[2], b: s[3], h: Math.random() * 6.283, k: Math.random() * 9, f: 0 }); }
    let n = 0, m = 0; const T = U.time.value; for (let i = A.length - 1; i >= 0; i--) {
      const q = A[i], d = Math.hypot(q.x - P.x, q.z - P.z); if (d > 160 || q.f > 9) { A.splice(i, 1); continue; } if (!q.f && (!day || d < (P.onFoot ? 7 : 13))) { q.f = .01; q.h = Math.atan2(q.x - P.x, q.z - P.z) + (Math.random() - .5); }
      if (q.f) { q.f += dt; const v = Math.min(8, q.f * 6); q.x += Math.sin(q.h) * v * dt; q.z += Math.cos(q.h) * v * dt; q.y += Math.min(2.6, .8 + q.f) * dt; q.h += Math.sin(q.k) * .15 * dt; o.scale.setScalar(1); o.rotation.set(-.12, q.h, 0); o.position.set(q.x, q.y + .4, q.z); o.updateMatrix(); this.f.setMatrixAt(m, o.matrix); const g = Math.sin(T * 13 + q.k) * .75 + .1; o.rotation.set(0, q.h, 0); for (const e of [1, -1]) { o.scale.set(e, 1, 1); o.rotation.z = e * g; o.updateMatrix(); this.l.setMatrixAt(m * 2 + (e < 0 ? 1 : 0), o.matrix); } m++; }
      else { const p = Math.sin(T * .5 + q.k * 3); o.scale.setScalar(1); o.position.set(q.x, q.y, q.z); o.rotation.set(p > .8 ? (p - .8) * 2.2 : 0, q.h + Math.sin(T * .23 + q.k) * .5, 0); o.updateMatrix(); this.s.setMatrixAt(n++, o.matrix); }
    }
    this.s.count = n; this.f.count = m; this.l.count = m * 2; for (const g of [this.s, this.f, this.l]) g.instanceMatrix.needsUpdate = true;
  }
}
