// Belvoid Tiffin: the rules of the book. Which meal is on, what it costs, who may change what, and until when.
// The server (api/_lib/tiffin.js), the owner's app, the customer's page and the demo all run this same file, so they
// can't disagree. It is pure: no network, no storage, no clock of its own.
//
// book = { shop, c: { id: customer }, feed: [] }
// Dates are "YYYY-MM-DD" in India time. A meal on a day is "YYYY-MM-DD" + B, L or D.

export const MEALS = ["B", "L", "D"];
export const FREE_CUSTOMERS = 15;
export const MAX_CUSTOMERS = 400;
const DAY = 864e5, IST = 5.5 * 36e5;

export class BookError extends Error {
  constructor(code, status = 400) { super(code); this.code = code; this.statusCode = status; }
}
const no = (code) => { throw new BookError(code); };

/* ------------------------------------------------------------------ dates */
export const today = (now) => new Date(now + IST).toISOString().slice(0, 10);
export const addDays = (d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * DAY).toISOString().slice(0, 10);
export const weekday = (d) => new Date(d + "T00:00:00Z").getUTCDay();
export const isDate = (d) => typeof d === "string" && /^20\d\d-\d\d-\d\d$/.test(d) && !Number.isNaN(Date.parse(d + "T00:00:00Z")) && addDays(d, 0) === d;
/** The same day n months later; the 31st becomes the last day of a shorter month. */
export function addMonths(d, n) {
  const [y, m, day] = d.split("-").map(Number);
  const last = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + n, Math.min(day, last))).toISOString().slice(0, 10);
}

/* --------------------------------------------------------------- the meals */
const latest = (list, d) => { let hit = null; for (const x of list || []) if (x.from <= d) hit = x; return hit; };
export const planOn = (cust, d) => latest(cust.plans, d) || cust.plans[0];

/** The kitchen cooks this meal on this day. */
export const isOpen = (shop, d, m) => Boolean(shop.meals[m]?.on) && !latest(shop.offs, d)?.days?.[m]?.includes(weekday(d)) && !shop.closed?.[d + m];
const weeklyOff = (shop, d, m) => !shop.meals[m]?.on || Boolean(latest(shop.offs, d)?.days?.[m]?.includes(weekday(d)));
export const pausedOn = (cust, d) => (cust.pauses || []).find((p) => p.from <= d && d <= p.to) || null;
export const isMember = (cust, d) => cust.start <= d && (!cust.end || d <= cust.end);
/** How many of this meal the customer's plan holds on this day, before any skip. */
export const usual = (cust, shop, d, m) => (isMember(cust, d) && !weeklyOff(shop, d, m) ? planOn(cust, d).q?.[m] || 0 : 0);
/** How many of this meal the customer really gets. */
export function meals(cust, shop, d, m) {
  if (!isMember(cust, d) || !isOpen(shop, d, m)) return 0;
  const set = cust.days?.[d + m];
  if (set) return set[0];
  return pausedOn(cust, d) ? 0 : usual(cust, shop, d, m);
}

/** The last moment a customer can change this meal. */
export const cutoff = (shop, d, m) => {
  const { before = 0, at = "09:00" } = shop.meals[m]?.cut || {};
  const [h, min] = at.split(":").map(Number);
  return Date.parse(addDays(d, -before) + "T00:00:00Z") + (h * 60 + min) * 6e4 - IST;
};
export const canChange = (shop, d, m, now) => now < cutoff(shop, d, m);

/** Totals for one day: how many of each meal, and who has which. */
export function kitchen(book, d) {
  const out = { total: {}, food: {}, rows: [] };
  for (const m of MEALS) { out.total[m] = 0; out.food[m] = {}; }
  for (const cust of Object.values(book.c)) {
    if (!isMember(cust, d)) continue;
    const row = { id: cust.id, q: {}, usual: {} };
    let any = false;
    for (const m of MEALS) {
      const q = row.q[m] = meals(cust, book.shop, d, m);
      row.usual[m] = isOpen(book.shop, d, m) ? usual(cust, book.shop, d, m) : 0;
      out.total[m] += q;
      if (q) out.food[m][cust.food || "veg"] = (out.food[m][cust.food || "veg"] || 0) + q;
      any ||= q > 0 || row.usual[m] > 0;
    }
    if (any) out.rows.push(row);
  }
  const key = (r) => `${(book.c[r.id].area || "\uffff").toLowerCase()} ${book.c[r.id].name.toLowerCase()}`;
  out.rows.sort((a, b) => key(a).localeCompare(key(b), undefined, { numeric: true }));
  return out;
}

