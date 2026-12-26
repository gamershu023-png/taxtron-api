// The underground metro, three imagined lines. One: Rajnandgaon, Durg, CSVTU, Amleshwar, Gole Chowk, Naya Raipur, Kurud, Dhamtari, Balod, Kanker, Kondagaon, Jagdalpur, Dantewada. Two: Raipur,
// Tilda, Bhatapara, Bilaspur, Ratanpur, Lormi, Mungeli, which joins the metro of Raipur and that of Bilaspur. Three: Bilaspur, Janjgir, Korba, Raigarh. Nothing like them is
// built, and the game says so. The way in stands on open ground near the real place. Hall, tunnel and train are far below
// the ground, like the rooms in inside.js: only the hall you stand in exists, and the tunnel moves along with the train.
import * as THREE from 'three';
import { FONT, LITE, MB, rgb, rng } from './geo.js';
import { walkerGeo } from './models.js';

/** The stations of all lines, one line after the other. l: the line; stations with the same l are neighbours. */
export const LINE = [
  { id: 'u_ng', reg: 'nandgaon', hi: 'राजनांदगांव', en: 'Rajnandgaon', lon: 81.0372, lat: 21.0995, c: '#b3401c' },
  { id: 'u_du', reg: 'bhilai', hi: 'दुर्ग', en: 'Durg', lon: 81.2835, lat: 21.1880, c: '#8a1450' },
  { id: 'u_cs', reg: 'bhilai', hi: 'CSVTU नेवई', en: 'CSVTU, Newai', lon: 81.3695, lat: 21.1365, c: '#7a1420' },
  { id: 'u_am', reg: 'raipur', hi: 'अमलेश्वर', en: 'Amleshwar', lon: 81.5790, lat: 21.2085, c: '#1f6a4a' },
  { id: 'u_gc', reg: 'raipur', hi: 'गोल चौक', en: 'Gole Chowk', lon: 81.6012, lat: 21.2368, c: '#14407a' },
  { id: 'u_nr', reg: 'naya', hi: 'नवा रइपुर', en: 'Naya Raipur', lon: 81.7900, lat: 21.1575, c: '#5a2f8a' },
  { id: 'u_ku', reg: 'kurud', hi: 'कुरूद', en: 'Kurud', lon: 81.7090, lat: 20.8312, c: '#1f6a4a' },
  { id: 'u_dh', reg: 'dhamtari', hi: 'धमतरी', en: 'Dhamtari', lon: 81.5515, lat: 20.7133, c: '#8a3a12' },
  { id: 'u_ba', reg: 'balod', hi: 'बालोद', en: 'Balod', lon: 81.2045, lat: 20.7285, c: '#5a2f8a' },
  { id: 'u_kk', reg: 'kanker', hi: 'कांकेर', en: 'Kanker', lon: 81.4931, lat: 20.2690, c: '#1f6a4a' },
  { id: 'u_kg', reg: 'kondagaon', hi: 'कोंडागांव', en: 'Kondagaon', lon: 81.6638, lat: 19.5915, c: '#b3401c' },
  { id: 'u_jd', reg: 'jagdalpur', hi: 'जगदलपुर', en: 'Jagdalpur', lon: 82.0195, lat: 19.0890, c: '#5a2f8a' },
  { id: 'u_dw', reg: 'dantewada', hi: 'दंतेवाड़ा', en: 'Dantewada', lon: 81.3482, lat: 18.8960, c: '#8a1450' },
  { l: 1, id: 'u_jc', reg: 'raipur', hi: 'जयस्तंभ चौक', en: 'Jaistambh Chowk', lon: 81.6368, lat: 21.2426, c: '#a3341c' },
  { l: 1, id: 'u_rs', reg: 'raipur', hi: 'रइपुर टेसन', en: 'Raipur Station', lon: 81.6322, lat: 21.2538, c: '#14407a' },
  { l: 1, id: 'u_ti', reg: 'rraipur', hi: 'तिल्दा नेवरा', en: 'Tilda Neora', lon: 81.7960, lat: 21.5490, c: '#1f6a4a' },
  { l: 1, id: 'u_bh', reg: 'bhatapara', hi: 'भाटापारा', en: 'Bhatapara', lon: 81.9446, lat: 21.7344, c: '#8a3a12' },
  { l: 1, id: 'u_bi', reg: 'bilaspur', hi: 'बिलासपुर', en: 'Bilaspur, Nehru Chowk', lon: 82.1443, lat: 22.0858, c: '#5a2f8a' },
  { l: 1, id: 'u_ra', reg: 'ratanpur', hi: 'रतनपुर', en: 'Ratanpur', lon: 82.1655, lat: 22.2878, c: '#b3401c' },
  { l: 1, id: 'u_lo', reg: 'lormi', hi: 'लोरमी', en: 'Lormi', lon: 81.6995, lat: 22.2745, c: '#1f6a4a' },
  { l: 1, id: 'u_mu', reg: 'mungeli', hi: 'मुंगेली', en: 'Mungeli', lon: 81.6862, lat: 22.0670, c: '#8a1450' },
  { l: 1, id: 'u_kw', reg: 'kawardha', hi: 'कवर्धा', en: 'Kawardha', lon: 81.2300, lat: 22.0075, c: '#14407a' },
  { l: 2, id: 'u_bj', reg: 'bilaspur', hi: 'बिलासपुर टेसन', en: 'Bilaspur Station', lon: 82.1690, lat: 22.0585, c: '#14407a' },
  { l: 2, id: 'u_jj', reg: 'janjgir', hi: 'जांजगीर', en: 'Janjgir', lon: 82.5775, lat: 22.0085, c: '#b3401c' },
  { l: 2, id: 'u_kb', reg: 'korba', hi: 'कोरबा', en: 'Korba', lon: 82.7070, lat: 22.3560, c: '#5a2f8a' },
  { l: 2, id: 'u_rg', reg: 'raigarh', hi: 'रायगढ़', en: 'Raigarh', lon: 83.3900, lat: 21.8965, c: '#1f6a4a' },
  { l: 2, id: 'u_js', reg: 'jashpur', hi: 'जशपुर', en: 'Jashpur', lon: 84.1405, lat: 22.8790, c: '#8a1450' },
  { l: 2, id: 'u_ak', reg: 'ambikapur', hi: 'अंबिकापुर', en: 'Ambikapur', lon: 83.1960, lat: 23.1180, c: '#b3401c' }
];
/** The first and the last station of the line that station i lies on. */
export const endsOf = (i) => { const L = LINE.filter((s) => s.l === LINE[i].l); return [L[0], L[L.length - 1]]; };
export const NETS = [['रइपुर कैपिटल मेट्रो', 'Raipur Capital Metro'], ['रइपुर-बिलासपुर मेट्रो', 'Raipur-Bilaspur Metro'], ['बिलासपुर-अंबिकापुर मेट्रो', 'Bilaspur-Ambikapur Metro']];
/** What lies above the tunnel between station i and i + 1. */
const OVER = [['शिवनाथ नदी के तरी!', 'Under the Shivnath river'], ['दुर्ग सहर के तरी', 'Under the town of Durg'], ['खेत खार के तरी', 'Under fields and villages'], ['खारुन नदी के तरी!', 'Under the Kharun river'], ['रइपुर सहर के तरी', 'Under the city of Raipur'], ['अभनपुर के खेत के तरी', 'Under the fields of Abhanpur'], ['धान के खेत के तरी', 'Under the paddy fields of Kurud'], ['गंगरेल तीर के जंगल के तरी', 'Under the woods near Gangrel'], ['दल्ली राजहरा के पहाड़ी के तरी', 'Under the hills near Dalli'], ['केशकाल घाटी के तरी!', 'Under Keshkal ghat'], ['सरगी जंगल के तरी', 'Under the sal forest of Bastar'], ['बस्तर के पहाड़ी के तरी', 'Under the hills of Bastar'], [],
  ['मालवीय रोड के तरी', 'Under Malviya Road'], ['धरसींवा के खेत के तरी', 'Under the fields of Dharsiwa'], ['तिल्दा ले आघू, खेत के तरी', 'Under the fields past Tilda'], ['शिवनाथ नदी के तरी!', 'Under the Shivnath river'], ['अरपा के कछार के तरी', 'Along the Arpa valley'], ['कोटा के जंगल के तरी', 'Under the woods of Kota'], ['मनियारी के कछार के तरी', 'Along the Maniyari valley'], ['मैकल पहाड़ डहर, खेत के तरी', 'Under the fields before the Maikal hills'], [],
  ['अकलतरा के खेत के तरी', 'Under the fields of Akaltara'], ['हसदेव नदी के तरी!', 'Under the Hasdeo river'], ['मांड नदी के तरी!', 'Under the Mand river'], ['जशपुर के पहाड़ के तरी', 'Under the hills of Jashpur'], ['मैनपाट के पठार के तरी', 'Under the Mainpat plateau']];
