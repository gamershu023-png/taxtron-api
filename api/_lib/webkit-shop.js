/**
 * Website Kit shop: POST /api/website-kit (vercel.json rewrites it to /api/export-payment?action=webkit).
 *   { op: "order" }                                  Razorpay order, no account needed
 *   { op: "verify",  razorpay_order_id, ... }        checkout result -> key
 *   { op: "check",   orderId, check }                key if that order was paid after the page lost track of it
 *   { op: "restore", paymentId, contact }            key again
 *   { op: "open",    key }                           the paid chapters, prompts and page templates
 *
 * There is no database. A key is the payment ID plus a signature, so Razorpay's own record decides whether it is good, and a
 * refund ends it by itself. This repository is public, so the paid text is kept encrypted in webkit-content.js and only
 * WEBKIT_CONTENT_KEY (Vercel env) opens it. scripts/build-website-kit.mjs writes that file.
 * WEBKIT_SALES_PAUSED=1 stops new orders. So does a missing or wrong WEBKIT_CONTENT_KEY: we never sell what we can't deliver.
 */
import crypto from "node:crypto";
import { gunzipSync } from "node:zlib";
import { isForeignPage } from "./cors.js";
import { enforceRateLimit, safeEqual } from "./security.js";
import { contactMatches } from "./dpdp-shop.js";
import { KIT, PRODUCT } from "./webkit-plans.js";
import { SEALED } from "./webkit-content.js";

const fail = (status, message, code) => Object.assign(new Error(message), { statusCode: status, code });
const hmac = (secret, data) => crypto.createHmac("sha256", secret).update(data).digest("hex");
const own = (keySecret) => hmac(keySecret, "belvoid-website-kit-v1");
const tag = (keySecret, id) => hmac(own(keySecret), `key:${id}`).slice(0, 12).toUpperCase();
const orderCheck = (keySecret, orderId) => hmac(own(keySecret), `order:${orderId}`);
const paused = () => /^(1|true|yes|on)$/i.test(String(process.env.WEBKIT_SALES_PAUSED || "").trim());

export const makeKey = (keySecret, paymentId) => `BW-${paymentId.slice(4)}-${tag(keySecret, paymentId)}`;
export function readKey(keySecret, key) {
  const m = /^BW-([A-Za-z0-9_]{8,30})-([0-9A-F]{12})$/i.exec(String(key || "").trim());
  return m && safeEqual(m[2].toUpperCase(), tag(keySecret, "pay_" + m[1])) ? "pay_" + m[1] : null;
}

/** sealed: base64 of a 12-byte nonce, a 16-byte tag, then gzipped JSON under AES-256-GCM. */
export function unseal(sealed, key64) {
  const key = Buffer.from(String(key64 || "").trim(), "base64");
  if (key.length !== 32) return null;
  try {
    const all = Buffer.from(sealed, "base64"), d = crypto.createDecipheriv("aes-256-gcm", key, all.subarray(0, 12));
    d.setAuthTag(all.subarray(12, 28));
    return JSON.parse(gunzipSync(Buffer.concat([d.update(all.subarray(28)), d.final()])).toString("utf8"));
  } catch { return null; }
}
let opened, openedWith;
function content() {
  const key = process.env.WEBKIT_CONTENT_KEY || "";
  if (openedWith !== key) { opened = unseal(SEALED, key); openedWith = key; }
  return opened;
}

/** Reads the payment's order back from Razorpay and checks that it bought the kit and still counts. */
async function licence(api, keySecret, payment) {
  const missing = () => fail(404, "यह भुगतान Website Kit का नहीं मिला।", "NOT_FOUND");
  if (!payment?.order_id) throw missing();
  const order = await api("GET", `/orders/${encodeURIComponent(payment.order_id)}`);
  if (order.notes?.product !== PRODUCT) throw missing();
  // The price is the one agreed on the day of the order. The payment can be larger when Razorpay passes its fee on to the buyer.
  const price = Number(order.notes.price);
  if (!(price > 0) || Number(order.amount) !== price || !(Number(payment.amount) >= price) || payment.currency !== "INR") throw fail(409, "भुगतान की रक़म दाम से मेल नहीं खाती।", "AMOUNT");
  if (Number(payment.amount_refunded) >= price || payment.refund_status === "full" || payment.status === "refunded") throw fail(409, "इस भुगतान का पैसा वापस हो चुका है, इसलिए किट बंद है।", "REFUNDED");
  let status = payment.status;
  if (status === "authorized") {
    const path = `/payments/${encodeURIComponent(payment.id)}`;
    // Razorpay refuses a capture when its own automatic capture got there first, so look again before giving up.
    try { status = (await api("POST", `${path}/capture`, { amount: Number(payment.amount), currency: payment.currency })).status; }
    catch { status = (await api("GET", path)).status; }
  }
  if (status !== "captured") throw fail(402, "Razorpay ने अभी भुगतान पक्का नहीं किया है। एक मिनट बाद फिर कोशिश करें।", "PENDING");
  return { key: makeKey(keySecret, payment.id), paymentId: payment.id };
}

