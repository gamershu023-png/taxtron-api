/**
 * Belvoid Studio — Pro Inspector (`desktop/inspector-pro.js`)
 *
 * Extends the context-aware inspector with:
 * - Speed presets 0.25x–4x, pitch preservation and a speed-ramp tool (split into retimed segments)
 * - Rotation + crop, and per-property keyframes (add / prev / next / ease / clear) at the playhead
 * - Smart Auto-Reframe (saliency-tracked posX keyframes) for 16:9 → 9:16 / 1:1 / 4:5
 * - Fade in/out handles and transitions (with "apply to all V1 cuts")
 * - Kinetic caption presets, stroke / shadow / pill styling, SRT import + export
 * - Motion-graphic editor (intro, callout, lower-third, progress bar)
 *
 * Sliders coalesce one drag into one undo step.
 */

import { nextId, ASPECT_PRESETS } from "./edl-store.js";
import {
  EASINGS,
  KF_PROP_META,
  sortedKeys,
  findKeyAt,
  clipLocalTime,
  clipTimelineDuration,
  resolveClipProps,
  setKeyframe,
  removeKeyframe,
  allKeyTimes,
  analyzeReframe
} from "./keyframes.js";
import { CAPTION_PRESETS, captionsToSrt, parseSrt } from "./captions-engine.js";
import { TRANSITIONS, MG_TEMPLATES } from "./transitions-mg.js";
import {
  isTauriRuntime,
  pickOpenPath,
  pickSavePath,
  pickBrowserFile,
  downloadBlob,
  readTextImport,
  saveTextExport
} from "./tauri-bridge.js";

const SPEED_PRESETS = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4];
const EXTRA_TRANSFORM_PROPS = ["rotation", "cropL", "cropR", "cropT", "cropB"];
const LEGACY_ROWS = { scale: "inspScale", posX: "inspPosX", posY: "inspPosY", opacity: "inspOpacity" };
const MG_POSITIONS = ["center", "top-left", "top-right", "bottom-left", "bottom-right", "bottom", "top"];

/** The key object at local time `t` (±40 ms), or null. */
function keyAt(keys, t) {
  const i = findKeyAt(keys, t);
  return i >= 0 ? keys[i] : null;
}

/** A property is "keyed" once it has at least one keyframe: edits then write keys. */
export function isKeyed(clip, prop) {
  return Array.isArray(clip?.keyframes?.[prop]) && clip.keyframes[prop].length >= 1;
}

/** Write a value as a keyframe at local time `t`; a lone key also sets the static value. */
export function writeKeyedValue(clip, prop, t, value, ease) {
  setKeyframe(clip, prop, t, value, ease);
  if (clip.keyframes[prop].length === 1) clip[prop] = value;
}

function round3(v) {
  return Math.round(Number(v) * 1000) / 1000;
}

function fmtProp(prop, v) {
  const meta = KF_PROP_META[prop];
  const n = Number(v) || 0;
  if (prop === "scale") return `${n.toFixed(2)}x`;
  if (prop === "opacity") return `${Math.round(n * 100)}%`;
  if (prop.startsWith("crop")) return `${Math.round(n * 100)}%`;
  if (prop === "rotation") return `${n.toFixed(1)}°`;
  return `${Math.round(n)}${meta?.unit || ""}`;
}

/** Split [startSec, endSec] (source) into `n` pieces with speeds eased from `from` to `to`. */
export function planSpeedRamp(clip, from, to, segments, ease = "linear") {
  const n = Math.max(2, Math.min(16, Math.round(segments)));
  const fn = EASINGS[ease]?.fn || EASINGS.linear.fn;
  const srcLen = clip.endSec - clip.startSec;
  const pieces = [];
  for (let i = 0; i < n; i++) {
    const a = clip.startSec + (srcLen * i) / n;
    const b = clip.startSec + (srcLen * (i + 1)) / n;
    const p = n === 1 ? 0 : fn((i + 0.5) / n);
    const speed = Math.max(0.25, Math.min(4, from + (to - from) * p));
    pieces.push({ startSec: round3(a), endSec: round3(b), speed: Math.round(speed * 100) / 100 });
  }
  return pieces;
}

