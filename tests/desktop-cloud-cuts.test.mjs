// node tests/desktop-cloud-cuts.test.mjs — cloud render receives the newer clip settings and names what an old worker skips.
import assert from "node:assert/strict";
import { buildCloudCuts, cloudUnsupportedSettings } from "../desktop/export-modal.js";

const edl = {
  videoClips: [
    { track: "V1", mediaId: "m1", startSec: 0, endSec: 2, timelineStartSec: 0, fitMode: "blur", flipH: true },
    { track: "V1", mediaId: "m1", startSec: 2, endSec: 4, timelineStartSec: 2, freeze: true, muteAudio: true },
    { track: "V2", mediaId: "m2", startSec: 0, endSec: 1, timelineStartSec: 0 }
  ]
};
const cuts = buildCloudCuts(edl);
assert.equal(cuts.length, 2);
assert.equal(cuts[0].fitMode, "blur");
assert.equal(cuts[0].flipH, true);
assert.equal(cuts[1].freeze, true);
assert.equal(cuts[1].muteAudio, true);
assert.deepEqual(cloudUnsupportedSettings(cuts, ["fitMode", "flip", "freeze", "muteAudio"]), []);
const old = cloudUnsupportedSettings(cuts, undefined);
assert.equal(old.length, 3);
assert.match(old.join(" "), /Mirror/);
console.log("desktop cloud cuts: ok");
