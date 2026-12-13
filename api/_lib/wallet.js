import crypto from "node:crypto";
import { welcomeCreditsFor } from "./abuse.js";

/**
 * Taxtron Prepaid Credit Wallet — Server-Side Atomic Ledger (`api/_lib/wallet.js`)
 *
 * Lives inside `api/_lib/` (underscore prefix -> helper module, NOT a Vercel serverless endpoint).
 * All Firestore mutations execute exclusively via Firebase Admin SDK `db.runTransaction`.
 * Client writes to `users/{uid}/wallet/{document=**}` are blocked in `firestore.rules`.
 */

export const TIER_CREDIT_COSTS = Object.freeze({
  essential: 12,
  pro: 45,
  ultra: 90
});

export const SIGNUP_FREE_CREDITS = 30;

export const CREDIT_PACKS = Object.freeze({
  starter_200: Object.freeze({
    id: "starter_200",
    name: "Starter 200",
    credits: 200,
    amountInr: 199,
    displayInr: 199,
    amountPaise: 19900,
    ultraUnlocked: false,
    label: "Starter 200 — 200 AI Studio Credits"
  }),
  creator_550: Object.freeze({
    id: "creator_550",
    name: "Creator 550",
    credits: 550,
    amountInr: 499,
    displayInr: 499,
    amountPaise: 49900,
    ultraUnlocked: false,
    label: "Creator 550 — 550 AI Studio Credits"
  }),
  studio_pro_1800: Object.freeze({
    id: "studio_pro_1800",
    name: "Studio Pro 1800",
    credits: 1800,
    amountInr: 1499,
    displayInr: 1499,
    amountPaise: 149900,
    ultraUnlocked: true,
    label: "Studio Pro 1800 — 1,800 Credits + Ultra Tier Unlocked"
  }),
  agency_5200: Object.freeze({
    id: "agency_5200",
    name: "Agency 5200",
    credits: 5200,
    amountInr: 3999,
    displayInr: 3999,
    amountPaise: 399900,
    ultraUnlocked: true,
    label: "Agency 5200 — 5,200 Credits + Ultra Tier Unlocked"
  })
});

const PACK_ALIAS_MAP = Object.freeze({
  starter_200: "starter_200",
  "starter-200": "starter_200",
  starter200: "starter_200",
  "starter 200": "starter_200",
  starter: "starter_200",
  creator_550: "creator_550",
  "creator-550": "creator_550",
  creator550: "creator_550",
  "creator 550": "creator_550",
  studio_pro_1800: "studio_pro_1800",
  "studio-pro-1800": "studio_pro_1800",
  studiopro1800: "studio_pro_1800",
  "studio pro 1800": "studio_pro_1800",
  studio_pro: "studio_pro_1800",
  "studio-pro": "studio_pro_1800",
  agency_5200: "agency_5200",
  "agency-5200": "agency_5200",
  agency5200: "agency_5200",
  "agency 5200": "agency_5200",
  agency: "agency_5200"
});

export function resolveCreditPack(rawPack) {
  if (!rawPack) return null;
  if (typeof rawPack === "object" && rawPack.id && CREDIT_PACKS[rawPack.id]) {
    return CREDIT_PACKS[rawPack.id];
  }
  const key = String(rawPack).trim().toLowerCase().replace(/\s+/g, " ");
  const canonicalId = PACK_ALIAS_MAP[key];
  return canonicalId ? CREDIT_PACKS[canonicalId] : null;
}

export function normalizeWalletTier(tier) {
  const clean = String(tier || "essential").trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(TIER_CREDIT_COSTS, clean)) {
    return clean;
  }
  const err = new Error(`Invalid AI tier "${tier}". Expected one of: essential, pro, ultra.`);
  err.statusCode = 400;
  err.status = 400;
  throw err;
}

function getWalletDocRef(db, uid) {
  return db.doc(`users/${uid}/wallet/main`);
}

function getTransactionDocRef(db, uid, txId) {
  return db.doc(`users/${uid}/wallet/main/transactions/${txId}`);
}

