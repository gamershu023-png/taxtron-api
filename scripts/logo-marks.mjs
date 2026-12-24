// The Belvoid product logos. One idea holds them together: the main logo is a diya (a lamp), and every product
// is a different lamp lit by the same flame. The flame is always the main logo's own flame, at the top right.
//   pdf    a page, with the flame where the folded corner would be
//   dpdp   a tick, for consent given
//   video  a play button
//   gantt  three bars of a plan, the last one finished
//   labels a printed label with its barcode
//   kit    a web page with the two brackets of its code
// Belvoid Guard and Belvoid itself use the main logo, so it is only here to be drawn as an icon.
// Every shape is one path in one colour on a 512 x 512 grid. "small" is for 40 px and below: solid flame, no detail.
// After a change: node scripts/build-logos.mjs, then node scripts/build-guard.mjs.
import { WORDS } from "./logo-words.mjs";

const FLAME = "M96.4 2.55C96.36 19.21 93.74 38.05 89.54 53.22C85.37 68.31 80.76 79.35 70.15 99.65C63.37 112.64 60.89 118.24 59 124.86C52.28 148.45 61.97 172.39 91 197.33C82.58 172.22 81.82 146.56 88.21 123.1C90.19 115.84 93.4 107.14 96.4 101.5C115.22 125.48 120.58 154.96 112.24 185.9C153.24 124.64 145.87 53.83 96.4 2.55Z";
const FLAME_SOLID = "M96.4 2.55C96.36 19.21 93.74 38.05 89.54 53.22C85.37 68.31 80.76 79.35 70.15 99.65C63.37 112.64 60.89 118.24 59 124.86C52.28 148.45 61.97 172.39 93 197.33C98 197.33 104 196 108 192C153.24 128 145.87 53.83 96.4 2.55Z";
/** The flame, h tall, with the middle of its foot at x, y. */
const flame = (x, y, h, d = FLAME) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${+(x + (a - 98) * h / 194.8).toFixed(1)} ${+(y + (b - 197.3) * h / 194.8).toFixed(1)}`);

export const MARKS = {
  belvoid: {
    name: "Belvoid", color: "#5e17eb",
    d: "M249 504.8C366.1 498.5 448 416.1 459.4 293.1C459.9 287.4 460.4 280.1 460.2 278.3C403.8 302.3 344.6 317.7 283.4 324.6C267 326.4 253.8 327.4 228.2 328.7C174.9 331.4 105.4 325.1 76.4 314.9C51.3 306.1 54.6 297.9 87.8 286.7C129.4 272.6 153.8 271.2 213.5 279.6C249.2 284.5 263.5 285.7 287.4 285.7C309.6 285.7 327 284.4 348.6 281.3C359.2 279.8 380.2 276 380.7 275.5C342.1 281.3 291.8 281.5 248.8 276.1C233 274.1 221.3 272 191.6 266.1C132 254.2 113.2 253.7 84.1 263.3C21.9 283.8 4.2 324.5 29.3 388.6C54.2 452.2 106.6 488.9 190.3 501.7C209 504.6 230 505.8 249 504.8ZM448 264C435.7 227.8 437.9 188 454.4 152.3C475.8 181.2 482.1 214.4 472.9 251C519.4 171.9 508.7 92.6 454.4 37.2C454.3 76.7 445.5 108.7 424.1 149.8C416.8 163.8 414.2 169.5 412 176C402.8 202.8 411.2 229.3 448 264Z"
  },
  pdf: {
    name: "PDF repair", color: "#0f766e",
    d: "M112 60H280C268 190 330 296 440 292V436C440 464 418 486 390 486H112C84 486 62 464 62 436V110C62 82 84 60 112 60ZM134 352V380H368V352ZM134 412V440H290V412Z" + flame(388, 258, 244),
    small: "M108 60H262C252 206 324 316 444 312V432C444 464 420 488 388 488H108C76 488 52 464 52 432V116C52 84 76 60 108 60ZM128 376V420H368V376Z" + flame(390, 268, 258, FLAME_SOLID)
  },
  dpdp: {
    name: "DPDP Pack", color: "#b45309",
    d: "M96 254C136 272 166 302 186 338C240 286 326 260 470 258C372 312 298 386 246 464C228 490 184 490 170 462C144 410 112 370 66 332C24 296 54 236 96 254Z" + flame(424, 230, 226),
    small: "M96 246C136 262 168 290 188 324C246 278 340 260 484 262C384 316 308 390 254 468C234 498 184 498 168 466C142 416 106 380 60 342C16 306 48 228 96 246Z" + flame(424, 236, 232, FLAME_SOLID)
  },
  video: {
    name: "Launch videos", color: "#be185d",
    d: "M56 128C56 90 90 74 122 96C220 170 330 246 472 266C466 292 452 306 432 317L126 484C92 502 56 482 56 446Z" + flame(416, 234, 230),
    small: "M44 126C44 84 84 66 118 90C214 162 330 242 484 266C478 296 462 312 438 326L122 492C84 512 44 490 44 450Z" + flame(420, 238, 232, FLAME_SOLID)
  },
  gantt: {
    name: "Gantt", color: "#0369a1",
    d: "M70 132H222A42 42 0 0 1 222 216H70A42 42 0 0 1 70 132ZM156 262H296A42 42 0 0 1 296 346H156A42 42 0 0 1 156 262ZM250 392H438A42 42 0 0 1 438 476H250A42 42 0 0 1 250 392Z" + flame(420, 364, 300),
    small: "M66 96H206A48 48 0 0 1 206 192H66A48 48 0 0 1 66 96ZM136 240H258A48 48 0 0 1 258 336H136A48 48 0 0 1 136 240ZM210 384H446A48 48 0 0 1 446 480H210A48 48 0 0 1 210 384Z" + flame(406, 350, 316, FLAME_SOLID)
  },
  labels: {
    name: "Labels", color: "#3d6b21",
    d: "M92 130H276C268 226 324 312 432 308V430C432 460 408 484 378 484H92C62 484 38 460 38 430V184C38 154 62 130 92 130ZM94 196V360H122V196ZM146 196V360H160V196ZM184 196V360H222V196ZM246 268V360H260V268ZM284 318V360H322V318ZM344 344V360H376V344ZM94 396V424H376V396Z" + flame(394, 262, 246),
    small: "M88 122H264C256 220 316 318 436 316V426C436 462 408 490 372 490H88C52 490 24 462 24 426V186C24 150 52 122 88 122ZM84 188V424H124V188ZM164 188V424H188V188ZM228 262V424H268V262ZM312 356V424H376V356Z" + flame(394, 270, 258, FLAME_SOLID)
  },
  kit: {
    name: "Website Kit", color: "#b42318",
    d: "M92 130H276C268 226 324 312 432 308V430C432 460 408 484 378 484H92C62 484 38 460 38 430V184C38 154 62 130 92 130ZM86 178V206H226V178ZM198 262L92 346L198 430V382L152 346L198 310ZM264 330V378L286 396L264 414V446L348 396Z" + flame(394, 262, 246),
    small: "M88 122H264C256 220 316 318 436 316V426C436 462 408 490 372 490H88C52 490 24 462 24 426V186C24 150 52 122 88 122ZM206 222L78 330L206 438V374L154 330L206 286ZM262 340V394L288 414L262 434V476L366 414Z" + flame(394, 270, 258, FLAME_SOLID)
  }
};
export const PRODUCT_KEYS = ["pdf", "dpdp", "video", "gantt", "labels", "kit"];

/** The area a path covers. Curves are sampled, which is close enough to centre by. */
export function bounds(d) {
  const t = d.match(/[MLHVCAZ]|-?[\d.]+/g), xs = [], ys = [];
  let i = 0, x = 0, y = 0;
  const n = () => Number(t[i++]), put = () => { xs.push(x); ys.push(y); };
  while (i < t.length) {
    const c = t[i++];
    if (c === "M" || c === "L") { x = n(); y = n(); put(); }
    else if (c === "H") { x = n(); put(); }
    else if (c === "V") { y = n(); put(); }
    else if (c === "C") {
      const p = [x, y, n(), n(), n(), n(), n(), n()];
      for (let k = 1; k <= 24; k++) {
        const u = k / 24, v = 1 - u, at = (o) => v ** 3 * p[o] + 3 * v * v * u * p[o + 2] + 3 * v * u * u * p[o + 4] + u ** 3 * p[o + 6];
        x = at(0); y = at(1); put();
      }
    } else if (c === "A") { // only the half-circle ends of the bars
      const r = n(); i += 4; const x0 = x, y0 = y; x = n(); y = n(); put();
      xs.push(x0 + (y > y0 ? r : -r)); ys.push((y0 + y) / 2);
    }
  }
  const x0 = Math.min(...xs), y0 = Math.min(...ys);
  return [x0, y0, Math.max(...xs) - x0, Math.max(...ys) - y0];
}

const path = (key, small) => (small && MARKS[key].small) || MARKS[key].d;
/** A path element, centred in a square of the given size, its longer side filling "fill" of it. */
const centred = (key, { size, fill, color, small }) => {
  const d = path(key, small), [x, y, w, h] = bounds(d), s = size * fill / Math.max(w, h);
  const r = (v) => +v.toFixed(3);
  return `<path fill="${color}" fill-rule="evenodd" transform="translate(${r(size / 2 - (x + w / 2) * s)} ${r(size / 2 - (y + h / 2) * s)}) scale(${+s.toFixed(5)})" d="${d}"/>`;
};
const svg = (w, h, inner, name) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}">${inner}</svg>\n`;
const label = (key) => (key === "belvoid" ? "Belvoid" : `Belvoid ${MARKS[key].name}`);

