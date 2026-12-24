// Belvoid Labels: everything that decides what is printed where. No page, network or storage code in here, so the
// website, the Google Sheets add-on and the tests all run the same rules. Lengths are in points (1/72 inch).
import { SHEETS } from "./sheets.js";
import { qrMatrix } from "./vendor/qr.js";

export const FREE_LABELS = 100;
export const MAX_LABELS = 20000;
export const MM = 72 / 25.4, IN = 72;
export { SHEETS };

/* ------------------------------------------------------------------ sheets */
export const perSheet = (s) => s.nx * s.ny;
const near = (n, step) => Math.abs(n / step - Math.round(n / step)) < 0.02;
const FRACTIONS = [["", 0], ["1/8", 1 / 8], ["1/4", 1 / 4], ["1/3", 1 / 3], ["3/8", 3 / 8], ["7/16", 7 / 16], ["1/2", 1 / 2], ["5/8", 5 / 8], ["2/3", 2 / 3], ["3/4", 3 / 4], ["7/8", 7 / 8]];
export function inches(pt) {
  const n = pt / IN, whole = Math.floor(n + 0.01), f = FRACTIONS.find(([, v]) => Math.abs(n - whole - v) < 0.012);
  return f ? (f[0] ? (whole ? `${whole} ${f[0]}` : f[0]) : String(whole)) : String(+n.toFixed(2));
}
export const mm = (pt) => String(+(pt / MM).toFixed(near(pt / MM, 1) ? 0 : 1));
export const sizeText = (s) => (s.page === "letter" || /^roll-(4x|2\.25)/.test(s.id) ? `${inches(s.w)} × ${inches(s.h)} in` : `${mm(s.w)} × ${mm(s.h)} mm`);
export const sheetById = (id) => SHEETS.find((s) => s.id === id) || SHEETS.find((s) => s.also.some((x) => x.toLowerCase() === String(id).toLowerCase())) || null;

/** A sheet from measurements the person typed. Throws a plain sentence when the labels can't fit. */
export function customSheet(c) {
  const k = c.unit === "in" ? IN : MM, n = (v, name, min = 0) => { const x = Number(v); if (!(x >= min) || x > 2000) throw new Error(`Check the ${name}.`); return x; };
  const page = { a4: [595.276, 841.89], letter: [612, 792] }[c.page] || [n(c.pw, "sheet width", 0.1) * k, n(c.ph, "sheet height", 0.1) * k];
  const w = n(c.w, "label width", 0.1) * k, h = n(c.h, "label height", 0.1) * k, nx = Math.round(n(c.nx, "number across", 1)), ny = Math.round(n(c.ny, "number down", 1));
  const gx = n(c.gx || 0, "gap across") * k, gy = n(c.gy || 0, "gap down") * k, x0 = n(c.x0 || 0, "left margin") * k, y0 = n(c.y0 || 0, "top margin") * k;
  const s = { id: "custom", use: "Your size", page: c.page || "custom", pw: page[0], ph: page[1], w, h, nx, ny, x0, y0, dx: w + gx, dy: h + gy, r: 0, also: [] };
  if (nx * ny > 1000) throw new Error("That is too many labels for one sheet.");
  if (x0 + s.dx * (nx - 1) + w > s.pw + 1.5) throw new Error("The labels are wider than the sheet. Check the width, the gap and the left margin.");
  if (y0 + s.dy * (ny - 1) + h > s.ph + 1.5) throw new Error("The labels are taller than the sheet. Check the height, the gap and the top margin.");
  return s;
}

