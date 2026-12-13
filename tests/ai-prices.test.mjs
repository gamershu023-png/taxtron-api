// node tests/ai-prices.test.mjs — the shared price table (edit/ai-prices.js) that the server,
// Belvoid Studio and belvoid.com/pricing all use, the AI roles and levels, and the "own AI" task
// runner (desktop/own-ai-tasks.js) against fake Claude / OpenRouter / Gemini replies.
import assert from "node:assert/strict";
import fs from "node:fs";

const P = await import("../edit/ai-prices.js");
const own = await import("../desktop/own-ai-tasks.js");
const near = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps;

/* 1. The desktop copy is the same file (scripts/sync-shared.mjs) */
for (const f of ["ai-prices.js", "ai-task-specs.js"]) {
  assert.equal(fs.readFileSync(new URL(`../edit/${f}`, import.meta.url), "utf8"), fs.readFileSync(new URL(`../desktop/${f}`, import.meta.url), "utf8"), `${f} must be synced: node scripts/sync-shared.mjs`);
}

/* 2. Published prices per 1M tokens (checked 2026-12-12) */
const usd = (model, o) => P.costOf({ model, ...o }).usd;
assert.equal(usd("claude-sonnet-5-5", { input: 1e6 }), 2);
assert.equal(usd("claude-sonnet-5-5", { output: 1e6 }), 10);
assert.equal(usd("claude-sonnet-5-5", { cacheRead: 1e6 }), 0.1);
assert.equal(usd("claude-sonnet-5-5", { cacheWrite: 1e6 }), 2.5, "cache write = 1.25 × input");
assert.equal(usd("claude-opus-5-5", { input: 1e6, output: 1e6 }), 24);
assert.equal(usd("claude-haiku-5-5", { input: 50_000, output: 0 }), 0.005);
assert.equal(usd("claude-haiku-5-5", { input: 200_000 }), 0.1, "Haiku prompts over 100K tokens cost $0.50/M");
assert.equal(usd("gemini-3.8-flash", { input: 1e6, output: 1e6, at: Date.parse("2026-12-12") }), 4.5);
assert.equal(usd("gemini-3.8-flash", { input: 1e6, output: 1e6, at: Date.parse("2027-01-02") }), 9, "announced 2027 price change is applied on its date");
assert.equal(P.nextChange("gemini-3.8-flash", Date.parse("2026-12-12"))?.from, "2027-01-01");
assert.equal(usd("gemini-3.1-flash-lite", { audioIn: 1e6 }), 0.5, "audio input price");
// 10 s of audio = 320 tokens on 3.1 Flash-Lite audio ($0.50/M) + nothing else = $0.00016
assert.equal(P.TOKEN_RULES.geminiAudioTokensPerSec, 32);
assert.ok(near(usd("gemini-3.1-flash-lite", { audioIn: 320 }), 0.00016));
// Sarvam is priced in rupees.
const sv = P.costOf({ model: "sarvam-105b", input: 1e6, output: 1e6 });
assert.equal(sv.inr, 35);
assert.equal(P.SARVAM.ttsInrPer1000Chars, 3);

/* 3. Rupees, ids, formatting */
assert.equal(P.USD_INR.rate, 93);
assert.equal(P.costOf({ model: "claude-sonnet-5-5", input: 1e6 }).inr, 186);
assert.equal(P.resolveModelId("anthropic/claude-sonnet-5.5"), "claude-sonnet-5-5", "OpenRouter ids map to the same price");
assert.equal(P.resolveModelId("google/gemini-3.8-flash"), "gemini-3.8-flash");
assert.equal(P.priceOf("someone/unknown-pro-model").guess, true, "unknown models get a safe guess, marked as such");
assert.match(P.formatInr(0.0123), /^₹0\.01/);
assert.match(P.formatInr(1234.5), /₹1,23[45]/);

/* 4. Usage blocks -> cost */
const g = P.costFromUsage({ format: "gemini", model: "gemini-3.8-flash", usage: { promptTokenCount: 10_000, candidatesTokenCount: 800, thoughtsTokenCount: 200 } });
assert.ok(near(g.usd, (10_000 * 0.75 + 1_000 * 3.75) / 1e6), `thoughts are billed as output: ${JSON.stringify(g)}`);
const a = P.costFromUsage({ format: "anthropic", model: "claude-sonnet-5-5", usage: { input_tokens: 1000, output_tokens: 100, cache_read_input_tokens: 10_000 } });
assert.ok(near(a.usd, (1000 * 2 + 100 * 10 + 10_000 * 0.1) / 1e6));
const orr = P.costFromUsage({ format: "anthropic", model: "anthropic/claude-sonnet-5.5", usage: { input_tokens: 1, output_tokens: 1, cost: 0.5 } });
assert.equal(orr.usd, 0.5, "OpenRouter's own reported cost wins");

