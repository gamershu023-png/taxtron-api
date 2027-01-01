// Draws the app's icon layers, the opening picture and the store icon from raipur-game/art. Run: node art/make.cjs (needs Playwright)
const { chromium } = require('playwright'), { readFileSync, writeFileSync, mkdirSync } = require('node:fs'), { join } = require('node:path');
const { font, name } = require('./name.cjs');
const art = (f) => readFileSync(join(__dirname, '../../art', f), 'utf8'), res = join(__dirname, '../app/src/main/res'), store = join(__dirname, '../store');
const inner = art('icon-mask.svg').replace(/^<svg[^>]*>|<\/svg>\s*$/g, '').replace(/<rect x="-90"[^>]*>/, '').replace(/<path d="M-90 -90H602[^>]*>/, ''); // the art without its ground
// Android shows the middle two thirds of an icon layer: the maskable icon (672 wide) fills that, the ground goes on around it.
const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${body}</svg>`, BOX = '-248 -248 1008 1008';
const ground = '<rect x="-260" y="-260" width="1040" height="1040" fill="#c1272d"/><path d="M-260-260H780V236H-260Z" fill="#ffc21a"/><rect x="-260" y="186" width="1040" height="80" fill="#1c1410"/>';
const mono = `<g fill="#000"><g transform="translate(70 330) scale(.62)"><path d="M34-92V-246H336V-128H436V-250L522-254C574-232 598-176 592-108L560-84H60Z"/><path d="M34-236C30-372 48-446 128-452H404C452-450 474-428 490-392L540-250H492L446-388H214V-236Z"/><circle cx="136" cy="-56" r="58"/><circle cx="502" cy="-54" r="54"/></g></g>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  const draw = async (s, w, h, out, solid) => { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<style>*{margin:0}svg{display:block;width:${w}px;height:${h}px}</style>${s}`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150); writeFileSync(out, await p.screenshot({ omitBackground: !solid })); };
  const mip = join(res, 'mipmap-xxxhdpi'); mkdirSync(store, { recursive: true });
  await draw(svg(BOX, ground), 432, 432, join(mip, 'ic_background.png'), 1);
  await draw(svg(BOX, inner), 432, 432, join(mip, 'ic_foreground.png'));
  await draw(svg(BOX, mono), 432, 432, join(mip, 'ic_mono.png'));
  await draw(`<div style="width:192px;height:192px;border-radius:38px;overflow:hidden">${art('icon.svg')}</div>`, 192, 192, join(mip, 'ic_launcher.png')); // Android 7
  await draw(art('icon.svg'), 512, 512, join(store, 'icon-512.png'), 1); // Google Play rounds the corners itself
  await draw(`<style>${font}</style><div style="width:900px;height:900px;display:grid;place-items:center">${name(620, '#c1272d', '#1c1410')}</div>`, 900, 900, join(res, 'drawable-nodpi/splash.png'));
  await b.close();
})();
