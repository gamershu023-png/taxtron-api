// Ghat run: down a winding forest road against the clock, with a ghost car of your own best run. Friends who start at the same time drive together.
// The roads are real; that they are a race course, the gates, the signs and the names of the courses are made up. tools/gc.js searched the roads:
// 2 to 4 km, as much mountain forest, bends and drop as the map has. [start x, z, finish x, z]
import * as THREE from 'three';
import { LITE, MB, rgb, canvas, ctex } from './geo.js';
import { Player } from './sim.js';
import { Friends } from './friends.js';

export const COURSES = { awapalli: [-15850,10582, -14595,10211], baloda: [13319,31058, 12660,28925], balrampur: [-14984,-5595, -16807,-7642], ambikapur: [14464,8285, 13393,6564], baikunthpur: [3044,-26779, 4898,-26904], balod: [-13354,398, -11501,1433], bhopalpatnam: [4452,22255, 5061,20891], bhanupratappur: [17636,24164, 17090,23025], bijapur: [-8558,-12079, -9732,-12140], chitrakot: [-6436,-18367, -6020,-17117], dalli: [2967,-12889, 1156,-12976], dantewada: [11985,14717, 10263,16373], dharamjaigarh: [-8850,-24715, -8756,-23196], dongargaon: [-28723,-12105, -30718,-14169], dongargarh: [-8922,1460, -7825,4084], janakpur: [13310,12108, 11643,9585], jashpur: [-13209,-28146, -12079,-30093], jagdalpur: [5964,21899, 6407,23778], kasdol: [4393,1568, 6550,995], kanker: [9751,-4009, 10311,-7169], katghora: [-2536,-7151, -2368,-5263], keshkal: [13655,-19705, 15350,-21195], khairagarh: [-443,-22750, 734,-21844], kawardha: [-8052,5513, -6968,6635], kondagaon: [-22640,29058, -23085,26477], konta: [-1675,-25553, -3100,-25935], lormi: [-4159,7032, -5821,8188], korba: [15529,-30776, 17408,-31365], mahasamund: [19216,25847, 19733,23214], mainpat: [-9803,12349, -8051,12166], mainpur: [-4436,-29113, -4217,-27036], manendragarh: [26610,6560, 28178,8839], mohla: [8958,-3991, 10255,-3943], narayanpur: [-13726,26119, -13078,27748], nagri: [458,-1064, 1869,299], pandariya: [-20975,20390, -19171,20263], pathalgaon: [1447,-45679, -821,-45041], pithora: [14282,-30441, 14043,-28586], pendra: [-18290,15230, -15497,13861], pratappur: [36457,26330, 34789,27185], pondi: [15169,18093, 15013,16575], ratanpur: [23613,17866, 22637,16134], raigarh: [22216,-10911, 22964,-13595], sakti: [-21647,-25322, -20781,-23015], saraipali: [18181,5868, 19046,4091], sarangarh: [-31858,1640, -33522,-128], sukma: [17849,-24983, 18967,-24178], surajpur: [-30295,8588, -29273,7837], wadrafnagar: [-29481,-32544, -30830,-31557] };
/** Where maps without a mountain road send the player: the Chilpi valley. */
export const BEST = 'pandariya';
const GAP = .25, YEL = rgb('#f5b81c'), DK = rgb('#17181a'), WH = rgb('#f6f0e2'), RED = rgb('#c5342b'), WOOD = rgb('#6b4a30');

