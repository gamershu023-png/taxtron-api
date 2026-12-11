// node tests/ai-fallback.test.mjs — provider fallback (Sarvam / Claude / Gemini) + voice tools on credits.
import assert from "node:assert/strict";

process.env.GEMINI_API_KEY = "g-key";
process.env.SARVAM_API_KEY = "s-key";
process.env.ANTHROPIC_API_KEY = "a-key";
delete process.env.FIREBASE_SERVICE_ACCOUNT;
delete process.env.AI_PROVIDERS_OFF;

const fb = await import("../api/_lib/ai-fallback.js");
const voice = await import("../api/_lib/voice-tools.js");
const listen = (await import("../api/listen-analyze.js")).default;
const core = await import("../desktop/voice-core.js");

const quiet = { warn() {} };
const ok = (v) => async () => v;
const boom = (msg = "down") => async () => {
  throw Object.assign(new Error(msg), { status: 503 });
};

// ---------------------------------------------------------------- order table
assert.deepEqual(fb.plannedOrder("voiceover", process.env), ["sarvam", "gemini"]);
assert.deepEqual(fb.plannedOrder("translate", process.env), ["sarvam", "claude", "gemini"]);
assert.deepEqual(fb.plannedOrder("highlights", process.env), ["claude", "gemini", "sarvam"]);
assert.deepEqual(fb.plannedOrder("reframe", process.env), ["gemini", "claude"]);
assert.deepEqual(fb.plannedOrder("nope", process.env), []);
// every task has at least one provider and only known providers
for (const [task, list] of Object.entries(fb.FALLBACK_ORDER)) {
  assert.ok(list.length >= 1, task);
  for (const p of list) assert.ok(fb.PROVIDERS.includes(p), `${task}:${p}`);
}
// env override moves a provider first, ignores unknown names, can't add an incapable one
assert.deepEqual(fb.plannedOrder("translate", { AI_ORDER_TRANSLATE: "gemini, openai" }), ["gemini", "sarvam", "claude"]);
assert.deepEqual(fb.plannedOrder("voiceover", { AI_ORDER_VOICEOVER: "claude" }), ["sarvam", "gemini"]);
// a provider can be switched off everywhere
assert.deepEqual(fb.plannedOrder("translate", { AI_PROVIDERS_OFF: "sarvam" }), ["claude", "gemini"]);

// ---------------------------------------------------------------- runWithFallback
fb.resetProviderHealth();
{
  const r = await fb.runWithFallback("translate", { sarvam: ok("S"), claude: ok("C"), gemini: ok("G") }, { log: quiet });
  assert.equal(r.provider, "sarvam");
  assert.equal(r.result, "S");
  assert.deepEqual(r.tried, []);
}
{
  const r = await fb.runWithFallback("translate", { sarvam: boom(), claude: boom(), gemini: ok("G") }, { log: quiet });
  assert.equal(r.provider, "gemini");
  assert.deepEqual(r.tried.map((t) => t.provider), ["sarvam", "claude"]);
}
// providers without a key are skipped
{
  fb.resetProviderHealth();
  const env = { GEMINI_API_KEY: "g" };
  const r = await fb.runWithFallback("translate", { sarvam: ok("S"), claude: ok("C"), gemini: ok("G") }, { env, log: quiet });
  assert.equal(r.provider, "gemini");
}
// nothing configured -> 503
await assert.rejects(fb.runWithFallback("voiceover", { sarvam: ok(1), gemini: ok(2) }, { env: {}, log: quiet }), (e) => e.status === 503);
// everything fails -> 502-class error with the list of tries
fb.resetProviderHealth();
await assert.rejects(
  fb.runWithFallback("voiceover", { sarvam: boom("s down"), gemini: async () => { throw Object.assign(new Error("bad"), { status: 400 }); } }, { log: quiet }),
  (e) => e.status === 502 && e.tried.length === 2 && e.tried[0].provider === "sarvam"
);
// a user error stops at once (another provider would fail the same way)
{
  fb.resetProviderHealth();
  let geminiCalled = false;
  await assert.rejects(
    fb.runWithFallback("voiceover", { sarvam: async () => { throw Object.assign(new Error("empty"), { userError: true, status: 400 }); }, gemini: async () => { geminiCalled = true; return 1; } }, { log: quiet }),
    (e) => e.status === 400
  );
  assert.equal(geminiCalled, false);
}
// circuit breaker: 3 failures in a row -> provider moves to the back for 2 minutes
{
  fb.resetProviderHealth();
  for (let i = 0; i < fb.BREAKER.failures; i++) {
    await fb.runWithFallback("voiceover", { sarvam: boom(), gemini: ok("G") }, { log: quiet });
  }
  let sarvamCalls = 0;
  const r = await fb.runWithFallback("voiceover", { sarvam: async () => { sarvamCalls++; return "S"; }, gemini: ok("G") }, { log: quiet });
  assert.equal(r.provider, "gemini");
  assert.equal(sarvamCalls, 0);
  assert.deepEqual(fb.availableProviders("voiceover", { sarvam: ok(1), gemini: ok(1) }), ["gemini", "sarvam"]);
  // cooling providers are still tried last
  const r2 = await fb.runWithFallback("voiceover", { sarvam: ok("S"), gemini: boom() }, { log: quiet });
  assert.equal(r2.provider, "sarvam");
  // after the cool-down it is first again
  assert.deepEqual(fb.availableProviders("voiceover", { sarvam: ok(1), gemini: ok(1) }, { now: Date.now() + fb.BREAKER.coolMs + 1000 }), ["sarvam", "gemini"]);
  fb.resetProviderHealth();
}

