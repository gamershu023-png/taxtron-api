// Draws the labels into a PDF with pdf-lib, and one sheet onto a canvas for the preview. Both use the same steps from core.js.
import { layoutLabel, pageCount, place, perSheet } from "./core.js";

// The PDF's own Helvetica only knows Western letters. Any other line (Hindi, Greek, Chinese, emoji) is drawn as a sharp picture.
const WESTERN = /^[\x20-\x7e\xa0-\xff\u20ac\u201a\u0192\u201e\u2026\u2020\u2021\u02c6\u2030\u0160\u2039\u0152\u017d\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\u0161\u203a\u0153\u017e\u0178]*$/;
const STACK = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", "Noto Sans", "Noto Sans Devanagari", "Nirmala UI", sans-serif';
export const clean = (t) => t.replace(/[\u0000-\u001f\u200b\ufeff]/g, "").replace(/[\u202f\u2009]/g, " ");

/** Text widths: the PDF font's own for Western text, the browser's for everything else. */
export async function textTools(lib, makeCanvas) {
  const doc = await lib.PDFDocument.create(), reg = await doc.embedFont(lib.StandardFonts.Helvetica), bold = await doc.embedFont(lib.StandardFonts.HelveticaBold);
  const ctx = makeCanvas(8, 8).getContext("2d"), seen = new Map();
  const measure = (t, size, b) => {
    const key = (b ? "b" : "r") + t;
    let w = seen.get(key);
    if (w === undefined) {
      if (WESTERN.test(t)) w = (b ? bold : reg).widthOfTextAtSize(t, 100) / 100;
      else { ctx.font = `${b ? 700 : 400} 100px ${STACK}`; w = ctx.measureText(t).width / 100; }
      if (seen.size > 60000) seen.clear();
      seen.set(key, w);
    }
    return w * size;
  };
  return { measure, makeCanvas };
}

export async function makePdf(lib, tools, { sheet, design, table, rows, outlines = false, onProgress }) {
  const { PDFDocument, StandardFonts, rgb } = lib, doc = await PDFDocument.create();
  doc.setTitle("Labels"); doc.setCreator("Belvoid Labels"); doc.setProducer("Belvoid Labels");
  // Ask the print window for the true size. "Fit to page" is what makes labels drift.
  doc.catalog.getOrCreateViewerPreferences().setPrintScaling(lib.PrintScaling.None);
  const reg = await doc.embedFont(StandardFonts.Helvetica), bold = await doc.embedFont(StandardFonts.HelveticaBold), pictures = new Map(), black = rgb(0, 0, 0);
  const picture = async (t, size, b) => {
    const key = `${b}|${size}|${t}`;
    if (!pictures.has(key)) {
      const k = 600 / 72, w = tools.measure(t, size, b) + size * 0.4, c = tools.makeCanvas(Math.max(2, Math.ceil(w * k)), Math.ceil(size * 1.7 * k)), x = c.getContext("2d");
      x.font = `${b ? 700 : 400} ${size * k}px ${STACK}`; x.fillStyle = "#000"; x.textBaseline = "alphabetic"; x.fillText(t, size * 0.2 * k, size * 1.2 * k);
      pictures.set(key, { img: await doc.embedPng(await tools.png(c)), w: c.width / k, h: c.height / k });
    }
    return pictures.get(key);
  };
  const pages = pageCount(sheet, design, rows.length), laid = new Map(), notes = new Map();
  for (let i = 0; i < pages; i++) doc.addPage([sheet.pw, sheet.ph]);
  const list = doc.getPages();
  if (outlines) for (const page of list) for (let n = 0; n < perSheet(sheet); n++) {
    const p = place(sheet, { ...design, start: 1 }, n), o = { borderColor: rgb(0.6, 0.6, 0.6), borderWidth: 0.4 };
    if (sheet.round) page.drawCircle({ x: p.x + sheet.w / 2, y: sheet.ph - p.y - sheet.h / 2, size: sheet.w / 2, ...o }); else page.drawRectangle({ x: p.x, y: sheet.ph - p.y - sheet.h, width: sheet.w, height: sheet.h, ...o });
  }
  for (let n = 0; n < rows.length; n++) {
    const r = rows[n];
    if (!laid.has(r)) { if (laid.size > 200) laid.clear(); const l = layoutLabel(sheet, design, table.columns, table.rows[r].map(clean), tools.measure); laid.set(r, l); for (const x of l.notes) notes.set(x, (notes.get(x) || new Set()).add(r)); }
    const at = place(sheet, design, n), page = list[at.page], bars = [];
    for (const o of laid.get(r).ops) {
      const x = at.x + o.x, y = sheet.ph - at.y - o.y;
      if (o.k === "bar") bars.push(lib.rectangle(+x.toFixed(3), +(y - o.h).toFixed(3), +o.w.toFixed(3), +o.h.toFixed(3)));
      else if (o.k === "frame") sheet.round ? page.drawCircle({ x: x + o.w / 2, y: y - o.h / 2, size: o.w / 2, borderColor: black, borderWidth: 0.7 }) : page.drawSvgPath(roundRect(o.w, o.h, o.r), { x, y, borderColor: black, borderWidth: 0.7 });
      else if (WESTERN.test(o.t)) { const w = o.a === "left" ? 0 : tools.measure(o.t, o.s, o.b); page.drawText(o.t, { x: x - (o.a === "center" ? w / 2 : w), y, size: o.s, font: o.b ? bold : reg, color: black }); }
      else { const p = await picture(o.t, o.s, o.b), w = o.a === "left" ? 0 : tools.measure(o.t, o.s, o.b); page.drawImage(p.img, { x: x - (o.a === "center" ? w / 2 : w) - o.s * 0.2, y: y - (p.h - o.s * 1.2), width: p.w, height: p.h }); }
    }
    if (bars.length) page.pushOperators(lib.pushGraphicsState(), lib.setFillingRgbColor(0, 0, 0), ...bars, lib.fill(), lib.popGraphicsState());
    if (n % 100 === 99) { onProgress?.(n + 1); await new Promise((k) => setTimeout(k)); }
  }
  return { bytes: await doc.save(), pages, notes: [...notes].map(([text, set]) => ({ text, rows: set.size })) };
}
const roundRect = (w, h, r) => (r > 0.5 ? `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z` : `M0 0H${w}V${h}H0Z`);

