// The tiffin owner's app: /tiffin/app. Four screens (today, customers, money, settings) and a sheet on top of them.
// /tiffin/app#demo runs on a made-up book kept in memory. Every change goes through core.js, here and on the server.
import { MEALS, account, activeCount, addDays, addMonths, bill, canChange, cutoff, isMember, isOpen, kitchen, meals, ownerOp, pausedOn, planOn, today, usual } from "./core.js";
import { ApiError, api, billTable, billText, copy, html, put, raw, speak, store, toast, whatsapp } from "./ui.js";
import { demoBook } from "./demo.js";

const root = document.getElementById("app"), sheet = document.getElementById("sheet"), demo = location.hash === "#demo";
const FREE = 15, SITE = location.origin;
let book, plan, shopId, email = "", skew = 0, s = speak(store.get("lang") || (navigator.language?.startsWith("hi") ? "hi" : "en"));
let tab = "today", dayN = 0, find = "", open = null, stale = false, busy = false, month = null;
const now = () => Date.now() + skew, t = (k, v) => s.t(k, v), iso = () => today(now());
const rid = () => Math.random().toString(36).slice(2, 8);
document.documentElement.lang = s.lang;

/* ---------------------------------------------------------------- the book */
function take(d) {
  book = d.book; plan = d.plan; skew = d.now - Date.now(); shopId = d.id || shopId; email = d.email || email; stale = false; sums.clear();
  if (!demo) store.set("book", { book, plan, id: shopId, email });
}
async function load() {
  if (demo) { take({ book: demoBook(Date.now()), plan: { state: "trial", trialUntil: Date.now() + 30 * 864e5, active: 10, free: FREE, locked: false }, now: Date.now(), id: "demo" }); return draw(); }
  const kept = store.get("book");
  if (kept && !book) { try { book = kept.book; plan = kept.plan; shopId = kept.id; email = kept.email; stale = true; draw(); } catch { book = null; } }
  try { take(await api({ op: "book" })); draw(); } catch (e) {
    if (e.code === "SIGN_IN") { store.drop("book"); return location.replace("/tiffin/login"); }
    if (book) { stale = true; return draw(); }
    put(root, html`<div class="card alone"><p>${s.error(e)}</p><button type="button" class="btn" data-act="reload">${t("retry")}</button></div>`);
  }
}
/** Makes one change. The screen follows the server's answer, so what is shown is what was saved. */
async function change(op, args, { said, quiet } = {}) {
  if (busy) return false;
  busy = true; root.classList.add("busy");
  try {
    let result;
    if (demo) {
      const next = structuredClone(book);
      result = ownerOp(next, op, args, { now: now(), rid, touch: new Set() });
      take({ book: next, plan: { ...plan, active: activeCount(next, iso()) }, now: Date.now() });
    } else { const d = await api({ op: "do", do: op, args }); take(d); result = d.result; }
    if (!quiet) { draw(); if (open) drawSheet(); }
    if (said) toast(said);
    return result ?? true;
  } catch (e) {
    if (e.code === "SIGN_IN") { location.replace("/tiffin/login"); return false; }
    toast(s.error(e), true);
    return false;
  } finally { busy = false; root.classList.remove("busy"); }
}
const sums = new Map();
const acc = (c) => { if (!sums.has(c.id)) sums.set(c.id, account(c, book.shop, iso())); return sums.get(c.id); };
const people = () => Object.values(book.c).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
const linkOf = (c) => (demo ? `${SITE}/t#demo` : `${SITE}/t#${shopId}${c.id}${c.key}`);
const kitchenLink = () => (demo ? `${SITE}/k#demo` : `${SITE}/k#${shopId}${book.shop.kitchen}`);
const cs = () => speak(book.shop.lang); // words for messages to customers
const onMeals = () => MEALS.filter((m) => book.shop.meals[m].on);