export function installInspectorPro(host) {
  const { store, state, $ } = host;
  const esc = host.escapeHtml;
  const clipBox = $("inspectorClipControls");
  const body = $("inspectorBody");
  if (!clipBox || !body) return {};

  // Wider ranges for the legacy inspector sliders (0.25x–4x speed, 0.1x–4x scale).
  const widen = (id, min, max, step) => {
    const el = $(id);
    if (el) Object.assign(el, { min: String(min), max: String(max), step: String(step) });
  };
  widen("inspSpeed", 0.25, 4, 0.05);
  widen("inspScale", 0.1, 4, 0.01);
  widen("inspPosX", -1600, 1600, 2);
  widen("inspPosY", -1600, 1600, 2);
  widen("inspOpacity", 0, 1, 0.01);

  // ---------------------------------------------------------------------------
  // Commit helpers (one undo step per slider gesture)
  // ---------------------------------------------------------------------------
  let gestureOpen = false;
  const endGesture = () => {
    gestureOpen = false;
  };
  window.addEventListener("pointerup", endGesture);
  window.addEventListener("keyup", endGesture);

  const selected = () => host.findSelectedItem();
  const mutateSelected = (fn, { reason = "inspector-pro", action = "transformEdits", coalesce = false } = {}) => {
    const sel = selected();
    if (!sel) return;
    const skipUndo = coalesce && gestureOpen;
    if (coalesce) gestureOpen = true;
    store.commit(
      (d) => {
        const list =
          sel.kind === "audio" ? d.audioClips : sel.kind === "video" ? d.videoClips : sel.kind === "caption" ? d.captions : d.motionGraphics;
        const item = list.find((x) => x.id === sel.item.id);
        if (item) {
          fn(item, d);
          item.userLocked = true;
        }
      },
      { reason, trackManualAction: action, skipUndo }
    );
  };

  const playheadLocal = (clip) => Math.max(0, Math.min(clipTimelineDuration(clip), clipLocalTime(clip, state.playheadSec)));

  /** Write `value` to `prop`: as a keyframe when the property is animated, else as the static value. */
  const writeProp = (prop, value, { coalesce = true } = {}) => {
    mutateSelected(
      (c) => {
        if (isKeyed(c, prop)) writeKeyedValue(c, prop, playheadLocal(c), value, keyEaseAtPlayhead(c, prop));
        else c[prop] = value;
      },
      { coalesce }
    );
  };

  const keyEaseAtPlayhead = (clip, prop) => {
    const k = keyAt(clip.keyframes?.[prop], playheadLocal(clip));
    return k?.ease || $("bvKfEase")?.value || "linear";
  };

  // ---------------------------------------------------------------------------
  // Transform section: key buttons on legacy rows + rotation/crop rows
  // ---------------------------------------------------------------------------
  const transformSection = $("inspScale")?.closest(".inspector-section");
  const kfButtons = (prop) =>
    `<span class="bv-kf-ctl" data-prop="${prop}">` +
    `<button type="button" class="bv-kf-nav" data-dir="-1" title="Previous ${KF_PROP_META[prop].label} key">‹</button>` +
    `<button type="button" class="bv-kf-btn" title="Toggle ${KF_PROP_META[prop].label} keyframe at playhead">◆</button>` +
    `<button type="button" class="bv-kf-nav" data-dir="1" title="Next ${KF_PROP_META[prop].label} key">›</button></span>`;

  for (const [prop, id] of Object.entries(LEGACY_ROWS)) {
    const row = $(id)?.closest(".field-row");
    if (!row) continue;
    row.classList.add("bv-kf-row");
    row.dataset.prop = prop;
    row.insertAdjacentHTML("beforeend", kfButtons(prop));
  }

  const extraWrap = document.createElement("div");
  extraWrap.className = "bv-video-only";
  extraWrap.innerHTML = EXTRA_TRANSFORM_PROPS.map((prop) => {
    const m = KF_PROP_META[prop];
    return `<div class="field-row bv-kf-row" data-prop="${prop}">
      <label for="bvInsp_${prop}">${m.label}</label>
      <input type="range" id="bvInsp_${prop}" min="${m.min}" max="${m.max}" step="${m.step}" value="${m.def}" />
      <span class="field-val" id="bvInsp_${prop}Val">${fmtProp(prop, m.def)}</span>
      ${kfButtons(prop)}
    </div>`;
  }).join("");
  const opacityRow = $("inspOpacity")?.closest(".field-row");
  if (opacityRow) opacityRow.after(extraWrap);
  else transformSection?.appendChild(extraWrap);

  for (const prop of EXTRA_TRANSFORM_PROPS) {
    const input = $(`bvInsp_${prop}`);
    input.addEventListener("input", () => {
      const v = Number(input.value);
      $(`bvInsp_${prop}Val`).textContent = fmtProp(prop, v);
      writeProp(prop, v);
    });
    input.addEventListener("dblclick", () => writeProp(prop, KF_PROP_META[prop].def, { coalesce: false }));
  }

  // Keyframe toolbar under the transform rows
  const kfBar = document.createElement("div");
  kfBar.className = "bv-kf-bar bv-video-only";
  kfBar.innerHTML = `
    <div class="bv-kf-bar-row">
      <span class="bv-mini-label">Keys</span>
      <button type="button" class="btn btn-xs" id="bvKfPrev" title="Previous keyframe (any property)">‹ Prev</button>
      <button type="button" class="btn btn-xs btn-primary" id="bvKfAddAll" title="Key every transform property at the playhead (Alt+K)">◆ Key All</button>
      <button type="button" class="btn btn-xs" id="bvKfNext" title="Next keyframe (any property)">Next ›</button>
    </div>
    <div class="bv-kf-bar-row">
      <span class="bv-mini-label">Ease</span>
      <select id="bvKfEase" title="Interpolation leaving the keys at the playhead">
        ${Object.entries(EASINGS).map(([k, e]) => `<option value="${k}">${e.label}</option>`).join("")}
      </select>
      <button type="button" class="btn btn-xs btn-danger" id="bvKfClear" title="Remove every keyframe on this clip">Clear Keys</button>
    </div>
    <div class="bv-kf-status" id="bvKfStatus">No keyframes — values are static.</div>`;
  extraWrap.after(kfBar);

  // Smart reframe
  const reframeBox = document.createElement("div");
  reframeBox.className = "inspector-section bv-video-only";
  reframeBox.id = "bvReframeSection";
  reframeBox.innerHTML = `
    <h4>Smart Auto-Reframe</h4>
    <div class="bv-kf-bar-row">
      <select id="bvReframeTarget" title="Target aspect">
        <option value="9:16">16:9 → 9:16 (Shorts / Reels)</option>
        <option value="4:5">16:9 → 4:5 (Feed)</option>
        <option value="1:1">16:9 → 1:1 (Square)</option>
      </select>
    </div>
    <div class="bv-kf-bar-row">
      <label class="bv-check"><input type="checkbox" id="bvReframeAll" checked /> All V1 clips</label>
      <button type="button" class="btn btn-xs btn-primary" id="bvReframeRun">Auto-Reframe</button>
    </div>
    <div class="bv-kf-status" id="bvReframeStatus">Tracks the subject and writes eased Position X keys.</div>`;

  // Fades + transitions
  const fadeBox = document.createElement("div");
  fadeBox.className = "inspector-section";
  fadeBox.id = "bvFadeSection";
  fadeBox.innerHTML = `
    <h4>Fades &amp; Transition</h4>
    <div class="field-row"><label for="bvFadeIn">Fade In</label><input type="range" id="bvFadeIn" min="0" max="5" step="0.05" value="0" /><span class="field-val" id="bvFadeInVal">0.00s</span></div>
    <div class="field-row"><label for="bvFadeOut">Fade Out</label><input type="range" id="bvFadeOut" min="0" max="5" step="0.05" value="0" /><span class="field-val" id="bvFadeOutVal">0.00s</span></div>
    <div class="bv-video-only">
      <div class="field-row"><label for="bvTransType">Transition In</label>
        <select id="bvTransType" style="grid-column:2 / span 2;">
          ${Object.entries(TRANSITIONS).map(([k, t]) => `<option value="${k}">${t.label}</option>`).join("")}
        </select></div>
      <div class="field-row"><label for="bvTransDur">Duration</label><input type="range" id="bvTransDur" min="0.1" max="2" step="0.05" value="0.5" /><span class="field-val" id="bvTransDurVal">0.50s</span></div>
      <div class="bv-kf-bar-row">
        <button type="button" class="btn btn-xs" id="bvTransAll">Apply to all V1 cuts</button>
        <button type="button" class="btn btn-xs" id="bvTransNone">Clear all</button>
      </div>
      <div class="bv-kf-status" id="bvTransHint">Transitions play into this clip from the previous V1 clip.</div>
    </div>`;

  // Speed tools inside the existing speed section
  const speedSection = $("inspSpeed")?.closest(".inspector-section");
  const speedBox = document.createElement("div");
  speedBox.className = "bv-speed-tools";
  speedBox.innerHTML = `
    <div class="bv-chip-row" id="bvSpeedPresets">
      ${SPEED_PRESETS.map((s) => `<button type="button" class="bv-chip" data-speed="${s}">${s}x</button>`).join("")}
    </div>
    <label class="bv-check"><input type="checkbox" id="bvPreservePitch" checked /> Preserve pitch (time-stretch)</label>
    <details class="bv-details" id="bvRampDetails">
      <summary>Speed Ramp</summary>
      <div class="field-row"><label for="bvRampFrom">From</label><input type="range" id="bvRampFrom" min="0.25" max="4" step="0.05" value="1" /><span class="field-val" id="bvRampFromVal">1.00x</span></div>
      <div class="field-row"><label for="bvRampTo">To</label><input type="range" id="bvRampTo" min="0.25" max="4" step="0.05" value="2.5" /><span class="field-val" id="bvRampToVal">2.50x</span></div>
      <div class="field-row"><label for="bvRampSegs">Segments</label><input type="range" id="bvRampSegs" min="2" max="12" step="1" value="6" /><span class="field-val" id="bvRampSegsVal">6</span></div>
      <div class="bv-kf-bar-row">
        <select id="bvRampEase">${Object.entries(EASINGS).filter(([k]) => k !== "spring").map(([k, e]) => `<option value="${k}">${e.label}</option>`).join("")}</select>
        <button type="button" class="btn btn-xs btn-primary" id="bvRampApply">Apply Ramp</button>
      </div>
      <div class="bv-kf-status">Splits the clip into retimed pieces (one undo step).</div>
    </details>`;
  if (speedSection) {
    const speedRow = $("inspSpeed").closest(".field-row");
    speedRow.after(speedBox);
    speedSection.after(fadeBox);
  } else {
    clipBox.appendChild(speedBox);
    clipBox.appendChild(fadeBox);
  }
  if (transformSection) transformSection.after(reframeBox);
  else clipBox.prepend(reframeBox);

  // Motion graphic editor
  const mgBox = document.createElement("div");
  mgBox.className = "inspector-section";
  mgBox.id = "bvGraphicBox";
  mgBox.style.display = "none";
  mgBox.innerHTML = `
    <h4>Motion Graphic</h4>
    <div class="field-row"><label for="bvMgType">Template</label>
      <select id="bvMgType" style="grid-column:2 / span 2;">${Object.entries(MG_TEMPLATES).map(([k, t]) => `<option value="${k}">${t.label}</option>`).join("")}</select></div>
    <label class="bv-stack">Title<input type="text" id="bvMgText" maxlength="80" /></label>
    <label class="bv-stack">Subtitle<input type="text" id="bvMgSub" maxlength="80" /></label>
    <label class="bv-stack" id="bvMgBulletsRow">List lines (one per line)<textarea id="bvMgBullets" rows="3" maxlength="240"></textarea></label>
    <div id="bvMgCounterRow">
      <label class="bv-stack">Number it counts up to<input type="number" id="bvMgTo" step="any" /></label>
      <div class="bv-grid2">
        <label class="bv-stack">Text before<input type="text" id="bvMgPrefix" maxlength="6" placeholder="₹" /></label>
        <label class="bv-stack">Text after<input type="text" id="bvMgSuffix" maxlength="10" placeholder="% OFF" /></label>
      </div>
    </div>
    <div class="bv-grid2">
      <label class="bv-stack">Start (s)<input type="number" id="bvMgStart" min="0" step="0.1" /></label>
      <label class="bv-stack">End (s)<input type="number" id="bvMgEnd" min="0.2" step="0.1" /></label>
    </div>
    <div class="bv-grid2">
      <label class="bv-inline">Text <input type="color" id="bvMgColor" value="#ffffff" /></label>
      <label class="bv-inline">Accent <input type="color" id="bvMgAccent" value="#38d6c4" /></label>
    </div>
    <div class="field-row"><label for="bvMgPos">Position</label>
      <select id="bvMgPos" style="grid-column:2 / span 2;">${MG_POSITIONS.map((p) => `<option value="${p}">${p}</option>`).join("")}</select></div>
    <div class="bv-kf-status" id="bvMgHint">Titles are drawn into the exported video. Progress bars are added as an animated layer on top.</div>`;
  const capItemBox = $("inspectorCaptionItemBox");
  if (capItemBox) capItemBox.after(mgBox);
  else body.appendChild(mgBox);

  // Caption style extras (in the always-visible caption style section)
  const capSection = $("capFontName")?.closest(".inspector-section");
  const capBox = document.createElement("div");
  capBox.className = "bv-caption-tools";
  capBox.innerHTML = `
    <div class="bv-chip-row" id="bvCapPresets">
      ${Object.entries(CAPTION_PRESETS).map(([k, p]) => `<button type="button" class="bv-chip" data-preset="${k}">${p.label}</button>`).join("")}
    </div>
    <div class="field-row"><label for="bvCapStroke" title="Stroke width">Outline</label><input type="range" id="bvCapStroke" min="0" max="12" step="0.5" value="4" /><span class="field-val" id="bvCapStrokeVal">4</span></div>
    <div class="field-row"><label for="bvCapShadow">Shadow</label><input type="range" id="bvCapShadow" min="0" max="8" step="0.5" value="2" /><span class="field-val" id="bvCapShadowVal">2</span></div>
    <div class="bv-grid2">
      <label class="bv-inline">Outline color <input type="color" id="bvCapOutline" value="#0b1426" /></label>
      <label class="bv-check"><input type="checkbox" id="bvCapBold" /> Bold</label>
    </div>
    <div class="bv-grid2">
      <label class="bv-check"><input type="checkbox" id="bvCapPill" /> Box behind text</label>
      <label class="bv-inline">Box color <input type="color" id="bvCapPillColor" value="#000000" /></label>
    </div>
    <div class="field-row"><label for="bvCapPillOpacity">Box strength</label><input type="range" id="bvCapPillOpacity" min="0.1" max="1" step="0.05" value="0.6" /><span class="field-val" id="bvCapPillOpacityVal">60%</span></div>
    <div class="bv-kf-bar-row">
      <button type="button" class="btn btn-xs" id="bvSrtImport">Load subtitles (.srt)</button>
      <button type="button" class="btn btn-xs" id="bvSrtExport">Save subtitles (.srt)</button>
    </div>`;
  if (capSection) capSection.appendChild(capBox);
  else body.appendChild(capBox);

  // ---------------------------------------------------------------------------
  // Wiring
  // ---------------------------------------------------------------------------

  // Key toggle / nav buttons on every keyframable row
  body.addEventListener("click", (e) => {
    const btn = e.target.closest(".bv-kf-btn, .bv-kf-nav");
    if (!btn) return;
    const prop = btn.closest(".bv-kf-ctl")?.dataset.prop;
    const sel = selected();
    if (!prop || !sel || sel.kind !== "video") return;
    const clip = sel.item;
    if (btn.classList.contains("bv-kf-nav")) {
      jumpToKey(clip, Number(btn.dataset.dir), [prop]);
      return;
    }
    const t = playheadLocal(clip);
    const existing = keyAt(clip.keyframes?.[prop], t);
    if (existing) {
      mutateSelected((c) => removeKeyframe(c, prop, existing.t), { reason: "keyframe-remove" });
    } else {
      const current = resolveClipProps(clip, state.playheadSec)[prop];
      mutateSelected((c) => writeKeyedValue(c, prop, t, current, $("bvKfEase").value || "linear"), { reason: "keyframe-add" });
    }
  });

  const jumpToKey = (clip, dir, props = null) => {
    const t = playheadLocal(clip);
    const times = props ? [...new Set(props.flatMap((p) => sortedKeys(clip.keyframes?.[p]).map((k) => k.t)))].sort((a, b) => a - b) : allKeyTimes(clip);
    const target = dir < 0 ? [...times].reverse().find((k) => k < t - 0.02) : times.find((k) => k > t + 0.02);
    if (target === undefined) {
      host.showToast(dir < 0 ? "No earlier keyframe." : "No later keyframe.");
      return;
    }
    const speedTl = Number(clip.timelineStartSec) || 0;
    state.playheadSec = Math.max(0, speedTl + target);
    host.updatePlayheadUi();
    host.renderPreviewNow();
    refreshLive(true);
  };

  /** Key all transform properties at the playhead (Alt+K). */
  const addKeyframeAtPlayhead = () => {
    const sel = selected();
    if (!sel || sel.kind !== "video") {
      host.showToast("Select a video clip to keyframe.", "error");
      return;
    }
    const clip = sel.item;
    const t = playheadLocal(clip);
    const vals = resolveClipProps(clip, state.playheadSec);
    const ease = $("bvKfEase")?.value || "linear";
    const props = Object.keys(KF_PROP_META).filter((p) => isKeyed(clip, p));
    const keyProps = props.length ? props : ["posX", "posY", "scale", "rotation", "opacity"];
    mutateSelected((c) => {
      for (const p of keyProps) writeKeyedValue(c, p, t, vals[p], ease);
    }, { reason: "keyframe-add" });
    host.showToast(`Keyframed ${keyProps.length} propert${keyProps.length === 1 ? "y" : "ies"} at ${t.toFixed(2)}s`);
  };

  $("bvKfAddAll").addEventListener("click", addKeyframeAtPlayhead);
  $("bvKfPrev").addEventListener("click", () => {
    const sel = selected();
    if (sel?.kind === "video") jumpToKey(sel.item, -1);
  });
  $("bvKfNext").addEventListener("click", () => {
    const sel = selected();
    if (sel?.kind === "video") jumpToKey(sel.item, 1);
  });
  $("bvKfEase").addEventListener("change", (e) => {
    const sel = selected();
    if (!sel || sel.kind !== "video") return;
    const t = playheadLocal(sel.item);
    let touched = 0;
    mutateSelected((c) => {
      for (const keys of Object.values(c.keyframes || {})) {
        const k = keyAt(keys, t);
        if (k) {
          k.ease = e.target.value;
          touched++;
        }
      }
    }, { reason: "keyframe-ease" });
    if (!touched) host.showToast("Move the playhead onto a keyframe to change its ease (applies to new keys too).");
  });
  $("bvKfClear").addEventListener("click", () => {
    const sel = selected();
    if (!sel || sel.kind !== "video") return;
    const vals = resolveClipProps(sel.item, state.playheadSec);
    mutateSelected((c) => {
      for (const p of Object.keys(c.keyframes || {})) {
        if (c.keyframes[p]?.length) c[p] = vals[p];
      }
      c.keyframes = {};
    }, { reason: "keyframe-clear" });
    host.showToast("Keyframes cleared (values frozen at the playhead).");
  });

  // Smart reframe
  $("bvReframeRun").addEventListener("click", async () => {
    const target = $("bvReframeTarget").value;
    const sel = selected();
    const all = $("bvReframeAll").checked;
    const clips = all
      ? store.edl.videoClips.filter((c) => c.track === "V1" && c.kind === "video")
      : sel?.kind === "video" && sel.item.kind === "video"
        ? [sel.item]
        : [];
    if (!clips.length) {
      host.showToast("Select a video clip (or tick All V1 clips) to reframe.", "error");
      return;
    }
    const status = $("bvReframeStatus");
    const btn = $("bvReframeRun");
    btn.disabled = true;
    try {
      if (store.edl.aspectRatio !== target) host.setAspect(target);
      const refWidth = Number(store.edl.width) || ASPECT_PRESETS[target]?.width || 1080;
      const results = [];
      for (let i = 0; i < clips.length; i++) {
        status.textContent = `Analyzing clip ${i + 1}/${clips.length}…`;
        const media = state.mediaPool.get(clips[i].mediaId) || { playbackUrl: clips[i].playbackUrl, kind: clips[i].kind };
        try {
          const keys = await analyzeReframe(clips[i], media, target, refWidth);
          results.push({ id: clips[i].id, keys });
        } catch (err) {
          results.push({ id: clips[i].id, keys: [], error: String(err?.message || err) });
        }
      }
      const applied = results.filter((r) => r.keys.length);
      if (applied.length) {
        store.commit((d) => {
          for (const r of applied) {
            const c = d.videoClips.find((x) => x.id === r.id);
            if (!c) continue;
            c.keyframes = c.keyframes || {};
            c.keyframes.posX = r.keys.map((k) => ({ ...k }));
            c.posX = r.keys[0].v;
            c.userLocked = true;
          }
        }, { reason: "auto-reframe", trackManualAction: "transformEdits" });
      }
      const failed = results.filter((r) => r.error);
      status.textContent = `Reframed ${applied.length}/${clips.length} clip(s) to ${target}.${failed.length ? ` ${failed[0].error}` : ""}`;
      host.showToast(`Smart Reframe: ${applied.length} clip(s) tracked for ${target}.`, failed.length && !applied.length ? "error" : "info");
    } finally {
      btn.disabled = false;
    }
  });

  // Fades / transitions
  const bindRange = (id, valId, fmt, apply, opts = {}) => {
    const el = $(id);
    el.addEventListener("input", () => {
      const v = Number(el.value);
      if (valId) $(valId).textContent = fmt(v);
      apply(v);
    });
    return el;
  };
  bindRange("bvFadeIn", "bvFadeInVal", (v) => `${v.toFixed(2)}s`, (v) =>
    mutateSelected((c) => {
      c.fadeInSec = Math.min(v, clipTimelineDuration(c) / 2);
    }, { coalesce: true, action: "audioEdits" })
  );
  bindRange("bvFadeOut", "bvFadeOutVal", (v) => `${v.toFixed(2)}s`, (v) =>
    mutateSelected((c) => {
      c.fadeOutSec = Math.min(v, clipTimelineDuration(c) / 2);
    }, { coalesce: true, action: "audioEdits" })
  );
  $("bvTransType").addEventListener("change", (e) =>
    mutateSelected((c) => {
      c.transition = e.target.value;
    }, { reason: "transition" })
  );
  bindRange("bvTransDur", "bvTransDurVal", (v) => `${v.toFixed(2)}s`, (v) =>
    mutateSelected((c) => {
      c.transitionDur = v;
    }, { coalesce: true })
  );
  $("bvTransAll").addEventListener("click", () => {
    const type = $("bvTransType").value;
    const dur = Number($("bvTransDur").value) || 0.5;
    const v1 = store.edl.videoClips.filter((c) => c.track === "V1").sort((a, b) => a.timelineStartSec - b.timelineStartSec);
    if (v1.length < 2) {
      host.showToast("Need at least two V1 clips for transitions.", "error");
      return;
    }
    store.commit((d) => {
      v1.slice(1).forEach((c) => {
        const x = d.videoClips.find((y) => y.id === c.id);
        if (x) {
          x.transition = type;
          x.transitionDur = dur;
        }
      });
    }, { reason: "transition-all", trackManualAction: "transformEdits" });
    host.showToast(`${TRANSITIONS[type].label} applied to ${v1.length - 1} cut(s).`);
  });
  $("bvTransNone").addEventListener("click", () => {
    store.commit((d) => {
      d.videoClips.forEach((c) => {
        c.transition = "cut";
      });
    }, { reason: "transition-clear" });
    host.showToast("All transitions cleared.");
  });

  // Speed
  $("bvSpeedPresets").addEventListener("click", (e) => {
    const b = e.target.closest("[data-speed]");
    if (!b) return;
    const sp = Number(b.dataset.speed);
    mutateSelected((c) => {
      c.speed = sp;
    }, { reason: "speed", action: "speedEdits" });
  });
  $("bvPreservePitch").addEventListener("change", (e) =>
    mutateSelected((c) => {
      c.preservePitch = e.target.checked;
    }, { reason: "pitch", action: "speedEdits" })
  );
  bindRange("bvRampFrom", "bvRampFromVal", (v) => `${v.toFixed(2)}x`, () => {});
  bindRange("bvRampTo", "bvRampToVal", (v) => `${v.toFixed(2)}x`, () => {});
  bindRange("bvRampSegs", "bvRampSegsVal", (v) => String(v), () => {});
  const applySpeedRamp = () => {
    const sel = selected();
    if (!sel || (sel.kind !== "video" && sel.kind !== "audio")) {
      host.showToast("Select a clip to ramp.", "error");
      return;
    }
    const clip = sel.item;
    const plan = planSpeedRamp(clip, Number($("bvRampFrom").value), Number($("bvRampTo").value), Number($("bvRampSegs").value), $("bvRampEase").value);
    if ((clip.endSec - clip.startSec) / plan.length < 0.12) {
      host.showToast("Clip too short for that many ramp segments.", "error");
      return;
    }
    const listKey = sel.kind === "audio" ? "audioClips" : "videoClips";
    let newTl = 0;
    store.commit((d) => {
      const list = d[listKey];
      const idx = list.findIndex((c) => c.id === clip.id);
      if (idx === -1) return;
      const orig = list[idx];
      const oldTl = clipTimelineDuration(orig);
      let cursor = Number(orig.timelineStartSec) || 0;
      const pieces = plan.map((p, i) => {
        const piece = JSON.parse(JSON.stringify(orig));
        piece.id = i === 0 ? orig.id : nextId(listKey === "videoClips" ? "vclip" : "aclip");
        piece.startSec = p.startSec;
        piece.endSec = p.endSec;
        piece.speed = p.speed;
        piece.timelineStartSec = round3(cursor);
        piece.userLocked = true;
        if (i > 0) {
          piece.fadeInSec = 0;
          if (piece.transition !== undefined) piece.transition = "cut";
          if (piece.keyframes) piece.keyframes = {};
        }
        if (i < plan.length - 1) piece.fadeOutSec = 0;
        if (i === 0 && piece.keyframes) {
          // Keep keys that fall inside the first piece only.
          const firstDur = (p.endSec - p.startSec) / p.speed;
          for (const prop of Object.keys(piece.keyframes)) {
            piece.keyframes[prop] = (piece.keyframes[prop] || []).filter((k) => k.t <= firstDur + 1e-3);
          }
        }
        cursor += (p.endSec - p.startSec) / p.speed;
        return piece;
      });
      list.splice(idx, 1, ...pieces);
      newTl = cursor - (Number(orig.timelineStartSec) || 0);
      const delta = newTl - oldTl;
      if (orig.track !== "V1" && Math.abs(delta) > 0.001) {
        const oldEnd = (Number(orig.timelineStartSec) || 0) + oldTl;
        for (const other of list) {
          if (other.track === orig.track && !pieces.includes(other) && (other.timelineStartSec || 0) >= oldEnd - 0.001) {
            other.timelineStartSec = Math.max(0, round3((other.timelineStartSec || 0) + delta));
          }
        }
      }
    }, { reason: "speed-ramp", trackManualAction: "speedEdits" });
    host.showToast(`Speed ramp applied: ${plan.length} segments, ${newTl.toFixed(2)}s on the timeline.`);
  };
  $("bvRampApply").addEventListener("click", applySpeedRamp);

  // Motion graphic editor
  const mgField = (id, prop, parse = (v) => v, evt = "input") =>
    $(id).addEventListener(evt, (e) => {
      const val = parse(e.target.value);
      if (val === null) return;
      mutateSelected((g) => {
        g[prop] = val;
      }, { reason: "graphic", action: "captionEdits", coalesce: evt === "input" });
    });
  mgField("bvMgType", "type", (v) => v, "change");
  mgField("bvMgText", "text");
  mgField("bvMgSub", "subtext");
  mgField("bvMgColor", "color", (v) => v.toUpperCase());
  mgField("bvMgAccent", "accent", (v) => v.toUpperCase());
  mgField("bvMgPos", "position", (v) => v, "change");
  mgField("bvMgBullets", "bullets", (v) => String(v).split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 5));
  mgField("bvMgTo", "toValue", (v) => (Number.isFinite(Number(v)) && String(v).trim() !== "" ? Number(v) : null));
  mgField("bvMgPrefix", "prefix");
  mgField("bvMgSuffix", "suffix");
  $("bvMgStart").addEventListener("change", (e) => {
    const v = Math.max(0, Number(e.target.value) || 0);
    mutateSelected((g) => {
      const len = Math.max(0.2, g.endSec - g.startSec);
      g.startSec = round3(v);
      if (g.endSec <= g.startSec + 0.2) g.endSec = round3(v + len);
    }, { reason: "graphic", action: "captionEdits" });
  });
  $("bvMgEnd").addEventListener("change", (e) => {
    const v = Number(e.target.value) || 0;
    mutateSelected((g) => {
      g.endSec = round3(Math.max(g.startSec + 0.2, v));
    }, { reason: "graphic", action: "captionEdits" });
  });

  /** Add a motion graphic at the playhead and select it. */
  const addGraphic = (type = "intro") => {
    const tpl = MG_TEMPLATES[type] || MG_TEMPLATES.intro;
    const id = nextId("mg");
    const total = store.getTotalDuration();
    const start = type === "progress" ? 0 : Math.round(state.playheadSec * 100) / 100;
    const end = type === "progress" ? Math.max(1, total) : start + tpl.dur;
    store.commit((d) => {
      d.motionGraphics.push({
        id,
        type,
        text: tpl.text,
        subtext: tpl.subtext,
        startSec: round3(start),
        endSec: round3(end),
        color: tpl.color,
        accent: tpl.accent,
        position: tpl.position,
        ...(Array.isArray(tpl.bullets) ? { bullets: [...tpl.bullets] } : {}),
        ...(type === "counter" ? { fromValue: tpl.fromValue, toValue: tpl.toValue, prefix: tpl.prefix, suffix: tpl.suffix } : {})
      });
    }, { reason: "add-graphic", trackManualAction: "captionEdits" });
    state.selectedItemId = id;
    host.renderInspector();
    host.renderTimeline();
    host.showToast(`${tpl.label} added at ${start.toFixed(2)}s.`);
    return id;
  };

  // Caption styling
  const setStyle = (patch, coalesce = false) => {
    const skipUndo = coalesce && gestureOpen;
    if (coalesce) gestureOpen = true;
    store.commit((d) => {
      Object.assign(d.captionStyle, patch);
    }, { reason: "caption-style", trackManualAction: "captionEdits", skipUndo });
  };
  $("bvCapPresets").addEventListener("click", (e) => {
    const b = e.target.closest("[data-preset]");
    if (!b) return;
    const p = CAPTION_PRESETS[b.dataset.preset];
    setStyle({ ...p.style });
    host.showToast(`Caption preset: ${p.label}`);
  });
  bindRange("bvCapStroke", "bvCapStrokeVal", (v) => String(v), (v) => setStyle({ strokeWidth: v }, true));
  bindRange("bvCapShadow", "bvCapShadowVal", (v) => String(v), (v) => setStyle({ shadow: v }, true));
  bindRange("bvCapPillOpacity", "bvCapPillOpacityVal", (v) => `${Math.round(v * 100)}%`, (v) => setStyle({ bgOpacity: v }, true));
  $("bvCapOutline").addEventListener("input", (e) => setStyle({ outlineColor: e.target.value.toUpperCase() }, true));
  $("bvCapPillColor").addEventListener("input", (e) => setStyle({ bgColor: e.target.value.toUpperCase() }, true));
  $("bvCapPill").addEventListener("change", (e) => setStyle({ bgPill: e.target.checked }));
  $("bvCapBold").addEventListener("change", (e) => setStyle({ bold: e.target.checked }));

  /** Import an .srt/.vtt file, replacing or appending caption cues. */
  const importSrt = async () => {
    let text = "";
    let name = "";
    try {
      if (isTauriRuntime()) {
        const path = await pickOpenPath({ title: "Import Subtitles", filters: [{ name: "Subtitles", extensions: ["srt", "vtt"] }] });
        if (!path) return;
        text = await readTextImport(path);
        name = path.split(/[\\/]/).pop();
      } else {
        const file = await pickBrowserFile(".srt,.vtt,text/vtt");
        if (!file) return;
        text = await file.text();
        name = file.name;
      }
    } catch (err) {
      host.showToast(`Subtitle import failed: ${err?.message || err}`, "error");
      return;
    }
    const cues = parseSrt(text);
    if (!cues.length) {
      host.showToast(`No valid cues found in ${name}.`, "error");
      return;
    }
    const replace = store.edl.captions.length === 0 || window.confirm(`Replace the ${store.edl.captions.length} existing caption(s) with ${cues.length} cue(s) from ${name}? (Cancel appends.)`);
    store.commit((d) => {
      if (replace) d.captions = [];
      for (const c of cues) d.captions.push({ id: nextId("cap"), ...c, userLocked: true });
      d.captions.sort((a, b) => a.startSec - b.startSec);
    }, { reason: "srt-import", trackManualAction: "captionEdits" });
    host.showToast(`Imported ${cues.length} caption cue(s) from ${name}.`);
  };

  /** Export captions as .srt. */
  const exportSrt = async () => {
    const caps = store.edl.captions;
    if (!caps.length) {
      host.showToast("No captions to export yet.", "error");
      return;
    }
    const srt = captionsToSrt(caps);
    const base = (store.edl.projectTitle || "Belvoid_Captions").replace(/[^a-zA-Z0-9_-]+/g, "_");
    try {
      if (isTauriRuntime()) {
        const path = await pickSavePath({ title: "Export Subtitles", defaultPath: `${base}.srt`, filters: [{ name: "SubRip", extensions: ["srt"] }] });
        if (!path) return;
        const written = await saveTextExport(path, srt);
        host.showToast(`Saved ${caps.length} cue(s) to ${written || path}`);
      } else {
        downloadBlob(srt, `${base}.srt`, "application/x-subrip");
        host.showToast(`Downloaded ${base}.srt (${caps.length} cues).`);
      }
    } catch (err) {
      host.showToast(`Subtitle export failed: ${err?.message || err}`, "error");
    }
  };
  $("bvSrtImport").addEventListener("click", importSrt);
  $("bvSrtExport").addEventListener("click", exportSrt);

  // ---------------------------------------------------------------------------
  // Rendering / live sync
  // ---------------------------------------------------------------------------
  const setIfIdle = (el, value) => {
    if (!el || document.activeElement === el) return;
    if (el.type === "checkbox") el.checked = Boolean(value);
    else el.value = String(value);
  };

  let lastLiveKey = "";
  /** Update values that depend on the playhead (animated props, key indicators). */
  const refreshLive = (force = false) => {
    const sel = selected();
    if (!sel || sel.kind !== "video") return;
    const clip = sel.item;
    const t = playheadLocal(clip);
    const key = `${clip.id}|${store.revision}|${t.toFixed(3)}`;
    if (!force && key === lastLiveKey) return;
    lastLiveKey = key;
    const vals = resolveClipProps(clip, state.playheadSec);
    const allProps = [...Object.keys(LEGACY_ROWS), ...EXTRA_TRANSFORM_PROPS];
    let onKeys = 0;
    for (const prop of allProps) {
      const animated = isKeyed(clip, prop);
      const k = keyAt(clip.keyframes?.[prop], t);
      if (k) onKeys++;
      const row = body.querySelector(`.bv-kf-row[data-prop="${prop}"]`);
      if (row) {
        row.classList.toggle("animated", animated);
        row.classList.toggle("on-key", Boolean(k));
      }
      const inputId = LEGACY_ROWS[prop] || `bvInsp_${prop}`;
      if (animated || EXTRA_TRANSFORM_PROPS.includes(prop)) {
        setIfIdle($(inputId), vals[prop]);
        const valEl = $(`${inputId}Val`);
        if (valEl) valEl.textContent = fmtProp(prop, vals[prop]);
      }
    }
    const times = allKeyTimes(clip);
    $("bvKfStatus").textContent = times.length
      ? `${times.length} key time(s) · ${onKeys ? `${onKeys} on playhead` : `playhead at ${t.toFixed(2)}s`}`
      : "No keyframes — values are static. Click ◆ to animate a property.";
    const easeKey = Object.values(clip.keyframes || {}).map((keys) => keyAt(keys, t)).find(Boolean);
    if (easeKey) setIfIdle($("bvKfEase"), easeKey.ease || "linear");
  };

  const render = (sel) => {
    const isVideo = sel?.kind === "video";
    const isClip = isVideo || sel?.kind === "audio";
    clipBox.querySelectorAll(".bv-video-only").forEach((el) => {
      el.style.display = isVideo ? "" : "none";
    });
    reframeBox.style.display = isVideo ? "" : "none";
    body.querySelectorAll(".bv-kf-ctl").forEach((el) => {
      el.style.visibility = isVideo ? "" : "hidden";
    });
    fadeBox.style.display = isClip ? "" : "none";
    mgBox.style.display = sel?.kind === "graphic" ? "" : "none";

    if (isClip) {
      const c = sel.item;
      setIfIdle($("bvFadeIn"), c.fadeInSec || 0);
      $("bvFadeInVal").textContent = `${Number(c.fadeInSec || 0).toFixed(2)}s`;
      setIfIdle($("bvFadeOut"), c.fadeOutSec || 0);
      $("bvFadeOutVal").textContent = `${Number(c.fadeOutSec || 0).toFixed(2)}s`;
      setIfIdle($("bvPreservePitch"), c.preservePitch !== false);
      $("bvSpeedPresets").querySelectorAll("[data-speed]").forEach((b) => {
        b.classList.toggle("active", Math.abs(Number(b.dataset.speed) - Number(c.speed || 1)) < 0.001);
      });
    }
    if (isVideo) {
      const c = sel.item;
      setIfIdle($("bvTransType"), c.transition || "cut");
      setIfIdle($("bvTransDur"), c.transitionDur || 0.5);
      $("bvTransDurVal").textContent = `${Number(c.transitionDur || 0.5).toFixed(2)}s`;
      const v1 = store.edl.videoClips.filter((x) => x.track === "V1").sort((a, b) => a.timelineStartSec - b.timelineStartSec);
      const first = c.track === "V1" && v1[0]?.id === c.id;
      $("bvTransHint").textContent =
        c.track !== "V1"
          ? "Overlay clips use fade handles; transitions apply to V1 cuts."
          : first
            ? "First clip: use Fade In (transitions need a previous clip)."
            : "Transitions play into this clip from the previous V1 clip.";
      $("bvTransType").disabled = c.track !== "V1" || first;
      $("bvTransDur").disabled = c.track !== "V1" || first;
      refreshLive(true);
    }
    if (sel?.kind === "graphic") {
      const g = sel.item;
      setIfIdle($("bvMgType"), g.type || "intro");
      setIfIdle($("bvMgText"), g.text || "");
      setIfIdle($("bvMgSub"), g.subtext || "");
      setIfIdle($("bvMgStart"), Number(g.startSec || 0).toFixed(2));
      setIfIdle($("bvMgEnd"), Number(g.endSec || 0).toFixed(2));
      setIfIdle($("bvMgColor"), String(g.color || "#FFFFFF").toLowerCase());
      setIfIdle($("bvMgAccent"), String(g.accent || "#38D6C4").toLowerCase());
      setIfIdle($("bvMgPos"), g.position || "center");
      setIfIdle($("bvMgBullets"), (Array.isArray(g.bullets) ? g.bullets : []).join("\n"));
      setIfIdle($("bvMgTo"), String(Number(g.toValue) || 0));
      setIfIdle($("bvMgPrefix"), g.prefix || "");
      setIfIdle($("bvMgSuffix"), g.suffix || "");
      $("bvMgBulletsRow").style.display = g.type === "list" ? "" : "none";
      $("bvMgCounterRow").style.display = g.type === "counter" ? "" : "none";
      const isProgress = g.type === "progress";
      $("bvMgText").disabled = isProgress;
      $("bvMgSub").disabled = isProgress;
      $("bvMgPos").disabled = isProgress;
      // The base inspector hides its delete button state for graphics: keep it usable.
      if ($("inspectorDeleteBtn")) $("inspectorDeleteBtn").disabled = false;
    }

    const st = store.edl.captionStyle || {};
    setIfIdle($("bvCapStroke"), st.strokeWidth ?? 4);
    $("bvCapStrokeVal").textContent = String(st.strokeWidth ?? 4);
    setIfIdle($("bvCapShadow"), st.shadow ?? 2);
    $("bvCapShadowVal").textContent = String(st.shadow ?? 2);
    setIfIdle($("bvCapPillOpacity"), st.bgOpacity ?? 0.6);
    $("bvCapPillOpacityVal").textContent = `${Math.round((st.bgOpacity ?? 0.6) * 100)}%`;
    setIfIdle($("bvCapOutline"), String(st.outlineColor || "#0B1426").toLowerCase());
    setIfIdle($("bvCapPillColor"), String(st.bgColor || "#000000").toLowerCase());
    setIfIdle($("bvCapPill"), Boolean(st.bgPill));
    setIfIdle($("bvCapBold"), st.bold !== false);
    $("bvCapPresets").querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b.dataset.preset === (st.preset || "classic")));
  };

  document.addEventListener("belvoid:inspector", (e) => render(e.detail));
  // Follow the playhead for animated values (cheap: only when something changed).
  let lastPh = -1;
  const tick = () => {
    if (state.playheadSec !== lastPh) {
      lastPh = state.playheadSec;
      refreshLive();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  render(selected());

  return { addKeyframeAtPlayhead, addGraphic, importSrt, exportSrt, applySpeedRamp, esc };
}
