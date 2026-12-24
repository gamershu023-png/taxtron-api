/**
 * DPDP Pack shop: POST /api/dpdp (vercel.json rewrites it to /api/export-payment?action=dpdp).
 *   { op: "notice",  answers }                       free English notice
 *   { op: "order",   plan }                          Razorpay order, INR, no account needed
 *   { op: "verify",  razorpay_order_id, ... }        checkout result -> licence key
 *   { op: "check",   orderId, check }                licence key if that order was paid after the page lost track of it
 *   { op: "restore", paymentId, contact }            licence key again, on another device
 *   { op: "pack",    key, answers }                  all documents
 *
 * Nothing about the buyer's business is stored or logged. The licence key is signed, so there is no
 * database: Razorpay's own order and payment records are the only record of a sale.
 * DPDP_SALES_PAUSED=1 stops new orders. BELVOID_PAYMENTS_PAUSED belongs to the retired Studio and is not used here.
 */
import crypto from "node:crypto";
import { isForeignPage } from "./cors.js";
import { enforceRateLimit, safeEqual } from "./security.js";
import { buildPack } from "./dpdp-pack.js";
import { PLANS, PRODUCT, LICENCE_DAYS } from "./dpdp-plans.js";

const fail = (status, message, code) => Object.assign(new Error(message), { statusCode: status, code });
const hmac = (secret, data) => crypto.createHmac("sha256", secret).update(data).digest("hex");
const licenceSecret = (keySecret) => hmac(keySecret, "belvoid-dpdp-licence-v1");

export function signLicence(keySecret, { paymentId, plan, now = Date.now() }) {
  const body = Buffer.from(JSON.stringify({ p: paymentId, l: plan, e: now + LICENCE_DAYS * 864e5 })).toString("base64url");
  return `${body}.${hmac(licenceSecret(keySecret), body)}`;
}
export function readLicence(keySecret, key, now = Date.now()) {
  const [body, sig, extra] = String(key || "").slice(0, 600).split(".");
  if (!body || !sig || extra !== undefined || !safeEqual(sig, hmac(licenceSecret(keySecret), body))) return null;
  try {
    const d = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    return PLANS[d.l] && d.e > now ? { paymentId: d.p, plan: d.l, expires: d.e } : null;
  } catch { return null; }
}

/** Reads the order and payment back from Razorpay and returns the plan that was really paid for. */
async function paidPlan(api, payment) {
  if (!payment?.order_id) throw fail(404, "We can't match that payment to a DPDP Pack.", "NOT_FOUND");
  const order = await api("GET", `/orders/${encodeURIComponent(payment.order_id)}`);
  const plan = order.notes?.product === PRODUCT ? PLANS[order.notes.plan] : null;
  if (!plan) throw fail(404, "We can't match that payment to a DPDP Pack.", "NOT_FOUND");
  // A payment can be larger than its order when the Razorpay account passes its fee on to the buyer.
  if (Number(order.amount) !== plan.paise || !(Number(payment.amount) >= plan.paise) || order.currency !== "INR" || payment.currency !== "INR") throw fail(409, "The amount paid does not match the price.", "AMOUNT");
  if (Number(payment.amount_refunded) >= plan.paise || payment.refund_status === "full" || payment.status === "refunded") throw fail(409, "This payment was refunded.", "REFUNDED");
  let status = payment.status;
  if (status === "authorized") {
    const path = `/payments/${encodeURIComponent(payment.id)}`;
    // Razorpay refuses a capture when its own automatic capture got there first, so look again before giving up.
    try { status = (await api("POST", `${path}/capture`, { amount: Number(payment.amount), currency: "INR" })).status; }
    catch { status = (await api("GET", path)).status; }
  }
  if (status !== "captured") throw fail(402, "Razorpay has not confirmed this payment yet. Wait a minute, then use Get my pack again.", "PENDING");
  return plan;
}

/** The licence runs for a year from the payment, however often it is fetched again. */
async function openPack(api, keySecret, payment) {
  const plan = await paidPlan(api, payment);
  const paidAt = Number(payment.created_at) > 0 ? Number(payment.created_at) * 1000 : Date.now();
  if (paidAt + LICENCE_DAYS * 864e5 <= Date.now()) throw fail(410, "This pack was bought more than a year ago, so it can't be opened again. Papers you printed or downloaded are yours to keep.", "EXPIRED");
  return { key: signLicence(keySecret, { paymentId: payment.id, plan: plan.id, now: paidAt }), plan: plan.id, paymentId: payment.id };
}
const orderCheck = (keySecret, orderId) => hmac(licenceSecret(keySecret), `order:${orderId}`);

