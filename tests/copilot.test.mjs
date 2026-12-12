// node tests/copilot.test.mjs — Belvoid Copilot agent loop (/api/ai-assist task "copilot") with a fake Claude + wallet.
import assert from "node:assert/strict";

process.env.ANTHROPIC_API_KEY = "test-anthropic-key";
process.env.GEMINI_API_KEY = "test-key";
delete process.env.FIREBASE_SERVICE_ACCOUNT;
delete process.env.COPILOT_ENABLED;
delete process.env.COPILOT_STATE_SECRET;

const listen = (await import("../api/listen-analyze.js")).default;
const copilot = await import("../api/_lib/copilot.js");
const ops = await import("../api/_lib/copilot-ops.js");

function fakeDb(balances = { alice: 30, bob: 30 }) {
  const store = new Map(Object.entries(balances).map(([u, b]) => [`users/${u}/wallet/main`, { balance: b }]));
  const snap = (path) => ({ exists: store.has(path), data: () => (store.has(path) ? structuredClone(store.get(path)) : undefined) });
  const write = (path, data, opts) => store.set(path, opts?.merge ? { ...(store.get(path) || {}), ...structuredClone(data) } : structuredClone(data));
  return {
    store,
    doc: (path) => ({ path, get: async () => snap(path), set: async (d, o) => write(path, d, o) }),
    async runTransaction(fn) {
      const pending = [];
      const out = await fn({
        get: async (r) => snap(r.path),
        set: (r, d, o) => pending.push(() => write(r.path, d, o)),
        delete: (r) => pending.push(() => store.delete(r.path))
      });
      for (const p of pending) p();
      return out;
    }
  };
}
const adminAuth = { verifyIdToken: async (t) => ({ uid: t.slice(4) }) };

/** Fake Anthropic: each call takes the next scripted reply (object, or a number = HTTP error status). */
function fakeClaude(script) {
  const requests = [];
  const queue = [...script];
  const fetch = async (url, init) => {
    const body = JSON.parse(init.body);
    requests.push({ url, headers: init.headers, body });
    const next = queue.shift();
    if (next === undefined) throw new Error("fake Claude: no more replies scripted");
    if (typeof next === "number") return { ok: false, status: next, json: async () => ({ error: { message: `boom ${next}` } }) };
    const reply = typeof next === "function" ? next(body) : next;
    return {
      ok: true,
      status: 200,
      json: async () => ({ model: body.model, usage: { input_tokens: 3000, output_tokens: 500, cache_read_input_tokens: 1000, cache_creation_input_tokens: 0 }, ...reply })
    };
  };
  return { fetch, requests, left: () => queue.length };
}

const toolUse = (id, name, input = {}) => ({ type: "tool_use", id, name, input });
const thinking = { type: "thinking", thinking: "", signature: "sig-abc" };
const goodPlan = {
  title: "Clean up: 2 pauses removed",
  summary: "Removes two long pauses. The video goes from 5:12 to 5:04.",
  steps: [
    { text: "Keep 0:00 to 0:41 and 0:47 to 5:12", reason: "Long pause after the intro", op: { op: "keep_ranges", clipId: "c3", ranges: [[0, 41.2], [47, 312.5]] } },
    { text: "Add yellow word-pop captions", reason: "You asked for captions", op: { op: "add_captions", style: "pop", language: "hi-Latn", script: "latin" } }
  ]
};

