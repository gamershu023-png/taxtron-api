/**
 * Belvoid Studio — Effects browser (`desktop/effects-browser.js`)
 *
 * One "Effects" tab in the left dock, like CapCut / Premiere's effects panel:
 * - Transitions with moving previews: click to put one on the cut under the playhead,
 *   or "All cuts" for every cut on the main track
 * - Text & titles: the motion-graphic titles, captions and the text style pack
 * - Stickers: emoji, Subscribe / Like buttons, arrows, circles, sale tags. Each one is
 *   drawn to a transparent PNG, saved on this PC and placed on a free overlay track
 *   at the playhead with a pop-in, so it renders exactly like any picture layer
 * - Looks: the colour looks previewed on your own footage
 * - Speed: constant speeds, speed ramps and freeze frame for the selected clip
 *
 * Everything goes through existing commands or plain store edits; nothing new is needed
 * from the renderer.
 */

import { TRANSITIONS, MG_TEMPLATES } from "./transitions-mg.js";
import { LOOK_PRESETS } from "./color-fx.js";
import { setKeyframe } from "./keyframes.js";
import { isTauriRuntime, saveCachedAsset } from "./tauri-bridge.js";

const TRANSITION_HINTS = {
  cut: "Straight cut, no effect",
  dissolve: "Soft blend from one shot to the next",
  dip: "Fades through black",
  whip: "Fast swipe with motion blur",
  slide: "Next shot pushes in from the side",
  zoom: "Punches in through the cut"
};

/** Sticker designs. `w`/`h` are the PNG size; drawn by drawSticker(). */
export const STICKERS = [
  { id: "subscribe", label: "Subscribe", kind: "pill", text: "SUBSCRIBE", icon: "🔔", bg: "#ff1f3d", fg: "#ffffff", w: 900, h: 240, group: "buttons" },
  { id: "like", label: "Like", kind: "pill", text: "LIKE", icon: "👍", bg: "#1d9bf0", fg: "#ffffff", w: 600, h: 220, group: "buttons" },
  { id: "follow", label: "Follow", kind: "pill", text: "FOLLOW", icon: "➕", bg: "#7c5cff", fg: "#ffffff", w: 700, h: 220, group: "buttons" },
  { id: "link", label: "Link in bio", kind: "pill", text: "LINK IN BIO", icon: "🔗", bg: "#ffffff", fg: "#0b1020", w: 900, h: 220, group: "buttons" },
  { id: "new", label: "NEW burst", kind: "burst", text: "NEW", bg: "#f5a524", fg: "#0b1020", w: 520, h: 520, group: "tags" },
  { id: "sale", label: "Sale tag", kind: "tag", text: "SALE", sub: "UP TO 50% OFF", bg: "#ff1f3d", fg: "#ffffff", w: 760, h: 360, group: "tags" },
  { id: "wait", label: "Wait for it", kind: "bubble", text: "WAIT FOR IT…", bg: "#ffffff", fg: "#0b1020", w: 860, h: 320, group: "tags" },
  { id: "omg", label: "OMG", kind: "burst", text: "OMG!", bg: "#ff3df5", fg: "#ffffff", w: 520, h: 520, group: "tags" },
  { id: "arrow", label: "Arrow", kind: "arrow", bg: "#ffde2e", w: 640, h: 320, group: "shapes" },
  { id: "ring", label: "Circle", kind: "ring", bg: "#ff1f3d", w: 520, h: 520, group: "shapes" },
  { id: "check", label: "Tick", kind: "check", bg: "#22c55e", w: 420, h: 420, group: "shapes" },
  { id: "cross", label: "Cross", kind: "cross", bg: "#ef4444", w: 420, h: 420, group: "shapes" },
  ...["🔥", "😂", "😱", "🤯", "❤️", "💯", "👀", "✨", "🎉", "⭐", "⚡", "💸", "🙏", "👇"].map((ch, i) => ({ id: `emoji${i}`, label: ch, kind: "emoji", text: ch, w: 400, h: 400, group: "emoji" }))
];

