// node tests/ai-director-json.test.mjs
// Reproduces the "Expected ',' or ']' after array element" Auto-Cut failure with
// stubbed Gemini replies and checks the router recovers.
import assert from "node:assert/strict";
import { extractJsonObject, repairTruncatedJson, callGeminiJson } from "../api/_lib/ai-router.js";
import { friendlyAutoEditError } from "../api/auto-edit.js";

const full = {
  projectTitle: "Test",
  cuts: Array.from({ length: 40 }, (_, i) => ({ clipId: "c1", startSec: i, endSec: i + 0.9, transition: "cut" })),
  captions: Array.from({ length: 30 }, (_, i) => ({ text: `word {${i}} "q" ]`, startSec: i, endSec: i + 1 })),
  overlays: []
};
const pretty = JSON.stringify(full, null, 2);
const truncated = pretty.slice(0, Math.floor(pretty.length * 0.7));

// 1. The old parser's failure mode: regex grabbed up to the last "}" of a cut-off reply.
{
  const plain = JSON.stringify({ cuts: full.cuts, captions: [] }, null, 2);
  const cutOff = plain.slice(0, plain.indexOf('"clipId"', 2000) + 4);
  const lastBrace = cutOff.match(/\{[\s\S]*\}/)[0];
  assert.throws(() => JSON.parse(lastBrace), /Expected ',' or ']' after array element/);
}

// 2. Strict parse of a cut-off reply throws a typed, plain error.
assert.throws(() => extractJsonObject(truncated), (e) => e.code === "AI_BAD_JSON" && e.truncated === true);

// 3. Fences, prose and trailing commas are tolerated.
assert.deepEqual(extractJsonObject("```json\n" + pretty + "\n```"), full);
assert.deepEqual(extractJsonObject("Here you go:\n" + pretty + "\nHope that helps"), full);
assert.deepEqual(extractJsonObject('{"cuts":[{"a":1},],"x":"}",}'), { cuts: [{ a: 1 }], x: "}" });

// 4. Repair keeps the finished part and closes the rest.
{
  const fixed = repairTruncatedJson(truncated);
  assert.ok(fixed && Array.isArray(fixed.cuts) && fixed.cuts.length === 40);
  for (const c of fixed.captions || []) assert.equal(typeof c.text, "string");
  for (let cut = 50; cut < pretty.length; cut += 37) {
    const r = repairTruncatedJson(pretty.slice(0, cut));
    if (r !== null) assert.equal(typeof r, "object");
  }
}

// Stub of the @google/generative-ai client.
function stubClient(replies) {
  const calls = [];
  return {
    calls,
    getGenerativeModel({ model, generationConfig }) {
      return {
        async generateContent() {
          calls.push({ model, maxOutputTokens: generationConfig.maxOutputTokens });
          const r = replies[Math.min(calls.length - 1, replies.length - 1)];
          return {
            response: {
              text: () => r.text,
              candidates: [{ finishReason: r.finishReason || "STOP" }],
              usageMetadata: { promptTokenCount: 100, candidatesTokenCount: 50 }
            }
          };
        }
      };
    }
  };
}

const quiet = console.warn;
console.warn = () => {};

// 5. Cut-off first reply -> retried with double the room -> succeeds.
{
  const client = stubClient([{ text: truncated, finishReason: "MAX_TOKENS" }, { text: pretty }]);
  const res = await callGeminiJson({ genAI: client, models: ["m1", "m2"], parts: [{ text: "x" }], maxOutputTokens: 16384 });
  assert.deepEqual(res.parsed, full);
  assert.deepEqual(client.calls.map((c) => c.maxOutputTokens), [16384, 32768]);
}

// 6. Cut off twice -> director gets the repaired finished part.
{
  const client = stubClient([{ text: truncated, finishReason: "MAX_TOKENS" }]);
  const res = await callGeminiJson({ genAI: client, models: ["m1"], parts: [{ text: "x" }], allowJsonRepair: true });
  assert.equal(res.repaired, true);
  assert.equal(res.parsed.cuts.length, 40);
  assert.equal(client.calls.length, 2);
}

// 7. Cut off twice without repair -> plain typed error, no raw JSON message.
{
  const client = stubClient([{ text: truncated, finishReason: "MAX_TOKENS" }]);
  await assert.rejects(
    callGeminiJson({ genAI: client, models: ["m1"], parts: [{ text: "x" }] }),
    (e) => e.code === "AI_BAD_JSON" && !/position|array element/.test(e.message)
  );
  assert.equal(client.calls.length, 2);
}
console.warn = quiet;

// 8. What the Studio shows.
const shown = friendlyAutoEditError(new SyntaxError("Expected ',' or ']' after array element in JSON at position 4733"), 500);
assert.match(shown, /couldn't finish planning/);
assert.doesNotMatch(shown, /JSON|Director|position/);

console.log("ai-director-json: all checks passed");
