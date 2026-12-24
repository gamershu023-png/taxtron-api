// The customer's own page: /t#<secret>. Tap a tin to skip that meal, pause for a trip, see the account, pay by UPI.
// /t#demo shows a made-up customer and saves nothing.
import { MEALS, account, addDays, addMonths, bill, canChange, customerOp, customerView, cutoff, isMember, isOpen, meals, pausedOn, today, usual } from "./core.js";
import { api, billTable, copy, html, put, raw, speak, store, toast, upiLink, whatsapp } from "./ui.js";
import { qr } from "./vendor/qr.js";
import { demoBook } from "./demo.js";

const root = document.getElementById("app"), token = location.hash.slice(1);
let data = null, s = speak(store.get("mylang") || "hi"), day = null, shown = { month: null, qr: false, pause: false }, skew = 0, busy = false;
const now = () => Date.now() + skew;

const demo = token === "demo" ? { book: demoBook(Date.now()), id: "rahul" } : null;
async function call(op, args) {
  if (!demo) return api(op ? { op: "my-do", token, do: op, args } : { op: "my", token });
  if (op) {
    const next = structuredClone(demo.book);
    customerOp(next, demo.id, op, args, { now: Date.now(), touch: new Set(), rid: () => Math.random().toString(36).slice(2, 8) });
    demo.book = next;
  }
  return { ...customerView(demo.book, demo.id), now: Date.now(), locked: false };
}
function take(d) {
  data = d; skew = d.now - Date.now();
  if (!store.get("mylang")) s = speak(d.shop.lang);
  document.documentElement.lang = s.lang;
  document.title = d.shop.name || "Tiffin";
  day ||= firstDay();
}
/** Opens on the next day that can still be changed: in the evening, that is tomorrow. */
function firstDay() {
  const t = today(now()), { cust, shop } = data;
  for (let i = 0; i < 14; i++) { const d = addDays(t, i); if (MEALS.some((m) => usual(cust, shop, d, m) && isOpen(shop, d, m) && canChange(shop, d, m, now()))) return d; }
  return t;
}

function tin(d, m) {
  const { cust, shop } = data, t = s.t, open = isOpen(shop, d, m), u = usual(cust, shop, d, m), q = meals(cust, shop, d, m);
  if (!shop.meals[m].on || (!u && !q)) return "";
  const can = open && !data.locked && canChange(shop, d, m, now()), menu = shop.menu[d]?.[m];
  const state = !open ? t("shut") : q ? (q > 1 ? t("tins", { n: q }) : t("on")) : t("off");
  return html`<li class="tier ${q ? "in" : "out"}">
    <button type="button" class="tin" data-act="flip" data-m="${m}" data-k="tin${m}" aria-pressed="${q > 0}" ${can ? "" : "disabled"}><span class="tin-name">${t(m)}</span><span class="tin-state">${state}</span></button>
    <p class="tin-note">${menu ? html`<b>${menu}</b>` : ""}${open ? html`<span>${can ? t("until", { when: s.moment(cutoff(shop, d, m), now()) }) : t("late")}</span>` : ""}
      ${can && q ? html`<span class="step"><button type="button" data-act="less" data-m="${m}" data-k="less${m}" aria-label="${t("less")}, ${t(m)}" ${q > 1 ? "" : "disabled"}>−</button><span>${q}</span><button type="button" data-act="more" data-m="${m}" data-k="more${m}" aria-label="${t("more")}, ${t(m)}" ${q < u + 3 ? "" : "disabled"}>+</button></span>` : ""}</p></li>`;
}

