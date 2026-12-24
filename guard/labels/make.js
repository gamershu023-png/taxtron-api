// The label maker's screen, on belvoid.com/labels/make and inside Google Sheets. The rules are in core.js, the drawing in pdf.js.
import { DEFAULTS, FREE_LABELS, MAX_LABELS, SHEETS, codeColumn, customSheet, firstDesign, pageCount, parseTable, perSheet, plan, sheetById, sizeText, tidy } from "./core.js";
import { drawSheet, makePdf, textTools } from "./pdf.js";

const $ = (s) => document.querySelector(s), root = $("#maker"), ADDON = root.dataset.addon === "1", API = ADDON ? "https://belvoid.com/api/labels" : "/api/labels";
const SAMPLE = "Name\tAddress\tCity\tState\tPIN\nAsha Verma\t14 Lake View Road\tRaipur\tChhattisgarh\t492001\nDaniel Moore\t82 Garden Street, Flat 5\tPune\tMaharashtra\t411004\nमीरा जोशी\t7 गांधी चौक\tBhopal\tMadhya Pradesh\t462001\nFatima Khan\t221 Station Road\tLucknow\tUttar Pradesh\t226001\nLeo Fernandes\t9 Church Lane\tPanaji\tGoa\t403001\nNikhil Rao\t45 MG Road\tBengaluru\tKarnataka\t560001";
const wrapStore = (get) => ({ get: (k) => { try { return get().getItem("labels_" + k); } catch { return null; } }, set: (k, v) => { try { v == null ? get().removeItem("labels_" + k) : get().setItem("labels_" + k, v); } catch { /* private window */ } } });
const keep = wrapStore(() => localStorage), visit = wrapStore(() => sessionStorage);
// In Google Sheets, settings are kept with the spreadsheet by the add-on's own script.
const script = (name, ...args) => new Promise((ok, no) => google.script.run.withSuccessHandler(ok).withFailureHandler(no)[name](...args));

let table = { columns: [], rows: [], heads: true }, raw = "", rawRows = null, heads, design = { ...DEFAULTS }, own = { page: "a4", unit: "mm", w: 70, h: 37, nx: 3, ny: 8, x0: 0, y0: 0, gx: 0, gy: 0 }, sheetId = "5160", page = 0, tools = null, touched = false, sample = false, licence = null, prices = null, busy = false;
const makeCanvas = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
const say = (el, text = "", bad = false) => { el.textContent = text; el.classList.toggle("bad", bad); };
const msg = (t, bad) => say($("#msg"), t, bad);
const paid = () => Boolean(licence && licence.until > Date.now());

/* ---------------------------------------------------------------- the sheet */
let sheet = null, sheetError = "";
function readSheet() {
  sheetError = "";
  if (sheetId !== "custom") { sheet = sheetById(sheetId) || SHEETS[0]; return; }
  try { sheet = customSheet(own); } catch (e) { sheetError = e.message; }
}
const isIndia = /^(Asia\/(Kolkata|Calcutta))$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone), isUS = /^America\//.test(Intl.DateTimeFormat().resolvedOptions().timeZone);
function sheetList() {
  const name = (s) => (/^(A4|roll)/.test(s.id) ? `${sizeText(s)}, ${s.nx > 1 && s.page === "roll" ? "two across" : perSheet(s) > 1 ? perSheet(s) + " a sheet" : "one at a time"}` : `${s.id}: ${s.use.toLowerCase()}, ${sizeText(s)}, ${perSheet(s)} a sheet`);
  const groups = [["US Letter sheets", "letter"], ["A4 sheets", "a4"], ["Label printers and rolls", "roll"]];
  if (!isUS) groups.push(groups.shift());
  $("#sheet").replaceChildren(...groups.map(([label, p]) => { const g = Object.assign(document.createElement("optgroup"), { label }); g.append(...SHEETS.filter((s) => s.page === p).map((s) => new Option(name(s), s.id))); return g; }), new Option("My own size…", "custom"));
}

/* ----------------------------------------------------------------- the data */
function readData(fresh) {
  table = rawRows ? tidy(rawRows, heads) : parseTable(raw, heads);
  if (fresh || !touched) { if (!touched) design.text = firstDesign(table.columns); }
  const code = codeColumn(table.columns);
  if (!table.columns.includes(design.codeFrom)) design.codeFrom = code || table.columns[0] || "";
  if (design.copiesFrom && !table.columns.includes(design.copiesFrom)) design.copiesFrom = "";
  page = 0;
}
function useList(text, { isSample = false } = {}) { raw = text; rawRows = null; heads = undefined; sample = isSample; if (!isSample) visit.set("list", text.length < 2e6 ? text : null); readData(true); fields(); draw(); }