function sanitizeId(raw, fallbackPrefix) {
  const clean = String(raw || "").trim().replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  if (clean) return clean;
  return `${fallbackPrefix}_${Date.now().toString(36)}_${crypto.randomBytes(4).toString("hex")}`;
}

function createInsufficientCreditsError(required, balance, tier) {
  const err = new Error(
    `Insufficient credits for "${tier}" tier: requires ${required} credits, current balance is ${balance}.`
  );
  err.name = "InsufficientCreditsError";
  err.code = "INSUFFICIENT_CREDITS";
  err.statusCode = 402;
  err.status = 402;
  err.required = required;
  err.balance = balance;
  err.tier = tier;
  return err;
}

/**
 * Atomically reserve credits for an AI run on `users/{uid}/wallet/main`.
 *
 * - If the wallet doc does not exist yet, initializes it with:
 *     `balance: SIGNUP_FREE_CREDITS - required` (30 - required),
 *     `lifetimePurchased: 0`, `ultraUnlocked: false`, `styleProfile: {}`.
 * - If `balance < required`, throws an Error with `statusCode: 402`, `required`, and `balance`.
 * - Otherwise atomically deducts `required` and writes
 *     `users/{uid}/wallet/main/transactions/{runId}` with `status: "reserved"`.
 */
export async function reserveCredits(db, uid, tier = "essential", runId = "") {
  if (!db || typeof db.runTransaction !== "function") {
    const err = new Error("Valid Firestore Admin db instance is required for reserveCredits.");
    err.statusCode = 500;
    err.status = 500;
    throw err;
  }

  const safeUid = String(uid || "").trim().replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  if (!safeUid) {
    const err = new Error("Authenticated uid is required to reserve credits.");
    err.statusCode = 401;
    err.status = 401;
    throw err;
  }

  const normalizedTier = normalizeWalletTier(tier);
  const required = TIER_CREDIT_COSTS[normalizedTier];
  const safeRunId = sanitizeId(runId, "run");

  const walletRef = getWalletDocRef(db, safeUid);
  const txRef = getTransactionDocRef(db, safeUid, safeRunId);

  return db.runTransaction(async (tx) => {
    const walletSnap = await tx.get(walletRef);
    const existingTxSnap = await tx.get(txRef);
    const nowIso = new Date().toISOString();

    if (existingTxSnap && existingTxSnap.exists) {
      // A run id pays for exactly one AI run. Re-sending a used id (finished or still running)
      // used to skip the charge, which allowed unlimited free paid-tier runs.
      const err = new Error("This AI run was already started. Please run Auto-Cut again.");
      err.code = "RUN_ID_REUSED";
      err.statusCode = 409;
      err.status = 409;
      throw err;
    }

    const walletExists = Boolean(walletSnap && walletSnap.exists);
    const walletData = walletExists ? walletSnap.data() || {} : null;
    const currentBalance = walletExists
      ? (Number.isFinite(Number(walletData.balance)) ? Number(walletData.balance) : 0)
      : await welcomeCreditsFor(db, safeUid);

    if (currentBalance < required) {
      throw createInsufficientCreditsError(required, currentBalance, normalizedTier);
    }

    const newBalance = currentBalance - required;
    const styleProfile =
      walletExists && walletData.styleProfile && typeof walletData.styleProfile === "object"
        ? walletData.styleProfile
        : {};
    const ultraUnlocked = walletExists ? Boolean(walletData.ultraUnlocked) : false;

    if (!walletExists) {
      tx.set(walletRef, {
        balance: newBalance,
        lifetimePurchased: 0,
        ultraUnlocked: false,
        styleProfile: {},
        createdAt: nowIso,
        updatedAt: nowIso
      });
    } else {
      tx.set(
        walletRef,
        {
          balance: newBalance,
          updatedAt: nowIso
        },
        { merge: true }
      );
    }

    tx.set(txRef, {
      runId: safeRunId,
      type: "debit",
      tier: normalizedTier,
      amount: -required,
      reservedCredits: required,
      status: "reserved",
      balanceBefore: currentBalance,
      balanceAfter: newBalance,
      createdAt: nowIso,
      updatedAt: nowIso
    });

    return {
      runId: safeRunId,
      uid: safeUid,
      tier: normalizedTier,
      required,
      balanceBefore: currentBalance,
      balanceAfter: newBalance,
      ultraUnlocked,
      styleProfile,
      alreadyReserved: false,
      initialized: !walletExists
    };
  });
}

