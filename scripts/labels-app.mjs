// The label maker's screen. The website and the Google Sheets add-on are both made from this one piece of HTML.
import { LABEL_PLANS } from "./labels-prices.mjs";
const opt = (v, t, on) => `<option value="${v}"${on ? " selected" : ""}>${t}</option>`;
export const appBody = ({ addon = false } = {}) => `<div id="maker" class="maker" data-addon="${addon ? 1 : 0}">
  <div class="steps">
    <section class="step" aria-labelledby="h-list"><h2 id="h-list">Your list</h2>
      ${addon ? `<p class="small" id="from">Reading your sheet…</p><div class="row"><button type="button" class="btn-s" id="refresh">Read the sheet again</button></div>` : `<label class="small" for="paste">Paste cells from Excel or Google Sheets, or one label per line.</label>
      <textarea id="paste" rows="6" spellcheck="false" wrap="off"></textarea>
      <div class="row"><label class="btn-s file">Open a CSV file<input type="file" id="file" accept=".csv,.tsv,.txt,text/csv,text/plain"></label><button type="button" class="btn-s" id="clear">Clear</button></div>`}
      <label class="tick"><input type="checkbox" id="heads"> The first row holds the headings</label>
      <p class="small" id="count" role="status"></p>
    </section>
    <section class="step" aria-labelledby="h-sheet"><h2 id="h-sheet">Your label sheet</h2>
      <label class="small" for="sheet">Find the number on the packet, or pick by size.</label>
      <select id="sheet"></select>
      <div id="custom" class="grid" hidden>
        <label>Sheet<select data-c="page">${opt("a4", "A4")}${opt("letter", "US Letter")}${opt("other", "Other size")}</select></label><label>Measure in<select data-c="unit">${opt("mm", "mm")}${opt("in", "inches")}</select></label>
        <label data-other>Sheet width<input data-c="pw" inputmode="decimal"></label><label data-other>Sheet height<input data-c="ph" inputmode="decimal"></label>
        <label>Label width<input data-c="w" inputmode="decimal"></label><label>Label height<input data-c="h" inputmode="decimal"></label>
        <label>Labels across<input data-c="nx" inputmode="numeric"></label><label>Labels down<input data-c="ny" inputmode="numeric"></label>
        <label>Left margin<input data-c="x0" inputmode="decimal"></label><label>Top margin<input data-c="y0" inputmode="decimal"></label>
        <label>Gap across<input data-c="gx" inputmode="decimal"></label><label>Gap down<input data-c="gy" inputmode="decimal"></label>
      </div>
      <p class="small" id="sheet-note"></p>
    </section>
    <section class="step" aria-labelledby="h-design"><h2 id="h-design">What goes on each label</h2>
      <div class="chips" id="chips" aria-label="Add a column"></div>
      <label class="sr" for="text">Label text</label><textarea id="text" rows="5" spellcheck="false"></textarea>
      <div class="grid">
        <label>Text size<select id="size">${opt("0", "Fit to label", true)}${[5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 60, 72].map((n) => opt(n, `Up to ${n}`)).join("")}</select></label>
        <label>Position<select id="align">${opt("left", "Left")}${opt("center", "Centre")}${opt("right", "Right")}</select></label>
      </div>
      <div class="ticks"><label class="tick"><input type="checkbox" id="bold"> First line bold</label><label class="tick"><input type="checkbox" id="border"> Border</label></div>
      <div class="grid">
        <label>Barcode<select id="code">${opt("none", "None")}${opt("qr", "QR code")}${opt("code128", "Barcode (Code 128)")}${opt("ean", "EAN or UPC")}</select></label>
        <label data-code>Made from<select id="codeFrom"></select></label>
      </div>
      <label class="tick" data-bars><input type="checkbox" id="codeText"> Show the number under the bars</label>
    </section>
    <details class="step"><summary>Copies, used sheets and fine adjustment</summary>
      <div class="grid">
        <label>Copies of each<input id="copies" inputmode="numeric" value="1"></label>
        <label>Or copies from a column<select id="copiesFrom"></select></label>
        <label>Start at label number<input id="start" inputmode="numeric" value="1"></label><span class="small">For a sheet with some labels already used. You can also click a place on the preview.</span>
        <label>Move right (mm)<input id="nudgeX" inputmode="decimal" value="0"></label><label>Move down (mm)<input id="nudgeY" inputmode="decimal" value="0"></label>
      </div>
      <p class="small">If your printer prints a little off, measure how far and type it here. A minus sign moves left or up.</p>
    </details>
  </div>
  <div class="out">
    <div class="sheetbar"><p id="summary" role="status"></p><div class="pager"><button type="button" class="btn-s" id="prev" aria-label="Previous sheet">←</button><span id="page"></span><button type="button" class="btn-s" id="next" aria-label="Next sheet">→</button></div></div>
    <div class="paper"><canvas id="canvas" role="img" aria-label="Preview of the sheet"></canvas></div>
    <ul id="notes" class="notes" hidden></ul>
    <div class="go"><button type="button" class="btn-m" id="make">Download the PDF</button><button type="button" class="btn-s" id="test">Test page</button></div>
    <p class="small" id="tip">Print it at 100% or “Actual size”, never “Fit to page”. Print the test page on plain paper first and hold it against your label sheet.</p>
    <p class="msg" id="msg" role="status"></p>
    <p class="small" id="plan"></p>
  </div>
  <dialog id="buy" aria-labelledby="buy-h">
    <form method="dialog"><button class="btn-s x" aria-label="Close">Close</button></form>
    <h2 id="buy-h">Print as many as you like</h2>
    <p id="buy-why">Files of up to 100 labels are free. A plan takes the limit away.</p>
    ${addon ? `<p><a class="btn-m" href="https://belvoid.com/labels/make#plan" target="_blank" rel="noopener">See the plans on belvoid.com</a></p>` : `<div class="plans">${LABEL_PLANS.map((p) => `<button type="button" class="plan" data-buy="${p.id}"><b data-inr="${p.inr}" data-usd="${p.usd}">${p.inr}</b><span>${p.label}</span></button>`).join("")}</div>
    <p class="small">One payment. It never renews by itself. Full refund within 14 days. <a href="/labels/terms" target="_blank">Terms</a></p>`}
    <p class="msg" id="buy-msg" role="status"></p>
    <details><summary>I already have a key</summary><form id="key-form"><label>Your key<input name="key" placeholder="BL-…" autocomplete="off" required></label><button class="btn-s">Use this key</button></form></details>
    ${addon ? "" : `<details><summary>I paid but lost my key</summary><form id="again"><label>Payment ID<input name="paymentId" placeholder="pay_…" autocomplete="off" required></label><label>Phone or email you paid with<input name="contact" required></label><button class="btn-s">Find my key</button></form></details>`}
  </dialog>
</div>`;
