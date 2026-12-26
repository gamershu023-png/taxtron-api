// How the maps hang together: signs over the roads that lead into the next map, and the map of all maps.
// links.json and world.json are made by build-links.cjs.
import AREAS from '../areas.json';
import LINKS from './links.json';
import { FONT, LITE, rgb } from './geo.js';
import { DISTRICTS, REGIONS } from './places.js';
import { LINE } from './under.js';

/** The maps you can drive into from this one. */
export const nextTo = (id) => [...new Set((LINKS[id] || []).map((l) => l[5]))];
export const linksOf = (id) => LINKS[id];

/** Signs shortly before the end of the map: a gantry over main roads, a board on a post beside smaller ones. */
export function roadSigns(S, sign) {
  const W = S.W, m = S.m, ST = rgb('#7c868c'), BK = rgb('#0b5a3c'), row = {}; S.links = [];
  for (const [lon, lat, a, w, k, to] of LINKS[W.reg.id] || []) {
    const R = REGIONS[to], [x, z] = W.at(lon, lat), dx = Math.sin(a), dz = Math.cos(a), at = (o, u = 0) => [x + dz * o + dx * u, z - dx * o + dz * u], sg = row[to] ||= sign('↑ ' + R.hi, R.en.toUpperCase(), '#0b5a3c', '#ffffff'); // o: metres to the left of the road's middle
    const ok = (o) => { const [X, Z] = at(o); return !W.hit(X, Z, .5) && !W.inWater(X, Z) && !W.onRoad(null, X, Z, .5); }, side = (s) => { for (let o = w / 2 + 1.1; o < w / 2 + 5; o += .6) if (ok(o * s)) return o * s; return null; }, l = side(1), r = side(-1); if (l === null) continue;
    const post = (o, h) => { const [X, Z] = at(o); m.cyl(X, 0, Z, .17, h, ST, 8); m.box(X, 0, Z, .7, .3, .7, rgb('#c9c2b2'), a); W.solid(X, Z, .3); };
    if (k <= 2 && r !== null) { const h = 6, c = (l + r) / 2, L = l - r, bw = Math.min(9.6, Math.max(7, L - 1)); post(l, h + 1.6); post(r, h + 1.6); { const [X, Z] = at(c); for (const y of [h - .1, h + 1.4]) m.box(X, y, Z, L, .16, .16, ST, a); } const [X, Z] = at(c, -.12); m.box(X, h, Z, bw + .3, 1.6, .1, BK, a); const [X1, Z1] = at(c, -.19); S.pic(X1, h + .1, Z1, bw, 1.4, a + Math.PI, sg); }
    else { const h = 2.4, bw = 6.6, c = l + bw / 2 - .5; post(l, h + 1.1); if (ok(l + bw - 1)) post(l + bw - 1, h + 1.1); const [X, Z] = at(c, -.2); m.box(X, h, Z, bw + .2, 1.1, .08, BK, a); const [X1, Z1] = at(c, -.26); S.pic(X1, h + .06, Z1, bw, .98, a + Math.PI, sg); }
    W.open.push([x, z, 9]); S.links.push({ x, z, to, a });
  }
}