async function call(body, { user = "alice", db, claude, signedIn = true } = {}) {
  const req = {
    method: "POST",
    query: { action: "assist" },
    body,
    headers: { "x-real-ip": "1.2.3.4", ...(signedIn ? { authorization: `Bearer tok_${user}` } : {}) },
    _adminAuth: adminAuth,
    _adminDb: db,
    _skipRateLimit: true,
    _fetch: claude?.fetch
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
const balance = (db, u = "alice") => db.store.get(`users/${u}/wallet/main`).balance;

// ---------------------------------------------------------------- Edit Ops shape check
{
  assert.equal(ops.validateEditOp({ op: "keep_ranges", clipId: "c1", ranges: [[0, 4], [6, 9]] }).ok, true);
  assert.match(ops.validateEditOp({ op: "keep_ranges", clipId: "c1", ranges: [[5, 4]] }).error, /start < end/);
  assert.match(ops.validateEditOp({ op: "export", preset: "shorts" }).error, /not allowed/);
  assert.match(ops.validateEditOp({ op: "make_coffee" }).error, /unknown op/);
  assert.match(ops.validateEditOp({ op: "split_at", clipId: "c1" }).error, /atSec is missing/);
  assert.match(ops.validateEditOp({ op: "split_at", clipId: "../x", atSec: 3 }).error, /an id from the project/);
  assert.match(ops.validateEditOp({ op: "cut_range", startSec: 5, endSec: 5 }).error, /after startSec/);
  assert.match(ops.validateEditOp({ op: "reframe", aspect: "9:16", extraField: 1 }).error, /no field "extraField"/);
  assert.equal(ops.validateEditOp({ op: "reframe", aspect: "9:16", say: "for Shorts" }).op.say, undefined, "say is folded into text/reason");
  assert.match(ops.validateEditOp({ op: "set_speed", clipId: "c1", speed: 9 }).error, /at most 4/);
  assert.match(ops.validateEditOp({ op: "add_title", type: "intro", text: "Hi", atSec: 0, color: "red" }).error, /colour/);
  assert.match(ops.validateEditOp({ op: "add_music", gainDb: -8 }).error, /mood or mediaId/);
  assert.equal(ops.validateEditOp({ op: "add_chapters", chapters: [{ atSec: 0, title: "Intro" }, { atSec: 60, title: "Tips" }] }).ok, true);
  assert.equal(ops.validateEditOp({ op: "make_variants", variants: [{ title: "Short 1", ranges: [[10, 40]] }] }).ok, true);
  const p = ops.validatePlan(goodPlan);
  // the shared app-side normalizer reads our step shape
  const shared = await import("../edit/edit-ops.js");
  const norm = shared.normalizePlan(p.plan);
  assert.deepEqual(norm.steps[0], { id: "s1", say: `${goodPlan.steps[0].text} — ${goodPlan.steps[0].reason}`, op: "keep_ranges", args: { clipId: "c3", ranges: [[0, 41.2], [47, 312.5]] } });
  assert.equal(p.ok, true);
  assert.deepEqual(p.plan.steps.map((s) => s.id), ["s1", "s2"]);
  assert.equal(p.plan.steps[0].op.op, "keep_ranges");
  const bad = ops.validatePlan({ title: "x", steps: [{ text: "Export", reason: "done", op: { op: "export" } }] });
  assert.equal(bad.ok, false);
  assert.match(bad.errors[0], /step 1: export is not allowed/);
  // the system prompt lists every op so the model and the checker agree
  for (const name of ops.EDIT_OP_NAMES) assert.ok(copilot.COPILOT_SYSTEM_PROMPT.includes(`- ${name} {`), name);
}

// ---------------------------------------------------------------- state signing and costs
{
  const tok = copilot.signState({ v: 1, a: "b" }, "secret");
  assert.deepEqual(copilot.verifyState(tok, "secret"), { v: 1, a: "b" });
  assert.equal(copilot.verifyState(tok, "other"), null);
  const [payload, mac] = tok.split(".");
  const forged = Buffer.from(JSON.stringify({ v: 1, a: "c" })).toString("base64url");
  assert.equal(copilot.verifyState(`${forged}.${mac}`, "secret"), null);
  assert.equal(copilot.verifyState(payload, "secret"), null);
  const c = copilot.turnCost("claude-sonnet-5-5", { input_tokens: 1_000_000, output_tokens: 100_000, cache_read_input_tokens: 1_000_000 });
  assert.equal(c.usd, 2 + 1 + 0.1); // Sonnet 5.5 cache reads are $0.10 per million
  assert.equal(copilot.turnCost("claude-haiku-5-5", { input_tokens: 50_000 }).usd, 0.005);
  assert.equal(copilot.turnCost("claude-haiku-5-5", { input_tokens: 200_000 }).usd, 0.1, "Haiku prompts over 100K tokens cost $0.50 per million");
  assert.equal(copilot.turnCost("claude-opus-5-5", { output_tokens: 1_000_000 }).usd, 20);
}

// ---------------------------------------------------------------- prices + estimate + kill switch + sign-in
{
  const db = fakeDb();
  let r = await call({ task: "prices" }, { db });
  assert.deepEqual(r.body.copilot, { quick: 0, plan: 20, pro: 60 });

  r = await call({ task: "copilot", action: "estimate", mode: "plan" }, { db, signedIn: false });
  assert.equal(r.status, 200);
  assert.equal(r.body.enabled, true);
  assert.equal(r.body.credits, 20);
  assert.equal(r.body.free, false);
  assert.equal(r.body.maxTurns, 8);

  r = await call({ task: "copilot", action: "estimate", mode: "plan" }, { db });
  assert.equal(r.body.free, true, "first plan is free for a new user");
  assert.equal(r.body.credits, 0);
  assert.equal(r.body.balance, 30);
  r = await call({ task: "copilot", action: "estimate", mode: "pro" }, { db });
  assert.equal(r.body.free, false, "the free plan is a Sonnet plan, not Pro");
  assert.equal(r.body.credits, 60);
  // Open pricing: the estimate always carries the real provider price of one run.
  assert.equal(r.body.billing, "credits");
  assert.equal(r.body.realCost.model, "claude-opus-5-5");
  assert.ok(r.body.realCost.inr > 0 && r.body.realCost.lowInr < r.body.realCost.highInr, JSON.stringify(r.body.realCost));

  r = await call({ task: "copilot", action: "start", mode: "plan", request: "clean it" }, { db, signedIn: false, claude: fakeClaude([]) });
  assert.equal(r.status, 401);

  process.env.COPILOT_ENABLED = "false";
  const claude = fakeClaude([]);
  r = await call({ task: "copilot", action: "start", mode: "plan", request: "clean it" }, { db, claude });
  assert.equal(r.status, 503);
  assert.equal(r.body.code, "COPILOT_DISABLED");
  assert.equal(claude.requests.length, 0);
  r = await call({ task: "copilot", action: "estimate", mode: "plan" }, { db });
  assert.equal(r.body.enabled, false);
  delete process.env.COPILOT_ENABLED;

  r = await call({ task: "copilot", action: "start", mode: "turbo", request: "x" }, { db, claude });
  assert.equal(r.status, 400);
  r = await call({ task: "copilot", action: "start", mode: "plan", request: "" }, { db, claude });
  assert.equal(r.status, 400);
  r = await call({ task: "copilot", action: "start", mode: "plan", request: "x".repeat(2001) }, { db, claude });
  assert.equal(r.status, 400);
  r = await call({ task: "copilot", action: "start", mode: "plan", request: "x", project: { big: "y".repeat(200_001) } }, { db, claude });
  assert.equal(r.status, 413);
}

// ---------------------------------------------------------------- full free run: look -> plan -> revise
{
  const db = fakeDb();
  const claude = fakeClaude([
    { stop_reason: "tool_use", content: [thinking, { type: "text", text: "Let me look." }, toolUse("tu1", "get_project"), toolUse("tu2", "get_transcript", { clipId: "c3" })] },
    { stop_reason: "tool_use", content: [thinking, toolUse("tu3", "submit_plan", goodPlan)] },
    { stop_reason: "tool_use", content: [toolUse("tu4", "submit_plan", { ...goodPlan, title: "Clean up, intro kept", steps: [goodPlan.steps[1]] })] }
  ]);
  let r = await call({ task: "copilot", action: "start", mode: "plan", runId: "run1", request: "Clean my video, Hinglish captions", project: { durationSec: 312.5 } }, { db, claude });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.status, "tool_calls");
  assert.equal(r.body.runId, "cp_run1");
  assert.deepEqual(r.body.calls.map((c) => [c.id, c.name, c.label]), [["tu1", "get_project", "Looking at your project"], ["tu2", "get_transcript", "Reading the transcript"]]);
  assert.deepEqual(r.body.calls[1].input, { clipId: "c3" });
  assert.equal(r.body.message, "Let me look.");
  assert.equal(r.body.turn, 1);
  assert.equal(r.body.turnsLeft, 7);
  assert.equal(r.body.credits.free, true);
  assert.equal(r.body.credits.charged, 0);
  assert.equal(balance(db), 30, "free first plan charges nothing");
  assert.equal(db.store.get("copilot_trials/alice").runId, "cp_run1");

  // what we sent to Claude
  const sent = claude.requests[0];
  assert.equal(sent.url, "https://api.anthropic.com/v1/messages");
  assert.equal(sent.body.model, "claude-sonnet-5-5");
  assert.deepEqual(sent.body.tool_choice, { type: "auto" }, "forced tool use is a 400 on Sonnet/Opus 5.5");
  assert.deepEqual(sent.body.thinking, { type: "adaptive" });
  assert.deepEqual(sent.body.output_config, { effort: "medium" });
  assert.equal(sent.body.temperature, undefined);
  assert.equal(sent.body.fallbacks, "default");
  assert.equal(sent.headers["anthropic-beta"], "server-side-fallback-2026-07-01");
  assert.equal(sent.headers["x-api-key"], "test-anthropic-key");
  assert.equal(sent.body.system[0].cache_control.type, "ephemeral");
  assert.deepEqual(sent.body.tools.map((t) => t.name), [...copilot.COPILOT_LOOK_TOOL_NAMES, "submit_plan"]);
  assert.ok(sent.body.tools.every((t) => !("label" in t)));
  assert.match(sent.body.messages[0].content[0].text, /<user_request>\nClean my video, Hinglish captions\n<\/user_request>/);
  assert.match(sent.body.messages[0].content[0].text, /"durationSec":312.5/);
  assert.doesNotMatch(sent.body.messages[0].content[0].text, /<app>/, "desktop runs get no web-editor limits");

  // app runs the tools and continues
  const firstState = r.body.state;
  r = await call(
    { task: "copilot", action: "continue", runId: "cp_run1", state: firstState, results: [{ id: "tu1", output: { clips: [{ clipId: "c3" }] } }, { id: "tu2", output: "x".repeat(200_000) }] },
    { db, claude }
  );
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.status, "plan");
  assert.equal(r.body.plan.title, goodPlan.title);
  assert.deepEqual(r.body.plan.steps[0], { id: "s1", text: goodPlan.steps[0].text, reason: goodPlan.steps[0].reason, op: goodPlan.steps[0].op });
  assert.equal(r.body.turn, 2);
  const sent2 = claude.requests[1].body.messages;
  assert.equal(sent2.length, 3);
  assert.deepEqual(sent2[1].content[0], thinking, "thinking blocks go back unchanged");
  const toolResults = sent2[2].content;
  assert.equal(toolResults[0].tool_use_id, "tu1");
  assert.equal(toolResults[0].content, JSON.stringify({ clips: [{ clipId: "c3" }] }));
  assert.ok(toolResults[1].content.length < 151_000 && /cut here/.test(toolResults[1].content), "huge tool output is cut");
  const runDoc = db.store.get("copilot_runs/cp_run1");
  assert.equal(runDoc.status, "planned");
  assert.equal(runDoc.turn, 2);
  assert.equal(runDoc.calls.length, 2);
  assert.ok(runDoc.costUsd > 0 && runDoc.tokens.output === 1000, "cost log adds up both turns");

  // replaying the old state is refused (no free extra turns)
  r = await call({ task: "copilot", action: "continue", state: firstState, results: [] }, { db, claude });
  assert.equal(r.status, 409);
  assert.equal(r.body.code, "RUN_STALE");

  // tampered or someone else's state
  const [payload, mac] = aliceStateParts(firstState);
  const tampered = JSON.parse(Buffer.from(payload, "base64url").toString());
  tampered.turn = 99;
  r = await call({ task: "copilot", action: "continue", state: `${Buffer.from(JSON.stringify(tampered)).toString("base64url")}.${mac}` }, { db, claude });
  assert.equal(r.status, 400);
  assert.equal(r.body.code, "BAD_STATE");

  r = await call({ task: "copilot", action: "continue", state: "nope" }, { db, claude });
  assert.equal(r.body.code, "BAD_STATE");
}