export async function handleWebkit(req, body, res, { api, keys }) {
  res.setHeader("Cache-Control", "no-store");
  const op = String(body.op || ""), limits = { order: [15, 600], verify: [30, 600], check: [60, 600], restore: [8, 900], open: [60, 600] }[op];
  if (!limits) throw fail(400, "Unknown request.", "BAD_OP");
  if (isForeignPage(req)) throw fail(403, "कृपया belvoid.com/website-kit से खोलें।", "FOREIGN_SITE");
  if (await enforceRateLimit(req, res, [{ name: "webkit-" + op, limit: limits[0], windowSec: limits[1] }], { persist: true })) return;

  const { keyId, keySecret, testMode } = keys();
  if (op === "order") {
    if (paused() || !content()) throw fail(503, "अभी ख़रीदना बंद है। कोई पैसा नहीं कटा।", "PAUSED");
    const order = await api("POST", "/orders", { amount: KIT.paise, currency: "INR", receipt: `webkit_${Date.now()}`, notes: { product: PRODUCT, price: String(KIT.paise) } });
    return res.status(200).json({ orderId: order.id, check: orderCheck(keySecret, order.id), amount: KIT.paise, currency: "INR", keyId, testMode, name: KIT.name });
  }
  if (op === "verify") {
    const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = body;
    if (!orderId || !paymentId || !safeEqual(hmac(keySecret, `${orderId}|${paymentId}`), String(signature || ""))) throw fail(400, "भुगतान पक्का नहीं हो सका।", "BAD_SIGNATURE");
    const payment = await api("GET", `/payments/${encodeURIComponent(paymentId)}`);
    if (payment.order_id !== orderId) throw fail(409, "भुगतान इस ऑर्डर का नहीं है।", "MISMATCH");
    return res.status(200).json(await licence(api, keySecret, payment));
  }
  if (op === "check") {
    // UPI buyers leave the browser to pay, and the page may be gone when they come back.
    const orderId = String(body.orderId || "");
    if (!/^order_[A-Za-z0-9_]{1,40}$/.test(orderId) || !safeEqual(orderCheck(keySecret, orderId), String(body.check || ""))) throw fail(400, "यह ऑर्डर जाँचा नहीं जा सका।", "BAD_ORDER");
    const { items = [] } = await api("GET", `/orders/${orderId}/payments`);
    const payment = items.find((p) => p.status === "captured") || items.find((p) => p.status === "authorized");
    return res.status(200).json(payment ? { paid: true, ...(await licence(api, keySecret, payment)) } : { paid: false });
  }
  const look = async (id, missing) => { try { return await api("GET", `/payments/${id}`); } catch (e) { throw e.statusCode >= 500 ? e : missing; } };
  if (op === "open") {
    const id = readKey(keySecret, body.key), bad = fail(404, "यह key सही नहीं है।", "BAD_KEY");
    if (!id) throw bad;
    await licence(api, keySecret, await look(id, bad));
    const kit = content();
    if (!kit) throw fail(503, "किट अभी नहीं खुल रही। थोड़ी देर बाद फिर कोशिश करें।", "NO_CONTENT");
    return res.status(200).json(kit);
  }
  // restore
  const id = String(body.paymentId || "").trim(), none = fail(404, "इस payment ID और फ़ोन या ईमेल से कोई किट नहीं मिली। वही फ़ोन या ईमेल लिखें जो भुगतान के समय दिया था।", "NOT_FOUND");
  if (!/^pay_[A-Za-z0-9]{8,30}$/.test(id)) throw fail(400, "Payment ID pay_ से शुरू होती है। वह Razorpay, बैंक या UPI ऐप के मैसेज में मिलती है। न मिले तो bliss@belvoid.com पर लिखें।", "BAD_ID");
  const payment = await look(id, none);
  if (!contactMatches(payment, body.contact)) throw none;
  return res.status(200).json(await licence(api, keySecret, payment));
}
