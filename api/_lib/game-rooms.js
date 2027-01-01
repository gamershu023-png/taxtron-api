/**
 * Rooms for friends in the Raipur game (POST /api/game-room, routed through export-payment.js).
 *
 * The players' browsers talk to each other directly (WebRTC). This endpoint only introduces them: it keeps the connection
 * offer of a player who wants to join until the maker of the room has answered it. Positions, names, faces and shouts
 * never come here. An offer contains the player's IP address, because that is what the other phone has to connect to.
 *
 * Two kinds of room. Online: friends anywhere, with the code or link; where phones can't connect directly the offer is just
 * "relay" and game-relay.js passes the messages on. Same Wi-Fi (`lan`): the game only uses addresses inside the home
 * network, and "near" lists the codes of such rooms behind the same internet address. For that the room keeps a keyed
 * hash of the maker's address. Homes can share one address with strangers, so the list holds codes only, no names, and
 * a stranger's phone still can't connect.
 *
 * An online room ("your own server") belongs to its maker for seven days and can be opened again and again in that time;
 * one device can make three in seven days. Same Wi-Fi rooms have no such limit. For the count the game sends a random
 * number it made up on that device (`who`); only its hash is kept, with the times.
 *
 * Firestore, game_rooms: "w_<hash of who>" {at: [times], t}, "<SHA-256 of the code>" {k: hash of the maker's key, asked, t, on: open until, w: network, c: code (both only same Wi-Fi)} and, for each player who is
 * joining, "<the same>_<id>" {room, o: offer, a: answer, t}. An offer goes when its answer is picked up, everything of a
 * room goes when it is closed, and what is left over is swept after `t`. The privacy page promises this
 * (belvoid.com/privacy#raipur-game).
 *
 * {do: "open", lan, who} -> {code, key, left, until}   make a room; with {code, key} the maker opens it again
 * {do: "near"} -> {rooms: [code]}        rooms on the same Wi-Fi
 * {do: "wait", code, key, since} -> {asks: [{id, o}], since}      the maker looks for new players
 * {do: "say", code, key, id, a | no} -> {ok}                      the maker's answer, or why not: "full", "shut", "lan"
 * {do: "ask", code, o, old} -> {id}      a player asks to join; `old` is the id of the try before, which is dropped
 * {do: "look", code, id} -> {} | {a} | {no}                       has the maker answered yet?
 * {do: "report", why, n, open, map} -> {ok}   a player reports another one: the reason (0 to 3), the name they saw, where. "r_<random>" {rep, why, n, open, map, t}, kept for 90 days, read on /numbers
 * {do: "close", code, key, keep} -> {ok}   with `keep` the room is only shut and can be opened again
 *
 * BELVOID_ROOMS_OFF=1 closes all of it; the game then says that playing together is resting, and solo play goes on.
 */
import crypto from "node:crypto";
import { isAllowedOrigin } from "./cors.js";
import { getAdminDb } from "./firebase-admin.js";
import { clientIp, enforceRateLimit } from "./security.js";

const COLLECTION = "game_rooms", ROOM_MS = 2 * 3600e3, WEEK_MS = 7 * 864e5, PER_WEEK = 3, LAN_MS = 15 * 60e3, ASK_MS = 10 * 60e3, FRESH_MS = 70e3, MAX_ASKS = 12, MAX_KEPT = 60, MAX_SDP = 8000;
const LETTERS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // 32 signs without 0, 1, I and O
const letters = (n) => [...crypto.randomBytes(n)].map((b) => LETTERS[b & 31]).join("");
const hash = (s) => crypto.createHash("sha256").update(`raipuriha-room:${s}`).digest("hex");
const isWord = (s, n) => typeof s === "string" && s.length === n && /^[2-9A-HJ-NP-Z]+$/.test(s);
/** A data-only session description; anything else is refused, so the collection can't be used to store other things. */
export const isSdp = (s) => typeof s === "string" && s.length > 60 && s.length <= MAX_SDP && /^v=0\r?\n/.test(s) && /\nm=application /.test(s) && !/\nm=(audio|video|text|image)/.test(s) && !/[^\r\n\x20-\x7e]/.test(s);

/** The network a request comes from, as a hash nobody can turn back into an address without the server's secret. IPv6: the home's /64. */
const network = (req) => { const ip = clientIp(req).replace(/^::ffff:/i, ""), net = ip.includes(":") ? (() => { const [a, b = ""] = ip.split("::"), l = a.split(":"), r = b.split(":").filter(Boolean); return [...l, ...(ip.includes("::") ? Array(Math.max(0, 8 - l.length - r.length)).fill("0") : []), ...r].slice(0, 4).map((x) => parseInt(x || "0", 16).toString(16)).join(":"); })() : ip; return crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || process.env.FIREBASE_SERVICE_ACCOUNT || "raipuriha").update(`raipuriha-wifi:${net}`).digest("hex"); };