/* -------------------------------------------------------------------- data */
/** Rows from pasted cells or a CSV file. Works out the separator and understands quotes. */
export function parseTable(text, heads) {
  const t = String(text || "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const first = t.split("\n").find((l) => l.trim()) || "";
  const count = (c) => first.replace(/"[^"]*"/g, "").split(c).length - 1;
  const sep = ["\t", ";", ",", "|"].map((c) => [c, count(c)]).sort((a, b) => b[1] - a[1])[0];
  const d = count("\t") ? "\t" : sep[1] ? sep[0] : "\t", rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (quoted) { if (ch === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else quoted = false; } else cell += ch; }
    else if (ch === '"' && !cell.trim()) { quoted = true; cell = ""; }
    else if (ch === d) { row.push(cell); cell = ""; }
    else if (ch === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += ch;
  }
  row.push(cell); rows.push(row);
  return tidy(rows, heads);
}
/** Drops empty rows and columns and gives every column a different name. `heads` says whether the first row holds the headings; left out, it is worked out. */
export function tidy(rows, heads) {
  const kept = rows.map((r) => r.map((c) => String(c ?? "").trim())).filter((r) => r.some(Boolean));
  if (!kept.length) return { columns: [], rows: [], heads: true };
  const width = Math.max(...kept.map((r) => r.length)), used = [...Array(width).keys()].filter((i) => kept.some((r) => r[i]));
  const head = used.map((i) => kept[0][i] || ""), names = [];
  // A first row with a number, an email or a long text in it is data, not headings.
  const isData = heads !== undefined ? !heads : kept.length === 1 || head.some((h) => /^[\d\s.,+()₹$€£-]+$/.test(h) && h) || head.some((h) => h.includes("@") || h.length > 40);
  used.forEach((_, i) => { let n = (isData ? "" : head[i].replace(/[{}\n]/g, " ").trim()) || `Column ${i + 1}`; while (names.some((x) => x.toLowerCase() === n.toLowerCase())) n += " 2"; names.push(n); });
  return { columns: names, heads: !isData, rows: kept.slice(isData ? 0 : 1).map((r) => used.map((i) => r[i] || "")) };
}
/** The text of one label. A line whose fields are all empty is left out, so a missing "Address 2" leaves no gap. */
export function fill(template, columns, row) {
  const at = Object.fromEntries(columns.map((c, i) => [c.toLowerCase(), i]));
  return String(template || "").split("\n").map((line) => {
    let fields = 0, found = 0;
    const text = line.replace(/\{\{\s*([^{}]+?)\s*\}\}/g, (_, name) => { fields++; const v = row[at[name.toLowerCase()]] || ""; if (v) found++; return v; });
    if (fields && !found) return null;
    return fields > found ? text.replace(/\s*,\s*(?=,|$)|^\s*,\s*/g, "").replace(/ {2,}/g, " ").trim() : text;
  }).filter((l) => l !== null).join("\n");
}
const GUESS = [/^(full )?name$|^(customer|recipient|contact|ship(ping)?( to)?) name$|नाम/i, /^(company|business|organi[sz]ation)/i, /^(street|address|address ?(line)? ?1|addr1?|पता)$|^(ship(ping)?|mailing|street) address/i, /^(address ?(line)? ?2|apt|suite|unit|landmark|area|locality)/i];
const PLACE = [/^(city|town|शहर)$/i, /^(state|province|region|county|राज्य)$/i, /^(zip|zip ?code|postal ?code|post ?code|pin|pin ?code)$/i];
/** A first design for the person's own columns: an address if it looks like one, otherwise the first few columns. */
export function firstDesign(columns) {
  const find = (rx) => columns.find((c) => rx.test(c.trim())), f = (c) => `{{${c}}}`, lines = [];
  const firstName = find(/^first ?name$/i), last = find(/^(last ?name|surname)$/i), name = find(GUESS[0]);
  if (name) lines.push(f(name)); else if (firstName || last) lines.push([firstName, last].filter(Boolean).map(f).join(" "));
  for (const rx of GUESS.slice(1)) { const c = find(rx); if (c) lines.push(f(c)); }
  const [city, state, zip] = PLACE.map(find), place = [city, state].filter(Boolean).map(f).join(", ") + (zip ? ` ${f(zip)}` : "");
  if (place.trim()) lines.push(place.trim());
  const country = find(/^country$/i); if (country) lines.push(f(country));
  const phone = find(/^(phone|mobile|mobile number|contact number|मोबाइल)$/i); if (phone && lines.length) lines.push(f(phone));
  const product = find(/^(product|item|title|product name|item name)$/i), price = find(/^(price|mrp|rate|amount)$/i);
  if (lines.length < 2 && (product || price)) return [product, price].filter(Boolean).map(f).join("\n");
  return (lines.length ? lines : columns.slice(0, 4).map(f)).join("\n");
}
export const codeColumn = (columns) => columns.find((c) => /^(sku|barcode|ean|upc|gtin|isbn|asin|fnsku|serial( number)?|asset( tag| id)?|code|url|link)$/i.test(c.trim())) || "";

/* ---------------------------------------------------------------- barcodes */
const C128 = "212222222122222221121223121322131222122213122312132212221213221312231212112232122132122231113222123122123221223211221132221231213212223112312131311222321122321221312212322112322211212123212321232121111323131123131321112313132113132311211313231113231311112133112331132131113123113321133121313121211331231131213113213311213131311123311321331121312113312311332111314111221411431111111224111422121124121421141122141221112214112412122114122411142112142211241211221114413111241112134111111242121142121241114212124112124211411212421112421211212141214121412121111143111341131141114113114311411113411311113141114131311141411131211412211214211232".match(/\d{6}/g);
/** Code 128 bar widths. Digits are packed in pairs, which keeps long numbers narrow. */
export function code128(value) {
  const s = String(value);
  if (!s || s.length > 60) throw new Error(s ? "is too long for a barcode" : "is empty");
  if (!/^[\x20-\x7e]+$/.test(s)) throw new Error("has a letter that barcodes can't hold");
  const out = [];
  let i = 0, set = "";
  const digits = (at) => /^\d*/.exec(s.slice(at))[0].length;
  while (i < s.length) {
    const n = digits(i);
    if (set !== "C" && (n >= 4 && (i === 0 || i + n === s.length || n >= 6) || (n === s.length && n === 2))) {
      if (n % 2 && set !== "B") { out.push(set ? 100 : 104); set = "B"; }
      if (n % 2) out.push(s.charCodeAt(i++) - 32);
      out.push(set ? 99 : 105); set = "C";
    } else if (set === "C" && n < 2) { out.push(100); set = "B"; } else if (!set) { out.push(104); set = "B"; }
    if (set === "C") { out.push(Number(s.slice(i, i + 2))); i += 2; } else out.push(s.charCodeAt(i++) - 32);
  }
  out.push(out.reduce((sum, v, k) => sum + v * (k || 1), 0) % 103);
  return [...out.map((v) => C128[v]).join("") + "2331112"].map(Number);
}
const L = ["3211", "2221", "2122", "1411", "1132", "1231", "1114", "1312", "1213", "3112"], PAR = ["LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG", "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL"];
export const checkDigit = (d) => String((10 - [...d].reverse().reduce((s, c, i) => s + Number(c) * (i % 2 ? 1 : 3), 0) % 10) % 10);
/** EAN-13. A 12-digit UPC-A is the same bars with a 0 in front. The last digit is checked and never guessed: a made-up digit would
 *  print a code that scans as another product. */
export function ean13(value) {
  let d = String(value).replace(/[\s-]/g, "");
  if (!/^\d{12,13}$/.test(d)) throw new Error("needs 12 or 13 digits for EAN or UPC");
  if (d.length === 12) d = "0" + d;
  if (checkDigit(d.slice(0, 12)) !== d[12]) throw new Error(`has a wrong last digit (it should be ${checkDigit(d.slice(0, 12))})`);
  const left = [...d.slice(1, 7)].map((c, i) => (PAR[d[0]][i] === "L" ? L[c] : [...L[c]].reverse().join(""))).join(""), right = [...d.slice(7)].map((c) => L[c]).join("");
  return { digits: d, bars: [...("111" + left + "11111" + right + "111")].map(Number) };
}

/* ------------------------------------------------------------------ layout */
export const DEFAULTS = { text: "", size: 0, bold: true, align: "left", valign: "middle", border: false, code: "none", codeFrom: "", codeText: true, copies: 1, copiesFrom: "", start: 1, nudgeX: 0, nudgeY: 0 };
const LEAD = 1.18;
/** Breaks one line at spaces so it fits; a single long word is broken anywhere. */
function wrap(line, size, bold, width, measure) {
  if (measure(line, size, bold) <= width) return [line];
  const out = [];
  let cur = "";
  for (const word of line.split(" ")) {
    const next = cur ? cur + " " + word : word;
    if (measure(next, size, bold) <= width) { cur = next; continue; }
    if (cur) out.push(cur);
    cur = word;
    while (measure(cur, size, bold) > width && [...cur].length > 1) { let n = [...cur].length - 1; while (n > 1 && measure([...cur].slice(0, n).join(""), size, bold) > width) n--; out.push([...cur].slice(0, n).join("")); cur = [...cur].slice(n).join(""); }
  }
  if (cur) out.push(cur);
  return out;
}
/** The biggest size (up to max) at which the text fits the box. A slightly smaller size is preferred to a broken line. */
export function fitText(text, box, max, bold, measure) {
  const lines = text.split("\n");
  const set = (size) => lines.flatMap((l, i) => wrap(l, size, bold && i === 0, box.w, measure).map((t) => ({ t, b: bold && i === 0 })));
  const fits = (ls, size) => ls.length * size * LEAD <= box.h + 0.5;
  let broken = null;
  for (let size = max; size >= 4; size -= 0.5) {
    const ls = set(size);
    if (!fits(ls, size)) continue;
    if (ls.length === lines.length) { if (size >= max * 0.75 || !broken) return { size, lines: ls }; break; }
    broken ||= { size, lines: ls };
    if (size < max * 0.75) break;
  }
  if (broken) return broken;
  const size = 4, ls = set(size), room = Math.max(1, Math.floor((box.h + 0.5) / (size * LEAD)));
  return { size, lines: ls.slice(0, room), cut: ls.length > room };
}
export const autoSize = (sheet, lineCount) => Math.min(sheet.h > 250 ? 34 : sheet.h > 130 ? 18 : 12, Math.max(6, Math.floor((sheet.h - 8) / (Math.max(1, lineCount) * LEAD))));

/** One label as simple drawing steps inside its own w × h box, y going down. */
export function layoutLabel(sheet, d, columns, row, measure) {
  const ops = [], notes = [], pad = Math.min(sheet.w, sheet.h) < 60 ? 4 : sheet.page !== "roll" && sheet.x0 < 8 ? 15 : Math.min(14, 6 + sheet.w / 60), inset = sheet.round ? sheet.w * 0.15 : 0;
  let box = { x: pad + inset, y: (sheet.h < 60 ? 3 : pad * 0.7) + inset, w: sheet.w - 2 * (pad + inset), h: sheet.h - 2 * ((sheet.h < 60 ? 3 : pad * 0.7) + inset) };
  const text = fill(d.text, columns, row);
  if (d.border) ops.push({ k: "frame", x: 1.5, y: 1.5, w: sheet.w - 3, h: sheet.h - 3, r: sheet.round ? (sheet.w - 3) / 2 : Math.max(0, sheet.r - 1.5) });
  const value = d.code !== "none" && d.codeFrom ? (row[columns.indexOf(d.codeFrom)] || "").trim() : "";
  if (value) {
    try {
      if (d.code === "qr") {
        const cells = qrMatrix(value), side = text ? Math.min(box.h, box.w * 0.42) : Math.min(box.h, box.w), u = side / cells.length;
        if (u < 0.85) notes.push("The QR code is very small and may not scan. Use a bigger label or a shorter link.");
        const x = text ? box.x : box.x + (box.w - side) / 2, y = box.y + (box.h - side) / 2;
        cells.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i]) { let n = 1; while (r[i + n]) n++; ops.push({ k: "bar", x: x + i * u, y: y + j * u, w: n * u, h: u }); i += n; } });
        if (text) box = { ...box, x: box.x + side + pad, w: box.w - side - pad };
      } else {
        const e = d.code === "ean" ? ean13(value) : null, bars = e ? e.bars : code128(value), total = bars.reduce((a, b) => a + b, 0);
        const u = Math.min(box.w / (total + 14), 1.1), human = d.codeText ? Math.min(9, Math.max(6, box.h * 0.12)) : 0;
        if (u < 0.5) notes.push("The barcode is too narrow to scan well. Use a wider label or a shorter code.");
        const h = Math.max(10, (text ? box.h * 0.46 : box.h) - human * 1.25), top = box.y + box.h - h - human * 1.25;
        let x = box.x + (box.w - total * u) / 2;
        bars.forEach((n, i) => { if (i % 2 === 0) ops.push({ k: "bar", x, y: top, w: n * u, h }); x += n * u; });
        if (human) ops.push({ k: "text", t: e ? e.digits.replace(/^0(\d{12})$/, "$1") : value, s: human, b: false, x: box.x + box.w / 2, y: top + h + human * 1.0, a: "center" });
        if (text) box = { ...box, h: Math.max(6, top - box.y - 2) };
      }
    } catch (err) { notes.push(`${d.codeFrom} "${value.slice(0, 30)}" ${err.message}.`); }
  }
  if (text) {
    const max = Number(d.size) || autoSize({ ...sheet, h: box.h + 8 }, d.text.split("\n").length), f = fitText(text, box, max, d.bold, measure);
    if (f.cut) notes.push("The text is too long for the label, so the end is cut off.");
    const high = f.lines.length * f.size * LEAD, y0 = d.valign === "top" ? box.y : box.y + Math.max(0, (box.h - high) / 2);
    const x = d.align === "center" ? box.x + box.w / 2 : d.align === "right" ? box.x + box.w : box.x;
    f.lines.forEach((l, i) => ops.push({ k: "text", t: l.t, s: f.size, b: l.b, x, y: y0 + i * f.size * LEAD + f.size * 0.93, a: d.align }));
  }
  return { ops, notes, empty: !text && !value };
}

