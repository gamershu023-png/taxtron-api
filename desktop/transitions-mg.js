/**
 * Belvoid Studio — Transitions & Motion Graphics (`desktop/transitions-mg.js`)
 *
 * Transitions live on the INCOMING V1 clip (`clip.transition`, `clip.transitionDur`) and are
 * rendered by FFmpeg `xfade` using source handles (timeline length is preserved). The preview
 * shows a faithful single-source approximation: dissolve/dip fade through the matte, whip/slide
 * push the frame across, zoom punches in, centered on the cut.
 *
 * Motion graphics (`edl.motionGraphics`): animated intro titles, callouts, lower-thirds,
 * list cards, number counters, end cards and progress bars. Text items export through the `.ass` layer; progress bars via an FFmpeg overlay.
 */

import { wrapCaptionLines } from "./captions-engine.js";

export const TRANSITIONS = {
  cut: { label: "Cut" },
  dissolve: { label: "Cross Dissolve" },
  dip: { label: "Dip to Black" },
  whip: { label: "Whip Pan" },
  slide: { label: "Slide" },
  zoom: { label: "Zoom" }
};

export const MG_TEMPLATES = {
  intro: { label: "Animated Intro Title", text: "Your Title", subtext: "belvoid.com", dur: 2.5, color: "#FFFFFF", accent: "#38D6C4", position: "center" },
  callout: { label: "Callout Bubble", text: "Subscribe ↗", subtext: "", dur: 2.0, color: "#FFFFFF", accent: "#7C3AED", position: "top-right" },
  lowerthird: { label: "Lower Third", text: "Your Name", subtext: "Creator · Belvoid Studio", dur: 3.5, color: "#FFFFFF", accent: "#38D6C4", position: "bottom-left" },
  progress: { label: "Progress Bar", text: "", subtext: "", dur: 0, color: "#FFFFFF", accent: "#38D6C4", position: "bottom" },
  list: { label: "List Card", text: "Quick recap", subtext: "", bullets: ["Point one", "Point two", "Point three"], dur: 3.2, color: "#FFFFFF", accent: "#0B1426", position: "center" },
  counter: { label: "Number Counter", text: "NOW ONLY", subtext: "", fromValue: 0, toValue: 999, prefix: "₹", suffix: "", dur: 2.6, color: "#FFFFFF", accent: "#F5A524", position: "center" },
  endcard: { label: "End Card", text: "Follow for more", subtext: "@yourname", dur: 3.0, color: "#FFFFFF", accent: "#38D6C4", position: "center" }
};

/** Number shown by a counter graphic (matches `format_counter_value` in lib.rs). */
export function formatCounterValue(value, from, to, prefix = "") {
  const isInt = Number.isInteger(Number(from) || 0) && Number.isInteger(Number(to) || 0);
  if (!isInt) return (Number(value) || 0).toFixed(1);
  const n = Math.round(Number(value) || 0);
  const digits = String(Math.abs(n));
  let out = digits;
  if (digits.length > 3) {
    const tail = digits.slice(-3);
    let rest = digits.slice(0, -3);
    const size = String(prefix).includes("₹") ? 2 : 3;
    const groups = [tail];
    while (rest.length > size) {
      groups.unshift(rest.slice(-size));
      rest = rest.slice(0, -size);
    }
    groups.unshift(rest);
    out = groups.join(",");
  }
  return `${n < 0 ? "-" : ""}${out}`;
}

/** Anchor point for a boxed graphic (matches `mg_anchor` in lib.rs). */
function anchorFor(position, w, h) {
  switch (position) {
    case "top":
      return { ax: 0.5, ay: 0, x: w * 0.5, y: h * 0.12 };
    case "top-left":
      return { ax: 0, ay: 0, x: w * 0.08, y: h * 0.12 };
    case "top-right":
      return { ax: 1, ay: 0, x: w * 0.92, y: h * 0.12 };
    case "bottom":
      return { ax: 0.5, ay: 1, x: w * 0.5, y: h * 0.7 };
    case "bottom-left":
      return { ax: 0, ay: 1, x: w * 0.08, y: h * 0.7 };
    case "bottom-right":
      return { ax: 1, ay: 1, x: w * 0.92, y: h * 0.7 };
    default:
      return { ax: 0.5, ay: 0.5, x: w * 0.5, y: h * 0.42 };
  }
}

/**
 * Compute the preview modifier for a V1 clip at timeline `sec`:
 * `{ alpha, offsetXFrac, scaleMul, blur }` combining the incoming transition (this clip) and the
 * outgoing transition (next clip's transition) as well as clip fades (fade to matte).
 */