/** For the relay: the live online room of this code, if the caller holds its key or the id of an offer in it. */
export async function roomOf(db, { code, key, id }) {
  if (!db || !isWord(code, 6) || !(isWord(key, 20) || isWord(id, 16))) return null; const rooms = db.collection(COLLECTION), room = hash(code), snap = await rooms.doc(room).get(), d = snap.exists && snap.data(); if (!d || d.w || !(d.t > Date.now())) return null;
  if (key) return d.k === hash(key) ? { id: room } : null; const one = await rooms.doc(`${room}_${id}`).get(); if (!one.exists || one.data().a !== "relay") return null; return { id: room };
}

const LIMITS = {
  near: [{ name: "room-near", limit: 200, windowSec: 600 }],
  open: [{ name: "room-open", limit: 40, windowSec: 3600 }, { name: "room-open-all", limit: 3000, windowSec: 86400, key: "everyone" }],
  ask: [{ name: "room-ask", limit: 120, windowSec: 600 }],
  report: [{ name: "room-report", limit: 20, windowSec: 3600 }, { name: "room-report-all", limit: 2000, windowSec: 86400, key: "everyone" }],
  look: [{ name: "room-look", limit: 2000, windowSec: 600 }],
  wait: [{ name: "room-wait", limit: 3000, windowSec: 600 }]
};

/** Rooms and offers past their time are removed, a few each time somebody makes or joins a room. */
async function sweep(rooms, now) {
  try { const old = await rooms.where("t", "<", now).limit(20).get(); await Promise.all(old.docs.map((x) => x.ref.delete())); } catch (err) { console.warn("[game-room] sweep skipped:", err?.message || err); }
}