function aliceStateParts(tok) {
  const dot = tok.lastIndexOf(".");
  return [tok.slice(0, dot), tok.slice(dot + 1)];
}

// ---------------------------------------------------------------- revisions, other users, message replies
{
  const db = fakeDb();
  const claude = fakeClaude([
    { stop_reason: "tool_use", content: [toolUse("a1", "submit_plan", goodPlan)] },
    { stop_reason: "tool_use", content: [toolUse("a2", "submit_plan", { ...goodPlan, title: "Intro kept" })] },
    { stop_reason: "end_turn", content: [{ type: "text", text: "Which part is the intro: the first 10 seconds?" }] },
    { stop_reason: "tool_use", content: [toolUse("a3", "submit_plan", { ...goodPlan, title: "Final" })] }
  ]);
  let r = await call({ task: "copilot", action: "start", mode: "plan", runId: "rev", request: "clean it" }, { db, claude });
  assert.equal(r.body.status, "plan");
  const planState = r.body.state;

  r = await call({ task: "copilot", action: "continue", state: planState }, { db, claude });
  assert.equal(r.status, 400);
  assert.equal(r.body.code, "NOTHING_TO_CONTINUE");

  r = await call({ task: "copilot", action: "continue", state: planState, reply: "keep the intro" }, { db, user: "bob", claude });
  assert.equal(r.status, 404, "another user cannot continue alice's run");

  r = await call({ task: "copilot", action: "continue", state: planState, reply: "keep the intro" }, { db, claude });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.plan.title, "Intro kept");
  assert.equal(r.body.credits.charged, 0);
  const lastUser = claude.requests[1].body.messages.at(-1).content;
  assert.equal(lastUser[0].type, "tool_result");
  assert.equal(lastUser[0].tool_use_id, "a1");
  assert.deepEqual(lastUser[1], { type: "text", text: "<user_reply>\nkeep the intro\n</user_reply>" });

  r = await call({ task: "copilot", action: "continue", state: r.body.state, reply: "and trim more" }, { db, claude });
  assert.equal(r.body.status, "message");
  assert.match(r.body.message, /intro/);
  r = await call({ task: "copilot", action: "continue", state: r.body.state, reply: "yes" }, { db, claude });
  assert.equal(r.body.status, "plan");
  assert.equal(r.body.plan.title, "Final");
  assert.equal(r.body.turn, 4);
  assert.equal(balance(db), 30, "still the free first plan");
}