/* ----------------------------------------------------------------- pieces */
const ICONS = {
  today: "M5 9h14v4H5zM5 13h14v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM7 9V7a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v2", people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.5 2.6-6 6-6s6 2.500 6 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3 2.800 3 5.500",
  money: "M6 4h12M6 9h12M6 4h4.500a4.500 4.500 0 0 1 0 9H6l8 7", more: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4"
};
const nav = () => html`<nav class="bar"><div>${["today", "people", "money", "more"].map((k) => html`<button type="button" data-act="tab" data-tab="${k}" aria-current="${tab === k ? "page" : "false"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k]}"/></svg>${t("t_" + k)}</button>`)}</div></nav>`;
const planLine = () => {
  if (demo) return html`<p class="demo">${t("demo_bar")} <a href="/tiffin/login">${t("demo_go")}</a></p>`;
  if (stale) return html`<p class="notice">${t("offline")}</p>`;
  const go = html` <a href="/tiffin/plan">${t("get_plan")}</a>`, day = (ms) => s.day(today(ms));
  if (plan.locked) return html`<p class="notice">${t("pl_locked", { active: plan.active, n: plan.free })}${go}</p>`;
  if (plan.state === "grace" && plan.active > plan.free && !plan.auto) return html`<p class="notice">${t("pl_grace", { date: day(plan.paidUntil) })}${go}</p>`;
  if (plan.state === "trial" && plan.active > plan.free && plan.trialUntil - now() < 7 * 864e5) return html`<p class="notice">${t("pl_trial", { date: day(plan.trialUntil), n: plan.free })}${go}</p>`;
  return "";
};
const dueWord = (n) => (Math.round(n) > 0 ? html`<em class="owes">${t("due", { amt: s.money(Math.round(n)) })}</em>` : Math.round(n) < 0 ? html`<em class="ahead">${t("adv", { amt: s.money(Math.round(n)) })}</em>` : html`<em class="quiet">${t("clear")}</em>`);
const planWord = (c) => {
  const p = planOn(c, iso()), what = MEALS.filter((m) => p.q[m]).map((m) => t(m) + (p.q[m] > 1 ? " ×" + p.q[m] : "")).join(" + ");
  return `${what}, ${p.type === "meal" ? "₹" + [...new Set(MEALS.filter((m) => p.q[m]).map((m) => p.rate[m]))].join("/") + " " + t("s_meal") : t("s_" + p.type, { price: s.money(p.price), size: p.size })}`;
};
const news = (f) => t("f_" + f.k, { date: f.d && s.near(f.d, now()), to: f.to && s.day(f.to), meal: f.m && t(f.m), q: f.q, amt: f.amt && s.money(f.amt) });