export async function handleGameRoom(req, body, res, { now = Date.now() } = {}) {
  res.setHeader("Cache-Control", "no-store");
  const bad = (status, code, error) => res.status(status).json({ error, code }), gone = () => bad(404, "NO_ROOM", "No room has this code.");
  if (!isAllowedOrigin(req.headers?.origin)) return bad(403, "BAD_ORIGIN", "Open the game on belvoid.com.");
  const what = body?.do; if (!["open", "near", "wait", "say", "ask", "look", "close", "report"].includes(what)) return bad(400, "BAD_REQUEST", "Unknown request.");
  if (process.env.BELVOID_ROOMS_OFF === "1" && what !== "report") return bad(503, "ROOMS_OFF", "Playing together is resting right now.");
  if (await enforceRateLimit(req, res, LIMITS[what] || LIMITS.wait, { persist: false })) return;
  const again = body.code !== undefined || body.key !== undefined;
  if (what !== "near" && what !== "report" && (what !== "open" || again) && !isWord(body.code, 6)) return gone();
  const db = await getAdminDb(req); if (!db) return bad(503, "NO_DB", "Playing together is not available right now.");
  const rooms = db.collection(COLLECTION);

  if (what === "report") {
    if (![0, 1, 2, 3].includes(body.why)) return bad(400, "BAD_REQUEST", "Unknown reason.");
    const n = [...(typeof body.n === "string" ? body.n.slice(0, 120) : "").normalize("NFC").replace(/[^\p{L}\p{M}\p{N} .'-]/gu, "").trim()].slice(0, 40).join("");
    await rooms.doc(`r_${letters(16)}`).set({ rep: now, why: body.why, n, open: body.open === true, map: typeof body.map === "string" && /^[a-z]{2,20}$/.test(body.map) ? body.map : "", t: now + 90 * 864e5 });
    return res.status(200).json({ ok: true });
  }
  if (what === "near") { const w = network(req), list = await rooms.where("w", "==", w).limit(20).get(); return res.status(200).json({ rooms: list.docs.map((x) => x.data()).filter((d) => d.t > now).sort((a, b) => b.t - a.t).slice(0, 8).map((d) => d.c) }); }
  const doc = (code, key, asked, until) => ({ k: hash(key), asked, ...(body.lan === true ? { w: network(req), c: code, t: now + LAN_MS } : { on: now + ROOM_MS, t: until }) });
  if (what === "open" && !again) {
    let mine = null, at = []; if (body.lan !== true) { if (!isWord(body.who, 20)) return bad(400, "BAD_REQUEST", "Open the game page again."); mine = rooms.doc(`w_${hash(body.who)}`); const s = await mine.get(); at = (s.exists ? s.data().at : []).filter((x) => x > now - WEEK_MS); if (at.length >= PER_WEEK) return res.status(429).json({ error: "Three servers a week.", code: "WEEK", next: Math.min(...at) + WEEK_MS }); }
    const code = letters(6), key = letters(20), ref = rooms.doc(hash(code)), old = await ref.get();
    if (old.exists && old.data().t > now) return bad(503, "TRY_AGAIN", "Please try once more.");
    const until = now + WEEK_MS; await ref.set(doc(code, key, 0, until)); if (mine) await mine.set({ at: [...at, now], t: until }); await sweep(rooms, now); return res.status(200).json({ code, key, ...(mine && { left: PER_WEEK - 1 - at.length, until }) });
  }
  const id = hash(body.code), ref = rooms.doc(id), asks = () => rooms.where("room", "==", id).limit(MAX_KEPT).get(), fresh = (d) => !d.a && !d.no && d.t - ASK_MS > now - FRESH_MS; /* a player waits 55 seconds for an answer, an older offer is of no use */
  // Only the maker's key lets anyone read the offers in a room, renew it or close it.
  if (what === "open" || what === "wait" || what === "say" || what === "close") {
    if (!isWord(body.key, 20)) return gone();
    const snap = await ref.get(), mine = snap.exists && snap.data().k === hash(body.key), live = mine && snap.data().t > now;
    if (what === "open") { if (body.lan === true ? snap.exists && !mine : !live || snap.data().w) return gone(); const d = mine ? snap.data() : {}; await ref.set(doc(body.code, body.key, d.asked || 0, d.t)); return res.status(200).json({ code: body.code, key: body.key, ...(body.lan !== true && { until: d.t }) }); }
    if (!mine || (!live && what !== "close")) return gone();
    if (what === "close") { const left = await asks(); await Promise.all([body.keep === true && live && !snap.data().w ? ref.set({ on: 0 }, { merge: true }) : ref.delete(), ...left.docs.map((x) => x.ref.delete())]); return res.status(200).json({ ok: true }); }
    if (what === "wait") {
      const { asked } = snap.data(); if (asked === body.since) return res.status(200).json({ asks: [], since: asked });
      const list = (await asks()).docs.map((x) => [x.ref.id, x.data()]).filter(([, d]) => fresh(d)); return res.status(200).json({ asks: list.map(([k, d]) => ({ id: k.slice(id.length + 1), o: d.o })), since: asked });
    }
    if (!isWord(body.id, 16)) return gone(); const no = ["full", "shut", "lan"].includes(body.no) ? body.no : null; if (!no && !isSdp(body.a) && body.a !== "relay") return bad(400, "BAD_REQUEST", "Unknown answer.");
    const one = rooms.doc(`${id}_${body.id}`); if (!(await one.get()).exists) return gone(); await one.set(no ? { room: id, no, t: now + ASK_MS } : { room: id, a: body.a, t: now + ASK_MS }); return res.status(200).json({ ok: true });
  }
  if (what === "ask") {
    if (!isSdp(body.o) && body.o !== "relay") return bad(400, "BAD_REQUEST", "Unknown offer."); const snap = await ref.get(); if (!snap.exists || !(snap.data().t > now)) return gone(); if (snap.data().on < now) return bad(409, "AWAY", "The maker of this room isn't playing right now.");
    await sweep(rooms, now); if (isWord(body.old, 16)) await rooms.doc(`${id}_${body.old}`).delete(); /* the same player tries again */ const kept = (await asks()).docs, stale = kept.filter((x) => !fresh(x.data()) && x.data().a !== "relay"); if (kept.length > MAX_KEPT / 2) await Promise.all(stale.map((x) => x.ref.delete())); if (kept.filter((x) => fresh(x.data())).length >= MAX_ASKS || (kept.length >= MAX_KEPT && !stale.length)) return bad(429, "BUSY", "Too many players are joining this room. Try again in a minute.");
    const mine = letters(16); await rooms.doc(`${id}_${mine}`).set({ room: id, o: body.o, t: now + ASK_MS }); await ref.set({ asked: Math.max(now, (snap.data().asked || 0) + 1) }, { merge: true }); return res.status(200).json({ id: mine });
  }
  if (!isWord(body.id, 16)) return gone(); const one = rooms.doc(`${id}_${body.id}`), snap = await one.get(); if (!snap.exists) return gone();
  const { a, no } = snap.data(); if (!a && !no) return res.status(200).json({}); 
  if (a !== "relay") await one.delete(); /* a relayed player needs the id again to connect */ return res.status(200).json(no ? { no } : { a });
}
