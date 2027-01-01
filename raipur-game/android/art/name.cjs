// The app's name as a picture: Chhattisgarh Grind, below it Raipuriha. Used by make.cjs (opening picture) and feature.cjs.
const { readFileSync } = require('node:fs'), { join } = require('node:path');
const at = (f) => join(__dirname, '../../', f), b64 = (f) => readFileSync(at(f)).toString('base64');
const font = `@font-face{font-family:B;src:url(data:font/woff2;base64,${b64('../guard/raipur/fonts/baloo-dev.woff2')});unicode-range:U+0900-097F}@font-face{font-family:B;src:url(data:font/woff2;base64,${b64('../guard/raipur/fonts/baloo-lat.woff2')})}`;
const auto = readFileSync(at('art/icon-mask.svg'), 'utf8').match(/<g transform="translate\(136 188\) scale\(0\.4\)">[\s\S]*<\/g>/)[0]; // the auto of the icon
/** w: width in pixels, c: colour of the name, s: colour of the subtitle. */
const name = (w, c, s) => `<div style="width:${w}px;font:700 ${w * .148}px/1 B;color:${c};text-align:center;white-space:nowrap">
<svg viewBox="130 0 260 192" style="display:block;width:${w * .25}px;height:${w * .185}px;margin-left:${w * .09}px;margin-bottom:-${w * .006}px">${auto}</svg>
<div style="height:${w * .034}px;background:repeating-linear-gradient(115deg,#1c1410 0 ${w * .03}px,#ffc21a ${w * .03}px ${w * .06}px);outline:${w * .006}px solid #1c1410"></div>
<div style="margin-top:${w * .04}px">Chhattisgarh</div><div style="font-size:${w * .25}px;line-height:.86">Grind</div><div style="font-size:${w * .095}px;line-height:1.15;color:${s};margin-top:${w * .012}px">Raipuriha</div></div>`;
module.exports = { at, b64, font, name };
