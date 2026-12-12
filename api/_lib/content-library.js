/**
 * Belvoid Library (cloud) — one shared home for every sticker, lower third, title, callout,
 * background, transition and 3D object that Belvoid users and the AI make.
 *
 * Served by `api/generate-template.js?mode=library` (Hobby plan: 12 functions max), with the
 * friendly path `/api/library` as a rewrite in vercel.json. Actions (`?action=` or body.action):
 *
 *   search     public      q, kind -> ranked items. Built-in starter items are always included,
 *                           so the library is never empty, even before anything is generated.
 *   generate   sign-in     prompt, kind -> if the library already has a close match it is returned
 *                           free; otherwise the AI designs a new item (LIBRARY_PRICES.generate
 *                           credits, refunded in full if it fails), it passes the validator,
 *                           moderation and quality check, and it is PUBLISHED for everyone.
 *   publish    sign-in     spec made with the user's own AI (Your own AI pass) or by an admin:
 *                           same checks, no credits, added to the library.
 *   use        public      id -> counts a use; Pro items cost LIBRARY_PRICES.proUse credits and only
 *                           then return the clean spec (search shows Pro items with a watermark).
 *   report     public      id, reason -> 3 reports hide an item until an admin looks.
 *   admin      admin only  list | set status (live/hidden/pending) | set tier (free/pro) | delete
 *   seed       admin/cron  fills kinds that have fewer than LIBRARY_SEED_TARGET items.
 *
 * Content is a Belvoid Asset Spec (edit/content-core.js): declarative JSON rebuilt key by key by
 * validateSpec. The AI never writes code, and nothing in a spec can run, load a URL or read files.
 *
 * Env: LIBRARY_AUTO_PUBLISH=false (AI items wait for an admin), LIBRARY_SEED_TARGET (24),
 * LIBRARY_SEED_PER_RUN (6), LIBRARY_ADMIN_UIDS (comma list, plus the site admin), CRON_SECRET
 * (Vercel cron), AI_ORDER_CONTENT_GEN / AI_PROVIDERS_OFF (see ai-fallback.js).
 */
import crypto from "node:crypto";
import "../../edit/content-core.js";
import { TIER1_MODELS } from "../../lib/gemini-models.js";
import { callAnthropicJson, callGeminiJson, DEFAULT_CLAUDE_SONNET_MODEL, extractJsonObject } from "./ai-router.js";
import { runWithFallback, providerKey } from "./ai-fallback.js";
import { getAdminDb, resolveVerifiedUid } from "./firebase-admin.js";
import { enforceRateLimit, safeEqual } from "./security.js";
import { reserveCreditAmount, settleOrRefundRun } from "./wallet.js";
import { getPassStatus } from "./byok-pass.js";
import { billAction, billingFields, meter, aiChoice } from "./ai-billing.js";
import { sarvamChatJson } from "./voice-tools.js";

const C = globalThis.BelvoidContentCore;

export const LIBRARY_PRICES = Object.freeze({ generate: 2, proUse: 1 });
export const SITE_ADMIN_UID = "VxlPIeqMleUaw0cXuFM9TBbuhqt2";
const COLLECTION = "content_library";
const STRONG_MATCH = 5; // a library hit at least this good is returned instead of generating
const MIN_QUALITY = 60;

/** Prompts the seeder uses to fill empty kinds (varied so the library grows in breadth). */
export const SEED_IDEAS = Object.freeze({
  sticker: ["Diwali sale sticker with diya and 50% OFF", "Subscribe button with bell that wiggles", "Fire emoji style HOT DEAL badge", "Cute 'thank you' sticker with hearts", "Exam tips badge for students", "Cricket six! burst sticker", "New video alert badge", "Price drop tag ₹999", "Mind blown sticker", "Follow for more pill"],
  lower_third: ["Clean corporate name lower third, navy and gold", "YouTuber name tag with social handle", "News style breaking lower third, red", "Wedding couple names lower third, floral pink", "Podcast guest lower third, dark glass", "Teacher name and subject lower third, friendly"],
  title: ["Big bold YouTube intro title, yellow and black", "Elegant serif quote title for motivation", "Countdown style 3-2-1 title", "Hindi festival greeting title 'शुभ दीपावली'", "Glitchy tech title for gadget review", "Recipe name title card, warm colours"],
  callout: ["Arrow pointing to subscribe button", "Price highlight callout with circle", "Pro tip callout box, green", "Warning callout, red and white", "Step 1 numbered callout", "Question callout bubble 'Did you know?'"],
  background: ["Slow purple aurora background loop", "Festive Diwali bokeh lights loop", "Tech circuit grid background, blue", "Soft pastel gradient blobs loop", "Starry night sky with twinkles", "Football field green stripes background"],
  transition: ["Fast zoom blur style shape transition, white", "Ink swipe transition in brand teal", "Holi colour splash transition", "Film burn style warm transition", "Pixel blocks transition", "Spinning star wipe transition"],
  object3d: ["Rotating 3D gold rupee coin", "3D spinning trophy made of shapes", "3D text 'SALE' rotating", "Floating 3D gift box cube in red and gold", "Glowing 3D crystal gem", "3D planet with ring rotating"]
});