/* ---------------------------------------------------------------- screens */
const SCREENS = {
  today() {
    const { shop } = book, d = addDays(iso(), dayN), k = kitchen(book, d), on = onMeals(), fresh = book.feed.filter((f) => book.c[f.id]).slice(0, 8), menu = shop.menu[d] || {};
    if (!Object.keys(book.c).length) return html`<div class="card"><h2>${t("empty_h")}</h2><p class="quiet">${t("empty_t")}</p><button type="button" class="btn main" data-act="new">${t("add_one")}</button><button type="button" class="btn" data-act="many">${t("add_many")}</button></div>`;
    let area = null;
    return html`<div class="tabs">${["today", "tomorrow"].map((w, i) => html`<button type="button" data-act="day" data-n="${i}" aria-pressed="${dayN === i}">${t(w)}</button>`)}</div>
    <div class="counts">${on.map((m) => { const live = isOpen(shop, d, m); return html`<div class="count ${live ? "" : "shut"}"><span>${t(m)}</span><b>${k.total[m]}</b><small>${live ? Object.entries(k.food[m]).map(([f, n]) => `${t(f)} ${n}`).join(", ") : t("closed_day")}</small><small>${live ? (canChange(shop, d, m, now()) ? t("can_change", { when: s.moment(cutoff(shop, d, m), now()) }) : t("final")) : ""}</small></div>`; })}</div>
    ${fresh.length ? html`<section class="card"><h2>${t("what_new")}</h2><ul class="news">${fresh.map((f) => html`<li class="${f.t > shop.seen ? "new-dot" : ""}"><b>${book.c[f.id].name}</b> ${news(f)} <time>${s.moment(f.t, now())}</time></li>`)}</ul></section>` : ""}
    <section class="card"><h2>${t("menu")}</h2><form class="form" data-act="menu">${on.map((m) => html`<label>${t(m)}<input id="menu${m}" value="${menu[m]}" maxlength="160" placeholder="${t("menu_ph")}"></label>`)}
      <div class="pair"><button class="btn">${t("save")}</button><button type="button" class="btn" data-act="menu-share">${t("menu_share")}</button></div></form></section>
    <section class="card"><div class="row"><h2>${t("who_gets")}</h2></div><p class="quiet">${t("tap_row")}</p>
      <div class="heads" aria-hidden="true">${on.map((m) => html`<span>${t(m)}</span>`)}</div>
      <ul class="list">${k.rows.map((r) => { const c = book.c[r.id], head = c.area !== area ? html`<li class="area">${c.area || t("no_area")}</li>` : ""; area = c.area;
        return html`${head}<li><span><b>${c.name}</b>${c.note || c.food !== "veg" ? html`<small>${[c.food !== "veg" && t(c.food), c.note].filter(Boolean).join(", ")}</small>` : ""}</span>${on.map((m) => qButton(c, d, m))}</li>`; })}</ul>
      <button type="button" class="btn" data-act="list-share">${t("send_list")}</button></section>
    <section class="card">${on.map((m) => html`<p class="row"><span>${t(m)}${shop.closed[d + m] ? html`: <b>${t("closed_day")}</b>` : ""}</span><button type="button" class="btn small" data-act="shut" data-d="${d}" data-m="${m}" data-on="${shop.closed[d + m] ? "" : 1}">${shop.closed[d + m] ? t("open_it") : t("close_it", { meal: t(m) })}</button></p>`)}</section>`;
  },
  people() {
    const all = people(), d = iso(), q = find.trim().toLowerCase(), hit = (c) => !q || `${c.name} ${c.area} ${c.phone}`.toLowerCase().includes(q);
    const now_ = all.filter((c) => (!c.end || c.end >= d) && hit(c)), old = all.filter((c) => c.end && c.end < d && hit(c));
    const row = (c) => { const p = pausedOn(c, d); return html`<button type="button" class="person" data-act="open" data-id="${c.id}" data-k="p${c.id}"><span><b>${c.name}</b><small>${p ? t("away_now", { to: s.day(p.to) }) : [c.area, planWord(c)].filter(Boolean).join(" · ")}</small></span>${dueWord(acc(c).balance)}</button>`; };
    return html`<div class="card"><div class="pair"><button type="button" class="btn main" data-act="new">${t("add_one")}</button><button type="button" class="btn" data-act="many">${t("add_many")}</button></div>
      ${all.length ? html`<input id="find" type="search" aria-label="${t("search")}" placeholder="${t("search")}" value="${find}">` : ""}
      <div>${now_.map(row)}</div>${q && !now_.length && !old.length ? html`<p class="quiet">${t("nobody")}</p>` : ""}
      ${old.length ? html`<details><summary>${t("old_ones")} (${old.length})</summary>${old.map(row)}</details>` : ""}</div>`;
  },
  money() {
    const list = people().map((c) => ({ c, n: Math.round(acc(c).balance) })), owe = list.filter((x) => x.n > 0).sort((a, b) => b.n - a.n), m = iso().slice(0, 7);
    const got = people().flatMap((c) => c.pays).filter((p) => p.date.startsWith(m)).reduce((n, p) => n + p.amt, 0), claims = people().flatMap((c) => c.claims.map((x) => ({ c, x })));
    return html`<div class="sums"><div><p class="quiet">${t("all_due")}</p><p class="big">₹${s.money(owe.reduce((n, x) => n + x.n, 0))}</p></div><div><p class="quiet">${t("got_month")}</p><p class="big">₹${s.money(got)}</p></div></div>
    ${claims.length ? html`<section class="card"><h2>${t("confirm_h")}</h2><ul class="list">${claims.map(({ c, x }) => html`<li><span><b>${c.name}</b><small>₹${s.money(x.amt)}, ${s.moment(x.at, now())}</small></span><button type="button" class="btn small main" data-act="claim-yes" data-id="${c.id}" data-x="${x.id}" data-amt="${x.amt}">${t("confirm")}</button><button type="button" class="btn small" data-act="claim-no" data-id="${c.id}" data-x="${x.id}">${t("not_got")}</button></li>`)}</ul></section>` : ""}
    <section class="card"><h2>${t("who_owes")}</h2>${owe.length ? html`<ul class="list">${owe.map(({ c, n }) => html`<li><button type="button" class="person" style="border:0;padding:0" data-act="open" data-id="${c.id}"><span><b>${c.name}</b><small class="owes">${t("due", { amt: s.money(n) })}</small></span></button><a class="btn small" target="_blank" rel="noopener" href="${remind(c, n)}">${t("remind")}</a><button type="button" class="btn small main" data-act="pay" data-id="${c.id}" aria-label="${t("got_money")}, ${c.name}">${t("confirm")}</button></li>`)}</ul>` : html`<p class="quiet">${t("nobody_owes")}</p>`}</section>`;
  },
  more() {
    const { shop } = book, day = (ms) => s.long(today(ms));
    return html`<section class="card"><h2>${t("shop")}</h2>${shopForm()}</section>
    <section class="card"><h2>${t("kitchen_h")}</h2><p class="quiet">${t("kitchen_t")}</p><div class="pair"><a class="btn" target="_blank" rel="noopener" href="${whatsapp("", cs().t("kitchen_msg", { shop: shop.name, url: kitchenLink() }))}">${t("menu_share")}</a><a class="btn" target="_blank" href="${kitchenLink()}">${t("open_list")}</a></div>
      <p class="quiet">${t("new_link_h")}</p><button type="button" class="btn" data-act="kitchen-new">${t("new_link")}</button></section>
    ${demo ? "" : html`<section class="card"><h2>${t("plan_h")}</h2><p>${plan.auto ? t("pl_auto") + " " : ""}${plan.state === "paid" ? t("pl_paid", { date: day(plan.paidUntil) }) : plan.state === "trial" ? t("pl_trial", { date: day(plan.trialUntil), n: plan.free }) : plan.locked ? t("pl_locked", { active: plan.active, n: plan.free }) : t("pl_free", { active: plan.active, n: plan.free })}</p><a class="btn" href="/tiffin/plan">${t("see_plan")}</a></section>`}
    <section class="card"><h2>${t("app_lang")}</h2><button type="button" class="btn" data-act="lang">${t("other_lang")}</button></section>
    <section class="card"><h2>${t("data_h")}</h2>${email ? html`<p class="quiet">${email}</p>` : ""}<button type="button" class="btn" data-act="csv">${t("csv")}</button><a class="btn" href="/tiffin/help">${t("help")}</a>${demo ? "" : html`<button type="button" class="btn" data-act="logout">${t("logout")}</button><button type="button" class="btn danger" data-act="erase">${t("erase")}</button>`}</section>`;
  }
};
const qButton = (c, d, m) => {
  const q = meals(c, book.shop, d, m), u = usual(c, book.shop, d, m), live = isOpen(book.shop, d, m) && isMember(c, d);
  return html`<button type="button" class="q ${q ? "" : u ? "no" : "idle"}" data-act="q" data-id="${c.id}" data-d="${d}" data-m="${m}" data-k="q${c.id}${d}${m}" ${live ? "" : "disabled"} aria-label="${c.name}, ${t(m)}, ${s.day(d)}: ${q}">${live ? q : "–"}</button>`;
};
const remind = (c, n) => { const w = cs(); return whatsapp(c.phone, w.t("remind_msg", { name: c.name, shop: book.shop.name, date: w.day(iso()), amt: w.money(n), url: linkOf(c) })); };