// ---------------------------------------------------------------- paid run, failure refund, insufficient credits
{
  const db = fakeDb();
  db.store.set("copilot_trials/alice", { runId: "cp_old" }); // free plan already used
  let claude = fakeClaude([{ stop_reason: "tool_use", content: [toolUse("p1", "submit_plan", goodPlan)] }]);
  let r = await call({ task: "copilot", action: "start", mode: "plan", runId: "paid", request: "clean it" }, { db, claude });
  assert.equal(r.body.status, "plan");
  assert.equal(r.body.credits.charged, 20);
  assert.equal(r.body.credits.balance, 10);
  assert.equal(balance(db), 10);
  assert.equal(db.store.get("users/alice/wallet/main/transactions/cp_paid").status, "settled");

  // run id reuse
  r = await call({ task: "copilot", action: "start", mode: "plan", runId: "paid", request: "again" }, { db, claude: fakeClaude([]) });
  assert.equal(r.status, 409);

  // Claude down twice -> refund in full
  db.store.get("users/alice/wallet/main").balance = 30;
  claude = fakeClaude([529, 500]);
  r = await call({ task: "copilot", action: "start", mode: "plan", runId: "down", request: "clean it" }, { db, claude });
  assert.equal(r.status, 502);
  assert.equal(r.body.code, "AI_FAILED");
  assert.equal(r.body.refunded, true);
  assert.equal(claude.requests.length, 2, "one retry");
  assert.equal(balance(db), 30);
  assert.equal(db.store.get("copilot_runs/cp_down").status, "failed");

  // a 400 is retried once without the optional features (fallbacks, auto-cache), then gives up
  claude = fakeClaude([400, 400]);
  r = await call({ task: "copilot", action: "start", mode: "plan", runId: "bad400", request: "clean it" }, { db, claude });
  assert.equal(r.status, 502);
  assert.equal(claude.requests.length, 2);
  assert.equal(claude.requests[1].body.fallbacks, undefined);
  assert.equal(claude.requests[1].body.cache_control, undefined);
  assert.equal(claude.requests[1].headers["anthropic-beta"], undefined);
  assert.ok(claude.requests[1].body.system[0].cache_control, "system prompt stays cached");
  assert.equal(balance(db), 30);
  claude = fakeClaude([400, { stop_reason: "tool_use", content: [toolUse("r1", "submit_plan", goodPlan)] }]);
  db.store.set("copilot_trials/alice", { runId: "cp_old" });
  r = await call({ task: "copilot", action: "start", mode: "plan", runId: "ok400", request: "clean it" }, { db, claude });
  assert.equal(r.body.status, "plan");
  assert.equal(balance(db), 10);
  db.store.get("users/alice/wallet/main").balance = 30;

  // refusal -> refunded
  claude = fakeClaude([{ stop_reason: "refusal", content: [] }]);
  r = await call({ task: "copilot", action: "start", mode: "plan", runId: "ref", request: "something bad" }, { db, claude });
  assert.equal(r.status, 422);
  assert.equal(r.body.code, "REFUSED");
  assert.equal(r.body.refunded, true);
  assert.equal(balance(db), 30);

  // not enough credits for Pro
  claude = fakeClaude([]);
  r = await call({ task: "copilot", action: "start", mode: "pro", runId: "pro1", request: "make 3 shorts" }, { db, claude });
  assert.equal(r.status, 402);
  assert.equal(r.body.code, "INSUFFICIENT_CREDITS");
  assert.equal(r.body.required, 60);
  assert.equal(claude.requests.length, 0);
  assert.equal(db.store.get("copilot_runs/cp_pro1").status, "failed");

  // Pro uses Opus
  db.store.get("users/alice/wallet/main").balance = 100;
  claude = fakeClaude([{ stop_reason: "tool_use", content: [toolUse("o1", "submit_plan", goodPlan)] }]);
  r = await call({ task: "copilot", action: "start", mode: "pro", runId: "pro2", request: "make 3 shorts" }, { db, claude });
  assert.equal(r.body.status, "plan");
  assert.equal(claude.requests[0].body.model, "claude-opus-5-5");
  assert.equal(balance(db), 40);
}

