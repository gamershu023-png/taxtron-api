/**
 * Belvoid AI balance (open pricing, 2.11.0): a prepaid rupee balance spent at the provider's
 * exact price, zero markup. Only for users with a plan (api/_lib/byok-pass.js).
 *
 * How one AI action is paid:
 *   1. hold    — before the call, hold a safe upper estimate (edit/ai-prices.js estimateTask high
 *                end × 1.5, at least ₹0.25). Not enough balance -> 402 AI_BALANCE_LOW, nothing runs.
 *   2. settle  — after the call, charge the REAL cost from the token counts the provider reported
 *                × the published price (or Sarvam's per-character price) and give the rest of the
 *                hold back. If the real cost is above the hold, the balance stops at ₹0 and
 *                Belvoid covers the gap (`absorbedMicros`).
 *   3. release — when the call fails, the whole hold goes back. Belvoid covers failed calls.
 * Top-ups add exactly what was paid (₹100 pays for ₹100 of AI). Unused balance is refundable.
 *
 * Money is stored in micro-rupees (₹1 = 1,000,000) as integers, so ₹0.0031 is exact.
 * Firestore (server-only writes, owner can read):
 *   users/{uid}/wallet/ai_balance          { balanceMicros, toppedUpMicros, spentMicros, absorbedMicros, updatedAt }
 *   users/{uid}/wallet/ai_balance/tx/{id}  { kind: "hold"|"topup"|"refund", status, ... }
 */
import crypto from "node:crypto";

export const MICROS = 1_000_000;
export const AI_BALANCE_PRODUCT = "belvoid_ai_balance";
/** Rupee top-ups (India). Top-ups add exactly what was paid. */
export const TOPUPS = Object.freeze([100, 250, 500, 1000].map((inr) => Object.freeze({ id: `ai_balance_${inr}`, currency: "INR", amountInr: inr, amountPaise: inr * 100, usdCents: null, label: `Belvoid AI balance ₹${inr} (spent at real provider prices, zero markup)` })));
/** Dollar top-ups (outside India, 2.16.0): $1 adds ₹93 of AI, the same rate the price table uses. */
export const INR_PER_USD_TOPUP = 93;
export const USD_TOPUPS = Object.freeze([2, 5, 10, 20].map((usd) => Object.freeze({ id: `ai_balance_usd_${usd}`, currency: "USD", amountUsd: usd, usdCents: usd * 100, amountInr: usd * INR_PER_USD_TOPUP, amountPaise: usd * INR_PER_USD_TOPUP * 100, label: `Belvoid AI balance US$${usd} (adds ₹${usd * INR_PER_USD_TOPUP} of AI at real provider prices, zero markup)` })));
export const ALL_TOPUPS = Object.freeze([...TOPUPS, ...USD_TOPUPS]);
export const MIN_HOLD_INR = 0.25;

export function topupFor(id) {
  return ALL_TOPUPS.find((t) => t.id === String(id || "").trim().toLowerCase()) || null;
}

export const toMicros = (inr) => Math.round((Number(inr) || 0) * MICROS);
export const toInr = (micros) => Math.round((Number(micros) || 0) / 100) / 10_000; // 4 decimals

function balRef(db, uid) {
  return db.doc(`users/${uid}/wallet/ai_balance`);
}
function txRef(db, uid, id) {
  return db.doc(`users/${uid}/wallet/ai_balance/tx/${id}`);
}
function cleanId(raw, prefix) {
  const s = String(raw || "").replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 100);
  return s ? `${prefix}_${s}` : `${prefix}_${Date.now().toString(36)}${crypto.randomBytes(3).toString("hex")}`;
}
function httpError(status, message, extra = {}) {
  return Object.assign(new Error(message), { status, statusCode: status, ...extra });
}

export function describeBalance(data) {
  const m = Number(data?.balanceMicros) || 0;
  return {
    balanceInr: toInr(m),
    balanceMicros: m,
    toppedUpInr: toInr(data?.toppedUpMicros),
    spentInr: toInr(data?.spentMicros),
    absorbedInr: toInr(data?.absorbedMicros)
  };
}

export async function getAiBalance(db, uid) {
  if (!db || !uid) return describeBalance(null);
  const snap = await balRef(db, uid).get();
  return describeBalance(snap && snap.exists ? snap.data() : null);
}