export function transitionVisual(clip, nextClip, sec, clipDur) {
  const out = { alpha: 1, offsetXFrac: 0, scaleMul: 1 };
  const t0 = Number(clip.timelineStartSec) || 0;
  const local = sec - t0;

  // Clip fades (video fade to black matte)
  const fi = Math.min(Number(clip.fadeInSec) || 0, clipDur / 2);
  const fo = Math.min(Number(clip.fadeOutSec) || 0, clipDur / 2);
  if (fi > 0.01 && local < fi) out.alpha *= Math.max(0, local / fi);
  if (fo > 0.01 && local > clipDur - fo) out.alpha *= Math.max(0, (clipDur - local) / fo);

  const apply = (type, half, phase) => {
    // phase: 0 at transition start (-half) .. 1 at end (+half); this clip is incoming when isIn.
    switch (type) {
      case "dissolve":
      case "dip": {
        const a = phase < 0.5 ? 1 - phase * 2 : (phase - 0.5) * 2;
        out.alpha *= Math.max(0, Math.min(1, a));
        break;
      }
      case "whip":
      case "slide": {
        const dist = type === "whip" ? 1.0 : 0.85;
        // Outgoing pushes left in first half; incoming enters from right in second half
        out.offsetXFrac += phase < 0.5 ? -phase * 2 * dist : (1 - (phase - 0.5) * 2) * dist;
        if (type === "whip") out.alpha *= 0.85 + 0.15 * Math.abs(phase - 0.5) * 2;
        break;
      }
      case "zoom": {
        out.scaleMul *= phase < 0.5 ? 1 + phase * 2 * 0.6 : 1.6 - (phase - 0.5) * 2 * 0.6;
        out.alpha *= 0.6 + 0.4 * Math.abs(phase - 0.5) * 2;
        break;
      }
      default:
        break;
    }
  };

  const inType = clip.transition && clip.transition !== "cut" ? clip.transition : null;
  if (inType) {
    const half = Math.max(0.05, Math.min(Number(clip.transitionDur) || 0.5, 2) / 2);
    if (local < half) apply(inType, half, 0.5 + (local / half) * 0.5);
  }
  const outType = nextClip && nextClip.transition && nextClip.transition !== "cut" ? nextClip.transition : null;
  if (outType) {
    const half = Math.max(0.05, Math.min(Number(nextClip.transitionDur) || 0.5, 2) / 2);
    const toEnd = clipDur - local;
    if (toEnd < half) apply(outType, half, 0.5 - (toEnd / half) * 0.5);
  }
  return out;
}

function hexA(hex, a) {
  const v = parseInt(String(hex || "#38d6c4").replace("#", "").slice(0, 6), 16) || 0;
  return `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${a})`;
}

function easeOutBack(p) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
}

/**
 * Centred title (+ accent subtitle) wrapped like libass does in the export: the .ass layer
 * wraps at the frame width minus 40 px margins (WrapStyle 0, balanced lines).
 */
function drawTitleBlock(ctx, mg, titlePx, subScale, w) {
  const refW = w >= 1.2 * (ctx.canvas?.height || w) ? 1920 : 1080;
  const maxW = w * (1 - 80 / refW);
  const wrap = (text, px, weight) => {
    ctx.font = `${weight} ${px}px Inter, sans-serif`;
    const words = String(text || "").split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const widths = words.map((wd) => ctx.measureText(wd).width);
    const spaceW = ctx.measureText(" ").width;
    const fullW = widths.reduce((a, b) => a + b, 0) + spaceW * (words.length - 1);
    return wrapCaptionLines(widths, spaceW, fullW, maxW).map((idx) => idx.map((i) => words[i]).join(" "));
  };
  const subPx = Math.round(titlePx * subScale);
  const rows = [
    ...wrap(mg.text, titlePx, 800).map((t) => ({ t, px: titlePx, weight: 800, color: mg.color || "#fff" })),
    ...wrap(mg.subtext, subPx, 700).map((t) => ({ t, px: subPx, weight: 700, color: mg.accent || "#38d6c4", sub: true }))
  ];
  const total = rows.reduce((a, r) => a + r.px * 1.12, 0);
  let y = -total / 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (const r of rows) {
    ctx.font = `${r.weight} ${r.px}px Inter, sans-serif`;
    if (!r.sub) {
      ctx.lineWidth = Math.max(2, r.px * 0.08);
      ctx.strokeStyle = "rgba(0,0,0,0.85)";
      ctx.strokeText(r.t, 0, y);
    }
    ctx.fillStyle = r.color;
    ctx.fillText(r.t, 0, y);
    y += r.px * 1.12;
  }
}