export const markSvg = (key, { color = MARKS[key].color, small = false } = {}) => svg(512, 512, centred(key, { size: 512, fill: 0.92, color, small }), label(key));
/** The app icon. square: no rounded corners, for stores that round the corners themselves. */
export const tileSvg = (key, { square = false, small = false } = {}) =>
  svg(512, 512, `<rect width="512" height="512"${square ? "" : ' rx="116"'} fill="${MARKS[key].color}"/>${centred(key, { size: 512, fill: small ? 0.7 : 0.62, color: "#fff", small })}`, label(key));
/** Mark and name side by side. ink: the colour of the words. */
export const lockupSvg = (key, { color = MARKS[key].color, ink = "#101828" } = {}) => {
  const word = WORDS[key], s = 1.12, w = Math.ceil(200 + 44 + word.w * s + 8);
  return svg(w, 200, `${centred(key, { size: 200, fill: 0.96, color })}<g fill="${ink}" transform="translate(244 143) scale(${s})"><path d="${word.a}"/><path d="${word.b}"/></g>`, label(key));
};

/** The icon used all over belvoid.com, in the product's own colour (.c-<key> in guard.css). Guard shows the main logo as it is. */
export const siteIcon = (key, size = 32) => {
  const guard = key === "guard", small = size <= 40;
  const back = guard ? '<rect x=".5" y=".5" width="31" height="31" rx="8.5" fill="#fff" stroke="#d9d6e8"/>' : '<rect width="32" height="32" rx="7.25" fill="var(--c)"/>';
  return `<svg class="picon c-${key}" viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true" focusable="false">${back}${centred(guard ? "belvoid" : key, { size: 32, fill: small ? 0.7 : 0.64, color: guard ? MARKS.belvoid.color : "#fff", small })}</svg>`;
};
