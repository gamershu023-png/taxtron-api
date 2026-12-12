// Run: node tests/dub.test.mjs
// AI dubbing helpers: sentence slots, translate batches, line split, speed fit, real price first.
import assert from "node:assert/strict";
const D = await import(new URL("../desktop/dub-core.js", import.meta.url).href);
const P = await import(new URL("../edit/ai-prices.js", import.meta.url).href);

const w = (t, ts, te) => ({ t, ts, te, s: ts, e: te });
const words = [w("Namaste", 0.1, 0.5), w("doston.", 0.55, 0.9), w("Aaj", 2.0, 2.3), w("hum", 2.35, 2.6), w("baat", 2.65, 2.9), w("karenge.", 2.95, 3.5), w("Subscribe", 6.0, 6.5), w("karna.", 6.55, 7.0)];
{
  const segs = D.dubSegments(words);
  assert.deepEqual(segs.map((s) => s.text), ["Namaste doston.", "Aaj hum baat karenge.", "Subscribe karna."]);
  assert.equal(segs[0].slot, 1.9, "slot runs to the next sentence");
  assert.equal(segs[2].slot, 2.5, "last line: 1.5 s after it ends");
  const part = D.dubSegments(words, { from: 1.5, to: 4 });
  assert.deepEqual(part.map((s) => s.text), ["Aaj hum baat karenge."]);
  assert.equal(part[0].slot, 2, "never past the end of the clip");
}
{
  const segs = Array.from({ length: 10 }, (_, i) => ({ i, text: "x".repeat(500), ts: i, te: i + 1, slot: 1 }));
  const b = D.translateBatches(segs);
  assert.equal(b.length, 4);
  assert.ok(b.every((x) => x.map((s) => s.text.length + 1).reduce((a, c) => a + c, 0) <= D.TRANSLATE_BATCH_CHARS));
  assert.deepEqual(D.splitTranslation("1. नमस्ते दोस्तों।\n2) आज हम बात करेंगे।\n\n", 2), ["नमस्ते दोस्तों।", "आज हम बात करेंगे।"]);
  assert.equal(D.splitTranslation("one line only", 2), null);
}
{
  assert.equal(D.fitSpeed(1, 2), 1);
  assert.equal(D.fitSpeed(2.4, 2), 1.2);
  assert.equal(D.fitSpeed(5, 2), D.DUB_MAX_SPEED);
  assert.equal(D.voiceLanguageFor("hinglish"), "hi-IN");
  assert.equal(D.voiceLanguageFor("ta-IN"), "ta-IN");
}
{
  // 1,000 source characters: translate ₹2 + voice 1,150 characters × ₹3/1000 = ₹3.45 -> ₹5.45.
  const segs = [{ i: 0, text: "a".repeat(1000), ts: 0, te: 10, slot: 10 }];
  const p = D.dubPrice(segs);
  assert.equal(p.rows[0].inr, (1000 / 1000) * P.SARVAM.translateInrPer1000Chars);
  assert.equal(p.rows[1].inr, Math.round(1.15 * P.SARVAM.ttsInrPer1000Chars * 100) / 100);
  assert.equal(p.providerInr, 5.45);
  assert.match(p.text, /^Real provider cost/);
  assert.equal(p.credits, 1 + 4, "1 translate run + 1,150 voice characters (4 credits)");
  const withListen = D.dubPrice(segs, { needsTranscript: true, durationSec: 120 });
  assert.equal(withListen.rows[0].id, "listen");
  assert.ok(withListen.providerInr > p.providerInr);
  assert.equal(withListen.credits, p.credits + 2);
}
console.log("dub: all tests passed");
