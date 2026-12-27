// "My district": all 33 districts with what is beautiful there, and the way from map to map.
// The words follow open sources (README, "My district"); height and trees are worked out from open data by tools/nature.py for the area in the game.
import AREAS from '../areas.json';
import NATURE from './nature.json';
import { linksOf } from './links.js';
import { DISTRICTS, DIVISIONS, REGIONS, divOf } from './places.js';

/** One line a district, in the order of DISTRICTS: map and place to show, name of that place on the button, what is beautiful there. */
const CARD = [
  ['naya', 'safari', 'Jungle Safari', 'The wide plain of the Mahanadi, lakes in the middle of the towns, and the Jungle Safari of Naya Raipur.'],
  ['rdurg', 'sagni', 'Sagni Ghat', 'Rice fields and quiet ghats along the Shivnath river.'],
  ['dongargarh', 'bamle', 'Bamleshwari hill', 'Rocky hills over the plain, with the Bamleshwari hill of Dongargarh on top.'],
  ['balod', 'siyaf', 'Siya Devi waterfall', 'Siya Devi waterfall in the forest, the wide lake of Tandula Dam and the red iron hills of Dalli Rajhara.'],
  ['dhamtari', 'gangrel', 'Gangrel Dam', 'The Mahanadi begins in the hills of Sihawa. Gangrel lake is like a small sea, and the Sitanadi forest lies behind it.'],
  ['kasdol', 'sidhk', 'Siddhkhol waterfall', 'Deer forest of Barnawapara and the Siddhkhol waterfall near Kasdol.'],
  ['nawagarh', 'birds', 'Gidhwa-Parsada wetland', 'Open fields, and the ponds of Gidhwa and Parsada: about 150 kinds of birds have been counted there.'],
  ['lormi', 'achan', 'Achanakmar forest', 'The tiger forest of Achanakmar on the Maikal hills, and Madku island in the Shivnath.'],
  ['bilaspur', 'kopra', 'Kopra Reservoir', 'Kopra Reservoir, since December 2025 the first Ramsar wetland of Chhattisgarh, and the lake of Khutaghat.'],
  ['saraipali', 'spghosa', 'Ghosadhar waterfall', 'The Shishupal hills with the Ghosadhar waterfall, and Kodar lake.'],
  ['gariaband', 'grghataf', 'Ghatarani waterfall', 'Ghatarani and Jatmai waterfalls, and the Udanti forest, home of the wild buffalo.'],
  ['pandariya', 'pdrani', 'Rani Dahara waterfall', 'The green wall of the Maikal hills, Chilfi valley and the Rani Dahara waterfall.'],
  ['khairagarh', 'khnat', 'Nature Park', 'Forest hills in the west that climb towards the Maikal range.'],
  ['mohla', 'momongra', 'Mongra barrage', 'Forest hills and the young Shivnath river, held by the Mongra barrage.'],
  ['bhanupratappur', 'bpcharre', 'Charre Marre waterfall', 'Gadiya hill above the town of Kanker, deep forest, and the Charre Marre waterfall near Antagarh.'],
  ['janjgir', 'jjdalha', 'Dalha Pahad', 'Dalha Pahad, one lone hill in the plain, the crocodiles of Kotmi Sonar and the wide Mahanadi.'],
  ['sakti', 'skdamau', 'Damau Dhara waterfall', 'Damau Dhara, a waterfall in a deep gorge at the edge of the hills, and the Nagarda waterfall.'],
  ['pondi', 'pukendai', 'Kendai waterfall', 'The Hasdeo forest, the huge Bango lake and the Kendai waterfall, 75 feet high.'],
  ['sarangarh', 'sggomar', 'Gomarda forest', 'The Gomarda forest, home of gaur and deer, and hills beside the Mahanadi plain.'],
  ['raigarh', 'rgkelo', 'Kelo lake', 'Forest hills, Kelo lake, and the caves of Singhanpur with very old rock paintings.'],
  ['pendra', 'prrajmer', 'Rajmergarh hill', 'The cool edge of the Maikal hills beside Amarkantak: Rajmergarh and the Durga Dhara waterfall.'],
  ['keshkal', 'keghat', 'Keshkal ghat', 'Keshkal ghat, where the road climbs in bends from the plain up to Bastar.'],
  ['narayanpur', 'npabujh', 'Abujhmad forest', 'Abujhmad, a sea of forest hills with very few roads.'],
  ['chitrakot', 'ckchitra', 'Chitrakote Falls', 'Chitrakote, the horseshoe fall of the Indravati, Tirathgarh Falls and the caves of Kanger Valley.'],
  ['dantewada', 'dwbaila', 'Bailadila range', 'The Bailadila range, about 70 km long and over 1,200 m high, and the stone Ganesh on Dholkal.'],
  ['awapalli', 'awneelam', 'Neelam Sarai waterfall', 'The Indravati tiger forest, and the waterfalls Neelam Sarai and Nambi.'],
  ['sukma', 'sudurma', 'Durma Falls', 'The Sabari river, forest on both sides and the Durma Falls.'],
  ['mainpat', 'mptiger', 'Tiger Point waterfall', 'Mainpat, the cool high plain with Tiger Point waterfall and Ulta Pani, where water seems to flow uphill.'],
  ['pratappur', 'pprakas', 'Rakasganda waterfall', 'Rakasganda waterfall on the Rihand, the Tamor Pingla forest and the blue mine lake of Kenapara.'],
  ['baikunthpur', 'bkgaur', 'Gaurghat waterfall', 'Gaurghat waterfall, Jhumka lake and the tiger forest named after Guru Ghasidas.'],
  ['manendragarh', 'mgamrit', 'Amritdhara waterfall', 'Amritdhara, where the Hasdeo falls over the rocks, and Chirmiri, a town built on hills.'],
  ['balrampur', 'blgaur', 'Gaurlata', 'Gaurlata, 1,225 m high, the hot springs of Tatapani and the Kanhar river.'],
  ['pathalgaon', 'pgrajpuri', 'Rajpuri waterfall', 'Hills and waterfalls: Rajpuri, Dangari and the cave of Kailash Gufa. Tea grows near Jashpur.'],
];
export const zilaOf = (map) => DISTRICTS.findIndex((d) => d[2].includes(map));
/** Everything the panel says about one district. */
export function card(n) { const [hi, en, maps] = DISTRICTS[n], [map, id, spot, text] = CARD[n], [top, wood] = NATURE[n]; return { n, hi, en, maps, map, id, spot, text, top, wood, hub: maps[0] }; }
export const CARDS = CARD.length;
/** The 33 buttons, by division. */
export const zilaList = (now) => DIVISIONS.map(([hi, en], v) => `<h4>${en}<small>${hi}</small></h4><div>${DISTRICTS.map((d, n) => divOf(d) === v ? `<button data-do="zpick" data-v="${n}"${n === now ? ' class="sel" aria-pressed="true"' : ''}><b>${d[1].replace(' district', '')}</b><small>${d[0].replace(' जिला', '')}</small></button>` : '').join('')}</div>`).join('');