/* --------------------------------------------------------------- the screen */
const INPUTS = ["text", "size", "align", "code", "codeFrom", "copies", "copiesFrom", "start", "nudgeX", "nudgeY"], TICKS = ["bold", "border", "codeText"];
function fields() {
  $("#heads").checked = table.heads !== false;
  $("#chips").replaceChildren(...table.columns.slice(0, 40).map((c) => Object.assign(document.createElement("button"), { type: "button", textContent: "+ " + c, onclick: () => insert(c) })));
  $("#codeFrom").replaceChildren(...table.columns.map((c) => new Option(c, c)));
  $("#copiesFrom").replaceChildren(new Option("No", ""), ...table.columns.map((c) => new Option(c, c)));
  for (const k of INPUTS) $("#" + k).value = String(design[k]);
  for (const k of TICKS) $("#" + k).checked = Boolean(design[k]);
  $("#sheet").value = sheetId;
  document.querySelectorAll("[data-c]").forEach((el) => { el.value = own[el.dataset.c] ?? ""; });
  show();
}
function show() {
  $("#custom").hidden = sheetId !== "custom";
  document.querySelectorAll("[data-other]").forEach((el) => { el.hidden = own.page !== "other"; });
  document.querySelectorAll("[data-code]").forEach((el) => { el.hidden = design.code === "none"; });
  document.querySelectorAll("[data-bars]").forEach((el) => { el.hidden = !["code128", "ean"].includes(design.code); });
}
function insert(column) {
  const t = $("#text"), add = `{{${column}}}`, at = t.selectionStart ?? t.value.length, before = t.value.slice(0, at);
  t.setRangeText((before && !/[\s]$/.test(before) && document.activeElement !== t && at === t.value.length ? "\n" : "") + add, at, t.selectionEnd ?? at, "end");
  t.focus(); t.dispatchEvent(new Event("input", { bubbles: true }));
}
let rows = [], timer;
function draw() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    readSheet(); say($("#sheet-note"), sheetError || (sheet?.also.length && sheetId !== "custom" ? `Also for ${sheet.also.slice(0, 8).join(", ")}${sheet.also.length > 8 ? " and others" : ""}.` : ""), Boolean(sheetError));
    const n = table.rows.length;
    say($("#count"), n ? (sample ? "This is a sample. Paste your own list over it." : `${n} ${n === 1 ? "row" : "rows"}, ${table.columns.length} ${table.columns.length === 1 ? "column" : "columns"}.`) : ADDON ? "The open sheet is empty." : "Nothing here yet.");
    rows = plan(design, table);
    const pages = pageCount(sheet, design, rows.length); page = Math.max(0, Math.min(page, pages - 1));
    say($("#summary"), rows.length ? `${rows.length} ${rows.length === 1 ? "label" : "labels"} on ${pages} ${sheet.page === "roll" ? (pages === 1 ? "row of the roll" : "rows of the roll") : pages === 1 ? "sheet" : "sheets"}${rows.length >= MAX_LABELS ? ", the most one file can hold" : ""}` : "No labels yet");
    $(".pager").hidden = pages < 2; $("#page").textContent = `${page + 1} of ${pages}`; $("#prev").disabled = page === 0; $("#next").disabled = page >= pages - 1;
    $("#make").disabled = !rows.length || Boolean(sheetError) || busy;
    if (!tools) return;
    const c = $("#canvas"), wide = c.parentElement.clientWidth || 500, css = Math.min(wide, sheet.pw * 1.5, (sheet.pw / sheet.ph) * Math.max(420, innerWidth > 860 ? innerHeight - 330 : 620)), scale = (css * Math.min(3, Math.max(2, devicePixelRatio || 1))) / sheet.pw;
    c.style.width = css + "px";
    const notes = drawSheet(c, tools, { sheet, design, table, rows, page, scale });
    $("#notes").hidden = !notes.length;
    $("#notes").replaceChildren(...notes.slice(0, 4).map((t) => Object.assign(document.createElement("li"), { textContent: t })));
    c.setAttribute("aria-label", `Preview of sheet ${page + 1}: ${rows.length ? rows.length + " labels in all" : "no labels"}`);
  }, 60);
}
function save() {
  const s = JSON.stringify({ design, sheetId, own, touched });
  if (ADDON) { clearTimeout(save.t); save.t = setTimeout(() => script("saveSettings", s).catch(() => {}), 800); } else keep.set("settings", s);
}
function change(e) {
  const id = e.target.id, c = e.target.dataset.c;
  if (c) own = { ...own, [c]: ["page", "unit"].includes(c) ? e.target.value : e.target.value.replace(",", ".") };
  else if (id === "sheet") { sheetId = e.target.value; design.start = 1; $("#start").value = 1; page = 0; }
  else if (id === "heads") { heads = e.target.checked; readData(); fields(); }
  else if (TICKS.includes(id)) design[id] = e.target.checked;
  else if (INPUTS.includes(id)) { if (id === "text") touched = true; design[id] = ["nudgeX", "nudgeY"].includes(id) ? e.target.value.replace(",", ".") : e.target.value; }
  else return;
  msg(""); show(); draw(); save();
}

