// The wide picture at the top of the Google Play page. node art/feature.cjs
const { chromium } = require('playwright'), { join } = require('node:path'), { b64, font } = require('./name.cjs');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 500 } });
  await p.setContent(`<style>${font}
  *{margin:0;box-sizing:border-box}body{width:1024px;height:500px;overflow:hidden;background:#c1272d;font:700 34px/1.25 B;color:#fff6e3}.p{height:290px;background:url(data:image/jpeg;base64,${b64('src/og.jpg')}) 50% 0/1024px auto}
  .s{height:16px;background:repeating-linear-gradient(115deg,#1c1410 0 22px,#ffc21a 22px 44px)}.r{height:194px;padding:0 44px;display:flex;align-items:center;justify-content:space-between}.r p{text-align:right}.n{font-size:58px;line-height:1.1;white-space:nowrap}.n i{display:block;font:inherit;font-size:42px;color:#ffc21a}small{display:block;font-size:25px;color:#ffc21a}</style>
  <div class="p"></div><div class="s"></div><div class="r"><div class="n">Chhattisgarh Grind<i>Raipuriha</i></div><p>गाड़ी, रेल, मेट्रो, किरकेट<small>The real roads of Chhattisgarh</small></p></div>`);
  await p.waitForTimeout(300); await p.screenshot({ path: join(__dirname, '../store/feature-1024x500.png') }); await b.close();
})();
