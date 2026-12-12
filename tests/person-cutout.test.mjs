// Run: node tests/person-cutout.test.mjs
// AI person cut-out helpers: frame plan, mask maths, clip swap and Restore original.
import assert from "node:assert/strict";
const P = await import(new URL("../desktop/person-cutout-core.js", import.meta.url).href);
const K = await import(new URL("../desktop/bg-key-core.js", import.meta.url).href);

// Frame plan: 30 fps for short clips, fewer for long ones, capped at 10 minutes.
{
  const a = P.cutoutPlan({ startSec: 0.5, endSec: 2.5, srcFps: 30 });
  assert.equal(a.fps, 30);
  assert.equal(a.frames, 60);
  assert.equal(a.times[0], 0.5);
  assert.ok(Math.abs(a.times[59] - (0.5 + 59 / 30)) < 0.002);
  assert.equal(P.cutoutPlan({ startSec: 0, endSec: 120, srcFps: 60 }).fps, 15);
  assert.equal(P.cutoutPlan({ startSec: 0, endSec: 400 }).fps, 10);
  assert.equal(P.cutoutPlan({ startSec: 0, endSec: 5000 }).durSec, P.MAX_CUTOUT_SEC);
  assert.equal(P.cutoutPlan({ isImage: true }).frames, 1);
  assert.equal(P.cutoutEtaText(a), "under a minute");
  assert.match(P.cutoutEtaText(P.cutoutPlan({ startSec: 0, endSec: 300 })), /minutes/);
}
// Mask maths: hard below/above the edge band, smooth inside it.
{
  const g = P.maskToGray(new Float32Array([0, 0.3, 0.5, 0.7, 1]), { soft: 0.12 });
  assert.deepEqual([g[0], g[1], g[4]], [0, 0, 255]);
  assert.equal(g[2], 128);
  assert.equal(g[3], 255);
  const inv = P.maskToGray(new Float32Array([0, 1]), { invert: true });
  assert.deepEqual([...inv], [255, 0]);
  assert.equal(P.personShare(new Uint8ClampedArray([0, 255, 255, 10])), 0.5);
}
// The key is a valid bgKey that removes exactly the flat green.
{
  const key = K.normalizeBgKey(P.cutoutKey({ backdrop: "color", backdropColor: "#FF8800" }));
  assert.equal(key.mode, "color");
  assert.equal(key.color, "#00B140");
  assert.equal(key.backdrop, "color");
  assert.ok(K.keyAlpha(0, 177, 64, key) < 0.05, "green goes");
  assert.ok(K.keyAlpha(200, 140, 110, key) > 0.95, "skin stays");
  assert.ok(K.keyAlpha(20, 20, 20, key) > 0.95, "black shirt stays");
}
// Clip swap and restore (trims since the cut-out carry over).
{
  const clip = { id: "c1", mediaId: "m1", sourcePath: "/v.mp4", playbackUrl: "asset://v", startSec: 4, endSec: 9, track: "V2" };
  const cut = P.applyCutoutToClip(clip, { id: "m2", sourcePath: "/v_person.mp4", playbackUrl: "asset://p" }, { durSec: 5, isImage: false });
  assert.equal(cut.mediaId, "m2");
  assert.equal(cut.startSec, 0);
  assert.equal(cut.endSec, 5);
  assert.equal(cut.bgKey.color, "#00B140");
  assert.equal(cut.personCut.mediaId, "m1");
  const back = P.restoreCutClip({ ...cut, startSec: 1, endSec: 3 });
  assert.equal(back.mediaId, "m1");
  assert.equal(back.startSec, 5);
  assert.equal(back.endSec, 7);
  assert.equal(back.bgKey, undefined);
  assert.equal(back.personCut, undefined);
  const photo = P.applyCutoutToClip({ ...clip, kind: "image", bgKey: { mode: "green" } }, { id: "m3", sourcePath: "/p.png" }, { durSec: 0, isImage: true });
  assert.equal(photo.bgKey, undefined, "PNG is already see-through");
  assert.deepEqual(P.restoreCutClip(photo).bgKey, { mode: "green" }, "old key comes back");
  assert.equal(P.restoreCutClip(clip), null);
}
console.log("person-cutout: all tests passed");
