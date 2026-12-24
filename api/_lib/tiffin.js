/**
 * Belvoid Tiffin: POST /api/tiffin (vercel.json rewrites it to /api/export-payment?action=tiffin).
 *
 *   { op: "login", token }              Google sign-in (Firebase ID token) -> session cookie, book made on first use
 *   { op: "logout" }
 *   { op: "book" }                      the owner's whole book and plan
 *   { op: "do", do, args }              one owner change (guard/tiffin/core.js, ownerOp)
 *   { op: "order", plan }               Razorpay order for 1 month or 1 year
 *   { op: "auto" }                      Razorpay subscription, every month
 *   { op: "verify", ... }               checkout result
 *   { op: "stop" }                      turn monthly auto-pay off
 *   { op: "erase", name }               delete the book and everything in it
 *   { op: "my", token }                 a customer's own page (secret link)
 *   { op: "my-do", token, do, args }    one customer change (customerOp)
 *   { op: "kitchen", token }            today's and tomorrow's list, no phone numbers or money (secret link)
 *
 * Storage: one Firestore document per shop, tiffin_shops/{id}. Each customer is a JSON string in the map `c`, so a
 * page costs one read, a change writes only that customer, and Firestore's 40,000-index limit is never near.
 * tiffin_owners/{uid} points to the shop. firestore.rules has no rule for either, so browsers can't reach them.
 *
 * Paying: `paidUntil` is the only thing that matters. It is moved forward by what Razorpay itself reports when a
 * payment is verified, and read back from Razorpay again when an auto-pay month is about to run out, so nothing here
 * depends on a webhook arriving.
 * Env: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, FIREBASE_SERVICE_ACCOUNT. TIFFIN_SALES_PAUSED=1 stops new payments.
 */
import crypto from "node:crypto";
import { isForeignPage } from "./cors.js";
import { enforceRateLimit, safeEqual } from "./security.js";
import { getAdminDb, getAdminAuth } from "./firebase-admin.js";
import { TIFFIN_PLANS, TIFFIN_PRODUCT, TRIAL_DAYS, GRACE_DAYS } from "./tiffin-plans.js";
import { BookError, FREE_CUSTOMERS, activeCount, customerOp, customerView, kitchenView, newShop, ownerOp, today } from "../../guard/tiffin/core.js";

const DAY = 864e5, SESSION_DAYS = 180, COOKIE = "bt";
const fail = (status, code, message = code) => Object.assign(new Error(message), { statusCode: status, code });
const hmac = (secret, data) => crypto.createHmac("sha256", secret).update(data).digest("hex");
const ABC = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const randomId = (n) => Array.from({ length: n }, () => ABC[crypto.randomInt(ABC.length)]).join("");

/* ---------------------------------------------------------------- session */
const sessionSecret = (keySecret) => hmac(keySecret, "belvoid-tiffin-session-v1");
export function signSession(keySecret, uid, shop, now) {
  const body = Buffer.from(JSON.stringify({ u: uid, s: shop, e: now + SESSION_DAYS * DAY })).toString("base64url");
  return `${body}.${hmac(sessionSecret(keySecret), body)}`;
}
export function readSession(keySecret, req, now) {
  const raw = String(req.headers?.cookie || "").split(/;\s*/).find((x) => x.startsWith(COOKIE + "="))?.slice(COOKIE.length + 1);
  const [body, sig, extra] = String(raw || "").slice(0, 800).split(".");
  if (!body || !sig || extra !== undefined || !safeEqual(sig, hmac(sessionSecret(keySecret), body))) return null;
  try { const d = JSON.parse(Buffer.from(body, "base64url").toString("utf8")); return d.e > now ? { uid: d.u, shop: d.s } : null; } catch { return null; }
}
const cookie = (value, days) => `${COOKIE}=${value}; Path=/api/tiffin; Max-Age=${days * 86400}; HttpOnly; Secure; SameSite=Lax`;