/* ------------------------------------------------------------------ the file */
function give(bytes, name) {
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
async function make(test) {
  if (busy) return;
  if (!test && rows.length > FREE_LABELS && !paid()) { await checkKey(); if (!paid() && !(await getPrices())?.abroad) return openBuy(`This file has ${rows.length.toLocaleString("en-IN")} labels. Files of up to ${FREE_LABELS} are free.`); }
  busy = true; $("#make").disabled = true; msg(test ? "Making the test page…" : "Making the PDF…");
  try {
    const list = test ? rows.slice(0, perSheet(sheet) - (Math.max(1, Number(design.start) || 1) - 1)) : rows;
    const f = await makePdf(window.PDFLib, tools, { sheet, design, table, rows: list, outlines: test, onProgress: (n) => msg(`Making the PDF: ${n} of ${list.length} labels…`) });
    give(f.bytes, test ? "labels-test-page.pdf" : "labels.pdf");
    msg(f.notes.length && !test ? `Downloaded. Check these: ${f.notes.slice(0, 3).map((n) => n.text).join(" ")}` : test ? "Test page downloaded. It shows the edges of every label." : "Downloaded. Print it at 100% or “Actual size”.");
  } catch (e) { console.error(e); msg("The PDF could not be made. Try again, or email bliss@belvoid.com.", true); }
  finally { busy = false; $("#make").disabled = !rows.length; }
}

/* ------------------------------------------------------------------ the plan */
async function call(body) {
  let r, d;
  // Plain text, because the add-on's address is not belvoid.com and browsers ask no questions about plain text.
  try { r = await fetch(API, { method: "POST", headers: { "Content-Type": ADDON ? "text/plain" : "application/json" }, body: JSON.stringify(body) }); d = await r.json(); }
  catch { throw Object.assign(new Error("Could not reach Belvoid. Check your internet and try again."), { code: "NET" }); }
  if (!r.ok) throw Object.assign(new Error(d.error || "Something went wrong. Try again."), { code: d.code });
  return d;
}
const date = (t) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
function showPlan() {
  const p = $("#plan"), b = Object.assign(document.createElement("button"), { type: "button", className: "link", onclick: () => openBuy() });
  if (paid()) { b.textContent = "Your key"; p.replaceChildren(`Your plan runs until ${date(licence.until)}. `, b); }
  else { b.textContent = licence ? "Renew" : "See plans"; p.replaceChildren(licence ? `Your plan ended on ${date(licence.until)}. ` : `Free for files of up to ${FREE_LABELS} labels. `, b); }
}
function setLicence(d) {
  licence = d ? { key: d.key, until: d.until, seen: Date.now() } : null;
  const s = licence && JSON.stringify(licence);
  if (ADDON) script("saveKey", s || "").catch(() => {}); else keep.set("key", s);
  showPlan(); showKey();
}
/** Asks the server again once a day, so a refunded key ends and a wrong clock doesn't matter. */
async function checkKey(force) {
  if (!licence?.key || (!force && Date.now() - licence.seen < 864e5)) return;
  try { const d = await call({ op: "key", key: licence.key }); setLicence({ key: licence.key, until: d.until }); }
  catch (e) { if (["BAD_KEY", "REFUNDED", "NOT_FOUND"].includes(e.code)) setLicence(null); }
}
function showKey() { if (licence?.key) say($("#buy-msg"), `Your key: ${licence.key}\nKeep it. It also works in the Google Sheets add-on and on your other devices.`); }
const getPrices = async () => { try { prices ||= await call({ op: "prices" }); } catch { /* asked again next time */ } return prices; };
async function openBuy(why) {
  $("#buy-why").textContent = why ? why + " A plan takes the limit away." : `Files of up to ${FREE_LABELS} labels are free. A plan takes the limit away.`;
  say($("#buy-msg")); showKey(); if (!$("#buy").open) $("#buy").showModal();
  const p = await getPrices();
  if (!p) return;
  document.querySelectorAll("[data-inr]").forEach((b) => { b.textContent = p.currency === "USD" ? b.dataset.usd : b.dataset.inr; });
  document.querySelectorAll("[data-buy]").forEach((b) => { b.disabled = p.abroad || !p.open; });
  if (p.abroad) { $("#buy-why").textContent = "Outside India, there is no limit for now and nothing to pay. We'll open plans there once we can take cards from abroad."; }
  else if (!p.open && !licence) say($("#buy-msg"), "Buying is paused for now.");
}
let checkout;
const loadCheckout = () => (checkout ||= new Promise((ok, no) => { document.head.append(Object.assign(document.createElement("script"), { src: "https://checkout.razorpay.com/v1/checkout.js", onload: ok, onerror: () => { checkout = null; no(new Error("The payment window could not open. Check your internet or turn off your ad blocker, then try again.")); } })); }));
const buySay = (t, bad) => say($("#buy-msg"), t, bad);
function bought(d) { keep.set("order", null); setLicence(d); msg("Paid. Thank you! There is no limit now."); }
/** UPI buyers leave the browser to pay, and the page may be gone when they come back, so the order is kept until it is settled. */
async function checkOrder(waits = [0]) {
  let o = null;
  try { o = JSON.parse(keep.get("order")); } catch { /* old data */ }
  if (!o?.id || Date.now() - o.at > 3 * 864e5) { keep.set("order", null); return false; }
  for (const wait of waits) {
    await new Promise((k) => setTimeout(k, wait));
    if (JSON.parse(keep.get("order") || "null")?.id !== o.id) return false;
    try { const d = await call({ op: "check", orderId: o.id, check: o.check }); if (d.paid) { bought(d); return true; } }
    catch (e) { if (["BAD_ORDER", "REFUNDED"].includes(e.code)) { keep.set("order", null); return false; } }
  }
  return false;
}
async function buy(b) {
  b.disabled = true; buySay("Opening the payment window…");
  try {
    const [o] = await Promise.all([call({ op: "order", plan: b.dataset.buy }), loadCheckout()]);
    keep.set("order", JSON.stringify({ id: o.orderId, check: o.check, at: Date.now() }));
    $("#buy").close(); // an open dialog would sit on top of the payment window
    const back = (t, bad) => { if (!$("#buy").open) $("#buy").showModal(); buySay(t, bad); };
    new window.Razorpay({
      key: o.keyId, order_id: o.orderId, amount: o.amount, currency: o.currency, name: "Belvoid", description: o.name, image: location.origin + "/guard/belvoid-logo-96.png", theme: { color: "#4338ca" },
      modal: { ondismiss: async () => { back("Payment window closed. Checking whether a payment went through…"); if (!(await checkOrder([1500, 5000, 10000, 15000]))) buySay("We have not received a payment. If your bank or UPI app shows one, open this page again in a few minutes."); } },
      handler: async (r) => {
        back("Confirming your payment…");
        for (let i = 0; ; i++) {
          try { return bought(await call({ op: "verify", ...r })); }
          catch (e) { if (i < 4 && !["BAD_SIGNATURE", "AMOUNT"].includes(e.code)) { await new Promise((k) => setTimeout(k, 2500)); continue; } return buySay(`${e.message} Your payment ID is ${r.razorpay_payment_id}. Email bliss@belvoid.com and we'll sort it out.`, true); }
        }
      }
    }).open();
  } catch (e) { buySay(e.message, true); } finally { b.disabled = false; }
}

/* --------------------------------------------------------------------- start */
root.addEventListener("input", (e) => { if (e.target.id === "paste") useList(e.target.value); else change(e); });
$("#file")?.addEventListener("change", async (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f) return;
  if (/\.(xlsx?|ods|numbers)$/i.test(f.name)) return msg("Open that file in Excel or Google Sheets, copy the cells, and paste them here.", true);
  const bytes = await f.arrayBuffer(); let t;
  try { t = new TextDecoder("utf-8", { fatal: true }).decode(bytes); } catch { t = new TextDecoder("windows-1252").decode(bytes); } // Excel's older CSV files
  $("#paste").value = t; useList(t); msg("");
});
$("#clear")?.addEventListener("click", () => { $("#paste").value = ""; touched = false; useList(""); $("#paste").focus(); });
$("#prev").addEventListener("click", () => { page--; draw(); });
$("#next").addEventListener("click", () => { page++; draw(); });
$("#make").addEventListener("click", () => make(false));
$("#test").addEventListener("click", () => make(true));
$("#canvas").addEventListener("click", (e) => {
  if (page !== 0 || perSheet(sheet) < 2) return;
  const b = e.target.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width) * sheet.pw - sheet.x0, y = ((e.clientY - b.top) / b.height) * sheet.ph - sheet.y0, i = Math.floor(x / sheet.dx), j = Math.floor(y / sheet.dy);
  if (i < 0 || j < 0 || i >= sheet.nx || j >= sheet.ny) return;
  design.start = j * sheet.nx + i + 1; $("#start").value = design.start; draw(); save();
});
document.querySelectorAll("[data-buy]").forEach((b) => b.addEventListener("click", () => buy(b)));
$("#key-form").addEventListener("submit", async (e) => {
  e.preventDefault(); const key = new FormData(e.target).get("key").trim(); buySay("Checking…");
  try { const d = await call({ op: "key", key }); setLicence({ key, until: d.until }); buySay(d.ended ? `That key ended on ${date(d.until)}.` : `The key is good until ${date(d.until)}.`, d.ended); } catch (x) { buySay(x.message, true); }
});
$("#again")?.addEventListener("submit", async (e) => {
  e.preventDefault(); const f = new FormData(e.target); buySay("Checking…");
  try { setLicence(await call({ op: "restore", paymentId: f.get("paymentId"), contact: f.get("contact") })); } catch (x) { buySay(x.message, true); }
});
new ResizeObserver(() => draw()).observe($(".paper"));