// ---------------------------------------------------------------- the free plan comes back when the run fails
{
  const db = fakeDb();
  const r = await call({ task: "copilot", action: "start", mode: "plan", runId: "f1", request: "clean it" }, { db, claude: fakeClaude([500, 500]) });
  assert.equal(r.status, 502);
  assert.equal(r.body.refunded, true);
  assert.equal(db.store.has("copilot_trials/alice"), false);
  const e = await call({ task: "copilot", action: "estimate", mode: "plan" }, { db });
  assert.equal(e.body.free, true);
}

// ---------------------------------------------------------------- bad plan is fixed inside the same call
{
  const db = fakeDb();
  const claude = fakeClaude([
    { stop_reason: "tool_use", content: [toolUse("b1", "submit_plan", { ...goodPlan, steps: [{ text: "Export", reason: "done", op: { op: "export" } }] })] },
    { stop_reason: "tool_use", content: [toolUse("b2", "submit_plan", goodPlan)] }
  ]);
  const r = await call({ task: "copilot", action: "start", mode: "plan", runId: "fix", request: "clean and export" }, { db, claude });
  assert.equal(r.body.status, "plan");
  assert.equal(r.body.turn, 2);
  const fixMsg = claude.requests[1].body.messages.at(-1).content[0];
  assert.equal(fixMsg.is_error, true);
  assert.match(fixMsg.content, /export is not allowed/);
}

