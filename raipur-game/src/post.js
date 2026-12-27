// Last steps of the picture on stronger devices: contact shadows, a film camera (f/1.8, 180° shutter), glow round bright things, a little grading.
import * as THREE from 'three';
const VS = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
/** Distance along the view line from the depth picture. */
const DEP = 'uniform highp sampler2D d; uniform vec2 nf; float Z(vec2 q){ float z = textureLod(d, q, 0.).r * 2. - 1.; return 2. * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); }\n';
const V2 = () => new THREE.Vector2(), M4 = () => new THREE.Matrix4();
export class Post {
  /** ao: rays per point for the contact shadows (0: none); film: spots per point for the lens (0: no film camera); vol: steps along a view line for light in the air (0: none). */
  constructor(ren, ao, film = 0, vol = 0) {
    this.ren = ren; this.ao = ao; this.taps = film; this.film = film > 0; this.motion = 1; this.dt = 1 / 60; const T = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
    this.main = T({ depthBuffer: true, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); this.a = T(); this.b1 = T(); this.b2 = T(); this.c1 = T(); this.c2 = T(); if (film) { this.k = T(); this.g = T(); this.f = T(); }
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.quad); this.pv = M4(); this.pvOld = M4(); this.carOld = M4(); this.eye = new THREE.Vector3(); this.focus = 7;
    const M = (fs, un, tone = false) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 u;\n' + fs, uniforms: Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value: v }])), depthTest: false, depthWrite: false, toneMapped: tone }), depth = this.main.depthTexture;
    // Two sizes of contact shadow in one go: small corners (half a metre) and wide ones (under cars, along walls).
    if (ao) this.mAo = M(`${DEP} uniform vec2 px, tn;
      vec3 P(vec2 q){ q = (floor(q / px) + .5) * px; float e = Z(q); return vec3((q * 2. - 1.) * tn * e, -e); }
      void main(){ vec3 p = P(u); if (-p.z > 130.) { gl_FragColor = vec4(1., -p.z, 0., 1.); return; } vec2 c = (floor(u / px) + .5) * px; vec3 a = P(c + vec2(px.x, 0.)) - p, a2 = p - P(c - vec2(px.x, 0.)), b = P(c + vec2(0., px.y)) - p, b2 = p - P(c - vec2(0., px.y)); if (abs(a2.z) < abs(a.z)) a = a2; if (abs(b2.z) < abs(b.z)) b = b2; vec3 n = normalize(cross(a, b));
        float o = 0., s1 = 0., w = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283; vec2 k = 1. / (-p.z) / tn * .5;
        for (int i = 0; i < ${ao}; i++) { bool sm = i % 3 == 0; float r = sm ? .5 : 1.9, t = (float(i) + .6) / ${ao}., g = w + float(i) * 2.4; vec3 v = P(u + vec2(cos(g), sin(g)) * min(vec2(.16), r * k) * t) - p; float l = dot(v, v); o += max(0., dot(v, n) - .02 + p.z * .002) / (l + (sm ? .03 : .16)) * step(l, r * r * 2.2) * (sm ? .28 : 1.); }
        gl_FragColor = vec4(mix(clamp(1. - o * ${(2.1 / ao).toFixed(3)}, .22, 1.), 1., smoothstep(70., 130., -p.z)), -p.z, 0., 1.); }`, { d: depth, px: V2(), nf: V2(), tn: V2() });
    // Smoothed only between points of about the same distance, so no dark rim is left round a car. It takes away sky light, less where the sun shines.
    const AO = `uniform sampler2D ao; uniform vec2 pa; uniform float useAo; vec3 shade(vec3 k, float z){ if (useAo < .5) return k; float o = 0., w = 1e-4; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) { vec2 s = textureLod(ao, u + (vec2(i, j) - 1.5) * pa, 0.).rg; float q = max(.001, 1. - abs(s.g - z) / (.25 + z * .03)); o += s.r * q; w += q; } o /= w; return k * mix(o, 1., smoothstep(.55, 2.2, dot(k, vec3(.33))) * .45); }\n`, aoU = { ao: this.a.texture, pa: V2(), useAo: ao ? 1 : 0 };
    if (film) {
      // How far out of focus each point is, from the lens formula: opening = focal length / 1.8. In points of the picture, behind the focus positive.
      this.mK = M(`uniform sampler2D t; ${DEP}${AO} uniform vec3 lens; void main(){ float z = Z(u); gl_FragColor = vec4(shade(min(textureLod(t, u, 0.).rgb, vec3(40.)), z), clamp(lens.x * (z - lens.y) / z, -lens.z, lens.z)); }`, { t: this.main.texture, d: depth, nf: V2(), lens: new THREE.Vector3(), ...aoU });
      // Light of a point out of focus spreads over a disc. A spot counts only if its own disc reaches here, so sharp things don't bleed.
      this.mG = M(`uniform sampler2D t; uniform vec2 px; void main(){ vec4 c = textureLod(t, u, 0.); float r = abs(c.a), R = max(r, 1.); vec3 s = c.rgb; float w = 1.; if (r > .6) { float a = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283;
        for (int i = 0; i < ${film}; i++) { float q = sqrt((float(i) + .5) / ${film}.) * R, g = a + float(i) * 2.39996; vec4 v = textureLod(t, u + vec2(cos(g), sin(g)) * q * px, 0.); float m = smoothstep(q - 1., q + .5, abs(v.a)) * (c.a > 0. && v.a < -.5 ? .2 : 1.); s += v.rgb * m; w += m; } } gl_FragColor = vec4(s / w, r); }`, { t: this.k.texture, px: V2() });
      // The shutter is open for half of a film picture (1/48 second): each point is smeared along its own way across the picture. The player's vehicle has its own way.
      this.mF = M(`uniform sampler2D t, g; ${DEP} uniform mat4 inv, old, car, carOld; uniform vec3 box; uniform vec2 px; uniform float sh, near;
        vec3 at(vec2 q){ vec4 a = textureLod(t, q, 0.); return mix(a.rgb, textureLod(g, q, 0.).rgb, smoothstep(.5, 1.4, abs(a.a))); }
        void main(){ vec3 c = at(u); if (sh > 0.) { float z = textureLod(d, u, 0.).r; vec4 w = inv * vec4(vec3(u, z) * 2. - 1., 1.); w /= w.w; vec4 l = car * w; bool own = box.x > 0. && all(lessThan(abs(l.xyz - vec3(0., box.y + .13, 0.)), box)); if (own) w = carOld * l; vec4 o = old * w; vec2 v = (u - (o.xy / o.w * .5 + .5)) * sh * (own ? 1. : near > 0. ? smoothstep(near, near * 2.5, Z(u)) : 1.); if (o.w < .1) v = vec2(0.); float n = length(v / px), top = .022 / px.y; if (n > top) { v *= top / n; n = top; }
          if (n > 1.) { float j = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) - .5, W = 1.; for (int i = 0; i < ${film > 12 ? 10 : 6}; i++) { vec2 q = u + v * ((float(i) + .5 + j) / ${film > 12 ? 10 : 6}. - .5); if (!own && box.x > 0.) { vec4 e = inv * vec4(vec3(q, textureLod(d, q, 0.).r) * 2. - 1., 1.); e = car * (e / e.w); if (all(lessThan(abs(e.xyz - vec3(0., box.y + .13, 0.)), box))) continue; } c += at(q); W += 1.; } c /= W; } }
          gl_FragColor = vec4(c, 1.); }`, { t: this.k.texture, g: this.g.texture, d: depth, nf: V2(), inv: M4(), old: M4(), car: M4(), carOld: M4(), box: new THREE.Vector3(), px: V2(), sh: 0, near: 0 });
    }
    // Light in the air: along each view line the shadow picture is asked where the sun gets through, so rays stand between trees and pillars. At night the beams of the player's lamps.
    if (vol) { this.v1 = T(); this.v2 = T(); this.mV = M(`uniform highp sampler2D sh; ${DEP} uniform mat4 inv, shM; uniform vec3 eye, sun, col, lamp, way, lc; uniform float den;
      void main(){ float z = textureLod(d, u, 0.).r; vec4 w = inv * vec4(vec3(u, z) * 2. - 1., 1.); vec3 r = w.xyz / w.w - eye; float D = length(r), t = min(D, 120.); r /= D; float j = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))), s = 0., b = 0.;
        for (int i = 0; i < ${vol}; i++) { float x = (float(i) + j) / ${vol}., k = t * x * x, st = 2. * t * x / ${vol}.; vec3 p = eye + r * k; if (den > 0.) { vec4 q = shM * vec4(p, 1.); q.xyz /= q.w; s += st * (all(lessThan(abs(q.xy - .5), vec2(.5))) ? step(q.z, textureLod(sh, q.xy, 0.).r) : 1.) * exp(-k * .012) * exp(-max(0., p.y) * .03); }
          if (lc.x > 0.) for (int e = -1; e <= 1; e += 2) { vec3 v = p - lamp - vec3(way.z, 0., -way.x) * float(e) * .55; float a = dot(v, way), o = length(v - way * a) / max(.1, a * .24 + .06); b += st * step(0., a) * exp(-o * o * 2.) / (1. + a * a * .035); } }
        float c = dot(r, sun), g = .62; gl_FragColor = vec4(col * s * den * (.18 + (1. - g * g) / pow(1. + g * g - 2. * g * c, 1.5) * .3) + lc * b, 1.); }`, { d: depth, nf: V2(), sh: null, inv: M4(), shM: null, eye: new THREE.Vector3(), sun: null, col: new THREE.Color(), lamp: new THREE.Vector3(), way: new THREE.Vector3(), lc: new THREE.Color(), den: 0 }); }
    this.mBr = M('uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 1; i += 2) for (int j = -1; j <= 1; j += 2) c += min(texture2D(t, u + vec2(i, j) * px).rgb, vec3(12.)); c *= .25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.05, 2.6, l), 1.); }', { t: null, px: V2() });
    this.mBl = M('uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, u).rgb * .227; c += (texture2D(t, u + px * 1.385).rgb + texture2D(t, u - px * 1.385).rgb) * .316; c += (texture2D(t, u + px * 3.23).rgb + texture2D(t, u - px * 3.23).rgb) * .0703; gl_FragColor = vec4(c, 1.); }', { t: null, px: V2() });
    this.mOut = M(`uniform sampler2D t, b, c, v; ${ao ? DEP + AO : ''}
      void main(){ vec3 k = texture2D(t, u).rgb; ${ao ? 'if (useAo > .5) k = shade(k, Z(u));' : ''} ${vol ? 'k += texture2D(v, u).rgb;' : ''} k += texture2D(b, u).rgb * .22 + texture2D(c, u).rgb * .28; gl_FragColor = vec4(k, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 g = gl_FragColor.rgb; float l = dot(g, vec3(.3, .59, .11)); g = mix(vec3(l), g, 1.07); g = mix(g, g * g * (3. - 2. * g), .22); vec2 q = u - .5; g *= 1. - dot(q, q) * .34; gl_FragColor.rgb = g; }`, { t: this.main.texture, b: this.b1.texture, c: this.c1.texture, v: this.v1?.texture || null, ...(ao ? { d: depth, nf: V2(), ao: this.a.texture, pa: V2(), useAo: 1 } : {}) }, true);
  }
  size(w, h) { this.w = w; this.h = h; this.main.setSize(w, h); this.a.setSize(w >> 1, h >> 1); if (this.k) { this.k.setSize(w, h); this.f.setSize(w, h); this.g.setSize(w >> 1, h >> 1); } for (const r of [this.b1, this.b2, this.v1, this.v2]) r?.setSize(w >> 2, h >> 2); for (const r of [this.c1, this.c2]) r.setSize(w >> 4 || 1, h >> 4 || 1); }
  pass(m, to) { this.quad.material = m; this.ren.setRenderTarget(to); this.ren.render(this.sc, this.cam); }
  blur(src, a, b, w, h) { const m = this.mBl.uniforms; m.t.value = src; m.px.value.set(1 / w, 0); this.pass(this.mBl, b); m.t.value = b.texture; m.px.value.set(0, 1 / h); this.pass(this.mBl, a); }
  /** Takes the film camera away, and the pictures it needs. */
  noFilm() { this.film = false; for (const k of ['k', 'g', 'f']) { this[k]?.dispose(); this[k] = null; } }
  noAir() { this.mV = null; this.ren.setRenderTarget(this.v1); this.ren.setClearColor(0, 1); this.ren.clear(); this.ren.setClearColor(0, 0); }
  noAo() { this.ao = 0; if (this.mOut.uniforms.useAo) this.mOut.uniforms.useAo.value = 0; if (this.mK) this.mK.uniforms.useAo.value = 0; }
  dispose() { this.noFilm(); this.main.depthTexture.dispose(); for (const r of [this.main, this.a, this.b1, this.b2, this.c1, this.c2, this.v1, this.v2]) r?.dispose(); }
  /** shot: { focus: metres, art: how much stronger than the real lens, box: half size of the player's vehicle or null, root: its place, near: nothing closer is smeared } */
  render(scene, cam, shot = {}) {
    const R = this.ren, s = R.getDrawingBufferSize(V2()); if (s.x !== this.w || s.y !== this.h) this.size(s.x, s.y); const { w, h } = this, sh = R.shadowMap.autoUpdate, set = (m, k, ...v) => m.uniforms[k]?.value.set(...v);
    R.setRenderTarget(this.main); R.render(scene, cam); this.calls = R.info.render.calls; this.tris = R.info.render.triangles; R.shadowMap.autoUpdate = false; const t = Math.tan(cam.fov * Math.PI / 360); let src = this.main.texture;
    if (this.ao) { set(this.mAo, 'px', 1 / w, 1 / h); set(this.mAo, 'nf', cam.near, cam.far); set(this.mAo, 'tn', t * cam.aspect, t); this.pass(this.mAo, this.a); for (const m of [this.mOut, this.mK]) if (m) { set(m, 'pa', 2 / w, 2 / h); set(m, 'nf', cam.near, cam.far); } }
    if (this.mV) {
      const V = this.mV.uniforms, a = shot.air, lit = a && a.den > 0 && a.light.shadow.map?.depthTexture; if (lit || a?.lamp) { V.inv.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); V.eye.value.copy(cam.position); V.den.value = lit ? a.den : 0; V.sh.value = lit ? a.light.shadow.map.depthTexture : null; V.shM.value = a.light.shadow.matrix; V.sun.value = a.dir; V.col.value.copy(a.light.color).multiplyScalar(a.light.intensity); if (a.lamp) { V.lamp.value.copy(a.lamp.position); V.way.value.copy(a.lamp.target.position).sub(a.lamp.position).normalize(); V.lc.value.copy(a.lamp.color).multiplyScalar(a.beam); } else V.lc.value.setRGB(0, 0, 0); this.pass(this.mV, this.v1); this.blur(this.v1.texture, this.v1, this.v2, w >> 2, h >> 2); this.fogged = true; }
      else if (this.fogged) { this.fogged = false; R.setRenderTarget(this.v1); const c = R.getClearColor(new THREE.Color()), al = R.getClearAlpha(); R.setClearColor(0, 1); R.clear(); R.setClearColor(c, al); }
    }
    if (this.film) {
      const K = this.mK, G = this.mG, F = this.mF.uniforms, D = shot.focus || 7; this.focus += (D - this.focus) * Math.min(1, this.dt * 5); if (Math.abs(D - this.focus) > 40) this.focus = D; const f = .012 / t, d = Math.max(1, this.focus); set(K, 'nf', cam.near, cam.far); set(K, 'lens', f / 1.8 * f / (d - f) / .024 * h * .5 * (shot.art ?? 1.6), d, h * .012); this.pass(K, this.k); set(G, 'px', 1 / w, 1 / h); this.pass(G, this.g);
      this.pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const jump = !this.seen || this.eye.distanceTo(cam.position) > 6 || this.fov !== undefined && Math.abs(this.fov - cam.fov) > 3; F.inv.value.copy(this.pv).invert(); F.old.value.copy(this.pvOld); if (shot.root) { F.car.value.copy(shot.root.matrixWorld).invert(); F.carOld.value.copy(this.carOld); this.carOld.copy(shot.root.matrixWorld); } F.box.value.set(...(shot.root && shot.box || [0, 0, 0])); F.px.value.set(1 / w, 1 / h); F.nf.value.set(cam.near, cam.far); F.near.value = shot.near || 0; F.sh.value = jump ? 0 : this.motion * Math.min(1.2, 1 / 48 / Math.max(this.dt, .004));
      this.pvOld.copy(this.pv); this.eye.copy(cam.position); this.fov = cam.fov; this.seen = true; this.pass(this.mF, this.f); src = this.f.texture;
    }
    this.mOut.uniforms.t.value = src; if (this.mOut.uniforms.useAo) this.mOut.uniforms.useAo.value = this.ao && !this.film ? 1 : 0;
    this.mBr.uniforms.t.value = src; this.mBr.uniforms.px.value.set(1 / w, 1 / h); this.pass(this.mBr, this.b1); this.blur(this.b1.texture, this.b1, this.b2, w >> 2, h >> 2); this.blur(this.b1.texture, this.c1, this.c2, w >> 4 || 1, h >> 4 || 1); this.blur(this.c1.texture, this.c1, this.c2, w >> 4 || 1, h >> 4 || 1);
    this.pass(this.mOut, null); R.shadowMap.autoUpdate = sh;
  }
}