const SPEED_PRESETS = [
  { id: "x05", label: "Slow 0.5x", speed: 0.5 },
  { id: "x2", label: "Fast 2x", speed: 2 },
  { id: "x3", label: "Timelapse 3x", speed: 3 },
  { id: "x1", label: "Normal 1x", speed: 1 },
  { id: "rampUp", label: "Speed up", ramp: [1, 2.5, "easeIn"], hint: "Starts normal, ends fast" },
  { id: "slowEnd", label: "Slow-mo finish", ramp: [1, 0.4, "easeOut"], hint: "Ends in slow motion" },
  { id: "hero", label: "Hero moment", ramp: [2.2, 0.35, "easeOut"], hint: "Rushes in, then hangs in slow motion" },
  { id: "quickIn", label: "Quick start", ramp: [2.5, 1, "easeOut"], hint: "Zips through the start" },
  { id: "freeze", label: "Freeze frame", freeze: true, hint: "Holds the frame under the playhead for 2 s" }
];

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const FONT = "'Inter','Segoe UI',Arial,sans-serif";
const EMOJI_FONT = "'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";

/** Draw one sticker into a canvas of its own size (transparent background). */
export function drawSticker(canvas, s) {
  canvas.width = s.w;
  canvas.height = s.h;
  const ctx = canvas.getContext("2d");
  const { w, h } = s;
  ctx.clearRect(0, 0, w, h);
  ctx.lineJoin = "round";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  const shadow = () => {
    ctx.shadowColor = "rgba(0,0,0,0.35)";
    ctx.shadowBlur = h * 0.06;
    ctx.shadowOffsetY = h * 0.03;
  };
  const noShadow = () => {
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
  };
  switch (s.kind) {
    case "pill": {
      const pad = h * 0.1;
      shadow();
      ctx.fillStyle = s.bg;
      roundRect(ctx, pad, pad, w - pad * 2, h - pad * 2, (h - pad * 2) / 2);
      ctx.fill();
      noShadow();
      const fs = h * 0.36;
      ctx.font = `900 ${fs}px ${FONT}`;
      const iconW = s.icon ? fs * 1.25 : 0;
      const textW = ctx.measureText(s.text).width;
      const start = w / 2 - (iconW + textW) / 2;
      if (s.icon) {
        ctx.font = `${fs}px ${EMOJI_FONT}`;
        ctx.fillText(s.icon, start + fs * 0.5, h / 2 + fs * 0.04);
      }
      ctx.font = `900 ${fs}px ${FONT}`;
      ctx.fillStyle = s.fg;
      ctx.textAlign = "left";
      ctx.fillText(s.text, start + iconW, h / 2 + fs * 0.04);
      break;
    }
    case "burst": {
      const cx = w / 2;
      const cy = h / 2;
      const r1 = w * 0.46;
      const r2 = w * 0.36;
      shadow();
      ctx.fillStyle = s.bg;
      ctx.beginPath();
      for (let i = 0; i < 32; i += 1) {
        const a = (i / 32) * Math.PI * 2;
        const r = i % 2 ? r2 : r1;
        ctx[i ? "lineTo" : "moveTo"](cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      noShadow();
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18);
      ctx.fillStyle = s.fg;
      ctx.font = `900 ${w * (s.text.length > 3 ? 0.2 : 0.24)}px ${FONT}`;
      ctx.fillText(s.text, 0, w * 0.01);
      ctx.restore();
      break;
    }
    case "tag": {
      shadow();
      ctx.fillStyle = s.bg;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(-0.06);
      roundRect(ctx, -w * 0.44, -h * 0.38, w * 0.88, h * 0.76, h * 0.12);
      ctx.fill();
      noShadow();
      ctx.fillStyle = s.fg;
      ctx.font = `900 ${h * 0.34}px ${FONT}`;
      ctx.fillText(s.text, 0, -h * 0.08);
      ctx.font = `800 ${h * 0.12}px ${FONT}`;
      ctx.fillText(s.sub || "", 0, h * 0.22);
      ctx.restore();
      break;
    }
    case "bubble": {
      shadow();
      ctx.fillStyle = s.bg;
      roundRect(ctx, w * 0.04, h * 0.08, w * 0.92, h * 0.66, h * 0.2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w * 0.22, h * 0.7);
      ctx.lineTo(w * 0.16, h * 0.94);
      ctx.lineTo(w * 0.36, h * 0.72);
      ctx.fill();
      noShadow();
      ctx.fillStyle = s.fg;
      ctx.font = `900 ${h * 0.24}px ${FONT}`;
      ctx.fillText(s.text, w / 2, h * 0.42);
      break;
    }
    case "arrow": {
      shadow();
      ctx.fillStyle = s.bg;
      ctx.strokeStyle = "#0b1020";
      ctx.lineWidth = h * 0.04;
      ctx.beginPath();
      ctx.moveTo(w * 0.06, h * 0.38);
      ctx.lineTo(w * 0.6, h * 0.38);
      ctx.lineTo(w * 0.6, h * 0.12);
      ctx.lineTo(w * 0.95, h * 0.5);
      ctx.lineTo(w * 0.6, h * 0.88);
      ctx.lineTo(w * 0.6, h * 0.62);
      ctx.lineTo(w * 0.06, h * 0.62);
      ctx.closePath();
      ctx.fill();
      noShadow();
      ctx.stroke();
      break;
    }
    case "ring": {
      shadow();
      ctx.strokeStyle = s.bg;
      ctx.lineWidth = w * 0.06;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, w * 0.42, h * 0.36, -0.2, 0.15, Math.PI * 2 - 0.05);
      ctx.stroke();
      break;
    }
    case "check":
    case "cross": {
      shadow();
      ctx.fillStyle = s.bg;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, w * 0.44, 0, Math.PI * 2);
      ctx.fill();
      noShadow();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = w * 0.1;
      ctx.lineCap = "round";
      ctx.beginPath();
      if (s.kind === "check") {
        ctx.moveTo(w * 0.28, h * 0.52);
        ctx.lineTo(w * 0.44, h * 0.67);
        ctx.lineTo(w * 0.73, h * 0.36);
      } else {
        ctx.moveTo(w * 0.32, h * 0.32);
        ctx.lineTo(w * 0.68, h * 0.68);
        ctx.moveTo(w * 0.68, h * 0.32);
        ctx.lineTo(w * 0.32, h * 0.68);
      }
      ctx.stroke();
      break;
    }
    default: {
      // emoji
      ctx.font = `${h * 0.78}px ${EMOJI_FONT}`;
      shadow();
      ctx.fillText(s.text, w / 2, h * 0.54);
      noShadow();
    }
  }
}

