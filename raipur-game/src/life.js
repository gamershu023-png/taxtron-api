// Small living things: coins on the road, a flock of birds, and tyre marks.
import * as THREE from 'three';
import { MB, rgb, U } from './geo.js';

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