/* --------------------------------------------------------------- the money */
const round = (n) => Math.round(n * 100) / 100;

/**
 * Everything owed and paid up to and including a day. A positive balance is money the customer owes.
 * Three kinds of plan:
 *   meal   pays for each meal received, at that meal's price
 *   month  pays a fixed price on the same date every month; each skipped meal takes `back` off, each extra adds `extra`
 *   pack   pays for a number of meals; the next pack starts when they run out
 * When a plan is changed part-way, the unused part of a month or pack is given back.
 */
export function account(cust, shop, upto) {
  const entries = [];
  const add = (d, k, a, more) => { if (a) entries.push({ d, k, a: round(a), ...more }); };
  let left = null, served = 0;
  const last = cust.end && cust.end < upto ? cust.end : upto;
  cust.plans.forEach((plan, i) => {
    const from = i === 0 ? cust.start : plan.from > cust.start ? plan.from : cust.start;
    const next = cust.plans[i + 1]?.from;
    if (next && next <= from) return;
    const stop = next && addDays(next, -1) < last ? addDays(next, -1) : last;
    const replaced = Boolean(next && next <= last);
    let cycle = 0, cycleStart = from, cycleEnd = plan.type === "month" ? addMonths(from, 1) : "", packLeft = 0;
    for (let d = from; d <= stop; d = addDays(d, 1)) {
      if (plan.type === "month") {
        while (cycle > 0 && d >= cycleEnd) { cycleStart = cycleEnd; cycleEnd = addMonths(from, ++cycle); add(d, "month", plan.price); }
        if (cycle === 0) { cycle = 1; add(d, "month", plan.price); }
      }
      for (const m of MEALS) {
        const q = meals(cust, shop, d, m), u = usual(cust, shop, d, m);
        served += q;
        if (plan.type === "meal") add(d, "meal", q * (plan.rate?.[m] || 0), { m, q });
        else if (plan.type === "month") {
          if (q < u) add(d, "back", -(u - q) * (plan.back || 0), { m, q: u - q });
          if (q > u) add(d, "extra", (q - u) * (plan.extra || 0), { m, q: q - u });
        } else for (let n = 0; n < q; n++) {
          if (!packLeft) { packLeft = plan.size; add(d, "pack", plan.price, { size: plan.size }); }
          packLeft--;
        }
      }
    }
    if (replaced && plan.type === "month" && from <= stop) {
      const days = (Date.parse(cycleEnd) - Date.parse(cycleStart)) / DAY, unused = (Date.parse(cycleEnd) - Date.parse(next)) / DAY;
      if (unused > 0) add(next, "unused", -Math.round(plan.price * unused / days));
    }
    if (replaced && plan.type === "pack" && packLeft) add(next, "unused", -Math.round(plan.price * packLeft / plan.size));
    if (!replaced && from <= last) left = plan.type === "pack" ? packLeft : null;
  });
  for (const p of cust.pays || []) if (p.date <= upto) entries.push({ d: p.date, k: "paid", a: -p.amt, how: p.how, id: p.id });
  entries.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
  const balance = round(entries.reduce((n, e) => n + e.a, cust.open || 0));
  return { entries, balance, left, served };
}

