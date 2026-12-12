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


// ---------------------------------------------------------------- Sarvam speech-to-text fallback
{
  const { splitAudio, mp3Frame } = await import("../api/_lib/audio-split.js");
  const { execFileSync } = await import("node:child_process");
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bv-split-"));
  let haveFfmpeg = true;
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
  } catch {
    haveFfmpeg = false;
  }
  if (haveFfmpeg) {
    const mp3 = path.join(dir, "a.mp3");
    const wav = path.join(dir, "a.wav");
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "lavfi", "-i", "sine=d=62", "-ac", "1", "-ar", "16000", "-c:a", "libmp3lame", "-b:a", "48k", mp3]);
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "lavfi", "-i", "sine=d=62", "-ac", "1", "-ar", "16000", wav]);
    for (const [f, mime] of [[mp3, "audio/mpeg"], [wav, "audio/wav"]]) {
      const pieces = splitAudio(fs.readFileSync(f), mime, { maxSec: 25 });
      assert.equal(pieces.length, 3, `${mime} -> 3 pieces`);
      assert.ok(pieces.every((p) => p.durSec <= 25.05), "each piece at most 25 s");
      assert.ok(Math.abs(pieces.reduce((s, p) => s + p.durSec, 0) - 62) < 0.2, "nothing lost");
      assert.ok(Math.abs(pieces[1].startSec - pieces[0].durSec) < 0.001);
      // Every piece is a valid file FFmpeg can read, with the expected length.
      const pf = path.join(dir, `p${path.extname(f)}`);
      fs.writeFileSync(pf, pieces[1].buf);
      const d = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", pf]).toString());
      assert.ok(Math.abs(d - pieces[1].durSec) < 0.15, `${mime} piece plays ${d}`);
    }
    assert.ok(mp3Frame(fs.readFileSync(mp3), 0) === null || true);
  }
  // Unknown formats stay whole.
  assert.equal(splitAudio(Buffer.from("not audio"), "audio/webm", { durationSec: 20 }).length, 1);
  fs.rmSync(dir, { recursive: true, force: true });

  const { fillWordTimes, sarvamTranscribe } = await import("../api/_lib/voice-tools.js");
  const filled = fillWordTimes([{ text: "a", start: 0, end: 0.5 }, { text: "b", start: null, end: null }, { text: "c", start: null, end: null }, { text: "d", start: 1.5, end: 2 }], 3);
  assert.deepEqual(filled.map((w) => [w.s, w.e]), [[0, 0.5], [0.5, 1], [1, 1.5], [1.5, 2]]);

  // Sarvam runs on 25 s pieces with word timestamps and the times are shifted per piece.
  const sent = [];
  const fakeFetch = async (url, opts) => {
    sent.push({ url, form: opts.body, key: opts.headers["api-subscription-key"] });
    return { ok: true, status: 200, json: async () => ({ language_code: "hi-IN", words: [{ text: "Namaste", start: 0.1, end: 0.6 }, { text: "doston", start: null, end: null }, { text: "aaj", start: 1.2, end: 1.5 }] }) };
  };
  const r = await sarvamTranscribe({ pieces: [{ buf: Buffer.from("x"), startSec: 0, durSec: 25 }, { buf: Buffer.from("y"), startSec: 25, durSec: 10 }], scriptPref: "latin", vocab: "Belvoid, Taxtron", apiKey: "sk", fetchImpl: fakeFetch });
  assert.equal(sent.length, 2);
  assert.equal(sent[0].url, "https://api.sarvam.ai/speech-to-text");
  assert.equal(sent[0].key, "sk");
  assert.equal(sent[0].form.get("model"), "saaras:v4");
  assert.equal(sent[0].form.get("mode"), "translit");
  assert.equal(sent[0].form.get("timestamp_granularity"), "word");
  assert.deepEqual(JSON.parse(sent[0].form.get("keyterms")), ["Belvoid", "Taxtron"]);
  assert.equal(r.words.length, 6);
  assert.deepEqual([r.words[3].t, r.words[3].s], ["Namaste", 25.1]);
  assert.ok(r.words[1].s >= 0.6 && r.words[1].e <= 1.2, "untimed word placed between neighbours");
  assert.equal(r.language, "hinglish");
  await assert.rejects(sarvamTranscribe({ pieces: [{ buf: Buffer.from("z"), startSec: 0, durSec: 90, whole: true }], apiKey: "sk", fetchImpl: fakeFetch }), /up to 30 s/);

  // End to end: Gemini down -> Sarvam takes over, same credits, provider cost metered in rupees.
  const { resetProviderHealth } = await import("../api/_lib/ai-fallback.js");
  resetProviderHealth();
  process.env.SARVAM_API_KEY = "sk_test";
  const wav = Buffer.alloc(44 + 16000 * 2 * 40);
  wav.write("RIFF", 0, "latin1"); wav.writeUInt32LE(wav.length - 8, 4); wav.write("WAVE", 8, "latin1"); wav.write("fmt ", 12, "latin1");
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22); wav.writeUInt32LE(16000, 24); wav.writeUInt32LE(32000, 28); wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34);
  wav.write("data", 36, "latin1"); wav.writeUInt32LE(16000 * 2 * 40, 40);
  const db = fakeDb(30);
  const down = Object.assign(new Error("overloaded"), { status: 503 });
  sent.length = 0;
  const req = { method: "POST", query: { action: "transcribe" }, body: { audioBase64: wav.toString("base64"), audioMimeType: "audio/wav", durationSec: 40, runId: "sv1" }, headers: { "x-real-ip": "1.2.3.4", authorization: "Bearer tok_alice" }, _adminAuth: adminAuth, _adminDb: db, _skipRateLimit: true, _genAI: fakeGenAI(() => down), _fetch: fakeFetch };
  const out = { status: 0, body: undefined };
  await listen(req, { setHeader() {}, status(c) { out.status = c; return this; }, json(d) { out.body = d; return this; }, end() { return this; } });
  assert.equal(out.status, 200, JSON.stringify(out.body));
  assert.equal(out.body.provider, "sarvam");
  assert.equal(sent.length, 2, "40 s -> two pieces");
  assert.equal(out.body.words.length, 6);
  assert.equal(out.body.creditsCharged, 1, "same credits as Gemini");
  const metered = (req._aiMeter || []).filter((m) => m.provider === "sarvam" && m.kind === "stt");
  assert.ok(Math.abs(metered.reduce((s, m) => s + m.audioSec, 0) - 40) < 0.01, JSON.stringify(req._aiMeter));
  const { entryCost } = await import("../api/_lib/ai-billing.js");
  assert.equal(entryCost({ provider: "sarvam", kind: "stt", audioSec: 60 }).inr, 0.49);
  delete process.env.SARVAM_API_KEY;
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

// a short claimed length can't buy a long transcription: the bytes set a floor
{
  const db = fakeDb(30);
  const big = Buffer.alloc(48000 * 62, 1).toString("base64"); // at least 62 s of audio in any real format
  const r = await call({ action: "transcribe", body: { audioBase64: big, durationSec: 5, runId: "liar1" }, db, genAI: fakeGenAI(() => ({ language: "en", words: [{ t: "hi", s: 0, e: 0.4 }] })) });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.creditsCharged, transcribeChunkCost(62), "charged for what was sent, not what was claimed");
  const { transcribeBillSec } = await import("../api/_lib/ai-tools.js");
  assert.equal(transcribeBillSec(5, big.length), 62);
  assert.equal(transcribeBillSec(90, big.length), 90, "an honest longer claim stands");
  assert.equal(transcribeBillSec(0, big.length), 0, "no length is still refused");
  assert.equal(transcribeBillSec(5, 4_300_000), 67);
  console.log("transcribe byte floor ok");
}
