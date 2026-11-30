/* ============================================================================
   Taxtron AI Video Studio — Modular Template Production Engine
   Template Families:
     - brand       (Brand & Product Spotlight: lower-thirds, value cards, corner badge)
     - vlog        (Vlog Natural: conversational pacing, light candid story beats)
     - 2d          (2D Motion & Captions: crisp highlight pills, lightweight 2D markers)
     - 3d_captions (3D Captions: perspective-layered 3D typography within safe margins)
     - 3d_graphics (3D Graphics: tilted 3D metric cards & extruded depth plates)
   ============================================================================ */

(function (global) {
  "use strict";

  const TEMPLATE_ORDER = ["brand", "vlog", "2d", "3d_captions", "3d_graphics"];

  const TEMPLATE_REGISTRY = {
    brand: {
      id: "brand",
      label: "Brand",
      shortLabel: "Brand",
      family: "brand",
      description: "Lower-third brand/product callouts, value cards, and subtle brand accent styling.",
      presetName: "Brand & PR (Viral + Finance)",
      accentColor: "#f5a524",
      secondaryColor: "#38d6c4",
      captionOptions: {
        theme: "brand_clean",
        yPct: 79,
        scale: 0.98
      },
      preferredOverlays: ["brand_pr_badge", "number_counter", "glass_card"],
      zoomPolicy: "hook_and_climax",
      showBrandCorner: true,
      prompt:
        "Produce a crisp Brand & Product spotlight reel. Open with a high-energy 1.18x zoom-punch hook and a sleek Brand PR lower-third badge (brand_pr_badge). Sync clean 2-4 word kinetic captions across 100% of the timeline, highlight price/ROI/value with an animated number_counter, and close with a compact translucent 3-bullet glass_card. Keep all graphics transparent outside their compact bounds so the product footage stays clearly visible."
    },
    vlog: {
      id: "vlog",
      label: "Vlog",
      shortLabel: "Vlog",
      family: "vlog",
      description: "Natural conversational pacing, candid story beats, and unobtrusive lower-third markers.",
      presetName: "Vlog Natural",
      accentColor: "#38d6c4",
      secondaryColor: "#fbbf24",
      captionOptions: {
        theme: "vlog_natural",
        yPct: 80,
        scale: 0.95
      },
      preferredOverlays: ["callout_2d", "headline_wall"],
      zoomPolicy: "conversational",
      showBrandCorner: false,
      prompt:
        "Edit this like a high-retention creator vlog. Preserve natural conversational rhythm, trim long silent pauses cleanly, add subtle zoom punch only on the opening hook and peak story beats, and place lightweight 2D callout_2d chapter markers + crisp natural captions across the full timeline without ever covering the speaker with heavy full-screen blocks."
    },
    "2d": {
      id: "2d",
      label: "2D Motion",
      shortLabel: "2D",
      family: "2d",
      description: "Crisp 2D kinetic captions, vivid highlight pills, and lightweight speech-synced 2D badges.",
      presetName: "2D Kinetic Motion",
      accentColor: "#38d6c4",
      secondaryColor: "#f5a524",
      captionOptions: {
        theme: "kinetic_pop",
        yPct: 76,
        scale: 1.02
      },
      preferredOverlays: ["callout_2d", "headline_wall", "number_counter"],
      zoomPolicy: "rhythmic",
      showBrandCorner: false,
      prompt:
        "Create a crisp 2D motion-graphics edit with snappy speech-synced cuts, punchy 2-4 word kinetic pop captions with active highlight pills across the full timeline, and lightweight 2D callout_2d badges and headline markers timed cleanly to each cut."
    },
    "3d_captions": {
      id: "3d_captions",
      label: "3D Captions",
      shortLabel: "3D Text",
      family: "3d_captions",
      description: "Depth-styled 3D captions with layered extrusion, subtle perspective tilt, and clean margins.",
      presetName: "3D Depth Captions",
      accentColor: "#38d6c4",
      secondaryColor: "#f5a524",
      captionOptions: {
        theme: "depth_3d",
        yPct: 75,
        scale: 1.06
      },
      preferredOverlays: ["plate_3d", "callout_2d"],
      zoomPolicy: "emphasis",
      showBrandCorner: false,
      prompt:
        "Design a bold 3D-caption short-form edit. Craft tight 2-3 word high-impact power phrases across 100% of the timeline with highlighted focal words suited for depth-extruded 3D typography, paired with minimal translucent 3D callout plates so the footage remains clearly visible behind the 3D text."
    },
    "3d_graphics": {
      id: "3d_graphics",
      label: "3D Graphics",
      shortLabel: "3D FX",
      family: "3d_graphics",
      description: "Tilted 3D metric/stat cards, extruded depth badges, and translucent 3D callout plates.",
      presetName: "3D Motion Graphics",
      accentColor: "#38d6c4",
      secondaryColor: "#f5a524",
      captionOptions: {
        theme: "depth_3d",
        yPct: 78,
        scale: 1.0
      },
      preferredOverlays: ["card_3d", "plate_3d", "glass_card"],
      zoomPolicy: "showcase",
      showBrandCorner: false,
      prompt:
        "Create a studio-grade 3D motion graphics edit. Pair tight multi-cut pacing with tilted 3D metric/stat cards (card_3d), angled 3D depth callout plates (plate_3d), and crisp 3D depth captions spanning every cut from 0s to the final second—keeping all 3D cards translucent and safely bounded so the underlying video stays clear."
    }
  };

  function getTemplate(templateId) {
    const key = String(templateId || "").toLowerCase().trim();
    return TEMPLATE_REGISTRY[key] || TEMPLATE_REGISTRY["2d"];
  }

  function listTemplates() {
    return TEMPLATE_ORDER.map((id) => TEMPLATE_REGISTRY[id]);
  }

  function inferTemplateIdFromPreset(presetName) {
    const p = String(presetName || "").toLowerCase();
    if (/brand|pr|finance/.test(p)) return "brand";
    if (/vlog|podcast|story|natural/.test(p)) return "vlog";
    if (/3d\s*graphic|3d\s*motion|3d\s*fx/.test(p)) return "3d_graphics";
    if (/3d\s*caption|3d\s*depth|3d\s*text/.test(p)) return "3d_captions";
    return "2d";
  }

  /**
   * Apply a zoom-punch cadence matching the selected template family.
   */
  function applyCutPacingForTemplate(cuts, zoomPolicy) {
    if (!Array.isArray(cuts)) return [];
    const total = cuts.length;
    return cuts.map((cut, idx) => {
      let zoomPunch = Boolean(cut.zoomPunch);
      if (zoomPolicy === "conversational") {
        // Vlog: gentle hook emphasis on cut 0 and climax cut only
        zoomPunch = idx === 0 || (total >= 3 && idx === total - 2);
      } else if (zoomPolicy === "hook_and_climax") {
        // Brand: strong hook + alternate showcase punches
        zoomPunch = idx === 0 || idx === total - 1 || idx % 2 === 0;
      } else if (zoomPolicy === "rhythmic" || zoomPolicy === "emphasis" || zoomPolicy === "showcase") {
        // 2D / 3D templates: energetic alternating punches starting on hook
        zoomPunch = idx === 0 || idx % 2 === 0;
      }
      return {
        ...cut,
        zoomPunch
      };
    });
  }

  /**
   * Coherently restyle or generate template-native motion overlays without creating full-screen opaque walls.
   */
  function adaptOverlaysForTemplate(existingOverlays, cuts, totalDuration, tpl, projectTitle) {
    const titleBase = String(projectTitle || "Taxtron Reel").slice(0, 34);
    const list = Array.isArray(existingOverlays) ? existingOverlays.filter(Boolean) : [];

    // Remap existing overlays cleanly to this template's visual language
    if (list.length > 0) {
      return list.map((ov, idx) => {
        // Preserve explicit full-screen slates/end-cards only if user/AI explicitly requested them
        if (ov.type === "slate" || ov.type === "end_card") {
          return { ...ov, accentColor: ov.accentColor || tpl.accentColor };
        }

        let mappedType = ov.type;
        let accent = tpl.accentColor;

        if (tpl.id === "brand") {
          if (idx === 0) {
            mappedType = "brand_pr_badge";
            accent = tpl.accentColor;
          } else if (ov.type === "number_counter" || ov.type === "card_3d") {
            mappedType = "number_counter";
            accent = "#f5a524";
          } else if (idx === list.length - 1 && list.length >= 2) {
            mappedType = "glass_card";
            accent = tpl.secondaryColor;
          } else {
            mappedType = "brand_pr_badge";
            accent = tpl.accentColor;
          }
        } else if (tpl.id === "vlog") {
          // Keep vlogger unobstructed: lightweight 2D callout badges & subtle headers
          mappedType = idx % 2 === 0 ? "callout_2d" : "headline_wall";
          accent = idx % 2 === 0 ? tpl.accentColor : tpl.secondaryColor;
        } else if (tpl.id === "2d") {
          if (ov.type === "number_counter" || ov.type === "card_3d") {
            mappedType = "number_counter";
            accent = "#f5a524";
          } else {
            mappedType = idx % 2 === 0 ? "callout_2d" : "headline_wall";
            accent = tpl.accentColor;
          }
        } else if (tpl.id === "3d_captions") {
          mappedType = idx === 0 ? "plate_3d" : "callout_2d";
          accent = idx % 2 === 0 ? tpl.accentColor : tpl.secondaryColor;
        } else if (tpl.id === "3d_graphics") {
          if (ov.type === "number_counter" || idx % 2 === 1) {
            mappedType = "card_3d";
            accent = "#f5a524";
          } else if (idx === list.length - 1 && Array.isArray(ov.bullets) && ov.bullets.length > 0) {
            mappedType = "glass_card";
            accent = tpl.accentColor;
          } else {
            mappedType = "plate_3d";
            accent = tpl.accentColor;
          }
        }

        const nextOv = {
          ...ov,
          type: mappedType,
          fullscreen: false,
          accentColor: accent
        };

        // Ensure card_3d / number_counter always has meaningful values if promoted from headline/plate
        if ((mappedType === "card_3d" || mappedType === "number_counter") && !Number(nextOv.toValue)) {
          nextOv.fromValue = 0;
          nextOv.toValue = tpl.id === "brand" ? 100 : 3;
          nextOv.prefix = "";
          nextOv.suffix = tpl.id === "brand" ? "%" : "x";
        }
        if (mappedType === "glass_card" && (!Array.isArray(nextOv.bullets) || nextOv.bullets.length === 0)) {
          nextOv.bullets =
            tpl.id === "brand"
              ? ["Signature brand positioning", "Verified value & quality", "Built to stand out"]
              : ["Clean multi-cut pacing", "Synced kinetic typography", "Ready for mobile sharing"];
        }
        return nextOv;
      });
    }

    // If no overlays exist yet and timeline is meaningful, seed balanced template-native overlays across cuts
    if (totalDuration < 2.2 || !Array.isArray(cuts) || cuts.length === 0) {
      return [];
    }

    const seeded = [];
    const targetCuts = cuts.length <= 4 ? cuts.map((_, i) => i) : [0, Math.floor(cuts.length / 2), cuts.length - 1];
    for (let k = 0; k < targetCuts.length; k++) {
      const ci = targetCuts[k];
      const cut = cuts[ci];
      if (!cut || cut.duration < 1.6) continue;

      const s = Math.round((cut.editedStart + Math.min(0.35, cut.duration * 0.12)) * 1000) / 1000;
      const dur = Math.min(3.0, Math.max(1.6, cut.duration * 0.58));
      const e = Math.round(Math.min(cut.editedEnd - 0.18, s + dur) * 1000) / 1000;
      if (e - s < 0.9) continue;

      if (tpl.id === "brand") {
        if (k === 0) {
          seeded.push({
            type: "brand_pr_badge",
            startSec: s,
            endSec: e,
            title: titleBase.toUpperCase(),
            subtitle: "FEATURED BRAND SPOTLIGHT",
            accentColor: tpl.accentColor
          });
        } else if (k === targetCuts.length - 1 && targetCuts.length >= 2) {
          seeded.push({
            type: "glass_card",
            startSec: s,
            endSec: e,
            title: "Brand Value Highlights",
            subtitle: titleBase,
            bullets: ["High-impact visual hook", "Clear value & ROI breakdown", "Clean mobile-ready finish"],
            accentColor: tpl.secondaryColor
          });
        } else {
          seeded.push({
            type: "number_counter",
            startSec: s,
            endSec: e,
            title: "VALUE SCORE",
            subtitle: "Verified performance metric",
            fromValue: 0,
            toValue: 100,
            prefix: "",
            suffix: "%",
            accentColor: "#f5a524"
          });
        }
      } else if (tpl.id === "vlog") {
        seeded.push({
          type: "callout_2d",
          startSec: s,
          endSec: e,
          title: k === 0 ? "STORY BEAT 01" : k === targetCuts.length - 1 ? "FINAL THOUGHT" : `MOMENT 0${k + 1}`,
          subtitle: titleBase,
          accentColor: k % 2 === 0 ? tpl.accentColor : tpl.secondaryColor
        });
      } else if (tpl.id === "2d") {
        seeded.push({
          type: k % 2 === 0 ? "callout_2d" : "headline_wall",
          startSec: s,
          endSec: e,
          title: k === 0 ? "KEY HOOK" : `HIGHLIGHT 0${k + 1}`,
          subtitle: "2D Kinetic Beat",
          accentColor: tpl.accentColor
        });
      } else if (tpl.id === "3d_captions") {
        seeded.push({
          type: k === 0 ? "plate_3d" : "callout_2d",
          startSec: s,
          endSec: e,
          title: k === 0 ? titleBase.toUpperCase() : `KEY POINT 0${k + 1}`,
          subtitle: "3D Depth Typography",
          accentColor: k % 2 === 0 ? tpl.accentColor : tpl.secondaryColor
        });
      } else {
        // 3d_graphics
        if (k % 2 === 1) {
          seeded.push({
            type: "card_3d",
            startSec: s,
            endSec: e,
            title: "GROWTH IMPACT",
            subtitle: "3D Metric Spotlight",
            fromValue: 0,
            toValue: 350,
            prefix: "+",
            suffix: "%",
            accentColor: "#f5a524"
          });
        } else {
          seeded.push({
            type: "plate_3d",
            startSec: s,
            endSec: e,
            title: k === 0 ? titleBase.toUpperCase() : `DIMENSION 0${k + 1}`,
            subtitle: "3D Motion Graphics",
            accentColor: tpl.accentColor
          });
        }
      }
    }

    return seeded;
  }

  const SAFE_DYNAMIC_OVERLAYS = [
    "brand_pr_badge",
    "callout_2d",
    "card_3d",
    "plate_3d",
    "number_counter",
    "headline_wall",
    "glass_card"
  ];
  const SAFE_DYNAMIC_THEMES = [
    "kinetic_pop",
    "depth_3d",
    "brand_clean",
    "vlog_natural",
    "claude_clean",
    "gold_bold"
  ];
  const DYNAMIC_REGISTRY = {};

  function clampVal(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function sanitizeHexColor(hex, fallback) {
    if (typeof hex === "string" && /^#[0-9a-fA-F]{3,8}$/.test(hex.trim())) {
      return hex.trim();
    }
    return fallback;
  }

  /**
   * Convert a Firestore `edit_templates` document (admin-created or auto-director synthesized)
   * into a validated, compositor-safe runtime template object (NEVER allows opaque full-screen boxes).
   */
  function normalizeDynamicTemplate(raw) {
    if (!raw || typeof raw !== "object") return null;
    const rawId = String(raw.id || raw.name || "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
    if (!rawId) return null;

    const category = TEMPLATE_REGISTRY[raw.category] ? raw.category : "2d";
    const baseFam = TEMPLATE_REGISTRY[category];
    const palette = raw.palette && typeof raw.palette === "object" ? raw.palette : {};
    const cap = raw.captionStyle && typeof raw.captionStyle === "object" ? raw.captionStyle : {};
    const motion = raw.motionPreset && typeof raw.motionPreset === "object" ? raw.motionPreset : {};

    const prefOverlays = Array.isArray(motion.preferredOverlays)
      ? motion.preferredOverlays.filter((t) => SAFE_DYNAMIC_OVERLAYS.includes(t)).slice(0, 3)
      : [];

    const theme = SAFE_DYNAMIC_THEMES.includes(cap.theme) ? cap.theme : baseFam.captionOptions.theme;

    return {
      id: rawId,
      label: String(raw.name || raw.label || rawId).slice(0, 48),
      shortLabel: String(raw.name || rawId).slice(0, 18),
      family: category,
      category,
      isDynamic: true,
      source: String(raw.source || "admin-bhilai"),
      status: raw.status === "draft" ? "draft" : "active",
      description: String(raw.description || baseFam.description).slice(0, 180),
      tags: Array.isArray(raw.tags) ? raw.tags.map((t) => String(t || "").toLowerCase().trim()).filter(Boolean) : [],
      presetName: String(raw.name || baseFam.presetName).slice(0, 60),
      accentColor: sanitizeHexColor(palette.primary, baseFam.accentColor),
      secondaryColor: sanitizeHexColor(palette.secondary, baseFam.secondaryColor),
      palette: {
        primary: sanitizeHexColor(palette.primary, baseFam.accentColor),
        secondary: sanitizeHexColor(palette.secondary, baseFam.secondaryColor),
        surface: sanitizeHexColor(palette.surface, "#0b1426"),
        text: sanitizeHexColor(palette.text, "#eef4fc")
      },
      captionOptions: {
        theme,
        yPct: Math.round(clampVal(Number(cap.yPct) || baseFam.captionOptions.yPct, 20, 88)),
        scale: Math.round(clampVal(Number(cap.scale) || baseFam.captionOptions.scale, 0.75, 1.35) * 100) / 100
      },
      captionStyle: {
        theme,
        yPct: Math.round(clampVal(Number(cap.yPct) || baseFam.captionOptions.yPct, 20, 88)),
        scale: Math.round(clampVal(Number(cap.scale) || baseFam.captionOptions.scale, 0.75, 1.35) * 100) / 100,
        depth3d: Boolean(cap.depth3d || theme === "depth_3d"),
        uppercase: cap.uppercase !== false
      },
      preferredOverlays: prefOverlays.length ? prefOverlays : baseFam.preferredOverlays,
      motionPreset: {
        preferredOverlays: prefOverlays.length ? prefOverlays : baseFam.preferredOverlays,
        zoomPolicy: motion.zoomPolicy || baseFam.zoomPolicy,
        showBrandCorner: Boolean(motion.showBrandCorner),
        cornerLabel: String(motion.cornerLabel || raw.name || "TAXTRON").slice(0, 26),
        allowFullscreen: false
      },
      zoomPolicy: motion.zoomPolicy || baseFam.zoomPolicy,
      showBrandCorner: Boolean(motion.showBrandCorner),
      cornerLabel: String(motion.cornerLabel || raw.name || "TAXTRON").slice(0, 26),
      colorGrade: String(raw.colorGrade || "none").slice(0, 24),
      beatSync: raw.beatSync !== false,
      visibility: raw.visibility === "private" ? "private" : "public",
      createdBy: String(raw.createdBy || ""),
      rendersCompleted: Math.max(0, Number(raw.rendersCompleted || raw.metrics?.rendersCompleted) || 0),
      exportsCompleted: Math.max(0, Number(raw.exportsCompleted || raw.metrics?.exportsCompleted) || 0),
      userOverrides: Math.max(0, Number(raw.userOverrides || raw.metrics?.userOverrides) || 0),
      keepRate: (() => {
        const exp = Math.max(0, Number(raw.exportsCompleted || raw.metrics?.exportsCompleted) || 0);
        const ov = Math.max(0, Number(raw.userOverrides || raw.metrics?.userOverrides) || 0);
        return exp + ov > 0 ? Math.round((exp / (exp + ov * 0.5)) * 100) / 100 : 0.85;
      })(),
      musicMood: raw.musicMood || null,
      prompt: String(raw.prompt || baseFam.prompt).slice(0, 700)
    };
  }

  function registerDynamicTemplates(list) {
    if (!Array.isArray(list)) return [];
    const added = [];
    for (const raw of list) {
      const clean = normalizeDynamicTemplate(raw);
      if (clean && clean.status !== "draft") {
        DYNAMIC_REGISTRY[clean.id] = clean;
        added.push(clean);
      }
    }
    return added;
  }

  function listDynamicTemplates() {
    return Object.values(DYNAMIC_REGISTRY);
  }

  /**
   * Return compact, prompt- & performance-ranked template candidates (Firestore + built-in) for /api/auto-edit.
   */
  function getAvailableTemplatesForApi(promptText) {
    const tokens = String(promptText || "")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length >= 3);

    const all = [...listDynamicTemplates(), ...listTemplates()];
    const scored = all.map((tpl) => {
      const hay = `${tpl.id} ${tpl.label} ${tpl.category || tpl.family} ${(tpl.tags || []).join(" ")} ${tpl.description}`.toLowerCase();
      let score = tpl.isDynamic ? 1 : 0;
      score += Math.min(3, (Number(tpl.exportsCompleted) || 0) * 0.35);
      score += (Number(tpl.keepRate) || 0.8) * 1.5;
      for (const tok of tokens) {
        if (hay.includes(tok)) score += 3;
      }
      return { tpl, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 18).map(({ tpl }) => ({
      id: tpl.id,
      name: tpl.label,
      category: tpl.category || tpl.family,
      tags: tpl.tags || [],
      colorGrade: tpl.colorGrade || "none",
      exportsCompleted: Number(tpl.exportsCompleted) || 0,
      keepRate: Number(tpl.keepRate) || 0.85,
      captionStyle: tpl.captionStyle || tpl.captionOptions,
      motionPreset: { preferredOverlays: tpl.preferredOverlays }
    }));
  }

  /**
   * Apply a structured production template (built-in or Firestore cloud template) coherently across cuts, captions, and overlays.
   * Returns `{ template, edl, captionOptions }`.
   */
  function applyTemplateToEdl(rawEdl, templateId, clipsMap) {
    const key = String(templateId || "").toLowerCase().trim();
    const tpl = DYNAMIC_REGISTRY[key] || getTemplate(key);
    const EDL = global.TaxtronEDL;

    // First normalize base EDL to get accurate cut timings & totalDuration
    const base = EDL && typeof EDL.normalizeEdl === "function"
      ? EDL.normalizeEdl(rawEdl, clipsMap)
      : rawEdl || { cuts: [], captions: [], overlays: [], totalDuration: 0 };

    const pacedCuts = applyCutPacingForTemplate(base.cuts, tpl.zoomPolicy);
    // For dynamic templates, adapt using their underlying family AND custom palette/preferredOverlays
    const familyStub = { ...tpl, id: tpl.isDynamic ? tpl.family : tpl.id };
    let adaptedOverlays = adaptOverlaysForTemplate(
      base.overlays,
      pacedCuts,
      base.totalDuration,
      familyStub,
      base.projectTitle
    );

    if (tpl.isDynamic && Array.isArray(tpl.preferredOverlays) && tpl.preferredOverlays.length > 0) {
      adaptedOverlays = adaptedOverlays.map((ov, idx) => ({
        ...ov,
        type: tpl.preferredOverlays[idx % tpl.preferredOverlays.length],
        fullscreen: false,
        accentColor: idx % 2 === 0 ? tpl.accentColor : tpl.secondaryColor
      }));
    }

    const updatedRaw = {
      ...base,
      templateId: tpl.showBrandCorner ? "brand" : tpl.id,
      activeCloudTemplateId: tpl.isDynamic ? tpl.id : "",
      stylePreset: tpl.presetName,
      colorGrade: tpl.colorGrade || base.colorGrade || "none",
      beatSync: typeof tpl.beatSync === "boolean" ? tpl.beatSync : base.beatSync !== false,
      brandCornerTag: tpl.showBrandCorner ? String(tpl.cornerLabel || base.projectTitle || "TAXTRON BRAND").slice(0, 26) : "",
      cuts: pacedCuts,
      overlays: adaptedOverlays,
      directorNotes:
        base.directorNotes ||
        `${tpl.label} template applied: ${tpl.description}`
    };

    const normalized = EDL && typeof EDL.normalizeEdl === "function"
      ? EDL.normalizeEdl(updatedRaw, clipsMap, { ensureFullCoverage: true })
      : updatedRaw;

    return {
      template: tpl,
      edl: normalized,
      captionOptions: { ...tpl.captionOptions }
    };
  }

  function getTemplateIncludingDynamic(templateId) {
    const key = String(templateId || "").toLowerCase().trim();
    return DYNAMIC_REGISTRY[key] || getTemplate(key);
  }

  global.TaxtronTemplates = {
    TEMPLATE_ORDER,
    TEMPLATE_REGISTRY,
    DYNAMIC_REGISTRY,
    getTemplate: getTemplateIncludingDynamic,
    listTemplates,
    listDynamicTemplates,
    normalizeDynamicTemplate,
    registerDynamicTemplates,
    getAvailableTemplatesForApi,
    inferTemplateIdFromPreset,
    applyTemplateToEdl
  };
})(window);
