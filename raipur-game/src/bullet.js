// The bullet train: Durg, Raipur, Bilaspur. It is imagined: no high-speed line is built or being built here, and the game says so.
// It runs on a track of its own, high above the real railway line, so it uses the course of that line from map.json. Between Raipur and
// Bilaspur it doesn't stop, so the ride goes from the map of Raipur straight to that of Bilaspur. The rest works as in metro.js.
import * as THREE from 'three';
import { FONT, LITE, MB, rgb } from './geo.js';
import { waiting } from './details.js';
import { Metro } from './metro.js';

/** For each map: the maps before and after, the station, and which end of the railway line is cut off there (the line ends at the station). */
const ON = { bhilai: { ends: [null, 'raipur'], st: 'durg' }, raipur: { ends: ['bhilai', 'bilaspur'], st: 'r' }, bilaspur: { ends: ['raipur', null], st: 'bsp' } };
const NAMES = { durg: ['दुर्ग', 'Durg'], r: ['रइपुर', 'Raipur'], bsp: ['बिलासपुर', 'Bilaspur'] }, END = [NAMES.durg, NAMES.bsp], RED = '#b8241f', COACH = 24, CARS = 6, TRACK = 1.95;

export class Bullet extends Metro {
  static on(W) { return ON[W.reg.id] && W.map.lines?.some((l) => l.id === 'main'); }
  get Y() { return 23; }
  get pl() { return 150; }
  get acc() { return 6; }
  get n() { return 1; }
  get pr() { return 1.15; }
  data() {
    const W = this.W, D = ON[W.reg.id], l = W.map.lines.find((q) => q.id === 'main'), s = l.st.find((q) => q[0] === D.st), n = NAMES[D.st], at = (i) => ({ hi: 'x', x: l.a[i] / 5, z: l.a[i + 1] / 5 }); this.id = 'bullet'; this.fast = true; this.nose = COACH * CARS / 2 + 3; this.name = ['बुलेट ट्रेन', 'Bullet train'];
    const stop = { id: D.st, hi: n[0], en: n[1], x: s[3], z: s[4] }, a = D.ends[0] ? 0 : null, P = []; for (let i = 0; i < l.a.length; i += 2) P.push(at(i)); let c = 0, b = 1e9; P.forEach((p, i) => { const d = Math.hypot(p.x - stop.x, p.z - stop.z); if (d < b) { b = d; c = i; } });
    this.path = a === null ? P.slice(c) : D.ends[1] ? P : P.slice(0, c + 1); return { ends: D.ends, from: stop, stops: [stop], v: 84 };
  }
  /** Along the railway, evenly spaced; the smoothing of the metro makes the bends wide. */
  course() {
    const out = []; let left = 0; for (let i = 1; i < this.path.length; i++) { let { x, z } = this.path[i - 1]; const q = this.path[i]; let d = Math.hypot(q.x - x, q.z - z); while (d >= left) { const t = left / d; x += (q.x - x) * t; z += (q.z - z) * t; out.push([x, z]); d -= left; left = 10; } left -= d; }
    let L = out; for (let k = 0; k < 12; k++) L = L.map((p, i) => { const w = Math.min(5, i, L.length - 1 - i); let x = 0, z = 0; for (let j = i - w; j <= i + w; j++) { x += L[j][0]; z += L[j][1]; } return [x / (2 * w + 1), z / (2 * w + 1)]; }); if (!this.ends[1]) { const [a, b] = [L[L.length - 1], L[L.length - 9]], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; for (let i = 0; i < 20; i++) L.push([a[0] + (a[0] - b[0]) / d * 10 * (i + 1), a[1] + (a[1] - b[1]) / d * 10 * (i + 1)]); }
    this.lay(L, null, this.ends[0] ? 900 : 200);
  }
  /** Free ground for the lifts, outside the roof, off the rails. */
  tower(m) { const W = this.W; for (let o = 14.5; o <= 70; o += 1.5) for (const u of [0, 10, -10, 22, -22, 36, -36, 50, -50]) for (const k of [1, -1]) { const x = m[0] + m[2] * u + m[3] * o * k, z = m[1] + m[3] * u - m[2] * o * k; if (W.hit(x, z, 3.6) || W.inWater(x, z) || this.deck0?.(x, z)) continue; let ok = true; for (const [a, b] of [[0, 0], [3, 3], [-3, 3], [3, -3], [-3, -3], [7, 0]]) if (W.track?.(x + m[2] * a + m[3] * b, z + m[3] * a - m[2] * b)) ok = false; for (const [e, i] of W.near(x, z, 14)) if (W.proj(e, i, x, z).d < e.w / 2 + 3.4) { ok = false; break; } if (ok) return { x, z, u, o: o * k, fx: x + m[2] * 5, fz: z + m[3] * 5 }; } return null; }
  boards() {
    const n = this.stn.length, k = LITE.v ? .5 : 1, w = 1024 * k, h = 100 * k, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = w; c.height = h * (n + 3); x.textAlign = 'center'; x.textBaseline = 'middle';
    const row = (i, a, b, bg) => { x.fillStyle = bg; x.fillRect(0, i * h, w, h); x.fillStyle = '#d9a441'; x.fillRect(0, (i + .92) * h, w, h * .08); x.fillStyle = '#fff'; x.font = `700 ${46 * k}px ${FONT}`; x.fillText(a, w / 2, i * h + h * .32, w * .95); x.font = `600 ${27 * k}px ${FONT}`; x.fillText(b, w / 2, i * h + h * .71, w * .95); }; this.stn.forEach((s, i) => row(i, `${s.hi} · बुलेट ट्रेन`, `${s.en} · Bullet train, imagined`, RED));
    x.fillStyle = RED; x.fillRect(0, n * h, w, h); x.save(); x.scale(3.3, 1); x.fillStyle = '#fff'; for (const [t, s, y] of [['बुलेट ट्रेन', 38, .27], ['Bullet train', 26, .6], ['कल्पना · imagined', 15, .84]]) { x.font = `700 ${s * k}px ${FONT}`; x.fillText(t, w / 6.6, (n + y) * h, w * .94 / 3.3); } x.restore();
    END.forEach((g, i) => { const last = !this.ends[i]; row(n + 1 + i, last ? 'आखिरी टेसन' : (i ? '' : '← ') + g[0] + (i ? ' →' : ''), last ? 'Last station' : 'To ' + g[1], '#17324f'); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; this.ink = new THREE.MeshBasicMaterial({ map: t, color: 0xdddddd }); this.rows = n + 3; this.net = this.name;
  }
  /** The name of the end of the line in that direction, or nothing if this is the end. */
  to(dir) { return this.ends[dir > 0 ? 1 : 0] ? END[dir > 0 ? 1 : 0] : null; }
  close(x, z, r) { let b = -1, d = r; this.stn.forEach((n, i) => { const e = Math.hypot(n.x - x, n.z - z); if (e < d) { d = e; b = i; } }); return b; }
  cars() {
    const W = this.W, w = rgb('#f3f5f7'), g = rgb('#17222b'), r = rgb(RED), d = rgb('#2a2e33'), q = rgb('#d9a441'), mk = (nose) => {
      const m = new MB(), l = COACH - .35, a = nose ? -l / 2 : -l / 2, b = nose ? l / 2 - 9 : l / 2, S = [[1.32, .5], [1.5, .95], [1.55, 1.75], [1.5, 2.5], [1.2, 3.2], [.6, 3.55], [0, 3.62]], ring = (z, k, y, f) => S.map(([x, h]) => [x * k, .45 + (h - .45) * y + f, z]);
      // the body is a skin through rings; at the nose they get narrow and low
      const R = [ring(a, 1, 1, 0), ring(b, 1, 1, 0)]; if (nose) for (const [t, k, y] of [[2.2, .985, .97], [4.4, .93, .84], [6.2, .82, .66], [7.8, .62, .47], [8.8, .36, .32], [9.2, .1, .2]]) R.push(ring(b + t, k, y, 0)); for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < S.length; j++) for (const s of [1, -1]) { const P = [R[i][j], R[i + 1][j], R[i + 1][j + 1], R[i][j + 1]].map(([x, y, z]) => [x * s, y, z]), glass = i >= 2 && i < 4 && j >= 3, c = glass ? g : j === 0 ? d : j === 1 ? w : w; if (s > 0) P.reverse(); m.quad(P[0], P[1], P[2], P[3], c); }
      for (const s of [1, -1]) { const L = b - a; m.box(s * 1.53, 1.72, (a + b) / 2, .06, .72, L - .5, g); m.box(s * 1.53, 1.18, (a + b) / 2, .07, .16, L, r); m.box(s * 1.525, 1.0, (a + b) / 2, .07, .06, L, q); for (let z = a + 2.6; z < b - 1.5; z += 2.1) m.box(s * 1.545, 1.72, z, .05, .72, .22, w); for (const z of nose ? [a + 1.4] : [a + 1.4, b - 1.4]) { m.box(s * 1.55, .62, z, .05, 2.05, 1.05, w); m.box(s * 1.57, 1.65, z, .05, .85, .6, g); } if (nose) m.box(s * .62, 1.02, b + 7.4, .34, .16, .5, rgb('#fff6d8'), s * -.35); }
      m.box(0, .02, (a + b) / 2, 2.4, .55, b - a - 1, d); if (!nose) { m.box(0, 3.55, 0, 1.5, .22, 7, rgb('#c3cad0')); m.rod([0, 3.7, 2], [0, 4.6, 1], .05, d, .05, 4); m.rod([0, 4.6, 1], [0, 5.2, 2.2], .04, d, .04, 4); m.box(0, 5.2, 2.2, 1.7, .05, .12, d); } return m.geo();
    };
    this.mid = new THREE.InstancedMesh(mk(false), W.shiny, 2 * (CARS - 2)); this.cab = new THREE.InstancedMesh(mk(true), W.shiny, 4); for (const o of [this.mid, this.cab]) { o.frustumCulled = false; o.castShadow = W.q.shadow > 0; this.scene.add(o); }
  }
  update(dt, P) {
    if (dt) for (const t of this.trains) this.drive(t, dt); const o = this.o, R = this.W.q.view + 90; let c = 0, m = 0;
    for (const t of this.trains) { const q = this.at(t.s), ok = Math.hypot(q[0] - P.x, q[1] - P.z) < R; for (let i = 0; i < CARS; i++) { const k = (CARS - 1) / 2 - i, s = t.s + k * COACH * t.dir, p = this.at(s, TRACK * t.dir), end = i === 0 || i === CARS - 1; o.position.set(p[0], ok ? this.Y + .1 : -80, p[1]); o.rotation.set(0, Math.atan2(p[2], p[3]) + (k * t.dir < 0 ? Math.PI : 0), 0); o.updateMatrix(); if (end) this.cab.setMatrixAt(c++, o.matrix); else this.mid.setMatrixAt(m++, o.matrix); } } this.cab.instanceMatrix.needsUpdate = this.mid.instanceMatrix.needsUpdate = true;
  }
  /** Tall plain pillars with one red ring. */
  paint(m, x, z, r) { m.cyl(x, 2.6, z, r + .04, .5, rgb(RED), LITE.v ? 8 : 12); m.cyl(x, 3.2, z, r + .04, .12, rgb('#d9a441'), LITE.v ? 8 : 12); }
  /** Masts with the wires above both tracks. */
  extra(m, s0, s1) {
    const S = rgb('#aeb8be'), y = this.Y, W = (s, o, h) => { const p = this.at(s); return [p[0] + p[3] * o, y + h, p[1] - p[2] * o]; }; for (let s = Math.ceil(s0 / 40) * 40; s < s1; s += 40) { if (this.stn.some((n) => Math.abs(n.s - s) < this.pl / 2 + 8)) continue; for (const k of [-1, 1]) { m.rod(W(s, 4.05 * k, .6), W(s, 4.05 * k, 7), .11, S, .09, 5); m.rod(W(s, 4.05 * k, 6.2), W(s, 1.4 * k, 6.2), .05, S, .05, 4); } }
    for (let s = s0; s < s1 - 1; s += 20) for (const k of [-1, 1]) m.rod(W(s, TRACK * k, 5.6), W(Math.min(s1, s + 20), TRACK * k, 5.6), .025, S, .025, 3);
  }
  station(m, g, n, i) {
    const [x, z, dx, dz] = n.m, a = n.h, y = this.Y, L = this.pl, A = (u, o) => [x + dx * u + dz * o, z + dz * u - dx * o], B = (u, h, o, w, t, d, c, tx = 1) => { const [X, Z] = A(u, o); m.box(X, h, Z, w, t, d, c, a, tx, 1, true); }, W1 = rgb('#eef0f2'), W2 = rgb('#c9ced3'), F = rgb('#d8cfbf'), G = rgb('#9fc4cf'), R = rgb(RED), D = rgb('#20272c'), Y2 = rgb('#f0c22e'), LI = rgb('#fff6d8'), St = rgb('#7d8a92'), lite = LITE.v;
    const nx = L / 6; for (let u = -L / 2 + nx / 2; u < L / 2; u += nx) for (const s of [-1, 1]) { // in pieces, so that the platforms follow a bend
      const b = (du, h, o, w, t, d, c) => B(u + du, h, o, w, t, d, c); b(0, y - 1.1, s * 8.2, 8, 1.95, nx + .1, W2); b(0, y + .85, s * 8.2, 8, .08, nx + .1, F); b(0, y + .93, s * 4.65, .4, .03, nx + .1, Y2); b(0, y + .93, s * 12.05, .12, 2.6, nx + .1, G); b(0, y + 3.5, s * 12.05, .3, .25, nx + .1, R); b(0, y - 1.15, s * 12.15, .3, .5, nx + .1, R);
      for (let q = -nx / 2 + 1.4; q < nx / 2; q += 5.6) b(q, y + .93, s * 4.42, .1, 1.3, 2.8, G);
    }
    // a roof like a wave: white ribs, with a strip of glass along the middle
    const V = [], N = lite ? 8 : 12, H = (t) => y + 6.4 + Math.cos(t * 1.35) * 4.2; for (let k = 0; k <= N; k++) { const t = -1 + 2 * k / N; V.push([t * 14.5, H(t)]); } const e = L / 2 + 3, seg = lite ? 5 : 10; for (let j = 0; j < seg; j++) { const u0 = -e + 2 * e * j / seg, u1 = -e + 2 * e * (j + 1) / seg, up = (j) => Math.sin(j / seg * Math.PI * 5) * .5; for (let k = 0; k < N; k++) { const p = (u, q, d) => { const [X, Z] = A(u, V[q][0]); return [X, V[q][1] + d, Z]; }, c = Math.abs(k + .5 - N / 2) < 1.1 ? G : W1, h0 = up(j), h1 = up(j + 1); m.quad(p(u0, k + 1, h0), p(u0, k, h0), p(u1, k, h1), p(u1, k + 1, h1), c); m.quad(p(u0, k, h0 - .15), p(u0, k + 1, h0 - .15), p(u1, k + 1, h1 - .15), p(u1, k, h1 - .15), c === G ? G : rgb('#dfe3e6')); } }
    for (let u = -e + 9; u <= e - 8; u += 22) for (const s of [-1, 1]) { const [X, Z] = A(u, s * 11.2), [X1, Z1] = A(u, s * 7.6); m.rod([X, y + .9, Z], [X1, y + 9.3, Z1], .22, W1, .16, 6); const [X2, Z2] = A(u, s * 13.4); m.rod([X, y + 3.2, Z], [X2, y + 6.9, Z2], .14, W1, .1, 5); }
    for (const s of [-1, 1]) {
      for (const u of [-50, -18, 18, 50]) { const [X, Z] = A(u, s * 11.95); this.sign(g, i, X, y + 2.2, Z, 11, 1.1, a + (s > 0 ? -Math.PI / 2 : Math.PI / 2)); const [X1, Z1] = A(u, s * 12.2); this.sign(g, i, X1, y + 1.6, Z1, 16, 1.6, a + (s > 0 ? Math.PI / 2 : -Math.PI / 2)); }
      for (const u of [-34, 34]) { B(u, y + 3.7, s * 8, 4.6, 1.1, .14, D); for (const q of [-2, 2]) B(u, y + 4.8, s * 8 + q, .06, 3.4, .06, St); for (const f of [-1, 1]) { const [X, Z] = A(u + f * .09, s * 8); this.sign(g, this.rows - (s > 0 ? 1 : 2), X, y + 3.76, Z, 4.4, .98, a + (f > 0 ? 0 : Math.PI)); } }
      for (let u = -60; u <= 60; u += 20) { B(u, y + .93, s * 10.6, .6, .45, 3, R); B(u, y + 1.38, s * 10.9, .08, .5, 3, R); } for (const u of [-46, -6, 26, 66]) { B(u, y + .93, s * 9.8, 1, .55, 1, W2); const [X, Z] = A(u, s * 9.8); m.ball(X, y + 1.95, Z, .6, .75, .6, rgb('#5d8f3c'), rgb('#3c6428'), 7, 5); } if (!lite) for (let u = -66; u <= 66; u += 12) B(u, y + 5.6, s * 9, .3, .1, 4, LI);
      const P = []; for (let k = 0; k < (lite ? 6 : 16); k++) { const h = (k * 7 + (s > 0 ? 3 : 0)) % 17; P.push([-58 + k * (lite ? 20 : 7.6) + h * .15, s * (5.9 + (h % 5) * .5), k * 5 + (s > 0 ? 2 : 0)]); } waiting(m, A, P, y + .93, a);
    }
    for (const q of [-1, 1]) { const [X, Z] = A(q * (e + .1), 0); this.sign(g, i, X, y + 7.4, Z, 15, 1.7, a + (q > 0 ? 0 : Math.PI)); }
    if (!n.t) return; const { u, o } = n.t, s = Math.sign(o), w = Math.abs(o) - 3 - 12.2; // glass lift tower and the bridge from it to the platform
    B(u, 0, o, 5.6, y + 4, 5.6, G); for (const [p, q] of [[-2.7, -2.7], [2.7, -2.7], [-2.7, 2.7], [2.7, 2.7]]) B(u + p, 0, o + q, .5, y + 4.2, .5, W1); for (let h = 3.9; h < y + 3; h += 3.8) B(u, h, o, 5.9, .3, 5.9, W1); B(u, y + 4.1, o, 6.6, .35, 6.6, R); if (w > 0) { const c = s * (12.2 + w / 2); B(u, y + .4, c, w + .4, .5, 3.4, W2); for (const q of [-1.7, 1.7]) B(u + q, y + .9, c, w + .4, 2.2, .08, G); B(u, y + 3.2, c, w + .4, .2, 3.8, W1); }
    B(u + 2.95, 0, o, 3, 2.8, .16, D); B(u + 3.8, 3, o, 5.4, .2, 2.2, R); for (const q of [1, -1]) { const [X, Z] = A(u + q * 3.08, o); this.sign(g, this.rows - 3, X, 4.2, Z, 5.2, 1.7, a + (q > 0 ? 0 : Math.PI)); }
    for (const q of [-3.6, 3.6]) { const [X, Z] = A(u + 4, o + q); if (this.W.hit(X, Z, .1)?.[3]) continue; B(u + 4, 0, o + q, .9, .6, .9, rgb('#b5563a')); m.ball(X, 1.05, Z, .52, .6, .52, rgb('#5d8f3c'), rgb('#3c6428'), 7, 5); }
  }
}