const digits = (s) => String(s || "").replace(/\D/g, "").slice(-10);
export function contactMatches(payment, contact) {
  const c = String(contact || "").trim().toLowerCase();
  if (c === "void@razorpay.com") return false; // Razorpay's filler when the buyer gave no email
  if (c.includes("@")) return Boolean(payment.email) && String(payment.email).toLowerCase() === c;
  return digits(c).length === 10 && digits(c) === digits(payment.contact);
}

export async function handleDpdp(req, body, res, { api, keys }) {
  res.setHeader("Cache-Control", "no-store");
  const op = String(body.op || "");
  const limits = { notice: [40, 600], pack: [60, 600], order: [15, 600], verify: [30, 600], check: [60, 600], restore: [8, 900] }[op];
  if (!limits) throw fail(400, "Unknown request.", "BAD_OP");
  if (isForeignPage(req)) throw fail(403, "Please use the DPDP Pack page on belvoid.com.", "FOREIGN_SITE");
  // Making papers costs nothing outside this server, so it is only counted in memory: a flood of it can't use up the
  // database's daily writes. The steps that call Razorpay are counted across all servers.
  const persist = op !== "notice" && op !== "pack";
  if (await enforceRateLimit(req, res, [{ name: "dpdp-" + op, limit: limits[0], windowSec: limits[1] }], { persist })) return;

  if (op === "notice") return res.status(200).json({ docs: buildPack(body.answers) });

  const { keyId, keySecret, testMode } = keys();
  if (op === "pack") {
    const licence = readLicence(keySecret, body.key);
    if (!licence) throw fail(403, "This pack is locked. Buy it, or use Get my pack again if you already paid.", "LOCKED");
    return res.status(200).json({ plan: licence.plan, docs: buildPack(body.answers, { paid: true }) });
  }
  if (op === "order") {
    if (/^(1|true|yes|on)$/i.test(String(process.env.DPDP_SALES_PAUSED || "").trim())) throw fail(503, "Buying is paused for now. Nothing was charged.", "PAUSED");
    const plan = Object.hasOwn(PLANS, String(body.plan)) ? PLANS[body.plan] : null;
    if (!plan) throw fail(400, "Choose a pack to buy.", "BAD_PLAN");
    const order = await api("POST", "/orders", { amount: plan.paise, currency: "INR", receipt: `dpdp_${Date.now()}`, notes: { product: PRODUCT, plan: plan.id } });
    return res.status(200).json({ orderId: order.id, check: orderCheck(keySecret, order.id), amount: plan.paise, currency: "INR", keyId, testMode, name: plan.name });
  }
  if (op === "verify") {
    const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = body;
    if (!orderId || !paymentId || !safeEqual(hmac(keySecret, `${orderId}|${paymentId}`), String(signature || ""))) throw fail(400, "The payment could not be confirmed.", "BAD_SIGNATURE");
    const payment = await api("GET", `/payments/${encodeURIComponent(paymentId)}`);
    if (payment.order_id !== orderId) throw fail(409, "The payment does not belong to this order.", "MISMATCH");
    return res.status(200).json(await openPack(api, keySecret, payment));
  }
  if (op === "check") {
    // UPI buyers leave the browser to pay, and the page may be gone when they come back.
    const orderId = String(body.orderId || "");
    if (!/^order_[A-Za-z0-9_]{1,40}$/.test(orderId) || !safeEqual(orderCheck(keySecret, orderId), String(body.check || ""))) throw fail(400, "That order could not be checked.", "BAD_ORDER");
    const { items = [] } = await api("GET", `/orders/${orderId}/payments`);
    const payment = items.find((p) => p.status === "captured") || items.find((p) => p.status === "authorized");
    if (!payment) return res.status(200).json({ paid: false });
    return res.status(200).json({ paid: true, ...(await openPack(api, keySecret, payment)) });
  }
  // restore
  const paymentId = String(body.paymentId || "").trim();
  const notFound = () => fail(404, "We can't find a pack with that payment ID and contact. Use the phone number or email you typed when you paid.", "NOT_FOUND");
  if (!/^pay_[A-Za-z0-9]{8,30}$/.test(paymentId)) throw fail(400, "The payment ID starts with pay_. It was shown on this page after you paid. If you can't find it, email bliss@belvoid.com.", "BAD_ID");
  let payment;
  try { payment = await api("GET", `/payments/${paymentId}`); } catch (e) { throw e.statusCode >= 500 ? e : notFound(); }
  if (!contactMatches(payment, body.contact)) throw notFound();
  return res.status(200).json(await openPack(api, keySecret, payment));
}