/**
 * Reserve a fixed number of credits for a single AI action (transcription, highlight finder,
 * smart reframe). Same ledger as `reserveCredits`, so `settleOrRefundRun(db, uid, runId, 0, 1)`
 * refunds it in full when the action fails.
 */
export async function reserveCreditAmount(db, uid, amount, runId = "", kind = "ai_tool") {
  if (!db || typeof db.runTransaction !== "function") {
    const err = new Error("Valid Firestore Admin db instance is required for reserveCreditAmount.");
    err.statusCode = 500;
    err.status = 500;
    throw err;
  }
  const safeUid = String(uid || "").trim().replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  if (!safeUid) {
    const err = new Error("Please sign in to use this AI tool.");
    err.statusCode = 401;
    err.status = 401;
    throw err;
  }
  const required = Math.max(0, Math.min(500, Math.floor(Number(amount) || 0)));
  const safeKind = String(kind || "ai_tool").replace(/[^a-z0-9_]/gi, "").slice(0, 32) || "ai_tool";
  const safeRunId = sanitizeId(runId, safeKind);
  const walletRef = getWalletDocRef(db, safeUid);
  const txRef = getTransactionDocRef(db, safeUid, safeRunId);

  return db.runTransaction(async (tx) => {
    const walletSnap = await tx.get(walletRef);
    const existingTxSnap = await tx.get(txRef);
    const nowIso = new Date().toISOString();
    if (existingTxSnap && existingTxSnap.exists) {
      const err = new Error("This AI action was already started. Please try again.");
      err.code = "RUN_ID_REUSED";
      err.statusCode = 409;
      err.status = 409;
      throw err;
    }
    const walletExists = Boolean(walletSnap && walletSnap.exists);
    const walletData = walletExists ? walletSnap.data() || {} : null;
    const currentBalance = walletExists
      ? (Number.isFinite(Number(walletData.balance)) ? Number(walletData.balance) : 0)
      : await welcomeCreditsFor(db, safeUid);
    if (currentBalance < required) {
      throw createInsufficientCreditsError(required, currentBalance, safeKind);
    }
    const newBalance = currentBalance - required;
    if (!walletExists) {
      tx.set(walletRef, {
        balance: newBalance,
        lifetimePurchased: 0,
        ultraUnlocked: false,
        styleProfile: {},
        createdAt: nowIso,
        updatedAt: nowIso
      });
    } else {
      tx.set(walletRef, { balance: newBalance, updatedAt: nowIso }, { merge: true });
    }
    tx.set(txRef, {
      runId: safeRunId,
      type: "debit",
      tier: safeKind,
      kind: safeKind,
      amount: -required,
      reservedCredits: required,
      status: "reserved",
      balanceBefore: currentBalance,
      balanceAfter: newBalance,
      createdAt: nowIso,
      updatedAt: nowIso
    });
    return { runId: safeRunId, uid: safeUid, kind: safeKind, required, balanceBefore: currentBalance, balanceAfter: newBalance };
  });
}

/**
 * Atomically settle an AI run or proportionally refund unexecuted agent credits
 * back to `users/{uid}/wallet/main` if `agentsSucceeded < totalAgents`,
 * logging a dedicated `type: "refund"` transaction doc.
 */
