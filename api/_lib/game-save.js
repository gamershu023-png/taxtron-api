/**
 * Optional online save for the Raipur game (POST /api/game-save, routed through export-payment.js).
 *
 * One Firestore document per save, game_saves/<SHA-256 of the code>: the hero's name, kind and face, coins and vehicles, and
 * the day of the last change. No account, email, IP address or place. The 12-character code is made here, shown once to
 * the player and never stored, so without it nobody can find a save. The server is the only one that touches this
 * collection; the browser never talks to Firestore, so no security rule has to change. The privacy page promises all
 * this (belvoid.com/privacy#raipur-game).
 *
 * The Android game (raipur-native/game/scripts/cloud.gd) uses the same saves; it sends no Origin.
 *
 * Coins buy paint and vehicles inside the game and nothing else. A player can change their own number, so never give
 * them a value outside the game or build a public ranking on them.
 *
 * {do: "new", d} -> {code}   {do: "put", code, d} -> {ok}   {do: "get", code} -> {d}   {do: "del", code} -> {ok}
 */
import crypto from "node:crypto";
import { isForeignPage } from "./cors.js";
import { getAdminDb } from "./firebase-admin.js";
import { enforceRateLimit } from "./security.js";

const COLLECTION = "game_saves", KEEP_DAYS = 365, MAX_COINS = 1e7;
const LETTERS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // 32 signs without 0, 1, I and O
const VEHICLES = ["car", "cycle", "bike", "auto", "erick", "tractor", "jeep", "suv", "bus", "truck", "scooter"]; // the scooter is only in the Android game

export const makeCode = () => [...crypto.randomBytes(12)].map((b) => LETTERS[b & 31]).join("").replace(/(.{4})(?=.)/g, "$1-");
const idOf = (code) => crypto.createHash("sha256").update(`raipuriha:${code}`).digest("hex");
const isCode = (c) => typeof c === "string" && /^[2-9A-HJ-NP-Z]{4}(-[2-9A-HJ-NP-Z]{4}){2}$/.test(c);
const day = (ms) => new Date(ms).toISOString().slice(0, 10);

/** Keeps only the known fields, each inside its limits. */
export function clean(d) {
  const o = d && typeof d === "object" ? d : {}, pick = (from, f) => Object.fromEntries(VEHICLES.filter((k) => from && typeof from === "object" && Object.hasOwn(from, k) && f(from[k])).map((k) => [k, from[k]]));
  const name = typeof o.n === "string" ? o.n.slice(0, 80).normalize("NFC").replace(/[^\p{L}\p{M}\p{N} .'\u200c\u200d-]/gu, "").replace(/\s+/g, " ").trim() : "";
  const level = (v) => Number.isInteger(v) && v >= 0 && v <= 3, br = pick(o.br, level), so = pick(o.so, level);
  return {
    n: [...name].slice(0, 16).join(""), g: o.g === "f" ? "f" : "m", f: typeof o.f === "string" && /^\d{7}$/.test(o.f) ? o.f : "",
    c: Math.min(MAX_COINS, Math.max(0, Math.floor(Number(o.c)) || 0)),
    own: VEHICLES.filter((k) => k === "car" || (Array.isArray(o.own) && o.own.includes(k))),
    ups: pick(o.ups, level),
    cols: pick(o.cols, (v) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v)),
    ...(Object.keys(br).length && { br }), ...(Object.keys(so).length && { so }) // brakes and suspension, only in the Android game
  };
}

/** Saves nobody has used for a year are removed, a few each time a new one is made. */
async function sweep(db, now) {
  try {
    const old = await db.collection(COLLECTION).where("day", "<", day(now - KEEP_DAYS * 864e5)).limit(20).get();
    await Promise.all(old.docs.map((x) => x.ref.delete()));
  } catch (err) { console.warn("[game-save] sweep skipped:", err?.message || err); }
}

export async function handleGameSave(req, body, res, { now = Date.now() } = {}) {
  res.setHeader("Cache-Control", "no-store");
  if (isForeignPage(req)) return res.status(403).json({ error: "Open the game on belvoid.com.", code: "BAD_ORIGIN" });
  const what = body?.do; if (!["new", "put", "get", "del"].includes(what)) return res.status(400).json({ error: "Unknown request.", code: "BAD_REQUEST" });
  // Many phones share one address in India, so the limits per address are roomy. A code has 60 random bits.
  const rules = what === "new" ? [{ name: "game-new", limit: 30, windowSec: 3600 }, { name: "game-new-all", limit: 1500, windowSec: 86400, key: "everyone" }] : what === "put" ? [{ name: "game-put", limit: 120, windowSec: 600 }] : [{ name: "game-get", limit: 30, windowSec: 600 }];
  if (await enforceRateLimit(req, res, rules, { persist: false })) return;
  if (what !== "new" && !isCode(body.code)) return res.status(404).json({ error: "No game has this code.", code: "NO_SAVE" });
  const db = await getAdminDb(req); if (!db) return res.status(503).json({ error: "Online saving is not available right now.", code: "NO_DB" });
  const saves = db.collection(COLLECTION);
  if (what === "new") { const code = makeCode(); await saves.doc(idOf(code)).set({ ...clean(body.d), day: day(now) }); await sweep(db, now); return res.status(200).json({ code }); }
  const ref = saves.doc(idOf(body.code)), snap = await ref.get(); if (!snap.exists) return res.status(404).json({ error: "No game has this code.", code: "NO_SAVE" });
  if (what === "get") { const { day: seen, ...d } = snap.data(); if (seen !== day(now)) await ref.set({ day: day(now) }, { merge: true }); return res.status(200).json({ d: clean(d) }); }
  if (what === "put") { const old = clean(snap.data()), keep = {}; for (const k of ["br", "so"]) if (old[k] && body.d?.[k] === undefined) keep[k] = old[k]; /* the browser game does not send these */ await ref.set({ ...keep, ...clean(body.d), day: day(now) }); } else await ref.delete();
  return res.status(200).json({ ok: true });
}
