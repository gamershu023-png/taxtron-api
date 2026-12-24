/**
 * Shared abuse protection for Belvoid · Taxtron API endpoints.
 * Lives in `api/_lib/` (underscore prefix -> NOT counted as a Vercel serverless function).
 *
 *   - clientIp(req): the caller's IP as Vercel reports it.
 *   - enforceRateLimit(req, res, rules): fixed-window limits per IP or per signed-in user.
 *     Counts are kept in this warm instance AND (when Firebase Admin is configured) in the
 *     server-only Firestore collection `_rate_limits`, so limits hold across instances.
 *     Firestore trouble never blocks a real user (fails open to the in-memory count).
 *   - safeEqual(a, b): constant-time string compare for shared secrets.
 *   - isSafeFetchUrl(url): https only, no IP literals / localhost / internal hosts (SSRF guard).
 */
import crypto from "node:crypto";
import { getAdminDb } from "./firebase-admin.js";

const MEMORY_KEY = "__BELVOID_RATE_LIMITS__";
const memory = globalThis[MEMORY_KEY] || new Map();
globalThis[MEMORY_KEY] = memory;

export function clientIp(req) {
  const h = req?.headers || {};
  const first = (v) => String(Array.isArray(v) ? v[0] : v || "").split(",")[0].trim();
  return (
    first(h["x-real-ip"]) ||
    first(h["x-vercel-forwarded-for"]) ||
    first(h["x-forwarded-for"]) ||
    String(req?.socket?.remoteAddress || "") ||
    "unknown"
  ).slice(0, 64);
}

export function safeEqual(a, b) {
  const x = Buffer.from(String(a ?? ""), "utf8");
  const y = Buffer.from(String(b ?? ""), "utf8");
  if (x.length !== y.length || x.length === 0) return false;
  return crypto.timingSafeEqual(x, y);
}

// Keyed with a server secret: a plain hash of an IPv4 address can be reversed by trying all of them.
function hashKey(s, env = process.env) {
  const secret = env.RAZORPAY_WEBHOOK_SECRET || env.CRON_SECRET || "";
  return crypto.createHmac("sha256", `belvoid-rate-limit:${secret}`).update(String(s)).digest("hex").slice(0, 32);
}

/** Delete some counters whose window is over, so they don't pile up. Called now and then; never throws. */
export async function sweepExpiredLimits(db, now = Date.now(), max = 100) {
  try {
    const old = await db.collection("_rate_limits").where("expireAt", "<", new Date(now)).limit(max).get();
    if (old.empty) return 0;
    const batch = db.batch();
    old.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
    return old.docs.length;
  } catch (err) {
    console.warn("[rate-limit] cleanup skipped:", err?.message || err);
    return 0;
  }
}

function bumpMemory(id, windowSec, now) {
  const prev = memory.get(id);
  const resetAt = prev && prev.resetAt > now ? prev.resetAt : now + windowSec * 1000;
  const count = prev && prev.resetAt > now ? prev.count + 1 : 1;
  memory.set(id, { count, resetAt });
  if (memory.size > 5000) {
    for (const [k, v] of memory) {
      if (v.resetAt <= now) memory.delete(k);
      if (memory.size <= 4000) break;
    }
  }
  return { count, resetAt };
}

async function bumpFirestore(db, id, windowSec, now) {
  const windowStart = Math.floor(now / (windowSec * 1000)) * windowSec * 1000;
  const ref = db.doc(`_rate_limits/${id}_${windowStart}`);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const count = (snap && snap.exists ? Number(snap.data()?.count) || 0 : 0) + 1;
    tx.set(ref, {
      count,
      windowStart,
      // sweepExpiredLimits() deletes these once the time in `expireAt` has passed.
      expireAt: new Date(windowStart + windowSec * 1000 * 2)
    });
    return { count, resetAt: windowStart + windowSec * 1000 };
  });
}

/**
 * Check every rule; respond 429 and return true when one is exceeded.
 * rule = { name, limit, windowSec, key }  (key defaults to the client IP)
 * Pass `req._skipRateLimit = true` in tests.
 */
// Rule names that spend AI / GPU money. BELVOID_AI_PAUSED=1 (Vercel env) stops all of them at once.
export const AI_RULE_NAMES = /^(generate|sarvam|tts|listen|transcribe|assist|copilot-(quick|plan|turn)|library-gen|broll-pro|auto-edit|style-pack|cloud-render|global-)/;

function aiPausedEnv(env = process.env) {
  return ["1", "true", "yes", "on"].includes(String(env.BELVOID_AI_PAUSED || "").trim().toLowerCase());
}

export async function enforceRateLimit(req, res, rules = [], { persist = true } = {}) {
  if (!Array.isArray(rules) || rules.length === 0) return false;
  if (aiPausedEnv() && rules.some((r) => AI_RULE_NAMES.test(String(r?.name || "")))) {
    res.setHeader("Retry-After", "3600");
    res.status(503).json({ error: "AI tools are paused for maintenance. Please try again later.", code: "AI_PAUSED" });
    return true;
  }
  if (req?._skipRateLimit) return false;
  const now = Date.now();
  let db = null;
  if (persist) {
    try {
      db = await getAdminDb(req);
    } catch {
      db = null;
    }
  }

  if (db && Math.random() < 0.02) await sweepExpiredLimits(db, now);

  for (const rule of rules) {
    const limit = Math.max(1, Number(rule.limit) || 1);
    const windowSec = Math.max(1, Number(rule.windowSec) || 60);
    const id = `${String(rule.name || "api").replace(/[^a-z0-9_-]/gi, "")}_${windowSec}_${hashKey(rule.key || clientIp(req))}`;

    let result = bumpMemory(id, windowSec, now);
    if (db && result.count <= limit) {
      try {
        result = await bumpFirestore(db, id, windowSec, now);
      } catch (err) {
        console.warn("[rate-limit] Firestore counter unavailable:", err?.message || err);
      }
    }

    if (result.count > limit) {
      const retryAfter = Math.max(1, Math.ceil((result.resetAt - now) / 1000));
      res.setHeader("Retry-After", String(retryAfter));
      res.status(429).json({
        error: "Too many requests right now. Please wait a few minutes and try again.",
        code: "RATE_LIMITED",
        retryAfterSec: retryAfter
      });
      return true;
    }
  }
  return false;
}

const PRIVATE_HOST =
  /^(localhost|.*\.localhost|.*\.local|.*\.internal|metadata\.google\.internal|metadata|0\.0\.0\.0)$/i;

/** True for public https URLs only (blocks IP literals, localhost and internal names). */
export function isSafeFetchUrl(raw) {
  if (typeof raw !== "string" || !raw) return false;
  let u;
  try {
    u = new URL(raw);
  } catch {
    return false;
  }
  if (u.protocol !== "https:") return false;
  if (u.username || u.password) return false;
  const host = u.hostname.replace(/^\[|\]$/g, "");
  if (!host || PRIVATE_HOST.test(host)) return false;
  if (/^[\d.]+$/.test(host) || host.includes(":")) return false; // IPv4 / IPv6 literals
  return true;
}