/* ------------------------------------------------------------------- book */
export const readBook = (data) => ({
  shop: JSON.parse(data.info), feed: JSON.parse(data.feed || "[]"),
  c: Object.fromEntries(Object.entries(data.c || {}).map(([id, s]) => [id, JSON.parse(s)]))
});
/** What the shop may do today. */
export function planState(data, book, now) {
  const paid = Number(data.paidUntil) || 0, trial = Number(data.trialUntil) || 0, active = activeCount(book, today(now));
  const state = paid > now ? "paid" : trial > now ? "trial" : paid + GRACE_DAYS * DAY > now && paid ? "grace" : "free";
  return { state, active, free: FREE_CUSTOMERS, paidUntil: paid, trialUntil: trial, locked: state === "free" && active > FREE_CUSTOMERS, auto: data.sub?.on ? { on: true, since: data.sub.at } : null };
}

/** Runs a change inside a transaction and writes back only what it touched. */
async function change(db, ref, now, fn) {
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) throw fail(401, "SIGN_IN");
    const data = snap.data(), book = readBook(data), touch = new Set();
    const before = { info: data.info, feed: data.feed || "[]" };
    const ctx = { now, rid: randomId, touch, locked: planState(data, book, now).locked };
    const result = fn(book, ctx, data);
    const patch = { updated: now };
    for (const id of touch) patch[`c.${id}`] = book.c[id] ? JSON.stringify(book.c[id]) : db.DELETE;
    const info = JSON.stringify(book.shop), feed = JSON.stringify(book.feed);
    if (info !== before.info) patch.info = info;
    if (feed !== before.feed) patch.feed = feed;
    tx.update(ref, patch);
    return { book, data, result, touch: [...touch] };
  });
}
async function store(req) {
  const db = await getAdminDb(req);
  if (!db) throw fail(503, "OFFLINE", "The book can't be reached right now. Please try again in a minute.");
  if (!db.DELETE) db.DELETE = (await import("firebase-admin/firestore")).FieldValue.delete();
  return db;
}
const shopRef = (db, id) => db.doc(`tiffin_shops/${id}`);

