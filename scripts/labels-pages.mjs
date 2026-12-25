// Content of belvoid.com/labels. Built into guard/ by scripts/build-guard.mjs.
// The label maker is guard/labels/make.js, its rules are guard/labels/core.js, its screen is scripts/labels-app.mjs.
import { OPERATOR } from "./pdf-repair-pages.mjs";
import { productHero, sellerNote } from "./site-products.mjs";
import { appBody } from "./labels-app.mjs";
import { PLANS, REFUND_DAYS } from "../api/_lib/labels-plans.js";
import { FREE_LABELS as FREE, IN, MM, SHEETS, inches, mm, perSheet, place, sizeText } from "../guard/labels/core.js";

const UPDATED = "24 December 2026", MAIL = "bliss@belvoid.com";
const mail = (subject, text = MAIL) => `<a href="mailto:${MAIL}?subject=${encodeURIComponent(subject)}">${text}</a>`;
const { month: MONTH, year: YEAR } = PLANS;
const TM = "Avery is a trademark of Avery Products Corporation and CCL Label. Belvoid is not connected with them, and names the sheet numbers only to say what fits.";
const page = (key, path, name, title, description, more) => ({ key: "labels-" + key, file: `labels/${key}.html`, path, name, title, description, brand: "labels", updated: UPDATED, lastmod: "2026-12-24", ...more });
const slug = (s) => s.id.toLowerCase();
const NUMBERED = SHEETS.filter((s) => /^L?\d+$/.test(s.id));
const both = (s) => (s.page === "letter" ? `${inches(s.w)} × ${inches(s.h)} in` : `${mm(s.w)} × ${mm(s.h)} mm`);

const GUIDES = [
  page("excel", "/labels/print-labels-from-excel", "Labels from Excel", "How to print labels from Excel without mail merge | Belvoid", "Print address, price or barcode labels straight from an Excel list. No Word and no mail merge: copy the cells, pick the sheet, download a PDF."),
  page("google-sheets", "/labels/print-labels-from-google-sheets", "Labels from Google Sheets", "How to print labels from Google Sheets | Belvoid Labels", "Turn a Google Sheet into printed address or barcode labels in a few minutes, without giving any app access to your Google Drive."),
  page("barcode", "/labels/barcode-labels", "Barcode and QR labels", "Barcode label maker from a list: Code 128, EAN, UPC and QR", "Make barcode or QR labels in bulk from a list of SKUs, prices or links. Prints on A4 and Letter sheets and on label printers."),
  page("off-centre", "/labels/labels-not-lining-up", "Labels not lining up", "Labels not lining up when you print? Five fixes | Belvoid", "Why printed labels drift off their stickers, and how to fix it: print scaling, paper size, printer margins, the feed and the wrong sheet number.")
];
export const LABELS_PAGES = [
  page("index", "/labels", "Belvoid Labels", "Print labels from Excel or Google Sheets | Belvoid Labels", `Paste your list, pick your label sheet and download a PDF that lines up. Address, price, barcode and QR labels. Free for ${FREE} labels a file, no sign-up.`),
  page("make", "/labels/make", "Label maker", "Free label maker: paste a list, print the sheet | Belvoid", `Make address, price, barcode and QR labels from a list. Your list stays in your browser. Free for up to ${FREE} labels a file.`, { app: true }),
  page("sizes", "/labels/sizes", "Label sizes", "Label sheet sizes and templates, US Letter and A4 | Belvoid", "Measurements of common label sheets, such as 5160, 5163, L7160 and L7163: label size, labels per sheet, margins and gaps."),
  ...GUIDES,
  ...NUMBERED.map((s) => page(slug(s), `/labels/${slug(s)}`, `${s.id} labels`, `${s.id} label template: ${both(s)}, ${perSheet(s)} per sheet | Belvoid`, `Print on ${s.id} label sheets from Excel or Google Sheets. ${perSheet(s) === 1 ? "One label" : perSheet(s) + " labels"} per ${s.page === "letter" ? "US Letter" : "A4"} sheet, ${both(s)} each, with exact margins.`, { sheet: s })),
  page("help", "/labels/help", "Help", "Help | Belvoid Labels", "How to paste a list, choose a sheet, add barcodes, use a half-used sheet, print at the right size and use your key."),
  page("terms", "/labels/terms", "Terms and refunds", "Terms and refunds | Belvoid Labels", `Terms for Belvoid Labels: what is free, what a plan gives you, no automatic renewal, and full refunds within ${REFUND_DAYS} days.`),
  page("privacy", "/labels/privacy", "Privacy", "Privacy notice | Belvoid Labels", "Your list never leaves your browser. What Belvoid Labels keeps on your device, and what Razorpay handles when you pay.")
];

