// Rain, the train, and the radio. The music is made here in code, there are no recordings.
import * as THREE from 'three';
import { MB, rgb, U, LITE } from './geo.js';

export class Rain {
  constructor(scene, n) {
    const p = new Float32Array(n * 6); for (let i = 0; i < n; i++) { const x = Math.random() * 44, y = Math.random() * 24, z = Math.random() * 44; p.set([x, y, z, x, y, z], i * 6); } const e = new Float32Array(n * 2); for (let i = 0; i < n; i++) e[i * 2 + 1] = 1;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('end', new THREE.BufferAttribute(e, 1));
    this.m = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: U.time, c: { value: new THREE.Vector3() }, vel: { value: new THREE.Vector2() } }, vertexShader: 'attribute float end; uniform float time; uniform vec3 c; uniform vec2 vel; varying float a; void main(){ vec3 q = position; q.y -= time * 21.; q = mod(q - c, vec3(44., 24., 44.)) + c - vec3(22., 9., 22.); vec3 d = vec3(.05 - vel.x * .012, .62, .02 - vel.y * .012); q += d * end; a = .34 * (1. - end * .8) * smoothstep(1., 4., distance(q, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }', fragmentShader: 'varying float a; void main(){ gl_FragColor = vec4(.8, .86, .92, a); }' })); this.m.frustumCulled = false; this.m.visible = false; scene.add(this.m);
  }
  update(cam, P) { this.m.visible = U.wet.value > 0; if (this.m.visible) { this.m.material.uniforms.c.value.copy(cam.position); this.m.material.uniforms.vel.value.set(P.vx, P.vz); } }
}

/** A blue passenger train that runs along the longest track in the map. */
// Radio: an original loop with a dholak-like beat, a drone and a flute that makes up its own phrases.
const SC = [0, 2, 4, 7, 9, 12, 14, 16];
export class Radio {
  constructor(snd) { this.snd = snd; this.on = false; this.t = 0; this.i = 0; this.n = 3; this.sta = 0; }
  toggle() { this.on = !this.on; const a = this.snd.ac; if (this.on && a) { this.t = a.currentTime + .08; this.i = 0; this.sta = Math.random() * 3 | 0; } return this.on; }
  update() { const a = this.snd.ac; if (!this.on || !a) return; const bpm = [104, 92, 118][this.sta], st = 60 / bpm / 4, root = [220, 196, 247][this.sta]; if (this.t < a.currentTime) this.t = a.currentTime + .05; while (this.t < a.currentTime + .25) { this.note(this.i++, this.t, st, root); this.t += st; } }
  hit(f, to, d, v, T, type = 'sine') { const a = this.snd.ac, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, T); o.frequency.exponentialRampToValueAtTime(to, T + d * .7); g.gain.setValueAtTime(v, T); g.gain.exponentialRampToValueAtTime(.001, T + d); o.connect(g); g.connect(this.snd.out); o.start(T); o.stop(T + d + .02); }
  note(i, T, st, root) {
    const s = i % 16, bar = Math.floor(i / 16); if ([0, 6, 8, 11].includes(s)) this.hit(128, 62, .24, s ? .2 : .3, T); if ([2, 4, 7, 10, 12, 14, 15].includes(s)) this.hit(430, 330, .07, s % 4 ? .07 : .11, T, 'triangle'); if (s % 2 === 0) this.hit(5200, 4200, .025, .018, T, 'square');
    if (s === 0) for (const k of [.5, .75]) { const a = this.snd.ac, o = a.createOscillator(), g = a.createGain(); o.type = 'triangle'; o.frequency.value = root * k; g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(.035, T + .2); g.gain.linearRampToValueAtTime(0, T + st * 16); o.connect(g); g.connect(this.snd.out); o.start(T); o.stop(T + st * 16 + .05); }
    if (bar % 4 < 3 && s % 2 === 0 && Math.random() < (s % 4 ? .38 : .75)) { this.n = Math.max(0, Math.min(7, this.n + [-2, -1, -1, 1, 1, 2][Math.random() * 6 | 0])); if (s === 0 && bar % 4 === 0) this.n = 5; const a = this.snd.ac, o = a.createOscillator(), l = a.createOscillator(), lg = a.createGain(), g = a.createGain(), d = st * (Math.random() < .4 ? 4 : 2), f = root * 2 * 2 ** (SC[this.n] / 12); o.type = 'sine'; o.frequency.setValueAtTime(f * .97, T); o.frequency.linearRampToValueAtTime(f, T + .05); l.frequency.value = 5.5; lg.gain.value = f * .009; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(.075, T + .04); g.gain.setValueAtTime(.06, T + d * .7); g.gain.linearRampToValueAtTime(0, T + d); o.connect(g); g.connect(this.snd.out); o.start(T); l.start(T); o.stop(T + d + .02); l.stop(T + d + .02); }
  }
}

