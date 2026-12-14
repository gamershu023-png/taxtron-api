/* Belvoid Proof: shared core (browser + server).
   One file so the recorder, the verified-link page, the PDF report and the API agree on
   the scenarios, the limits, the exact bytes that are signed, and the SHA-256 fingerprint.
   No dependencies; plain ES module. */

export const PROOF_VERSION = 1;
export const MAX_SECONDS = 300; // 5 minutes
export const MAX_BYTES = 300 * 1024 * 1024; // 300 MB
export const VIDEO_BITS_PER_SECOND = 2_500_000; // 5 min ~ 95 MB
export const FREE_PER_MONTH = 3;

export const PROOF_ID_RE = /^p[a-z2-7]{20}$/;
export const TOKEN_RE = /^[A-Za-z0-9_-]{22}$/;
export const SHA256_RE = /^[a-f0-9]{64}$/;

/* ---------- scenarios and their checklists ---------- */
export const SCENARIOS = Object.freeze([
  {
    id: "unboxing",
    name: "Parcel unboxing",
    short: "For refund and damage claims with online stores and couriers.",
    items: [
      ["sealed", "The sealed parcel from every side"],
      ["label", "Shipping label and order number, close up"],
      ["tape", "Tape and seals are intact"],
      ["open", "Open it in one take, without cutting away"],
      ["item", "The item and its condition"],
      ["serial", "Serial number or IMEI"],
      ["extras", "All accessories, manuals and freebies"]
    ]
  },
  {
    id: "move",
    name: "Moving in or out",
    short: "For deposit disputes with a landlord or tenant.",
    items: [
      ["intro", "Say the date and the address out loud"],
      ["door", "Front door, locks and keys"],
      ["meters", "Electricity, water and gas meter readings"],
      ["rooms", "Each room: walls, floor, ceiling"],
      ["kitchen", "Kitchen, appliances switched on"],
      ["bath", "Bathroom taps, flush and fittings"],
      ["windows", "Windows, doors and fans working"],
      ["damage", "Any damage, close up"]
    ]
  },
  {
    id: "rental",
    name: "Renting a vehicle or equipment",
    short: "For cars, bikes, cameras and tools, at pick-up and return.",
    items: [
      ["plate", "Number plate or serial number"],
      ["walk", "Slow walk-around, all sides"],
      ["marks", "Scratches and dents, close up"],
      ["dash", "Odometer and fuel or battery level"],
      ["tyres", "Tyres or moving parts"],
      ["inside", "Inside, seats and controls"],
      ["works", "Lights, horn or power on and working"]
    ]
  },
  {
    id: "selling",
    name: "Selling an item",
    short: "Show what you sent before it leaves your hands.",
    items: [
      ["sides", "The item from every side"],
      ["working", "Switched on and working"],
      ["serial", "Serial number or IMEI"],
      ["flaws", "Any flaws, close up"],
      ["pack", "Packing it into the box"],
      ["seal", "Sealing the box and the shipping label"]
    ]
  },
  {
    id: "other",
    name: "Something else",
    short: "Any moment you may need to prove later.",
    items: [
      ["intro", "Say the date and what you are recording"],
      ["main", "The thing that matters, close up"],
      ["around", "The surroundings, so the place is clear"]
    ]
  }
].map((s) => Object.freeze({ ...s, items: Object.freeze(s.items.map(([id, label]) => Object.freeze({ id, label }))) })));

export function scenarioById(id) {
  return SCENARIOS.find((s) => s.id === id) || null;
}

/* ---------- recording format ---------- */
/** Pick a MediaRecorder type. H.264 MP4 first (plays everywhere, the only kind iPhone Safari
    records), then WebM (older Android Chrome / Firefox). '' lets the browser choose. */
export const MIME_CANDIDATES = Object.freeze([
  "video/mp4;codecs=avc1.42E01F,mp4a.40.2",
  "video/mp4;codecs=avc1,mp4a.40.2",
  "video/mp4",
  "video/webm;codecs=vp9,opus",
  "video/webm;codecs=vp8,opus",
  "video/webm"
]);

export function pickMimeType(isTypeSupported) {
  if (typeof isTypeSupported !== "function") return "";
  for (const t of MIME_CANDIDATES) {
    try {
      if (isTypeSupported(t)) return t;
    } catch {
      /* some browsers throw on codec strings */
    }
  }
  return "";
}

export function baseMime(mime) {
  const m = String(mime || "").split(";")[0].trim().toLowerCase();
  if (m === "video/mp4" || m === "video/quicktime") return "video/mp4";
  if (m === "video/webm" || m === "video/x-matroska") return "video/webm";
  return "";
}

export function extForMime(mime) {
  return baseMime(mime) === "video/webm" ? "webm" : "mp4";
}