function shopForm(first) {
  const { shop } = book, off = shop.offs.at(-1)?.days || {}, week = [1, 2, 3, 4, 5, 6, 0];
  const mealBox = (m) => { const x = shop.meals[m]; return html`<div class="meal-set"><label><input type="checkbox" name="on${m}" ${x.on ? "checked" : ""}>${t(m)}</label>
    <div><small class="quiet">${t("cut_h")}</small><div class="pair"><select name="before${m}" aria-label="${t(m)}, ${t("cut_h")}"><option value="0">${t("same_day")}</option><option value="1" ${x.cut.before ? "selected" : ""}>${t("day_before")}</option></select><input type="time" name="at${m}" value="${x.cut.at}" required aria-label="${t(m)}, ${t("cut_h")}"></div></div>
    <div><small class="quiet">${t("off_h")}</small><div class="pick days7" role="group" aria-label="${t(m)}, ${t("off_h")}">${week.map((n) => html`<label><input type="checkbox" name="off${m}" value="${n}" ${off[m]?.includes(n) ? "checked" : ""}>${s.wk(addDays("2026-01-04", n))}</label>`)}</div></div></div>`; };
  const rules = html`<fieldset><legend>${t("you_make")}</legend>${MEALS.map(mealBox)}</fieldset>
    <fieldset><legend>${t("page_lang")}</legend><div class="pick">${[["hi", "हिन्दी"], ["en", "English"]].map(([v, w]) => html`<label><input type="radio" name="lang" value="${v}" ${shop.lang === v ? "checked" : ""}>${w}</label>`)}</div></fieldset>`;
  return html`<form class="form" data-act="shop"><label>${t("shop_name")}<input name="name" required maxlength="60" value="${shop.name}" autocomplete="organization"></label>
    <label>${t("shop_phone")}<input name="phone" type="tel" inputmode="numeric" value="${shop.phone}" autocomplete="tel-national" ${first ? "required" : ""}></label>
    <label>${t("shop_upi")}<input name="upi" value="${shop.upi}" autocapitalize="none" spellcheck="false" inputmode="email"><small>${t("upi_h")}</small></label>
    ${first ? html`<details><summary>${t("you_make")}</summary><div class="form">${rules}</div></details>` : rules}<button class="btn main">${t(first ? "first_go" : "save")}</button></form>`;
}

function draw() {
  if (!book.shop.name) return put(root, html`<div class="my-top"><h1>${t("first_h")}</h1><button type="button" class="chip" data-act="lang">${t("other_lang")}</button></div><p class="quiet">${t("first_t")}</p><section class="card">${shopForm(true)}</section>`);
  put(root, html`${planLine()}<header class="my-top"><div><p class="shop">${book.shop.name}</p><h1>${tab === "today" ? s.long(addDays(iso(), dayN)) : t("t_" + tab)}</h1></div></header>${SCREENS[tab]()}${nav()}`);
  root.classList.add("owner");
}

/* ----------------------------------------------------------------- sheets */
const top = (title) => html`<div class="sheet-top"><h2 id="sheet-h">${title}</h2><button type="button" class="chip" data-act="shut-sheet">${t("close")}</button></div>`;
function show(what) { open = what; month = null; drawSheet(); if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0; }
function hide() { open = null; sheet.close(); }
sheet.addEventListener("close", () => { open = null; });
sheet.addEventListener("click", (e) => { if (e.target === sheet) hide(); });