export async function settleOrRefundRun(db, uid, runId, agentsSucceeded, totalAgents = 8) {
  if (!db || typeof db.runTransaction !== "function") {
    const err = new Error("Valid Firestore Admin db instance is required for settleOrRefundRun.");
    err.statusCode = 500;
    err.status = 500;
    throw err;
  }

  const safeUid = String(uid || "").trim().replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  const safeRunId = String(runId || "").trim().replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  if (!safeUid || !safeRunId) {
    return {
      settled: false,
      reason: "missing_uid_or_runId",
      refundedCredits: 0,
      settledCredits: 0
    };
  }

  const total = Math.max(1, Math.floor(Number(totalAgents) || 8));
  const succeeded = Math.max(0, Math.min(total, Math.floor(Number(agentsSucceeded) || 0)));

  const walletRef = getWalletDocRef(db, safeUid);
  const txRef = getTransactionDocRef(db, safeUid, safeRunId);
  const refundTxRef = getTransactionDocRef(db, safeUid, `${safeRunId}_refund`);

  return db.runTransaction(async (tx) => {
    const walletSnap = await tx.get(walletRef);
    const txSnap = await tx.get(txRef);
    const nowIso = new Date().toISOString();

    if (!txSnap || !txSnap.exists) {
      return {
        settled: false,
        reason: "reservation_not_found",
        runId: safeRunId,
        refundedCredits: 0,
        settledCredits: 0
      };
    }

    const txData = txSnap.data() || {};
    const walletData = walletSnap && walletSnap.exists ? walletSnap.data() || {} : {};
    const currentBalance = Number.isFinite(Number(walletData.balance)) ? Number(walletData.balance) : 0;

    if (
      txData.status === "settled" ||
      txData.status === "refunded" ||
      txData.status === "partially_refunded"
    ) {
      return {
        settled: true,
        alreadySettled: true,
        runId: safeRunId,
        status: txData.status,
        reservedCredits: Number(txData.reservedCredits || 0),
        settledCredits: Number(txData.settledCredits || 0),
        refundedCredits: Number(txData.refundedCredits || 0),
        agentsSucceeded: Number(txData.agentsSucceeded ?? succeeded),
        totalAgents: Number(txData.totalAgents ?? total),
        balanceAfter: currentBalance
      };
    }

    const reservedCredits = Math.max(
      0,
      Number(txData.reservedCredits ?? Math.abs(Number(txData.amount || 0))) || 0
    );
    const unexecutedAgents = total - succeeded;
    const refundCredits =
      unexecutedAgents > 0 && reservedCredits > 0
        ? Math.min(reservedCredits, Math.max(0, Math.round((reservedCredits * unexecutedAgents) / total)))
        : 0;
    const settledCredits = Math.max(0, reservedCredits - refundCredits);

    if (refundCredits > 0) {
      const newBalance = currentBalance + refundCredits;
      const finalStatus = succeeded === 0 ? "refunded" : "partially_refunded";

      tx.set(
        walletRef,
        {
          balance: newBalance,
          updatedAt: nowIso
        },
        { merge: true }
      );

      tx.set(
        txRef,
        {
          status: finalStatus,
          agentsSucceeded: succeeded,
          totalAgents: total,
          refundedCredits: refundCredits,
          settledCredits,
          settledAt: nowIso,
          updatedAt: nowIso
        },
        { merge: true }
      );

      tx.set(refundTxRef, {
        runId: safeRunId,
        parentTxId: safeRunId,
        type: "refund",
        tier: txData.tier || "essential",
        amount: refundCredits,
        refundedCredits: refundCredits,
        agentsSucceeded: succeeded,
        totalAgents: total,
        status: "completed",
        balanceBefore: currentBalance,
        balanceAfter: newBalance,
        createdAt: nowIso,
        updatedAt: nowIso
      });

      return {
        settled: true,
        alreadySettled: false,
        runId: safeRunId,
        status: finalStatus,
        reservedCredits,
        settledCredits,
        refundedCredits: refundCredits,
        agentsSucceeded: succeeded,
        totalAgents: total,
        balanceBefore: currentBalance,
        balanceAfter: newBalance
      };
    }

    tx.set(
      txRef,
      {
        status: "settled",
        agentsSucceeded: succeeded,
        totalAgents: total,
        refundedCredits: 0,
        settledCredits,
        settledAt: nowIso,
        updatedAt: nowIso
      },
      { merge: true }
    );

    return {
      settled: true,
      alreadySettled: false,
      runId: safeRunId,
      status: "settled",
      reservedCredits,
      settledCredits,
      refundedCredits: 0,
      agentsSucceeded: succeeded,
      totalAgents: total,
      balanceBefore: currentBalance,
      balanceAfter: currentBalance
    };
  });
}

