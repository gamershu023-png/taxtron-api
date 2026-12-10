// node tests/ai-tools.test.mjs — transcription / best clips / reframe endpoints with stubbed AI + wallet.
import assert from "node:assert/strict";

process.env.GEMINI_API_KEY = "test-key";
delete process.env.ANTHROPIC_API_KEY;
delete process.env.FIREBASE_SERVICE_ACCOUNT;

const listen = (await import("../api/listen-analyze.js")).default;
const { transcribeChunkCost, highlightsCost, sanitizeChunkWords, framesToPoints } = await import("../api/_lib/ai-tools.js");
const { buildAnthropicBody, isClaude5Model, DEFAULT_CLAUDE_SONNET_MODEL } = await import("../api/_lib/ai-router.js");
const core = await import("../desktop/transcript-core.js");

function fakeDb(balance = 30) {
  const store = new Map([["users/alice/wallet/main", { balance }]]);
  const snap = (path) => ({ exists: store.has(path), data: () => (store.has(path) ? { ...store.get(path) } : undefined) });
  const write = (r, data, opts) => store.set(r.path, opts?.merge ? { ...(store.get(r.path) || {}), ...data } : { ...data });
  return {
    store,
    doc: (path) => ({ path, get: async () => snap(path) }),
    async runTransaction(fn) {
      const pending = [];
      const out = await fn({ get: async (r) => snap(r.path), set: (r, d, o) => pending.push([r, d, o]) });
      for (const p of pending) write(...p);
      return out;
    }
  };
}
const adminAuth = { verifyIdToken: async (t) => ({ uid: t.slice(4) }) };

function fakeGenAI(replyFor) {
  const calls = [];
  return {
    calls,
    getGenerativeModel(cfg) {
      return {
        async generateContent(req) {
          calls.push({ cfg, req });
          const reply = replyFor(cfg, req, calls.length);
          if (reply instanceof Error) throw reply;
          return { response: { text: () => JSON.stringify(reply), candidates: [{ finishReason: "STOP" }], usageMetadata: {} } };
        }
      };
    }
  };
}

async function call({ action, body, db, genAI, signedIn = true }) {
  const req = {
    method: "POST",
    query: { action },
    body,
    headers: { "x-real-ip": "1.2.3.4", ...(signedIn ? { authorization: "Bearer tok_alice" } : {}) },
    _adminAuth: adminAuth,
    _adminDb: db,
    _skipRateLimit: true,
    _genAI: genAI
  };
  const out = { status: 0, body: undefined };
  const res = {
    setHeader() {},
    status(c) { out.status = c; return this; },
    json(d) { out.body = d; return this; },
    end() { return this; }
  };
  await listen(req, res);
  return out;
}

const audio = Buffer.from("fake-mp3-bytes").toString("base64");

// prices agree between server and app
for (const d of [5, 59, 62.5, 122, 185]) assert.equal(transcribeChunkCost(d), core.chunkCost(d));
assert.equal(highlightsCost(600), 3);
assert.equal(highlightsCost(3600), 9);

// sign-in required
{
  const r = await call({ action: "transcribe", body: { audioBase64: audio, durationSec: 30 }, db: fakeDb(), genAI: fakeGenAI(() => ({})), signedIn: false });
  assert.equal(r.status, 401);
}

// transcription charges per minute and returns clean words
{
  const db = fakeDb(30);
  const genAI = fakeGenAI(() => ({ language: "hinglish", words: [{ t: "Namaste", s: 0.2, e: 0.7 }, { t: "doston,", s: 0.75, e: 1.2 }, { t: "", s: 2, e: 3 }] }));
  const r = await call({ action: "transcribe", body: { audioBase64: audio, durationSec: 122, runId: "job1_0", scriptPref: "latin" }, db, genAI });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.words.length, 2);
  assert.equal(r.body.creditsCharged, 2);
  assert.equal(db.store.get("users/alice/wallet/main").balance, 28);
  const sys = genAI.calls[0].cfg.systemInstruction;
  assert.match(sys, /Latin letters/);
  // Same audio again: served from cache, no charge.
  const again = await call({ action: "transcribe", body: { audioBase64: audio, durationSec: 122, runId: "job1_0b", scriptPref: "latin" }, db, genAI });
  assert.equal(again.body.creditsCharged, 0);
  assert.equal(db.store.get("users/alice/wallet/main").balance, 28);
}