/** One month's bill: what was owed before, each kind of line added up, what was paid, what is owed now. */
export function bill(cust, shop, month, now) {
  const end = addDays(addMonths(month + "-01", 1), -1), t = today(now), upto = end < t ? end : t;
  const { entries, balance, left } = account(cust, shop, upto);
  const first = month + "-01";
  let before = cust.open || 0;
  const lines = new Map();
  for (const e of entries) {
    if (e.d < first) { before += e.a; continue; }
    const each = e.q ? round(e.a / e.q) : e.a;
    const key = [e.k, e.m || "", e.k === "meal" || e.k === "back" || e.k === "extra" || e.k === "pack" ? each : e.d].join("|");
    const x = lines.get(key) || { k: e.k, m: e.m, q: 0, a: 0, each, d: e.d, how: e.how, size: e.size };
    x.q += e.q || 1; x.a = round(x.a + e.a);
    lines.set(key, x);
  }
  return { month, upto, before: round(before), lines: [...lines.values()], balance, left };
}

/* --------------------------------------------------------- checking input */
const text = (v, max, code) => {
  const s = String(v ?? "").replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim();
  if (code && !s) no(code);
  return s.slice(0, max);
};
const money = (v, max = 100000) => { const n = Number(v || 0); if (!Number.isFinite(n) || n < 0 || n > max) no("BAD_AMOUNT"); return round(n); };
const count = (v, max) => { const n = Number(v || 0); if (!Number.isInteger(n) || n < 0 || n > max) no("BAD_COUNT"); return n; };
const date = (v) => (isDate(v) ? v : no("BAD_DATE"));
const mealOf = (v) => (MEALS.includes(v) ? v : no("BAD_MEAL"));
export function phoneOf(v) {
  const n = String(v ?? "").replace(/\D/g, "").replace(/^0+/, "");
  if (!n) return "";
  const ten = n.length === 12 && n.startsWith("91") ? n.slice(2) : n;
  return /^[6-9]\d{9}$/.test(ten) ? ten : no("BAD_PHONE");
}
const clock = (v) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(v) ? v : no("BAD_TIME"));
const perMeal = (v, f) => Object.fromEntries(MEALS.map((m) => [m, f(v?.[m])]));

function planFrom(p = {}) {
  const type = ["meal", "month", "pack"].includes(p.type) ? p.type : no("BAD_PLAN");
  const plan = { type, q: perMeal(p.q, (x) => count(x, 20)) };
  if (!MEALS.some((m) => plan.q[m])) no("NO_MEALS");
  if (type === "meal") plan.rate = perMeal(p.rate, money);
  if (type !== "meal") { plan.price = money(p.price); if (!plan.price) no("NO_PRICE"); }
  if (type === "month") { plan.back = money(p.back, 5000); plan.extra = money(p.extra, 5000); }
  if (type === "pack") { plan.size = count(p.size, 500); if (!plan.size) no("BAD_COUNT"); }
  if (type === "meal" && MEALS.some((m) => plan.q[m] && !plan.rate[m])) no("NO_PRICE");
  return plan;
}

/* ------------------------------------------------------------ a new book */
export const newShop = ({ name = "", lang = "hi", now, kitchenKey }) => ({
  name, phone: "", upi: "", lang, kitchen: kitchenKey, seen: now,
  meals: { B: { on: false, cut: { before: 1, at: "20:00" } }, L: { on: true, cut: { before: 0, at: "08:00" } }, D: { on: true, cut: { before: 0, at: "15:00" } } },
  offs: [], closed: {}, menu: {}
});
export const activeCount = (book, d) => Object.values(book.c).filter((x) => !x.end || x.end >= d).length;