const canvasToBytes = (canvas) =>
  new Promise((resolve, reject) =>
    canvas.toBlob(async (b) => {
      if (!b) return reject(new Error("Could not draw the sticker."));
      resolve({ blob: b, bytes: new Uint8Array(await b.arrayBuffer()) });
    }, "image/png")
  );

const toBase64 = (bytes) => {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
};

export function installEffectsBrowser(host, registry) {
  const { store, state, $ } = host;
  const pane = $("dock-effects");
  if (!pane) return {};
  const esc = host.escapeHtml;
  let section = localStorage.getItem("belvoid_fx_section") || "transitions";

  const clipDur = (c) => Math.max(0.1, (c.endSec - c.startSec) / Math.max(0.25, Number(c.speed) || 1));
  const v1Sorted = () => store.edl.videoClips.filter((c) => c.track === "V1").sort((a, b) => (a.timelineStartSec || 0) - (b.timelineStartSec || 0));

  /** Selected video/audio clip, else the V1 clip under the playhead. */
  const targetClip = () => {
    const sel = host.findSelectedItem();
    if (sel && (sel.kind === "video" || sel.kind === "audio")) return sel;
    const t = state.playheadSec;
    const c = v1Sorted().find((x) => t >= (x.timelineStartSec || 0) && t < (x.timelineStartSec || 0) + clipDur(x));
    return c ? { kind: "video", item: c } : null;
  };

  // ---------------------------------------------------------------- actions
  const applyTransition = (type, all = false) => {
    const v1 = v1Sorted();
    if (v1.length < 2) {
      host.showToast("Transitions go between two clips. Split your video (S) or add another clip first.", "error");
      return;
    }
    let target = null;
    if (!all) {
      const sel = host.findSelectedItem();
      if (sel?.kind === "video" && sel.item.track === "V1") target = sel.item;
      if (!target) {
        // The cut nearest the playhead
        let best = null;
        for (const c of v1.slice(1)) {
          const d = Math.abs((c.timelineStartSec || 0) - state.playheadSec);
          if (!best || d < best.d) best = { c, d };
        }
        target = best?.c;
      }
      if (target && target.id === v1[0].id) target = v1[1];
    }
    store.commit(
      (d) => {
        const list = d.videoClips.filter((c) => c.track === "V1").sort((a, b) => (a.timelineStartSec || 0) - (b.timelineStartSec || 0));
        list.forEach((c, i) => {
          if (i === 0) return;
          if (all || c.id === target?.id) {
            c.transition = type;
            c.transitionDur = Math.min(Number(c.transitionDur) || 0.5, clipDur(c) / 2, 0.8) || 0.5;
          }
        });
      },
      { reason: "transition", trackManualAction: "transformEdits" }
    );
    if (!all && target) state.playheadSec = Math.max(0, (target.timelineStartSec || 0) - 0.6);
    host.renderTimeline();
    host.renderInspector();
    host.updatePlayheadUi();
    host.renderPreviewNow();
    host.showToast(type === "cut" ? (all ? "Removed transitions from every cut." : "Transition removed.") : `${TRANSITIONS[type]?.label || type} added ${all ? `to all ${v1.length - 1} cuts` : "to the cut"}. Press Space to watch it.`);
  };

  const freeVideoTrackAt = (t0, dur) => {
    for (const tr of ["V2", "V3", "V4", "V5", "V6"]) {
      if (store.edl.tracks?.[tr]?.locked) continue;
      const busy = store.edl.videoClips.some((c) => c.track === tr && (c.timelineStartSec || 0) < t0 + dur && (c.timelineStartSec || 0) + clipDur(c) > t0);
      if (!busy) return tr;
    }
    return "V6";
  };

  const addSticker = async (s) => {
    const canvas = document.createElement("canvas");
    drawSticker(canvas, s);
    const { blob, bytes } = await canvasToBytes(canvas);
    const name = `sticker_${s.id}.png`;
    let entry;
    if (isTauriRuntime()) {
      const saved = await saveCachedAsset(name, toBase64(bytes), `belvoid-sticker-${s.id}-v1`);
      entry = { isNativePath: true, path: saved.localPath, name };
    } else {
      entry = { isNativePath: false, path: name, name, objectUrl: URL.createObjectURL(blob), file: blob };
    }
    Object.assign(entry, { kind: "image", durationSec: 3, durationProbed: true, width: s.w, height: s.h, hasAudio: false });
    const [asset] = await host.ingestMediaEntries([entry], { autoPlace: false });
    if (!asset) return;
    const t0 = Math.max(0, state.playheadSec);
    const track = freeVideoTrackAt(t0, 3);
    const id = host.placeMediaAt(asset, track, t0);
    if (!id) return;
    const big = ["pill", "tag", "bubble"].includes(s.kind);
    const size = big ? 0.42 : s.kind === "emoji" ? 0.24 : 0.3;
    store.commit(
      (d) => {
        const c = d.videoClips.find((x) => x.id === id);
        if (!c) return;
        c.endSec = 3;
        c.scale = size;
        const ref = host.getAspectDimensions(d.aspectRatio, 1080);
        c.posY = Math.round((s.group === "buttons" ? 0.28 : -0.2) * ref.height);
        c.fitMode = "fit";
        c.keyframes = {};
        setKeyframe(c, "scale", 0, size * 0.2, "easeOut");
        setKeyframe(c, "scale", 0.22, size * 1.12, "easeOut");
        setKeyframe(c, "scale", 0.34, size, "linear");
        c.fadeOutSec = 0.25;
      },
      { reason: "sticker", skipUndo: true }
    );
    state.selectedItemId = id;
    // Park the playhead just after the pop-in so the sticker shows at full size.
    state.playheadSec = t0 + 0.5;
    host.renderTimeline();
    host.renderInspector();
    host.updatePlayheadUi();
    host.renderPreviewNow();
    host.showToast(`${s.label} sticker added on ${track}. Drag it on the timeline, or use Zoom and Position in the inspector.`);
  };

  const applySpeed = (p) => {
    const sel = targetClip();
    if (!sel) {
      host.showToast("Select a clip (or put the playhead over one) first.", "error");
      return;
    }
    state.selectedItemId = sel.item.id;
    if (p.freeze) {
      registry.run("clip.freeze");
      return;
    }
    if (p.ramp) {
      const set = (id, v) => {
        const el = $(id);
        if (el) {
          el.value = String(v);
          el.dispatchEvent(new Event("input", { bubbles: true }));
        }
      };
      set("bvRampFrom", p.ramp[0]);
      set("bvRampTo", p.ramp[1]);
      set("bvRampSegs", 8);
      if ($("bvRampEase")) $("bvRampEase").value = p.ramp[2];
      registry.run("edit.speedRamp");
      host.showToast(`${p.label} applied. Undo (Ctrl+Z) to go back.`);
      return;
    }
    const listKey = sel.kind === "audio" ? "audioClips" : "videoClips";
    store.commit(
      (d) => {
        const c = d[listKey].find((x) => x.id === sel.item.id);
        if (c) {
          c.speed = p.speed;
          c.userLocked = true;
        }
      },
      { reason: "speed", trackManualAction: "transformEdits" }
    );
    host.renderTimeline();
    host.renderInspector();
    host.renderPreviewNow();
    host.showToast(`Clip speed set to ${p.speed}x.`);
  };

  // ---------------------------------------------------------------- look previews
  const lookFilter = (look) => {
    const a = look.adj || {};
    const parts = [];
    if (a.exposure) parts.push(`brightness(${(1 + a.exposure * 0.6).toFixed(2)})`);
    if (a.contrast) parts.push(`contrast(${a.contrast})`);
    if (a.saturation !== undefined) parts.push(`saturate(${a.saturation})`);
    if (a.temperature > 0) parts.push(`sepia(${Math.min(0.6, a.temperature * 0.6).toFixed(2)})`);
    if (a.temperature < 0) parts.push(`hue-rotate(${Math.round(a.temperature * 40)}deg)`);
    return parts.join(" ") || "none";
  };
  const posterSource = () => {
    const c = v1Sorted()[0];
    if (!c) return null;
    const strip = document.querySelector(`.timeline-clip[data-item-id="${c.id}"] canvas.bv-filmstrip`);
    return strip || null;
  };

  // ---------------------------------------------------------------- render
  const SECTIONS = [
    ["transitions", "Transitions"],
    ["text", "Text"],
    ["stickers", "Stickers"],
    ["looks", "Looks"],
    ["speed", "Speed"]
  ];

  const render = () => {
    const nav = `<div class="bv-fx-nav" role="tablist">${SECTIONS.map(([k, l]) => `<button type="button" role="tab" class="bv-chip${k === section ? " active" : ""}" data-sec="${k}" aria-selected="${k === section}">${l}</button>`).join("")}</div>`;
    let body = "";
    if (section === "transitions") {
      body = `<p class="bv-fx-hint">Click to add to the cut nearest the playhead. Drag the playhead to choose a cut.</p>
        <div class="bv-fx-grid">${Object.entries(TRANSITIONS)
          .map(
            ([k, t]) => `<button type="button" class="bv-fx-tile" data-trans="${k}" title="${esc(TRANSITION_HINTS[k] || t.label)}">
              <span class="bv-fx-prev bv-tr bv-tr-${k}"><i class="a"></i><i class="b"></i></span><span class="bv-fx-name">${esc(t.label)}</span></button>`
          )
          .join("")}</div>
        <div class="bv-fx-row"><span>Put one on every cut:</span><select id="bvFxAllType">${Object.entries(TRANSITIONS).map(([k, t]) => `<option value="${k}" ${k === "dissolve" ? "selected" : ""}>${esc(t.label)}</option>`).join("")}</select><button type="button" class="btn btn-xs" id="bvFxAllBtn">All cuts</button></div>`;
    } else if (section === "text") {
      body = `<p class="bv-fx-hint">Titles appear at the playhead. Edit the words in the inspector on the right.</p>
        <div class="bv-fx-grid">${Object.entries(MG_TEMPLATES)
          .map(
            ([k, t]) => `<button type="button" class="bv-fx-tile" data-mg="${k}" title="Add ${esc(t.label)}">
              <span class="bv-fx-prev bv-mg bv-mg-${k}" style="--acc:${esc(t.accent)}"><b>${esc(k === "progress" ? "" : k === "counter" ? `${t.prefix || ""}${t.toValue}` : t.text)}</b>${t.subtext ? `<small>${esc(t.subtext)}</small>` : ""}${k === "list" ? "<small>• Point one<br>• Point two</small>" : ""}</span>
              <span class="bv-fx-name">${esc(t.label)}</span></button>`
          )
          .join("")}
          <button type="button" class="bv-fx-tile" data-fx-cmd="caption" title="Add a caption at the playhead"><span class="bv-fx-prev bv-mg bv-mg-caption"><b>Caption</b></span><span class="bv-fx-name">Caption</span></button>
        </div>
        <button type="button" class="btn btn-xs bv-fx-wide" data-fx-cmd="textpack">✦ More text styles and title packs…</button>`;
    } else if (section === "stickers") {
      const groups = [["buttons", "Buttons"], ["tags", "Tags & bubbles"], ["shapes", "Arrows & shapes"], ["emoji", "Emoji"]];
      body = `<p class="bv-fx-hint">Click a sticker to drop it at the playhead with a pop-in. It goes on a free layer above your video.</p>
        ${groups
          .map(
            ([g, l]) => `<div class="bv-fx-sub">${l}</div><div class="bv-fx-grid ${g === "emoji" ? "emoji" : ""}">${STICKERS.filter((s) => s.group === g)
              .map((s) => `<button type="button" class="bv-fx-tile sticker" data-sticker="${s.id}" title="Add ${esc(s.label)}"><canvas data-sticker-prev="${s.id}"></canvas>${g === "emoji" ? "" : `<span class="bv-fx-name">${esc(s.label)}</span>`}</button>`)
              .join("")}</div>`
          )
          .join("")}`;
    } else if (section === "looks") {
      body = `<p class="bv-fx-hint">Colour for the whole video. Fine-tune it on the Color &amp; Audio page.</p>
        <div class="bv-fx-grid">${Object.entries(LOOK_PRESETS)
          .map(
            ([k, l]) => `<button type="button" class="bv-fx-tile" data-look="${k}"><span class="bv-fx-prev bv-look" data-look-prev="${k}" style="filter:${lookFilter(l)}"></span><span class="bv-fx-name">${esc(l.label)}</span></button>`
          )
          .join("")}</div>`;
    } else if (section === "speed") {
      body = `<p class="bv-fx-hint">Works on the selected clip, or the clip under the playhead.</p>
        <div class="bv-fx-sub">Constant speed</div>
        <div class="bv-fx-grid">${SPEED_PRESETS.filter((p) => p.speed)
          .map((p) => `<button type="button" class="bv-fx-tile" data-speed="${p.id}"><span class="bv-fx-prev bv-speed"><b>${p.speed}x</b></span><span class="bv-fx-name">${esc(p.label)}</span></button>`)
          .join("")}</div>
        <div class="bv-fx-sub">Speed ramps</div>
        <div class="bv-fx-grid">${SPEED_PRESETS.filter((p) => !p.speed)
          .map(
            (p) => `<button type="button" class="bv-fx-tile" data-speed="${p.id}" title="${esc(p.hint || "")}"><span class="bv-fx-prev bv-speed">${p.ramp ? rampSvg(p.ramp) : "<b>❄</b>"}</span><span class="bv-fx-name">${esc(p.label)}</span></button>`
          )
          .join("")}</div>`;
    }
    pane.innerHTML = `${nav}<div class="bv-fx-body">${body}</div>`;

    pane.querySelectorAll("canvas[data-sticker-prev]").forEach((cv) => {
      const s = STICKERS.find((x) => x.id === cv.dataset.stickerPrev);
      const scaled = { ...s, w: Math.round(s.w / 4), h: Math.round(s.h / 4) };
      drawSticker(cv, scaled);
    });
    if (section === "looks") {
      const src = posterSource();
      if (src) {
        pane.querySelectorAll("[data-look-prev]").forEach((el) => {
          const cv = document.createElement("canvas");
          cv.width = 160;
          cv.height = 90;
          try {
            const fw = Math.min(src.width, Math.round(src.height * (16 / 9)));
            cv.getContext("2d").drawImage(src, 0, 0, fw, src.height, 0, 0, 160, 90);
            el.appendChild(cv);
            el.classList.add("has-frame");
          } catch {
            // keep the gradient swatch
          }
        });
      }
    }
  };

  function rampSvg([a, b, ease]) {
    const pts = [];
    for (let i = 0; i <= 12; i += 1) {
      const p = i / 12;
      const e = ease === "easeIn" ? p * p * p : ease === "easeOut" ? 1 - Math.pow(1 - p, 3) : p;
      const v = a + (b - a) * e;
      pts.push(`${(p * 100).toFixed(1)},${(36 - (Math.log2(v) + 2) * 8).toFixed(1)}`);
    }
    return `<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.join(" ")}"/></svg>`;
  }

  pane.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.sec) {
      section = b.dataset.sec;
      localStorage.setItem("belvoid_fx_section", section);
      render();
      return;
    }
    if (b.dataset.trans) return applyTransition(b.dataset.trans);
    if (b.id === "bvFxAllBtn") return applyTransition($("bvFxAllType")?.value || "dissolve", true);
    if (b.dataset.mg) return registry.run(`graphic.add.${b.dataset.mg}`);
    if (b.dataset.fxCmd === "caption") return $("addCaptionBtn")?.click();
    if (b.dataset.fxCmd === "textpack") return registry.run("templates.text");
    if (b.dataset.sticker) {
      const s = STICKERS.find((x) => x.id === b.dataset.sticker);
      b.disabled = true;
      addSticker(s)
        .catch((err) => host.showToast(`Could not add the sticker: ${err?.message || err}`, "error"))
        .finally(() => (b.disabled = false));
      return;
    }
    if (b.dataset.look) {
      registry.run(`look.${b.dataset.look}`);
      setTimeout(render, 50);
      return;
    }
    if (b.dataset.speed) return applySpeed(SPEED_PRESETS.find((p) => p.id === b.dataset.speed));
  });

  // Render when the tab is first shown, and refresh look previews when footage arrives.
  document.querySelector('.dock-tab[data-dock="effects"]')?.addEventListener("click", () => setTimeout(render, 0));
  render();

  registry.register({
    id: "effects.open",
    title: "Effects: Transitions, Text, Stickers, Looks, Speed",
    group: "View",
    run: () => {
      if (state.uiMode !== "pro" && state.uiMode !== "creator") return;
      host.switchPage("edit");
      document.querySelector('.dock-tab[data-dock="effects"]')?.click();
    },
    keywords: "browser library transitions stickers emoji looks lut speed ramp"
  });
  for (const s of STICKERS.filter((x) => x.group !== "emoji")) {
    registry.register({ id: `sticker.${s.id}`, title: `Add Sticker: ${s.label}`, group: "Graphics", run: () => addSticker(s).catch((err) => host.showToast(String(err?.message || err), "error")), keywords: "sticker overlay emoji" });
  }
  for (const [k, t] of Object.entries(TRANSITIONS)) {
    if (k === "cut") continue;
    registry.register({ id: `transition.${k}`, title: `Transition: ${t.label} at Nearest Cut`, group: "Edit", run: () => applyTransition(k), keywords: "transition cut" });
  }

  return { render, addSticker, applyTransition };
}