/**
 * Atomically credit a verified prepaid credit pack purchase to `users/{uid}/wallet/main`.
 * Idempotent on `paymentId` so repeated webhook/verify calls never double-credit.
 */
export async function creditWalletTopUp(db, uid, packIdOrObj, paymentMeta = {}) {
  if (!db || typeof db.runTransaction !== "function") {
    const err = new Error("Valid Firestore Admin db instance is required for creditWalletTopUp.");
    err.statusCode = 500;
    err.status = 500;
    throw err;
  }

  const safeUid = String(uid || "").trim().replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  if (!safeUid) {
    const err = new Error("Authenticated uid is required to credit wallet top-up.");
    err.statusCode = 400;
    err.status = 400;
    throw err;
  }

  const pack = resolveCreditPack(packIdOrObj);
  if (!pack) {
    const err = new Error(`Unknown credit pack "${packIdOrObj}".`);
    err.statusCode = 400;
    err.status = 400;
    throw err;
  }

  const paymentId = sanitizeId(paymentMeta.paymentId, "pay");
  const orderId = String(paymentMeta.orderId || "").trim().slice(0, 128);
  const txId = `topup_${paymentId}`;

  const walletRef = getWalletDocRef(db, safeUid);
  const txRef = getTransactionDocRef(db, safeUid, txId);

  return db.runTransaction(async (tx) => {
    const walletSnap = await tx.get(walletRef);
    const existingTxSnap = await tx.get(txRef);
    const nowIso = new Date().toISOString();

    const walletExists = Boolean(walletSnap && walletSnap.exists);
    const walletData = walletExists ? walletSnap.data() || {} : {};
    const currentBalance = walletExists
      ? (Number.isFinite(Number(walletData.balance)) ? Number(walletData.balance) : 0)
      : await welcomeCreditsFor(db, safeUid);
    const currentLifetime = walletExists
      ? (Number.isFinite(Number(walletData.lifetimePurchased)) ? Number(walletData.lifetimePurchased) : 0)
      : 0;

    if (existingTxSnap && existingTxSnap.exists) {
      return {
        uid: safeUid,
        packId: pack.id,
        packName: pack.name,
        creditsAdded: pack.credits,
        alreadyCredited: true,
        balanceBefore: currentBalance,
        balanceAfter: currentBalance,
        lifetimePurchased: currentLifetime,
        ultraUnlocked: Boolean(walletData.ultraUnlocked || pack.ultraUnlocked)
      };
    }

    const newBalance = currentBalance + pack.credits;
    const newLifetime = currentLifetime + pack.credits;
    const newUltraUnlocked = Boolean((walletExists && walletData.ultraUnlocked) || pack.ultraUnlocked);

    if (!walletExists) {
      tx.set(walletRef, {
        balance: newBalance,
        lifetimePurchased: newLifetime,
        ultraUnlocked: newUltraUnlocked,
        styleProfile: {},
        createdAt: nowIso,
        updatedAt: nowIso
      });
    } else {
      tx.set(
        walletRef,
        {
          balance: newBalance,
          lifetimePurchased: newLifetime,
          ultraUnlocked: newUltraUnlocked,
          updatedAt: nowIso
        },
        { merge: true }
      );
    }

    tx.set(txRef, {
      type: "topup",
      packId: pack.id,
      packName: pack.name,
      amount: pack.credits,
      creditsAdded: pack.credits,
      amountInr: pack.amountInr,
      ultraUnlocked: newUltraUnlocked,
      orderId,
      paymentId,
      status: "completed",
      balanceBefore: currentBalance,
      balanceAfter: newBalance,
      createdAt: nowIso,
      updatedAt: nowIso
    });

    return {
      uid: safeUid,
      packId: pack.id,
      packName: pack.name,
      creditsAdded: pack.credits,
      alreadyCredited: false,
      balanceBefore: currentBalance,
      balanceAfter: newBalance,
      lifetimePurchased: newLifetime,
      ultraUnlocked: newUltraUnlocked
    };
  });
}