// ---------------------------------------------------------------- 8-turn cap with last-turn notice, quick mode on Haiku
{
  const db = fakeDb();
  db.store.set("copilot_trials/alice", { runId: "cp_old" });
  const looping = Array.from({ length: 8 }, (_, i) => ({ stop_reason: "tool_use", content: [toolUse(`l${i}`, "find_silences")] }));
  const claude = fakeClaude(looping);
  let r = await call({ task: "copilot", action: "start", mode: "plan", runId: "loop", request: "clean it" }, { db, claude });
  assert.equal(balance(db), 10);
  for (let i = 1; i < 8; i++) {
    r = await call({ task: "copilot", action: "continue", state: r.body.state, results: [{ id: `l${i - 1}`, output: [] }] }, { db, claude });
    assert.equal(r.status, 200, JSON.stringify(r.body));
  }
  assert.equal(r.body.turn, 8);
  assert.equal(r.body.turnsLeft, 0);
  const lastReq = claude.requests[7].body.messages.at(-1).content.at(-1);
  assert.match(lastReq.text, /last turn/);
  assert.ok(!/last turn/.test(JSON.stringify(claude.requests[6].body.messages.at(-1))), "notice only on the last turn");
  r = await call({ task: "copilot", action: "continue", state: r.body.state, results: [{ id: "l7", output: [] }] }, { db, claude });
  assert.equal(r.status, 410);
  assert.equal(r.body.code, "TURN_LIMIT");
  assert.equal(r.body.refunded, true);
  assert.equal(balance(db), 30, "no plan made -> credits back");
  assert.equal(claude.requests.length, 8, "never a 9th model call");

  const q = fakeClaude([{ stop_reason: "tool_use", content: [toolUse("q1", "submit_plan", { title: "Yellow captions", summary: "Captions turn yellow.", steps: [{ text: "Make captions yellow", reason: "You asked", op: { op: "set_caption_style", primaryColor: "#FFD400" } }] })] }]);
  r = await call({ task: "copilot", action: "start", mode: "quick", runId: "q", request: "captions yellow" }, { db, claude: q });
  assert.equal(r.body.status, "plan");
  assert.equal(q.requests[0].body.model, "claude-haiku-5-5");
  assert.deepEqual(q.requests[0].body.output_config, { effort: "low" });
  assert.equal(q.requests[0].body.fallbacks, undefined, "Haiku has no server-side fallback");
  assert.equal(q.requests[0].headers["anthropic-beta"], undefined);
  assert.equal(r.body.credits.charged, 0);
  assert.equal(balance(db), 30);
}