const KM = LINE.slice(1).map((b, i) => { const a = LINE[i]; return Math.hypot((b.lon - a.lon) * 103.8, (b.lat - a.lat) * 110.7); });
export const DEEP = -40;
const HL = 33, HW = 11.4, PW = 4.6, TV = 7, LEG = 840, RING = 6, VMAX = 34, ACC = 5, BED = -1.15, WHT = rgb('#f3f1ea'), DK = rgb('#20242a'), ST = rgb('#b9bec2'), YL = rgb('#f2c21c');

/** The way in: a raised entrance with a glass roof, and stairs that go down into the dark. Called while the big buildings are made. */
export function mouth(S, s, sign) {
  const W = S.W, [x, z] = W.at(s.lon, s.lat), p = { id: s.id, x, z }, f = S.plot(p, 7.4, 13, 4.5), T = rgb(s.c), C = rgb('#d9d6cc'), D = rgb('#0c0e11'), bx = (...a) => f.box(...a);
  for (let i = 0; i < 4; i++) bx(0, 0, 1.3 - i * .42, 6.6, .3 * (i + 1), .44, C); bx(0, 0, -.6, 7.2, 1.2, 1.4, C); for (const u of [-3.4, 3.4]) { bx(u, 0, -6, .4, 2.3, 13, C); bx(u, 2.3, -6, .46, .16, 13.1, T); bx(u, 2.46, -6, .1, 2, 12.6, rgb('#7fa3ad'), 1); for (let o = 0; o > -12.6; o -= 2.5) bx(u, 0, o, .5, 4.6, .24, rgb('#e8ecee')); }
  bx(0, 0, -12.4, 7.2, 4.7, .4, T); bx(0, 0, -9.6, 6.5, .04, 5.4, D); bx(0, 0, -11.9, 6.4, 4.4, .5, D); for (const u of [-3.15, 3.15]) bx(u, 0, -7.6, .1, 4.4, 8.8, rgb('#1a1f24'));
  for (let i = 0; i < 9; i++) { const k = 1 - i / 10; bx(0, 0, -1.5 - i * .5, 6.4, 1.2 - (i + 1) * .13, .5, rgb('#d9d6cc').map((v) => v * k * k)); } for (const u of [-1.1, 1.1]) for (let i = 0; i < 8; i++) bx(u, 1.95 - i * .13, -1.4 - i * .5, .07, .07, .56, YL); for (const u of [-3, 3]) bx(u, 3.1, -5, .06, .1, 8, rgb('#fff6d8'), 1);
  bx(0, 4.6, -5.8, 8, .22, 14.6, T, 0, .98, .98); bx(0, 4.82, -5.8, 6.8, .14, 13.2, rgb('#dfe6e8')); bx(0, 3.55, 1.35, 7.6, 1.15, .24, T); f.pic(0, 3.72, 1.49, 7.2, .84, sign); { const [X, Z] = f.at(-5, 1.6); S.m.cyl(X, 0, Z, .12, 5.4, ST, 8); S.m.box(X, 4.4, Z, 1.7, 1.7, .22, T, f.a); for (const q of [1, -1]) { const [A, B] = [X + Math.sin(f.a) * .12 * q, Z + Math.cos(f.a) * .12 * q]; for (const [u, w, h, r] of [[-.42, .2, 1, 0], [.42, .2, 1, 0], [-.2, .2, .72, .5], [.2, .2, .72, -.5]]) S.m.rod([A + Math.cos(f.a) * (u - Math.sin(r) * h * .5), 5.25 + (r ? .12 : 0) + h * .42, B - Math.sin(f.a) * (u - Math.sin(r) * h * .5)], [A + Math.cos(f.a) * (u + Math.sin(r) * h * .5), 5.25 + (r ? .12 : 0) - h * .42, B - Math.sin(f.a) * (u + Math.sin(r) * h * .5)], .09, WHT); } W.solid(X, Z, .4); }
  for (const u of [-2.4, 0, 2.4]) W.solid(...f.at(u, -2.6), 1.3); const [yx, yz] = f.at(0, 3.4); W.open.push([yx, yz, 11]); return { ...s, x: f.at(0, -5)[0], z: f.at(0, -5)[1], yx, yz, face: [f.nx, f.nz], hall: 1, i: LINE.findIndex((l) => l.id === s.id), rx: p.rx, rz: p.rz };
}