// ---------------------------------------------------------------- prices agree between server and app
for (const n of [1, 299, 300, 301, 600]) assert.equal(voice.voiceoverCost("x".repeat(n)), core.voiceoverCost("x".repeat(n)));
assert.equal(voice.voiceoverCost("x".repeat(600)), 2);
assert.equal(core.VOICE_PRICES.translatePerRun, voice.VOICE_PRICES.translatePerRun);
assert.equal(core.VOICE_PRICES.scriptPerRun, voice.VOICE_PRICES.scriptPerRun);
assert.equal(core.VOICEOVER_MAX_CHARS, voice.VOICEOVER_MAX_CHARS);
assert.deepEqual(core.VOICES.map((v) => v.id), voice.VOICES.map((v) => v.id));
assert.deepEqual(Object.keys(core.VOICE_LANGS), Object.keys(voice.VOICE_LANGS));

// ---------------------------------------------------------------- splitting long scripts (app side)
{
  const long = Array.from({ length: 30 }, (_, i) => `Yeh line number ${i + 1} hai, aur hum aage badh rahe hain.`).join(" ");
  const parts = core.splitScript(long);
  assert.ok(parts.length >= 3);
  for (const p of parts) assert.ok(p.length <= core.VOICEOVER_MAX_CHARS && p.length > 0);
  assert.equal(parts.join(" ").replace(/\s+/g, " "), long.replace(/\s+/g, " "));
  assert.equal(core.scriptCost(long), parts.reduce((a, p) => a + core.voiceoverCost(p), 0));
  // one giant word-less blob still splits under the limit
  const blob = "a".repeat(1500);
  assert.ok(core.splitScript(blob).every((p) => p.length <= core.VOICEOVER_MAX_CHARS));
  assert.deepEqual(core.splitScript("   "), []);
  // Hindi danda ends a sentence too
  assert.equal(core.splitScript("नमस्ते दोस्तों। आज हम बात करेंगे।").length, 1);
}