/** Traffic lights where main roads cross. Where they stand is a guess, not map data. */
export class Signals {
  constructor(scene, W) {
    this.ap = []; const m = new MB(), St = rgb('#3d4347'), Y = rgb('#e8b820'), seeds = W.nodes.filter((n) => n.e.length > 2 && !n.e.some((e) => e.br) && n.e.filter((e) => e.k <= 2).length > 1), used = [];
    const rank = (n) => n.e.reduce((a, e) => a + (e.k <= 2 ? 4 - e.k : 0), 0); seeds.sort((a, b) => rank(b) - rank(a)); const G = new Map(), key = (x, z) => Math.floor(x / 50) * 4096 + Math.floor(z / 50); for (const n of W.nodes) { const k = key(n.x, n.z), l = G.get(k); if (l) l.push(n); else G.set(k, [n]); }
    for (const c of seeds) {
      if (used.length >= (LITE.v ? 70 : 110)) break; if (used.some((q) => Math.hypot(q.x - c.x, q.z - c.z) < 210)) continue;
      const near = [-50, 0, 50].flatMap((a) => [-50, 0, 50].flatMap((b) => G.get(key(c.x + a, c.z + b)) || [])).filter((n) => Math.hypot(n.x - c.x, n.z - c.z) < 42), S = new Set(near), L = [];
      for (const n of near) for (const e of n.e) {
        if (e.br || e.k > 3 || e.len < 38) continue; const A = W.nodes[e.a], B = W.nodes[e.b], end = B === n; if (S.has(A) && S.has(B)) continue; if (!end && e.o) continue; if (n.e.length < 3) continue;
        const d = W.dirAt(e, n), dx = -d[0], dz = -d[1], back = 11.5, w = e.w / 2; L.push({ e, end, dx, dz, w: e.w, two: !e.o, k: e.k, x: n.x + d[0] * back, z: n.z + d[1] * back, back });
      }
      if (L.filter((a) => a.k <= 2).length < 3) continue; const r = L[0]; for (const a of L) a.ph = Math.abs(a.dx * r.dx + a.dz * r.dz) > .7 ? 0 : 1; if (!L.some((a) => a.ph)) continue;
      const g = { x: c.x, z: c.z, off: (c.x * 7 + c.z * 3 & 31) }; used.push(g); for (const a of L) { a.g = g; const free = (q) => !W.onRoad(a.e, a.x + a.dz * q, a.z - a.dx * q, .1); let o = a.w / 2 + .7, sd = 1, far = 0; if (!free(o)) { if (!a.two && free(-o)) sd = -1; else { while (far < 10 && !free(o + far)) far++; if (far === 10) far = 0; } } o += far; /* the post never stands on a road next to this one */ const x = a.x + a.dz * o * sd, z = a.z - a.dx * o * sd; if (W.hit(x, z, .3)) { a.g = null; continue; } W.solid(x, z, .2);
        const h = Math.atan2(-a.dx, -a.dz), arm = Math.min(4.2, a.w / (a.two ? 2 : 1)) * sd + far; m.cyl(x, 0, z, .1, 5.7, St, 7, 'y', .07); for (let i = 0; i < 3; i++) m.box(x, i * .5, z, .24, .25, .24, i % 2 ? St : Y); m.box(x - a.dz * arm / 2, 5.5, z + a.dx * arm / 2, Math.abs(arm), .1, .1, St, h);
        a.L = [[x - a.dx * .16, 3.0, z - a.dz * .16], [x - a.dz * arm - a.dx * .16, 4.75, z + a.dx * arm - a.dz * .16]]; for (const p of a.L) m.box(p[0] + a.dx * .16, p[1] - .16, p[2] + a.dz * .16, .42, 1.22, .26, St, h); (a.e.sg ||= [null, null])[a.end ? 1 : 0] = a; this.ap.push(a); }
    }
    this.used = used; this.ap = this.ap.filter((a) => a.g); const N = this.ap.length * 6; if (N) W.split(m.geo(), W.plain); this.I = new THREE.InstancedMesh(new THREE.SphereGeometry(.145, 8, 6), new THREE.MeshBasicMaterial({ toneMapped: false }), Math.max(1, N)); this.I.frustumCulled = false; this.I.count = N;
    const M = new THREE.Matrix4(); let i = 0; for (const a of this.ap) for (const p of a.L) for (let k = 0; k < 3; k++) { M.makeTranslation(p[0], p[1] + .82 - k * .37, p[2]); this.I.setMatrixAt(i, M); this.I.setColorAt(i++, new THREE.Color(.05, .05, .05)); } scene.add(this.I); this.t = -1; this.now = 0;
  }
  /** 0 red, 1 amber, 2 green */
  state(a) { let t = (this.now + a.g.off) % 30; if (a.ph) t = (t + 15) % 30; return t < 12.5 ? 2 : t < 14.5 ? 1 : 0; }
  update(now) { this.now = now; if (now - this.t < .25 && now >= this.t) return; this.t = now; const C = this.C ||= [[2.6, .12, .06], [2.4, 1.2, .08], [.1, 2.2, .55]].map((c) => new THREE.Color(...c)), D = this.D ||= [[.16, .02, .02], [.14, .08, .01], [.01, .12, .04]].map((c) => new THREE.Color(...c)); let i = 0; for (const a of this.ap) { const s = this.state(a); for (let q = 0; q < 2; q++) for (let k = 0; k < 3; k++) this.I.setColorAt(i++, k === s ? C[k] : D[k]); } if (this.I.instanceColor) this.I.instanceColor.needsUpdate = true; }
  /** The red light the player has just driven through, if any. */
  jumped(P) { let hit = null; for (const a of this.ap) { const dx = P.x - a.x, dz = P.z - a.z; if (Math.abs(dx) > 25 || Math.abs(dz) > 25) { a.p = null; continue; } const f = dx * a.dx + dz * a.dz, l = dx * a.dz - dz * a.dx, was = a.p; a.p = f; if (was !== null && was !== undefined && was < 0 && f >= 0 && f - was < 3 && l > (a.two ? -.3 : -a.w / 2 - .5) && l < a.w / 2 + 1 && this.state(a) === 0) hit = a; } return hit; }
}
/** Fireworks at night over the lake front, and all over the town around New Year. One set of points, moved here. */
export class Fireworks {
  constructor(scene, at, party) {
    this.at = at; this.party = party; this.N = 80; this.S = Array.from({ length: 5 }, (_, i) => ({ t: 9, wait: i * .9, p: [0, 0, 0], c: [1, 1, 1], v: Array.from({ length: this.N }, () => { const a = Math.random() * 6.283, y = Math.random() * 2 - 1, r = Math.sqrt(1 - y * y), k = 17 * (.86 + Math.random() * .2); return [Math.sin(a) * r * k, y * k, Math.cos(a) * r * k]; }) }));
    const cv = document.createElement('canvas'); cv.width = cv.height = 32; { const x = cv.getContext('2d'), r = x.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, '#fff'); r.addColorStop(.3, '#ffffffcc'); r.addColorStop(1, '#fff0'); x.fillStyle = r; x.fillRect(0, 0, 32, 32); } const dot = new THREE.CanvasTexture(cv);
    const g = this.geo = new THREE.BufferGeometry(), n = this.N * 5; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    this.m = new THREE.Points(g, new THREE.PointsMaterial({ map: dot, size: 3, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false })); this.m.frustumCulled = false; this.m.visible = false; scene.add(this.m);
  }
  update(dt, night, x, z) {
    let [cx, cz] = this.at; const near = Math.hypot(cx - x, cz - z) < 900; const on = this.m.visible = night && (near || this.party); if (!on) return; if (!near) { cx = x; cz = z; }
    const P = this.geo.attributes.position, C = this.geo.attributes.color, HUE = [[1, .32, .12], [1, .75, .2], [.3, 1, .4], [.35, .6, 1], [1, .35, .8], [1, .95, .8]];
    this.S.forEach((s, i) => {
      s.t += dt; if (s.t > 4.2) { s.wait -= dt; if (s.wait < 0) { const a = Math.random() * 6.283, r = near ? 25 + Math.random() * 60 : 130 + Math.random() * 110; s.t = 0; s.wait = Math.random() * 1.6; s.p = [cx + Math.sin(a) * r, 55 + Math.random() * 35, cz + Math.cos(a) * r]; s.c = HUE[Math.random() * HUE.length | 0]; } }
      const up = 1.1, e = s.t - up, k = e > 0 ? (1 - Math.exp(-1.5 * e)) / 1.5 : 0, f = e > 0 ? Math.max(0, 1 - e / 2.9) ** 1.5 * 2.2 : s.t > 4 ? 0 : 1.2; for (let j = 0; j < this.N; j++) { const v = s.v[j], q = i * this.N + j, tw = e > 1.4 ? .45 + .55 * Math.random() : 1; if (e > 0) P.setXYZ(q, s.p[0] + v[0] * k, s.p[1] + v[1] * k - 2.2 * e * e, s.p[2] + v[2] * k); else P.setXYZ(q, s.p[0], s.p[1] * (1 - (1 - s.t / up) ** 2) - j * .06, s.p[2]); const g = e > 0 ? f * tw : j < 14 ? f * (1 - j / 14) : 0; C.setXYZ(q, s.c[0] * g, s.c[1] * g, s.c[2] * g); }
    }); P.needsUpdate = C.needsUpdate = true;
  }
}
