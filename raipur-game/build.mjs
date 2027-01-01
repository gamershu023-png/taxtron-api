// Builds the game into guard/raipur/ (served at belvoid.com/raipur). `node build.mjs <folder>` writes a stand-alone copy instead.
// Needs: npm i three@0.188.0 esbuild @fontsource/baloo-2 (in this folder; not used by the rest of the site).
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants } from 'node:zlib';
import { DISTRICTS, DIVISIONS, REGIONS, divOf } from './src/places.js';
import { GAME, GAME_LD } from '../scripts/raipur-pages.mjs';
const here = dirname(fileURLToPath(import.meta.url)), alone = process.argv[2], out = alone || join(here, '../guard/raipur'), base = alone ? './' : '/guard/raipur/';
mkdirSync(join(out, 'fonts'), { recursive: true });
const pack = (from, to, define = {}) => build({ entryPoints: [join(here, 'src', from)], outfile: join(out, to), define, bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'inline', nodePaths: process.env.NODE_PATH ? [process.env.NODE_PATH] : [] });
await pack('main.js', 'game.js');
const DATA = ['map.json', 'buildings.bin', 'roads.bin'], MAPS = DISTRICTS.flatMap((d) => d[2]).filter((d) => d !== 'raipur'); for (const d of MAPS) mkdirSync(join(out, d), { recursive: true }); for (const d of ['', ...MAPS]) for (const f of DATA) cpSync(join(here, 'data', d, f), join(out, d, f));
for (const d of ['', ...MAPS]) cpSync(join(here, 'data', d, 'far.bin'), join(out, d, 'far.bin')); // mountains on the horizon, fetched after the start (src/far.js)
cpSync(join(here, 'data/world.json'), join(out, 'world.json')); // the map of all maps
const size = (f) => statSync(join(out, f)).size;
await pack('boot.js', 'boot.js', { SIZES: JSON.stringify({ game: size('game.js'), raipur: DATA.map(size), ...Object.fromEntries(MAPS.map((d) => [d, DATA.map((f) => size(d + '/' + f))])) }) }); // boot.js brings in the rest, see there
await pack('again.js', 'again.js');
const req = createRequire(process.env.NODE_PATH ? join(process.env.NODE_PATH, 'x.js') : import.meta.url), fonts = join(dirname(req.resolve('@fontsource/baloo-2/package.json')), 'files');
for (const [a, b] of [['devanagari', 'dev'], ['latin', 'lat']]) cpSync(join(fonts, `baloo-2-${a}-700-normal.woff2`), join(out, `fonts/baloo-${b}.woff2`));
const ZONES = Object.keys(JSON.parse(readFileSync(join(here, 'zones.json'), 'utf8'))).flatMap((z) => [`chunks/${z}.geojson`, `chunks/${z}.webp`]); // hand-finished places, see docs/location-pipeline.md
for (const f of ZONES) mkdirSync(dirname(join(out, f)), { recursive: true });
const PIC = [...ZONES, 'zone/albedo.webp', 'zone/albedo-s.webp', 'zone/relief.webp', 'photo/photos.webp', 'photo/leaves.webp', 'photo/clouds.webp', ...['morning', 'evening', 'night', 'rain', 'fog'].map((t) => `sky/${t}.bin`)]; for (const d of ['photo', 'sky', 'zone']) mkdirSync(join(out, d), { recursive: true }); for (const f of PIC) cpSync(join(here, 'data', f), join(out, f));
cpSync(join(here, 'src/game.css'), join(out, 'game.css'));
const v = (f) => createHash('sha256').update(readFileSync(join(out, f))).digest('hex').slice(0, 10);
writeFileSync(join(out, 'game.css'), readFileSync(join(out, 'game.css'), 'utf8').replace(/fonts\/baloo-\w+\.woff2/g, (f) => `${f}?v=${v(f)}`)); // so that a phone keeps the letters and doesn't ask for them on every visit
const dv = createHash('sha256').update([...['', ...MAPS.map((d) => d + '/')].flatMap((d) => DATA.map((f) => v(d + f))), ...['', ...MAPS.map((d) => d + '/')].map((d) => v(d + 'far.bin')), ...PIC.map(v), v('world.json')].join()).digest('hex').slice(0, 10); // one version for all map files, so old and new pieces never mix
let html = readFileSync(join(here, 'src/index.html'), 'utf8').replaceAll('{{districts}}', DISTRICTS.length).replaceAll('{{maps}}', MAPS.length + 1).replace('data-base="./"', `data-base="${base}" data-v="${dv}" data-game="game.js?v=${v('game.js')}"`).replace('<link rel="stylesheet"', `<link rel="preload" as="fetch" crossorigin href="${base}game.js?v=${v('game.js')}">\n<link rel="stylesheet"`).replace('./game.css', `${base}game.css?v=${v('game.css')}`).replace('./boot.js', `${base}boot.js?v=${v('boot.js')}`).replace('./again.js', `${base}again.js?v=${v('again.js')}`);
if (!alone) { // for the Android app: every district, its maps and about how much each one takes to download
  const list = DISTRICTS.map((d) => [d[0], d[1], d[2].map((id) => [id, REGIONS[id].hi, REGIONS[id].en, [...DATA, 'far.bin'].reduce((n, f) => n + brotliCompressSync(readFileSync(join(out, REGIONS[id].dir, f)), { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }).length, 0)]), divOf(d)]);
  await pack('app.js', 'app.js', { MAPS: JSON.stringify(list), DIVS: JSON.stringify(DIVISIONS) });
}
if (!alone) { // the site's own copy: link preview, canonical address and the cookie-free visit counter
  for (const f of ['og.jpg', 'icon-192.png', 'icon-512.png', 'icon-mask-512.png', 'app.webmanifest', 'sw.js', 'assetlinks.json']) cpSync(join(here, 'src', f), join(out, f));
  html = html.replace(/<title>.*?<\/title>/, `<title>${GAME.title}</title>`).replace(/(<meta name="description" content=")[^"]*/, `$1${GAME.description}`).replace(/<meta name="claude:search"[^>]*>\n/, '').replace('</head>', `<link rel="canonical" href="https://belvoid.com/raipur">
<link rel="icon" type="image/png" href="/guard/raipur/icon-192.png?v=${v('icon-192.png')}">
<link rel="apple-touch-icon" href="/guard/raipur/icon-192.png?v=${v('icon-192.png')}">
<link rel="manifest" href="/guard/raipur/app.webmanifest">
<meta name="robots" content="max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Belvoid"><meta property="og:url" content="https://belvoid.com/raipur">
<meta property="og:title" content="रइपुरिहा: Chhattisgarh Grind, the Raipur driving game"><meta property="og:description" content="Drive the real roads of Raipur and Durg districts, towns and villages. Free, in your browser.">
<meta property="og:image" content="https://belvoid.com/guard/raipur/og.jpg?v=${v('og.jpg')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...GAME_LD })}</script>
</head>`).replace('</body>', `<script src="/guard/raipur/app.js?v=${v('app.js')}" defer></script>\n<script src="/guard/site.js" defer></script>\n</body>`);
}
writeFileSync(join(out, 'index.html'), html);