/* ----------------------------------------------------------------- paying */
/** Moves paidUntil forward for one payment, once, however many times it is reported. */
async function grant(db, ref, paymentId, days, now) {
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) throw fail(404, "NO_BOOK");
    const data = snap.data();
    if ((data.payments || []).includes(paymentId)) return;
    const from = Math.max(now, Number(data.paidUntil) || 0, Number(data.trialUntil) || 0);
    tx.update(ref, { paidUntil: from + days * DAY, payments: [...(data.payments || []), paymentId].slice(-200), orders: [] });
  });
}
async function grantOrder(api, db, ref, shop, payment, now) {
  if (!payment?.order_id) throw fail(404, "NOT_FOUND");
  const order = await api("GET", `/orders/${encodeURIComponent(payment.order_id)}`);
  const plan = order.notes?.product === TIFFIN_PRODUCT && order.notes.shop === shop && Object.hasOwn(TIFFIN_PLANS, String(order.notes.plan)) ? TIFFIN_PLANS[order.notes.plan] : null;
  if (!plan) throw fail(404, "NOT_FOUND");
  if (Number(order.amount) !== plan.paise || !(Number(payment.amount) >= plan.paise) || order.currency !== "INR" || payment.currency !== "INR") throw fail(409, "AMOUNT");
  if (Number(payment.amount_refunded) > 0 || payment.status === "refunded") throw fail(409, "REFUNDED");
  let status = payment.status;
  if (status === "authorized") {
    const path = `/payments/${encodeURIComponent(payment.id)}`;
    // Razorpay refuses a capture when its own automatic capture got there first, so look again before giving up.
    try { status = (await api("POST", `${path}/capture`, { amount: Number(payment.amount), currency: "INR" })).status; } catch { status = (await api("GET", path)).status; }
  }
  if (status !== "captured") throw fail(402, "PENDING");
  await grant(db, ref, payment.id, plan.days, now);
}
const LIVE = new Set(["authenticated", "active", "pending"]);
/** Brings paidUntil up to date from Razorpay's own record of the subscription. */
async function syncAuto(api, db, ref, shop, subId, now, { fresh = false } = {}) {
  const sub = await api("GET", `/subscriptions/${encodeURIComponent(subId)}`);
  if (sub.notes?.product !== TIFFIN_PRODUCT || sub.notes.shop !== shop) throw fail(404, "NOT_FOUND");
  const paidTo = Number(sub.paid_count) > 0 && sub.status !== "pending" ? Number(sub.current_end) * 1000 || 0 : 0;
  await db.runTransaction(async (tx) => {
    const data = (await tx.get(ref)).data();
    const same = data.sub?.id === subId;
    if (!same && !fresh) return;
    const patch = { sub: { id: subId, on: LIVE.has(sub.status), at: same ? data.sub.at : now, seen: now } };
    // A UPI mandate is confirmed a little before its first charge, so a new one opens the book for two days meanwhile.
    const to = Math.max(paidTo, fresh && LIVE.has(sub.status) && !paidTo ? now + 2 * DAY : 0);
    if (to > (Number(data.paidUntil) || 0)) patch.paidUntil = to;
    tx.update(ref, patch);
  });
}
/** Before showing the plan: collect a payment whose page was lost, and check an auto-pay month that is running out. */
async function catchUp(api, db, ref, shop, data, now) {
  let changed = false;
  try {
    for (const o of (data.orders || []).filter((x) => now - x.at < 3 * DAY && now - x.at > 15e3).slice(-2)) {
      const { items = [] } = await api("GET", `/orders/${encodeURIComponent(o.id)}/payments`);
      const payment = items.find((p) => p.status === "captured") || items.find((p) => p.status === "authorized");
      if (payment) { await grantOrder(api, db, ref, shop, payment, now); changed = true; }
    }
    if (data.sub?.id && data.sub.on && (Number(data.paidUntil) || 0) < now + 1.5 * DAY && now - (data.sub.seen || 0) > 36e5) {
      await syncAuto(api, db, ref, shop, data.sub.id, now); changed = true;
    }
  } catch (e) { console.warn("[tiffin] could not check with Razorpay:", e?.message || e); }
  return changed ? (await ref.get()).data() : data;
}
async function monthlyPlanId(api, db) {
  const plan = TIFFIN_PLANS.month, key = `month_${plan.paise}`, ref = db.doc("tiffin_config/razorpay_plans");
  const snap = await ref.get(), hit = snap.exists ? snap.data()?.[key] : null;
  if (hit) return hit;
  const made = await api("POST", "/plans", { period: "monthly", interval: 1, item: { name: "Belvoid Tiffin, monthly", amount: plan.paise, currency: "INR" }, notes: { product: TIFFIN_PRODUCT } });
  await ref.set({ [key]: made.id }, { merge: true });
  return made.id;
}
const paused = () => /^(1|true|yes|on)$/i.test(String(process.env.TIFFIN_SALES_PAUSED || "").trim());

/* ---------------------------------------------------------------- answers */
const ownerAnswer = (book, data, now) => ({ book, plan: planState(data, book, now), now });
const splitToken = (token, keyLength) => {
  const t = String(token || "");
  return /^[A-Za-z0-9]{20,40}$/.test(t) && t.length === 10 + keyLength ? t : null;
};

const LIMITS = { login: [20, 600], logout: [30, 600], book: [240, 600], do: [600, 600], order: [15, 600], auto: [10, 600], verify: [30, 600], stop: [10, 600], erase: [5, 600], my: [300, 600], "my-do": [120, 600], kitchen: [300, 600] };
const PERSIST = new Set(["login", "order", "auto", "erase"]);

