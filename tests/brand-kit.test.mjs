// node tests/brand-kit.test.mjs — brand kit helpers (desktop/brand-kit-core.js).
import assert from "node:assert/strict";

const b = await import("../desktop/brand-kit-core.js");

// normalize
const k = b.normalizeBrandKit({ name: "  Sharma   Sweets ", handle: "sharmasweets", accent: "#ff5500", font: "Comic Sans", logoSize: 5, logoCorner: "middle" });
assert.equal(k.name, "Sharma Sweets");
assert.equal(k.handle, "@sharmasweets");
assert.equal(k.accent, "#FF5500");
assert.equal(k.highlight, "#FF5500"); // highlight follows the brand colour unless set
assert.equal(k.font, "");
assert.equal(k.logoSize, 0.3);
assert.equal(k.logoCorner, "top-right");
assert.equal(b.normalizeBrandKit({ handle: "sharma.in" }).handle, "sharma.in"); // a website stays as typed
assert.ok(b.isEmptyKit({}));
assert.ok(!b.isEmptyKit({ name: "X" }));

// template fields
const tpl = { fields: [{ key: "shop" }, { key: "handle" }, { key: "discount" }, { key: "contact" }] };
assert.deepEqual(b.brandFieldDefaults({ name: "Sharma Sweets", handle: "@ss" }, tpl), { shop: "Sharma Sweets", handle: "@ss", contact: "@ss" });
assert.deepEqual(b.brandFieldDefaults({}, tpl), {});

// logo placement: the logo sits inside the frame, in the chosen corner, with a margin
for (const [W, H] of [[1080, 1920], [1920, 1080], [1080, 1080]]) {
  for (const corner of ["top-right", "top-left", "bottom-right", "bottom-left"]) {
    for (const [iw, ih] of [[500, 500], [1200, 300], [300, 900]]) {
      const p = b.logoPlacement({ logoCorner: corner, logoSize: 0.14 }, W, H, iw, ih);
      const left = W / 2 + p.posX - p.width / 2;
      const top = H / 2 + p.posY - p.height / 2;
      assert.ok(left >= 0 && left + p.width <= W && top >= 0 && top + p.height <= H, `${W}x${H} ${corner} ${iw}x${ih} inside`);
      assert.equal(Math.sign(p.posX), corner.endsWith("right") ? 1 : -1);
      assert.equal(Math.sign(p.posY), corner.startsWith("bottom") ? 1 : -1);
      assert.ok(Math.abs(Math.max(p.width, p.height) - Math.min(W, H) * 0.14) <= 2, `longer side = 14% of the short frame side (${p.width}x${p.height})`);
    }
  }
}
assert.equal(b.logoPlacement({ logoCorner: "off" }, 1080, 1920, 100, 100), null);

// apply to a draft
const d = {
  width: 1080,
  height: 1920,
  videoClips: [
    { id: "v1", track: "V1", startSec: 0, endSec: 10, timelineStartSec: 0, speed: 1 },
    { id: "old", track: "V6", brandLogo: true, startSec: 0, endSec: 3 },
    { id: "mine", track: "V6", startSec: 0, endSec: 2 }
  ],
  motionGraphics: [
    { type: "intro", accent: "#38D6C4" },
    { type: "callout", accent: "#38D6C4", color: "#0B1426" },
    { type: "list", accent: "#0B1426" },
    { type: "endcard", accent: "#38D6C4", keepColors: true }
  ],
  captionStyle: { fontName: "Impact", highlightColor: "#FFD400" }
};
const r = b.applyBrandToDraft(d, { name: "S", accent: "#7A1FA2", font: "Segoe UI", logoPath: "C:/logo.png" }, { logo: { id: "m1", name: "logo.png", sourcePath: "C:/logo.png", width: 400, height: 400 }, newId: () => "brandclip" });
assert.equal(r.graphics, 2);
assert.equal(d.motionGraphics[0].accent, "#7A1FA2");
assert.equal(d.motionGraphics[1].color, "#FFFFFF"); // white text on a dark purple badge
assert.equal(d.motionGraphics[2].accent, "#0B1426"); // list card untouched
assert.equal(d.motionGraphics[3].accent, "#38D6C4"); // keepColors untouched
assert.equal(d.captionStyle.highlightColor, "#7A1FA2");
assert.equal(d.captionStyle.fontName, "Segoe UI");
assert.ok(r.logoPlaced);
const logos = d.videoClips.filter((c) => c.brandLogo);
assert.equal(logos.length, 1); // old brand logo replaced
assert.ok(d.videoClips.some((c) => c.id === "mine")); // the creator's own V6 clip stays
assert.equal(logos[0].track, "V6");
assert.equal(logos[0].endSec, 10);
assert.equal(logos[0].opacity, 0.9);
assert.equal(d.brandKit.name, "S");
// Hindi captions keep the Devanagari font
const d2 = { videoClips: [], motionGraphics: [], captionStyle: { fontName: "Noto Sans Devanagari" } };
b.applyBrandToDraft(d2, { font: "Impact", name: "x" });
assert.equal(d2.captionStyle.fontName, "Noto Sans Devanagari");
// no V1 yet -> no logo clip
const d3 = { videoClips: [], motionGraphics: [] };
assert.equal(b.applyBrandToDraft(d3, { logoPath: "a.png", name: "x" }, { logo: { id: "m", width: 10, height: 10 } }).logoPlaced, false);

console.log("brand-kit: all tests passed");