/** Hold money for one action. Returns { holdId, holdMicros, balanceAfterInr }. */
export async function holdAiCost(db, uid, { runId, holdInr, kind = "ai" } = {}) {
  const holdMicros = Math.max(toMicros(MIN_HOLD_INR), toMicros(holdInr));
  const holdId = cleanId(runId, "h");
  return db.runTransaction(async (tx) => {
    const [snap, hSnap] = await Promise.all([tx.get(balRef(db, uid)), tx.get(txRef(db, uid, holdId))]);
    if (hSnap?.exists) throw httpError(409, "This AI action was already started. Please try again.", { code: "RUN_ID_REUSED" });
    const cur = snap?.exists ? snap.data() || {} : {};
    const bal = Number(cur.balanceMicros) || 0;
    if (bal < holdMicros) {
      throw httpError(402, `Your AI balance is ₹${toInr(bal).toFixed(2)}. This needs up to ₹${toInr(holdMicros).toFixed(2)} held while it runs (you pay only the real cost). Add balance to continue.`, {
        code: "AI_BALANCE_LOW",
        neededInr: toInr(holdMicros),
        balanceInr: toInr(bal)
      });
    }
    const at = new Date().toISOString();
    tx.set(balRef(db, uid), { balanceMicros: bal - holdMicros, updatedAt: at }, { merge: true });
    tx.set(txRef(db, uid, holdId), { kind: "hold", task: String(kind).slice(0, 32), status: "held", holdMicros, at });
    return { holdId, holdMicros, balanceAfterInr: toInr(bal - holdMicros) };
  });
}

/**
 * Charge the real cost of a held action and return the rest. `cost` = { inr, usd, model,
 * provider, tokens }. Idempotent per hold.
 */
export async function settleAiCost(db, uid, holdId, cost = {}) {
  const costMicros = Math.max(0, Math.ceil((Number(cost.inr) || 0) * MICROS));
  return db.runTransaction(async (tx) => {
    const [snap, hSnap] = await Promise.all([tx.get(balRef(db, uid)), tx.get(txRef(db, uid, holdId))]);
    const hold = hSnap?.exists ? hSnap.data() || {} : null;
    const cur = snap?.exists ? snap.data() || {} : {};
    if (!hold) throw httpError(404, "No hold for this action.");
    if (hold.status !== "held") return { alreadySettled: true, chargedInr: toInr(hold.chargedMicros), balanceAfterInr: toInr(cur.balanceMicros) };
    const bal = (Number(cur.balanceMicros) || 0) + (Number(hold.holdMicros) || 0);
    const charged = Math.min(costMicros, bal);
    const absorbed = costMicros - charged;
    const at = new Date().toISOString();
    tx.set(
      balRef(db, uid),
      {
        balanceMicros: bal - charged,
        spentMicros: (Number(cur.spentMicros) || 0) + charged,
        absorbedMicros: (Number(cur.absorbedMicros) || 0) + absorbed,
        updatedAt: at
      },
      { merge: true }
    );
    tx.set(
      txRef(db, uid, holdId),
      {
        status: "settled",
        chargedMicros: charged,
        costMicros,
        absorbedMicros: absorbed,
        usd: Number(cost.usd) || 0,
        model: String(cost.model || "").slice(0, 60),
        provider: String(cost.provider || "").slice(0, 20),
        tokens: cost.tokens && typeof cost.tokens === "object" ? cost.tokens : null,
        settledAt: at
      },
      { merge: true }
    );
    return { chargedInr: toInr(charged), absorbedInr: toInr(absorbed), balanceAfterInr: toInr(bal - charged) };
  });
}

/** Give a whole hold back (the action failed). */
export async function releaseAiHold(db, uid, holdId) {
  return db.runTransaction(async (tx) => {
    const [snap, hSnap] = await Promise.all([tx.get(balRef(db, uid)), tx.get(txRef(db, uid, holdId))]);
    const hold = hSnap?.exists ? hSnap.data() || {} : null;
    if (!hold || hold.status !== "held") return { released: false };
    const cur = snap?.exists ? snap.data() || {} : {};
    const bal = (Number(cur.balanceMicros) || 0) + (Number(hold.holdMicros) || 0);
    const at = new Date().toISOString();
    tx.set(balRef(db, uid), { balanceMicros: bal, updatedAt: at }, { merge: true });
    tx.set(txRef(db, uid, holdId), { status: "released", releasedAt: at }, { merge: true });
    return { released: true, balanceAfterInr: toInr(bal) };
  });
}