/** Draw every active motion-graphic item onto the preview overlay. */
export function drawMotionGraphics(ctx, edl, sec, w, h, totalDur) {
  const items = Array.isArray(edl?.motionGraphics) ? edl.motionGraphics : [];
  const ref = Math.min(w, h);
  for (const mg of items) {
    const s0 = Number(mg.startSec) || 0;
    const s1 = Number(mg.endSec) || 0;
    if (sec < s0 || sec > s1 || s1 <= s0) continue;
    const local = sec - s0;
    const remain = s1 - sec;
    ctx.save();
    if (mg.type === "progress") {
      const barH = Math.max(3, Math.round(ref * 0.012));
      const p = Math.max(0, Math.min(1, local / Math.max(0.1, Math.min(s1, totalDur || s1) - s0)));
      ctx.fillStyle = hexA(mg.accent, 1);
      ctx.fillRect(0, mg.position === "top" ? 0 : h - barH, w * p, barH);
      ctx.restore();
      continue;
    }
    const titlePx = Math.round(ref * 0.085);
    const bodyPx = Math.round(ref * 0.045);
    if (mg.type === "endcard") {
      const a = Math.max(0, Math.min(1, local / 0.3, remain / 0.25));
      ctx.globalAlpha = a;
      ctx.fillStyle = "rgba(0,0,0,0.72)";
      ctx.fillRect(0, 0, w, h);
      const p = Math.min(1, local / 0.4);
      ctx.globalAlpha = Math.max(0, Math.min(1, local / 0.35, remain / 0.25));
      ctx.translate(w / 2, h * 0.46);
      ctx.scale(0.85 + 0.15 * p, 0.85 + 0.15 * p);
      drawTitleBlock(ctx, mg, titlePx, 0.42, w);
      ctx.restore();
      continue;
    }
    if (mg.type === "counter") {
      const dur = s1 - s0;
      const countLen = Math.max(0.3, Math.min(0.9, dur * 0.6));
      const p = Math.min(1, local / countLen);
      const eased = 1 - Math.pow(1 - p, 3);
      const from = Number(mg.fromValue) || 0;
      const to = Number(mg.toValue) || 0;
      const num = `${mg.prefix || ""}${formatCounterValue(from + (to - from) * eased, from, to, mg.prefix)}${mg.suffix || ""}`;
      const lines = [];
      if (mg.text) lines.push({ t: mg.text, px: Math.round(titlePx * 0.45), color: mg.color || "#fff" });
      lines.push({ t: num, px: titlePx, color: mg.accent || "#f5a524" });
      if (mg.subtext) lines.push({ t: mg.subtext, px: Math.round(titlePx * 0.36), color: mg.color || "#fff" });
      const totalH = lines.reduce((acc, l) => acc + l.px * 1.15, 0);
      const an = anchorFor(mg.position || "center", w, h);
      ctx.globalAlpha = Math.max(0, Math.min(1, local / 0.12, remain / 0.22));
      ctx.textAlign = an.ax === 0 ? "left" : an.ax === 1 ? "right" : "center";
      ctx.textBaseline = "top";
      let y = an.y - totalH * an.ay;
      for (const l of lines) {
        ctx.font = `800 ${l.px}px Inter, sans-serif`;
        ctx.lineWidth = Math.max(2, l.px * 0.08);
        ctx.strokeStyle = "rgba(0,0,0,0.85)";
        ctx.strokeText(l.t, an.x, y);
        ctx.fillStyle = l.color;
        ctx.fillText(l.t, an.x, y);
        y += l.px * 1.15;
      }
      ctx.restore();
      continue;
    }
    if (mg.type === "list") {
      const rows = [{ t: mg.text || "", px: bodyPx, weight: 800 }];
      for (const b of (Array.isArray(mg.bullets) ? mg.bullets : []).filter((x) => String(x || "").trim()).slice(0, 5)) {
        rows.push({ t: `•  ${String(b).trim()}`, px: Math.round(bodyPx * 0.86), weight: 500 });
      }
      if (mg.subtext) rows.push({ t: mg.subtext, px: Math.round(bodyPx * 0.72), weight: 500 });
      const pad = bodyPx * 0.45;
      let textW = 10;
      for (const r of rows) {
        ctx.font = `${r.weight} ${r.px}px Inter, sans-serif`;
        textW = Math.max(textW, ctx.measureText(r.t).width);
      }
      const boxW = textW + pad * 2;
      const boxH = rows.reduce((acc, r) => acc + r.px * 1.25, 0) + pad * 1.2;
      const an = anchorFor(mg.position || "center", w, h);
      const bx = an.x - boxW * an.ax;
      const by = an.y - boxH * an.ay;
      const sc = local < 0.22 ? 0.85 + 0.15 * (local / 0.22) : 1;
      ctx.globalAlpha = Math.max(0, Math.min(1, local / 0.16, remain / 0.2));
      ctx.translate(bx + boxW / 2, by + boxH / 2);
      ctx.scale(sc, sc);
      ctx.fillStyle = hexA(mg.accent || "#0b1426", 0.92);
      ctx.beginPath();
      const r = Math.min(14, boxH / 6);
      ctx.roundRect ? ctx.roundRect(-boxW / 2, -boxH / 2, boxW, boxH, r) : ctx.rect(-boxW / 2, -boxH / 2, boxW, boxH);
      ctx.fill();
      // Lines are centred, like the exported .ass (alignment 5).
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      let y = -boxH / 2 + pad * 0.6;
      for (const row of rows) {
        ctx.font = `${row.weight} ${row.px}px Inter, sans-serif`;
        ctx.fillStyle = mg.color || "#fff";
        ctx.fillText(row.t, 0, y);
        y += row.px * 1.25;
      }
      ctx.restore();
      continue;
    }
    if (mg.type === "intro") {
      const fadeA = Math.min(1, local / 0.25, remain / 0.3);
      const p = Math.min(1, local / 0.35);
      const sc = 0.7 + 0.3 * p;
      ctx.globalAlpha = Math.max(0, fadeA);
      ctx.translate(w / 2, h / 2);
      ctx.scale(sc, sc);
      drawTitleBlock(ctx, mg, titlePx, 0.45, w);
    } else {
      const isLower = mg.type === "lowerthird";
      ctx.font = `800 ${bodyPx}px Inter, sans-serif`;
      const lines = [mg.text || "", mg.subtext || ""].filter(Boolean);
      const lineH = bodyPx * 1.25;
      const textW = Math.max(...lines.map((l, i) => {
        ctx.font = `${i === 0 ? 800 : 600} ${i === 0 ? bodyPx : Math.round(bodyPx * 0.8)}px Inter, sans-serif`;
        return ctx.measureText(l).width;
      }), 10);
      const pad = bodyPx * 0.45;
      const boxW = textW + pad * 2;
      const boxH = lines.length * lineH + pad * 1.2;
      let bx;
      let by;
      let scale = 1;
      let alpha = Math.min(1, remain / 0.25);
      if (isLower) {
        const p = Math.min(1, local / 0.32);
        const targetX = w * 0.06;
        bx = -w * 0.5 + (targetX + w * 0.5) * (1 - Math.pow(1 - p, 3));
        by = h * 0.8 - boxH;
      } else {
        const pos = mg.position || "center";
        const ax = pos.includes("left") ? w * 0.08 : pos.includes("right") ? w * 0.92 - boxW : w / 2 - boxW / 2;
        const ay = pos.startsWith("top") ? h * 0.12 : pos.startsWith("bottom") ? h * 0.7 - boxH : h * 0.4 - boxH / 2;
        bx = ax;
        by = ay;
        scale = local < 0.26 ? 0.4 + 0.6 * easeOutBack(Math.min(1, local / 0.26)) : 1;
        alpha = Math.min(alpha, local / 0.12);
      }
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.translate(bx + boxW / 2, by + boxH / 2);
      ctx.scale(scale, scale);
      ctx.fillStyle = hexA(mg.accent, 0.92);
      const r = Math.min(14, boxH / 3);
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(-boxW / 2, -boxH / 2, boxW, boxH, r) : ctx.rect(-boxW / 2, -boxH / 2, boxW, boxH);
      ctx.fill();
      ctx.textBaseline = "top";
      ctx.textAlign = "left";
      lines.forEach((l, i) => {
        ctx.font = `${i === 0 ? 800 : 600} ${i === 0 ? bodyPx : Math.round(bodyPx * 0.8)}px Inter, sans-serif`;
        ctx.fillStyle = i === 0 ? mg.color || "#fff" : "rgba(255,255,255,0.86)";
        ctx.fillText(l, -boxW / 2 + pad, -boxH / 2 + pad * 0.6 + i * lineH);
      });
    }
    ctx.restore();
  }
}