/* ---------- canonical JSON (the exact bytes that get signed) ---------- */
export function canonicalJson(value) {
  if (value === null || typeof value !== "object") {
    if (typeof value === "number" && !Number.isFinite(value)) return "null";
    return JSON.stringify(value === undefined ? null : value);
  }
  if (Array.isArray(value)) return "[" + value.map((v) => canonicalJson(v)).join(",") + "]";
  const keys = Object.keys(value).filter((k) => value[k] !== undefined).sort();
  return "{" + keys.map((k) => JSON.stringify(k) + ":" + canonicalJson(value[k])).join(",") + "}";
}

/* ---------- bytes and encodings ---------- */
export function utf8(str) {
  return new TextEncoder().encode(String(str));
}

export function toHex(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += bytes[i].toString(16).padStart(2, "0");
  return s;
}

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
export function toBase64Url(bytes) {
  let out = "";
  let i = 0;
  for (; i + 2 < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
    out += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + B64[(n >> 6) & 63] + B64[n & 63];
  }
  if (i < bytes.length) {
    const n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8);
    out += B64[(n >> 18) & 63] + B64[(n >> 12) & 63];
    if (i + 1 < bytes.length) out += B64[(n >> 6) & 63];
  }
  return out.replace(/\+/g, "-").replace(/\//g, "_");
}

export function fromBase64Url(str) {
  const s = String(str || "").replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "");
  if (/[^A-Za-z0-9+/]/.test(s)) throw new Error("bad base64");
  const out = new Uint8Array(Math.floor((s.length * 3) / 4));
  let buf = 0;
  let bits = 0;
  let o = 0;
  for (const ch of s) {
    buf = (buf << 6) | B64.indexOf(ch);
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[o++] = (buf >> bits) & 255;
    }
  }
  return out.slice(0, o);
}

/* ---------- SHA-256 that can be fed in pieces (WebCrypto cannot) ---------- */
const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);

export class Sha256 {
  constructor() {
    this.h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
    this.w = new Uint32Array(64);
    this.block = new Uint8Array(64);
    this.blockLen = 0;
    this.length = 0;
  }

  compress(b, off) {
    const w = this.w;
    const h = this.h;
    for (let i = 0; i < 16; i++) {
      const j = off + i * 4;
      w[i] = (b[j] << 24) | (b[j + 1] << 16) | (b[j + 2] << 8) | b[j + 3];
    }
    for (let i = 16; i < 64; i++) {
      const x = w[i - 15];
      const y = w[i - 2];
      const s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
      const s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let a = h[0], bb = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
    for (let i = 0; i < 64; i++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K[i] + w[i]) | 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & bb) ^ (a & c) ^ (bb & c);
      const t2 = (S0 + maj) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
    }
    h[0] = (h[0] + a) | 0; h[1] = (h[1] + bb) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
    h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
  }

  update(data) {
    const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
    let i = 0;
    this.length += bytes.length;
    if (this.blockLen > 0) {
      const take = Math.min(64 - this.blockLen, bytes.length);
      this.block.set(bytes.subarray(0, take), this.blockLen);
      this.blockLen += take;
      i = take;
      if (this.blockLen === 64) {
        this.compress(this.block, 0);
        this.blockLen = 0;
      }
    }
    for (; i + 64 <= bytes.length; i += 64) this.compress(bytes, i);
    if (i < bytes.length) {
      this.block.set(bytes.subarray(i), 0);
      this.blockLen = bytes.length - i;
    }
    return this;
  }

  digestHex() {
    const bitsHi = Math.floor((this.length * 8) / 2 ** 32);
    const bitsLo = (this.length * 8) >>> 0;
    const pad = new Uint8Array(this.blockLen < 56 ? 64 - this.blockLen : 128 - this.blockLen);
    pad[0] = 0x80;
    const tail = new Uint8Array(8);
    tail[0] = bitsHi >>> 24; tail[1] = bitsHi >>> 16; tail[2] = bitsHi >>> 8; tail[3] = bitsHi;
    tail[4] = bitsLo >>> 24; tail[5] = bitsLo >>> 16; tail[6] = bitsLo >>> 8; tail[7] = bitsLo;
    const len = this.length;
    this.update(pad.subarray(0, pad.length - 8));
    this.update(tail);
    this.length = len;
    const out = new Uint8Array(32);
    for (let i = 0; i < 8; i++) {
      out[i * 4] = this.h[i] >>> 24; out[i * 4 + 1] = this.h[i] >>> 16; out[i * 4 + 2] = this.h[i] >>> 8; out[i * 4 + 3] = this.h[i];
    }
    return toHex(out);
  }
}

/** SHA-256 of a Blob/File, read 4 MB at a time so a 300 MB video never sits in memory twice. */
export async function sha256OfBlob(blob, onProgress) {
  const CHUNK = 4 * 1024 * 1024;
  const h = new Sha256();
  for (let off = 0; off < blob.size; off += CHUNK) {
    const buf = await blob.slice(off, Math.min(off + CHUNK, blob.size)).arrayBuffer();
    h.update(new Uint8Array(buf));
    if (onProgress) onProgress(Math.min(1, (off + CHUNK) / blob.size));
    if ((off / CHUNK) % 8 === 7) await new Promise((r) => setTimeout(r, 0)); // keep the page responsive
  }
  return h.digestHex();
}