const km = (a, b) => Math.hypot((a[0] - b[0]) * 103.8, (a[1] - b[1]) * 110.7), mid = (k) => { const b = AREAS[k].b; return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; };
/** The shortest way over the roads that join the maps: [first map, …, last map] and about how many kilometres. at: where the player is. */
export function way(from, to, at = mid(from)) {
  const best = { [from]: 0 }, prev = {}, pos = { [from]: at }, open = new Set([from]);
  while (open.size) { let k = null; for (const o of open) if (k === null || best[o] < best[k]) k = o; open.delete(k); if (k === to) break; for (const l of linksOf(k) || []) { const d = best[k] + km(pos[k], l) * (l[4] > 2 ? 1.6 : 1.25) + 2; if (d < (best[l[5]] ?? 1e9)) { best[l[5]] = d; prev[l[5]] = k; pos[l[5]] = l; open.add(l[5]); } } }
  if (!(to in best)) return null; const maps = [to]; while (maps[0] !== from) maps.unshift(prev[maps[0]]); return { maps, km: Math.round(best[to] + (to === from ? 0 : km(pos[to], mid(to)) * .6)) };
}
/** The road that leads from this map into the next one: near the player, big roads first. */
export function gateTo(map, next, at) { return (linksOf(map) || []).filter((l) => l[5] === next).sort((a, b) => km(at, a) * (a[4] > 2 ? 1.6 : 1) - km(at, b) * (b[4] > 2 ? 1.6 : 1))[0] || null; }
export const zilaName = (map) => { const n = zilaOf(map); return n < 0 ? REGIONS[map].en : DISTRICTS[n][1].replace(' district', ''); };