// ---------------------------------------------------------------- endpoint: voiceover / translate / script on credits
function fakeDb(balance = 30) {
  const store = new Map([["users/alice/wallet/main", { balance }]]);
  const snap = (path) => ({ exists: store.has(path), data: () => (store.has(path) ? { ...store.get(path) } : undefined) });
  const write = (r, data, opts) => store.set(r.path, opts?.merge ? { ...(store.get(r.path) || {}), ...data } : { ...data });
  return {
    store,
    balance: () => store.get("users/alice/wallet/main").balance,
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

/** fetch stub: routes by URL to handlers returning [status, json]. Records calls. */
function fakeFetch(routes) {
  const calls = [];
  const fn = async (url, init) => {
    const body = init?.body ? JSON.parse(init.body) : null;
    calls.push({ url, body, headers: init?.headers });
    const key = Object.keys(routes).find((k) => url.includes(k));
    if (!key) throw new Error(`unexpected fetch ${url}`);
    const [status, json] = await routes[key](body, calls.length);
    return { ok: status >= 200 && status < 300, status, json: async () => json };
  };
  fn.calls = calls;
  return fn;
}

async function assist(body, { db, fetchImpl, genAI = null, signedIn = true }) {
  const req = {
    method: "POST",
    query: { action: "assist" },
    body,
    headers: { "x-real-ip": "1.2.3.4", ...(signedIn ? { authorization: "Bearer tok_alice" } : {}) },
    _adminAuth: adminAuth,
    _adminDb: db,
    _skipRateLimit: true,
    _fetch: fetchImpl,
    _genAI: genAI
  };
  const out = { status: 0, body: undefined };
  const res = {
    setHeader() {},
    status(c) { out.status = c; return this; },
    json(d) { out.body = d; return this; },
    end() { return this; }
  };
  const origWarn = console.warn;
  console.warn = () => {};
  try {
    await listen(req, res);
  } finally {
    console.warn = origWarn;
  }
  return out;
}

const mp3 = Buffer.from("ID3fake-mp3").toString("base64");
const pcm = Buffer.alloc(480 * 2).toString("base64");
const script = "Namaste doston! Aaj hum seekhenge ki Reels kaise banate hain.";

// prices task lists the voice options and fallbacks (no keys leak)
{
  const r = await assist({ task: "prices" }, { db: fakeDb(), fetchImpl: fakeFetch({}) });
  assert.equal(r.status, 200);
  assert.equal(r.body.voice.maxChars, 600);
  assert.deepEqual(r.body.fallbacks.voiceover, ["sarvam", "gemini"]);
  assert.ok(!JSON.stringify(r.body).includes("s-key"));
}

// sign-in required, empty script refused before charging
{
  const db = fakeDb();
  assert.equal((await assist({ task: "voiceover", text: script }, { db, fetchImpl: fakeFetch({}), signedIn: false })).status, 401);
  const r = await assist({ task: "voiceover", text: "  " }, { db, fetchImpl: fakeFetch({}) });
  assert.equal(r.status, 400);
  assert.equal(db.balance(), 30);
  const big = await assist({ task: "voiceover", text: "x".repeat(601) }, { db, fetchImpl: fakeFetch({}) });
  assert.equal(big.status, 400);
}

// Sarvam works: bulbul v3 body, mp3 back, credits charged
{
  fb.resetProviderHealth();
  const db = fakeDb();
  const f = fakeFetch({ "api.sarvam.ai/text-to-speech": () => [200, { audios: [mp3] }] });
  const r = await assist({ task: "voiceover", text: script, language: "hi-IN", voice: "shubh", pace: 1.1, runId: "a1" }, { db, fetchImpl: f });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.provider, "sarvam");
  assert.equal(r.body.mimeType, "audio/mpeg");
  assert.equal(r.body.audioBase64, mp3);
  assert.equal(r.body.creditsCharged, voice.voiceoverCost(script));
  assert.equal(db.balance(), 30 - voice.voiceoverCost(script));
  const sent = f.calls[0];
  assert.equal(sent.headers["api-subscription-key"], "s-key");
  assert.equal(sent.body.text, script);
  assert.equal(sent.body.language_code, "hi-IN");
  assert.equal(sent.body.speaker, "shubh");
  assert.equal(sent.body.model, "bulbul:v3");
}

// Sarvam down -> Gemini TTS takes over, headerless PCM becomes a WAV, same price
{
  fb.resetProviderHealth();
  const db = fakeDb();
  const f = fakeFetch({
    "api.sarvam.ai/text-to-speech": () => [500, { error: { message: "internal" } }],
    "generativelanguage.googleapis.com": () => [200, { candidates: [{ content: { parts: [{ inlineData: { mimeType: "audio/L16;codec=pcm;rate=24000", data: pcm } }] } }] }]
  });
  const r = await assist({ task: "voiceover", text: script, voice: "priya", runId: "a2" }, { db, fetchImpl: f });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.provider, "gemini");
  assert.deepEqual(r.body.fellBack, ["sarvam"]);
  assert.equal(r.body.mimeType, "audio/wav");
  const wav = Buffer.from(r.body.audioBase64, "base64");
  assert.equal(wav.subarray(0, 4).toString("latin1"), "RIFF");
  assert.equal(wav.readUInt32LE(24), 24000);
  assert.equal(wav.length, 44 + 960);
  const g = f.calls.find((c) => c.url.includes("googleapis"));
  assert.match(g.url, /gemini-3\.8-flash-tts:generateContent/);
  assert.equal(g.headers["x-goog-api-key"], "g-key");
  assert.deepEqual(g.body.generationConfig.responseModalities, ["AUDIO"]);
  assert.equal(g.body.generationConfig.speechConfig.voiceConfig.voice, "Kore");
  assert.equal(db.balance(), 30 - voice.voiceoverCost(script));
}