/* -------------------------------------------------------------- the changes */
const find = (book, id) => (Object.hasOwn(book.c, String(id)) ? book.c[id] : no("NO_CUSTOMER"));
const stamp = (q, ctx) => [q, ctx.by, ctx.now];
/** Keep what the kitchen has already been told: meals past their cut-off stay as they are whatever happens to the pause. */
function freeze(cust, shop, ctx) {
  const t = today(ctx.now);
  for (const d of [t, addDays(t, 1), addDays(t, 2)]) for (const m of MEALS) {
    if (isOpen(shop, d, m) && isMember(cust, d) && !canChange(shop, d, m, ctx.now) && !cust.days[d + m]) cust.days[d + m] = stamp(meals(cust, shop, d, m), ctx);
  }
}
const tell = (book, cust, k, more, ctx) => {
  book.feed.unshift({ t: ctx.now, id: cust.id, k, ...more });
  book.feed.length = Math.min(book.feed.length, 60);
};
function addPause(cust, a, ctx) {
  const from = date(a.from), to = date(a.to);
  if (to < from || Date.parse(to) - Date.parse(from) > 120 * DAY) no("BAD_DATE");
  if (cust.pauses.some((p) => p.from <= to && from <= p.to)) no("PAUSED_ALREADY");
  if (cust.pauses.length > 60) cust.pauses.shift();
  // A fresh pause beats single days set earlier inside it.
  for (const k of Object.keys(cust.days)) if (k.slice(0, 10) >= from && k.slice(0, 10) <= to && k.slice(0, 10) > today(ctx.now)) delete cust.days[k];
  cust.pauses.push({ from, to, by: ctx.by, at: ctx.now });
  cust.pauses.sort((x, y) => (x.from < y.from ? -1 : 1));
}
function endPause(cust, a, ctx) {
  const i = cust.pauses.findIndex((p) => p.from === a.from);
  if (i < 0) no("NO_PAUSE");
  const p = cust.pauses[i], t = today(ctx.now);
  if (p.from >= t) cust.pauses.splice(i, 1);
  else if (p.to >= t) p.to = addDays(t, -1);
  else no("NO_PAUSE");
}