/** The sheet drawn to scale. */
export const diagram = (s, text = true) => `<svg class="sheet-pic" viewBox="-1 -1 ${+(s.pw + 2).toFixed(1)} ${+(s.ph + 2).toFixed(1)}" role="img" aria-label="${text ? `Drawing of a ${s.id} sheet with ${perSheet(s)} labels` : "A label sheet"}"><rect width="${s.pw}" height="${s.ph}" fill="#fff" stroke="#98a2b3" stroke-width="1.5"/>${Array.from({ length: perSheet(s) }, (_, i) => { const p = place(s, { start: 1 }, i); return `<rect x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" width="${s.w.toFixed(1)}" height="${s.h.toFixed(1)}" rx="${s.r}" fill="#edf4e4" stroke="#3d6b21"/>`; }).join("")}</svg>`;

const FAQ = [
  ["Will the labels line up with my sheet?", `The PDF is made to the exact measurements of the sheet, and it asks your printer not to change the size. Print at 100% or “Actual size”. If your own printer is a little off, print the test page, measure the difference and type it in.`],
  ["Do you see my list?", "No. The labels are made inside your browser, and your names and addresses are never sent to us. You don't sign in, and the Google Sheets version asks only for the one spreadsheet you open it in."],
  [`What happens after ${FREE} labels?`, `Files of up to ${FREE} labels are free, as often as you like and with every feature. A plan takes the limit away: ${MONTH.inr} for 30 days or ${YEAR.inr} for a year in India. Outside India, there is no limit for now, because we don't sell plans for Labels in other currencies yet.`],
  ["Does a plan renew by itself?", "No. You pay once, and it simply ends. There is nothing to cancel."],
  ["Can I print in Hindi and other languages?", "Yes. Any language and script that your computer can show will print, and one list can mix several."],
  ["Which barcodes can it make?", "QR codes, Code 128, EAN-13 and UPC-A. The last digit of an EAN or UPC number is checked, because a wrong one won't scan. To sell in most shops you need your own numbers from GS1. We don't sell or invent them."],
  ["Does it work with a label printer?", "Yes. Choose a roll size, such as 4 × 6 inches or 50 × 25 mm, or type your own. The PDF then has one label per page."]
];

