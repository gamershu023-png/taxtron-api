// The mountains on the horizon. The ground the player drives on is flat, but round it stand the real heights of Chhattisgarh: far.bin
// (tools/far.py, open elevation tiles) knows how high the land is every 400 m, up to 28 km past the edge of the map. Seen from
// the player's own height, the highest land in each direction becomes a ridge in three bands of distance. Drawn up to four times as high as it is, so that it is seen between the houses.
import * as THREE from 'three';
import { LITE, U } from './geo.js';
const BANDS = [[9000, 30000], [3600, 11000], [1100, 4400]], TALL = 4, N = LITE.v ? 256 : 512;
export class Far {
  constructor(scene, url) {
    this.scene = scene; this.x = this.z = 1e9; this.y = 0; this.top = 0;
    fetch(url).then((r) => (r.ok ? r.arrayBuffer() : null)).then((b) => b && this.open(b)).catch(() => { /* no mountains, the game goes on */ });
  }
  open(b) {
    const d = new DataView(b); this.w = d.getUint16(0, true); this.n = d.getUint16(2, true); this.x0 = d.getFloat32(4, true); this.z0 = d.getFloat32(8, true); this.cell = d.getFloat32(12, true); this.h = new Uint8Array(b, 16); if (this.h.length < this.w * this.n) return;
    const R = BANDS.length, C = N + 1, pos = this.pos = new Float32Array(R * C * 6), v = new Float32Array(R * C * 4), ix = []; this.now = new Float32Array(R * C); this.want = new Float32Array(R * C);
    for (let r = 0; r < R; r++) for (let i = 0; i < C; i++) { const a = i / N * Math.PI * 2, k = (r * C + i) * 6, q = (r * C + i) * 4; pos[k] = pos[k + 3] = Math.sin(a); pos[k + 2] = pos[k + 5] = Math.cos(a); v[q] = v[q + 2] = r; v[q + 3] = 1; if (i < N) { const s = (r * C + i) * 2; ix.push(s, s + 1, s + 2, s + 1, s + 3, s + 2); } }
    const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('q', new THREE.BufferAttribute(v, 2)); g.setIndex(ix);
    this.mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, depthWrite: false, fog: false, uniforms: { hor: U.hor, sun: U.sun, night: U.night, wet: U.wet },
      vertexShader: 'attribute vec2 q; varying vec2 b; varying vec3 d; void main(){ b = q; d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }',
      fragmentShader: `varying vec2 b; varying vec3 d; uniform vec3 hor, sun; uniform float night, wet;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ if (d.y < 0.) discard; float r = b.x, a = atan(d.x, d.z), l = dot(hor, vec3(.36)) + .02; vec3 g = r > 1.5 ? vec3(.20, .33, .17) : r > .5 ? vec3(.27, .40, .38) : vec3(.42, .54, .68);
          float t = n(vec2(a * 46. + d.y * 60., d.y * 34. + r * 9.)) * .6 + n(vec2(a * 170., d.y * 150.)) * .4; vec2 s = normalize(sun.xz + 1e-4); float w = dot(normalize(d.xz), s); g *= l * (.72 + t * .62 * (r * .35 + .3)) * (1. - max(w, 0.) * .22);
          float z = (r > 1.5 ? .05 : r > .5 ? .22 : .44) + wet * .25; z = mix(1., z, smoothstep(-.012, .05, d.y)); gl_FragColor = vec4(mix(g, hor, z), 1.);
        #include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
    this.m = new THREE.Mesh(g, this.mat); this.m.frustumCulled = false; this.m.renderOrder = -4; this.scene.add(this.m);
  }
  at(x, z) { const u = (x - this.x0) / this.cell - .5, v = (z - this.z0) / this.cell - .5, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= this.w - 1 || j >= this.n - 1) return 0; const a = u - i, b = v - j, k = j * this.w + i, h = this.h; return ((h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + this.w] * (1 - a) + h[k + this.w + 1] * a) * b) * 5; }
  look(x, y, z) {
    this.x = x; this.z = z; this.y = y; const C = N + 1; let o = 0; for (let k = 0; k < 13; k++) o += this.at(x + Math.sin(k * 2.4) * k * 130, z + Math.cos(k * 2.4) * k * 130) / 13; // the land where the player stands is the zero line
    BANDS.forEach(([a, b], r) => { for (let i = 0; i < N; i++) { const t = i / N * Math.PI * 2, s = Math.sin(t), c = Math.cos(t); let m = -.02; for (let d = a; d < b; d *= r ? 1.07 : 1.05) { const e = Math.min(1, (d - a) / (a * .35)), h = ((this.at(x + s * d, z + c * d) - o - 12) * e * TALL - y) / d; if (h > m) m = h; } if (m > 0) m /= 1 + m * 1.6; this.want[r * C + i] = m; } this.want[r * C + N] = this.want[r * C]; });
  }
  /** Mountains stand still for the eye, so new ridges grow in softly while the player moves. */
  step(dt, cam, mist) {
    if (!this.m) return; this.m.visible = !mist; if (mist) return; const c = cam.position, first = this.x > 1e8;
    if (first || Math.hypot(c.x - this.x, c.z - this.z) > 45 || Math.abs(c.y - this.y) > 7) { if (first || Math.hypot(c.x - this.x, c.z - this.z) > 1500) this.first = 1; this.look(c.x, Math.max(0, c.y - 3), c.z); this.busy = 1.6; }
    if (this.busy > 0) { this.busy -= dt; const k = this.first ? 1 : Math.min(1, dt * 3), n = this.now, w = this.want, p = this.pos; this.first = 0; for (let i = 0; i < n.length; i++) { n[i] += (w[i] - n[i]) * k; p[i * 6 + 1] = -.02; p[i * 6 + 4] = n[i]; } this.g.attributes.position.needsUpdate = true; }
  }
}
