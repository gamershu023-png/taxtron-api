// The wide picture at the top of the Google Play page. node art/feature.cjs
const { chromium } = require('playwright'), { readFileSync } = require('node:fs'), { join } = require('node:path');
const at = (f) => join(__dirname, '../../', f), b64 = (f) => readFileSync(at(f)).toString('base64');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 500 } });
  await p.setContent(`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${b64('../guard/raipur/fonts/baloo-dev.woff2')});unicode-range:U+0900-097F}@font-face{font-family:B;src:url(data:font/woff2;base64,${b64('../guard/raipur/fonts/baloo-lat.woff2')})}
  *{margin:0;box-sizing:border-box}body{width:1024px;height:500px;overflow:hidden;background:#c1272d;font:700 34px/1.25 B;color:#fff6e3}.p{height:290px;background:url(data:image/jpeg;base64,${b64('src/og.jpg')}) 50% 0/1024px auto}
  .s{height:16px;background:repeating-linear-gradient(115deg,#1c1410 0 22px,#ffc21a 22px 44px)}.r{height:194px;padding:0 44px;display:flex;align-items:center;justify-content:space-between}.r svg{height:176px;width:auto}.r p{text-align:right}small{display:block;font-size:25px;color:#ffc21a}</style>
  <div class="p"></div><div class="s"></div><div class="r">${readFileSync(at('art/logo-light.svg'), 'utf8')}<p>गाड़ी, रेल, मेट्रो, किरकेट<small>The real roads of Chhattisgarh</small></p></div>`);
  await p.waitForTimeout(300); await p.screenshot({ path: join(__dirname, '../store/feature-1024x500.png') }); await b.close();
})();