/**
 * Read `users/{uid}/wallet/main.styleProfile` (Creator DNA) for Ultra tier routing.
 */
export async function getStyleProfile(db, uid) {
  if (!db || !uid) return {};
  const safeUid = String(uid).trim().replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  if (!safeUid) return {};

  try {
    const snap = await getWalletDocRef(db, safeUid).get();
    if (!snap || !snap.exists) return {};
    const data = snap.data() || {};
    return data.styleProfile && typeof data.styleProfile === "object" ? data.styleProfile : {};
  } catch (err) {
    console.warn("[wallet] Failed to read styleProfile:", err.message);
    return {};
  }
}

function mergeTopList(existing, incoming, maxItems = 6) {
  const list = Array.isArray(existing) ? [...existing] : [];
  const next = Array.isArray(incoming) ? incoming : incoming ? [incoming] : [];
  for (const item of next) {
    const clean = String(item || "").trim().slice(0, 40);
    if (!clean) continue;
    const idx = list.indexOf(clean);
    if (idx !== -1) list.splice(idx, 1);
    list.unshift(clean);
  }
  return list.slice(0, maxItems);
}

/**
 * Atomically merge newly observed Creator DNA signals into `users/{uid}/wallet/main.styleProfile`.
 */
export async function updateStyleProfile(db, uid, styleUpdate = {}) {
  if (!db || typeof db.runTransaction !== "function" || !uid) return null;
  if (!styleUpdate || typeof styleUpdate !== "object") return null;

  const safeUid = String(uid).trim().replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  if (!safeUid) return null;

  const walletRef = getWalletDocRef(db, safeUid);

  return db.runTransaction(async (tx) => {
    const snap = await tx.get(walletRef);
    const nowIso = new Date().toISOString();
    const walletData = snap && snap.exists ? snap.data() || {} : {};
    const prev = walletData.styleProfile && typeof walletData.styleProfile === "object"
      ? walletData.styleProfile
      : {};

    const prevRuns = Number(prev.runsAnalyzed) || 0;
    const nextAvgCut = Number(styleUpdate.avgCutSec);
    const blendedAvgCut =
      Number.isFinite(nextAvgCut) && nextAvgCut > 0
        ? prev.avgCutSec && prevRuns > 0
          ? Math.round(((Number(prev.avgCutSec) * prevRuns + nextAvgCut) / (prevRuns + 1)) * 100) / 100
          : Math.round(nextAvgCut * 100) / 100
        : prev.avgCutSec || null;

    const mergedProfile = {
      ...prev,
      preferredColorGrades: mergeTopList(prev.preferredColorGrades, styleUpdate.colorGrade, 5),
      preferredTransitions: mergeTopList(prev.preferredTransitions, styleUpdate.transitions, 5),
      preferredOverlays: mergeTopList(prev.preferredOverlays, styleUpdate.overlays, 6),
      preferredCaptionThemes: mergeTopList(prev.preferredCaptionThemes, styleUpdate.captionTheme, 4),
      preferredStylePresets: mergeTopList(prev.preferredStylePresets, styleUpdate.stylePreset, 5),
      preferredMusicMoods: mergeTopList(prev.preferredMusicMoods, styleUpdate.musicMood, 4),
      brandPalette:
        styleUpdate.palette && typeof styleUpdate.palette === "object"
          ? styleUpdate.palette
          : prev.brandPalette || null,
      avgCutSec: blendedAvgCut,
      beatSyncPreference:
        typeof styleUpdate.beatSync === "boolean"
          ? styleUpdate.beatSync
          : prev.beatSyncPreference ?? true,
      ...(styleUpdate.editDeltaSummary && typeof styleUpdate.editDeltaSummary === "object"
        ? { lastEditDeltaSummary: styleUpdate.editDeltaSummary }
        : {}),
      runsAnalyzed: prevRuns + 1,
      lastUpdatedAt: nowIso
    };

    if (!snap || !snap.exists) {
      tx.set(walletRef, {
        balance: await welcomeCreditsFor(db, safeUid),
        lifetimePurchased: 0,
        ultraUnlocked: false,
        styleProfile: mergedProfile,
        createdAt: nowIso,
        updatedAt: nowIso
      });
    } else {
      tx.set(
        walletRef,
        {
          styleProfile: mergedProfile,
          updatedAt: nowIso
        },
        { merge: true }
      );
    }

    return mergedProfile;
  });
}