/** Draws one sheet on a canvas. `scale` is canvas pixels per point. Returns the notes for the labels on it. */
export function drawSheet(canvas, tools, { sheet, design, table, rows, page = 0, scale }) {
  canvas.width = Math.round(sheet.pw * scale); canvas.height = Math.round(sheet.ph * scale);
  const x = canvas.getContext("2d"), per = perSheet(sheet), start = Math.min(per, Math.max(1, Number(design.start) || 1)) - 1, notes = new Set();
  x.scale(scale, scale); x.fillStyle = "#fff"; x.fillRect(0, 0, sheet.pw, sheet.ph);
  const box = (p, w, h, r) => { x.beginPath(); if (sheet.round) x.arc(p.x + w / 2, p.y + h / 2, w / 2, 0, 7); else x.roundRect(p.x, p.y, w, h, r); };
  for (let i = 0; i < per; i++) {
    const p = place(sheet, { ...design, start: 1 }, i), n = page * per + i - start;
    box(p, sheet.w, sheet.h, sheet.r); x.lineWidth = 0.8; x.strokeStyle = "#c3cad6";
    if (n < 0) { x.fillStyle = "#eef1f6"; x.fill(); } x.stroke();
    if (n < 0 || n >= rows.length) continue;
    const l = layoutLabel(sheet, design, table.columns, table.rows[rows[n]].map(clean), tools.measure);
    l.notes.forEach((t) => notes.add(t));
    x.save(); x.translate(p.x, p.y); x.fillStyle = "#000"; x.strokeStyle = "#000";
    for (const o of l.ops) {
      if (o.k === "bar") x.fillRect(o.x, o.y, o.w + 0.05, o.h + 0.05);
      else if (o.k === "frame") { x.lineWidth = 0.7; x.beginPath(); if (sheet.round) x.arc(o.x + o.w / 2, o.y + o.h / 2, o.w / 2, 0, 7); else x.roundRect(o.x, o.y, o.w, o.h, o.r); x.stroke(); }
      else { x.font = `${o.b ? 700 : 400} ${o.s}px ${STACK}`; x.textAlign = o.a; x.fillText(o.t, o.x, o.y); }
    }
    x.restore();
  }
  return [...notes];
}