function restore(s, fallback) {
  try { const v = JSON.parse(s); if (v?.design) { design = { ...DEFAULTS, ...v.design, start: 1 }; sheetId = v.sheetId || sheetId; own = { ...own, ...v.own }; touched = Boolean(v.touched && design.text); return; } } catch { /* first visit */ }
  sheetId = fallback;
}
async function readSheetRows() {
  const d = await script("readSheet"); rawRows = d.rows; raw = ""; $("#from").textContent = d.selected ? `The rows you selected in “${d.name}”.` : `All rows of “${d.name}”. To print only some, select them first (with the headings) and read the sheet again.`;
}
sheetList();
const byPlace = isUS ? "5160" : isIndia ? "A4-70x37" : "L7160";
if (ADDON) {
  $("#refresh").addEventListener("click", async () => { try { await readSheetRows(); heads = undefined; readData(); fields(); draw(); } catch { msg("The sheet could not be read. Close this window and open it again.", true); } });
  try { const s = await script("loadSettings"); restore(s.settings, byPlace); if (s.key) licence = JSON.parse(s.key); await readSheetRows(); } catch { msg("The sheet could not be read. Close this window and open it again.", true); }
  readData();
} else {
  restore(keep.get("settings"), byPlace);
  const q = new URLSearchParams(location.search), asked = sheetById(q.get("size") || ""); if (asked) sheetId = asked.id;
  if (["qr", "code128", "ean"].includes(q.get("code"))) design.code = q.get("code");
  const kept = visit.get("list");
  if (kept) { raw = kept; $("#paste").value = kept; } else { touched = false; sample = true; raw = q.get("sample") === "products" ? "Product\tPrice\tSKU\tQuantity\nCotton kurta, blue, M\t₹799\tKRT-BLU-M\t3\nBrass diya, pair\t₹349\tDIY-BRS-2\t2\nMasala chai, 250 g\t₹180\tCHA-MSL-250\t4" : SAMPLE; $("#paste").value = raw; $("#paste").addEventListener("focus", () => { if (sample) $("#paste").select(); }); }
  readData();
  if (q.get("sample") === "products" && !kept) { design.code = design.code === "none" ? "code128" : design.code; design.codeFrom = "SKU"; design.copiesFrom = "Quantity"; design.align = "center"; }
  try { licence = JSON.parse(keep.get("key")); } catch { /* none */ }
}
fields(); draw(); showPlan();
tools = await textTools(window.PDFLib, makeCanvas);
tools.png = (c) => new Promise((k) => c.toBlob(async (b) => k(new Uint8Array(await b.arrayBuffer())), "image/png"));
draw(); checkKey();
if (!ADDON) { checkOrder([0, 6000]); if (location.hash === "#plan") openBuy(); }
root.dataset.ready = "1";