/** Rows of people dancing hand in hand between borders of triangles, in the manner of the wall paintings of village houses. Our own drawing. */
function mural(x, w, h, col, seed) {
  const R = rng(seed); x.fillStyle = col; x.fillRect(0, 0, w, h); x.fillStyle = x.strokeStyle = '#fbf3df'; for (let i = 0; i < w; i += 32) for (const [y, s] of [[10, 1], [h - 10, -1]]) { x.beginPath(); x.moveTo(i, y); x.lineTo(i + 32, y); x.lineTo(i + 16, y + 24 * s); x.fill(); } x.fillRect(0, 4, w, 4); x.fillRect(0, h - 8, w, 4);
  const man = (X, Y, k, up) => { x.lineWidth = 4 * k; x.lineCap = 'round'; for (const s of [1, -1]) { x.beginPath(); x.moveTo(X - 13 * k, Y - 17 * k * s); x.lineTo(X + 13 * k, Y - 17 * k * s); x.lineTo(X, Y); x.fill(); } x.beginPath(); x.arc(X, Y - 27 * k, 7 * k, 0, 7); x.fill(); const L = (a, b, c, d, e, f) => { x.beginPath(); x.moveTo(X + a * k, Y + b * k); x.lineTo(X + c * k, Y + d * k); x.lineTo(X + e * k, Y + f * k); x.stroke(); }; for (const s of [1, -1]) { L(12 * s, -16, 22 * s, up ? -26 : -8, 30 * s, -16); L(9 * s, 16, 13 * s, 30, 8 * s, 44); } };
  const tree = (X) => { x.lineWidth = 6; x.beginPath(); x.moveTo(X, h - 40); x.lineTo(X, 70); x.stroke(); x.lineWidth = 3; for (let i = 0; i < 9; i++) { const y = 66 + i * 11, l = 14 + i * 4; for (const s of [1, -1]) { x.beginPath(); x.moveTo(X, y + 10); x.lineTo(X + l * s, y); x.stroke(); x.beginPath(); x.arc(X + l * s, y - 2, 4, 0, 7); x.fill(); } } };
  for (let i = 0, X = 50; X < w - 30; i++) { if (i % 7 === 6) { tree(X + 20); X += 100; } else { man(X, h * .52 + Math.sin(X / 60) * 8, 1.05 + R() * .1, i % 2); X += 61; } }
}

