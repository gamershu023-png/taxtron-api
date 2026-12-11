/**
 * Belvoid brand kit — pure helpers (desktop panel, template library, tests).
 *
 * A brand kit is the creator's name, @handle, contact, colours, caption font and logo. Applying it
 * to a project recolours every text graphic and the captions, fills template fields (shop / brand /
 * @handle / contact / place) and puts the logo in a corner on the "Logo / Top" track (V6) for the
 * whole video. Re-applying replaces the earlier brand logo, never the creator's own V6 clips.
 */

export const BRAND_FONTS = Object.freeze(["Arial", "Impact", "Segoe UI", "Noto Sans Devanagari"]);
export const LOGO_CORNERS = Object.freeze(["top-right", "top-left", "bottom-right", "bottom-left", "off"]);

const hex = (c, d) => (/^#[0-9a-f]{6}$/i.test(String(c || "").trim()) ? String(c).trim().toUpperCase() : d);
const text = (v, n) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n);

export function normalizeBrandKit(raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  const handle = text(r.handle, 30);
  const size = Number(r.logoSize);
  const op = Number(r.logoOpacity);
  return {
    name: text(r.name, 40),
    handle: handle && !handle.startsWith("@") && !/\s|\./.test(handle) ? `@${handle}` : handle,
    contact: text(r.contact, 40),
    place: text(r.place, 30),
    accent: hex(r.accent, "#38D6C4"),
    highlight: hex(r.highlight, hex(r.accent, "#FFD400")),
    font: BRAND_FONTS.includes(r.font) ? r.font : "",
    logoPath: text(r.logoPath, 600),
    logoName: text(r.logoName, 80),
    logoCorner: LOGO_CORNERS.includes(r.logoCorner) ? r.logoCorner : "top-right",
    logoSize: Number.isFinite(size) ? Math.max(0.06, Math.min(0.3, size)) : 0.14,
    logoOpacity: Number.isFinite(op) ? Math.max(0.2, Math.min(1, op)) : 0.9,
    useOnTemplates: r.useOnTemplates !== false
  };
}

export function isEmptyKit(kit) {
  const k = normalizeBrandKit(kit);
  return !k.name && !k.handle && !k.contact && !k.logoPath && k.accent === "#38D6C4";
}

function luminance(h) {
  const v = parseInt(String(h).slice(1), 16) || 0;
  const ch = [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
export const textOn = (accent) => (luminance(accent) > 0.45 ? "#0B1426" : "#FFFFFF");

/** Template field values the kit can fill (only fields the template has, only non-empty). */
export function brandFieldDefaults(kit, tpl) {
  const k = normalizeBrandKit(kit);
  const map = { brand: k.name, shop: k.name, handle: k.handle, contact: k.contact || k.handle, place: k.place };
  const out = {};
  for (const fd of tpl?.fields || []) {
    const v = map[fd.key];
    if (v) out[fd.key] = v;
  }
  return out;
}

/** Where the logo goes: scale of the frame box and offsets (in project pixels) from the centre. */
export function logoPlacement(kit, frameW, frameH, imgW, imgH) {
  const k = normalizeBrandKit(kit);
  if (k.logoCorner === "off") return null;
  const W = Math.max(16, Number(frameW) || 1080);
  const H = Math.max(16, Number(frameH) || 1920);
  const ar = imgW > 0 && imgH > 0 ? imgW / imgH : 1;
  // The logo fits in a square of logoSize x the frame's shorter side. The renderers fit the image
  // in a box of (W*scale x H*scale), so pick the scale whose box gives exactly that size.
  const side = Math.min(W, H) * k.logoSize;
  const dw = side * Math.min(1, ar);
  const dh = side * Math.min(1, 1 / ar);
  const scale = Math.max(0.05, Math.min(1, Math.max(dw / W, dh / H)));
  let drawW = W * scale;
  let drawH = drawW / ar;
  if (drawH > H * scale) {
    drawH = H * scale;
    drawW = drawH * ar;
  }
  const margin = Math.round(Math.min(W, H) * 0.04);
  const sx = k.logoCorner.endsWith("right") ? 1 : -1;
  const sy = k.logoCorner.startsWith("bottom") ? 1 : -1;
  return {
    scale: Math.round(scale * 1000) / 1000,
    posX: Math.round(sx * (W / 2 - drawW / 2 - margin)),
    posY: Math.round(sy * (H / 2 - drawH / 2 - margin)),
    width: Math.round(drawW),
    height: Math.round(drawH)
  };
}

/** Length the export renders: V1 from 0 to its last clip's end. */
function v1Length(d) {
  let end = 0;
  for (const c of d.videoClips || []) {
    if (c.track !== "V1") continue;
    const dur = Math.max(0.1, ((Number(c.endSec) || 0) - (Number(c.startSec) || 0)) / Math.max(0.25, Number(c.speed) || 1));
    end = Math.max(end, (Number(c.timelineStartSec) || 0) + dur);
  }
  return end;
}

/**
 * Apply the kit to an EDL draft (inside one store.commit). `logo` = the logo's media item
 * ({ id, name, sourcePath, playbackUrl, width, height }) or null. `newId` makes clip ids.
 * Returns a short report.
 */
export function applyBrandToDraft(d, kitRaw, { logo = null, newId = (p) => `${p}_${Math.random().toString(36).slice(2, 9)}` } = {}) {
  const kit = normalizeBrandKit(kitRaw);
  let graphics = 0;
  for (const m of d.motionGraphics || []) {
    if (m.keepColors || m.type === "list") continue; // list cards keep their dark card
    m.accent = kit.accent;
    if (m.type === "callout" || m.type === "lowerthird") m.color = textOn(kit.accent);
    graphics += 1;
  }
  d.captionStyle = { ...(d.captionStyle || {}), highlightColor: kit.highlight };
  if (kit.font && d.captionStyle.fontName !== "Noto Sans Devanagari") d.captionStyle.fontName = kit.font;

  d.videoClips = (d.videoClips || []).filter((c) => !c.brandLogo);
  let logoPlaced = false;
  const D = v1Length(d);
  if (logo && kit.logoPath && kit.logoCorner !== "off" && D > 0.3) {
    const p = logoPlacement(kit, d.width, d.height, Number(logo.width) || 0, Number(logo.height) || 0);
    d.videoClips.push({
      id: newId("vclip"),
      mediaId: logo.id,
      name: logo.name || "Logo",
      sourcePath: logo.sourcePath,
      proxyPath: "",
      playbackUrl: logo.playbackUrl,
      kind: "image",
      track: "V6",
      startSec: 0,
      endSec: Math.round(D * 1000) / 1000,
      timelineStartSec: 0,
      speed: 1,
      scale: p.scale,
      posX: p.posX,
      posY: p.posY,
      opacity: kit.logoOpacity,
      rotation: 0,
      cropL: 0,
      cropR: 0,
      cropT: 0,
      cropB: 0,
      gainDb: 0,
      muteAudio: true,
      hasAudio: false,
      fadeInSec: 0,
      fadeOutSec: 0,
      keyframes: {},
      transition: "cut",
      transitionDur: 0.5,
      brandLogo: true,
      userLocked: true
    });
    logoPlaced = true;
  }
  d.brandKit = { ...kit, appliedAt: new Date().toISOString() };
  return { graphics, logoPlaced, captions: true };
}