const planFields = (p, isNew) => {
  const on = MEALS.filter((m) => book.shop.meals[m].on || p.q[m]);
  return html`<fieldset data-plan="${p.type}"><legend>${t("plan")}</legend><div class="pick">${["meal", "month", "pack"].map((k) => html`<label><input type="radio" name="type" value="${k}" ${p.type === k ? "checked" : ""}>${t("p_" + k)}</label>`)}</div>
    ${["meal", "month", "pack"].map((k) => html`<p class="quiet" data-for="${k}" ${p.type === k ? "" : "hidden"}>${t(`p_${k}_h`)}</p>`)}
    ${on.map((m) => html`<div class="meal-row"><b>${t(m)}</b><label><small>${t("how_many")}</small><input type="number" name="q${m}" min="0" max="20" inputmode="numeric" value="${p.q[m] ?? 0}"></label><label data-for="meal" ${p.type === "meal" ? "" : "hidden"}><small>${t("rate")}</small><input type="number" name="rate${m}" min="0" step="0.5" inputmode="decimal" value="${p.rate?.[m] || ""}"></label></div>`)}
    <div class="two"><label data-for="month pack" ${p.type === "meal" ? "hidden" : ""}>${t("price")}<input type="number" name="price" min="0" step="1" inputmode="numeric" value="${p.price || ""}"></label><label data-for="pack" ${p.type === "pack" ? "" : "hidden"}>${t("size")}<input type="number" name="size" min="1" max="500" inputmode="numeric" value="${p.size || ""}"></label>
      <label data-for="month" ${p.type === "month" ? "" : "hidden"}>${t("back")}<input type="number" name="back" min="0" step="1" inputmode="numeric" value="${p.back || ""}"></label><label data-for="month" ${p.type === "month" ? "" : "hidden"}>${t("extra")}<input type="number" name="extra" min="0" step="1" inputmode="numeric" value="${p.extra || ""}"></label></div>
    ${isNew ? "" : html`<label>${t("plan_from")}<select name="planFrom"><option value="today">${t("from_today")}</option><option value="start">${t("from_start")}</option></select></label>`}</fieldset>`;
};
const usualPlan = () => { // the plan of the customer added last: most of a mess is on the same one
  const last = store.get(demo ? "x" : "plan");
  return last || { type: "meal", q: Object.fromEntries(MEALS.map((m) => [m, m !== "B" && book.shop.meals[m].on ? 1 : 0])), rate: {} };
};
const SHEETS = {
  form({ id }) {
    const c = id ? book.c[id] : null, p = c ? c.plans.at(-1) : usualPlan();
    return html`${top(t(c ? "edit" : "add_one"))}<form class="form" data-act="cust" data-id="${id}"><label>${t("name")}<input name="name" required maxlength="60" value="${c?.name}" autocomplete="off"></label>
    <label>${t("phone")}<input name="phone" type="tel" inputmode="numeric" value="${c?.phone}" autocomplete="off"></label>
    ${planFields(p, !c)}
    <label>${t("area")}<input name="area" maxlength="40" value="${c?.area}" list="areas"><datalist id="areas">${[...new Set(people().map((x) => x.area).filter(Boolean))].map((a) => html`<option value="${a}">`)}</datalist></label>
    <fieldset><legend>${t("food")}</legend><div class="pick">${["veg", "nonveg", "jain"].map((k) => html`<label><input type="radio" name="food" value="${k}" ${(c?.food || "veg") === k ? "checked" : ""}>${t(k)}</label>`)}</div></fieldset>
    <label>${t("note")}<input name="note" maxlength="120" value="${c?.note}" placeholder="${t("note_ph")}"></label>
    <div class="two"><label>${t("start")}<input type="date" name="start" required value="${c?.start || iso()}" min="${addDays(iso(), -399)}" max="${addDays(iso(), 119)}"></label><label>${t("open")}<input type="number" name="open" step="1" value="${c?.open || ""}"></label></div><p class="quiet">${t("open_h")}</p>
    <button class="btn main">${t("save")}</button></form>`;
  },
  many() {
    const pick = "contacts" in navigator && "select" in navigator.contacts;
    return html`${top(t("add_many"))}<form class="form" data-act="many-save">${pick ? html`<button type="button" class="btn" data-act="contacts">${t("contacts")}</button>` : ""}
    <label>${t("paste_h")}<textarea id="paste" required placeholder="${t("paste_ph")}"></textarea></label>${planFields(usualPlan(), true)}<p class="quiet">${t("same_plan")}</p>
    <label>${t("start")}<input type="date" name="start" required value="${iso()}" min="${addDays(iso(), -399)}" max="${addDays(iso(), 119)}"></label><button class="btn main">${t("add")}</button></form>`;
  },
  pay({ id }) {
    const c = book.c[id], n = Math.round(acc(c).balance);
    return html`${top(c.name)}<form class="form" data-act="pay-save" data-id="${id}"><label>${t("amt")}<input name="amt" type="number" min="1" step="0.01" inputmode="decimal" required value="${n > 0 ? n : ""}"></label>
    <fieldset><legend>${t("how")}</legend><div class="pick"><label><input type="radio" name="how" value="upi" checked>UPI</label><label><input type="radio" name="how" value="cash">${t("cash")}</label></div></fieldset>
    <label>${t("date")}<input type="date" name="date" required value="${iso()}" max="${iso()}"></label><button class="btn main">${t("save")}</button></form>`;
  },
  person({ id }) {
    const c = book.c[id]; if (!c) return "";
    const a = acc(c), d0 = iso(), days = Array.from({ length: 7 }, (_, i) => addDays(d0, i)), on = onMeals(), m = month || d0.slice(0, 7), b = bill(c, book.shop, m, now()), w = cs();
    const stopped = c.end && c.end < d0, paus = c.pauses.filter((p) => p.to >= d0);
    const billMsg = `${book.shop.name}\n${c.name}, ${w.t("bill_of", { month: w.month(m) })}\n\n${billText(bill(c, book.shop, m, now()), w)}\n\n${linkOf(c)}`;
    return html`${top(c.name)}<p class="quiet">${[c.area, planWord(c), c.food !== "veg" && t(c.food), c.note].filter(Boolean).join(" · ")}</p>
    <section class="card"><div class="money"><p class="big">${dueWord(a.balance)}</p>${a.left != null ? html`<p class="chip still">${t("left", { n: a.left })}</p>` : ""}</div>
      <div class="pair"><button type="button" class="btn main" data-act="pay" data-id="${id}">${t("got_money")}</button><button type="button" class="btn" data-act="edit" data-id="${id}">${t("edit")}</button></div>
      <a class="btn" target="_blank" rel="noopener" href="${whatsapp(c.phone, w.t("link_msg", { name: c.name, shop: book.shop.name, url: linkOf(c) }))}">${t("send_link")}</a><p class="quiet">${t("link_h")}</p>
      <div class="pair"><button type="button" class="btn small" data-act="copy-link" data-id="${id}">${t("copy")}</button>${c.phone ? html`<a class="btn small" href="tel:+91${c.phone}">${t("call")}</a>` : ""}</div></section>
    ${stopped ? "" : html`<section class="card"><h2>${t("next_days")}</h2><div class="week"><table><thead><tr><td></td>${days.map((d) => html`<th scope="col">${s.wk(d)}<br>${Number(d.slice(8))}</th>`)}</tr></thead><tbody>${on.map((x) => html`<tr><th scope="row">${t(x)}</th>${days.map((d) => html`<td>${qButton(c, d, x)}</td>`)}</tr>`)}</tbody></table></div>
      ${paus.map((p) => html`<p class="notice row"><span>${t("paused", { from: s.day(p.from), to: s.day(p.to) })}</span><button type="button" class="btn small" data-act="resume" data-id="${id}" data-from="${p.from}">${t("resume")}</button></p>`)}
      <form class="two" data-act="pause" data-id="${id}"><label>${t("from")}<input type="date" name="from" required value="${addDays(d0, 1)}"></label><label>${t("to")}<input type="date" name="to" required value="${addDays(d0, 3)}"></label><button class="btn">${t("pause")}</button></form></section>`}
    <section class="card"><div class="row month" style="border:0;padding:0;margin:0"><button type="button" class="arrow" data-act="month" data-n="-1" aria-label="←" ${m > c.start.slice(0, 7) ? "" : "disabled"}>←</button><h2>${t("bill_of", { month: s.month(m) })}</h2><button type="button" class="arrow" data-act="month" data-n="1" aria-label="→" ${m < d0.slice(0, 7) ? "" : "disabled"}>→</button></div>${billTable(b, s)}
      <a class="btn" target="_blank" rel="noopener" href="${whatsapp(c.phone, billMsg)}">${t("send_bill")}</a></section>
    <section class="card"><h2>${t("pays")}</h2>${c.pays.length ? html`<ul class="list">${[...c.pays].sort((x, y) => (x.date < y.date ? 1 : -1)).slice(0, 24).map((p) => html`<li><span><b>₹${s.money(p.amt)}</b><small>${s.day(p.date)}, ${t(p.how)}</small></span><button type="button" class="btn small" data-act="pay-del" data-id="${id}" data-x="${p.id}">${t("remove")}</button></li>`)}</ul>` : html`<p class="quiet">${t("no_pays")}</p>`}</section>
    <section class="card">${stopped || c.end ? html`<button type="button" class="btn" data-act="restart" data-id="${id}">${t("restart")}</button>` : html`<p class="quiet">${t("stop_h")}</p><button type="button" class="btn" data-act="stop" data-id="${id}">${t("stop")}</button>`}
      <p class="quiet">${t("new_link_h")}</p><button type="button" class="btn" data-act="new-link" data-id="${id}">${t("new_link")}</button><button type="button" class="btn danger" data-act="ask-del" data-id="${id}">${t("del")}</button></section>`;
  },
  del: ({ id }) => html`${top(t("del"))}<div class="form"><p>${t("del_h", { name: book.c[id].name })}</p><div class="pair"><button type="button" class="btn" data-act="open" data-id="${id}">${t("cancel")}</button><button type="button" class="btn danger" data-act="del" data-id="${id}">${t("del")}</button></div></div>`,
  erase: () => html`${top(t("erase"))}<form class="form" data-act="erase-do"><label>${t("erase_h", { name: book.shop.name })}<input name="name" required autocomplete="off"></label><button class="btn danger">${t("erase")}</button></form>`
};
const drawSheet = () => { const at = sheet.scrollTop; put(sheet, html`<div class="sheet">${SHEETS[open.kind](open)}</div>`); sheet.setAttribute("aria-labelledby", "sheet-h"); sheet.scrollTop = at; };

