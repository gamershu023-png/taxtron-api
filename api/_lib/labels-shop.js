/**
 * Belvoid Labels shop: POST /api/labels (vercel.json rewrites it to /api/export-payment?action=labels).
 *   { op: "prices" }                                 currency for this visitor and whether buying is open
 *   { op: "order",   plan }                          Razorpay order, no account needed
 *   { op: "verify",  razorpay_order_id, ... }        checkout result -> licence key
 *   { op: "check",   orderId, check }                licence key if that order was paid after the page lost track of it
 *   { op: "restore", paymentId, contact }            licence key again
 *   { op: "key",     key }                           is this key good, and until when (also called by the Google Sheets add-on)
 *
 * People's spreadsheets never reach this server: labels are made in the browser. There is no database either. A key is the
 * payment ID plus a signature, so Razorpay's own record decides whether it is good, and a refund ends it by itself.
 * LABELS_SALES_PAUSED=1 stops new orders. LABELS_USD=1 sells in dollars outside India, once Razorpay allows foreign cards.
 */
import crypto from "node:crypto";
import { isForeignPage } from "./cors.js";
import { enforceRateLimit, safeEqual } from "./security.js";
import { contactMatches } from "./dpdp-shop.js";
import { PLANS, PRODUCT } from "./labels-plans.js";

const fail = (status, message, code) => Object.assign(new Error(message), { statusCode: status, code });
const hmac = (secret, data) => crypto.createHmac("sha256", secret).update(data).digest("hex");
const own = (keySecret) => hmac(keySecret, "belvoid-labels-v1");
const on = (name) => /^(1|true|yes|on)$/i.test(String(process.env[name] || "").trim());
const tag = (keySecret, id) => hmac(own(keySecret), `key:${id}`).slice(0, 12).toUpperCase();
const orderCheck = (keySecret, orderId) => hmac(own(keySecret), `order:${orderId}`);

export const makeKey = (keySecret, paymentId) => `BL-${paymentId.slice(4)}-${tag(keySecret, paymentId)}`;
export function readKey(keySecret, key) {
  const m = /^BL-([A-Za-z0-9_]{8,30})-([0-9A-F]{12})$/i.exec(String(key || "").trim());
  if (!m) return null;
  return safeEqual(m[2].toUpperCase(), tag(keySecret, "pay_" + m[1])) ? "pay_" + m[1] : null;
}
export function currencyFor(req) {
  const country = String(req.headers?.["x-vercel-ip-country"] || "").toUpperCase();
  return { currency: country && country !== "IN" && on("LABELS_USD") ? "USD" : "INR", abroad: Boolean(country) && country !== "IN" };
}

/** Reads the payment's order back from Razorpay and works out what it bought and until when. */
async function licence(api, keySecret, payment) {
  const missing = () => fail(404, "We can't match that payment to Belvoid Labels.", "NOT_FOUND");
  if (!payment?.order_id) throw missing();
  const order = await api("GET", `/orders/${encodeURIComponent(payment.order_id)}`);
  const plan = order.notes?.product === PRODUCT && Object.hasOwn(PLANS, String(order.notes.plan)) ? PLANS[order.notes.plan] : null;
  if (!plan) throw missing();
  // A payment can be larger than its order when the Razorpay account passes its fee on to the buyer. The price is the one agreed on the
  // day of the order, so a later price change doesn't end anyone's plan.
  const price = Number(order.notes.price) || plan[order.currency];
  if (!plan[order.currency] || Number(order.amount) !== price || !(Number(payment.amount) >= price) || payment.currency !== order.currency) throw fail(409, "The amount paid does not match the price.", "AMOUNT");
  if (Number(payment.amount_refunded) >= price || payment.refund_status === "full" || payment.status === "refunded") throw fail(409, "This payment was refunded, so the key has ended.", "REFUNDED");
  let status = payment.status;
  if (status === "authorized") {
    const path = `/payments/${encodeURIComponent(payment.id)}`;
    // Razorpay refuses a capture when its own automatic capture got there first, so look again before giving up.
    try { status = (await api("POST", `${path}/capture`, { amount: Number(payment.amount), currency: payment.currency })).status; }
    catch { status = (await api("GET", path)).status; }
  }
  if (status !== "captured") throw fail(402, "Razorpay has not confirmed this payment yet. Wait a minute and try again.", "PENDING");
  const paidAt = Number(payment.created_at) > 0 ? Number(payment.created_at) * 1000 : Date.now(), until = paidAt + plan.days * 864e5;
  return { key: makeKey(keySecret, payment.id), plan: plan.id, until, ended: until <= Date.now() };
}