// ---------------------------------------------------------------- recipe brief from the app (thread E recipes)
{
  const db = fakeDb();
  const claude = fakeClaude([{ stop_reason: "tool_use", content: [toolUse("rc1", "submit_plan", goodPlan)] }]);
  let r = await call({ task: "copilot", action: "start", mode: "plan", runId: "rcp", request: "Make 3 Shorts", recipeId: "shorts-pack", recipeBrief: "Find 3 hooks. Baseline: [...]" }, { db, claude });
  assert.equal(r.body.status, "plan");
  assert.match(claude.requests[0].body.messages[0].content[0].text, /<recipe id="shorts-pack">\nFind 3 hooks/);
  r = await call({ task: "copilot", action: "start", mode: "plan", runId: "rcp2", request: "x", recipeId: "bad id!", recipeBrief: "y" }, { db, claude: fakeClaude([]) });
  assert.equal(r.status, 400);
}

// ---------------------------------------------------------------- model override + no key
{
  process.env.COPILOT_PLAN_MODEL = "claude-sonnet-5";
  assert.equal(copilot.copilotModel("plan"), "claude-sonnet-5");
  delete process.env.COPILOT_PLAN_MODEL;
  const key = process.env.ANTHROPIC_API_KEY;
  delete process.env.ANTHROPIC_API_KEY;
  const r = await call({ task: "copilot", action: "start", mode: "plan", request: "x" }, { db: fakeDb(), claude: fakeClaude([]) });
  assert.equal(r.status, 503);
  process.env.ANTHROPIC_API_KEY = key;
}

