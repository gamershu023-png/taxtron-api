// Dust, tyre smoke, grit, sparks, spray and leaves. Each piece has weight, air drag, wind and a bounce; one draw call for all.
import * as THREE from 'three';
import { U } from './geo.js';
import { LAND, LU } from './land.js';

/** kind: gravity, air drag for speed squared, share of the speed left after a bounce (0: it stays down), size at the start and at the end, how see-through, seconds, colour from and to, how much of its own light, flutter. */
const G = 9.81, K = {
  smoke: [.7, .55, 0, .5, 2.9, .3, 1.5, '#dcd8d2', '#b8b4ae', 0, 0], dust: [-.55, .42, 0, .55, 3.4, .32, 1.9, '#d0b088', '#c9b294', 0, 0], grit: [-G, .03, .34, .05, .045, 1, 1.3, '#6a5a48', '#9a8468', 0, 0],
  spark: [-G, .05, .5, .075, .02, 1, .75, '#fff0b8', '#ff7a1c', 1, 0], mist: [-1.2, .5, 0, .25, 1.5, .13, 1.1, '#e8f0f4', '#d4dee4', 0, 0], spray: [-G, .13, 0, .018, .03, .4, .9, '#e8f0f4', '#c4d2da', 0, 0], leaf: [-G, 1.9, 0, .13, .13, 1, 4.5, '#8f7a35', '#b0672c', 0, 1],
};
const PAL = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, [new THREE.Color(v[7]), new THREE.Color(v[8])]]));
export class Dust {
  constructor(scene, n) {
    this.n = n; this.i = 0; this.live = 0; this.a = Array.from({ length: n }, () => ({ t: 1, l: 0 })); const g = this.g = new THREE.BufferGeometry(), A = (k, s) => { const a = new THREE.BufferAttribute(new Float32Array(n * s), s); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a.array; };
    this.p = A('position', 3); this.c = A('col', 4); this.d = A('dat', 3); this.wind = [.9, 0, .5]; this.u = { h: { value: 700 }, amb: { value: new THREE.Color(1, 1, 1) }, night: U.night, fogC: { value: new THREE.Color() }, fogR: { value: new THREE.Vector2(100, 400) }, ...LU };
    // Light and see-through colours in one pass: what glows adds to the picture, the rest covers it.
    this.m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: LAND + 'attribute vec4 col; attribute vec3 dat; uniform float h; varying vec4 c; varying vec3 q; varying float z; void main(){ vec4 p = viewMatrix * (modelMatrix * vec4(position, 1.) + vec4(0., landUp((modelMatrix * vec4(position, 1.)).xz), 0., 0.)); z = -p.z; c = col; q = dat; gl_Position = projectionMatrix * p; gl_PointSize = min(h * dat.x * projectionMatrix[1][1] / max(.1, z), h * .7); c.a *= smoothstep(.4, 2.2, z); if (c.a <= .002) gl_Position = vec4(2., 2., 2., 1.); }',
      fragmentShader: `varying vec4 c; varying vec3 q; varying float z; uniform vec3 amb, fogC; uniform vec2 fogR; void main(){ vec2 p = gl_PointCoord - .5; float s = sin(q.y), k = cos(q.y); p = mat2(k, s, -s, k) * p; float r = length(p) * 2., a;
        if (q.z > 1.5) { p.x *= 1.9; r = length(p) * 2.; a = step(r, .92 - abs(p.y) * .5); }
        else a = q.z > .5 ? smoothstep(1., .55, r) : smoothstep(1., 0., r) * (.72 + .28 * sin(p.x * 13. + q.y * 5.) * cos(p.y * 11. - q.y * 3.)) * (1.15 - r * .4);
        a *= c.a; if (a < .004) discard; float glow = step(1.5, c.r); vec3 o = c.rgb * mix(amb * (1. + p.y * -.5), vec3(1.), glow); o = mix(o, fogC, smoothstep(fogR.x, fogR.y, z) * (1. - glow)); gl_FragColor = vec4(o, a);
        #include <tonemapping_fragment>\n#include <colorspace_fragment>\n gl_FragColor.rgb *= a; gl_FragColor.a = a * (1. - glow); }` })); this.m.frustumCulled = false; this.m.renderOrder = 4; this.m.visible = false; scene.add(this.m);
  }
  /** One piece of the kind k at (x, y, z) with a speed; g: height of the ground there. */
  emit(k, x, y, z, vx, vy, vz, g = 0, size = 1) { const v = K[k], o = this.a[this.i = (this.i + 1) % this.n]; if (!v) return; o.k = v; o.pal = PAL[k]; o.x = x; o.y = y; o.z = z; o.vx = vx; o.vy = vy; o.vz = vz; o.g = g; o.t = 0; o.l = v[6] * (.7 + Math.random() * .6); o.s = size * (.8 + Math.random() * .4); o.r = Math.random() * 6.28; o.w = (Math.random() - .5) * (v[10] ? 9 : 1.6); o.f = Math.random(); this.live = 1; }
  /** Speed changes by weight and by the drag of the air, which grows with the square of the speed against the wind. */
  step(dt) {
    if (!this.live) { this.m.visible = false; return; } let n = 0; const { p, c, d, wind } = this; dt = Math.min(dt, .05);
    for (const o of this.a) { if (o.t >= o.l) continue; o.t += dt; if (o.t >= o.l) continue; const k = o.k, rx = o.vx - wind[0], ry = o.vy, rz = o.vz - wind[2], sp = Math.hypot(rx, ry, rz), D = 1 / (1 + k[1] * sp * dt); o.vx = wind[0] + rx * D; o.vz = wind[2] + rz * D; o.vy = (ry + k[0] * dt) * D;
      if (k[10]) { o.vx += Math.sin(o.t * 5 + o.f * 6) * 2.4 * dt; o.vz += Math.cos(o.t * 4.3 + o.f * 9) * 2.4 * dt; } o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.r += o.w * dt;
      if (o.y < o.g + .02) { o.y = o.g + .02; if (o.vy < 0) { if (k[2] && o.vy < -.7) { o.vy *= -k[2]; o.vx *= .62; o.vz *= .62; } else if (k[0] < -5) { o.vx = o.vz = o.vy = o.w = 0; if (k === K.spray) o.t = o.l; } else o.vy = 0; } }
      const u = o.t / o.l, i = n++, q = k[9] ? 7 : 1, A = o.pal[0], B = o.pal[1]; p[i * 3] = o.x; p[i * 3 + 1] = o.y; p[i * 3 + 2] = o.z; c[i * 4] = (A.r + (B.r - A.r) * u) * q; c[i * 4 + 1] = (A.g + (B.g - A.g) * u) * q; c[i * 4 + 2] = (A.b + (B.b - A.b) * u) * q; c[i * 4 + 3] = k[5] * (k[4] > 1 ? Math.min(1, u * 9) * (1 - u) ** 1.4 : Math.min(1, (1 - u) * 5)); d[i * 3] = o.s * (k[3] + (k[4] - k[3]) * (1 - (1 - u) ** 2)); d[i * 3 + 1] = o.r; d[i * 3 + 2] = k[10] ? 2 : k[4] > 1 ? 0 : 1; }
    this.live = n; this.m.visible = n > 0; this.g.setDrawRange(0, n); for (const a of ['position', 'col', 'dat']) { const b = this.g.attributes[a]; b.clearUpdateRanges(); b.addUpdateRange(0, n * b.itemSize); b.needsUpdate = true; }
  }
}