export class Downhill {
  /** road: the way from start to finish as [x, z] points. */
  constructor(W, scene, road) {
    this.W = W; this.scene = scene; const p = [road[0]]; for (const q of road) if (Math.hypot(q[0] - p.at(-1)[0], q[1] - p.at(-1)[1]) > .5) p.push(q);
    const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); this.p = p; this.s = s; this.len = s.at(-1);
    const n = Math.max(3, Math.round(this.len / 480)); this.stops = Array.from({ length: n }, (_, i) => { const [x, z, dx, dz] = this.at(Math.min(this.len - 4, this.len * (i + 1) / n)); return { x, z, dx, dz, w: this.wide(x, z), name: i === n - 1 ? 'घाट के खाल्हे' : `मोड़ ${i + 1}`, en: i === n - 1 ? 'Finish' : `Point ${i + 1}` }; });
    this.drop = Math.max(0, W.land.h(...p[0]) - W.land.h(...p.at(-1))); this.build();
  }
  at(d) { const { p, s } = this; let i = 1; while (i < p.length - 1 && s[i] < d) i++; const l = s[i] - s[i - 1], t = Math.max(0, Math.min(1, (d - s[i - 1]) / l)), dx = (p[i][0] - p[i - 1][0]) / l, dz = (p[i][1] - p[i - 1][1]) / l; return [p[i - 1][0] + dx * l * t, p[i - 1][1] + dz * l * t, dx, dz]; }
  wide(x, z) { return this.W.nearest(x, z, 12)?.e.w || 6; }
  build() {
    const m = new MB(), g = this.group = new THREE.Group(), tex = this.tex = ctex(canvas(1024, 256, (x) => { for (const [i, a, b, c] of [[0, 'घाट दउड़', 'START', '#c5342b'], [1, 'पहुँच गेव!', 'FINISH', '#1f6a3c']]) { x.fillStyle = c; x.fillRect(i * 512, 0, 512, 256); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 96px "Baloo 2", "Noto Sans Devanagari", system-ui, sans-serif'; x.fillText(a, i * 512 + 256, 118); x.font = '700 66px "Baloo 2", system-ui, sans-serif'; x.fillText(b, i * 512 + 256, 212); } }));
    for (const [d, k] of [[6, 0], [this.len - 4, 1]]) {
      const [x, z, dx, dz] = this.at(d), w = this.wide(x, z) / 2 + 1.5, a = Math.atan2(dx, dz); for (const e of [-1, 1]) { const X = x + dz * w * e, Z = z - dx * w * e; m.cyl(X, 0, Z, .16, 5.4, WOOD, 7); m.cyl(X, 0, Z, .4, .5, WH, 8); for (let i = 0; i < 4; i++) m.cyl(X, 1 + i, Z, .175, .5, i % 2 ? WH : RED, 7); m.box(X, 5.4, Z + .4, .04, .5, .8, rgb('#e8751a'), a); }
      m.rod([x + dz * w, 5.3, z - dx * w], [x - dz * w, 5.3, z + dx * w], .09, WOOD, .09, 6); const N = Math.ceil(w * 2 / .8); for (let i = 0; i < N; i++) for (let j = 0; j < 2; j++) { const o = (i + .5) / N * 2 - 1; m.box(x + dz * w * o, .06, z - dx * w * o, w * 2 / N, .02, .6, (i + j) % 2 ? WH : DK, a); }
      const b = new THREE.BufferGeometry(), P = [], U = [], c = Math.min(w, 4.4); for (const f of [1, -1]) for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) { P.push(x + dz * c * u * -f - dx * .06 * f, 3.9 + v * 1.4, z - dx * c * u * -f - dz * .06 * f); U.push(k / 2 + (u + 1) / 4, v); } b.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); b.computeVertexNormals(); g.add(new THREE.Mesh(b, new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })));
    }
    // arrow boards on the outside of the bends
    let last = -60; for (let d = 40; d < this.len - 40; d += 6) { const A = this.at(d - 16), B = this.at(d + 16), t = Math.atan2(B[2] * A[3] - B[3] * A[2], A[2] * B[2] + A[3] * B[3]); if (Math.abs(t) < .55 || d - last < 14) continue; last = d; const [x, z, dx, dz] = this.at(d + 5), e = Math.sign(t), w = this.wide(x, z) / 2 + 1.5, nr = this.W.nearest(x - dz * w * e, z + dx * w * e, 9); if (nr && nr.d < nr.e.w / 2 + .8) continue;
      const X = x - dz * w * e, Z = z + dx * w * e, a = Math.atan2(-A[2], -A[3]), c = Math.cos(a), q = Math.sin(a); m.cyl(X, 0, Z, .06, 1.3, DK, 5); m.box(X, .75, Z, 1.15, 1.15, .06, YEL, a); const at = (u, y, o) => [X + c * u + q * o, y, Z - q * u + c * o], r = -e; for (const o of [.07, -.07]) for (const y of [.42, -.42]) m.rod(at(-.24 * r, 1.33 + y, o), at(.26 * r, 1.33, o), .075, DK, .075, 5); }
    const M = new THREE.Mesh(m.geo(), new THREE.MeshLambertMaterial({ vertexColors: true })); M.castShadow = !LITE.v; g.add(M); this.scene.add(g);
  }
  /** rec: an earlier run, { t, k: type, c: colour, p: [x, z, heading, ...] in tenths and hundredths, every quarter second }. */
  ghost(rec) {
    this.end(true); if (!rec?.p || rec.p.length < 12) return; const p = new Player(this.W, this.scene); p.setVehicle(rec.k, rec.c); p.man.visible = false; p.root.visible = true;
    p.root.traverse((o) => { if (!o.material) return; const f = (q) => { const n = q.clone(); n.transparent = true; n.opacity = .38; n.depthWrite = false; return n; }; o.material = Array.isArray(o.material) ? o.material.map(f) : f(o.material); o.castShadow = false; }); this.car = { rec, p, o: { x: 0, z: 0, y: 0, h: 0, v: 0, st: 0 } };
  }
  start() { this.rec = []; this.n = 0; }
  step(dt, t, P) {
    while (this.n * GAP <= t && this.n < 2400) { this.rec.push(Math.round(P.x * 10), Math.round(P.z * 10), Math.round(P.h * 100)); this.n++; }
    const c = this.car; if (!c) return; const r = c.rec.p, n = r.length / 3 - 1, u = Math.min(n - .001, t / GAP), i = Math.floor(u), f = u - i, o = c.o, x = (r[i * 3] + (r[i * 3 + 3] - r[i * 3]) * f) / 10, z = (r[i * 3 + 1] + (r[i * 3 + 4] - r[i * 3 + 1]) * f) / 10; let q = (r[i * 3 + 5] - r[i * 3 + 2]) / 100; q = Math.atan2(Math.sin(q), Math.cos(q)); const go = Math.hypot(x - o.x, z - o.z); o.x = x; o.z = z; o.h = r[i * 3 + 2] / 100 + q * f; o.v = dt > 0 ? Math.min(60, go / dt) : 0; o.y = 0; Friends.prototype.pose.call({ w: this.W }, c.p, o, { how: 0 }, Math.min(3, go), dt); c.p.root.visible = Math.hypot(x - P.x, z - P.z) > 5 && t < c.rec.t + 1;
  }
  /** How many seconds the ghost was slower (minus) or faster (plus) at metre d of the road. */
  gap(x, z, t) { const r = this.car?.rec.p; if (!r) return null; let b = 1e9, k = 0; for (let i = 0; i < r.length; i += 3) { const d = Math.hypot(r[i] / 10 - x, r[i + 1] / 10 - z); if (d < b) { b = d; k = i / 3; } } return b < 30 ? t - k * GAP : null; }
  end(car) { if (this.car) { const p = this.car.p; this.scene.remove(p.root, p.man); p.root.traverse((o) => { o.geometry?.dispose(); for (const q of [o.material].flat()) q?.dispose?.(); }); this.car = null; } if (car) return; this.scene.remove(this.group); this.group.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); this.tex.dispose(); }
}
/** Gold, silver and bronze by average speed in m/s. */
export const medal = (len, t) => { const v = len / t; return v > 18.5 ? 3 : v > 15 ? 2 : v > 11 ? 1 : 0; };