/* 5. Estimates: ranges hold the real cost; every task has one */
for (const task of ["transcribe", "highlights", "reframe", "translate", "voice_script", "voiceover", "copilot"]) {
  const provider = task === "copilot" ? "anthropic" : "gemini";
  const model = task === "voiceover" ? "gemini-3.8-flash-tts" : provider === "anthropic" ? "claude-sonnet-5-5" : "gemini-3.8-flash";
  const e = P.estimateTask(task, P.TYPICAL_VIDEO[task], { provider, model });
  assert.ok(e.inr > 0 && e.lowInr <= e.inr && e.highInr >= e.inr, `${task}: ${JSON.stringify(e)}`);
}
const tr = P.estimateTask("transcribe", { durationSec: 600 }, { provider: "gemini", model: "gemini-3.8-flash" });
assert.ok(tr.inr > 0.5 && tr.inr < 10, `10 min transcript ≈ a few rupees: ₹${tr.inr}`);

/* 6. Roles and levels */
assert.deepEqual(P.LEVELS.map((l) => l.id), ["saver", "balanced", "best"]);
assert.equal(P.DEFAULT_LEVEL, "balanced");
const ids = P.ROLES.map((r) => r.id);
for (const id of ["director", "transcriber", "clip_finder", "writer", "voice", "reframer", "designer"]) assert.ok(ids.includes(id), id);
for (const r of P.ROLES) {
  assert.ok(r.importance >= 1 && r.importance <= 5 && r.why.length > 20, r.id);
  for (const l of P.LEVELS) assert.ok(r.serverModels.includes(r.levels[l.id]) || r.levels[l.id].startsWith("sarvam"), `${r.id} ${l.id} model must be allowed`);
}
assert.equal(P.serverModelFor("director", { level: "saver" }), "claude-haiku-5-5");
assert.equal(P.serverModelFor("copilot", { level: "best" }), "claude-opus-5-5", "tasks resolve to their role");
assert.equal(P.serverModelFor("director", { level: "balanced", models: { director: "claude-opus-5-5" } }), "claude-opus-5-5", "a per-role pick wins");
assert.equal(P.serverModelFor("director", { level: "balanced", models: { director: "gpt-evil" } }), "claude-sonnet-5-5", "picks outside the allowed list are ignored");
assert.equal(P.ownModelFor("director", "openrouter", { level: "best" }), "anthropic/claude-opus-5.5");
const lv = Object.fromEntries(P.LEVELS.map((l) => [l.id, P.levelCost({ level: l.id })]));
assert.ok(lv.saver.inr < lv.balanced.inr && lv.balanced.inr < lv.best.inr, `${lv.saver.inr} < ${lv.balanced.inr} < ${lv.best.inr}`);
assert.ok(lv.balanced.inr > 5 && lv.balanced.inr < 60, `typical video on Balanced ≈ ₹${lv.balanced.inr}`);
for (const r of P.ROLES) {
  const s = lv.saver.rows.find((x) => x.role === r.id).inr;
  const b = lv.best.rows.find((x) => x.role === r.id).inr;
  assert.ok(s <= b, `${r.id}: Saver must not cost more than Best`);
}

