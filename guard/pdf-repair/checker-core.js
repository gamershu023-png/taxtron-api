// Reads one PDF with pdf.js and pdf-lib and says what a screen reader would miss. No network code, no page code.
// It is a quick look, not the full PDF/UA test: that needs veraPDF and a person.

const PLACEHOLDER = /^\s*$|^(image|picture|figure|graphic|photo|img|logo)?[\s_-]*\d*$|\.(png|jpe?g|gif|tiff?|bmp|emf|wmf)$/i; // "image 1", "scan.jpg"
const FILE_TITLE = /^(microsoft (word|excel|powerpoint) - |untitled|document\d*$|slide 1$)|\.(docx?|xlsx?|pptx?|pdf|indd|pub)$/i;
export const PRICE = { pilot: 99, pilotPages: 40, text: 3, scanned: 6, freePages: 5 };

const n = (count, one, many = one + "s") => `${count} ${count === 1 ? one : many}`;
const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];

// Share of the page covered by pictures (0 to 1), from the drawing commands.
async function pictureShare(page, OPS) {
  const { fnArray, argsArray } = await page.getOperatorList();
  const images = new Set([OPS.paintImageXObject, OPS.paintJpegXObject, OPS.paintInlineImageXObject, OPS.paintImageMaskXObject]);
  let ctm = [1, 0, 0, 1, 0, 0], area = 0;
  const stack = [];
  fnArray.forEach((fn, i) => {
    const args = argsArray[i];
    if (fn === OPS.save) stack.push(ctm);
    else if (fn === OPS.restore) ctm = stack.pop() || ctm;
    else if (fn === OPS.transform) ctm = mul(ctm, args);
    else if (fn === OPS.paintFormXObjectBegin) { stack.push(ctm); if (args[0]) ctm = mul(ctm, args[0]); }
    else if (fn === OPS.paintFormXObjectEnd) ctm = stack.pop() || ctm;
    else if (images.has(fn)) area += Math.abs(ctm[0] * ctm[3] - ctm[1] * ctm[2]);
  });
  const [x0, y0, x1, y1] = page.view;
  return Math.min(1, area / Math.abs((x1 - x0) * (y1 - y0)));
}

// Walks the tag tree itself. pdf.js skips tags on text that sits inside a form, which is where text recognition puts it.
async function readTags(data, lib) {
  const { PDFDocument, PDFName, PDFDict, PDFArray, PDFRef, ParseSpeeds } = lib;
  const t = { structured: false, marked: false, headings: 0, tables: 0, tablesNoHeader: 0, pictures: 0, picturesNoText: 0 };
  const doc = await PDFDocument.load(data, { ignoreEncryption: true, updateMetadata: false, throwOnInvalidObject: false, parseSpeed: ParseSpeeds.Fastest });
  const get = (d, key) => d.context.lookup(d.get(PDFName.of(key))), name = (o) => (o instanceof PDFName ? o.decodeText() : "");
  const mark = get(doc.catalog, "MarkInfo"), root = get(doc.catalog, "StructTreeRoot");
  t.marked = mark instanceof PDFDict && String(get(mark, "Marked")) === "true";
  if (!(root instanceof PDFDict)) return t;
  const map = get(root, "RoleMap"), seen = new Set(), stack = [[root.get(PDFName.of("K")), null]];
  const standard = (role) => { for (let i = 0; i < 5 && map instanceof PDFDict; i++) { const next = name(get(map, role)); if (!next || next === role) break; role = next; } return role; };
  while (stack.length) {
    let [node, table] = stack.pop();
    if (node instanceof PDFRef) { if (seen.has(node)) continue; seen.add(node); node = doc.context.lookup(node); }
    if (node instanceof PDFArray) { for (const k of node.asArray()) stack.push([k, table]); continue; }
    if (!(node instanceof PDFDict) || !node.has(PDFName.of("S"))) continue;
    const role = standard(name(get(node, "S")));
    t.structured = true;
    if (/^H\d*$/.test(role)) t.headings++;
    else if (role === "TH" && table && !table.header) { table.header = true; t.tablesNoHeader--; }
    else if (role === "Table") { table = { header: false }; t.tables++; t.tablesNoHeader++; }
    else if (role === "Figure") { t.pictures++; const alt = get(node, "Alt"); if (PLACEHOLDER.test(alt?.decodeText ? alt.decodeText() : "")) t.picturesNoText++; }
    stack.push([node.get(PDFName.of("K")), table]);
  }
  return t;
}

export async function readPdf(data, pdfjs, lib, onPage = () => {}) {
  const tags = await readTags(data, lib).catch(() => null); // before pdf.js, which takes the bytes over
  const pdf = await pdfjs.getDocument({ data, isEvalSupported: false, disableFontFace: true, useSystemFonts: false, verbosity: 0 }).promise;
  try {
    const [meta, prefs, permissions] = await Promise.all([
      pdf.getMetadata().catch(() => ({ info: {} })), pdf.getViewerPreferences().catch(() => null), pdf.getPermissions().catch(() => null)]);
    const locked = !tags || !!permissions; // an encrypted file hides its tags from us
    const r = {
      ...tags, locked, tagged: !locked && tags.structured && tags.marked, pages: pdf.numPages, picturePages: [], fields: 0, fieldsNoLabel: 0, opening: "",
      language: meta.info.Language || null, title: (meta.metadata?.get("dc:title") || meta.info.Title || "").trim(), showsTitle: !!prefs?.DisplayDocTitle
    };
    for (let i = 1; i <= pdf.numPages; i++) {
      onPage(i, pdf.numPages);
      const page = await pdf.getPage(i);
      const text = (await page.getTextContent()).items.map((t) => t.str + (t.hasEOL ? " " : "")).join("").replace(/\s+/g, " ").trim();
      if (i === 1) r.opening = text.slice(0, 220);
      if (text.replace(/\s/g, "").length < 50 && await pictureShare(page, pdfjs.OPS) > 0.4) r.picturePages.push(i);
      for (const a of await page.getAnnotations()) {
        if (a.subtype !== "Widget" || a.hidden || a.pushButton) continue;
        r.fields++;
        if (!(a.alternativeText || "").trim()) r.fieldsNoLabel++;
      }
      page.cleanup();
    }
    return r;
  } finally { await pdf.destroy(); }
}

