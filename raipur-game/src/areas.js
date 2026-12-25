// Which of the six maps a point of the earth belongs to. Towns are rectangles, the two districts are everything round them.
import AREAS from '../areas.json';

const M = 104000, inB = (b, x, y, m) => x > b[0] + m / M && x < b[2] - m / M && y > b[1] + m / M && y < b[3] - m / M;
const TOWNS = Object.keys(AREAS).filter((k) => !AREAS[k].poly), LAND = Object.keys(AREAS).filter((k) => AREAS[k].poly);
const inP = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const land = (k, x, y) => inP(AREAS[k].poly, x, y) || (AREAS[k].plus || []).some((b) => inB(b, x, y, 0));
/** The map for (lon, lat) when `cur` is open, or null where no map goes on. Neighbours overlap a little, so nobody is sent back and forth. */
export function areaAt(x, y, cur) {
  const wide = !!AREAS[cur].poly; if (!wide && inB(AREAS[cur].b, x, y, 60)) return cur;
  for (const k of TOWNS) if (k !== cur && inB(AREAS[k].b, x, y, wide ? 420 : 150)) return k;
  if (wide) { const d = 250 / M; for (const k of LAND) if (k !== cur && !land(cur, x, y) && [[0, 0], [d, 0], [-d, 0], [0, d], [0, -d]].every(([a, b]) => land(k, x + a, y + b))) return k; return cur; }
  return LAND.find((k) => land(k, x, y)) || null;
}