// Gemini replying with a full WAV is passed through
{
  fb.resetProviderHealth();
  const wavIn = Buffer.concat([Buffer.from("RIFF"), Buffer.alloc(60)]).toString("base64");
  const f = fakeFetch({
    "api.sarvam.ai": () => [429, { error: { message: "rate" } }],
    "googleapis.com": () => [200, { candidates: [{ content: { parts: [{ inlineData: { mimeType: "audio/wav", data: wavIn } }] } }] }]
  });
  const r = await assist({ task: "voiceover", text: script, runId: "a3" }, { db: fakeDb(), fetchImpl: f });
  assert.equal(r.body.audioBase64, wavIn);
}

// every provider fails -> nothing charged, plain message
{
  fb.resetProviderHealth();
  const db = fakeDb();
  const f = fakeFetch({ "api.sarvam.ai": () => [500, {}], "googleapis.com": () => [503, {}] });
  const r = await assist({ task: "voiceover", text: script, runId: "a4" }, { db, fetchImpl: f });
  assert.ok(r.status >= 500);
  assert.match(r.body.error, /Nothing was charged/);
  assert.equal(db.balance(), 30);
}

// not enough credits -> 402 before any provider call
{
  fb.resetProviderHealth();
  const f = fakeFetch({ "api.sarvam.ai": () => [200, { audios: [mp3] }] });
  const r = await assist({ task: "voiceover", text: "x".repeat(600), runId: "a5" }, { db: fakeDb(1), fetchImpl: f });
  assert.equal(r.status, 402);
  assert.equal(f.calls.length, 0);
}

// Hinglish via Sarvam mayura (code-mixed, roman)
{
  fb.resetProviderHealth();
  const db = fakeDb();
  const f = fakeFetch({ "api.sarvam.ai/translate": () => [200, { translated_text: "Aaj ka offer zabardast hai!" }] });
  const r = await assist({ task: "translate", text: "Today's offer is amazing!", target: "hinglish", runId: "t1" }, { db, fetchImpl: f });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.text, "Aaj ka offer zabardast hai!");
  assert.equal(r.body.provider, "sarvam");
  assert.equal(f.calls[0].body.mode, "code-mixed");
  assert.equal(f.calls[0].body.output_script, "roman");
  assert.equal(f.calls[0].body.model, "mayura:v1");
  assert.equal(db.balance(), 29);
}