const OWNER = {
  "shop.save"(book, a, ctx) {
    const s = book.shop, t = today(ctx.now);
    s.name = text(a.name, 60, "NO_NAME");
    s.phone = phoneOf(a.phone);
    s.upi = text(a.upi, 80).toLowerCase();
    if (s.upi && !/^[a-z0-9._-]{2,60}@[a-z0-9.-]{2,30}$/.test(s.upi)) no("BAD_UPI");
    s.lang = a.lang === "en" ? "en" : "hi";
    for (const m of MEALS) {
      const x = a.meals?.[m] || {};
      s.meals[m] = { on: Boolean(x.on), cut: { before: x.cut?.before ? 1 : 0, at: clock(x.cut?.at) } };
    }
    if (!MEALS.some((m) => s.meals[m].on)) no("NO_MEALS");
    // The days off are kept with the date they start from, so an old bill doesn't change.
    const days = perMeal(a.off, (l) => [...new Set((Array.isArray(l) ? l : []).map((n) => count(n, 6)))].sort());
    const now = latest(s.offs, t);
    if (JSON.stringify(now?.days || perMeal({}, () => [])) !== JSON.stringify(days)) {
      // The first setting describes how the kitchen has always worked, so it covers the past. It can be put right on the day it was made.
      if (!now || now.at === t) { s.offs = s.offs.filter((x) => x !== now); s.offs.push({ from: now?.from || "2000-01-01", at: t, days }); }
      else s.offs = [...s.offs, { from: t, at: t, days }];
    }
  },
  "shop.close"(book, a, ctx) {
    const d = date(a.date), m = mealOf(a.meal);
    if (a.on) { book.shop.closed[d + m] = ctx.now; } else delete book.shop.closed[d + m];
    if (Object.keys(book.shop.closed).length > 800) no("TOO_MANY");
  },
  "shop.kitchen"(book, a, ctx) { book.shop.kitchen = ctx.rid(12); },
  "feed.seen"(book, a, ctx) { book.shop.seen = ctx.now; },
  "menu.save"(book, a, ctx) {
    const d = date(a.date), menu = {};
    for (const m of MEALS) { const s = text(a.menu?.[m], 160); if (s) menu[m] = s; }
    if (Object.keys(menu).length) book.shop.menu[d] = menu; else delete book.shop.menu[d];
    for (const k of Object.keys(book.shop.menu)) if (k < addDays(today(ctx.now), -14)) delete book.shop.menu[k];
  },
  "cust.save"(book, a, ctx) {
    const t = today(ctx.now), old = a.id ? find(book, a.id) : null, plan = planFrom(a.plan);
    if (!old && Object.keys(book.c).length >= MAX_CUSTOMERS) no("TOO_MANY");
    const start = date(a.start || t);
    if (start < addDays(t, -400) || start > addDays(t, 120)) no("BAD_DATE");
    const cust = old || { id: ctx.rid(5), key: ctx.rid(10), plans: [], days: {}, pauses: [], pays: [], claims: [] };
    const open = Number(a.open || 0);
    if (!Number.isFinite(open) || Math.abs(open) > 100000) no("BAD_AMOUNT");
    Object.assign(cust, {
      name: text(a.name, 60, "NO_NAME"), phone: phoneOf(a.phone), area: text(a.area, 40), note: text(a.note, 120),
      food: ["veg", "nonveg", "jain"].includes(a.food) ? a.food : "veg", start, open: round(open)
    });
    const same = (p) => { const { from, ...rest } = p; return JSON.stringify(rest) === JSON.stringify(plan); };
    const now = cust.plans.at(-1);
    if (!now) cust.plans = [{ from: start, ...plan }];
    else if (!same(now)) {
      if (a.planFrom === "start" || t <= start) cust.plans = [{ from: start, ...plan }];
      else cust.plans = [...cust.plans.filter((p) => p.from < t), { from: t, ...plan }].slice(-40);
    }
    if (cust.plans[0].from > start || cust.plans.length === 1) cust.plans[0].from = start;
    book.c[cust.id] = cust;
    ctx.touch.add(cust.id);
    return cust.id;
  },
  "cust.many"(book, a, ctx) {
    const list = Array.isArray(a.list) ? a.list : [];
    if (!list.length || list.length > 100) no("BAD_COUNT");
    return list.map((x) => {
      let phone = "";
      try { phone = phoneOf(x.phone); } catch { /* a landline or a foreign number: keep the name, leave the number out */ }
      return OWNER["cust.save"](book, { name: x.name, phone, plan: a.plan, start: a.start }, ctx);
    });
  },
  "cust.stop"(book, a, ctx) {
    const cust = find(book, a.id);
    if (a.end === null) delete cust.end;
    else { const d = date(a.end); if (d < addDays(cust.start, -1)) no("BAD_DATE"); cust.end = d; }
    ctx.touch.add(cust.id);
  },
  "cust.delete"(book, a, ctx) { const { id } = find(book, a.id); delete book.c[id]; book.feed = book.feed.filter((x) => x.id !== id); ctx.touch.add(id); },
  "cust.link"(book, a, ctx) { find(book, a.id).key = ctx.rid(10); ctx.touch.add(a.id); },
  "meal.set"(book, a, ctx) {
    const cust = find(book, a.id), d = date(a.date), m = mealOf(a.meal), q = count(a.q, 20), t = today(ctx.now);
    if (!isMember(cust, d) || d < addDays(t, -100) || d > addDays(t, 120)) no("BAD_DATE");
    const at = d + m;
    delete cust.days[at];
    if (meals(cust, book.shop, d, m) !== q) cust.days[at] = stamp(q, ctx);
    ctx.touch.add(cust.id);
  },
  "pause.add"(book, a, ctx) { const cust = find(book, a.id); addPause(cust, a, ctx); ctx.touch.add(cust.id); },
  "pause.end"(book, a, ctx) { const cust = find(book, a.id); endPause(cust, a, ctx); ctx.touch.add(cust.id); },
  "pay.add"(book, a, ctx) {
    const cust = find(book, a.id), amt = money(a.amt), t = today(ctx.now), d = date(a.date || t);
    if (!amt) no("BAD_AMOUNT");
    if (d > t || d < addDays(t, -400)) no("BAD_DATE");
    if (a.claim) cust.claims = cust.claims.filter((x) => x.id !== a.claim);
    cust.pays.push({ id: ctx.rid(6), amt, how: a.how === "cash" ? "cash" : "upi", date: d });
    ctx.touch.add(cust.id);
  },
  "pay.delete"(book, a, ctx) { const cust = find(book, a.id); cust.pays = cust.pays.filter((p) => p.id !== a.pay); ctx.touch.add(cust.id); },
  "claim.no"(book, a, ctx) { const cust = find(book, a.id); cust.claims = cust.claims.filter((x) => x.id !== a.claim); ctx.touch.add(cust.id); }
};
// What an owner can still do when the book has more customers than the free plan holds and nothing is paid.
const WHEN_LOCKED = new Set(["cust.stop", "cust.delete", "pay.add", "pay.delete", "claim.no", "feed.seen"]);

