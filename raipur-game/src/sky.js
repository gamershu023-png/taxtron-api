// Sky, sun and the three times of day.
import * as THREE from 'three';
import { FX, LITE, PHOTO, U } from './geo.js';
import { SH } from './hdri.js';
import { hasSkyLight, skyLight } from './shade.js';
const T = {
  morning: { hi: 'बिहनिया', el: 38, az: 120, top: '#3f86c9', hor: '#d9e6ea', sun: '#fff1d8', si: 3.6, sky: '#bcd8f0', gr: '#a58c66', hi_: 1.6, fog: '#cfdde2', night: 0, exp: 1.08, cloud: .55 },
  evening: { hi: 'संझा', el: 21, az: 248, top: '#3f86d6', hor: '#ffd9a0', sun: '#ffd09a', si: 4.4, sky: '#b9d2f2', gr: '#c09a70', hi_: 1.5, fog: '#f3d0a2', night: 0, exp: 1.16, cloud: .6 },
  night: { hi: 'रतिहा', el: 48, az: 200, top: '#0a1230', hor: '#3a3550', sun: '#9fb4ff', si: 1.1, sky: '#6474b0', gr: '#5a4a50', hi_: 1.7, fog: '#2c2a40', night: 1, exp: 1.3, cloud: .25 },
};
T.rain = { hi: 'पानी गिरत हे', el: 52, az: 150, top: '#6d7c88', hor: '#a9b4b8', sun: '#dfe6ea', si: .7, sky: '#aebcc6', gr: '#6f675c', hi_: 1.75, fog: '#a3afb4', night: 0, wet: 1, exp: 1, cloud: 1.1 };
// Winter morning fog. mist: share of the usual sight distance, near and far.
T.fog = { hi: 'कुहरा छाय हे', el: 24, az: 118, top: '#ccd3d6', hor: '#d9dad5', sun: '#ffe9c8', si: 1, sky: '#d6dde0', gr: '#9a9184', hi_: 1.75, fog: '#d9dad5', night: 0, exp: 1, cloud: 0, mist: [5, 112] };
export const TIMES = Object.keys(T);
const lum = (c) => c.r * .2126 + c.g * .7152 + c.b * .0722, half = THREE.DataUtils.toHalfFloat;
export class Sky {
  constructor(scene, ren, q) {
    Object.assign(this, { scene, ren, q }); this.hemi = new THREE.HemisphereLight(); this.sun = new THREE.DirectionalLight(); this.amb = new THREE.Color(); scene.add(this.hemi, this.sun, this.sun.target); this.dir = new THREE.Vector3();
    if (q.shadow) { const s = this.sun; s.castShadow = true; s.shadow.mapSize.set(q.shadow, q.shadow); const c = s.shadow.camera, r = this.r = q.shadow > 1500 ? 95 : 62; c.left = c.bottom = -r; c.right = c.top = r; c.near = 10; c.far = 420; s.shadow.bias = -.0006; s.shadow.normalBias = .06; if (FX.v) s.shadow.radius = 1.3 / (2 * r); }
    const ct = PHOTO.sky ? new THREE.Texture(PHOTO.sky) : null; if (ct) { ct.wrapS = THREE.RepeatWrapping; ct.generateMipmaps = false; ct.minFilter = THREE.LinearFilter; ct.needsUpdate = true; } // photographed clouds: red is how much cloud, green how bright
    this.mat = new THREE.ShaderMaterial({ defines: ct ? { PHOTO: 1 } : {}, side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { mist: { value: 0 }, top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunc: { value: new THREE.Color() }, sun: { value: this.dir }, time: U.time, night: U.night, cl: { value: .5 }, wet: { value: 0 }, ct: { value: ct } },
      vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }',
      fragmentShader: `varying vec3 d; uniform vec3 top, hor, sunc, sun; uniform float time, night, cl, wet, mist; uniform sampler2D ct;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d); float y = max(v.y, 0.); vec3 c = mix(hor, top, pow(smoothstep(0., .62, y), .62)); float s = max(dot(v, sun), 0.); c += sunc * (pow(s, 9.) * .22 * (1. - night) + (1. - wet) * pow(s, 900.) * (night > .5 ? 2.5 : 9.) + pow(s, 60.) * .22);
        #ifdef PHOTO
        if (v.y > 0.) { vec2 t = texture2D(ct, vec2(atan(v.z, v.x) / 6.2832 + time * .0004, asin(v.y) / 1.5708)).rg; float k = clamp(max(t.r, wet * .75) * (.4 + cl) * 1.05, 0., 1.) * (1. - night * .55); vec3 w = mix(mix(hor, top, .45) * .72, vec3(1.02) + sunc * .12, t.g) * (1. - night * .8) * (1. - wet * .5); w = mix(w, hor * 1.04, .35 * (1. - smoothstep(0., .3, v.y))); c = mix(c, w + sunc * pow(s, 5.) * .3 * (1. - wet), k); }
        #else
        if (v.y > .02) { vec2 p = v.xz / (v.y + .16) * 1.5 + time * .004; float f = n(p) * .55 + n(p * 2.3) * .28 + n(p * 5.1) * .17; float k = smoothstep(.52 - wet * .35, .86, f) * cl * smoothstep(.02, .2, v.y); c = mix(c, mix(hor * 1.05, vec3(1.) * (1. - night * .8) * (1. - wet * .72), .55) + sunc * pow(s, 4.) * .3, k); }
        #endif
        if (night > .5 && v.y > .05) { vec2 g = floor(v.xz / (v.y + .3) * 130.); c += step(.9965, h(g)) * h(g + 3.) * .9; } c = mix(c, mix(hor, top, y) + sunc * pow(s, 14.) * .12, mist); gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14), this.mat); this.dome.frustumCulled = false; this.dome.renderOrder = -5; if (LITE.v < 2) scene.add(this.dome); else scene.background = new THREE.Color(); this.pm = q.shine ? new THREE.PMREMGenerator(ren) : null;
    scene.fog = new THREE.Fog(0xffffff, q.view * .28, q.view);
  }
  set(name, world) {
    const t = T[this.name = name], e = t.el * Math.PI / 180, a = t.az * Math.PI / 180; this.dir.set(Math.cos(e) * Math.sin(a), Math.sin(e), -Math.cos(e) * Math.cos(a)); const u = this.mat.uniforms; u.top.value.set(t.top); u.hor.value.set(t.hor); u.sunc.value.set(t.sun); u.cl.value = t.cloud; u.mist.value = t.mist ? 1 : 0; const F = this.scene.fog; F.near = t.mist ? t.mist[0] : this.q.view * .28; F.far = t.mist ? Math.min(t.mist[1], this.q.view) : this.q.view; U.night.value = t.night; U.wet.value = t.wet || 0; U.hor.value.set(t.hor); U.top.value.set(t.top); U.sun.value.copy(this.dir); U.sunc.value.set(t.sun).multiplyScalar(t.wet ? 0 : 1); u.wet.value = t.wet || 0;
    this.sun.color.set(t.sun); this.sun.intensity = t.si; this.hemi.color.set(t.sky); this.hemi.groundColor.set(t.gr); this.hemi.intensity = t.hi_ * 1.5 * (hasSkyLight ? .25 : 1); // a quarter plain sky light, the rest from the photographed sky, which is brighter on the side of the sun
    skyLight(SH[name].map((c) => { const h = this.hemi.color, l = lum(h), k = t.night ? .85 : .25; return [h.r, h.g, h.b].map((v, i) => c[i] * (1 - k + k * v / l)); }), lum(this.hemi.color) * t.hi_ * 1.5 * (t.night ? .62 : .75)); this.amb.copy(this.hemi.color).multiplyScalar(t.hi_ * .48).add(new THREE.Color(t.sun).multiplyScalar(t.si * this.dir.y * .32)); this.scene.fog.color.set(t.fog); this.ren.toneMappingExposure = t.exp;
    if (world) { const w = world.waterMat.uniforms; w.sky.value.set(t.hor).lerp(new THREE.Color(t.top), .72); w.deep.value.set(t.night ? '#0a1220' : '#1f4a48'); w.sun.value.copy(this.dir); w.sunc.value.set(t.sun).multiplyScalar(t.night ? .25 : 1); world.boardMat.emissiveIntensity = t.night ? .8 : .1; }
    if (this.scene.background) this.scene.background.set(t.fog); if (!this.pm) { this.env = null; return t.hi; } // no mirror picture on light phones
    const s = new THREE.Scene(), d = this.dome.clone(); d.material = this.mat; s.add(d); const g = new THREE.Mesh(new THREE.CircleGeometry(.98, 24).rotateX(-Math.PI / 2).translate(0, -.12, 0), new THREE.MeshBasicMaterial({ color: t.night ? '#141420' : '#8d7758' })); s.add(g); U.envK.value = 0; this.mirror(s, world); this.photo(name, world); return t.hi;
  }
  /** What paint and glass reflect. */
  mirror(s, world) { const old = this.rt; this.rt = this.pm.fromScene(s, .02, .1, 5); this.env = this.rt.texture; old?.dispose(); if (world?.shiny.isMeshStandardMaterial) { world.shiny.envMap = this.env; world.shiny.needsUpdate = true; for (const z of world.zones) { const f = z.shine = () => { if (z.mat?.isMeshStandardMaterial) { z.mat.envMap = this.env; z.mat.needsUpdate = true; } }; f(); } } }
  /** The photographed sky with its real brightness (HDRI) comes a moment later; until then the painted one is reflected. */
  async photo(name, world) {
    const { base = './', v } = document.documentElement.dataset; try {
      const r = await fetch(`${base}sky/${name}.bin${v ? '?v=' + v : ''}`); if (!r.ok) return; const b = new Uint8Array(await r.arrayBuffer()), W = 512, H = b.length / 4 / W, o = new Uint16Array(W * H * 4); if (this.name !== name || H !== 128) return;
      for (let i = 0; i < o.length; i += 4) { const e = 2 ** (b[i + 3] - 136); o[i] = half(b[i] * e); o[i + 1] = half(b[i + 1] * e); o[i + 2] = half(b[i + 2] * e); o[i + 3] = 15360; }
      const t = new THREE.DataTexture(o, W, H, THREE.RGBAFormat, THREE.HalfFloatType); t.wrapS = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; U.envT.value?.dispose(); U.envT.value = t;
      const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, toneMapped: false, uniforms: { t: { value: t }, g: { value: new THREE.Color(T[name].gr).multiplyScalar(name === 'night' ? .02 : .42) } }, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 d; uniform sampler2D t; uniform vec3 g; void main(){ vec3 v = normalize(d); gl_FragColor = vec4(v.y > -.02 ? textureLod(t, vec2(atan(v.z, v.x) / 6.28318 + .5, clamp(asin(clamp(v.y, 0., 1.)) / 1.5708, .006, .99)), 0.).rgb : g, 1.); }' })));
      this.mirror(s, world); s.children[0].geometry.dispose(); s.children[0].material.dispose(); U.envK.value = 1; this.ready?.();
    } catch { /* the painted sky stays */ }
  }
  follow(x, y, z) { if (this.sun.castShadow) { const k = this.r * 2 / this.q.shadow * 8; x = Math.round(x / k) * k; z = Math.round(z / k) * k; } this.sun.target.position.set(x, y, z); this.sun.position.set(x, y, z).addScaledVector(this.dir, 210); }
}