/* 7. Own-AI tasks: request shapes and real cost from the reply */
const sentences = Array.from({ length: 6 }, (_, i) => ({ ts: i * 5, te: i * 5 + 4, text: `Sentence number ${i + 1} about money.` }));
const clipJson = JSON.stringify({ clips: [{ startSentence: 1, endSentence: 3, title: "Money", hook: "Money", reason: "hook", score: 80 }] });
{
  let sent;
  const r = await own.runOwnTask("highlights", { sentences, count: 2 }, {
    provider: "gemini",
    model: "gemini-3.8-flash",
    transport: async (req) => {
      sent = JSON.parse(req.body);
      return { status: 200, body: JSON.stringify({ candidates: [{ content: { parts: [{ text: clipJson }] } }], usageMetadata: { promptTokenCount: 2000, candidatesTokenCount: 100 } }) };
    }
  });
  assert.equal(sent.generationConfig.responseMimeType, "application/json");
  assert.equal(r.clips.length, 1);
  assert.equal(r.billing, "own_ai");
  assert.ok(near(r.cost.usd, (2000 * 0.75 + 100 * 3.75) / 1e6), JSON.stringify(r.cost));
}
{
  let sent;
  const r = await own.runOwnTask("translate", { text: "Hello friends", target: "hi-IN" }, {
    provider: "openrouter",
    model: "anthropic/claude-haiku-5.5",
    transport: async (req) => {
      sent = JSON.parse(req.body);
      return { status: 200, body: JSON.stringify({ content: [{ type: "text", text: '{"text":"नमस्ते दोस्तों"}' }], usage: { input_tokens: 300, output_tokens: 20, cost: 0.0001 } }) };
    }
  });
  assert.equal(sent.model, "anthropic/claude-haiku-5.5");
  assert.equal(r.text, "नमस्ते दोस्तों");
  assert.equal(r.cost.usd, 0.0001);
}
assert.equal(own.ownCanRun("transcribe", "anthropic"), false, "Claude can't hear audio: transcripts need Gemini");
assert.equal(own.ownCanRun("transcribe", "gemini"), true);
await assert.rejects(
  own.runOwnTask("highlights", { sentences, count: 2 }, { provider: "anthropic", model: "claude-haiku-5-5", transport: async () => ({ status: 401, body: '{"error":{"message":"invalid x-api-key"}}' }) }),
  (e) => e.status === 401 && /key/i.test(e.message)
);
await assert.rejects(own.runOwnTask("highlights", { sentences: sentences.slice(0, 1) }, { provider: "gemini", model: "gemini-3.8-flash", transport: async () => ({}) }), (e) => e.status === 400);
const wav = own.pcmToWavBase64(Buffer.alloc(480).toString("base64"), 24000);
assert.equal(Buffer.from(wav, "base64").subarray(0, 4).toString(), "RIFF");

/* Plan prices: the shared table (site, Studio, web editor) matches what the server charges */
{
  const shared = await import("../edit/ai-prices.js");
  const srv = await import("../api/_lib/byok-pass.js");
  const bal = await import("../api/_lib/ai-balance.js");
  for (const k of ["at_cost", "own_ai", "at_cost_autopay", "own_ai_autopay", "lifetime", "upgrade"]) {
    const s = srv.PLANS[k];
    const c = shared.PLAN_PRICES[s.id];
    assert.ok(c, `shared price for ${s.id}`);
    assert.equal(c.inr * 100, s.amountPaise, `${s.id} ₹`);
    assert.equal(Math.round(c.usd * 100), s.usdCents, `${s.id} $`);
    assert.equal(Boolean(c.lifetime), Boolean(s.lifetime));
    assert.equal(Boolean(c.autopay), Boolean(s.autopay), `${s.id} auto-pay`);
  }
  // Auto-pay is cheaper than the one-time pass, and Lifetime is unchanged.
  assert.ok(shared.PLAN_PRICES.ai_autopay_129.inr < shared.PLAN_PRICES.ai_3m_150.inr && shared.PLAN_PRICES.ai_autopay_129.usd < shared.PLAN_PRICES.ai_3m_150.usd);
  assert.ok(shared.PLAN_PRICES.own_ai_autopay_150.inr < shared.PLAN_PRICES.own_ai_3m_200.inr && shared.PLAN_PRICES.own_ai_autopay_150.usd < shared.PLAN_PRICES.own_ai_3m_200.usd);
  assert.equal(srv.AUTOPAY_CYCLES, 4, "auto-pay is a 1-year plan: 4 charges");
  assert.equal(shared.PLAN_PRICES.lifetime_1500.inr, 1500);
  assert.equal(shared.BALANCE_TOPUPS.INR.map((t) => t.id).join(), bal.TOPUPS.map((t) => t.id).join());
  assert.equal(shared.BALANCE_TOPUPS.USD.map((t) => `${t.id}:${t.adds}`).join(), bal.USD_TOPUPS.map((t) => `${t.id}:${t.amountInr}`).join());
  assert.equal(shared.formatPlanPrice("lifetime_1500", "INR"), "₹1,500");
  assert.equal(shared.formatPlanPrice("lifetime_1500", "USD"), "$17.99");
  assert.equal(shared.guessCurrency("Asia/Kolkata", "en-US"), "INR");
  assert.equal(shared.guessCurrency("America/New_York", "en-US"), "USD");
  assert.equal(shared.guessCurrency("", ""), "INR");
}

console.log("ai-prices: all tests passed");