export async function handleTiffin(req, body, res, { api, keys, now = Date.now() }) {
  res.setHeader("Cache-Control", "no-store");
  const op = String(body.op || "");
  if (!Object.hasOwn(LIMITS, op)) throw fail(400, "BAD_OP");
  if (isForeignPage(req)) throw fail(403, "FOREIGN_SITE");
  if (JSON.stringify(body).length > 60000) throw fail(413, "TOO_BIG");
  if (await enforceRateLimit(req, res, [{ name: "tiffin-" + op, limit: LIMITS[op][0], windowSec: LIMITS[op][1] }], { persist: PERSIST.has(op) })) return;
  const { keyId, keySecret, testMode } = keys();
  try {
    return await run();
  } catch (e) {
    // The page shows its own words for these codes, in Hindi or English.
    if (e instanceof BookError) throw fail(e.statusCode, e.code);
    throw e;
  }

  async function run() {
    if (op === "logout") { res.setHeader("Set-Cookie", cookie("", 0)); return res.status(200).json({ ok: true }); }
    const db = await store(req);

    /* ---- secret links ---- */
    if (op === "my" || op === "my-do") {
      const t = splitToken(body.token, 15);
      if (!t) throw fail(404, "BAD_LINK");
      const ref = shopRef(db, t.slice(0, 10)), id = t.slice(10, 15), key = t.slice(15);
      const check = (book) => { if (!Object.hasOwn(book.c, id) || !safeEqual(book.c[id].key, key)) throw fail(404, "BAD_LINK"); };
      if (op === "my") {
        const snap = await ref.get();
        if (!snap.exists) throw fail(404, "BAD_LINK");
        let data = snap.data();
        const book = readBook(data);
        check(book);
        // An auto-pay month may have been charged since the owner last opened the app.
        if (planState(data, book, now).locked && data.sub?.on) data = await catchUp(api, db, ref, t.slice(0, 10), data, now);
        return res.status(200).json({ ...customerView(book, id), now, locked: planState(data, book, now).locked });
      }
      let state;
      const out = await change(db, ref, now, (book, ctx, data) => {
        check(book);
        customerOp(book, id, String(body.do || ""), body.args, ctx);
        state = planState(data, book, now);
      }).catch((e) => { throw e.code === "SIGN_IN" ? fail(404, "BAD_LINK") : e; });
      return res.status(200).json({ ...customerView(out.book, id), now, locked: state.locked });
    }
    if (op === "kitchen") {
      const t = splitToken(body.token, 12);
      const snap = t ? await shopRef(db, t.slice(0, 10)).get() : null;
      if (!snap?.exists) throw fail(404, "BAD_LINK");
      const book = readBook(snap.data());
      if (!safeEqual(book.shop.kitchen, t.slice(10))) throw fail(404, "BAD_LINK");
      return res.status(200).json({ ...kitchenView(book, now), now });
    }

    /* ---- the owner ---- */
    if (op === "login") {
      const auth = await getAdminAuth(req);
      if (!auth) throw fail(503, "OFFLINE");
      let who;
      try { who = await auth.verifyIdToken(String(body.token || "")); } catch { throw fail(401, "SIGN_IN"); }
      const owner = db.doc(`tiffin_owners/${who.uid}`), fresh = randomId(10);
      const shop = await db.runTransaction(async (tx) => {
        const snap = await tx.get(owner);
        if (snap.exists) return snap.data().shop;
        tx.set(owner, { shop: fresh, created: now });
        tx.set(shopRef(db, fresh), {
          uid: who.uid, email: String(who.email || ""), created: now, updated: now, trialUntil: now + TRIAL_DAYS * DAY, paidUntil: 0,
          info: JSON.stringify(newShop({ lang: body.lang === "en" ? "en" : "hi", now, kitchenKey: randomId(12) })), feed: "[]", c: {}, payments: [], orders: []
        });
        return fresh;
      });
      res.setHeader("Set-Cookie", cookie(signSession(keySecret, who.uid, shop, now), SESSION_DAYS));
      return res.status(200).json({ ok: true });
    }

    const me = readSession(keySecret, req, now);
    if (!me) throw fail(401, "SIGN_IN");
    const ref = shopRef(db, me.shop);

    if (op === "do") {
      const out = await change(db, ref, now, (book, ctx) => ownerOp(book, String(body.do || ""), body.args, ctx));
      return res.status(200).json({ ...ownerAnswer(out.book, out.data, now), result: out.result, id: me.shop });
    }

    const snap = await ref.get();
    if (!snap.exists || snap.data().uid !== me.uid) throw fail(401, "SIGN_IN");
    let data = snap.data();

    if (op === "book") {
      data = await catchUp(api, db, ref, me.shop, data, now);
      return res.status(200).json({ ...ownerAnswer(readBook(data), data, now), id: me.shop, email: data.email });
    }
    if (op === "order" || op === "auto") {
      if (paused()) throw fail(503, "PAUSED");
      const notes = { product: TIFFIN_PRODUCT, shop: me.shop };
      if (op === "order") {
        const plan = Object.hasOwn(TIFFIN_PLANS, String(body.plan)) ? TIFFIN_PLANS[body.plan] : null;
        if (!plan) throw fail(400, "BAD_PLAN");
        const order = await api("POST", "/orders", { amount: plan.paise, currency: "INR", receipt: `tiffin_${now}`, notes: { ...notes, plan: plan.id } });
        await ref.update({ orders: [...(data.orders || []), { id: order.id, at: now }].slice(-4) });
        return res.status(200).json({ keyId, testMode, orderId: order.id, amount: plan.paise });
      }
      if (data.sub?.on) throw fail(409, "AUTO_ON");
      let sub;
      try {
        sub = await api("POST", "/subscriptions", { plan_id: await monthlyPlanId(api, db), total_count: 60, quantity: 1, customer_notify: 1, notes });
      } catch (e) {
        // Subscriptions may not be switched on in the Razorpay account. The page then offers a single month instead.
        console.error("[tiffin] auto-pay could not start:", e?.message || e);
        throw fail(503, "NO_AUTO");
      }
      return res.status(200).json({ keyId, testMode, subscriptionId: sub.id, amount: TIFFIN_PLANS.month.paise });
    }
    if (op === "verify") {
      const { razorpay_payment_id: paymentId, razorpay_order_id: orderId, razorpay_subscription_id: subId, razorpay_signature: signature } = body;
      const signed = subId ? `${paymentId}|${subId}` : `${orderId}|${paymentId}`;
      if (!paymentId || !(subId || orderId) || !safeEqual(hmac(keySecret, signed), String(signature || ""))) throw fail(400, "BAD_SIGNATURE");
      if (subId) await syncAuto(api, db, ref, me.shop, String(subId), now, { fresh: true });
      else {
        const payment = await api("GET", `/payments/${encodeURIComponent(paymentId)}`);
        if (payment.order_id !== orderId) throw fail(409, "NOT_FOUND");
        await grantOrder(api, db, ref, me.shop, payment, now);
      }
    } else if (op === "stop") {
      if (data.sub?.on) {
        try { await api("POST", `/subscriptions/${encodeURIComponent(data.sub.id)}/cancel`, { cancel_at_cycle_end: false }); } catch (e) {
          // Only a subscription that has really ended may be shown as off.
          const sub = await api("GET", `/subscriptions/${encodeURIComponent(data.sub.id)}`);
          if (LIVE.has(sub.status)) throw e;
        }
        await ref.update({ sub: { ...data.sub, on: false, stopped: now } });
      }
    } else if (op === "erase") {
      if (data.sub?.on) throw fail(409, "STOP_AUTO_FIRST");
      const book = readBook(data);
      if (String(body.name || "").trim().toLowerCase() !== (book.shop.name || "delete").toLowerCase()) throw fail(400, "NAME_MISMATCH");
      const batch = db.batch();
      batch.delete(ref); batch.delete(db.doc(`tiffin_owners/${me.uid}`));
      await batch.commit();
      res.setHeader("Set-Cookie", cookie("", 0));
      return res.status(200).json({ ok: true });
    }
    data = (await ref.get()).data();
    return res.status(200).json({ ...ownerAnswer(readBook(data), data, now), id: me.shop });
  }
}