/**
 * Atomically take back the credits of a refunded credit-pack payment.
 * Idempotent on `refundId` (one `refund_<refundId>` transaction doc per Razorpay refund).
 * A partial refund removes credits in proportion to the refunded amount.
 * The balance never goes below 0: credits already spent are recorded as `uncoveredCredits`.
 */
export async function reverseWalletTopUp(db, uid, packIdOrObj, refundMeta = {}) {
  if (!db || typeof db.runTransaction !== "function") {
    const err = new Error("Valid Firestore Admin db instance is required for reverseWalletTopUp.");
    err.statusCode = 500;
    throw err;
  }
  const safeUid = String(uid || "").trim().replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  const pack = resolveCreditPack(packIdOrObj);
  if (!safeUid || !pack) {
    const err = new Error("uid and a known credit pack are required to reverse a top-up.");
    err.statusCode = 400;
    throw err;
  }

  const paymentId = sanitizeId(refundMeta.paymentId, "pay");
  const refundId = sanitizeId(refundMeta.refundId, "rfnd");
  const refundPaise = Math.max(0, Math.round(Number(refundMeta.amountPaise) || pack.amountPaise));
  const share = Math.min(1, refundPaise / pack.amountPaise);
  const creditsToRemove = Math.min(pack.credits, Math.round(pack.credits * share));

  const walletRef = getWalletDocRef(db, safeUid);
  const topupRef = getTransactionDocRef(db, safeUid, `topup_${paymentId}`);
  const refundRef = getTransactionDocRef(db, safeUid, `refund_${refundId}`);

  return db.runTransaction(async (tx) => {
    const walletSnap = await tx.get(walletRef);
    const topupSnap = await tx.get(topupRef);
    const refundSnap = await tx.get(refundRef);
    const nowIso = new Date().toISOString();
    const walletData = walletSnap && walletSnap.exists ? walletSnap.data() || {} : {};
    const balance = Number.isFinite(Number(walletData.balance)) ? Number(walletData.balance) : 0;

    if (refundSnap && refundSnap.exists) {
      const prev = refundSnap.data() || {};
      return { alreadyReversed: true, creditsRemoved: Number(prev.creditsRemoved || 0), balanceAfter: balance };
    }

    if (!topupSnap || !topupSnap.exists) {
      // Never credited (refund before verification): record it so a late credit is skipped.
      tx.set(refundRef, {
        type: "refund_payment", packId: pack.id, paymentId, refundId, refundPaise,
        creditsRemoved: 0, status: "no_topup", createdAt: nowIso, updatedAt: nowIso
      });
      return { alreadyReversed: false, creditsRemoved: 0, balanceAfter: balance, noTopUp: true };
    }

    const removed = Math.min(balance, creditsToRemove);
    const newBalance = balance - removed;
    tx.set(walletRef, { balance: newBalance, updatedAt: nowIso }, { merge: true });
    tx.set(topupRef, { refundedPaise: refundPaise, refundedAt: nowIso, updatedAt: nowIso }, { merge: true });
    tx.set(refundRef, {
      type: "refund_payment",
      packId: pack.id,
      paymentId,
      refundId,
      refundPaise,
      amount: -removed,
      creditsRemoved: removed,
      uncoveredCredits: creditsToRemove - removed,
      status: "completed",
      balanceBefore: balance,
      balanceAfter: newBalance,
      createdAt: nowIso,
      updatedAt: nowIso
    });
    return { alreadyReversed: false, creditsRemoved: removed, uncoveredCredits: creditsToRemove - removed, balanceAfter: newBalance };
  });
}