// ------------------------------------------------------------------ errors + helpers
function httpError(status, message, extra = {}) {
  const err = new Error(message);
  err.status = status;
  err.statusCode = status;
  Object.assign(err, extra);
  return err;
}
function sendError(res, err) {
  const status = Number(err?.statusCode || err?.status) || 500;
  const body = { error: status >= 500 ? "The library is busy right now. Nothing was charged. Please try again in a minute." : String(err?.message || "That request was not valid.") };
  if (status === 402) {
    body.code = "INSUFFICIENT_CREDITS";
    body.required = err.required;
    body.balance = err.balance;
    body.error = `Not enough credits: this needs ${err?.required ?? "more"} credits and you have ${err?.balance ?? 0}.`;
  }
  if (err?.code && !body.code) body.code = err.code;
  if (err?.issues) body.issues = err.issues;
  return res.status(status).json(body);
}
const cleanId = (raw) => String(raw || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
function adminUids(env = process.env) {
  return new Set([SITE_ADMIN_UID, ...String(env.LIBRARY_ADMIN_UIDS || "").split(/[\s,]+/).filter(Boolean)]);
}
function tokensFor(spec) {
  return [...new Set([spec.kind, ...C.searchTokens(`${spec.title} ${(spec.tags || []).join(" ")}`, { expand: false })])].slice(0, 30);
}
/** Public view of an item. Pro items carry a watermark until they are used (paid). */
export function publicItem(doc, { clean = false } = {}) {
  const spec = doc.spec ? JSON.parse(JSON.stringify(doc.spec)) : null;
  if (spec && doc.tier === "pro" && !clean) {
    spec.layers.push({ type: "text", x: 0.5, y: 0.5, w: 0.9, h: 0.3, rot: -18, text: "BELVOID PRO", size: 0.12, fill: "rgba(255,255,255,0.55)", weight: 900, opacity: 0.8, outline: { color: "rgba(0,0,0,0.4)", w: 0.004 } });
    spec.preview = true;
  }
  return {
    id: doc.id,
    kind: doc.kind,
    title: doc.title,
    tags: doc.tags || [],
    tier: doc.tier || "free",
    source: doc.source || "ai",
    uses: Number(doc.uses) || 0,
    createdAt: doc.createdAt || 0,
    ...(doc.score != null ? { score: doc.score } : {}),
    spec
  };
}

// ------------------------------------------------------------------ storage (Firestore, or memory in tests)
/**
 * Small storage interface so tests can run without Firestore:
 * findByHash, search(tokens), byKind(kind), recent(), get(id), add(doc), update(id, patch), remove(id), counts()
 */
export function firestoreStore(db) {
  const col = () => db.collection(COLLECTION);
  const rows = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  return {
    async findByHash(hash) {
      const s = await col().where("hash", "==", hash).limit(1).get();
      return s.empty ? null : rows(s)[0];
    },
    async search(tokens) {
      return rows(await col().where("tokens", "array-contains-any", tokens.slice(0, 10)).limit(120).get());
    },
    async byKind(kind, limit = 120) {
      return rows(await col().where("kind", "==", kind).limit(limit).get());
    },
    async byStatus(status, limit = 100) {
      return rows(await col().where("status", "==", status).limit(limit).get());
    },
    async recent(limit = 80) {
      return rows(await col().orderBy("createdAt", "desc").limit(limit).get());
    },
    async get(id) {
      const s = await col().doc(id).get();
      return s.exists ? { id: s.id, ...s.data() } : null;
    },
    async add(doc) {
      const id = doc.id || `lib_${Date.now().toString(36)}${crypto.randomBytes(4).toString("hex")}`;
      const { id: _drop, ...data } = doc;
      await col().doc(id).set(data);
      return { id, ...data };
    },
    async update(id, patch) {
      await col().doc(id).set(patch, { merge: true });
    },
    async bump(id, field, by = 1) {
      // Atomic increment without importing FieldValue here: a tiny transaction.
      await db.runTransaction(async (tx) => {
        const ref = col().doc(id);
        const s = await tx.get(ref);
        if (!s.exists) return;
        tx.set(ref, { [field]: (Number(s.data()[field]) || 0) + by }, { merge: true });
      });
    },
    async remove(id) {
      await col().doc(id).delete();
    },
    async counts() {
      const out = {};
      for (const k of C.KIND_IDS) {
        try {
          const agg = await col().where("kind", "==", k).count().get();
          out[k] = agg.data().count;
        } catch {
          out[k] = (await this.byKind(k, 300)).length;
        }
      }
      return out;
    }
  };
}

export function memoryStore(seed = []) {
  const m = new Map(seed.map((d) => [d.id, { ...d }]));
  let n = 0;
  return {
    m,
    async findByHash(h) { return [...m.values()].find((d) => d.hash === h) || null; },
    async search(tokens) { return [...m.values()].filter((d) => (d.tokens || []).some((t) => tokens.includes(t))); },
    async byKind(kind) { return [...m.values()].filter((d) => d.kind === kind); },
    async byStatus(status) { return [...m.values()].filter((d) => d.status === status); },
    async recent() { return [...m.values()].sort((a, b) => b.createdAt - a.createdAt); },
    async get(id) { return m.has(id) ? { ...m.get(id) } : null; },
    async add(doc) { const id = doc.id || `lib_mem${++n}`; m.set(id, { ...doc, id }); return { ...doc, id }; },
    async update(id, patch) { if (m.has(id)) m.set(id, { ...m.get(id), ...patch }); },
    async bump(id, f, by = 1) { if (m.has(id)) m.get(id)[f] = (Number(m.get(id)[f]) || 0) + by; },
    async remove(id) { m.delete(id); },
    async counts() { const o = {}; for (const k of C.KIND_IDS) o[k] = [...m.values()].filter((d) => d.kind === k && d.status === "live").length; return o; }
  };
}

async function storeFor(req) {
  if (req._libraryStore) return req._libraryStore;
  const db = await getAdminDb(req);
  return db ? firestoreStore(db) : null;
}

// ------------------------------------------------------------------ search
const STARTER = C.starterCatalog().map((it) => ({ ...it, status: "live", createdAt: 0 }));

export async function searchLibrary(store, { q = "", kind = "", limit = 40 } = {}) {
  const tokens = C.searchTokens(q);
  let rows = [];
  if (store) {
    try {
      if (tokens.length) rows = await store.search(tokens);
      else if (kind) rows = await store.byKind(kind);
      else rows = await store.recent(80);
    } catch (err) {
      console.warn("[library] search fell back to the starter set:", err?.message || err);
      rows = [];
    }
  }
  const live = rows.filter((d) => d.status === "live" && (!kind || d.kind === kind));
  // Library items rank slightly above starter items with the same score (they're newer/more specific).
  const ranked = C.rankItems([...live.map((d) => ({ ...d, uses: (Number(d.uses) || 0) + 3 })), ...STARTER], q, { kind });
  const seen = new Set();
  const out = [];
  for (const it of ranked) {
    if (seen.has(it.id)) continue;
    seen.add(it.id);
    out.push(it);
    if (out.length >= limit) break;
  }
  return out;
}

// ------------------------------------------------------------------ AI design
function parseAiReply(raw) {
  const obj = typeof raw === "string" ? extractJsonObject(raw, { allowRepair: true }) : raw;
  if (!obj || typeof obj !== "object") throw Object.assign(new Error("The AI reply was not JSON."), { retryable: true });
  if (obj.refuse) throw httpError(400, `The AI won't make that: ${String(obj.refuse).slice(0, 160)}`, { userError: true, code: "REFUSED" });
  return obj.spec && typeof obj.spec === "object" ? obj.spec : obj;
}

/**
 * Turn an AI reply into a publishable spec: validate, and if it fails, ask once more with the
 * exact problems (same provider). Then the quality check repairs what it can.
 */
export async function designSpec({ prompt, kind, ask }) {
  const system = C.aiSystemPrompt();
  let user = C.aiUserPrompt(prompt, kind);
  let last = null;
  for (let round = 0; round < 2; round++) {
    const raw = parseAiReply(await ask({ system, user }));
    if (kind && C.KIND_IDS.includes(kind)) raw.kind = raw.kind || kind;
    const v = C.validateSpec(raw);
    last = v;
    if (v.ok) {
      const q = C.qualityCheck(v.spec);
      if (q.score >= MIN_QUALITY) return { spec: q.fixed, quality: q.score, issues: q.issues };
      user = `${C.aiUserPrompt(prompt, kind)}\nYour last design had these problems, fix them: ${q.issues.join("; ")}`;
      last = { ok: false, errors: q.issues };
      continue;
    }
    if (v.errors.some((e) => /library can't|adult, hateful/.test(e))) throw httpError(400, v.errors.find((e) => /library can't|adult, hateful/.test(e)), { userError: true, code: "MODERATION" });
    user = `${C.aiUserPrompt(prompt, kind)}\nYour last JSON was rejected: ${v.errors.slice(0, 6).join("; ")}. Return a corrected spec.`;
  }
  throw Object.assign(new Error(`The AI design didn't pass the checks (${(last?.errors || []).slice(0, 3).join("; ")}).`), { retryable: true });
}

/** Runners per provider for the content_gen job (Claude first, Gemini, then Sarvam). */
export function contentRunners(req, { env = process.env, fetchImpl = req?._fetch || globalThis.fetch, choice = {} } = {}) {
  const claudeModel = choice.provider === "claude" ? choice.model : String(env.ANTHROPIC_SONNET_MODEL || DEFAULT_CLAUDE_SONNET_MODEL);
  const geminiModels = choice.provider === "gemini" ? [...new Set([choice.model, TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE])] : [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE];
  const claude = ({ system, user }) =>
    callAnthropicJson({ apiKey: providerKey("claude", env), model: claudeModel, systemInstruction: system, userPrompt: user, maxOutputTokens: 8000, effort: "low", temperature: 0.8, timeoutMs: 40_000, fetchImpl }).then((r) => {
      meter(req, { provider: "claude", model: r.model, usage: r.usage });
      return r.parsed || r.text;
    });
  const gemini = ({ system, user }) =>
    callGeminiJson({ apiKey: providerKey("gemini", env), genAI: req?._genAI || null, models: geminiModels, agentKey: "agent1", systemInstruction: system, parts: [{ text: user }], temperature: 0.8, maxOutputTokens: 8000, allowJsonRepair: true }).then((g) => {
      meter(req, { provider: "gemini", model: g.model, usage: g.usage });
      return g.parsed;
    });
  const sarvam = ({ system, user }) => sarvamChatJson({ system, user, apiKey: providerKey("sarvam", env), fetchImpl, onUsage: (usage) => meter(req, usage) });
  return { claude, gemini, sarvam };
}

export async function generateWithAi(req, { prompt, kind, choice = {} }, { env = process.env } = {}) {
  const base = contentRunners(req, { env, choice });
  const runners = Object.fromEntries(Object.entries(base).map(([p, ask]) => [p, () => designSpec({ prompt, kind, ask })]));
  const keys = req?._genAI ? { gemini: true, claude: providerKey("claude", env), sarvam: providerKey("sarvam", env) } : null;
  const out = await runWithFallback("content_gen", runners, { env, keys, prefer: choice.provider });
  return { ...out.result, provider: out.provider };
}

/** Validate + moderate + dedupe + store. Returns { item, duplicate }. */
export async function publishSpec(store, rawSpec, { source, uid = "", provider = "", prompt = "", env = process.env, forceStatus = "" } = {}) {
  const v = C.validateSpec(rawSpec);
  if (!v.ok) throw httpError(400, `This design can't go in the library: ${v.errors.slice(0, 3).join("; ")}.`, { issues: v.errors });
  const q = C.qualityCheck(v.spec);
  if (q.score < MIN_QUALITY) throw httpError(400, `This design didn't pass the quality check: ${q.issues.slice(0, 3).join("; ")}.`, { issues: q.issues });
  const spec = q.fixed;
  delete spec.preview;
  const promptCheck = C.moderateText(prompt);
  if (!promptCheck.ok) throw httpError(400, promptCheck.reason, { code: "MODERATION" });
  const hash = C.specHash(spec);
  const dup = await store.findByHash(hash);
  if (dup) return { item: dup, duplicate: true, quality: q.score };
  const autoLive = String(env.LIBRARY_AUTO_PUBLISH || "true").toLowerCase() !== "false";
  const doc = {
    kind: spec.kind,
    title: spec.title,
    tags: spec.tags,
    tokens: tokensFor(spec),
    hash,
    spec,
    tier: "free",
    status: forceStatus || (autoLive && q.score >= 70 ? "live" : "pending"),
    source,
    provider,
    quality: q.score,
    createdBy: uid ? crypto.createHash("sha256").update(uid).digest("hex").slice(0, 16) : "",
    prompt: String(prompt || "").slice(0, 300),
    createdAt: Date.now(),
    uses: 0,
    reports: 0
  };
  const saved = await store.add(doc);
  return { item: saved, duplicate: false, quality: q.score };
}

// ------------------------------------------------------------------ seeding
/** Fill kinds below target. Uses AI when a provider is set up, otherwise on-device procedural variants. */
export async function seedLibrary(req, store, { env = process.env, perRun = Number(env.LIBRARY_SEED_PER_RUN) || 6, target = Number(env.LIBRARY_SEED_TARGET) || 24, useAi = true, budgetMs = 38_000, now = () => Date.now() } = {}) {
  const started = now();
  const counts = await store.counts();
  const needy = C.KIND_IDS.filter((k) => (counts[k] || 0) < target).sort((a, b) => (counts[a] || 0) - (counts[b] || 0));
  const made = [];
  const failed = [];
  let i = 0;
  // One function run has ~60 s: stop starting new AI designs after the time budget.
  while (made.length + failed.length < perRun && needy.length && now() - started < budgetMs) {
    const kind = needy[i % needy.length];
    const ideas = SEED_IDEAS[kind];
    const prompt = ideas[((counts[kind] || 0) + i) % ideas.length];
    i++;
    try {
      let spec;
      let provider = "procedural";
      if (useAi) {
        try {
          const r = await generateWithAi(req, { prompt, kind }, { env });
          spec = r.spec;
          provider = r.provider;
        } catch (err) {
          if (err?.status === 503) spec = null; // no AI configured: fall back below
          else throw err;
        }
      }
      if (!spec) spec = C.proceduralFromPrompt(prompt, kind, (counts[kind] || 0) + i);
      const r = await publishSpec(store, spec, { source: "seed", provider, prompt, env });
      if (!r.duplicate) {
        made.push({ id: r.item.id, kind, title: r.item.title, provider });
        counts[kind] = (counts[kind] || 0) + 1;
      } else failed.push({ kind, prompt, error: "duplicate" });
    } catch (err) {
      failed.push({ kind, prompt, error: String(err?.message || err).slice(0, 120) });
    }
    if (i > perRun * 3) break;
  }
  return { counts, made, failed };
}

// ------------------------------------------------------------------ handler
async function requireUser(req) {
  const { uid } = await resolveVerifiedUid(req);
  if (!uid) throw httpError(401, "Please sign in to use the Belvoid library AI.");
  return uid;
}

export async function handleLibrary(req, res, { env = process.env } = {}) {
  if (req.method === "OPTIONS") return res.status(200).end();
  const body = req.method === "POST" ? req.body || {} : {};
  const query = req.query || {};
  const action = String(query.action || body.action || "search").toLowerCase();
  try {
    if (action === "search" || action === "categories") {
      if (await enforceRateLimit(req, res, [{ name: "library-search", limit: 90, windowSec: 300 }, { name: "library-search-day", limit: 3000, windowSec: 86400 }])) return;
      const store = await storeFor(req);
      if (action === "categories") {
        const counts = store ? await store.counts().catch(() => ({})) : {};
        const kinds = C.KIND_IDS.map((k) => ({ id: k, label: C.KINDS[k].label, count: (counts[k] || 0) + STARTER.filter((s) => s.kind === k).length }));
        res.setHeader?.("Cache-Control", "public, s-maxage=120, stale-while-revalidate=600");
        return res.status(200).json({ ok: true, kinds, prices: LIBRARY_PRICES });
      }
      const q = String(query.q ?? body.q ?? "").slice(0, 120);
      const kind = C.KIND_IDS.includes(query.kind || body.kind) ? query.kind || body.kind : "";
      const limit = Math.max(1, Math.min(60, Number(query.limit || body.limit) || 40));
      const items = await searchLibrary(store, { q, kind, limit });
      res.setHeader?.("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
      return res.status(200).json({ ok: true, q, kind, items: items.map((d) => publicItem(d)), prices: LIBRARY_PRICES, strongMatch: STRONG_MATCH });
    }

    if (req.method !== "POST" && action !== "seed") return res.status(405).json({ error: "Method Not Allowed" });

    if (action === "generate") {
      const prompt = String(body.prompt || "").replace(/\s+/g, " ").trim().slice(0, 400);
      const kind = C.KIND_IDS.includes(body.kind) ? body.kind : "";
      if (prompt.length < 3) throw httpError(400, "Tell the AI what to make, for example: Diwali sale sticker with 50% OFF.");
      const mod = C.moderateText(prompt);
      if (!mod.ok) throw httpError(400, mod.reason, { code: "MODERATION" });
      const store = await storeFor(req);
      if (!store) throw httpError(503, "The library is not set up.");
      // Already in the library? Free, instant.
      if (!body.fresh) {
        const hits = await searchLibrary(store, { q: prompt, kind, limit: 1 });
        if (hits[0] && hits[0].score >= STRONG_MATCH && hits[0].source !== "starter") {
          return res.status(200).json({ ok: true, hit: true, item: publicItem(hits[0]), creditsCharged: 0 });
        }
      }
      const uid = await requireUser(req);
      if (
        await enforceRateLimit(req, res, [
          { name: "library-gen", key: `uid:${uid}`, limit: 20, windowSec: 600 },
          { name: "library-gen-day", key: `uid:${uid}`, limit: 120, windowSec: 86400 }
        ])
      ) return;
      const db = req._adminDb || (await getAdminDb(req));
      if (!db) throw httpError(503, "Credits service is not configured.");
      const runId = `lg_${String(body.runId || "").replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 80) || `${Date.now().toString(36)}${crypto.randomBytes(3).toString("hex")}`}`;
      const choice = aiChoice(body, "content_gen");
      const { result, billing } = await billAction(
        { req, db, uid, task: "content_gen", estimateInput: { seconds: 30 }, credits: LIBRARY_PRICES.generate, runId, kind: "library_generate", model: choice.model },
        async () => {
          const ai = await generateWithAi(req, { prompt, kind, choice }, { env });
          const r = await publishSpec(store, ai.spec, { source: "ai", uid, provider: ai.provider, prompt, env });
          r.provider = ai.provider;
          return r;
        }
      );
      return res.status(200).json({
        ok: true,
        hit: false,
        duplicate: result.duplicate,
        item: publicItem(result.item, { clean: true }),
        status: result.item.status,
        quality: result.quality,
        provider: result.provider,
        ...billingFields(billing)
      });
    }

    if (action === "publish") {
      const uid = await requireUser(req);
      if (await enforceRateLimit(req, res, [{ name: "library-pub", key: `uid:${uid}`, limit: 30, windowSec: 86400 }])) return;
      const db = req._adminDb || (await getAdminDb(req));
      const isAdmin = adminUids(env).has(uid);
      const pass = isAdmin ? { active: true } : await getPassStatus(db, uid);
      if (!pass?.active) throw httpError(403, "Publishing your own designs needs the Your own AI pass. You can still make items with credits.", { code: "BYOK_NO_PASS" });
      const store = await storeFor(req);
      if (!store) throw httpError(503, "The library is not set up.");
      const r = await publishSpec(store, body.spec, { source: isAdmin ? "admin" : "byok", uid, provider: String(body.provider || "own").slice(0, 20), prompt: String(body.prompt || ""), env });
      return res.status(200).json({ ok: true, duplicate: r.duplicate, item: publicItem(r.item, { clean: true }), status: r.item.status, quality: r.quality, creditsCharged: 0 });
    }

    if (action === "use") {
      if (await enforceRateLimit(req, res, [{ name: "library-use", limit: 120, windowSec: 600 }])) return;
      const store = await storeFor(req);
      const id = cleanId(body.id);
      if (id.startsWith("starter_")) return res.status(200).json({ ok: true, creditsCharged: 0 });
      const doc = store && id ? await store.get(id) : null;
      if (!doc || doc.status !== "live") throw httpError(404, "That library item is not available any more.");
      let reservation = null;
      if (doc.tier === "pro") {
        const uid = await requireUser(req);
        const db = req._adminDb || (await getAdminDb(req));
        // Plan holders (₹150 / ₹200 unlock) use Pro items free. Others pay once per item.
        const plan = await getPassStatus(db, uid).catch(() => ({ unlocked: false }));
        // One charge per user per item: the run id is stable, so using it again is free.
        if (!plan.unlocked) try {
          reservation = await reserveCreditAmount(db, uid, LIBRARY_PRICES.proUse, `lu_${id}_${crypto.createHash("sha256").update(uid).digest("hex").slice(0, 12)}`, "library_pro_use");
        } catch (err) {
          if (err?.code !== "RUN_ID_REUSED") throw err; // already paid for this item: free from now on
        }
      }
      await store.bump(id, "uses", 1).catch(() => {});
      return res.status(200).json({ ok: true, item: publicItem(doc, { clean: true }), creditsCharged: reservation?.required || 0, balanceAfter: reservation?.balanceAfter });
    }

    if (action === "report") {
      if (await enforceRateLimit(req, res, [{ name: "library-report", limit: 20, windowSec: 3600 }])) return;
      const store = await storeFor(req);
      const id = cleanId(body.id);
      const doc = store && id && !id.startsWith("starter_") ? await store.get(id) : null;
      if (!doc) return res.status(200).json({ ok: true });
      // Every report is kept for the admin page, but only 3 DIFFERENT signed-in people hide an item
      // on their own (one person or one IP could otherwise hide the whole library).
      const { uid } = await resolveVerifiedUid(req).catch(() => ({ uid: null }));
      const who = uid ? crypto.createHash("sha256").update(`report:${uid}`).digest("hex").slice(0, 16) : "";
      const reporters = Array.isArray(doc.reporters) ? doc.reporters.map(String).slice(0, 50) : [];
      if (who && reporters.includes(who)) return res.status(200).json({ ok: true, hidden: doc.status === "hidden", already: true });
      if (who) reporters.push(who);
      const reports = (Number(doc.reports) || 0) + 1;
      const hide = reporters.length >= 3 && doc.source !== "admin";
      await store.update(id, { reports, reporters, lastReport: String(body.reason || "").slice(0, 200), ...(hide ? { status: "hidden" } : {}) });
      return res.status(200).json({ ok: true, hidden: hide });
    }

    if (action === "admin" || action === "seed") {
      let isAdmin = false;
      let viaCron = false;
      const auth = String(req.headers?.authorization || "");
      if (action === "seed" && env.CRON_SECRET && safeEqual(auth, `Bearer ${env.CRON_SECRET}`)) viaCron = true;
      else isAdmin = adminUids(env).has(await requireUser(req));
      if (!isAdmin && !viaCron) throw httpError(403, "Only the Belvoid admin can do that.");
      const store = await storeFor(req);
      if (!store) throw httpError(503, "The library is not set up.");
      if (action === "seed") {
        if (String(env.LIBRARY_AUTOSEED || "true").toLowerCase() === "false" && viaCron) return res.status(200).json({ ok: true, skipped: "LIBRARY_AUTOSEED=false" });
        const out = await seedLibrary(req, store, { env, perRun: Math.max(1, Math.min(12, Number(body.count) || Number(env.LIBRARY_SEED_PER_RUN) || 6)) });
        return res.status(200).json({ ok: true, ...out });
      }
      const op = String(body.op || "list");
      if (op === "list") {
        const status = ["live", "pending", "hidden"].includes(body.status) ? body.status : "pending";
        const rows = await store.byStatus(status, 100);
        return res.status(200).json({ ok: true, items: rows.map((d) => ({ ...publicItem(d, { clean: true }), status: d.status, reports: d.reports || 0, quality: d.quality, prompt: d.prompt || "" })) });
      }
      const id = cleanId(body.id);
      if (!id || !(await store.get(id))) throw httpError(404, "No such item.");
      if (op === "status" && ["live", "pending", "hidden"].includes(body.status)) await store.update(id, body.status === "live" ? { status: "live", reports: 0 } : { status: body.status });
      else if (op === "tier" && ["free", "pro"].includes(body.tier)) await store.update(id, { tier: body.tier });
      else if (op === "delete") await store.remove(id);
      else throw httpError(400, "Unknown admin change.");
      return res.status(200).json({ ok: true });
    }

    throw httpError(400, "Unknown library action.");
  } catch (err) {
    if (!(Number(err?.status) < 500)) console.error("[library]", action, err?.message || err);
    return sendError(res, err);
  }
}