export async function handleLabels(req, body, res, { api, keys }) {
  res.setHeader("Cache-Control", "no-store");
  const op = String(body.op || ""), limits = { prices: [60, 600], order: [15, 600], verify: [30, 600], check: [60, 600], restore: [8, 900], key: [60, 600] }[op];
  if (!limits) throw fail(400, "Unknown request.", "BAD_OP");
  // The add-on runs on a Google address, so the price and key checks answer other sites. They reveal nothing but a date and a currency.
  if (op === "key" || op === "prices") { res.setHeader("Access-Control-Allow-Origin", "*"); res.removeHeader?.("Access-Control-Allow-Credentials"); }
  else if (isForeignPage(req)) throw fail(403, "Please use belvoid.com/labels.", "FOREIGN_SITE");
  if (await enforceRateLimit(req, res, [{ name: "labels-" + op, limit: limits[0], windowSec: limits[1] }], { persist: op !== "prices" })) return;
  const paused = on("LABELS_SALES_PAUSED"), { currency, abroad } = currencyFor(req);
  // Until Razorpay allows foreign cards, a buyer abroad would only see a declined payment. The page then lets them print without a limit.
  if (op === "prices") return res.status(200).json({ currency, open: !paused, abroad: abroad && currency === "INR" });

  const { keyId, keySecret, testMode } = keys();
  if (op === "order") {
    if (paused) throw fail(503, "Buying is paused for now. Nothing was charged.", "PAUSED");
    const plan = Object.hasOwn(PLANS, String(body.plan)) ? PLANS[body.plan] : null;
    if (!plan) throw fail(400, "Choose a plan to buy.", "BAD_PLAN");
    const amount = plan[currency];
    const order = await api("POST", "/orders", { amount, currency, receipt: `labels_${Date.now()}`, notes: { product: PRODUCT, plan: plan.id, price: String(amount) } });
    return res.status(200).json({ orderId: order.id, check: orderCheck(keySecret, order.id), amount, currency, keyId, testMode, name: plan.name });
  }
  if (op === "verify") {
    const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = body;
    if (!orderId || !paymentId || !safeEqual(hmac(keySecret, `${orderId}|${paymentId}`), String(signature || ""))) throw fail(400, "The payment could not be confirmed.", "BAD_SIGNATURE");
    const payment = await api("GET", `/payments/${encodeURIComponent(paymentId)}`);
    if (payment.order_id !== orderId) throw fail(409, "The payment does not belong to this order.", "MISMATCH");
    return res.status(200).json(await licence(api, keySecret, payment));
  }
  if (op === "check") {
    // UPI buyers leave the browser to pay, and the page may be gone when they come back.
    const orderId = String(body.orderId || "");
    if (!/^order_[A-Za-z0-9_]{1,40}$/.test(orderId) || !safeEqual(orderCheck(keySecret, orderId), String(body.check || ""))) throw fail(400, "That order could not be checked.", "BAD_ORDER");
    const { items = [] } = await api("GET", `/orders/${orderId}/payments`);
    const payment = items.find((p) => p.status === "captured") || items.find((p) => p.status === "authorized");
    return res.status(200).json(payment ? { paid: true, ...(await licence(api, keySecret, payment)) } : { paid: false });
  }
  const look = async (id, missing) => { try { return await api("GET", `/payments/${id}`); } catch (e) { throw e.statusCode >= 500 ? e : missing; } };
  if (op === "key") {
    const id = readKey(keySecret, body.key), bad = fail(404, "That key isn't right. Check it against the one you were given.", "BAD_KEY");
    if (!id) throw bad;
    const { plan, until, ended } = await licence(api, keySecret, await look(id, bad));
    return res.status(200).json({ plan, until, ended });
  }
  // restore
  const id = String(body.paymentId || "").trim(), none = fail(404, "We can't find a plan with that payment ID and contact. Use the phone number or email you typed when you paid.", "NOT_FOUND");
  if (!/^pay_[A-Za-z0-9]{8,30}$/.test(id)) throw fail(400, "The payment ID starts with pay_. It is in your payment message from Razorpay, your bank or your UPI app. If you can't find it, email bliss@belvoid.com.", "BAD_ID");
  const payment = await look(id, none);
  if (!contactMatches(payment, body.contact)) throw none;
  return res.status(200).json(await licence(api, keySecret, payment));
}