export function labelsPages({ layout, docPage }) {
  const P = Object.fromEntries(LABELS_PAGES.map((p) => [p.key.slice(7), p])), out = {};
  const cta = `<a class="btn btn-solid" href="/labels/make">Make labels</a>`;
  out["labels/index.html"] = layout(P.index, `
${productHero("labels", { heading: "From a list to a sheet of labels.", lead: "Paste cells from Excel or Google Sheets, pick your label sheet and print. No mail merge, no sign-up, and your list stays on your computer.", cta: cta + `<a class="btn btn-line" href="/labels/make?sample=products">Try price labels</a>`, note: `Free for up to ${FREE} labels a file.` })}

<section id="how"><div class="wrap">
  <div class="sec-head"><h2>What it prints</h2></div>
  <div class="grid-3">
    <div class="card"><h3>Address labels</h3><p class="muted">Wedding cards, invoices, parcels. An empty “Address 2” leaves no gap, and long names shrink to fit.</p><a href="/labels/print-labels-from-excel">Labels from Excel</a></div>
    <div class="card"><h3>Price and barcode labels</h3><p class="muted">Code 128, EAN, UPC or QR from any column. Print three of one product and ten of the next from a quantity column.</p><a href="/labels/barcode-labels">Barcode labels</a></div>
    <div class="card"><h3>Name badges and folders</h3><p class="muted">Big centred names for an event, a class or a row of files. The size adjusts to each name.</p><a href="/labels/sizes">All the sizes</a></div>
  </div>
</div></section>

<section class="tint" id="fit"><div class="wrap narrow">
  <h2>Made to line up</h2>
  <div class="prose">
  <p>Most labels drift because the printer shrinks the page to fit. This PDF tells it not to, and is drawn to the real measurements of the sheet.</p>
  <ul><li>A test page on plain paper shows the edges of every label, so you don't waste stickers.</li><li>If five labels on a sheet are gone, click the sixth and printing starts there.</li><li>If your printer pulls paper in 1 mm to the left, type 1 and it is corrected.</li></ul>
  <p>Common sheets: ${NUMBERED.slice(0, 4).concat(NUMBERED.filter((s) => s.id.startsWith("L")).slice(0, 4)).map((s) => `<a href="/labels/${slug(s)}">${s.id}</a>`).join(", ")}, or <a href="/labels/sizes">all of them</a>.</p>
  </div>
</div></section>

<section id="price"><div class="wrap">
  <div class="sec-head"><h2>Price</h2></div>
  <div class="table-wrap fit"><table>
    <thead><tr><th scope="col">Plan</th><th scope="col">What you get</th><th scope="col">Price</th></tr></thead>
    <tbody><tr><td>Free</td><td>Every feature, up to ${FREE} labels in one file, as many files as you like</td><td>₹0</td></tr><tr><td>30 days</td><td>No limit</td><td>${MONTH.inr}</td></tr><tr><td>1 year</td><td>No limit</td><td>${YEAR.inr}</td></tr></tbody>
  </table></div>
  <p class="note">One payment that never renews by itself. Full refund within ${REFUND_DAYS} days. Outside India there is no limit for now and nothing to pay.</p>
  <div class="cta"><a class="btn btn-line" href="/labels/make#plan">Get a plan</a></div>
  ${sellerNote(OPERATOR)}
</div></section>

<section class="tint" id="questions"><div class="wrap narrow">
  <h2>Questions</h2>
  <div>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ")}</div>
</div></section>

<section><div class="wrap band"><div><h2>Your next sheet is two minutes away</h2><p class="muted">Paste the list and look at the preview.</p></div><div class="cta" style="margin:0">${cta}</div></div></section>`, { faq: FAQ });

  out["labels/make.html"] = layout(P.make, `
<link rel="stylesheet" href="/guard/labels/labels.css">
<div class="wrap maker-page"><h1>Label maker</h1><p class="muted">Your list stays in this browser. Nothing is uploaded.</p>
${appBody()}
<noscript><p>The label maker needs JavaScript.</p></noscript></div>
<script src="/guard/pdf-repair/vendor/pdf-lib-1.17.1.min.js" defer></script>
<script type="module" src="/guard/labels/make.js"></script>`);

  const sizeRow = (s) => `<tr><td>${/^L?\d/.test(s.id) ? `<a href="/labels/${slug(s)}">${s.id}</a>` : `<a href="/labels/make?size=${s.id}">${s.page === "roll" ? "Roll" : "A4 grid"}</a>`}</td><td>${s.use}</td><td>${sizeText(s)}</td><td>${s.nx} × ${s.ny} = ${perSheet(s)}</td></tr>`;
  const table = (id, h, list) => `<h2 id="${id}">${h}</h2>\n<div class="table-wrap"><table><thead><tr><th scope="col">Sheet</th><th scope="col">Used for</th><th scope="col">Label</th><th scope="col">Across × down</th></tr></thead><tbody>${list.map(sizeRow).join("")}</tbody></table></div>`;
  out["labels/sizes.html"] = docPage(P.sizes, {
    eyebrow: "Belvoid Labels", heading: "Label sizes", intro: "The number is printed on the packet, often as “same size as 5160”. Choose it here to see the measurements or start printing.",
    toc: [["letter", "US Letter"], ["a4", "A4"], ["rolls", "Label printers"], ["other", "Any other size"]],
    content: `${table("letter", "US Letter sheets", SHEETS.filter((s) => s.page === "letter"))}
${table("a4", "A4 sheets", SHEETS.filter((s) => s.page === "a4"))}
${table("rolls", "Label printers and rolls", SHEETS.filter((s) => s.page === "roll"))}
<h2 id="other">Any other size</h2>
<p>Choose “My own size” in the <a href="/labels/make">label maker</a> and type the label's width and height, how many go across and down, the margins and the gaps. Measure from the edge of the paper.</p>
<p class="note">${TM} Measurements of the numbered sheets are from the open gLabels template database, or worked out from the label size where the sheet is symmetrical. Print a test page before a large batch.</p>`
  });
  const fact = (k, v) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`, cm = (pt) => `${mm(pt)} mm (${(pt / IN).toFixed(pt / IN < 1 ? 3 : 2).replace(/\.?0+$/, "") || 0} in)`;
  for (const s of NUMBERED) {
    const n = perSheet(s), gapX = s.dx - s.w, gapY = s.dy - s.h, same = NUMBERED.filter((x) => x !== s && x.page === s.page).sort((a, b) => Math.abs(a.w * a.h - s.w * s.h) - Math.abs(b.w * b.h - s.w * s.h)).slice(0, 3);
    out[`labels/${slug(s)}.html`] = docPage(P[slug(s)], {
      eyebrow: "Belvoid Labels", heading: `${s.id} labels`, intro: `${s.use}. ${both(s)}, ${n === 1 ? "one" : n} to ${s.page === "letter" ? "a US Letter" : "an A4"} sheet.`,
      toc: [["print", "Print them"], ["sizes", "Measurements"], ...(s.also.length ? [["same", "Same size"]] : []), ["near", "Similar sheets"]],
      content: `
<h2 id="print">Print them from your list</h2>
<div class="two">${diagram(s)}<div><ol><li>Copy your rows from Excel or Google Sheets, with the headings.</li><li>Open the label maker. This sheet is already chosen.</li><li>Paste, check the preview and download the PDF.</li><li>Print at 100% or “Actual size”.</li></ol>
<p><a class="btn btn-solid" href="/labels/make?size=${s.id}">Make ${s.id} labels</a></p></div></div>
<h2 id="sizes">Measurements</h2>
<div class="table-wrap"><table><tbody>${fact("Label", `${cm(s.w)} wide, ${cm(s.h)} high`)}${fact("On a sheet", `${n}: ${s.nx} across, ${s.ny} down`)}${fact("Paper", s.page === "letter" ? "US Letter, 8.5 × 11 in" : "A4, 210 × 297 mm")}${fact("Top margin", cm(s.y0))}${fact("Left margin", cm(s.x0))}${s.nx > 1 ? fact("Gap across", gapX > 0.5 ? cm(gapX) : "None") : ""}${s.ny > 1 ? fact("Gap down", gapY > 0.5 ? cm(gapY) : "None") : ""}</tbody></table></div>
<p>These are the numbers to type if you set the sheet up yourself in Word or another program.</p>
${s.also.length ? `<h2 id="same">Sheets of the same size</h2>\n<p>The same layout fits ${s.also.join(", ")}.</p>` : ""}
<h2 id="near">Similar sheets</h2>
<ul>${same.map((x) => `<li><a href="/labels/${slug(x)}">${x.id}</a>: ${both(x)}, ${perSheet(x)} a sheet</li>`).join("")}</ul>
<p class="note">${TM}</p>`
    });
  }

  out["labels/excel.html"] = docPage(P.excel, {
    eyebrow: "Belvoid Labels", heading: "Print labels from Excel, without mail merge", intro: "Excel can't print a sheet of labels by itself. The usual way is a mail merge in Word. This is the short way.",
    toc: [["steps", "The short way"], ["list", "Set up the list"], ["word", "The Word way"], ["zeros", "Missing zeros"]],
    content: `
<h2 id="steps">The short way</h2>
<ol><li>In Excel, select your rows with the headings and copy them.</li><li>Paste them into the <a href="/labels/make">label maker</a>. It finds the name, address and PIN or ZIP columns by their headings.</li><li>Choose your label sheet by the number on the packet.</li><li>Look at the preview, then download the PDF and print it at 100%.</li></ol>
<h2 id="list">Set up the list</h2>
<p>Use one row per label and one column per piece: Name, Address, Address 2, City, State, PIN. Separate columns let you change the layout later, and an empty cell leaves no gap on the label.</p>
<div class="table-wrap"><table><thead><tr><th scope="col">Name</th><th scope="col">Address</th><th scope="col">City</th><th scope="col">State</th><th scope="col">PIN</th></tr></thead><tbody><tr><td>Asha Verma</td><td>14 Lake View Road</td><td>Raipur</td><td>Chhattisgarh</td><td>492001</td></tr></tbody></table></div>
<h2 id="word">The Word way</h2>
<p>If you have Word on your computer, you can do it there. Save the workbook, open Word, and choose Mailings, Start Mail Merge, Labels. Pick the sheet number, then Select Recipients, Use an Existing List and your file. Insert the fields in the first label, press Update Labels, and then Finish &amp; Merge.</p>
<p>It is worth learning if you also need to change each label by hand afterwards.</p>
<h2 id="zeros">Missing zeros at the front</h2>
<p>Excel turns 02134 into 2134, because it thinks a ZIP code is a number. Select the column, choose Format Cells, Special, ZIP Code, and copy again. For phone numbers and SKUs, choose Text before you type them.</p>`
  });
  out["labels/google-sheets.html"] = docPage(P["google-sheets"], {
    eyebrow: "Belvoid Labels", heading: "Print labels from Google Sheets", intro: "Google Sheets has no label feature of its own. Copy and paste is the quickest way, and no app has to see your Drive.",
    toc: [["steps", "Copy and paste"], ["some", "Only some rows"], ["access", "Why access matters"], ["docs", "What about Google Docs?"]],
    content: `
<h2 id="steps">Copy and paste</h2>
<ol><li>In your sheet, click a cell in the list and press Ctrl+A, or ⌘A on a Mac, then copy.</li><li>Paste into the <a href="/labels/make">label maker</a>.</li><li>Choose the label sheet, check the preview and download the PDF.</li></ol>
<h2 id="some">Only some rows</h2>
<p>Filter the sheet first, for example to this week's orders. When you copy a filtered list, Google Sheets copies only the rows you can see. Include the heading row.</p>
<h2 id="access">Why access matters</h2>
<p>Many label add-ons ask to “see, edit, create and delete” all your Google Docs and Sheets. A label only needs one list. Before you accept, read the permission screen, and check what you've already allowed at <a href="https://myaccount.google.com/connections" rel="noopener">your Google account's connections page</a>.</p>
<p>With copy and paste, nothing gets access. The labels are made in your browser and your list isn't uploaded.</p>
<h2 id="docs">What about Google Docs?</h2>
<p>Docs has no label templates either. You can build a table with the right cell sizes, but Docs adds its own margins, so rows drift down the page. A PDF made to the sheet's measurements avoids that.</p>`
  });
  out["labels/barcode.html"] = docPage(P.barcode, {
    eyebrow: "Belvoid Labels", heading: "Barcode and QR labels from a list", intro: "Paste products with their codes and prices, and print a sheet or a roll of stickers.",
    toc: [["steps", "How to"], ["which", "Which barcode"], ["size", "Size that scans"], ["printers", "Label printers"]],
    content: `
<h2 id="steps">How to</h2>
<ol><li>Paste a list with columns such as Product, Price, SKU and Quantity into the <a href="/labels/make?sample=products">label maker</a>.</li><li>Under Barcode, choose the kind and the column it is made from.</li><li>To print a different number of each product, open “Copies, used sheets and fine adjustment” and choose your quantity column.</li><li>Print one sheet and scan a few before printing the rest.</li></ol>
<h2 id="which">Which barcode</h2>
<div class="table-wrap"><table><thead><tr><th scope="col">Kind</th><th scope="col">Use it for</th><th scope="col">Holds</th></tr></thead><tbody><tr><td>Code 128</td><td>Your own stock codes, asset tags, warehouse labels</td><td>English letters, digits and signs, up to 60</td></tr><tr><td>EAN or UPC</td><td>Products sold in shops and marketplaces</td><td>12 or 13 digits, from GS1</td></tr><tr><td>QR code</td><td>Links, UPI payment links, Wi-Fi, long text</td><td>Any text</td></tr></tbody></table></div>
<p>For your own shop, Code 128 with your own SKU is enough. You need GS1 numbers when other shops or marketplaces will scan your product.</p>
<h2 id="size">Size that scans</h2>
<p>Long codes make wide barcodes. If a barcode has to be squeezed too much, the label maker warns you. Then use a shorter code, a wider label or a QR code.</p>
<h2 id="printers">Label printers</h2>
<p>For a thermal printer, choose a size under “Label printers and rolls”, such as 50 × 25 mm or 4 × 6 inches. The PDF has one page per label. In the print window, set the paper size to the same size and the scale to 100%.</p>`
  });
  out["labels/off-centre.html"] = docPage(P["off-centre"], {
    eyebrow: "Belvoid Labels", heading: "Labels not lining up?", intro: "Print on plain paper, hold it against the label sheet up to a window, and see how it is off. That tells you which fix you need.",
    toc: [["scale", "It gets worse down the page"], ["paper", "The whole page is shifted a lot"], ["shift", "It is off by the same bit"], ["feed", "Every sheet is different"], ["number", "It never fits"]],
    content: `
<h2 id="scale">It gets worse down the page</h2>
<p>The page was printed smaller or larger than it should be. In the print window, change “Fit to page” or “Shrink to fit” to <strong>100%</strong> or <strong>Actual size</strong>. In Chrome it is under More settings, Scale. This is the most common reason by far.</p>
<h2 id="paper">The whole page is shifted a lot</h2>
<p>The paper size is wrong. A4 is 6 mm narrower and 18 mm longer than US Letter. Set the same size in the print window and in the printer's own settings. Sheets starting with L, such as L7160, are A4. Four-digit sheets such as 5160 are US Letter.</p>
<h2 id="shift">It is off by the same bit everywhere</h2>
<p>Most printers pull paper in a millimetre or so to one side. Measure it, then type it under “Move right” or “Move down” in the <a href="/labels/make">label maker</a>. A minus sign moves left or up. The setting is remembered.</p>
<h2 id="feed">Every sheet is different</h2>
<p>The paper slips. Load fewer label sheets at a time, move the paper guides close, and use the straight or manual feed if there is one. Set the paper type to Labels, which slows the printer down. Don't send a sheet through a laser printer again if labels are missing from it, because a loose label can come off inside.</p>
<h2 id="number">It never fits</h2>
<p>The layout may be for another sheet. Compare your packet with the <a href="/labels/sizes">list of sizes</a>. If yours isn't there, measure the sheet and choose “My own size”.</p>`
  });

  out["labels/help.html"] = docPage(P.help, {
    eyebrow: "Belvoid Labels", heading: "Help", intro: "Everything the label maker does, in the order you meet it.",
    toc: [["list", "Your list"], ["design", "The design"], ["codes", "Barcodes and QR"], ["print", "Printing"], ["used", "Half-used sheets and copies"], ["key", "Your plan and key"], ["ask", "Ask us"]],
    content: `
<h2 id="list">Your list</h2>
<p>Paste cells from Excel, Google Sheets, LibreOffice or a table on a web page, or open a CSV file. If the first row is a real label and not headings, untick “The first row holds the headings”. Empty rows are left out.</p>
<p>The list stays in the browser tab. Close the tab and it is gone. Your sheet and design are remembered on this device.</p>
<h2 id="design">The design</h2>
<p>Type what you want on each label. A name in double curly brackets, such as <code>{{Name}}</code>, is replaced by that column. Press a column's button to add it. Anything else is printed as you typed it, so <code>To: {{Name}}</code> works.</p>
<p>If every column on a line is empty for a row, the line is left out. Long text gets smaller first, and then goes on to a second line.</p>
<h2 id="codes">Barcodes and QR</h2>
<p>Choose the kind and the column. A row with an empty code gets a label without one. If a code can't be made, for example an EAN with a wrong last digit, the note under the preview says which one. Read <a href="/labels/barcode-labels">which barcode to use</a>.</p>
<h2 id="print">Printing</h2>
<p>Print at 100% or “Actual size”. Print the test page on plain paper first. If something is off, read <a href="/labels/labels-not-lining-up">labels not lining up</a>.</p>
<h2 id="used">Half-used sheets and copies</h2>
<p>Click a place on the first sheet of the preview to start there. For many copies of each label, type a number, or choose a column that holds the number for each row. A row with 0 is skipped.</p>
<p>One file can hold 20,000 labels.</p>
<h2 id="key">Your plan and key</h2>
<p>After you pay, you see a key that starts with BL. It is saved on that device. Type it on your other devices under “See plans”, “I already have a key”. If you lost it, use your payment ID and the phone number or email you paid with.</p>
<h2 id="ask">Ask us</h2>
<p>Write to ${mail("Belvoid Labels")}. Please don't send your customers' addresses. A screenshot with made-up names is enough. We answer within 24 to 48 hours.</p>`
  });
  out["labels/terms.html"] = docPage(P.terms, {
    eyebrow: "Belvoid Labels", heading: "Terms and refunds", intro: `Belvoid Labels is run by ${OPERATOR.name}, an individual in India using the name Belvoid. By using it you accept these terms.`,
    toc: [["service", "What you get"], ["plans", "Plans and payment"], ["refunds", "Refunds"], ["you", "Your part"], ["limits", "Our responsibility"], ["contact", "Contact"]],
    content: `
<h2 id="service">What you get</h2>
<p>A label maker that works in your browser and makes PDF files. It is free for files of up to ${FREE} labels. We may improve or change it. If we ever close it, we refund the unused part of any plan.</p>
<h2 id="plans">Plans and payment</h2>
<p>A plan removes the ${FREE}-label limit from the day you pay: ${MONTH.inr} for 30 days or ${YEAR.inr} for 365 days. Where we sell in US dollars, it is ${MONTH.usd} or ${YEAR.usd}. You pay once through Razorpay. It never renews by itself, so there is nothing to cancel. The key opens straight away.</p>
<p>One key is for one person or one small business, on up to five devices. The PDFs you make are yours to keep and use for any purpose.</p>
<h2 id="refunds">Refunds</h2>
<p>If you change your mind, email ${mail("Belvoid Labels refund")} within ${REFUND_DAYS} days of paying, with your payment ID. We refund the full amount to the way you paid and the key ends. We send it within 3 business days, and your bank may take 5 to 10 business days to show it. This doesn't limit any right the law gives you.</p>
<h2 id="you">Your part</h2>
<p>Print a test page before a large batch, and scan a few barcodes before you use them. Use only names, addresses and codes that you're allowed to use. Don't use the service to copy official postage, tax or safety marks.</p>
<h2 id="limits">Our responsibility</h2>
<p>We work to keep sizes and codes right, but printers and label sheets differ, so we can't promise a perfect fit on every one. If we cause you a loss, the most we pay is what you paid us in the 12 months before it, except where the law doesn't allow a limit. The laws of India apply.</p>
<p>${TM}</p>
<h2 id="contact">Contact</h2>
<p>${OPERATOR.name}, Belvoid<br>${mail("Belvoid Labels")}</p>
<p>The <a href="/pdf-repair/contact">contact page</a> has the postal address.</p>`
  });
  out["labels/privacy.html"] = docPage(P.privacy, {
    eyebrow: "Belvoid Labels", heading: "Privacy notice", intro: "Your list is read, laid out and turned into a PDF inside your browser. It is never sent to us.",
    toc: [["list", "Your list"], ["device", "On your device"], ["pay", "If you pay"], ["sheets", "In Google Sheets"], ["site", "This website"], ["ask", "Your questions"]],
    content: `
<h2 id="list">Your list</h2>
<p>Names, addresses and anything else you paste stay in the browser tab. We can't see them, so we can't share, sell or lose them.</p>
<h2 id="device">On your device</h2>
<p>The browser remembers your label sheet, your design and your key until you clear your browser's data. The list itself is kept only until you close the tab, so that it is still there if you pay or reload.</p>
<h2 id="pay">If you pay</h2>
<p>Razorpay takes the payment and keeps your phone number, your email if you give one, and the payment details, under <a href="https://razorpay.com/privacy/" rel="noopener">its own privacy policy</a>. We can see that record in our Razorpay account. We use it to open your plan, find a lost key, refund you and keep the accounts the law asks for. We don't store it anywhere else and we don't send you marketing.</p>
<h2 id="sheets">In Google Sheets</h2>
<p>We're preparing an add-on for Google Sheets. It reads only the spreadsheet you open it in, while its window is open. The labels are made in your browser there too, and nothing from the spreadsheet is sent to us. Your design is saved with that spreadsheet and your key with your Google account's settings for the add-on. The add-on sends us the key by itself, to check that it is still good.</p>
<p>The add-on's use of information received from Google APIs follows the <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
<h2 id="site">This website</h2>
<p>These pages load Google Tag Manager, which can set cookies, only if you allow it. <a href="/privacy#cookies">See what it does and change your choice</a>. The label maker, where your list is open, never loads it. The payment window loads from Razorpay only when you press a plan. We count visits as daily totals that don't identify you. The <a href="/privacy#website">website privacy policy</a> has the details.</p>
<h2 id="ask">Your questions</h2>
<p>Write to ${mail("Belvoid Labels privacy")} to ask what we hold about a payment, or to have it corrected or deleted where the law lets us. If you're in India and we don't settle it, you can complain to the Data Protection Board of India.</p>`
  });
  return out;
}
