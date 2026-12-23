/**
 * DPDP Pack shop: POST /api/dpdp (vercel.json rewrites it to /api/export-payment?action=dpdp).
 *   { op: "notice",  answers }                       free English notice
 *   { op: "order",   plan }                          Razorpay order, INR, no account needed
 *   { op: "verify",  razorpay_order_id, ... }        checkout result -> licence key
 *   { op: "restore", paymentId, contact }            licence key again, on another device
 *   { op: "pack",    key, answers }                  all documents
 *
 * Nothing about the buyer's business is stored or logged. The licence key is signed, so there is no
 * database: Razorpay's own order and payment records are the only record of a sale.
 * DPDP_SALES_PAUSED=1 stops new orders. BELVOID_PAYMENTS_PAUSED belongs to the retired Studio and is not used here.
 */
import crypto from "node:crypto";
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
  if (Number(order.amount) !== plan.paise || Number(payment.amount) !== plan.paise || order.currency !== "INR" || payment.currency !== "INR") throw fail(409, "The amount paid does not match the price.", "AMOUNT");
  if (Number(payment.amount_refunded) > 0 || payment.refund_status) throw fail(409, "This payment was refunded.", "REFUNDED");
  let status = payment.status;
  if (status === "authorized") status = (await api("POST", `/payments/${encodeURIComponent(payment.id)}/capture`, { amount: plan.paise, currency: "INR" })).status;
  if (status !== "captured") throw fail(402, "Razorpay has not confirmed this payment yet. Wait a minute, then use Get my pack again.", "PENDING");
  return plan;
}

const digits = (s) => String(s || "").replace(/\D/g, "").slice(-10);
export function contactMatches(payment, contact) {
  const c = String(contact || "").trim().toLowerCase();
  if (c.includes("@")) return Boolean(payment.email) && String(payment.email).toLowerCase() === c;
  return digits(c).length === 10 && digits(c) === digits(payment.contact);
}

export async function handleDpdp(req, body, res, { api, keys }) {
  res.setHeader("Cache-Control", "no-store");
  const op = String(body.op || "");
  const limits = { notice: [40, 600], pack: [60, 600], order: [15, 600], verify: [30, 600], restore: [8, 900] }[op];
  if (!limits) throw fail(400, "Unknown request.", "BAD_OP");
  if (await enforceRateLimit(req, res, [{ name: "dpdp-" + op, limit: limits[0], windowSec: limits[1] }])) return;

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
    return res.status(200).json({ orderId: order.id, amount: plan.paise, currency: "INR", keyId, testMode, name: plan.name });
  }
  if (op === "verify") {
    const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = body;
    if (!orderId || !paymentId || !safeEqual(hmac(keySecret, `${orderId}|${paymentId}`), String(signature || ""))) throw fail(400, "The payment could not be confirmed.", "BAD_SIGNATURE");
    const payment = await api("GET", `/payments/${encodeURIComponent(paymentId)}`);
    if (payment.order_id !== orderId) throw fail(409, "The payment does not belong to this order.", "MISMATCH");
    const plan = await paidPlan(api, payment);
    return res.status(200).json({ key: signLicence(keySecret, { paymentId, plan: plan.id }), plan: plan.id, paymentId });
  }
  // restore
  const paymentId = String(body.paymentId || "").trim();
  const notFound = () => fail(404, "We can't find a pack with that payment ID and contact. Use the phone number or email you typed when you paid.", "NOT_FOUND");
  if (!/^pay_[A-Za-z0-9]{8,30}$/.test(paymentId)) throw fail(400, "The payment ID starts with pay_. It was shown on this page after you paid. If you can't find it, email bliss@belvoid.com.", "BAD_ID");
  let payment;
  try { payment = await api("GET", `/payments/${paymentId}`); } catch (e) { throw e.statusCode >= 500 ? e : notFound(); }
  if (!contactMatches(payment, body.contact)) throw notFound();
  const plan = await paidPlan(api, payment);
  return res.status(200).json({ key: signLicence(keySecret, { paymentId, plan: plan.id }), plan: plan.id, paymentId });
}
