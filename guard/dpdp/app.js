// DPDP Pack maker. Answers go to /api/dpdp to be turned into documents; the server does not keep them.
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const form = $("#maker"), frame = $("#paper"), pick = $("#doc"), msg = $("#msg");
const TRADES = JSON.parse($("#trades-data").textContent);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private mode */ } } };
let docs = [], key = store.get("dpdp_key") || "", css = "", busy = false, made = "", plan = "";

const say = (text, kind = "") => { msg.textContent = text; msg.className = "msgline " + kind; };
async function call(body) {
  let r;
  try { r = await fetch("/api/dpdp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); }
  catch { throw new Error("No connection. Check your internet and try again."); }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(d.error || "Something went wrong. Try again."), { code: d.code, field: d.field });
  return d;
}
const ticked = (name) => $$(`input[name="${name}"]:checked`).map((i) => i.value);
function answers() {
  const f = new FormData(form), a = { items: ticked("items"), shares: ticked("shares") };
  for (const k of ["trade", "name", "address", "person", "phone", "email", "website"]) a[k] = String(f.get(k) || "").trim();
  for (const k of ["children", "cctv", "offers"]) a[k] = f.has(k);
  return a;
}
function useTrade(id) {
  const t = TRADES[id]; if (!t) return;
  $$('input[name="items"]').forEach((i) => { i.checked = t.items.includes(i.value); });
  $$('input[name="shares"]').forEach((i) => { i.checked = t.shares.includes(i.value); });
  form.elements.children.checked = Boolean(t.children);
  form.elements.cctv.checked = Boolean(t.cctv);
  // Show what this trade usually collects; the rest sits under "More".
  $$("#items label").forEach((l) => { (t.items.includes(l.querySelector("input").value) ? $("#items-main") : $("#items-more")).append(l); });
}
function fill(a) {
  form.elements.trade.value = a.trade; useTrade(a.trade);
  for (const k of ["name", "address", "person", "phone", "email", "website"]) form.elements[k].value = a[k] || "";
  for (const k of ["children", "cctv", "offers"]) form.elements[k].checked = Boolean(a[k]);
  for (const n of ["items", "shares"]) $$(`input[name="${n}"]`).forEach((i) => { i.checked = (a[n] || []).includes(i.value); });
}

// Advisers make papers for many clients. The list lives in this browser only.
const MAX_CLIENTS = 15;
function clients() { try { const l = JSON.parse(store.get("dpdp_clients")); return Array.isArray(l) ? l : []; } catch { return []; } }
function saveClient(a) {
  if (plan !== "adviser") return;
  const list = clients(), at = list.findIndex((c) => c.name === a.name);
  if (at >= 0) list[at] = a; else if (list.length < MAX_CLIENTS) list.push(a);
  store.set("dpdp_clients", JSON.stringify(list));
  $("#clients").hidden = false;
  $("#client").replaceChildren(...list.map((c, i) => new Option(c.name, i)), new Option("Add a new client", "new"));
  const now = list.findIndex((c) => c.name === a.name);
  $("#client").value = now < 0 ? "new" : now;
}
function openClient(value) {
  if (value !== "new") { fill(clients()[value]); return make(false); }
  for (const k of ["name", "address", "person", "phone", "email", "website"]) form.elements[k].value = "";
  useTrade(form.elements.trade.value); form.elements.name.focus();
}

const wrap = (list, style) => `<!DOCTYPE html><html lang="${list.length === 1 ? list[0].lang : "en"}"><head><meta charset="utf-8"><title>${list.length === 1 ? list[0].title : "DPDP Pack"}</title>${style}</head><body>${list.map((d) => `<article lang="${d.lang}">${d.html}${key ? "" : '<p class="made">Made free at belvoid.com/dpdp</p>'}</article>`).join("")}</body></html>`;
const LINK = '<link rel="stylesheet" href="/guard/dpdp/doc.css">';
const current = () => docs.find((d) => d.id === pick.value) || docs[0];
function show() { frame.classList.toggle("blank", !docs.length); if (docs.length) frame.srcdoc = wrap([current()], LINK); }
function paint() {
  const was = pick.value;
  pick.replaceChildren(...docs.map((d) => new Option(d.title, d.id)));
  if (docs.some((d) => d.id === was)) pick.value = was;
  $$("[data-paid]").forEach((e) => { e.hidden = !key; });
  $$("[data-free]").forEach((e) => { e.hidden = Boolean(key); });
  show();
}
async function make(quiet) {
  if (busy) return false;
  busy = true;
  const a = answers();
  $$("[aria-invalid]").forEach((e) => e.removeAttribute("aria-invalid"));
  if (!quiet) say("Making your papers…");
  try {
    let d;
    try { d = await call(key ? { op: "pack", key, answers: a } : { op: "notice", answers: a }); }
    catch (e) {
      if (e.code !== "LOCKED") throw e;
      key = ""; store.set("dpdp_key", null);
      d = await call({ op: "notice", answers: a });
    }
    docs = d.docs; made = JSON.stringify(a);
    store.set("dpdp_answers", made);
    if (d.plan) { plan = d.plan; saveClient(a); }
    paint();
    say(key ? `Your ${docs.length} documents are ready. Choose one from the list, or print them all.` : "Your notice is ready. Print it, or save it as a PDF.", "ok");
    return true;
  } catch (e) {
    const el = e.field && form.elements[e.field];
    if (el?.setAttribute) { el.setAttribute("aria-invalid", "true"); el.focus(); }
    say(e.message, "err");
    return false;
  } finally { busy = false; }
}
// Printing or downloading always uses what the form says now.
const fresh = async () => (docs.length && made === JSON.stringify(answers())) || make(false);

function print(list) {
  const f = document.createElement("iframe");
  f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
  f.onload = async () => {
    try { await f.contentDocument.fonts.ready; } catch { /* old browser */ }
    f.contentWindow.focus(); f.contentWindow.print();
    setTimeout(() => f.remove(), 60000);
  };
  f.srcdoc = wrap(list, LINK);
  document.body.append(f);
}
async function word() {
  css ||= (await (await fetch("/guard/dpdp/doc.css")).text()).replace(/@font-face\s*{[^}]*}/, "");
  // Word ignores some web layout: give it real page breaks, table lines and lines to write on.
  const html = wrap(docs, `<style>${css}.blank{border:0}</style>`)
    .replaceAll("</article><article", '</article><br clear="all" style="page-break-before:always"><article')
    .replaceAll("<table", '<table border="1"')
    .replace(/(<p class="blank"[^>]*><span>[^<]*<\/span>)/g, "$1 ______________________________");
  const url = URL.createObjectURL(new Blob(["\ufeff" + html], { type: "application/msword" }));
  Object.assign(document.createElement("a"), { href: url, download: "dpdp-pack.doc" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
let checkout;
const loadCheckout = () => (checkout ||= new Promise((ok, no) => {
  const s = Object.assign(document.createElement("script"), { src: "https://checkout.razorpay.com/v1/checkout.js", onload: ok, onerror: () => { checkout = null; no(new Error("The payment window could not open. Check your internet or turn off your ad blocker, then try again.")); } });
  document.head.append(s);
}));
// The payment ID opens the pack on another device, so keep it where the buyer can find it.
function showPaid() {
  const id = store.get("dpdp_paid"), el = $("#paid-id");
  el.hidden = !id; el.textContent = id ? `Your payment ID on this device: ${id}` : "";
}
async function unlocked(d) {
  store.set("dpdp_order", null);
  key = d.key; store.set("dpdp_key", key); store.set("dpdp_paid", d.paymentId); showPaid();
  if (await make(true)) say(`Paid. Your documents are ready below. Keep your payment ID to open them on another device: ${d.paymentId}`, "ok");
  else say(`Paid. Fill in the form and press Make my papers. Your payment ID: ${d.paymentId}`, "ok");
  $("#make").scrollIntoView();
}
// Paying by UPI means leaving the browser, and the payment can finish after the window or the page is gone.
// The order is kept on this device until it is settled, so a paid pack still opens.
async function checkOrder(waits = [0]) {
  let o = null;
  try { o = JSON.parse(store.get("dpdp_order")); } catch { /* old data */ }
  if (!o?.id || Date.now() - o.at > 3 * 864e5) { store.set("dpdp_order", null); return false; }
  for (const wait of waits) {
    await new Promise((k) => setTimeout(k, wait));
    if (JSON.parse(store.get("dpdp_order") || "null")?.id !== o.id) return false; // settled, or a newer order took over
    try {
      const d = await call({ op: "check", orderId: o.id, check: o.check });
      if (d.paid) { await unlocked(d); return true; }
    } catch (e) { if (["BAD_ORDER", "REFUNDED", "EXPIRED"].includes(e.code)) { store.set("dpdp_order", null); return false; } }
  }
  return false;
}
async function closed() {
  say("Payment window closed. Checking whether a payment went through…");
  if (await checkOrder([1500, 5000, 10000, 15000])) return;
  if (msg.textContent.startsWith("Payment window closed")) say("We have not received a payment. If your bank or UPI app shows one, open this page again in a few minutes and your pack will open.");
}
async function buy(plan, button) {
  button.disabled = true; say("Opening the payment window…");
  try {
    const [o] = await Promise.all([call({ op: "order", plan }), loadCheckout()]);
    store.set("dpdp_order", JSON.stringify({ id: o.orderId, check: o.check, at: Date.now() }));
    const rz = new window.Razorpay({
      key: o.keyId, order_id: o.orderId, amount: o.amount, currency: o.currency, name: "Belvoid", description: o.name,
      image: location.origin + "/guard/belvoid-logo-96.png", theme: { color: "#0b1220" },
      prefill: { contact: form.elements.phone.value, email: form.elements.email.value },
      modal: { ondismiss: closed },
      handler: async (r) => {
        say("Confirming your payment…");
        for (let i = 0; ; i++) {
          try { return await unlocked(await call({ op: "verify", ...r })); }
          catch (e) {
            if (i < 4 && e.code !== "BAD_SIGNATURE" && e.code !== "AMOUNT") { await new Promise((k) => setTimeout(k, 2500)); continue; }
            return say(`${e.message} Your payment ID is ${r.razorpay_payment_id}. Use Get my pack again, or email bliss@belvoid.com.`, "err");
          }
        }
      }
    });
    rz.open();
  } catch (e) { say(e.message, "err"); msg.scrollIntoView({ block: "center" }); }
  finally { button.disabled = false; }
}

form.elements.trade.addEventListener("change", (e) => useTrade(e.target.value));
form.addEventListener("submit", async (e) => { e.preventDefault(); if (await make(false) && innerWidth < 900) $(".view").scrollIntoView(); });
pick.addEventListener("change", show);
$("#client").addEventListener("change", (e) => openClient(e.target.value));
$("#print").addEventListener("click", async () => { if (await fresh()) print([current()]); });
$("#print-all").addEventListener("click", async () => { if (await fresh()) print(docs); });
$("#word").addEventListener("click", async () => { if (await fresh()) word().catch(() => say("The download failed. Try again.", "err")); });
$$("[data-buy]").forEach((b) => b.addEventListener("click", () => buy(b.dataset.buy, b)));
$("#again").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = new FormData(e.target), out = $("#again-msg");
  out.className = "msgline"; out.textContent = "Checking…";
  try { await unlocked(await call({ op: "restore", paymentId: f.get("paymentId"), contact: f.get("contact") })); out.textContent = "Your pack is open."; }
  catch (x) { out.className = "msgline err"; out.textContent = x.message; }
});

showPaid();
const asked = new URLSearchParams(location.search).get("trade");
let saved = null;
try { saved = JSON.parse(store.get("dpdp_answers")); } catch { /* old data */ }
if (saved?.trade && TRADES[saved.trade] && (!asked || asked === saved.trade)) { fill(saved); await make(true); }
else { if (TRADES[asked]) form.elements.trade.value = asked; useTrade(form.elements.trade.value); if (key) paint(); }
checkOrder([0, 6000]);
