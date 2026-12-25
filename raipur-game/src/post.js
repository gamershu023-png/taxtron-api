// Last step of the picture on stronger devices: soft contact shadows, glow round bright things, a little grading.
import * as THREE from 'three';
const VS = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export class Post {
  constructor(ren, ao) {
    this.ren = ren; this.ao = ao; const T = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
    this.main = T({ depthBuffer: true, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); this.a = T(); this.b1 = T(); this.b2 = T(); this.c1 = T(); this.c2 = T();
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.quad);
    const M = (fs, un, tone = false) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 u;\n' + fs, uniforms: Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value: v }])), depthTest: false, depthWrite: false, toneMapped: tone });
    this.mAo = M(`uniform highp sampler2D d; uniform vec2 px, nf, tn;
      vec3 P(vec2 q){ q = (floor(q / px) + .5) * px; float z = texture2D(d, q).r * 2. - 1.; float e = 2. * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); return vec3((q * 2. - 1.) * tn * e, -e); }
      void main(){ vec3 p = P(u); if (-p.z > 130.) { gl_FragColor = vec4(1.); return; } vec2 c = (floor(u / px) + .5) * px; vec3 a = P(c + vec2(px.x, 0.)) - p, a2 = p - P(c - vec2(px.x, 0.)), b = P(c + vec2(0., px.y)) - p, b2 = p - P(c - vec2(0., px.y)); if (abs(a2.z) < abs(a.z)) a = a2; if (abs(b2.z) < abs(b.z)) b = b2; vec3 n = normalize(cross(a, b));
        float r = 1.5, o = 0., w = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283; vec2 s = min(vec2(.16), r / (-p.z) / tn * .5);
        for (int i = 0; i < 10; i++) { float t = (float(i) + .6) / 10., g = w + float(i) * 2.4; vec3 v = P(u + vec2(cos(g), sin(g)) * s * t) - p; float l = dot(v, v); o += max(0., dot(v, n) - .03 + p.z * .002) / (l + .12) * step(l, r * r * 2.2); }
        gl_FragColor = vec4(mix(clamp(1. - o * .2, .25, 1.), 1., smoothstep(70., 130., -p.z))); }`, { d: this.main.depthTexture, px: new THREE.Vector2(), nf: new THREE.Vector2(), tn: new THREE.Vector2() });
    this.mBr = M('uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 1; i += 2) for (int j = -1; j <= 1; j += 2) c += min(texture2D(t, u + vec2(i, j) * px).rgb, vec3(12.)); c *= .25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.05, 2.6, l), 1.); }', { t: null, px: new THREE.Vector2() });
    this.mBl = M('uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, u).rgb * .227; c += (texture2D(t, u + px * 1.385).rgb + texture2D(t, u - px * 1.385).rgb) * .316; c += (texture2D(t, u + px * 3.23).rgb + texture2D(t, u - px * 3.23).rgb) * .0703; gl_FragColor = vec4(c, 1.); }', { t: null, px: new THREE.Vector2() });
    this.mOut = M(`uniform sampler2D t, ao, b, c; uniform vec2 px; uniform float useAo;
      void main(){ vec3 k = texture2D(t, u).rgb; if (useAo > .5) { float o = 0.; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) o += texture2D(ao, u + (vec2(i, j) - 1.5) * px).r; k *= o / 16.; }
        k += texture2D(b, u).rgb * .22 + texture2D(c, u).rgb * .28; gl_FragColor = vec4(k, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 g = gl_FragColor.rgb; float l = dot(g, vec3(.3, .59, .11)); g = mix(vec3(l), g, 1.07); g = mix(g, g * g * (3. - 2. * g), .22); vec2 q = u - .5; g *= 1. - dot(q, q) * .34; gl_FragColor.rgb = g; }`, { t: this.main.texture, ao: this.a.texture, b: this.b1.texture, c: this.c1.texture, px: new THREE.Vector2(), useAo: ao ? 1 : 0 }, true);
  }
  size(w, h) { this.w = w; this.h = h; this.main.setSize(w, h); this.a.setSize(w >> 1, h >> 1); for (const r of [this.b1, this.b2]) r.setSize(w >> 2, h >> 2); for (const r of [this.c1, this.c2]) r.setSize(w >> 4 || 1, h >> 4 || 1); }
  pass(m, to) { this.quad.material = m; this.ren.setRenderTarget(to); this.ren.render(this.sc, this.cam); }
  blur(src, a, b, w, h) { const m = this.mBl.uniforms; m.t.value = src; m.px.value.set(1 / w, 0); this.pass(this.mBl, b); m.t.value = b.texture; m.px.value.set(0, 1 / h); this.pass(this.mBl, a); }
  render(scene, cam) {
    const R = this.ren, s = R.getDrawingBufferSize(new THREE.Vector2()); if (s.x !== this.w || s.y !== this.h) this.size(s.x, s.y); const { w, h } = this, sh = R.shadowMap.autoUpdate;
    R.setRenderTarget(this.main); R.render(scene, cam); this.calls = R.info.render.calls; this.tris = R.info.render.triangles; R.shadowMap.autoUpdate = false;
    if (this.ao) { const a = this.mAo.uniforms, t = Math.tan(cam.fov * Math.PI / 360); a.px.value.set(1 / w, 1 / h); a.nf.value.set(cam.near, cam.far); a.tn.value.set(t * cam.aspect, t); this.pass(this.mAo, this.a); this.mOut.uniforms.px.value.set(2 / w, 2 / h); }
    this.mBr.uniforms.t.value = this.main.texture; this.mBr.uniforms.px.value.set(1 / w, 1 / h); this.pass(this.mBr, this.b1); this.blur(this.b1.texture, this.b1, this.b2, w >> 2, h >> 2); this.blur(this.b1.texture, this.c1, this.c2, w >> 4 || 1, h >> 4 || 1); this.blur(this.c1.texture, this.c1, this.c2, w >> 4 || 1, h >> 4 || 1);
    this.pass(this.mOut, null); R.shadowMap.autoUpdate = sh;
  }
}
