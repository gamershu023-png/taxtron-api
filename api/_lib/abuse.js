/**
 * Anti-abuse helpers for Belvoid (Dec 2026 strict pass). Lives in `api/_lib/` (not a Vercel function).
 *
 *   - isDisposableEmail(email): throwaway-inbox domains (mailinator & co).
 *   - welcomeCreditsFor(db, uid, { auth }): how many free welcome credits a NEW wallet gets.
 *       Only real sign-ins get them: Google (or another OAuth provider / phone), or an e-mail +
 *       password account whose address is verified and not disposable. Anonymous / provider-less
 *       accounts, unverified or throwaway e-mails, and e-mails that deleted an account before get 0.
 *       This stops "make 1,000 accounts with the public Firebase key, get 30 credits each".
 *   - isFreeTrialEligible(db, uid, opts): same rule for other one-time freebies (first Copilot plan).
 *   - aiPaused(res, env): kill switch. BELVOID_AI_PAUSED=1 in Vercel stops every AI call at once.
 *   - guardAnonymousSpend(req, res, name, opts): kill switch + a GLOBAL daily cap for endpoints that
 *       anyone may call without signing in, so rotating IPs cannot run up an unlimited AI bill.
 *   - verifyHuman(req, body, env): honeypot + timing + optional Cloudflare Turnstile (stays off until
 *       TURNSTILE_SECRET_KEY is set; enforced for every request only when TURNSTILE_REQUIRED=1).
 */
import crypto from "node:crypto";
import { getAdminAuth } from "./firebase-admin.js";
import { enforceRateLimit } from "./security.js";

export const SIGNUP_WELCOME_CREDITS = 30;

// Common throwaway-inbox domains. Not exhaustive; it raises the cost of farming, it does not end it.
export const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "mailinator.com", "mailinator.net", "mailinator.org", "guerrillamail.com", "guerrillamail.net",
  "guerrillamail.org", "guerrillamail.biz", "guerrillamail.de", "guerrillamailblock.com", "sharklasers.com",
  "grr.la", "pokemail.net", "spam4.me", "10minutemail.com", "10minutemail.net", "10minemail.com",
  "20minutemail.com", "temp-mail.org", "temp-mail.io", "tempmail.com", "tempmail.net", "tempmail.dev",
  "tempmailo.com", "tempmail.plus", "tempr.email", "tempail.com", "throwawaymail.com", "trashmail.com",
  "trashmail.de", "trashmail.net", "trash-mail.com", "yopmail.com", "yopmail.net", "yopmail.fr",
  "getnada.com", "nada.email", "dispostable.com", "maildrop.cc", "mailnesia.com", "mintemail.com",
  "mohmal.com", "moakt.com", "mailcatch.com", "fakeinbox.com", "fakemail.net", "emailondeck.com",
  "getairmail.com", "inboxkitten.com", "spamgourmet.com", "mytemp.email", "burnermail.io",
  "harakirimail.com", "mailpoof.com", "discard.email", "discardmail.com", "emailfake.com",
  "crazymailing.com", "linshiyouxiang.net", "byom.de", "33mail.com", "anonaddy.me", "spambox.us",
  "mail.tm", "mail.gw", "tmpmail.org", "tmpmail.net", "tmail.ws", "1secmail.com", "1secmail.org",
  "1secmail.net", "esiix.com", "wwjmp.com", "xojxe.com", "yoggm.com", "laste.ml", "cs.email",
  "emltmp.com", "dropmail.me", "10mail.org", "zeroe.ml", "kzccv.com", "qiott.com", "vomoto.com",
  "fexpost.com", "fexbox.org", "mailbox.in.ua", "rover.info", "chitthi.in", "inboxbear.com",
  "tempinbox.com", "spamex.com", "mailforspam.com", "trbvm.com", "cuvox.de", "dayrep.com",
  "einrot.com", "fleckens.hu", "gustr.com", "jourrapide.com", "rhyta.com", "superrito.com",
  "teleworm.us", "armyspy.com"
]);

export function emailDomain(email) {
  const at = String(email || "").trim().toLowerCase().lastIndexOf("@");
  return at > 0 ? String(email).trim().toLowerCase().slice(at + 1) : "";
}

export function isDisposableEmail(email) {
  const d = emailDomain(email);
  if (!d) return false;
  if (DISPOSABLE_EMAIL_DOMAINS.has(d)) return true;
  // sub.mailinator.com etc.
  const parts = d.split(".");
  for (let i = 1; i < parts.length - 1; i++) if (DISPOSABLE_EMAIL_DOMAINS.has(parts.slice(i).join("."))) return true;
  return false;
}

export function deletedAccountKey(email) {
  return crypto.createHash("sha256").update(`belvoid-email:${String(email || "").toLowerCase()}`).digest("hex").slice(0, 32);
}

const OAUTH_OR_PHONE = new Set(["google.com", "apple.com", "github.com", "microsoft.com", "facebook.com", "twitter.com", "phone", "oidc", "saml"]);

