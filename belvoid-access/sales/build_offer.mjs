// node sales/build_offer.mjs <before.pdf> <after.pdf> <after.json> <out.pdf>
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire("/")("playwright");
const [before, after, json, out] = process.argv.slice(2);
const d = mkdtempSync(join(tmpdir(), "offer-"));
const shot = (pdf, page, n) => {
  execFileSync("pdftoppm", ["-r", "110", "-png", "-singlefile", "-f", page, "-l", page, pdf, join(d, n)]);
  return "data:image/png;base64," + readFileSync(join(d, n + ".png")).toString("base64");
};
const r = JSON.parse(readFileSync(json));
const errs = (x) => Object.values(x.machine).reduce((a, b) => a + b.count, 0);
if (errs(r.after) !== 0 || r.status !== "ready") throw new Error("sample is not clean, refusing to build the offer");
const row = (a, b, c) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`;
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>PDF repair for local government web teams | Belvoid</title><style>
@page{size:Letter;margin:15mm 16mm}*{box-sizing:border-box}body{font:10.6pt/1.45 "Liberation Sans",Arial,sans-serif;color:#1b2430;margin:0}
h1{font-size:24pt;line-height:1.12;letter-spacing:-.02em;margin:0 0 8pt;max-width:15cm}h2{font-size:13.5pt;margin:16pt 0 5pt}p{margin:0 0 7pt}
.lead{font-size:12.5pt;color:#3b4857;max-width:16cm}.brand{font-weight:700;margin:0 0 20pt}
table{border-collapse:collapse;width:100%;margin:4pt 0 8pt}th,td{text-align:left;padding:6pt 8pt;border-bottom:1px solid #cfd6de;vertical-align:top}thead th{border-bottom:2px solid #1b2430}tbody th{font-weight:600}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14pt}.fig img{width:100%;height:182pt;object-fit:cover;object-position:top;border:1px solid #b9c2cc}.cap{font-size:9.4pt;color:#3b4857;margin-top:4pt}
pre{white-space:pre-wrap;font:9.2pt/1.45 "Liberation Mono",monospace;background:#f1f4f7;padding:9pt;margin:0}h3{font-size:10.6pt;margin:0 0 4pt}ol,ul{margin:0 0 8pt;padding-left:16pt}li{margin:0 0 3pt}.new{break-before:page}.small{font-size:9.4pt;color:#3b4857}
</style></head><body>
<p class="brand">Belvoid</p>
<h1>We repair your clients' PDFs. You keep the client.</h1>
<p class="lead">For web teams that run town, district and school websites. Send us the PDFs, and we send back tagged files with a plain report for each one.</p>
<h2>What changes in the file</h2>
<div class="two"><div class="fig"><img alt="First page of the sample notice before repair, with a rates table and a bar chart" src="${shot(before, "1", "a")}"><p class="cap">Before: it looks fine, but it has no tags.</p></div>
<div class="fig"><img alt="The same page after repair. It looks the same." src="${shot(after, "1", "b")}"><p class="cap">After: the page looks the same, and now has structure.</p></div></div>
<table><thead><tr><th scope="col">Sample notice, 2 pages</th><th scope="col">Before</th><th scope="col">After</th></tr></thead><tbody>
${row("Problems found by veraPDF (PDF/UA-1)", errs(r.before), errs(r.after))}
${row("Headings a screen reader can jump to", r.before.headings, r.after.headings)}
${row("Tables with named columns", r.before.tables, r.after.tables)}
${row("Pages that are only a picture of text", r.before.scanned_pages.length, 0)}
${row("Chart description", "None", "Bar chart of average home water use by year. 2023: 41. 2024: 38. 2025: 34. 2026: 31.")}
</tbody></table>
<p class="small">The sample is made up. Sample Valley Water District is not a real agency.</p>
<h2 class="new">What a screen reader can use</h2>
<div class="two"><div><h3>Page 2 before</h3><pre>(nothing: the page is a picture)</pre></div><div><h3>Page 2 after</h3><pre>Heading: Request to Speak Form
Anyone may speak at a public meeting of the board.
Hand this form to the clerk before the meeting starts.
Each speaker has three minutes. ...</pre></div></div>
<h2>Prices for web teams</h2>
<table><thead><tr><th scope="col">Work</th><th scope="col">Price</th></tr></thead><tbody>
<tr><th scope="row">Pilot: up to 40 pages from one client site</th><td>$99, paid once. Full refund if you are not happy with the files.</td></tr>
<tr><th scope="row">Text pages after the pilot</th><td>$3 a page</td></tr>
<tr><th scope="row">Scanned pages</th><td>$6 a page</td></tr>
<tr><th scope="row">Fillable forms and very complex tables</th><td>Quoted after we see the file</td></tr></tbody></table>
<h2>How it works</h2>
<ol><li>You send public PDFs, or a link to the page that lists them.</li><li>Software reads scans, adds tags and repairs fonts.</li><li>A person checks headings, tables, scanned text and picture descriptions.</li><li>You get the files and a report. We fix anything you flag.</li></ol>
<h2>What we do not promise</h2>
<ul><li>No tool or vendor can promise that a website is legally compliant, and we do not. This is not legal advice.</li><li>An automatic check cannot judge whether a description is useful. That is why a person reviews each file.</li><li>Some older PDFs may not need repair. We will tell you when a file looks like an archive.</li><li>We do not remove passwords or change locked files.</li></ul>
<h2>Try it</h2><p>Email <a href="mailto:bliss@belvoid.com">bliss@belvoid.com</a> with one public PDF of up to 5 pages. We will repair it free, so you can test it yourself.</p>
</body></html>`;
const b = await chromium.launch();
const p = await b.newPage();
await p.setContent(html);
await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
await b.close();
