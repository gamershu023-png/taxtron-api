/**
 * Belvoid Studio — Transitions & Motion Graphics (`desktop/transitions-mg.js`)
 *
 * Transitions live on the INCOMING V1 clip (`clip.transition`, `clip.transitionDur`) and are
 * rendered by FFmpeg `xfade` using source handles (timeline length is preserved). The preview
 * shows a faithful single-source approximation: dissolve/dip fade through the matte, whip/slide
 * push the frame across, zoom punches in, centered on the cut.
 *
 * Motion graphics (`edl.motionGraphics`): animated intro titles, callouts, lower-thirds and
 * progress bars. Text items export through the `.ass` layer; progress bars via an FFmpeg overlay.
 */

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
  progress: { label: "Progress Bar", text: "", subtext: "", dur: 0, color: "#FFFFFF", accent: "#38D6C4", position: "bottom" }
};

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
    if (mg.type === "intro") {
      const fadeA = Math.min(1, local / 0.25, remain / 0.3);
      const p = Math.min(1, local / 0.35);
      const sc = 0.7 + 0.3 * p;
      ctx.globalAlpha = Math.max(0, fadeA);
      ctx.translate(w / 2, h / 2);
      ctx.scale(sc, sc);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `800 ${titlePx}px Inter, sans-serif`;
      ctx.lineWidth = Math.max(2, titlePx * 0.08);
      ctx.strokeStyle = "rgba(0,0,0,0.85)";
      ctx.strokeText(mg.text || "", 0, mg.subtext ? -titlePx * 0.25 : 0);
      ctx.fillStyle = mg.color || "#fff";
      ctx.fillText(mg.text || "", 0, mg.subtext ? -titlePx * 0.25 : 0);
      if (mg.subtext) {
        ctx.font = `700 ${Math.round(titlePx * 0.45)}px Inter, sans-serif`;
        ctx.fillStyle = mg.accent || "#38d6c4";
        ctx.fillText(mg.subtext, 0, titlePx * 0.55);
      }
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