/** Why (or why not) a user may get one-time freebies. Never throws. */
export async function freebieCheck(db, uid, { auth } = {}) {
  let a = auth;
  if (!a) a = (db && db._adminAuth) || (await getAdminAuth().catch(() => null));
  // Without an Auth admin we cannot even verify sign-ins, so no paid endpoint is reachable anyway.
  if (!a || typeof a.getUser !== "function") return { eligible: true, reason: "auth_unavailable" };
  let user;
  try {
    user = await a.getUser(String(uid));
  } catch {
    return { eligible: false, reason: "unknown_user" };
  }
  if (!user || user.disabled) return { eligible: false, reason: "disabled" };
  const providers = (user.providerData || []).map((p) => String(p?.providerId || "")).filter(Boolean);
  if (!providers.length) return { eligible: false, reason: "anonymous" };
  const email = String(user.email || (user.providerData || []).find((p) => p?.email)?.email || "");
  const strong = providers.some((p) => OAUTH_OR_PHONE.has(p) || p.startsWith("oidc.") || p.startsWith("saml."));
  if (!strong) {
    if (!user.emailVerified) return { eligible: false, reason: "email_not_verified" };
  }
  if (email && isDisposableEmail(email)) return { eligible: false, reason: "disposable_email" };
  if (email && db && typeof db.doc === "function") {
    try {
      const snap = await db.doc(`deleted_accounts/${deletedAccountKey(email)}`).get();
      if (snap && snap.exists && snap.data()?.welcomeCreditsUsed) return { eligible: false, reason: "rejoined" };
    } catch {
      /* never block on a read error */
    }
  }
  return { eligible: true, reason: "ok" };
}

/** Free welcome credits for a brand-new wallet (30 or 0). */
export async function welcomeCreditsFor(db, uid, opts = {}) {
  const r = await freebieCheck(db, uid, opts);
  return r.eligible ? SIGNUP_WELCOME_CREDITS : 0;
}

export async function isFreeTrialEligible(db, uid, opts = {}) {
  return (await freebieCheck(db, uid, opts)).eligible;
}

/* ------------------------------------------------------------------ spend guards */

function truthy(v) {
  return ["1", "true", "yes", "on"].includes(String(v || "").trim().toLowerCase());
}

/** Kill switch: answers 503 and returns true while BELVOID_AI_PAUSED is on. */
export function aiPaused(res, env = process.env) {
  if (!truthy(env.BELVOID_AI_PAUSED)) return false;
  res.setHeader?.("Retry-After", "3600");
  res.status(503).json({ error: "AI tools are paused for maintenance. Please try again later.", code: "AI_PAUSED" });
  return true;
}

export const ANON_DAILY_CAPS = Object.freeze({
  generate: 3000,
  sarvam: 2000,
  tts: 2000,
  listen: 1500,
  "auto-edit": 1500,
  "style-pack": 3000,
  "media-search": 20000
});

/**
 * For endpoints anyone can call: kill switch, then one shared daily budget for ALL callers.
 * Override a cap with env BELVOID_CAP_<NAME> (e.g. BELVOID_CAP_GENERATE=500). Returns true if it answered.
 */
export async function guardAnonymousSpend(req, res, name, { env = process.env } = {}) {
  if (aiPaused(res, env)) return true;
  const envKey = `BELVOID_CAP_${String(name).toUpperCase().replace(/[^A-Z0-9]/g, "_")}`;
  const cap = Number(env[envKey]) > 0 ? Number(env[envKey]) : ANON_DAILY_CAPS[name] || 2000;
  return enforceRateLimit(req, res, [{ name: `global-${name}`, key: `global:${name}`, limit: cap, windowSec: 86400 }]);
}

/* ------------------------------------------------------------------ bots */

/**
 * Bot checks for public forms and anonymous actions. Returns { ok, reason }.
 *  - honeypot: a hidden field (`website`, `hp` or `_hp`) that people never fill in.
 *  - timing: if the form sends `_ts` (ms when it was shown), a submit faster than 1.5 s is a bot.
 *  - Turnstile: when TURNSTILE_SECRET_KEY is set, a sent token (`cf-turnstile-response`, `turnstileToken`
 *    or header `cf-turnstile-response`) must verify. With TURNSTILE_REQUIRED=1 a token is mandatory.
 */
export async function verifyHuman(req, body = {}, env = process.env, { fetchImpl = globalThis.fetch } = {}) {
  const b = body && typeof body === "object" ? body : {};
  for (const k of ["website", "hp", "_hp"]) {
    if (typeof b[k] === "string" && b[k].trim()) return { ok: false, reason: "honeypot" };
  }
  const ts = Number(b._ts);
  if (Number.isFinite(ts) && ts > 0) {
    const age = Date.now() - ts;
    if (age >= 0 && age < 1500) return { ok: false, reason: "too_fast" };
  }
  const secret = String(env.TURNSTILE_SECRET_KEY || "").trim();
  if (!secret) return { ok: true, reason: "no_captcha" };
  const token = String(b["cf-turnstile-response"] || b.turnstileToken || req?.headers?.["cf-turnstile-response"] || "").trim();
  if (!token) return truthy(env.TURNSTILE_REQUIRED) ? { ok: false, reason: "captcha_missing" } : { ok: true, reason: "captcha_optional" };
  if (token.length > 2048 || typeof fetchImpl !== "function") return { ok: false, reason: "captcha_bad" };
  try {
    const form = new URLSearchParams({ secret, response: token });
    const ip = String(req?.headers?.["x-real-ip"] || "").split(",")[0].trim();
    if (ip) form.set("remoteip", ip);
    const r = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const j = await r.json().catch(() => ({}));
    return j && j.success ? { ok: true, reason: "captcha_ok" } : { ok: false, reason: "captcha_failed" };
  } catch {
    // Cloudflare unreachable: do not lock people out, the rate limits still apply.
    return { ok: true, reason: "captcha_unreachable" };
  }
}

/** verifyHuman + a 403 answer. Returns true when it answered. */
export async function rejectBots(req, res, body, env = process.env, opts) {
  const r = await verifyHuman(req, body, env, opts);
  if (r.ok) return false;
  res.status(403).json({ error: "Please try again from the Belvoid website.", code: "BOT_CHECK_FAILED", reason: r.reason });
  return true;
}