/** Charge an action that had no hold (Copilot turns are charged after each step). */
export async function chargeAiCost(db, uid, { runId, kind = "ai", ...cost } = {}) {
  const h = cleanId(runId, "c");
  return db.runTransaction(async (tx) => {
    const [snap, hSnap] = await Promise.all([tx.get(balRef(db, uid)), tx.get(txRef(db, uid, h))]);
    if (hSnap?.exists) return { alreadyCharged: true };
    const cur = snap?.exists ? snap.data() || {} : {};
    const bal = Number(cur.balanceMicros) || 0;
    const costMicros = Math.max(0, Math.ceil((Number(cost.inr) || 0) * MICROS));
    const charged = Math.min(costMicros, bal);
    const at = new Date().toISOString();
    tx.set(
      balRef(db, uid),
      { balanceMicros: bal - charged, spentMicros: (Number(cur.spentMicros) || 0) + charged, absorbedMicros: (Number(cur.absorbedMicros) || 0) + (costMicros - charged), updatedAt: at },
      { merge: true }
    );
    tx.set(txRef(db, uid, h), { kind: "charge", task: String(kind).slice(0, 32), status: "settled", chargedMicros: charged, costMicros, usd: Number(cost.usd) || 0, model: String(cost.model || "").slice(0, 60), at });
    return { chargedInr: toInr(charged), balanceAfterInr: toInr(bal - charged) };
  });
}

/** Add a paid top-up (idempotent per payment id). */
export async function topUpAiBalance(db, uid, { paymentId, orderId = "", amountInr }) {
  const pid = String(paymentId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
  if (!pid) throw httpError(400, "Payment id is needed.");
  const add = toMicros(amountInr);
  const id = `topup_${pid}`;
  return db.runTransaction(async (tx) => {
    const [snap, tSnap] = await Promise.all([tx.get(balRef(db, uid)), tx.get(txRef(db, uid, id))]);
    const cur = snap?.exists ? snap.data() || {} : {};
    if (tSnap?.exists) return { ...describeBalance(cur), alreadyCredited: true };
    const at = new Date().toISOString();
    const next = { balanceMicros: (Number(cur.balanceMicros) || 0) + add, toppedUpMicros: (Number(cur.toppedUpMicros) || 0) + add, updatedAt: at };
    tx.set(balRef(db, uid), next, { merge: true });
    tx.set(txRef(db, uid, id), { kind: "topup", paymentId: pid, orderId: String(orderId).slice(0, 80), amountMicros: add, at });
    return { ...describeBalance({ ...cur, ...next }), alreadyCredited: false };
  });
}

/** A refunded top-up takes back what is left of it (never below ₹0), once per refund id. */
export async function reverseAiTopUp(db, uid, { paymentId, refundId, amountInr }) {
  const rid = `refund_${String(refundId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80)}`;
  const pid = String(paymentId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
  return db.runTransaction(async (tx) => {
    const [snap, rSnap, tSnap] = await Promise.all([tx.get(balRef(db, uid)), tx.get(txRef(db, uid, rid)), tx.get(txRef(db, uid, `topup_${pid}`))]);
    const cur = snap?.exists ? snap.data() || {} : {};
    if (rSnap?.exists) return { reversed: false, alreadyReversed: true, ...describeBalance(cur) };
    if (!tSnap?.exists) return { reversed: false, reason: "never_credited", ...describeBalance(cur) };
    const bal = Number(cur.balanceMicros) || 0;
    const take = Math.min(bal, toMicros(amountInr));
    const at = new Date().toISOString();
    tx.set(balRef(db, uid), { balanceMicros: bal - take, updatedAt: at }, { merge: true });
    tx.set(txRef(db, uid, rid), { kind: "refund", paymentId: pid, amountMicros: take, at });
    return { reversed: true, takenInr: toInr(take), ...describeBalance({ ...cur, balanceMicros: bal - take }) };
  });
}
