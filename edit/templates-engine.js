/* ============================================================================
   Belvoid · Taxtron AI Video Studio — Modular Template Production Engine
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
   * Apply a zoom-punch cadence matching the selected template family (preserving userLocked cuts).
   */
  function applyCutPacingForTemplate(cuts, zoomPolicy, transitionStyle) {
    if (!Array.isArray(cuts)) return [];
    const total = cuts.length;
    const safeTrans =
      typeof transitionStyle === "string" && ["cut", "whip_pan", "zoom_in", "glitch", "dissolve", "shake"].includes(transitionStyle)
        ? transitionStyle
        : null;
    return cuts.map((cut, idx) => {
      if (cut && cut.userLocked) {
        return { ...cut };
      }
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
      const nextTrans =
        idx > 0 && safeTrans && (!cut.transition || cut.transition === "cut")
          ? safeTrans
          : cut.transition || "cut";
      return {
        ...cut,
        zoomPunch,
        transition: nextTrans
      };
    });
  }

  /**
   * Coherently restyle or generate template-native motion overlays without creating full-screen opaque walls.
   */
  function adaptOverlaysForTemplate(existingOverlays, cuts, totalDuration, tpl, projectTitle) {
    const titleBase = String(projectTitle || "Taxtron Reel").slice(0, 34);
    const list = Array.isArray(existingOverlays) ? existingOverlays.filter(Boolean) : [];

    // Remap existing overlays cleanly to this template's visual language (respecting userLocked)
    if (list.length > 0) {
      return list.map((ov, idx) => {
        if (ov.userLocked) {
          return { ...ov };
        }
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
  const SAFE_COLOR_GRADES = [
    "none",
    "cinema_teal",
    "warm_vlog",
    "punchy_brand",
    "noir_contrast",
    "clean_studio",
    "film_grain"
  ];
  const SAFE_TRANSITION_STYLES = ["cut", "whip_pan", "zoom_in", "glitch", "dissolve", "shake"];
  const MAX_STYLE_PACK_BYTES = 14500;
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

  function sanitizeCubicBezierArr(arr, fallback) {
    const def = fallback || [0.22, 1, 0.36, 1];
    if (!Array.isArray(arr) || arr.length < 4) return [...def];
    const nums = arr.slice(0, 4).map((v) => Number(v));
    if (nums.some((n) => !Number.isFinite(n))) return [...def];
    return [
      Math.round(clampVal(nums[0], 0, 1) * 1000) / 1000,
      Math.round(clampVal(nums[1], -0.5, 1.5) * 1000) / 1000,
      Math.round(clampVal(nums[2], 0, 1) * 1000) / 1000,
      Math.round(clampVal(nums[3], -0.5, 1.5) * 1000) / 1000
    ];
  }

  function getUtf8ByteLength(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str).length;
    }
    if (typeof Buffer !== "undefined") {
      return Buffer.byteLength(str, "utf8");
    }
    return unescape(encodeURIComponent(str)).length;
  }

  function validateStylePackSize(pack, maxBytes) {
    const cap = Number.isFinite(Number(maxBytes)) ? Number(maxBytes) : MAX_STYLE_PACK_BYTES;
    const json = JSON.stringify(pack || {});
    const byteSize = getUtf8ByteLength(json);
    return {
      ok: byteSize > 2 && byteSize <= cap,
      byteSize,
      maxBytes: cap
    };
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
    const rawGrade = String(raw.colorGrade || "none").toLowerCase().trim();
    const colorGrade = SAFE_COLOR_GRADES.includes(rawGrade) ? rawGrade : "none";
    const transitionStyle = SAFE_TRANSITION_STYLES.includes(String(motion.transitionStyle || "").toLowerCase())
      ? String(motion.transitionStyle).toLowerCase()
      : "cut";

    const rawMusic = raw.musicMood && typeof raw.musicMood === "object" ? raw.musicMood : null;
    const musicMood = rawMusic
      ? {
          mood: String(rawMusic.mood || "modern-clean").slice(0, 40),
          bpmMin: Math.round(clampVal(Number(rawMusic.bpmMin) || 95, 55, 170)),
          bpmMax: Math.round(clampVal(Number(rawMusic.bpmMax) || 125, 60, 190)),
          targetBpm: Math.round(
            clampVal(
              Number(rawMusic.targetBpm) ||
                Math.round(((Number(rawMusic.bpmMin) || 95) + (Number(rawMusic.bpmMax) || 125)) / 2),
              55,
              190
            )
          ),
          proceduralPreset: String(rawMusic.proceduralPreset || rawMusic.mood || "modern-clean").slice(0, 40),
          energy: ["low", "medium", "high"].includes(String(rawMusic.energy || "").toLowerCase())
            ? String(rawMusic.energy).toLowerCase()
            : "medium"
        }
      : null;

    const brollHooks = Array.isArray(raw.brollHooks)
      ? [
          ...new Set(
            raw.brollHooks
              .map((h) => (typeof h === "string" ? h : h?.keywordPrompt || ""))
              .map((s) => String(s).trim().slice(0, 100))
              .filter(Boolean)
          )
        ].slice(0, 4)
      : [];

    const captionHooks = Array.isArray(raw.captionHooks)
      ? [...new Set(raw.captionHooks.map((h) => String(h || "").trim().slice(0, 48)).filter(Boolean))].slice(0, 4)
      : [];

    return {
      id: rawId,
      label: String(raw.name || raw.label || rawId).slice(0, 48),
      shortLabel: String(raw.name || rawId).slice(0, 18),
      family: category,
      category,
      isDynamic: true,
      source: String(raw.source || "admin-bhilai"),
      synthesizedBy: raw.synthesizedBy ? String(raw.synthesizedBy).slice(0, 40) : "",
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
        cubicBezier: sanitizeCubicBezierArr(motion.cubicBezier, [0.22, 1, 0.36, 1]),
        exitBezier: sanitizeCubicBezierArr(motion.exitBezier, [0.4, 0, 0.2, 1]),
        transitionStyle,
        showBrandCorner: Boolean(motion.showBrandCorner),
        cornerLabel: String(motion.cornerLabel || raw.name || "TAXTRON").slice(0, 26),
        defaultOverlayTitle: String(motion.defaultOverlayTitle || raw.name || "KEY HIGHLIGHT").slice(0, 42),
        defaultOverlaySubtitle: String(motion.defaultOverlaySubtitle || "Taxtron AI Studio").slice(0, 56),
        allowFullscreen: false
      },
      zoomPolicy: motion.zoomPolicy || baseFam.zoomPolicy,
      showBrandCorner: Boolean(motion.showBrandCorner),
      cornerLabel: String(motion.cornerLabel || raw.name || "TAXTRON").slice(0, 26),
      colorGrade,
      vignette: Boolean(raw.vignette),
      beatSync: raw.beatSync !== false,
      visibility: raw.visibility === "private" ? "private" : "public",
      createdBy: String(raw.createdBy || ""),
      rendersCompleted: Math.max(0, Number(raw.rendersCompleted || raw.metrics?.rendersCompleted) || 0),
      exportsCompleted: Math.max(0, Number(raw.exportsCompleted || raw.metrics?.exportsCompleted) || 0),
      exportsCount: Math.max(0, Number(raw.exportsCount || raw.exportsCompleted || raw.metrics?.exportsCompleted) || 0),
      userOverrides: Math.max(0, Number(raw.userOverrides || raw.metrics?.userOverrides) || 0),
      keepRate: (() => {
        const exp = Math.max(0, Number(raw.exportsCompleted || raw.metrics?.exportsCompleted) || 0);
        const ov = Math.max(0, Number(raw.userOverrides || raw.metrics?.userOverrides) || 0);
        return exp + ov > 0 ? Math.round((exp / (exp + ov * 0.5)) * 100) / 100 : 0.85;
      })(),
      keptWithoutEditRatio: Number(raw.keptWithoutEditRatio ?? raw.keepRate ?? raw.metrics?.keepRate ?? 0.85),
      avgRetentionScore: Number(raw.avgRetentionScore ?? raw.metrics?.avgRetentionScore ?? 0.82),
      winRate: Number(raw.metrics?.winRate ?? 0),
      userRating: Number(raw.userRating ?? raw.metrics?.userRating ?? 4.6),
      aspectRatio: String(raw.aspectRatio || ""),
      pacingRule: raw.pacingRule && typeof raw.pacingRule === "object" ? raw.pacingRule : null,
      musicMood,
      brollHooks,
      captionHooks,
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

    const transitionStyle = tpl.motionPreset && tpl.motionPreset.transitionStyle ? tpl.motionPreset.transitionStyle : "cut";
    const pacedCuts = applyCutPacingForTemplate(base.cuts, tpl.zoomPolicy, transitionStyle);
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
      adaptedOverlays = adaptedOverlays.map((ov, idx) =>
        ov.userLocked
          ? { ...ov }
          : {
              ...ov,
              type: tpl.preferredOverlays[idx % tpl.preferredOverlays.length],
              fullscreen: false,
              accentColor: idx % 2 === 0 ? tpl.accentColor : tpl.secondaryColor
            }
      );
    }

    const seededBroll =
      (!Array.isArray(base.brollSuggestions) || base.brollSuggestions.length === 0) &&
      Array.isArray(tpl.brollHooks) &&
      tpl.brollHooks.length > 0
        ? tpl.brollHooks.slice(0, 3).map((kw, i) => {
            const total = Math.max(2, Number(base.totalDuration) || 8);
            const s = Math.round(Math.min(total - 1.2, (i + 0.5) * (total / 4)) * 1000) / 1000;
            const e = Math.round(Math.min(total, s + 2.4) * 1000) / 1000;
            return { startSec: s, endSec: e, prompt: kw, kenBurns: "zoom_in" };
          })
        : base.brollSuggestions;

    const updatedRaw = {
      ...base,
      templateId: tpl.showBrandCorner ? "brand" : tpl.id,
      activeCloudTemplateId: tpl.isDynamic ? tpl.id : "",
      stylePreset: tpl.presetName,
      colorGrade: tpl.colorGrade || base.colorGrade || "none",
      vignette: typeof tpl.vignette === "boolean" ? tpl.vignette : Boolean(base.vignette),
      beatSync: typeof tpl.beatSync === "boolean" ? tpl.beatSync : base.beatSync !== false,
      brollSuggestions: seededBroll,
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

  /* --------------------------------------------------------------------------
     Agent 2 — Template & Asset Scout (Zero-Prompt Style Pack Scoring)
     -------------------------------------------------------------------------- */
  const PACK_SCOUT_PROFILES = {
    brand: {
      topicTags: ["brand", "finance", "product", "offer", "pr", "roi", "price", "ecommerce", "startup", "business", "tax", "saas", "sale", "deal"],
      idealWpmRange: [110, 165],
      energyPreference: "high",
      scriptSupport: ["latin", "devanagari", "mixed"]
    },
    vlog: {
      topicTags: ["vlog", "story", "travel", "lifestyle", "podcast", "day", "morning", "food", "creator", "personal", "documentary", "diary", "devotional"],
      idealWpmRange: [80, 142],
      energyPreference: "medium",
      scriptSupport: ["latin", "devanagari", "mixed"]
    },
    "2d": {
      topicTags: ["2d", "explainer", "education", "tutorial", "tips", "general", "tech", "workflow", "guide", "lesson", "howto"],
      idealWpmRange: [112, 175],
      energyPreference: "medium",
      scriptSupport: ["latin", "devanagari", "mixed"]
    },
    "3d_captions": {
      topicTags: ["hook", "viral", "motivational", "fitness", "short", "bold", "gaming", "hype", "reel", "opinion", "mindset"],
      idealWpmRange: [130, 215],
      energyPreference: "high",
      scriptSupport: ["latin", "mixed"]
    },
    "3d_graphics": {
      topicTags: ["analytics", "stats", "growth", "metric", "data", "tech", "finance", "saas", "ai", "benchmark", "comparison", "chart"],
      idealWpmRange: [115, 178],
      energyPreference: "high",
      scriptSupport: ["latin", "mixed"]
    }
  };

  function tokenizeScoutText(text) {
    return String(text || "")
      .toLowerCase()
      .split(/[^a-z0-9\u0900-\u097f]+/)
      .filter((t) => t.length >= 2);
  }

  function selectBrollHooks(listenResult, totalDuration) {
    const src = listenResult && typeof listenResult === "object" ? listenResult : {};
    const dur = Math.max(1, Number(src.totalDurationSec || totalDuration) || 10);
    const hooks = [];
    const seenPrompts = new Set();

    const pushHook = (startSec, endSec, keywordPrompt, reason) => {
      const cleanPrompt = String(keywordPrompt || "").trim().slice(0, 100);
      if (!cleanPrompt) return;
      const key = cleanPrompt.toLowerCase();
      if (seenPrompts.has(key)) return;
      seenPrompts.add(key);
      const s = Math.round(clampVal(Number(startSec) || 0, 0, Math.max(0, dur - 0.8)) * 1000) / 1000;
      const e = Math.round(clampVal(Number(endSec) || s + 2.4, s + 0.8, dur) * 1000) / 1000;
      hooks.push({
        startSec: s,
        endSec: e,
        keywordPrompt: cleanPrompt,
        reason: String(reason || "Scouted visual cutaway").slice(0, 100)
      });
    };

    if (Array.isArray(src.brollHooks)) {
      for (const h of src.brollHooks) {
        if (h && h.keywordPrompt) {
          pushHook(h.startSec, h.endSec, h.keywordPrompt, h.reason);
        }
        if (hooks.length >= 3) break;
      }
    }

    if (hooks.length < 2 && Array.isArray(src.entityTriggers)) {
      for (const ent of src.entityTriggers) {
        if (!ent || !ent.text) continue;
        const topicPrefix = src.topic && src.topic !== "general" ? `${src.topic} ` : "";
        pushHook(ent.startSec, ent.endSec, `${topicPrefix}${ent.text} close up`, `Entity cue (${ent.category || "trigger"})`);
        if (hooks.length >= 3) break;
      }
    }

    if (hooks.length === 0 && src.topic && src.topic !== "general") {
      pushHook(dur * 0.25, Math.min(dur, dur * 0.25 + 2.5), `${src.topic} modern aesthetic cutaway`, "Topic visual hook");
    }

    return hooks.slice(0, 3);
  }

  /**
   * Score a single Layer 3 Style Pack candidate against Agent 1 audio perception signals.
   */
  function scoreStylePackCandidate(tpl, listenResult, options) {
    const lr = listenResult && typeof listenResult === "object" ? listenResult : {};
    const opts = options && typeof options === "object" ? options : {};
    const familyKey = String(tpl.category || tpl.family || tpl.id || "2d").toLowerCase();
    const profile = PACK_SCOUT_PROFILES[tpl.id] || PACK_SCOUT_PROFILES[familyKey] || PACK_SCOUT_PROFILES["2d"];

    const reasons = [];
    const topic = String(lr.topic || "general").toLowerCase().trim();
    const tone = String(lr.tone || "conversational").toLowerCase().trim();
    const script = String(lr.script || "latin").toLowerCase().trim();
    const language = String(lr.language || "en").toLowerCase().trim();
    const wpm = Math.max(0, Number(lr.wordsPerMinute) || 0);
    const entities = Array.isArray(lr.entityTriggers) ? lr.entityTriggers : [];
    const spikes = Array.isArray(lr.energySpikes) ? lr.energySpikes : [];
    const speechRatio = Number(lr.audioStats?.speechRatio);

    const hayTokens = new Set(
      tokenizeScoutText(
        `${tpl.id} ${tpl.label || tpl.name || ""} ${familyKey} ${(tpl.tags || []).join(" ")} ${(profile.topicTags || []).join(" ")} ${tpl.description || ""}`
      )
    );
    const inputTokens = [
      ...new Set([
        ...tokenizeScoutText(topic),
        ...tokenizeScoutText(lr.transcript || ""),
        ...tokenizeScoutText(lr.summary || ""),
        ...entities.flatMap((e) => tokenizeScoutText(`${e.text || ""} ${e.category || ""}`))
      ])
    ];

    // 1. Topic & Entity Affinity (0..0.44)
    let topicHits = 0;
    const matchedKeywords = [];
    for (const tok of inputTokens) {
      if (hayTokens.has(tok)) {
        topicHits++;
        if (matchedKeywords.length < 3) matchedKeywords.push(tok);
      }
    }
    let topicScore = Math.min(0.28, topicHits * 0.055);
    if (topic && topic !== "general" && hayTokens.has(topic)) {
      topicScore = Math.min(0.32, topicScore + 0.1);
      reasons.push(`Topic match: ${topic}`);
    } else if (matchedKeywords.length > 0) {
      reasons.push(`Keyword match (${matchedKeywords.join(", ")})`);
    }

    const currencyOrBrandCount = entities.filter((e) => ["currency", "brand", "product"].includes(e.category)).length;
    const statCount = entities.filter((e) => ["percentage", "statistic", "currency"].includes(e.category)).length;
    if (currencyOrBrandCount > 0 && (familyKey === "brand" || hayTokens.has("brand") || hayTokens.has("finance"))) {
      topicScore = Math.min(0.44, topicScore + 0.14);
      reasons.push(`${currencyOrBrandCount} brand/₹ trigger(s)`);
    } else if (statCount >= 2 && (familyKey === "3d_graphics" || familyKey === "brand" || hayTokens.has("stats"))) {
      topicScore = Math.min(0.44, topicScore + 0.12);
      reasons.push(`${statCount} numeric/stat trigger(s)`);
    } else if (entities.length === 0 && (tone === "conversational" || tone === "calm") && familyKey === "vlog") {
      topicScore = Math.min(0.44, topicScore + 0.14);
      reasons.push("Conversational voice-first cadence");
    } else if (topic === "general" && entities.length === 0 && tpl.id === "2d") {
      topicScore = Math.min(0.44, topicScore + 0.09);
    }

    // 2. Cadence & Energy Alignment (0..0.22)
    let cadenceScore = 0.08;
    const idealWpm = Array.isArray(profile.idealWpmRange) ? profile.idealWpmRange : [105, 165];
    if (wpm > 0) {
      if (wpm >= idealWpm[0] && wpm <= idealWpm[1]) {
        cadenceScore = 0.2;
        reasons.push(`Cadence fit (${wpm} WPM)`);
      } else {
        const dist = wpm < idealWpm[0] ? idealWpm[0] - wpm : wpm - idealWpm[1];
        cadenceScore = Math.max(0.05, 0.18 - dist * 0.0025);
      }
    } else if (Number.isFinite(speechRatio)) {
      if (speechRatio >= 0.7 && profile.energyPreference === "high") cadenceScore = 0.17;
      else if (speechRatio < 0.45 && profile.energyPreference === "medium") cadenceScore = 0.16;
    }

    const totalDur = Math.max(1, Number(lr.totalDurationSec) || 10);
    const spikeRate = spikes.length / totalDur;
    if (spikeRate >= 0.45 && (tone === "high_energy" || profile.energyPreference === "high")) {
      cadenceScore = Math.min(0.22, cadenceScore + 0.04);
      if (!reasons.some((r) => r.includes("Cadence"))) reasons.push("High-energy vocal peaks");
    } else if (tone === "calm" && familyKey === "vlog") {
      cadenceScore = Math.min(0.22, cadenceScore + 0.04);
    }

    // 3. Language & Script Compatibility (0..0.14)
    let scriptScore = 0.1;
    const isDevanagari = script === "devanagari" || script === "mixed" || language === "hi" || language === "mr";
    const capTheme = tpl.captionStyle?.theme || tpl.captionOptions?.theme || "kinetic_pop";
    if (isDevanagari) {
      if (hayTokens.has("devanagari") || hayTokens.has("hindi") || hayTokens.has("indian")) {
        scriptScore = 0.14;
        reasons.push("Devanagari/Indian script support");
      } else if (capTheme === "depth_3d" && script === "devanagari") {
        scriptScore = 0.05;
      } else {
        scriptScore = 0.12;
      }
    } else if ((profile.scriptSupport || ["latin"]).includes(script)) {
      scriptScore = 0.13;
    }

    // 4. Historical Win-Rate & Aspect Ratio (0..0.18)
    let winScore = 0.08;
    const exportsCnt = Math.max(0, Number(tpl.exportsCount || tpl.exportsCompleted) || 0);
    const keepRatio = clampVal(Number(tpl.keptWithoutEditRatio ?? tpl.keepRate ?? 0.85), 0, 1);
    const retentionAvg = clampVal(Number(tpl.avgRetentionScore ?? 0.82), 0, 1);
    const rating = clampVal(Number(tpl.userRating ?? 4.5), 1, 5);
    if (tpl.isDynamic) {
      const expFactor = Math.min(1, Math.log2(exportsCnt + 2) / 5);
      winScore = 0.03 + expFactor * 0.035 + keepRatio * 0.045 + retentionAvg * 0.025 + (rating / 5) * 0.025;
      if (exportsCnt >= 3 && keepRatio >= 0.8) {
        reasons.push(`High keep-rate (${Math.round(keepRatio * 100)}%)`);
      }
    }
    const aspectRatio = String(opts.aspectRatio || "9:16");
    if (tpl.aspectRatio && tpl.aspectRatio === aspectRatio) {
      winScore = Math.min(0.18, winScore + 0.03);
    } else if (!tpl.aspectRatio) {
      winScore = Math.min(0.18, winScore + 0.015);
    }

    // 5. Optional Creator Brand Kit Affinity (0..0.04)
    let brandKitScore = 0;
    const brandKit = opts.brandKit && typeof opts.brandKit === "object" ? opts.brandKit : null;
    if (brandKit) {
      if (brandKit.preferredTemplateId && brandKit.preferredTemplateId === tpl.id) {
        brandKitScore = 0.04;
        reasons.push("Matches Creator Brand Kit");
      } else if (brandKit.preferredCategory && brandKit.preferredCategory === familyKey) {
        brandKitScore = 0.025;
      }
    }

    const rawTotal = topicScore + cadenceScore + scriptScore + winScore + brandKitScore;
    const confidence = Math.round(clampVal(rawTotal, 0, 0.99) * 100) / 100;

    return {
      id: tpl.id,
      label: tpl.label || tpl.name || tpl.id,
      category: familyKey,
      source: tpl.isDynamic ? "edit_templates" : "built_in",
      template: tpl,
      confidence,
      score: confidence,
      breakdown: {
        topic: Math.round(topicScore * 1000) / 1000,
        cadence: Math.round(cadenceScore * 1000) / 1000,
        script: Math.round(scriptScore * 1000) / 1000,
        winRate: Math.round(winScore * 1000) / 1000,
        brandKit: Math.round(brandKitScore * 1000) / 1000
      },
      reasons: reasons.length ? reasons.slice(0, 4) : ["Balanced default visual rhythm"]
    };
  }

  /**
   * Agent 2: Score all built-in + Firestore `edit_templates` Style Packs against Agent 1 perception
   * output and select the highest-scoring pack + curated B-roll hooks.
   */
  function scoreAndSelectStylePack(listenResult, options) {
    const opts = options && typeof options === "object" ? options : {};
    const threshold = Number.isFinite(Number(opts.confidenceThreshold))
      ? clampVal(Number(opts.confidenceThreshold), 0.1, 0.95)
      : 0.48;

    const dynamicList = Array.isArray(opts.extraTemplates)
      ? opts.extraTemplates.map((t) => (t && t.isDynamic ? t : normalizeDynamicTemplate(t))).filter(Boolean)
      : [];
    const seenIds = new Set();
    const candidates = [];
    for (const tpl of [...dynamicList, ...listDynamicTemplates(), ...listTemplates()]) {
      if (!tpl || !tpl.id || seenIds.has(tpl.id) || tpl.status === "draft") continue;
      seenIds.add(tpl.id);
      candidates.push(tpl);
    }

    const scored = candidates.map((tpl) => scoreStylePackCandidate(tpl, listenResult, opts));
    scored.sort((a, b) => b.confidence - a.confidence);

    const best = scored[0] || {
      id: "2d",
      label: "2D Motion",
      category: "2d",
      source: "built_in",
      template: getTemplate("2d"),
      confidence: 0.5,
      score: 0.5,
      reasons: ["Default 2D motion fallback"]
    };

    const brollHooks = selectBrollHooks(listenResult);

    return {
      agent: "agent-2-template-scout",
      selectedTemplateId: best.id,
      selectedTemplate: best.template,
      confidence: best.confidence,
      confidenceThreshold: threshold,
      needsSynthesis: best.confidence < threshold,
      source: best.source,
      reasons: best.reasons,
      rankedCandidates: scored.slice(0, 5).map((item) => ({
        id: item.id,
        label: item.label,
        category: item.category,
        source: item.source,
        confidence: item.confidence,
        reasons: item.reasons
      })),
      brollHooks
    };
  }

  /* --------------------------------------------------------------------------
     Agent 3 — Dynamic Style-Pack Synthesizer Client Helpers (< 15 KB Layer 3)
     -------------------------------------------------------------------------- */
  function buildSynthesizeStylePackPayload(listenResult, scoutReport, options) {
    const lr = listenResult && typeof listenResult === "object" ? listenResult : {};
    const sr = scoutReport && typeof scoutReport === "object" ? scoutReport : {};
    const opts = options && typeof options === "object" ? options : {};
    return {
      mode: "synthesize-style-pack",
      aspectRatio: String(opts.aspectRatio || "9:16"),
      styleNotes: String(opts.styleNotes || "").slice(0, 300),
      existingCandidates: Array.isArray(sr.rankedCandidates)
        ? sr.rankedCandidates.slice(0, 5).map((c) => c.id)
        : [],
      listenAnalysis: {
        topic: String(lr.topic || "general").slice(0, 48),
        tone: String(lr.tone || "conversational").slice(0, 32),
        script: String(lr.script || "latin").slice(0, 24),
        language: String(lr.language || "en").slice(0, 24),
        wordsPerMinute: Math.max(0, Number(lr.wordsPerMinute) || 0),
        summary: String(lr.summary || "").slice(0, 240),
        transcript: String(lr.transcript || "").slice(0, 800),
        entityTriggers: Array.isArray(lr.entityTriggers) ? lr.entityTriggers.slice(0, 8) : [],
        brollHooks: Array.isArray(sr.brollHooks)
          ? sr.brollHooks.slice(0, 4)
          : Array.isArray(lr.brollHooks)
          ? lr.brollHooks.slice(0, 4)
          : []
      }
    };
  }

  function buildFallbackSynthesizedPack(listenResult, options) {
    const lr = listenResult && typeof listenResult === "object" ? listenResult : {};
    const opts = options && typeof options === "object" ? options : {};
    const topic = String(lr.topic || "general").toLowerCase().trim() || "general";
    const tone = String(lr.tone || "conversational").toLowerCase().trim();
    const script = String(lr.script || "latin").toLowerCase().trim();
    const wpm = Math.max(0, Number(lr.wordsPerMinute) || 120);
    const entities = Array.isArray(lr.entityTriggers) ? lr.entityTriggers : [];
    const isDevanagari = script === "devanagari" || script === "mixed";
    const isHighEnergy = tone === "high_energy" || tone === "dramatic" || wpm >= 145;
    const hasStats = entities.some((e) => ["currency", "percentage", "statistic"].includes(e?.category));

    let category = "2d";
    let theme = "kinetic_pop";
    let colorGrade = "clean_studio";
    let vignette = false;
    let preferredOverlays = ["callout_2d", "headline_wall"];
    let transitionStyle = "cut";
    let zoomPolicy = "rhythmic";
    let bpmMin = 108;
    let bpmMax = 124;
    let mood = "modern-clean";
    let energy = "medium";
    let palette = { primary: "#38d6c4", secondary: "#f5a524", surface: "#0b1426", text: "#eef4fc" };

    if (topic === "gaming" || topic === "fitness" || isHighEnergy) {
      category = isDevanagari ? "2d" : "3d_captions";
      theme = isDevanagari ? "kinetic_pop" : "depth_3d";
      colorGrade = "punchy_brand";
      preferredOverlays = ["plate_3d", "callout_2d"];
      transitionStyle = topic === "gaming" ? "glitch" : "whip_pan";
      zoomPolicy = "emphasis";
      bpmMin = 124;
      bpmMax = 138;
      mood = "phonk-energy";
      energy = "high";
      palette = { primary: "#38d6c4", secondary: "#ff4d8d", surface: "#0a0f1f", text: "#f8fafc" };
    } else if (topic === "devotional" || tone === "calm") {
      category = "vlog";
      theme = "vlog_natural";
      colorGrade = "warm_vlog";
      vignette = true;
      preferredOverlays = ["callout_2d", "headline_wall"];
      transitionStyle = "dissolve";
      zoomPolicy = "conversational";
      bpmMin = 84;
      bpmMax = 100;
      mood = "ambient-warm";
      energy = "low";
      palette = { primary: "#f5a524", secondary: "#fbbf24", surface: "#171109", text: "#fef3c7" };
    } else if (topic === "documentary") {
      category = "vlog";
      theme = "brand_clean";
      colorGrade = "cinema_teal";
      vignette = true;
      preferredOverlays = ["callout_2d", "glass_card"];
      transitionStyle = "dissolve";
      zoomPolicy = "conversational";
      bpmMin = 92;
      bpmMax = 108;
      mood = "cinematic-underscore";
      energy = "medium";
      palette = { primary: "#38d6c4", secondary: "#f5a524", surface: "#09111e", text: "#e2e8f0" };
    } else if (hasStats || topic === "finance" || topic === "brand") {
      category = "brand";
      theme = "brand_clean";
      colorGrade = "punchy_brand";
      preferredOverlays = ["brand_pr_badge", "number_counter", "glass_card"];
      transitionStyle = "whip_pan";
      zoomPolicy = "hook_and_climax";
      bpmMin = 112;
      bpmMax = 126;
      mood = "upbeat-corporate";
      energy = "high";
      palette = { primary: "#f5a524", secondary: "#38d6c4", surface: "#0b1426", text: "#eef4fc" };
    }

    const labelTopic = topic === "general" ? "Dynamic" : topic.charAt(0).toUpperCase() + topic.slice(1);
    const rawHooks = Array.isArray(lr.brollHooks) ? lr.brollHooks : [];
    const brollHooks = rawHooks
      .map((h) => (typeof h === "string" ? h : h?.keywordPrompt || ""))
      .filter(Boolean)
      .slice(0, 3);
    if (brollHooks.length === 0) {
      brollHooks.push(`${topic === "general" ? "creator studio" : topic} aesthetic cutaway`);
    }

    const captionHooks = entities
      .map((e) => String(e?.text || "").trim())
      .filter(Boolean)
      .slice(0, 3);
    if (captionHooks.length === 0) captionHooks.push("KEY HOOK", "WATCH CLOSELY");

    return {
      id: `agent3-${topic}-${tone}`.replace(/[^a-z0-9-]+/g, "-").slice(0, 40),
      name: `${labelTopic} Auto Style`,
      category,
      description: `Agent 3 synthesized Layer 3 Style Pack for ${topic} (${tone}, ${wpm || 120} WPM).`,
      tags: [topic, tone, script, opts.aspectRatio === "16:9" ? "widescreen" : "reels", "synthesized"],
      palette,
      captionStyle: {
        theme,
        yPct: isDevanagari ? 80 : 76,
        scale: isDevanagari ? 0.98 : 1.02,
        depth3d: theme === "depth_3d",
        uppercase: !isDevanagari
      },
      motionPreset: {
        preferredOverlays,
        zoomPolicy,
        cubicBezier: isHighEnergy ? [0.16, 1, 0.3, 1] : [0.22, 1, 0.36, 1],
        exitBezier: [0.4, 0, 0.2, 1],
        transitionStyle,
        showBrandCorner: category === "brand",
        cornerLabel: labelTopic.toUpperCase().slice(0, 18),
        defaultOverlayTitle: `${labelTopic.toUpperCase()} SPOTLIGHT`,
        defaultOverlaySubtitle: "Agent 3 Dynamic Style Pack",
        allowFullscreen: false
      },
      colorGrade,
      vignette,
      pacingRule: {
        avgCutSec: isHighEnergy ? 2.2 : 3.2,
        cutStyle: isHighEnergy ? "Fast Hook + Beat Cuts" : "Speech-Synced Continuity Cuts",
        introHookSec: isHighEnergy ? 2.0 : 2.6
      },
      musicMood: {
        mood,
        bpmMin,
        bpmMax,
        targetBpm: Math.round((bpmMin + bpmMax) / 2),
        proceduralPreset: mood,
        energy
      },
      brollHooks,
      captionHooks,
      source: "auto-director",
      synthesizedBy: "agent-3-synthesizer",
      status: "active",
      aspectRatio: String(opts.aspectRatio || "9:16"),
      prompt: `Apply ${labelTopic} Auto Style: ${colorGrade} LUT${vignette ? " + subtle vignette" : ""}, ${theme} captions, ${transitionStyle} transitions, and transparent ${preferredOverlays.join("/")} overlays.`
    };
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
    applyTemplateToEdl,
    scoreStylePackCandidate,
    selectBrollHooks,
    scoreAndSelectStylePack,
    validateStylePackSize,
    buildSynthesizeStylePackPayload,
    buildFallbackSynthesizedPack
  };
})(window);