export class Under {
  constructor(scene) { this.scene = scene; this.mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }); this.g = null; this.on = null; this.box = []; }
  light() {}
  /** Colour with fixed lamps: bright below the ceiling lights, darker in the corners. */
  shade(g, hall) { const n = g.attributes.normal, c = g.attributes.color, p = g.attributes.position; for (let i = 0; i < c.count; i++) { const k = .78 + .2 * Math.max(0, n.getY(i)) - .16 * Math.max(0, -n.getY(i)) + .09 * n.getZ(i) + .04 * n.getX(i); let q = k; if (hall && c.getX(i) < 1.2) { const x = p.getX(i), y = p.getY(i), z = Math.abs(p.getZ(i)); q *= .6 + .26 * Math.exp(-(((z - 2.4) / 3.2) ** 2)) + .07 * Math.cos(x / 5.8 * 6.283) + (y > 5 ? -.05 : .05) - (z > 9 && y < 1.2 ? .22 : 0) - .1 * Math.max(0, Math.abs(x) / HL - .6); } c.setXYZ(i, c.getX(i) * q, c.getY(i) * q, c.getZ(i) * q); } return g; }
  mesh(m, hall) { return new THREE.Mesh(this.shade(m.geo(), hall), this.mat); }
  /** Everything of one station, round the middle of its platform. Trains run along x: the one to the higher station on the +z side. */
  hall(i) {
    const s = LINE[i], m = new MB(), T = rgb(s.c), F1 = rgb('#d6d0c2'), F2 = rgb('#c2bbab'), W1 = rgb('#e9e4d6'), G = new THREE.Group(), Q = (a, b, c, d, k) => m.quad(a, b, c, d, k), B = (u, y, v, a, b, d, c) => m.box(u, y, v, a, b, d, c, 0, 1, 1, true); this.box = [];
    for (let u = -HL; u < HL; u += 3) for (let v = -PW + .5, k = 0; v < PW - .6; v += 1.8, k++) { const c = (Math.round(u / 3) + k) % 2 ? F1 : F2, v1 = Math.min(PW - .5, v + 1.8); Q([u, 0, v1], [u + 3, 0, v1], [u + 3, 0, v], [u, 0, v], c); } for (const q of [-1, 1]) { B(0, -1.2, q * (PW - .25), HL * 2, 1.2, .5, ST); B(0, 0, q * (PW - .75), HL * 2, .015, .34, YL); }
    for (const q of [-1, 1]) { const a = q * PW, b = q * HW, quad = (p, c) => (q > 0 ? Q(...p, c) : Q(...p.reverse(), c)); quad([[-HL, BED, b], [HL, BED, b], [HL, BED, a], [-HL, BED, a]], rgb('#3a3c40')); for (const r of [-.75, .75]) B(0, BED, q * TV + r, HL * 2, .16, .08, ST); for (let u = -HL + .6; u < HL; u += 1.2) B(u, BED, q * TV, .3, .06, 2.3, rgb('#5a5650')); // tracks
      quad([[HL, BED, b], [-HL, BED, b], [-HL, 1.1, b], [HL, 1.1, b]], rgb('#6d6f72')); quad([[HL, 1.1, b], [-HL, 1.1, b], [-HL, 4.4, b], [HL, 4.4, b]], W1); quad([[HL, 4.4, b], [-HL, 4.4, b], [-HL, 4.9, b], [HL, 4.9, b]], T);
      const V = [[b, 4.9], [q * 9, 6.5], [q * 5, 7.4], [0, 7.7]]; for (let k = 0; k < 3; k++) { const [v0, y0] = V[k], [v1, y1] = V[k + 1]; for (let u = -HL; u < HL - .1; u += 3) quad([[u + 3, y0, v0], [u, y0, v0], [u, y1, v1], [u + 3, y1, v1]], (Math.floor((u + HL) / 6) + k) % 2 ? WHT : W1); } for (let u = -HL + 6; u < HL; u += 6) B(u, 7.1, q * 3.2, .25, .4, 6, rgb('#d9d4c6')); }
    for (const e of [-1, 1]) { const u = e * HL, quad = (p, c) => (e > 0 ? Q(...p, c) : Q(...p.reverse(), c)); quad([[u, -1.2, PW], [u, -1.2, -PW], [u, 7.7, -PW], [u, 7.7, PW]], T); for (const q of [-1, 1]) { const N = 16, c0 = q * TV, hole = (k) => { const a = k / N * 6.283; return [u, 1.35 + Math.sin(a) * 2.62, c0 + Math.cos(a) * 2.62]; }, rim = (k) => { const a = k / N * 6.283, c = Math.cos(a), n = Math.sin(a), r = Math.min((c * q > 0 ? HW - TV : TV - PW + .01) / (Math.abs(c) || 1e-6), (n > 0 ? 6.4 : 2.6) / (Math.abs(n) || 1e-6)); return [u, 1.35 + n * r, c0 + c * r]; }; for (let k = 0; k < N; k++) m.quad(hole(k), hole(k + 1), rim(k + 1), rim(k), rgb('#8d8f90')); for (const [y, z] of [[7.75, q * HW], [7.75, q * PW], [-1.25, q * HW], [-1.25, q * PW]]) { const t = Math.atan2(y - 1.35, z - c0) / 6.283 * N, k = Math.floor((t + N) % N); m.quad(rim(k), [u, y, z], [u, y, z], rim(k + 1), rgb('#8d8f90')); } } }
    // columns, lamps, benches, plants
    const C = (u, v, a = .55) => { B(u, 0, v, a * 1.5, .5, a * 1.5, T); m.cyl(u, .5, v, a * .55, 6.7, WHT, LITE.v ? 10 : 16); m.cyl(u, 6.7, v, a * .55, .7, T, LITE.v ? 10 : 16, 'y', a * 1.3); this.box.push([u - a * .7, u + a * .7, v - a * .7, v + a * .7, 'low']); }; for (let u = -24; u <= 18; u += 7) C(u, 0);
    for (let u = -29; u <= 29; u += 5.8) for (const v of [-2.4, 2.4]) { B(u, 6.9, v, 3.6, .12, .3, rgb('#8d8f90')); m.box(u, 6.84, v, 3.4, .06, .22, [1.6, 1.55, 1.4], 0, 1, 1, true); } for (const u of [-20.5, -6.5, 7.5]) { B(u, .42, 0, 2.6, .08, .9, T); for (const e of [-1, 1]) B(u + e, 0, 0, .1, .42, .7, DK); B(u, .5, 0, 2.6, .55, .08, T); this.box.push([u - 1.3, u + 1.3, -.45, .45, 'low']); } for (const u of [-13.5, 14.5]) { m.cyl(u, 0, 0, .4, .6, rgb('#b5654a'), 12, 'y', .5); for (let k = 0; k < 7; k++) m.ball(u + Math.sin(k * .9) * .3, 1 + (k % 3) * .24, Math.cos(k * .9) * .3, .34, .42, .34, rgb('#6f9a3a'), rgb('#3f6a28'), 7, 5); this.box.push([u - .5, u + .5, -.5, .5, 'low']); }
    // stairs up to the street at the +x end, with ticket gates
    for (let k = 0; k < 15; k++) B(25.4 + k * .46, 0, 0, .46, .3 * (k + 1), 4.4, k % 2 ? ST : rgb('#a9aeb2')); for (const v of [-2.4, 2.4]) { for (let k = 0; k < 15; k += 2) B(25.4 + k * .46, 0, v, .92, .3 * (k + 1) + 1, .12, rgb('#cfd6d9')); this.box.push([25, HL, v - .2, v + .2, 'low']); } this.box.push([26.6, HL, -2.4, 2.4, 'low']); for (const v of [-1.5, -.5, .5, 1.5]) { B(23.4, 0, v, 1.2, 1, .22, DK); B(23.4, 1, v, 1.2, .06, .24, T); B(23.7, 1.06, v, .2, .1, .16, rgb('#54d38a')); this.box.push([22.8, 24, v - .1, v + .1, 'low']); }
    this.box.push([-HL - 9, -HL + .4, -30, 30, 'out'], [HL - .4, HL + 9, -30, 30, 'out'], [-60, 60, -30, -PW + .35, 'low'], [-60, 60, PW - .35, 30, 'low']);
    { const d = new THREE.Mesh(new THREE.BoxGeometry(LEG * 2, 40, 60), new THREE.MeshBasicMaterial({ color: '#07080a', side: THREE.BackSide, fog: false })); d.position.y = 4; G.add(d); } G.add(this.mesh(m, true)); this.signs(G, i); G.add(this.crowd(i)); return G;
  }
  /** People who wait. They stand still; the hero is the one who moves. */
  crowd(i) {
    const R = rng(i * 31 + 5), P = [], N = [], C = [], I = [], K = ['shirt', 'kurta', 'sari'], cols = ['#d9482b', '#2f6fae', '#e8b53a', '#3f8f5f', '#c04a8a', '#f0ece0', '#1f8a8a'].map(rgb); for (let n = 0; n < (LITE.v ? 7 : 11); n++) { const u = -28 + R() * 48, q = R() < .5 ? -1 : 1, v = q * (1.7 + R() * 1.6), g = walkerGeo(K[n % 3]), p = g.attributes.position, o = g.attributes.normal, c = g.attributes.color, a = (q > 0 ? 0 : Math.PI) + (R() - .5) * 1.6, A = Math.cos(a), S = Math.sin(a), b = P.length / 3, k = cols[R() * cols.length | 0]; if (this.box.some(([a0, a1, b0, b1]) => u > a0 - .5 && u < a1 + .5 && v > b0 - .3 && v < b1 + .3)) continue;
      for (let j = 0; j < p.count; j++) { const x = p.getX(j), z = p.getZ(j), nx = o.getX(j), nz = o.getZ(j), w = c.getX(j) > .97 && c.getY(j) > .97 && c.getZ(j) > .97; P.push(u + x * A + z * S, p.getY(j) + .02, v - x * S + z * A); N.push(nx * A + nz * S, o.getY(j), -nx * S + nz * A); C.push(...(w ? k : [c.getX(j), c.getY(j), c.getZ(j)])); } for (const t of g.index.array) I.push(t + b); this.box.push([u - .25, u + .25, v - .25, v + .25, 'low']); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return new THREE.Mesh(this.shade(g, true), this.mat);
  }
  signs(G, i) {
    const s = LINE[i], k = LITE.v ? .5 : 1, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1024 * k; c.height = 768 * k; x.scale(k, k); mural(x, 1024, 256, s.c, i + 3); x.textAlign = 'center'; x.textBaseline = 'middle'; const fit = (t, w, z) => { do x.font = `700 ${z--}px ${FONT}`; while (x.measureText(t).width > w); };
    x.fillStyle = '#fbf8f0'; x.fillRect(0, 256, 1024, 128); x.fillStyle = s.c; x.fillRect(0, 256, 1024, 14); x.fillRect(0, 370, 1024, 14); fit(s.hi, 470, 74); x.fillText(s.hi, 262, 326); fit(s.en, 470, 58); x.fillStyle = '#22262a'; x.fillText(s.en, 764, 324);
    [[i + 1, 384], [i - 1, 512]].forEach(([n, y]) => { x.fillStyle = '#14181d'; x.fillRect(0, y, 1024, 128); const o = this.next(i, n - i), e = endsOf(i)[n > i ? 1 : 0]; x.fillStyle = '#ffc93a'; const t = o ? `${n > i ? '' : '← '}${e.hi} डहर · To ${e.en}${n > i ? ' →' : ''}` : 'आखिरी टेसन · End of the line'; fit(t, 970, 54); x.fillText(t, 512, y + 42); if (o) { x.fillStyle = '#e9ecef'; const u = `अगला: ${o.hi} · Next: ${o.en}, ${KM[Math.min(n, i)].toFixed(0)} km`; fit(u, 970, 36); x.fillText(u, 512, y + 95); } });
    x.fillStyle = s.c; x.fillRect(0, 640, 1024, 128); const M = LINE.filter((l) => l.l === s.l), X = (n) => 80 + n * 864 / (M.length - 1); x.strokeStyle = '#fff'; x.lineWidth = 8; x.beginPath(); x.moveTo(X(0), 716); x.lineTo(X(M.length - 1), 716); x.stroke(); M.forEach((l, n) => { x.fillStyle = l === s ? '#ffc93a' : '#fff'; x.beginPath(); x.arc(X(n), 716, l === s ? 17 : 11, 0, 7); x.fill(); x.fillStyle = '#fff'; fit(l.hi, 850 / (M.length - 1), 27); x.fillText(l.hi, X(n), 676); }); x.font = `600 18px ${FONT}`; x.fillText(`${NETS[s.l | 0].join(' · ')} · कल्पना के लाइन, an imagined line`, 512, 752);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const mt = new THREE.MeshBasicMaterial({ map: t, fog: false }), P = [], U = [], I = [], pic = (u, y, v, w, h, a, r0, r1) => { const C = Math.cos(a), S = Math.sin(a), b = P.length / 3; for (const [p, q] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { P.push(u + C * p * w / 2, y + q * h, v - S * p * w / 2); U.push((p + 1) / 2, 1 - (q ? r0 : r1) / 768); } I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    for (const q of [1, -1]) { const a = q > 0 ? Math.PI : 0, v = q * (HW - .06); for (const u of [-22, 0, 22]) pic(u, 1.5, v, 11, 2.75, a, 0, 256); for (const u of [-11, 11]) { pic(u, 2.9, v, 9, 1.12, a, 256, 384); pic(u, 1.45, v, 9, 1.12, a, 640, 768); } for (const u of [-17, -2, 13]) for (const e of [0, Math.PI]) pic(u, 3.5, q * 2.9 + (e ? -.05 : .05), 5.6, .7, e, q > 0 ? 384 : 512, q > 0 ? 512 : 640); }
    pic(HL - .1, 5.2, 0, 8, 1, -Math.PI / 2, 256, 384); pic(-HL + .1, 2.2, 0, 8.6, 2.15, Math.PI / 2, 0, 256); pic(-HL + .1, 4.7, 0, 8.6, 1.07, Math.PI / 2, 256, 384); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); G.add(new THREE.Mesh(g, mt));
    const h = new MB(); for (const q of [1, -1]) for (const u of [-17, -2, 13]) { h.box(u, 3.46, q * 2.9, 5.8, .78, .08, DK, 0, 1, 1, true); for (const e of [-2.4, 2.4]) h.box(u + e, 4.2, q * 2.9, .05, 2.7, .05, DK, 0, 1, 1, true); } G.add(this.mesh(h));
  }
  /** The tunnel moves along in steps of one ring pair, so it seems to stand still. */
  tube() {
    const m = new MB(), N = 14, L = LITE.v ? 144 : 216, r = 2.6, C1 = rgb('#77797c'), C2 = rgb('#66686b'); for (let u = -L; u < L; u += RING) { for (let k = 0; k < N; k++) { const p = (j, e) => { const a = j / N * 6.283; return [u + e * RING, 1.35 + Math.sin(a) * r, Math.cos(a) * r]; }; m.quad(p(k, 0), p(k + 1, 0), p(k + 1, 1), p(k, 1), Math.round(u / RING) % 2 ? C1 : C2); } }
    m.box(0, BED, 0, L * 2, .1, 2.6, rgb('#4a4b4e'), 0, 1, 1, true); for (const e of [-.75, .75]) m.box(0, BED + .1, e, L * 2, .14, .08, ST, 0, 1, 1, true); for (const e of [-1, 1]) for (const y of [.9, 1.15, 1.4]) m.box(0, y, e * 2.46, L * 2, .06, .08, DK, 0, 1, 1, true); for (let u = -L; u < L; u += RING * 2) { m.box(u, 3.15, 1.72, 1.7, .1, .16, [1.7, 1.6, 1.3], 0, 1, 1, true); m.box(u + RING, 2.1, -2.36, .5, .34, .06, rgb('#1f8a4d'), 0, 1, 1, true); } /* both ends stay open: near a station one of them is at the mouth, and the coach drives through it */ return this.mesh(m);
  }
  /** Four coaches with seats, poles and passengers; the hero rides in the second one. */
  coach() {
    const m = new MB(), A = rgb('#dfe5e8'), T = rgb('#12707a'), G = rgb('#22303a'), O = rgb('#f08a24'), F = rgb('#a9a59a'), S = rgb('#c9452f'), l = 17.6, B = (u, y, v, a, b, d, c) => m.box(u, y, v, a, b, d, c, 0, 1, 1, true), g = new THREE.Group();
    for (let k = 0; k < 4; k++) { const c = (1 - k) * 18.2, X = (u) => c + u; B(X(0), -.16, 0, l, .16, 2.8, F); B(X(0), -.75, 0, l - 2, .6, 2.2, DK); for (const q of [-1, 1]) { B(X(0), 0, q * 1.42, l, .85, .07, A); B(X(0), .32, q * 1.46, l, .2, .02, T); B(X(0), 2.1, q * 1.42, l, .5, .07, A); B(X(0), 2.2, q * 1.46, l, .14, .02, O); for (let u = -8.75; u < 9; u += 2.5) B(X(u), .85, q * 1.42, .3, 1.26, .07, A); for (const u of [-5.4, 0, 5.4]) { for (const e of [-.68, .68]) B(X(u + e), 0, q * 1.44, .07, 2.15, .1, G); B(X(u), 0, q * 1.43, 1.3, .84, .09, rgb('#c3ccd1')); B(X(u), 2.02, q * 1.36, 1.5, .1, .05, YL); } for (const u of [-2.7, 2.7]) { B(X(u), .4, q * 1.12, 3.4, .1, .5, S); B(X(u), .5, q * 1.34, 3.4, .5, .08, S); B(X(u), 0, q * 1.2, 3.2, .4, .3, G); } B(X(0), 1.95, q * .7, l - 1, .04, .04, YL); for (let u = -7.5; u < 8; u += 1.5) B(X(u), 1.72, q * .7, .09, .2, .03, G); }
      m.box(X(0), 2.6, 0, l, .1, 2.8, A, 0, 1, .8, true); B(X(0), 2.55, 0, l, .06, 2.4, rgb('#eef1f2')); m.box(X(0), 2.5, 0, l - 1, .05, .5, [1.7, 1.65, 1.5], 0, 1, 1, true); for (const u of [-7.6, -2.7, 2.7, 7.6]) m.cyl(X(u), 0, 0, .025, 2.5, YL, 6); if (k < 3) for (const q of [-1, 1]) B(X(-9.1), 0, q * .9, .7, 2.4, .1, G); if (k < 3) { B(X(-9.1), -.1, 0, .7, .1, 1.8, G); B(X(-9.1), 2.4, 0, .7, .1, 1.8, G); }
      for (const [e, on] of [[1, k === 0], [-1, k === 3]]) for (const q of [-1, 1]) { B(X(e * 8.78), 0, q * 1, .07, 2.5, .85, on ? T : A); if (on) { B(X(e * 8.8), .55, q * .95, .1, .2, .4, [1.8, 1.7, 1.4]); } } for (const e of [1, -1]) if (e > 0 ? k === 0 : k === 3) { B(X(e * 8.78), 0, 0, .07, .9, 1.2, T); B(X(e * 8.78), 2.1, 0, .07, .4, 1.2, O); } }
    g.add(this.mesh(m)); const P = this.riders(); g.add(P); return g;
  }
  riders() {
    const m = new MB(), R = rng(9), sk = ['#8a5a3c', '#7a4a30', '#9a6a48'].map(rgb), cl = ['#d9482b', '#2f6fae', '#e8b53a', '#3f8f5f', '#c04a8a', '#f0ece0', '#7a4a8a'].map(rgb), H = rgb('#17130f'), L = ['#2b3345', '#4a3a2a', '#222428'].map(rgb), pick = (a) => a[R() * a.length | 0];
    for (let k = 0; k < 4; k++) for (const u0 of [-2.7, 2.7]) for (const q of [-1, 1]) for (let i = 0; i < 4; i++) { if (R() < .45 || (k === 1 && u0 < 0)) continue; const u = (1 - k) * 18.2 + u0 - 1.2 + i * .8, v = q * 1.08, s = pick(sk), c = pick(cl), l = pick(L), d = -q; m.ball(u, .86, v, .2, .36, .15, c, c, 9, 7); m.cyl(u, 1.14, v, .06, .12, s, 7); m.ball(u, 1.35, v + d * .02, .105, .135, .12, s, s, 10, 8); m.ball(u, 1.41, v - d * .02, .115, .11, .125, H, H, 9, 6); for (const e of [-.1, .1]) { m.rod([u + e, .56, v], [u + e, .54, v + d * .42], .085, l, .07, 7); m.rod([u + e, .54, v + d * .42], [u + e, .08, v + d * .44], .065, l, .05, 7); m.ball(u + e, .05, v + d * .5, .05, .045, .11, H, H, 6, 4); m.rod([u + e * 2.1, 1.04, v], [u + e * 1.8, .74, v + d * .2], .05, c, .04, 6); m.rod([u + e * 1.8, .74, v + d * .2], [u + e * .4, .66, v + d * .36], .04, s, .035, 6); } }
    return this.mesh(m);
  }
  dispose(o) { if (!o) return; this.scene.remove(o); o.traverse((q) => { q.geometry?.dispose(); if (q.material && q.material !== this.mat) { q.material.map?.dispose(); q.material.dispose(); } }); }
  show(i, h) { this.dispose(this.g); this.g = this.hall(i); this.at = i; this.o = { x: h.x, z: h.z }; this.g.position.set(h.x, DEEP, h.z); this.scene.add(this.g); }
  /** Down the stairs. Returns where the hero stands. */
  open(h) { this.h = h; this.on = null; this.show(h.i, h); return [h.x + 21.6, h.z]; }
  close() { this.dispose(this.g); this.dispose(this.t); this.dispose(this.c); this.g = this.t = this.c = null; this.on = null; }
  near(P) { return this.on ? null : P.x - this.o.x > 20.6 && Math.abs(P.z - this.o.z) < 2.5 ? 'up' : null; }
  can(d) { return !!this.next(this.at, d); }
  next(i, d) { const n = LINE[i + d]; return n && n.l === LINE[i].l ? n : null; }
  name(i) { return LINE[i]; }
  over(i, d) { return OVER[d > 0 ? i : i - 1]; }
  leg(i, d) { return KM[d > 0 ? i : i - 1]; }
  // ----- the ride. s: metres from the middle of the platform it left; a leg of the line is always LEG long here. -----
  /** Calls a train. d: +1 to the higher station. */
  call(d) { this.make(); this.on = { d, s: -150, v: VMAX * .7, m: 'come', w: 0 }; }
  make() { if (!this.t) { this.t = this.tube(); this.c = this.coach(); this.scene.add(this.t, this.c); } }
  /** Runs in from the other map, half way. */
  arrive(i, d, h) { this.close(); this.show(i, h); this.make(); this.on = { d, s: -LEG / 2, v: VMAX, m: 'ride', w: 0, home: true }; }
  /** One step. Returns 'in' (stopped at the platform), 'go' (doors closed), 'half' (middle of the tunnel) or ''. */
  step(dt) {
    const r = this.on; let e = ''; if (r.m === 'wait') { r.w -= dt; if (r.w <= 0) { r.m = 'ride'; r.home = false; r.v = 0; r.i0 = this.at; e = 'go'; } return e; }
    const left = r.home || r.m === 'come' ? -r.s : LEG - r.s, want = Math.min(VMAX, Math.sqrt(Math.max(0, 2 * ACC * .85 * (left - .03)))); r.v += Math.max(-ACC * 1.7 * dt, Math.min(ACC * dt, want - r.v)); r.s += r.v * dt;
    if (r.m === 'ride' && !r.home && r.s >= LEG / 2) return 'half'; if (left < .25) { r.s = 0; r.v = 0; r.m = 'wait'; r.w = 6; e = 'in'; } return e;
  }
  /** Half way: the hall behind goes, the one ahead comes. */
  swap(h) { const r = this.on; r.s -= LEG; r.home = true; this.show(h.i, h); }
  place(P, cam, dt, look, mode, tall) {
    const r = this.on, X = this.o.x + r.s * r.d, Z = this.o.z + TV * r.d, out = Math.abs(r.s) > HL + 40; this.c.position.set(X, DEEP, Z); this.c.rotation.y = r.d > 0 ? 0 : Math.PI; this.t.visible = Math.abs(r.s) > 6 || r.m === 'come'; const q = RING * 2, L = LITE.v ? 144 : 216, side = Math.sign(r.s * r.d) || 1; let tx = Math.round(X / q) * q; if (!out || Math.abs(tx - this.o.x) < L + HL) tx = this.o.x + side * (L + HL); /* near a station the tube ends at the mouth in its wall */ else tx = this.o.x + Math.round((X - this.o.x) / q) * q; if (Math.abs(tx - this.o.x) < L + HL) tx = this.o.x + side * (L + HL); this.t.position.set(tx, DEEP, Z);
    if (r.m === 'come' || r.wait) return; // the hero still stands on the platform
    const sway = Math.sin(r.s * .21) * .012 * Math.min(1, r.v / 20); P.x = X + r.d * .4; P.z = Z + .45 * r.d; P.y = DEEP; P.h = r.d > 0 ? Math.PI / 2 : -Math.PI / 2; P.man.visible = mode !== 1; P.man.position.set(P.x, DEEP + .02, P.z); P.man.rotation.y = P.h + .35; P.walkMat.u.act.value.set(0, 0, 0);
    const D = r.d; if (mode === 1) { cam.position.set(X + D * 27.6, DEEP + 1.75, Z); cam.lookAt(X + D * 47, DEEP + 1.3, Z - D * Math.sin(look) * 12); } else if (mode === 2) { cam.position.set(X + D * 1.8, DEEP + 1.6, Z - D * .85); cam.lookAt(X + D * (1.8 + Math.sin(look) * 5), DEEP + 1.35, Z + D * 6); } else { const a = look * .5; cam.position.set(X - D * (tall ? 3.6 : 3.1), DEEP + 1.72 + sway, Z - D * .42 + a * .5); cam.lookAt(X + D * 4, DEEP + 1.28 + sway, Z + D * (.35 - Math.sin(a) * 5)); }
  }
  // What a walking hero and the camera ask of the world.
  hit(x, z, r) { const u = x - this.o.x, v = z - this.o.z; let b = null; for (const [a0, a1, b0, b1, tag] of this.box) { const cu = Math.max(a0, Math.min(a1, u)), cv = Math.max(b0, Math.min(b1, v)); let nu = u - cu, nv = v - cv, l = Math.hypot(nu, nv), d; if (l >= r) continue; if (l > 1e-4) { d = r - l; nu /= l; nv /= l; } else { const e = [[u - a0, -1, 0], [a1 - u, 1, 0], [v - b0, 0, -1], [b1 - v, 0, 1]].sort((p, q) => p[0] - q[0])[0]; d = e[0] + r; nu = e[1]; nv = e[2]; } if (!b || d > b[2]) b = [nu, nv, d, tag]; } return b; }
  height() { return DEEP; }
  nearest() { return null; }
  inWater() { return false; }
}