const CUSTOMER = {
  "my.meal"(book, cust, a, ctx) {
    const d = date(a.date), m = mealOf(a.meal), q = count(a.q, 20), shop = book.shop;
    if (d > addDays(today(ctx.now), 31)) no("BAD_DATE");
    if (!isMember(cust, d) || !isOpen(shop, d, m)) no("CLOSED");
    if (!canChange(shop, d, m, ctx.now)) no("TOO_LATE");
    const u = usual(cust, shop, d, m), was = meals(cust, shop, d, m);
    if (q > u + 3) no("BAD_COUNT");
    if (q === was) return;
    delete cust.days[d + m];
    if (meals(cust, shop, d, m) !== q) cust.days[d + m] = stamp(q, ctx);
    tell(book, cust, q > was ? (q > u ? "extra" : "back") : q ? "less" : "skip", { d, m, q }, ctx);
  },
  "my.pause"(book, cust, a, ctx) {
    const t = today(ctx.now);
    if (date(a.from) < t || a.from > addDays(t, 60) || Date.parse(date(a.to)) - Date.parse(a.from) > 90 * DAY) no("BAD_DATE");
    freeze(cust, book.shop, ctx);
    addPause(cust, a, ctx);
    tell(book, cust, "pause", { d: a.from, to: a.to }, ctx);
  },
  "my.resume"(book, cust, a, ctx) {
    freeze(cust, book.shop, ctx);
    endPause(cust, a, ctx);
    tell(book, cust, "resume", { d: today(ctx.now) }, ctx);
  },
  "my.paid"(book, cust, a, ctx) {
    const amt = money(a.amt);
    if (!amt) no("BAD_AMOUNT");
    cust.claims = [...cust.claims.filter((x) => x.amt !== amt), { id: ctx.rid(6), amt, at: ctx.now }].slice(-3);
    tell(book, cust, "paid", { amt }, ctx);
  }
};

/** Makes one change to the book, or throws a BookError and leaves it half-changed: work on a copy. ctx = { now, rid, touch, locked } */
export function ownerOp(book, op, args, ctx) {
  if (!Object.hasOwn(OWNER, op)) no("BAD_OP");
  if (ctx.locked && !WHEN_LOCKED.has(op)) no("LOCKED");
  return OWNER[op](book, args || {}, { ...ctx, by: "o" });
}
export function customerOp(book, id, op, args, ctx) {
  if (!Object.hasOwn(CUSTOMER, op)) no("BAD_OP");
  if (ctx.locked) no("LOCKED");
  ctx.touch.add(id);
  return CUSTOMER[op](book, find(book, id), args || {}, { ...ctx, by: "c" });
}

/** What a customer's page may show: their own card and the shop's public part, never another customer. */
export const customerView = (book, id) => {
  const { key, note, ...cust } = book.c[id], { name, phone, upi, lang, meals: ms, offs, closed, menu } = book.shop;
  return { shop: { name, phone, upi, lang, meals: ms, offs, closed, menu }, cust };
};
/** What the kitchen link shows: names, places and counts. No phone numbers and no money. */
export function kitchenView(book, now) {
  const t = today(now), day = (d) => {
    const k = kitchen(book, d);
    return { d, total: k.total, food: k.food, menu: book.shop.menu[d] || {}, rows: k.rows.map((r) => ({ q: r.q, off: MEALS.filter((m) => r.usual[m] && !r.q[m]), name: book.c[r.id].name, area: book.c[r.id].area, food: book.c[r.id].food, note: book.c[r.id].note })) };
  };
  return { name: book.shop.name, lang: book.shop.lang, on: MEALS.filter((m) => book.shop.meals[m].on), days: [day(t), day(addDays(t, 1))] };
}