console.log("copilot tests passed");

// ---------------------------------------------------------------- web editor hint
{
  const msg = copilot.__firstUserMessageForTest ? copilot.__firstUserMessageForTest({ request: "x", app: "web" }) : null;
  if (msg) {
    assert.match(msg.content[0].text, /<app>The user is in the web editor/);
    assert.match(msg.content[0].text, /remove_fillers/);
    assert.doesNotMatch(msg.content[0].text.split("Only use these ops:")[1].split(".")[0], /add_music/);
  }
  assert.ok(copilot.WEB_EDITOR_OPS.includes("add_title") && !copilot.WEB_EDITOR_OPS.includes("add_music"));
  console.log("web editor hint ok");
}

// ---------------------------------------------------------------- at cost: the AI balance pays each turn; empty balance stops the run
{
  const passLib = await import("../api/_lib/byok-pass.js");
  const balanceLib = await import("../api/_lib/ai-balance.js");
  const db = fakeDb({ zed: 0 });
  await passLib.grantPlan(db, "zed", { paymentId: "pay_z", productId: "ai_unlock_150" });
  await balanceLib.topUpAiBalance(db, "zed", { paymentId: "pay_zt", amountInr: 3.2 });
  const claude = fakeClaude([
    { stop_reason: "tool_use", content: [toolUse("tu1", "get_project")] },
    { stop_reason: "tool_use", content: [toolUse("tu2", "submit_plan", goodPlan)] }
  ]);
  let r = await call({ task: "copilot", action: "start", mode: "plan", runId: "zrun", request: "clean it" }, { user: "zed", db, claude });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.billing, "at_cost");
  assert.ok(r.body.cost.inr > 0 && r.body.aiBalanceInr < 3.2, JSON.stringify(r.body));
  // Something else spends the rest of the balance before the next step.
  const left = (await balanceLib.getAiBalance(db, "zed")).balanceInr;
  await balanceLib.chargeAiCost(db, "zed", { runId: "drain", inr: left });
  r = await call({ task: "copilot", action: "continue", runId: "cp_zrun", state: r.body.state, results: [{ id: "tu1", output: {} }] }, { user: "zed", db, claude });
  assert.equal(r.status, 402, JSON.stringify(r.body));
  assert.equal(r.body.code, "AI_BALANCE_LOW");
  assert.match(r.body.error, /AI balance is ₹0\.00/, "plan holders see their AI balance, not credits");
  assert.equal(claude.left(), 1, "no AI call was made on an empty balance");
  console.log("at-cost copilot stops on an empty AI balance ok");
}
{
  // Starting with too little balance says so in rupees (it said "Not enough credits" before 2.15.0).
  const passLib = await import("../api/_lib/byok-pass.js");
  const db = fakeDb({ yan: 0 });
  await passLib.grantPlan(db, "yan", { paymentId: "pay_y", productId: "ai_unlock_150" });
  const r = await call({ task: "copilot", action: "start", mode: "plan", runId: "yrun", request: "clean it" }, { user: "yan", db, claude: fakeClaude([]) });
  assert.equal(r.status, 402);
  assert.equal(r.body.code, "AI_BALANCE_LOW");
  assert.match(r.body.error, /AI balance is ₹0\.00/);
  assert.ok(r.body.neededInr > 0);
  console.log("at-cost copilot low balance message ok");
}