/** Which row goes on which label, after copies. Rows that would print nothing are left out. */
export function plan(d, table) {
  const at = d.copiesFrom ? table.columns.indexOf(d.copiesFrom) : -1, out = [];
  const codeAt = d.code !== "none" ? table.columns.indexOf(d.codeFrom) : -1;
  table.rows.forEach((row, r) => {
    if (!fill(d.text, table.columns, row).trim() && !(codeAt >= 0 && row[codeAt])) return;
    const n = at >= 0 ? Math.floor(Number(String(row[at]).replace(/,/g, "")) || 0) : Math.floor(Number(d.copies) || 1);
    for (let i = 0; i < Math.min(Math.max(n, 0), MAX_LABELS); i++) { if (out.length >= MAX_LABELS) return; out.push(r); }
  });
  return out;
}
/** Position of label n (from 0) counted from the first free place on the first sheet. */
export function place(sheet, d, n) {
  const per = perSheet(sheet), k = n + Math.min(per, Math.max(1, Number(d.start) || 1)) - 1, i = k % per;
  return { page: Math.floor(k / per), x: sheet.x0 + (i % sheet.nx) * sheet.dx + (Number(d.nudgeX) || 0) * MM, y: sheet.y0 + Math.floor(i / sheet.nx) * sheet.dy + (Number(d.nudgeY) || 0) * MM };
}
export const pageCount = (sheet, d, labels) => (labels ? place(sheet, d, labels - 1).page + 1 : 0);
