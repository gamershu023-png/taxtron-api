/**
 * belvoid.com visit counter (POST and GET /api/count, routed through export-payment.js).
 *
 * Keeps daily totals only: one Firestore document per day (site_counts/YYYY-MM-DD, India time) with
 *   pages: { "/dpdp": { view: 12, visit: 9, buy: 1 } }   from: { google: 4, direct: 5 }
 * Nothing about a visitor is stored: no cookie, ID, IP address, browser or full referring address. The abuse limit
 * uses the IP address in memory only (persist: false). The privacy pages promise this, so keep it true.
 *
 * POST {p: page path, e: event, r: referring host} always answers 204, counted or not.
 * GET ?days=30 with "Authorization: Bearer <key>" returns the days. Only the key's SHA-256 is here; to change the
 * key, make a new random one and replace KEY_SHA256. The page that shows the numbers is /numbers.
 */
import crypto from "node:crypto";
import { VENDOR } from "../../middleware.js";
import { isAllowedOrigin } from "./cors.js";
import { getAdminDb } from "./firebase-admin.js";
import { enforceRateLimit, safeEqual } from "./security.js";

const KEY_SHA256 = "49b66868671213485e78e7feb024bbae62212a9ae2aa8dc52ffce0ece38a1be4";
const COLLECTION = "site_counts";
export const EVENTS = ["view", "visit", "buy", "email", "call", "tool", "play"];
const PAGES = new Set(Object.keys(VENDOR).filter((p) => !/\.(txt|xml|html)$/.test(p) && p !== "/numbers"));

// Where a visit came from, as one of these names. Any other site is "other", so nobody can write text into the totals.
const SOURCES = [
  ["google", /(^|\.)google\.[a-z.]+$/], ["bing", /(^|\.)bing\.com$/], ["duckduckgo", /(^|\.)duckduckgo\.com$/],
  ["AI chat", /(^|\.)(chatgpt\.com|openai\.com|claude\.ai|perplexity\.ai|copilot\.microsoft\.com|gemini\.google\.com)$/],
  ["email", /(^|\.)(mail\.google\.com|outlook\.(live|office)\.com|outlook\.office365\.com|mail\.yahoo\.com|mail\.zoho\.(com|in))$/],
  ["linkedin", /(^|\.)(linkedin\.com|lnkd\.in)$/], ["instagram", /(^|\.)instagram\.com$/], ["facebook", /(^|\.)facebook\.com$/],
  ["whatsapp", /(^|\.)(whatsapp\.com|wa\.me)$/], ["youtube", /(^|\.)(youtube\.com|youtu\.be)$/], ["x", /(^|\.)(x\.com|twitter\.com|t\.co)$/],
  ["reddit", /(^|\.)reddit\.com$/], ["atlassian", /(^|\.)(atlassian\.(com|net)|jira\.com)$/], ["github", /(^|\.)github\.com$/]
];
export function sourceOf(host) {
  const h = String(host || "").toLowerCase().slice(0, 100);
  if (!h) return "direct";
  // Gmail and Gemini are on google.com too, so the narrower names are tried first.
  for (const name of ["email", "AI chat"]) if (SOURCES.find(([n]) => n === name)[1].test(h)) return name;
  return SOURCES.find(([, re]) => re.test(h))?.[0] || "other";
}

export const dayOf = (ms) => new Date(ms + 5.5 * 3600e3).toISOString().slice(0, 10);

export async function handleCount(req, res, { now = Date.now(), increment } = {}) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") return readCounts(req, res, now);
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  // Browsers always name the page's site on a POST. Without ours it is a script or another website, so don't count it.
  if (!isAllowedOrigin(req.headers?.origin)) return res.status(204).end();

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  const page = String(body?.p || ""), event = String(body?.e || "");
  if (!PAGES.has(page) || !EVENTS.includes(event)) return res.status(204).end();
  if (/bot|crawl|spider|slurp|headless|lighthouse|preview|curl|python|node/i.test(String(req.headers?.["user-agent"] || ""))) return res.status(204).end();
  if (await enforceRateLimit(req, res, [
    { name: "count", limit: 80, windowSec: 600 },
    { name: "count-all", limit: 3000, windowSec: 3600, key: "everyone" }
  ], { persist: false })) return;
  try {
    const db = await getAdminDb(req);
    if (db) {
      const one = (increment || (await import("firebase-admin/firestore")).FieldValue.increment)(1);
      await db.collection(COLLECTION).doc(dayOf(now)).set({ pages: { [page]: { [event]: one } }, ...(event === "visit" ? { from: { [sourceOf(body.r)]: one } } : {}) }, { merge: true });
    }
  } catch (err) {
    console.warn("[site-counts] not counted:", err?.message || err);
  }
  return res.status(204).end();
}

async function readCounts(req, res, now) {
  if (await enforceRateLimit(req, res, [{ name: "numbers", limit: 60, windowSec: 600 }], { persist: false })) return;
  const given = String(req.headers?.authorization || "").replace(/^Bearer\s+/i, "");
  if (!safeEqual(crypto.createHash("sha256").update(given).digest("hex"), KEY_SHA256)) return res.status(401).json({ error: "This link doesn't open the numbers. Use the full private link.", code: "BAD_KEY" });
  const db = await getAdminDb(req);
  if (!db) return res.status(503).json({ error: "The numbers can't be read right now.", code: "NO_DB" });
  const count = Math.min(90, Math.max(1, Number(req.query?.days) || 30));
  const ids = Array.from({ length: count }, (_, i) => dayOf(now - i * 864e5));
  const snaps = await db.getAll(...ids.map((id) => db.collection(COLLECTION).doc(id)));
  let reports = []; // players reported in the Raipur game (game-rooms.js)
  try { reports = (await db.collection("game_rooms").where("rep", ">", now - 90 * 864e5).limit(200).get()).docs.map((x) => x.data()).sort((a, b) => b.rep - a.rep); } catch (err) { console.warn("[site-counts] reports:", err?.message || err); }
  return res.status(200).json({ reports, days: snaps.map((s, i) => ({ day: ids[i], pages: {}, from: {}, ...(s.exists ? s.data() : {}) })) });
}
