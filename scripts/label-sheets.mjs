// Turns the open gLabels template database (MIT licence, github.com/j-evins/glabels-qt) into guard/labels/sheets.js.
// Run again only to add sizes:  node scripts/label-sheets.mjs <folder with avery-us.xml and avery-iso.xml>
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const dir = process.argv[2];
const PT = { in: 72, mm: 72 / 25.4, cm: 720 / 25.4, pt: 1, "": 1 };
const len = (s) => { const [, n, u] = /^\s*([\d.]+)\s*([a-z]*)/.exec(s); return +(n * PT[u]).toFixed(3); };
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const read = (file) => [...readFileSync(join(dir, file), "utf8").matchAll(/<Template ([^>]*?)(\/>|>([\s\S]*?)<\/Template>)/g)].map((m) => ({ ...attrs(m[1]), body: m[3] || "" }));
const LETTER = [612, 792], A4 = [595.276, 841.89];
const WANT = [
  ["avery-us.xml", LETTER, [["5160", "Address"], ["5161", "Address, wide"], ["5162", "Address, large"], ["5163", "Shipping"], ["5164", "Shipping, large"], ["8165", "Full sheet"], ["5167", "Return address and price"], ["5168", "Parcel"], ["5366", "File folder"], ["5395", "Name badge"], ["5371", "Business card"]]],
  ["avery-iso.xml", A4, [["7160", "Address"], ["7161", "Address, tall"], ["7162", "Address, wide"], ["7163", "Address, large"], ["7164", "Parcel, square"], ["7165", "Parcel"]]]
];
const out = [];
// The database gives these two half a millimetre more than the 63.5 mm on the packet.
const EXACT = { 7160: 180, 7161: 180 };
for (const [file, [pw, ph], list] of WANT) {
  const all = read(file);
  for (const [part, use] of list) {
    let t = all.find((x) => x.part === part);
    if (t?.equiv) { console.log(part, "is the same as", t.equiv); t = all.find((x) => x.part === t.equiv); }
    if (!t) { console.log("missing", part); continue; }
    const shape = /<Label-(rectangle|round|ellipse|cd)([^>]*)>/.exec(t.body), a = attrs(shape?.[2] || ""), l = [...t.body.matchAll(/<Layout ([^>]*)\/>/g)].map((m) => attrs(m[1]));
    if (!shape || l.length > 1 || !["rectangle", "round"].includes(shape[1])) { console.log("skipped", part, t.body.replace(/\s+/g, " ").slice(0, 300)); continue; }
    const w = len(a.width || String(2 * parseFloat(a.radius)) + a.radius.replace(/[\d.]/g, "")), h = a.height ? len(a.height) : w;
    const real = EXACT[part] || w, side = (w - real) / 2;
    const also = all.filter((x) => x.equiv === t.part).map((x) => x.part).filter((x) => x !== "L" + part);
    out.push({ id: (pw === 612 ? "" : "L") + part, use, page: pw === 612 ? "letter" : "a4", pw, ph, w: real, h, nx: +l[0].nx, ny: +l[0].ny, x0: +(len(l[0].x0) + side).toFixed(3), y0: len(l[0].y0), dx: len(l[0].dx || "0"), dy: len(l[0].dy || "0"), r: shape[1] === "round" ? w / 2 : a.round ? len(a.round) : 0, ...(shape[1] === "round" ? { round: true } : {}), also });
  }
}
// Sizes the database doesn't have. These sheets are symmetrical, so the margins follow from the label size and the gaps.
const mm = 72 / 25.4, f = (n) => +n.toFixed(3);
const grid = (id, use, page, w, h, nx, ny, gx = 0, gy = 0, r = 0) => {
  const [pw, ph] = page, W = w * mm, H = h * mm, dx = W + gx * mm, dy = H + gy * mm;
  return { id, use, page: page === A4 ? "a4" : "roll", pw: f(pw), ph: f(ph), w: f(W), h: f(H), nx, ny, x0: f(Math.max(0, (pw - dx * (nx - 1) - W) / 2)), y0: f(Math.max(0, (ph - dy * (ny - 1) - H) / 2)), dx: f(dx), dy: f(dy), r: f(r * mm), also: [] };
};
const roll = (id, use, w, h, nx = 1, gx = 0) => grid(id, use, [(w * nx + gx * (nx - 1)) * mm, h * mm], w, h, nx, 1, gx);
out.push(
  grid("L7159", "Address", A4, 63.5, 33.9, 3, 8, 2.5, 0, 2.5), grid("L7651", "Price and return address", A4, 38.1, 21.2, 5, 13, 2.5, 0, 2), grid("L7173", "Parcel, medium", A4, 99.1, 57, 2, 5, 2.5, 0, 2.5),
  grid("L7168", "Half sheet", A4, 199.6, 143.5, 1, 2), grid("L7167", "Full sheet", A4, 199.6, 289.1, 1, 1),
  grid("A4-70x37", "No margins", A4, 70, 37, 3, 8), grid("A4-70x42", "No margins", A4, 70, 42.4, 3, 7), grid("A4-52x29", "No margins", A4, 52.5, 29.7, 4, 10), grid("A4-105x74", "No margins", A4, 105, 74.25, 2, 4), grid("A4-105x148", "No margins", A4, 105, 148.5, 2, 2),
  roll("roll-4x6", "Parcel label printer", 101.6, 152.4), roll("roll-4x3", "Label printer", 101.6, 76.2), roll("roll-100x50", "Label printer", 100, 50), roll("roll-2.25x1.25", "Price label printer", 57.15, 31.75), roll("roll-50x25", "Price label printer", 50, 25), roll("roll-50x25-2", "Price label printer, two across", 50, 25, 2, 2), roll("roll-38x25", "Price label printer", 38, 25)
);
writeFileSync("guard/labels/sheets.js", `// Sheet sizes in points (1/72 inch). Made by scripts/label-sheets.mjs from the gLabels template database,
// Copyright (C) 2001-2026 Jaye Evins, MIT licence. Do not edit by hand.
export const SHEETS = [\n${out.map((x) => "  " + JSON.stringify(x)).join(",\n")}\n];\n`);
for (const s of out) console.log(s.id, s.use, s.nx + "x" + s.ny, (s.w / 72).toFixed(3) + "x" + (s.h / 72).toFixed(3) + "in", "right", (s.pw - s.x0 - s.dx * (s.nx - 1) - s.w).toFixed(1), "left", s.x0, "bottom", (s.ph - s.y0 - s.dy * (s.ny - 1) - s.h).toFixed(1), "top", s.y0, s.also.length);