// Sarvam translate down -> Claude does Sarvam's job
{
  fb.resetProviderHealth();
  const f = fakeFetch({
    "api.sarvam.ai/translate": () => [500, {}],
    "api.anthropic.com": () => [200, { model: "claude-sonnet-5-5", stop_reason: "end_turn", content: [{ type: "text", text: '{"text":"आज का ऑफर शानदार है!"}' }], usage: {} }]
  });
  const r = await assist({ task: "translate", text: "Today's offer is amazing!", target: "hi-IN", runId: "t2" }, { db: fakeDb(), fetchImpl: f });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.provider, "claude");
  assert.equal(r.body.text, "आज का ऑफर शानदार है!");
}

// Sarvam + Claude down -> Gemini
{
  fb.resetProviderHealth();
  const f = fakeFetch({ "api.sarvam.ai": () => [500, {}], "api.anthropic.com": () => [529, { error: { message: "overloaded" } }] });
  const genAI = {
    getGenerativeModel: () => ({
      generateContent: async () => ({ response: { text: () => '{"text":"Aaj ka offer"}', candidates: [{ finishReason: "STOP" }], usageMetadata: {} } })
    })
  };
  const r = await assist({ task: "translate", text: "Today's offer", target: "hinglish", runId: "t3" }, { db: fakeDb(), fetchImpl: f, genAI });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.provider, "gemini");
  assert.deepEqual(r.body.fellBack, ["sarvam", "claude"]);
}

// script writer: Claude first, Sarvam 105B stands in
{
  fb.resetProviderHealth();
  const f = fakeFetch({
    "api.anthropic.com": () => [500, { error: { message: "down" } }],
    "api.sarvam.ai/v1/chat/completions": () => [200, { choices: [{ message: { content: '{"text":"Ruko! Diwali sale shuru."}' } }] }]
  });
  const r = await assist({ task: "voice_script", brief: "Diwali sale at my sweet shop", seconds: 20, runId: "s1" }, { db: fakeDb(), fetchImpl: f });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.provider, "sarvam");
  assert.equal(r.body.text, "Ruko! Diwali sale shuru.");
  const chat = f.calls.find((c) => c.url.includes("chat/completions"));
  assert.equal(chat.body.model, "sarvam-105b");
}

// best clips: Claude fails -> Gemini; reframe: Gemini fails -> Claude vision
{
  fb.resetProviderHealth();
  const sentences = Array.from({ length: 6 }, (_, i) => ({ text: `Sentence ${i}`, ts: i * 10, te: i * 10 + 9 }));
  const f = fakeFetch({ "api.anthropic.com": () => [500, { error: { message: "down" } }] });
  const genAI = {
    getGenerativeModel: () => ({
      generateContent: async () => ({ response: { text: () => JSON.stringify({ clips: [{ startSentence: 0, endSentence: 2, title: "T", hook: "H", reason: "R", score: 80 }] }), candidates: [{ finishReason: "STOP" }], usageMetadata: {} } })
    })
  };
  const r = await assist({ task: "highlights", sentences, runId: "h1" }, { db: fakeDb(), fetchImpl: f, genAI });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.clips.length, 1);
}
{
  fb.resetProviderHealth();
  const f = fakeFetch({
    "api.anthropic.com": (body) => {
      assert.equal(body.messages[0].content.filter((b) => b.type === "image").length, 2);
      return [200, { model: "claude-sonnet-5-5", stop_reason: "end_turn", content: [{ type: "text", text: '{"frames":[{"i":0,"found":true,"box_2d":[100,400,900,600]},{"i":1,"found":false}]}' }], usage: {} }];
    }
  });
  const genAI = { getGenerativeModel: () => ({ generateContent: async () => { throw Object.assign(new Error("Service Unavailable"), { status: 503 }); } }) };
  const frames = [{ t: 0, jpegBase64: "AAAA" }, { t: 1, jpegBase64: "BBBB" }];
  const r = await assist({ task: "reframe", frames, runId: "r1" }, { db: fakeDb(), fetchImpl: f, genAI });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.points[0].x, 0.5);
  assert.equal(r.body.points[1].x, null);
}

console.log("ai-fallback: all tests passed");