// Plain findings: state is "bad", "check" or "ok".
export function explain(r) {
  const out = [], add = (name, state, text) => out.push({ name, state, text });
  const pics = r.picturePages.length;
  if (pics) add("Readable text", "bad", `${pics === r.pages ? (pics === 1 ? "The page is only a picture" : `All ${pics} pages are only pictures`) : `${n(pics, "page")} of ${r.pages} ${pics === 1 ? "is only a picture" : "are only pictures"}`} of text. A screen reader finds nothing to read there.`);
  else add("Readable text", "ok", "Every page has real text.");
  if (r.locked) {
    add("Structure", "check", "The file is locked or damaged, so its tags could not be read here.");
  } else if (!r.tagged) {
    add("Structure", "bad", r.structured ? "The file has some tags, but it isn't marked as a tagged PDF, so many screen readers ignore them." : "The file has no tags. A screen reader can't tell a heading from a table, and may read things in the wrong order.");
  } else {
    add("Structure", "ok", "The file has tags. Whether they are correct needs a person to check.");
    if (!r.headings) add("Headings", r.pages > 2 ? "bad" : "check", r.pages > 2 ? `No headings in ${r.pages} pages, so there is no way to jump to a section.` : "No headings are marked.");
    else if (r.pages >= 10 && r.headings < r.pages / 5) add("Headings", "check", `Only ${n(r.headings, "heading")} in ${r.pages} pages. Some may be missing.`);
    else add("Headings", "ok", `${n(r.headings, "heading")} to jump between.`);
    if (r.tables) add("Tables", r.tablesNoHeader ? "bad" : "ok", r.tablesNoHeader ? `${r.tablesNoHeader} of ${n(r.tables, "table")} ${r.tablesNoHeader === 1 ? "has" : "have"} no marked header cells, so numbers are read without their column names.` : `${n(r.tables, "table")} with header cells.`);
    if (r.pictures) add("Pictures", r.picturesNoText ? "bad" : "ok", r.picturesNoText ? `${r.picturesNoText} of ${n(r.pictures, "picture")} ${r.picturesNoText === 1 ? "has" : "have"} no useful description.` : `${n(r.pictures, "picture")} with a description.`);
  }
  if (r.fields) add("Form fields", r.fieldsNoLabel ? "bad" : "ok", r.fieldsNoLabel ? `${r.fieldsNoLabel} of ${n(r.fields, "field")} ${r.fieldsNoLabel === 1 ? "has" : "have"} no label, so people can't tell what to type.` : `${n(r.fields, "field")} with a label.`);
  add("Language", r.language ? "ok" : "bad", r.language ? `Set to ${r.language}.` : "Not set, so a screen reader may use the wrong voice.");
  if (!r.title) add("Title", "bad", "The file has no title. People hear the file name instead.");
  else if (FILE_TITLE.test(r.title)) add("Title", "check", `The title is “${r.title.slice(0, 80)}”, which looks like a file name.`);
  else add("Title", r.showsTitle ? "ok" : "check", r.showsTitle ? `“${r.title.slice(0, 80)}”.` : `“${r.title.slice(0, 80)}” is set, but the file doesn't ask PDF readers to show it.`);
  return out;
}

export function verdict(r, findings = explain(r)) {
  const bad = findings.filter((f) => f.state === "bad").length;
  if (r.picturePages.length === r.pages) return { state: "bad", text: "A screen reader can read nothing in this file." };
  if (r.locked) return { state: "check", text: "This file is locked or damaged, so only part of it could be checked." };
  if (!r.tagged) return { state: "bad", text: r.structured ? "A screen reader may ignore the structure in this file." : "A screen reader gets no structure to follow." };
  if (bad) return { state: "bad", text: `${n(bad, "problem")} found.` };
  if (findings.some((f) => f.state === "check")) return { state: "check", text: "The basics are there, with a few things to check." };
  return { state: "ok", text: "This quick check found no problems. A full check still needs a person." };
}

// Prices from /pdf-repair. The pilot covers the dearest pages first, which is the cheapest reading for the customer.
export function estimate(results) {
  const todo = results.filter((r) => !r.locked && verdict(r).state === "bad");
  const pages = todo.reduce((s, r) => s + r.pages, 0), scanned = todo.reduce((s, r) => s + r.picturePages.length, 0);
  const inPilotScanned = Math.min(scanned, PRICE.pilotPages), inPilotText = Math.min(pages - scanned, PRICE.pilotPages - inPilotScanned);
  const total = pages ? PRICE.pilot + (scanned - inPilotScanned) * PRICE.scanned + (pages - scanned - inPilotText) * PRICE.text : 0;
  return { files: todo.length, pages, scanned, total, free: todo.length === 1 && pages <= PRICE.freePages, forms: todo.some((r) => r.fields) };
}