function draw() {
  const { cust, shop } = data, t = s.t, d0 = today(now()), acc = account(cust, shop, d0);
  const days = Array.from({ length: 8 }, (_, i) => addDays(d0, i)), pause = pausedOn(cust, day);
  const tins = MEALS.map((m) => tin(day, m)).filter(Boolean), member = isMember(cust, day);
  const due = Math.round(acc.balance), month = shown.month || d0.slice(0, 7), first = cust.start.slice(0, 7);
  const b = bill(cust, shop, month, now()), claimed = cust.claims?.length;
  const upcoming = (cust.pauses || []).filter((p) => p.to >= d0);
  put(root, html`
  ${demo ? html`<p class="demo">${t("demo_bar")} <a href="/tiffin/login">${t("demo_go")}</a></p>` : ""}
  <header class="my-top"><div><p class="shop">${shop.name}</p><h1>${t("hello", { name: cust.name.split(" ")[0] })}</h1></div><button type="button" class="chip" data-act="lang">${t("other_lang")}</button></header>
  ${data.locked ? html`<p class="notice">${t("my_locked", { shop: shop.name })}</p>` : ""}
  ${cust.start > d0 ? html`<p class="notice">${t("starts", { date: s.long(cust.start) })}</p>` : cust.end && cust.end < d0 ? html`<p class="notice">${t("ended", { date: s.long(cust.end) })}</p>` : ""}
  <nav class="days" aria-label="${t("next_days")}">${days.map((d) => { const n = MEALS.reduce((x, m) => x + meals(cust, shop, d, m), 0), any = MEALS.some((m) => usual(cust, shop, d, m));
    return html`<button type="button" data-act="day" data-d="${d}" data-k="d${d}" aria-current="${d === day ? "date" : "false"}" class="${n ? "" : any ? "skipped" : "shut"}"><span>${d === d0 ? t("today") : d === addDays(d0, 1) ? t("tomorrow") : s.wk(d)}</span><b>${Number(d.slice(8))}</b></button>`; })}</nav>
  <section class="carrier-card" aria-live="polite">
    <h2>${s.long(day)}</h2>
    ${tins.length ? html`<div class="carrier"><i class="handle" aria-hidden="true"></i><i class="lid" aria-hidden="true"></i><ul>${tins}</ul></div><p class="quiet mid">${t("tap_tin")}</p>` : html`<p class="quiet mid">${t(member ? "no_meals_day" : "none")}</p>`}
    ${pause ? html`<p class="notice row"><span>${t("paused", { from: s.day(pause.from), to: s.day(pause.to) })}</span><button type="button" class="btn small" data-act="resume" data-from="${pause.from}">${t("resume")}</button></p>` : ""}
  </section>
  <section class="card">
    <div class="money"><div><p class="quiet">${due > 0 ? t("you_owe") : due < 0 ? t("you_ahead") : ""}</p><p class="big">${due ? `₹${s.money(due)}` : t("all_clear")}</p></div>${acc.left != null ? html`<p class="chip still">${t("left", { n: acc.left })}</p>` : ""}</div>
    ${due > 0 && shop.upi ? html`<div class="stack"><a class="btn main" href="${upiLink(shop, due)}">${t("pay_upi", { amt: s.money(due) })}</a>
      <p class="row upi"><span>${shop.upi}</span><button type="button" class="btn small" data-act="copyupi">${t("copy")}</button><button type="button" class="btn small" data-act="qr" aria-expanded="${shown.qr}">QR</button></p>
      ${shown.qr ? raw(qr(upiLink(shop, due))) : ""}<p class="quiet">${t("upi_note", { shop: shop.name })}</p></div>` : ""}
    ${due > 0 ? (claimed ? html`<p class="notice">${t("paid_told", { shop: shop.name })}</p>` : html`<button type="button" class="btn wide" data-act="paid" ${data.locked ? "disabled" : ""}>${t("i_paid")}</button>`) : ""}
    <div class="row month"><button type="button" class="arrow" data-act="month" data-n="-1" data-k="m-1" aria-label="←" ${month > first ? "" : "disabled"}>←</button><h2>${t("bill_of", { month: s.month(month) })}</h2><button type="button" class="arrow" data-act="month" data-n="1" data-k="m1" aria-label="→" ${month < d0.slice(0, 7) ? "" : "disabled"}>→</button></div>
    ${billTable(b, s)}
  </section>
  <section class="card">
    <h2>${t("away")}</h2><p class="quiet">${t("away_text")}</p>
    ${upcoming.filter((p) => p !== pause).map((p) => html`<p class="notice row"><span>${t("paused", { from: s.day(p.from), to: s.day(p.to) })}</span><button type="button" class="btn small" data-act="resume" data-from="${p.from}">${t("resume")}</button></p>`)}
    <form data-act="pause" class="two"><label>${t("from")}<input type="date" id="pf" required min="${d0}" max="${addDays(d0, 60)}" value="${addDays(d0, 1)}"></label><label>${t("to")}<input type="date" id="pt" required min="${d0}" max="${addDays(d0, 150)}" value="${addDays(d0, 3)}"></label><button class="btn wide" ${data.locked ? "disabled" : ""}>${t("pause")}</button></form>
  </section>
  ${shop.phone ? html`<a class="btn wide" target="_blank" rel="noopener" href="${whatsapp(shop.phone, "")}">${t("ask_shop", { shop: shop.name })}</a>` : ""}
  <footer><p>${t("save_page")}</p><p><a href="/tiffin${s.lang === "hi" ? "/hindi" : ""}">${t("made_with")}</a></p></footer>`);
}

async function act(op, args, done) {
  if (busy) return;
  busy = true; root.classList.add("busy");
  try { take(await call(op, args)); draw(); if (done) toast(done); } catch (e) { toast(s.error(e), true); draw(); } finally { busy = false; root.classList.remove("busy"); }
}
root.addEventListener("click", (e) => {
  const x = e.target.closest("[data-act]");
  if (!x || x.tagName === "FORM") return;
  const { cust, shop } = data, m = x.dataset.m, q = m && meals(cust, shop, day, m);
  switch (x.dataset.act) {
    case "lang": s = speak(s.lang === "hi" ? "en" : "hi"); store.set("mylang", s.lang); document.documentElement.lang = s.lang; return draw();
    case "day": day = x.dataset.d; return draw();
    case "flip": return act("my.meal", { date: day, meal: m, q: q ? 0 : usual(cust, shop, day, m) || 1 });
    case "less": return act("my.meal", { date: day, meal: m, q: q - 1 });
    case "more": return act("my.meal", { date: day, meal: m, q: q + 1 });
    case "resume": return act("my.resume", { from: x.dataset.from });
    case "copyupi": return copy(shop.upi, s);
    case "qr": shown.qr = !shown.qr; return draw();
    case "month": shown.month = addMonths((shown.month || today(now()).slice(0, 7)) + "-01", Number(x.dataset.n)).slice(0, 7); return draw();
    case "paid": return act("my.paid", { amt: Math.round(account(cust, shop, today(now())).balance) });
  }
});
root.addEventListener("submit", (e) => { e.preventDefault(); act("my.pause", { from: document.getElementById("pf").value, to: document.getElementById("pt").value }, s.t("saved")); });

async function load() {
  try { take(await call()); draw(); } catch (e) {
    if (data) return;
    put(root, html`<div class="card alone"><p>${s.error(e)}</p>${e.code === "BAD_LINK" ? "" : html`<button type="button" class="btn" id="again">${s.t("retry")}</button>`}</div>`);
    document.getElementById("again")?.addEventListener("click", load);
  }
}
load();
document.addEventListener("visibilitychange", () => { if (!document.hidden && data && !busy) load(); });