// AI failure refunds in full
{
  const db = fakeDb(30);
  const err = Object.assign(new Error("bad request"), { status: 400 });
  const r = await call({ action: "transcribe", body: { audioBase64: Buffer.from("other").toString("base64"), durationSec: 60, runId: "job2_0" }, db, genAI: fakeGenAI(() => err) });
  assert.equal(r.status, 400);
  assert.equal(db.store.get("users/alice/wallet/main").balance, 30, "refunded");
}

// not enough credits
{
  const r = await call({ action: "transcribe", body: { audioBase64: Buffer.from("x3").toString("base64"), durationSec: 180, runId: "j3" }, db: fakeDb(1), genAI: fakeGenAI(() => ({ words: [] })) });
  assert.equal(r.status, 402);
  assert.equal(r.body.required, 3);
}

// too long a chunk is refused before charging
{
  const r = await call({ action: "transcribe", body: { audioBase64: audio, durationSec: 400 }, db: fakeDb(), genAI: fakeGenAI(() => ({})) });
  assert.equal(r.status, 400);
}

// highlights (Gemini path when no Anthropic key)
{
  const db = fakeDb(30);
  const sentences = Array.from({ length: 30 }, (_, i) => ({ text: `Sentence ${i}.`, ts: i * 5, te: i * 5 + 4.5 }));
  const genAI = fakeGenAI(() => ({ clips: [{ startSentence: 2, endSentence: 8, title: "Big idea", hook: "h", reason: "r", score: 88 }] }));
  const r = await call({ action: "assist", body: { task: "highlights", sentences, count: 3, maxSec: 60 }, db, genAI });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.clips[0].title, "Big idea");
  assert.equal(r.body.creditsCharged, 3);
  const picked = core.sanitizeHighlights(r.body.clips, core.sentencesFromWords([]).length ? [] : sentences.map((s, i) => ({ ...s, i })));
  assert.equal(picked.length, 1);
}

// reframe
{
  const db = fakeDb(30);
  const frames = [0, 1, 2].map((t) => ({ t, jpegBase64: Buffer.from(`jpg${t}`).toString("base64") }));
  const genAI = fakeGenAI(() => ({ frames: [{ i: 0, found: true, box_2d: [100, 600, 900, 800] }, { i: 1, found: false }, { i: 2, found: true, box_2d: [0, 0, 1000, 200] }] }));
  const r = await call({ action: "assist", body: { task: "reframe", frames }, db, genAI });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.points[0].x, 0.7);
  assert.equal(r.body.points[1].x, null);
  assert.equal(r.body.points[2].x, 0.1);
  assert.equal(db.store.get("users/alice/wallet/main").balance, 29);
}

// helpers
assert.deepEqual(sanitizeChunkWords([{ t: "a", s: 1500, e: 1900 }], 10), [{ t: "a", s: 1.5, e: 1.9 }]);
assert.equal(framesToPoints([{ t: 0 }], []).length, 1);

// Claude 5 request shape: no temperature, effort set, room for thinking
assert.equal(DEFAULT_CLAUDE_SONNET_MODEL, "claude-sonnet-5-5");
assert.ok(isClaude5Model("claude-sonnet-5-5") && !isClaude5Model("claude-sonnet-4-20250514"));
{
  const b = buildAnthropicBody({ model: "claude-sonnet-5-5", maxOutputTokens: 8192, temperature: 0.3, effort: "low", system: "s", userPrompt: "u" });
  assert.equal(b.temperature, undefined);
  assert.equal(b.output_config.effort, "low");
  assert.ok(b.max_tokens >= 16000);
  const old = buildAnthropicBody({ model: "claude-sonnet-4-20250514", temperature: 0.3 });
  assert.equal(old.temperature, 0.3);
  assert.equal(old.output_config, undefined);
}

console.log("ai-tools: all tests passed");