/** A colour for every district, so that no two neighbours share one. */
const HUE = []; DISTRICTS.forEach((d, n) => { const near = new Set(d[2].flatMap(nextTo)), used = DISTRICTS.map((e, m) => m < n && e[2].some((k) => near.has(k)) ? HUE[m] : -1); let c = n % 7; for (let i = 0; i < 7 && used.includes(c); i++) c = (c + 1) % 7; HUE.push(c); });
const TINT = ['#f3c9a0', '#cfe0a6', '#a9d8c9', '#f4dc8c', '#e6bcd0', '#b9cdea', '#d9c6ec'], M = 103800, N = 110700;
let world = null;
/** Draws all maps into the canvas: areas, main roads, railway, metro and bullet train. Returns a function that says which map lies under a point. */
export async function loadWorld() { const d0 = document.documentElement.dataset; world ||= await (await fetch((d0.base || './') + 'world.json' + (d0.v ? '?v=' + d0.v : ''))).json(); }
export function worldMap(c, cur, lon0, lat0, w) {
  const B = [1e9, 1e9, -1e9, -1e9], P = {}; for (const k in AREAS) { const A = AREAS[k], rect = (b) => [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]]; P[k] = [A.poly || rect(A.b), ...(A.plus || []).map(rect)]; for (const l of P[k]) for (const [x, y] of l) { B[0] = Math.min(B[0], x); B[1] = Math.min(B[1], y); B[2] = Math.max(B[2], x); B[3] = Math.max(B[3], y); } }
  const pad = 26, s = (w - 2 * pad) / ((B[2] - B[0]) * M), h = (B[3] - B[1]) * N * s + 2 * pad, D = Math.min(2, devicePixelRatio || 1, Math.sqrt((LITE.v ? 5e6 : 12e6) / (w * h))), X = (x) => pad + (x - B[0]) * M * s, Y = (y) => pad + (B[3] - y) * N * s;
  c.width = w * D; c.height = h * D; c.style.width = w + 'px'; c.style.height = h + 'px'; const x = c.getContext('2d'); x.scale(D, D); x.fillStyle = '#efe6d2'; x.fillRect(0, 0, w, h); x.lineJoin = x.lineCap = 'round'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const poly = (l) => { x.beginPath(); for (const [a, b] of l) x.lineTo(X(a), Y(b)); x.closePath(); }, line = (l, col, lw, dash = []) => { x.strokeStyle = col; x.lineWidth = lw; x.setLineDash(dash); x.beginPath(); for (let i = 0; i < l.length; i += 2) x.lineTo(X(l[i]), Y(l[i + 1])); x.stroke(); x.setLineDash([]); };
  const order = Object.keys(AREAS).sort((a, b) => !!AREAS[b].poly - !!AREAS[a].poly), tint = (k) => TINT[HUE[DISTRICTS.findIndex((q) => q[2].includes(k))]]; for (const k of order) for (const l of P[k]) { poly(l); x.fillStyle = tint(k); x.fill(); x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.stroke(); }
  for (const l of P[cur]) { poly(l); x.strokeStyle = '#c1121f'; x.lineWidth = 3; x.stroke(); }
  for (const l of world.road) line(l, '#8a6a3a', 3.4); for (const l of world.road) line(l, '#fffaf0', 1.8); for (const k in world.rail) for (const l of world.rail[k]) line(l, '#3b3f45', 1.6, [5, 3]);
  const under = [0, 1].map((n) => LINE.filter((q) => (q.l | 0) === n)); for (const l of under) line(l.flatMap((q) => [q.lon, q.lat]), '#5a2f8a', 2.6, [2, 5]); for (const k in world.metro) line(world.metro[k], '#12707a', 3);
  for (const k in world.stn) for (let i = 0; i < world.stn[k].length; i += 2) { x.fillStyle = '#fff'; x.strokeStyle = '#12707a'; x.lineWidth = 1.4; x.beginPath(); x.arc(X(world.stn[k][i]), Y(world.stn[k][i + 1]), 2.3, 0, 7); x.fill(); x.stroke(); } for (const l of under) for (const q of l) { x.fillStyle = '#5a2f8a'; x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.beginPath(); x.arc(X(q.lon), Y(q.lat), 4.4, 0, 7); x.fill(); x.stroke(); }
  const bl = ['bhilai', 'raipur', 'bilaspur'].flatMap((k) => world.bullet[k]); line(bl, '#fff', 5.5); line(bl, '#b8241f', 3); for (const k in world.bst) { const [a, b] = world.bst[k]; x.fillStyle = '#b8241f'; x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.rect(X(a) - 6, Y(b) - 6, 12, 12); x.fill(); x.stroke(); }
  const name = {}, boxes = []; for (const k of order.slice().reverse()) { const R = REGIONS[k], [a, b] = world.hub[k], big = w > 900, f = big ? 17 : 13, t = R.hi, on = k === cur; x.font = `700 ${f}px ${FONT}`; const tw = Math.max(x.measureText(t).width, 24) + 12, th = f + 9; let at = null; for (const [u, v] of [[0, -20], [0, 20], [tw / 2 + 12, 0], [-tw / 2 - 12, 0], [0, -40], [0, 40], [tw / 2 + 12, 26], [-tw / 2 - 12, 26], [tw / 2 + 12, -26], [-tw / 2 - 12, -26], [0, 62], [0, -62]]) { const q = [Math.max(tw / 2 + 2, Math.min(w - tw / 2 - 2, X(a) + u)), Y(b) + v]; if (!boxes.some((o) => Math.abs(o[0] - q[0]) < (o[2] + tw) / 2 + 2 && Math.abs(o[1] - q[1]) < th + 2)) { at = q; break; } } if (!at) at = [X(a), Y(b)]; boxes.push([...at, tw]); name[k] = [at[0], at[1], tw, th]; x.fillStyle = on ? '#c1121f' : '#2b1a10'; x.fillRect(at[0] - tw / 2, at[1] - th / 2, tw, th); x.fillStyle = '#fff'; x.fillText(t, at[0], at[1] + 1); }
  { const a = X(lon0), b = Y(lat0); x.fillStyle = '#c1121f'; x.strokeStyle = '#fff'; x.lineWidth = 2.5; x.beginPath(); x.arc(a, b, 7, 0, 7); x.fill(); x.stroke(); }
  const inP = (p, a, b) => { let o = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > b) !== (p[j][1] > b) && a < (p[j][0] - p[i][0]) * (b - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) o = !o; return o; };
  return Object.assign((px, py) => { for (const k in name) { const [a, b, u, v] = name[k]; if (Math.abs(px - a) < u / 2 + 3 && Math.abs(py - b) < v / 2 + 3) return k; } const a = (px - pad) / s / M + B[0], b = B[3] - (py - pad) / s / N; return order.slice().reverse().find((k) => P[k].some((l) => inP(l, a, b))) || null; }, { xy: (lon, lat) => [X(lon), Y(lat)], s, at: [(lon0 - B[0]) * M, (B[3] - lat0) * N], span: [(B[2] - B[0]) * M, (B[3] - B[1]) * N], pad });
}