/* ----------------------------------------------------------------- actions */
const readPlan = (f) => ({ type: f.type.value, q: Object.fromEntries(MEALS.map((m) => [m, Number(f["q" + m]?.value || 0)])), rate: Object.fromEntries(MEALS.map((m) => [m, Number(f["rate" + m]?.value || 0)])), price: f.price.value, size: f.size.value, back: f.back.value, extra: f.extra.value });
const keepPlan = (p) => { if (!demo) store.set("plan", p); };
function csv() {
  const cell = (v) => { const x = String(v ?? ""); return `"${(/^[=+\-@\t]/.test(x) && Number.isNaN(Number(x)) ? "'" + x : x).replace(/"/g, '""')}"`; };
  const rows = [["Name", "Phone", "Area", "Food", "Start", "Stopped", "Date", "Entry", "Meal", "Count", "Amount", "Balance today"]];
  for (const c of people()) {
    const a = acc(c), base = [c.name, c.phone, c.area, c.food, c.start, c.end || ""];
    rows.push([...base, c.start, "opening balance", "", "", c.open || 0, a.balance]);
    for (const e of a.entries) rows.push([...base, e.d, { meal: "meal", month: "monthly price", pack: "new card", back: "skipped", extra: "extra meal", unused: "unused part of old plan", paid: `payment (${e.how})` }[e.k], { B: "breakfast", L: "lunch", D: "dinner" }[e.m] || "", e.q || "", e.a, ""]);
  }
  const url = URL.createObjectURL(new Blob(["\ufeff" + rows.map((r) => r.map(cell).join(",")).join("\r\n")], { type: "text/csv" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `tiffin-${iso()}.csv` });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
}
const openWhatsapp = (text) => window.open(whatsapp("", text), "_blank", "noopener");
const menuArgs = () => ({ date: addDays(iso(), dayN), menu: Object.fromEntries(onMeals().map((m) => [m, document.getElementById("menu" + m).value])) });

const ACT = {
  reload: load,
  tab(x) { tab = x.dataset.tab; if (tab !== "today" && book.feed[0]?.t > book.shop.seen && !stale) change("feed.seen", {}, { quiet: true }); draw(); scrollTo(0, 0); },
  day(x) { dayN = Number(x.dataset.n); draw(); },
  lang() { s = speak(s.lang === "hi" ? "en" : "hi"); store.set("lang", s.lang); document.documentElement.lang = s.lang; draw(); },
  q(x) { const { id, d, m } = x.dataset, c = book.c[id], q = meals(c, book.shop, d, m), u = usual(c, book.shop, d, m) || 1; return change("meal.set", { id, date: d, meal: m, q: q === 0 ? u : q === u ? u + 1 : 0 }); },
  shut: (x) => change("shop.close", { date: x.dataset.d, meal: x.dataset.m, on: Boolean(x.dataset.on) }),
  new: () => show({ kind: "form" }), many: () => show({ kind: "many" }), edit: (x) => show({ kind: "form", id: x.dataset.id }), pay: (x) => show({ kind: "pay", id: x.dataset.id }),
  open: (x) => show({ kind: "person", id: x.dataset.id }), "shut-sheet": hide, "ask-del": (x) => show({ kind: "del", id: x.dataset.id }), erase: () => show({ kind: "erase" }),
  async del(x) { const { id } = x.dataset; hide(); await change("cust.delete", { id }); },
  "menu-share"() {
    const a = menuArgs(), w = cs(), lines = onMeals().filter((m) => a.menu[m].trim()).map((m) => `${w.t(m)}: ${a.menu[m].trim()}`);
    if (!lines.length) return document.getElementById("menu" + onMeals()[0]).focus();
    openWhatsapp(`*${w.t("menu_head", { shop: book.shop.name, date: w.long(a.date) })}*\n${lines.join("\n")}`); // before the save: a browser only opens a window straight from the tap
    return change("menu.save", a);
  },
  "list-share"() {
    const d = addDays(iso(), dayN), k = kitchen(book, d), on = onMeals(), out = [`*${book.shop.name}, ${s.long(d)}*`, on.map((m) => `${t(m)}: ${k.total[m]}`).join(", ")];
    let area = null;
    for (const r of k.rows) { const c = book.c[r.id]; if (c.area !== area) { area = c.area; out.push(`\n*${area || t("no_area")}*`); } out.push(`${c.name}: ${on.filter((m) => r.usual[m] || r.q[m]).map((m) => `${t(m)} ${r.q[m] || "✗"}`).join(", ")}${c.food !== "veg" ? ` (${t(c.food)})` : ""}${c.note ? ` [${c.note}]` : ""}`); }
    openWhatsapp(out.join("\n"));
  },
  "claim-yes": (x) => change("pay.add", { id: x.dataset.id, amt: x.dataset.amt, how: "upi", claim: x.dataset.x }, { said: t("saved") }),
  "claim-no": (x) => change("claim.no", { id: x.dataset.id, claim: x.dataset.x }),
  "pay-del": (x) => change("pay.delete", { id: x.dataset.id, pay: x.dataset.x }),
  resume: (x) => change("pause.end", { id: x.dataset.id, from: x.dataset.from }),
  stop: (x) => change("cust.stop", { id: x.dataset.id, end: iso() }, { said: t("saved") }), restart: (x) => change("cust.stop", { id: x.dataset.id, end: null }, { said: t("saved") }),
  "new-link": (x) => change("cust.link", { id: x.dataset.id }, { said: t("done") }), "kitchen-new": () => change("shop.kitchen", {}, { said: t("done") }),
  "copy-link": (x) => copy(linkOf(book.c[x.dataset.id]), s),
  month(x) { month = addMonths((month || iso().slice(0, 7)) + "-01", Number(x.dataset.n)).slice(0, 7); drawSheet(); },
  async contacts() {
    const got = await navigator.contacts.select(["name", "tel"], { multiple: true }).catch(() => []), box = document.getElementById("paste");
    const lines = got.map((c) => `${(c.name?.[0] || "").replace(/,/g, " ")}, ${(c.tel?.[0] || "").replace(/\s/g, "")}`);
    box.value = [box.value.trim(), ...lines].filter(Boolean).join("\n");
  },
  csv,
  async logout() { try { await api({ op: "logout" }); } catch { return toast(s.error(new ApiError("NET")), true); } store.drop("book"); store.drop("plan"); location.replace("/tiffin"); }
};
const SUBMIT = {
  menu: () => change("menu.save", menuArgs(), { said: t("saved") }),
  async shop(f) {
    const first = !book.shop.name, box = (m) => [...f.querySelectorAll(`[name="off${m}"]:checked`)].map((x) => Number(x.value));
    const ok = await change("shop.save", { name: f.name.value, phone: f.phone.value, upi: f.upi.value, lang: f.lang.value, off: Object.fromEntries(MEALS.map((m) => [m, box(m)])), meals: Object.fromEntries(MEALS.map((m) => [m, { on: f["on" + m].checked, cut: { before: Number(f["before" + m].value), at: f["at" + m].value } }])) }, { said: t("saved") });
    if (ok && first) scrollTo(0, 0);
  },
  async cust(f) {
    const p = readPlan(f), id = f.dataset.id || undefined;
    const got = await change("cust.save", { id, name: f.name.value, phone: f.phone.value, area: f.area.value, food: f.food.value, note: f.note.value, start: f.start.value, open: f.open.value, plan: p, planFrom: f.planFrom?.value }, { quiet: true });
    if (!got) return;
    keepPlan(p); draw(); show({ kind: "person", id: id || got }); toast(t("saved"));
  },
  async "many-save"(f) {
    const p = readPlan(f), list = document.getElementById("paste").value.split("\n").map((l) => { const n = l.match(/[+\d][\d\s-]{8,}\d/)?.[0] || ""; return { name: l.replace(n, "").replace(/[,;:\t-]+\s*$|^\s*\d+[.)]\s*/g, "").trim(), phone: n }; }).filter((x) => x.name);
    if (await change("cust.many", { list, plan: p, start: f.start.value }, { quiet: true })) { keepPlan(p); hide(); tab = "people"; draw(); toast(t("saved")); }
  },
  async "pay-save"(f) { if (await change("pay.add", { id: f.dataset.id, amt: f.amt.value, how: f.how.value, date: f.date.value }, { quiet: true })) { hide(); draw(); toast(t("saved")); } },
  pause: (f) => change("pause.add", { id: f.dataset.id, from: f.from.value, to: f.to.value }, { said: t("saved") }),
  async "erase-do"(f) { try { await api({ op: "erase", name: f.name.value }); store.drop("book"); store.drop("plan"); location.replace("/tiffin"); } catch (e) { toast(s.error(e), true); } }
};
document.addEventListener("click", (e) => {
  const x = e.target.closest("[data-act]");
  if (x && x.tagName !== "FORM" && !(e.target.closest("form") && x.type === "submit")) ACT[x.dataset.act]?.(x);
});
document.addEventListener("submit", (e) => { e.preventDefault(); SUBMIT[e.target.dataset.act]?.(e.target); });
document.addEventListener("input", (e) => {
  if (e.target.id === "find") { find = e.target.value; draw(); }
  if (e.target.name === "type") for (const x of e.target.form.querySelectorAll("[data-for]")) x.hidden = !x.dataset.for.split(" ").includes(e.target.value);
});
document.addEventListener("visibilitychange", () => { if (!document.hidden && book && !demo && !busy && !open && !document.activeElement?.matches("input, textarea, select")) load(); });
load();