/** SHA-256 while downloading (verified-link page "check the stored file"). */
export async function sha256OfResponse(response, onProgress) {
  const total = Number(response.headers.get("content-length")) || 0;
  const reader = response.body.getReader();
  const h = new Sha256();
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    h.update(value);
    got += value.length;
    if (onProgress) onProgress(total ? got / total : 0, got);
  }
  return { sha256: h.digestHex(), bytes: got };
}

/* ---------- the verified link ---------- */
export function linkFragment(id, token) {
  return `${id}.${token}`;
}

export function parseLinkFragment(hash) {
  const s = String(hash || "").replace(/^#/, "").trim();
  const [id, token] = s.split(".");
  if (!PROOF_ID_RE.test(id || "") || !TOKEN_RE.test(token || "")) return null;
  return { id, token };
}

/* ---------- checklist from the recorder (validated the same way on both sides) ---------- */
export function cleanChecklist(scenarioId, raw, durationSec) {
  const sc = scenarioById(scenarioId);
  if (!sc || !Array.isArray(raw)) return [];
  const out = [];
  const seen = new Set();
  for (const r of raw.slice(0, 20)) {
    const id = String(r?.id || "");
    const item = sc.items.find((i) => i.id === id);
    if (!item || seen.has(id)) continue;
    const at = Number(r?.atSec);
    if (!Number.isFinite(at) || at < 0 || at > Math.max(0, Number(durationSec) || 0) + 2) continue;
    seen.add(id);
    out.push({ id, label: item.label, atSec: Math.round(at * 10) / 10 });
  }
  return out.sort((a, b) => a.atSec - b.atSec);
}

/* ---------- display helpers ---------- */
export function formatClock(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function formatBytes(n) {
  const b = Number(n) || 0;
  if (b >= 1024 * 1024) return `${(b / 1024 / 1024).toFixed(1)} MB`;
  if (b >= 1024) return `${Math.round(b / 1024)} KB`;
  return `${b} bytes`;
}

export function shortHash(hex) {
  const h = String(hex || "");
  return h.length > 20 ? `${h.slice(0, 10)}…${h.slice(-10)}` : h;
}

/** "14 Dec 2026, 11:04:55 IST" in the viewer's time zone, plus UTC. */
export function formatWhen(iso, { timeZone } = {}) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const opts = { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZoneName: "short" };
  if (timeZone) opts.timeZone = timeZone;
  const local = new Intl.DateTimeFormat("en-IN", opts).format(d).replace(/ at /, ", ");
  const utc = new Intl.DateTimeFormat("en-IN", { ...opts, timeZone: "UTC", timeZoneName: undefined }).format(d).replace(/ at /, ", ");
  return local.endsWith("UTC") ? local : `${local} (${utc.split(", ").pop()} UTC)`;
}

/** Plain summary of a user agent: "Android phone, Chrome". Never the full string. */
export function deviceSummary(ua) {
  const s = String(ua || "");
  const os = /iPhone/.test(s) ? "iPhone" : /iPad/.test(s) ? "iPad" : /Android/.test(s) ? (/Mobile/.test(s) ? "Android phone" : "Android tablet") : /Windows/.test(s) ? "Windows PC" : /Mac OS X|Macintosh/.test(s) ? "Mac" : /Linux/.test(s) ? "Linux PC" : "Unknown device";
  const br = /EdgA?\//.test(s) ? "Edge" : /SamsungBrowser/.test(s) ? "Samsung Internet" : /CriOS|Chrome\//.test(s) ? "Chrome" : /FxiOS|Firefox\//.test(s) ? "Firefox" : /Safari\//.test(s) ? "Safari" : "browser";
  return `${os}, ${br}`;
}

export const HONEST_CLAIM = Object.freeze({
  proves: [
    "The video has not been changed by even one byte since Belvoid sealed it. Any edit, trim or re-save breaks the fingerprint.",
    "When it was made: after the moment Belvoid issued the code shown in the video, and before the seal time, both by Belvoid's server clock.",
    "It was recorded live in the Belvoid Proof page, which has no way to pick a file from the gallery, with Belvoid's code and clock drawn into the picture.",
    "Where the phone said it was, if the person allowed location, and the rough area of their internet connection."
  ],
  doesNot: [
    "It does not prove what is true outside the frame, or that what was shown is genuine.",
    "Phone location can be faked by a determined person; it is reported by the device, not checked.",
    "A skilled person could try to feed the page something other than a real camera. The code drawn into the picture is what ties the footage to the recording time, so check that it is visible.",
    "It is not a legal certificate. Courts and companies decide for themselves how much weight to give it."
  ]
});
