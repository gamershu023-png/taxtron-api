/* ============================================================================
   Belvoid (belvoid.com) · Taxtron — Mathematical Sri Yantra Sacred Geometry Engine
   ----------------------------------------------------------------------------
   High-precision procedural SVG sacred geometry centerpiece:
   - Central Bindu point with soft breathing aura
   - 9 interlocking triangles (4 upward Shiva in #38d6c4 teal, 5 downward Shakti
     in #f4c96b warm gold) forming the 43 inner Navayoni Chakra facets
   - 8-petal inner lotus (Ashtadala) & 16-petal outer lotus (Shodashadala)
     with ultra-slow counter-rotation (0.08 deg/s)
   - 3-tiered Mekhala rings & 3-tiered Bhupura square sanctuary gate
   - Outward radial stroke-dashoffset assembly (~1.6s cubic-bezier easing)
   - Subtle pointer-driven 3D perspective tilt (rotateX/rotateY capped at ±5deg)
   - Scroll-linked gentle expansion & parallax
   - Full `prefers-reduced-motion` compliance & visibility-aware animation loop
   ============================================================================ */

const SVG_NS = "http://www.w3.org/2000/svg";
const CX = 500;
const CY = 500;
const NAVAYONI_R = 220;

// Classical asymmetric 9-triangle Sri Yantra normalized to unit circle (R = 1, +y up)
// 4 Upward Shiva triangles + 5 Downward Shakti triangles enclosing the Bindu at (0, 0)
const SHIVA_TRIANGLES = [
  // Ordered innermost -> outermost so radial assembly radiates from the Bindu
  { id: "U4", apexY: 0.405, baseY: -0.175, halfW: 0.3752, tier: 1 },
  { id: "U3", apexY: 0.615, baseY: -0.355, halfW: 0.4607, tier: 2 },
  { id: "U2", apexY: 0.775, baseY: -0.775, halfW: 0.6320, tier: 3 },
  { id: "U1", apexY: 1.000, baseY: -0.575, halfW: 0.8182, tier: 4 }
];

const SHAKTI_TRIANGLES = [
  // Ordered innermost -> outermost
  { id: "D5", apexY: -0.175, baseY: 0.088, halfW: 0.2048, tier: 0 },
  { id: "D4", apexY: -0.355, baseY: 0.225, halfW: 0.3927, tier: 1 },
  { id: "D3", apexY: -0.575, baseY: 0.405, halfW: 0.4811, tier: 2 },
  { id: "D2", apexY: -0.775, baseY: 0.775, halfW: 0.6320, tier: 3 },
  { id: "D1", apexY: -1.000, baseY: 0.615, halfW: 0.7885, tier: 4 }
];

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) {
      el.setAttribute(k, String(v));
    }
  }
  return el;
}

function fmt(n) {
  return Number(n).toFixed(2);
}

/**
 * Convert normalized Cartesian coords (x right, y up) to SVG 1000x1000 space.
 */
function toSvg(x, y, radius = NAVAYONI_R) {
  return [CX + x * radius, CY - y * radius];
}

/**
 * Build a closed SVG path for one triangle from normalized definition.
 */
function buildTrianglePath(tri) {
  const [ax, ay] = toSvg(0, tri.apexY);
  const [lx, ly] = toSvg(-tri.halfW, tri.baseY);
  const [rx, ry] = toSvg(tri.halfW, tri.baseY);
  return `M ${fmt(ax)} ${fmt(ay)} L ${fmt(rx)} ${fmt(ry)} L ${fmt(lx)} ${fmt(ly)} Z`;
}

/**
 * Build sculpted pointed lotus petals around (CX, CY) with optional inner vein lines.
 */
function buildLotusPaths(count, rIn, rOut, shoulderRatio = 0.62, bulgeFactor = 0.86) {
  const step = (Math.PI * 2) / count;
  const half = step * 0.495;
  const petals = [];
  const veins = [];

  for (let i = 0; i < count; i++) {
    const a = -Math.PI / 2 + i * step;
    const aL = a - half;
    const aR = a + half;

    const x0 = CX + rIn * Math.cos(aL);
    const y0 = CY + rIn * Math.sin(aL);
    const xTip = CX + rOut * Math.cos(a);
    const yTip = CY + rOut * Math.sin(a);
    const x1 = CX + rIn * Math.cos(aR);
    const y1 = CY + rIn * Math.sin(aR);

    const rMid = rIn + (rOut - rIn) * shoulderRatio;
    const rNeck = rIn + (rOut - rIn) * 0.84;

    const c1Lx = CX + rMid * Math.cos(a - half * bulgeFactor);
    const c1Ly = CY + rMid * Math.sin(a - half * bulgeFactor);
    const c2Lx = CX + rNeck * Math.cos(a - half * 0.24);
    const c2Ly = CY + rNeck * Math.sin(a - half * 0.24);

    const c1Rx = CX + rNeck * Math.cos(a + half * 0.24);
    const c1Ry = CY + rNeck * Math.sin(a + half * 0.24);
    const c2Rx = CX + rMid * Math.cos(a + half * bulgeFactor);
    const c2Ry = CY + rMid * Math.sin(a + half * bulgeFactor);

    petals.push(
      `M ${fmt(x0)} ${fmt(y0)} ` +
      `C ${fmt(c1Lx)} ${fmt(c1Ly)}, ${fmt(c2Lx)} ${fmt(c2Ly)}, ${fmt(xTip)} ${fmt(yTip)} ` +
      `C ${fmt(c1Rx)} ${fmt(c1Ry)}, ${fmt(c2Rx)} ${fmt(c2Ry)}, ${fmt(x1)} ${fmt(y1)}`
    );

    // Subtle interior axial petal vein
    const rVeinStart = rIn + (rOut - rIn) * 0.16;
    const rVeinEnd = rOut - (rOut - rIn) * 0.18;
    veins.push(
      `M ${fmt(CX + rVeinStart * Math.cos(a))} ${fmt(CY + rVeinStart * Math.sin(a))} ` +
      `L ${fmt(CX + rVeinEnd * Math.cos(a))} ${fmt(CY + rVeinEnd * Math.sin(a))}`
    );
  }

  return { petals, veins };
}

/**
 * Build a closed continuous 24-vertex Bhupura (square sanctuary with 4 cardinal T-gates).
 * @param {number} S  Half-side of main square
 * @param {number} G1 Half-width of gate neck
 * @param {number} G2 Half-width of outer T-bar lintel
 * @param {number} D1 Depth of neck protrusion
 * @param {number} D2 Total depth of gate protrusion from square edge
 */
function buildBhupuraPath(S, G1, G2, D1, D2) {
  const pts = [
    // Top edge + North sanctuary gate
    [-S, -S],
    [-G1, -S],
    [-G1, -S - D1],
    [-G2, -S - D1],
    [-G2, -S - D2],
    [G2, -S - D2],
    [G2, -S - D1],
    [G1, -S - D1],
    [G1, -S],
    [S, -S],

    // Right edge + East sanctuary gate
    [S, -G1],
    [S + D1, -G1],
    [S + D1, -G2],
    [S + D2, -G2],
    [S + D2, G2],
    [S + D1, G2],
    [S + D1, G1],
    [S, G1],
    [S, S],

    // Bottom edge + South sanctuary gate
    [G1, S],
    [G1, S + D1],
    [G2, S + D1],
    [G2, S + D2],
    [-G2, S + D2],
    [-G2, S + D1],
    [-G1, S + D1],
    [-G1, S],
    [-S, S],

    // Left edge + West sanctuary gate
    [-S, G1],
    [-S - D1, G1],
    [-S - D1, G2],
    [-S - D2, G2],
    [-S - D2, -G2],
    [-S - D1, -G2],
    [-S - D1, -G1],
    [-S, -G1]
  ];

  return (
    pts
      .map(([x, y], idx) => `${idx === 0 ? "M" : "L"} ${fmt(CX + x)} ${fmt(CY + y)}`)
      .join(" ") + " Z"
  );
}

/**
 * Prepare an SVG geometry element for smooth stroke-dashoffset radial draw-in.
 */
function prepStrokeReveal(el, delayMs, durationMs) {
  let len = 0;
  try {
    len = typeof el.getTotalLength === "function" ? el.getTotalLength() : 0;
  } catch {
    len = 0;
  }
  if (!len || !Number.isFinite(len)) return;

  el.style.strokeDasharray = `${len.toFixed(2)} ${(len + 2).toFixed(2)}`;
  el.style.strokeDashoffset = `${len.toFixed(2)}`;
  el.dataset.syDelay = String(delayMs);
  el.dataset.syDuration = String(durationMs);
  el.dataset.syLen = len.toFixed(2);
}

/**
 * Mount the interactive Sri Yantra backdrop inside `container`.
 *
 * @param {HTMLElement|string} containerOrSelector
 * @param {object} [options]
 * @param {"hero"|"studio"|"profile"} [options.preset="hero"]
 * @param {number} [options.maxTiltDeg=5]
 * @param {boolean} [options.enableScroll=true]
 * @param {boolean} [options.enableTilt=true]
 * @param {number} [options.rotationDegPerSec=0.08]
 * @returns {{ destroy: () => void }}
 */
export function mountSriYantra(containerOrSelector, options = {}) {
  const container =
    typeof containerOrSelector === "string"
      ? document.querySelector(containerOrSelector)
      : containerOrSelector;

  if (!container) {
    return { destroy() {} };
  }

  const preset = options.preset || "hero";
  const maxTiltDeg = Math.min(5, Math.max(0, Number(options.maxTiltDeg ?? 5)));
  const enableScroll = options.enableScroll !== false;
  const enableTilt = options.enableTilt !== false;
  const rotSpeed = Number(options.rotationDegPerSec ?? 0.08);

  const prefersReduced = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Clean existing mount if re-initialized
  container.innerHTML = "";

  const uid = `sy_${Math.random().toString(36).slice(2, 8)}`;

  // 3D perspective stage wrapper
  const stage = document.createElement("div");
  stage.className = `sy-stage sy-preset-${preset}`;
  stage.setAttribute("aria-hidden", "true");

  const svg = svgEl("svg", {
    viewBox: "0 0 1000 1000",
    class: "sy-svg",
    role: "presentation",
    "aria-hidden": "true",
    focusable: "false"
  });

  // <defs> — Luminous Bindu aura gradients & hairline glow filter
  const defs = svgEl("defs");

  const binduAura = svgEl("radialGradient", {
    id: `${uid}_binduAura`,
    cx: "50%",
    cy: "50%",
    r: "50%"
  });
  binduAura.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#f4c96b", "stop-opacity": "0.52" }));
  binduAura.appendChild(svgEl("stop", { offset: "24%", "stop-color": "#38d6c4", "stop-opacity": "0.24" }));
  binduAura.appendChild(svgEl("stop", { offset: "62%", "stop-color": "#38d6c4", "stop-opacity": "0.05" }));
  binduAura.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#060b12", "stop-opacity": "0" }));
  defs.appendChild(binduAura);

  const cosmicHalo = svgEl("radialGradient", {
    id: `${uid}_cosmicHalo`,
    cx: "50%",
    cy: "50%",
    r: "50%"
  });
  cosmicHalo.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#38d6c4", "stop-opacity": "0.09" }));
  cosmicHalo.appendChild(svgEl("stop", { offset: "45%", "stop-color": "#0f2938", "stop-opacity": "0.06" }));
  cosmicHalo.appendChild(svgEl("stop", { offset: "78%", "stop-color": "#f4c96b", "stop-opacity": "0.03" }));
  cosmicHalo.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#060b12", "stop-opacity": "0" }));
  defs.appendChild(cosmicHalo);

  const glowFilter = svgEl("filter", {
    id: `${uid}_softGlow`,
    x: "-25%",
    y: "-25%",
    width: "150%",
    height: "150%"
  });
  glowFilter.appendChild(svgEl("feGaussianBlur", { stdDeviation: "2.4", result: "blur" }));
  const feMerge = svgEl("feMerge");
  feMerge.appendChild(svgEl("feMergeNode", { in: "blur" }));
  feMerge.appendChild(svgEl("feMergeNode", { in: "SourceGraphic" }));
  glowFilter.appendChild(feMerge);
  defs.appendChild(glowFilter);

  svg.appendChild(defs);

  // Subtle ambient radial depth field
  svg.appendChild(
    svgEl("circle", {
      cx: CX,
      cy: CY,
      r: 485,
      fill: `url(#${uid}_cosmicHalo)`
    })
  );

  // Fine architectural cardinal axis hairlines (extremely subtle)
  const axisGroup = svgEl("g", {
    class: "sy-layer-axes",
    stroke: "rgba(56, 214, 196, 0.12)",
    "stroke-width": "0.55",
    "stroke-dasharray": "3 7",
    fill: "none"
  });
  axisGroup.appendChild(svgEl("line", { x1: CX, y1: 30, x2: CX, y2: 970 }));
  axisGroup.appendChild(svgEl("line", { x1: 30, y1: CY, x2: 970, y2: CY }));
  svg.appendChild(axisGroup);

  const revealTargets = [];

  // --------------------------------------------------------------------------
  // LAYER 4 (Draws 940ms -> 1600ms): 3-Tiered Bhupura Square Sanctuary Gate
  // --------------------------------------------------------------------------
  const bhupuraGroup = svgEl("g", {
    class: "sy-layer-bhupura",
    fill: "none",
    "stroke-linejoin": "miter",
    "stroke-linecap": "square"
  });

  const bhupuraTiers = [
    { S: 382, G1: 34, G2: 72, D1: 20, D2: 40, stroke: "rgba(56, 214, 196, 0.34)", width: 0.85, delay: 940, dur: 560 },
    { S: 396, G1: 46, G2: 86, D1: 20, D2: 40, stroke: "rgba(244, 201, 107, 0.30)", width: 0.78, delay: 1030, dur: 540 },
    { S: 410, G1: 58, G2: 100, D1: 20, D2: 40, stroke: "rgba(56, 214, 196, 0.24)", width: 0.95, delay: 1120, dur: 480 }
  ];

  for (const t of bhupuraTiers) {
    const p = svgEl("path", {
      d: buildBhupuraPath(t.S, t.G1, t.G2, t.D1, t.D2),
      stroke: t.stroke,
      "stroke-width": t.width
    });
    bhupuraGroup.appendChild(p);
    revealTargets.push({ el: p, delay: t.delay, dur: t.dur });
  }

  // Subtle architectural corner dots on Bhupura
  const cornerDist = 410;
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    bhupuraGroup.appendChild(
      svgEl("circle", {
        cx: CX + sx * cornerDist,
        cy: CY + sy * cornerDist,
        r: 2.1,
        fill: "#f4c96b",
        opacity: "0.55",
        class: "sy-fade-dot",
        "data-sy-fade-delay": "1380"
      })
    );
  }
  svg.appendChild(bhupuraGroup);

  // --------------------------------------------------------------------------
  // LAYER 3B (Draws 820ms -> 1360ms): 3-Tiered Mekhala Concentric Rings
  // --------------------------------------------------------------------------
  const mekhalaGroup = svgEl("g", { class: "sy-layer-mekhala", fill: "none" });
  const mekhalaRings = [
    { r: 332, stroke: "rgba(56, 214, 196, 0.32)", width: 0.85, delay: 820, dur: 480 },
    { r: 342, stroke: "rgba(244, 201, 107, 0.28)", width: 0.72, delay: 870, dur: 470 },
    { r: 353, stroke: "rgba(56, 214, 196, 0.22)", width: 0.72, delay: 920, dur: 460 }
  ];
  for (const ring of mekhalaRings) {
    const c = svgEl("circle", {
      cx: CX,
      cy: CY,
      r: ring.r,
      stroke: ring.stroke,
      "stroke-width": ring.width
    });
    mekhalaGroup.appendChild(c);
    revealTargets.push({ el: c, delay: ring.delay, dur: ring.dur });
  }
  svg.appendChild(mekhalaGroup);

  // --------------------------------------------------------------------------
  // LAYER 3 (Draws 660ms -> 1260ms): 16-Petal Outer Lotus (Counter-Clockwise)
  // --------------------------------------------------------------------------
  const outerLotusGroup = svgEl("g", {
    class: "sy-layer-lotus-outer",
    fill: "none"
  });

  const outerLotus = buildLotusPaths(16, 277, 329, 0.58, 0.88);
  outerLotus.petals.forEach((d, i) => {
    const petal = svgEl("path", {
      d,
      stroke: i % 2 === 0 ? "rgba(56, 214, 196, 0.44)" : "rgba(244, 201, 107, 0.34)",
      "stroke-width": "0.9",
      fill: "rgba(56, 214, 196, 0.015)"
    });
    outerLotusGroup.appendChild(petal);
    revealTargets.push({ el: petal, delay: 660 + i * 18, dur: 420 });
  });
  outerLotus.veins.forEach((d, i) => {
    const vein = svgEl("path", {
      d,
      stroke: "rgba(244, 201, 107, 0.20)",
      "stroke-width": "0.55"
    });
    outerLotusGroup.appendChild(vein);
    revealTargets.push({ el: vein, delay: 780 + i * 14, dur: 300 });
  });
  svg.appendChild(outerLotusGroup);

  // Ring separating 8-petal and 16-petal lotuses
  const midRing = svgEl("circle", {
    cx: CX,
    cy: CY,
    r: 277,
    fill: "none",
    stroke: "rgba(244, 201, 107, 0.38)",
    "stroke-width": "0.9"
  });
  svg.appendChild(midRing);
  revealTargets.push({ el: midRing, delay: 600, dur: 480 });

  // --------------------------------------------------------------------------
  // LAYER 2 (Draws 480ms -> 1040ms): 8-Petal Inner Lotus (Clockwise)
  // --------------------------------------------------------------------------
  const innerLotusGroup = svgEl("g", {
    class: "sy-layer-lotus-inner",
    fill: "none"
  });

  const innerLotus = buildLotusPaths(8, 224, 276, 0.56, 0.85);
  innerLotus.petals.forEach((d, i) => {
    const petal = svgEl("path", {
      d,
      stroke: i % 2 === 0 ? "rgba(244, 201, 107, 0.50)" : "rgba(56, 214, 196, 0.48)",
      "stroke-width": "1.0",
      fill: "rgba(244, 201, 107, 0.014)"
    });
    innerLotusGroup.appendChild(petal);
    revealTargets.push({ el: petal, delay: 480 + i * 28, dur: 420 });
  });
  innerLotus.veins.forEach((d, i) => {
    const vein = svgEl("path", {
      d,
      stroke: "rgba(56, 214, 196, 0.25)",
      "stroke-width": "0.6"
    });
    innerLotusGroup.appendChild(vein);
    revealTargets.push({ el: vein, delay: 580 + i * 22, dur: 300 });
  });
  svg.appendChild(innerLotusGroup);

  // Inner circle enclosing the 9 interlocking triangles
  const innerCircle = svgEl("circle", {
    cx: CX,
    cy: CY,
    r: 222,
    fill: "none",
    stroke: "rgba(56, 214, 196, 0.48)",
    "stroke-width": "1.0"
  });
  svg.appendChild(innerCircle);
  revealTargets.push({ el: innerCircle, delay: 420, dur: 460 });

  // --------------------------------------------------------------------------
  // LAYER 1 (Draws 120ms -> 760ms): 9 Interlocking Triangles (Navayoni Chakra)
  //   - 4 Upward Shiva triangles (#38d6c4 teal)
  //   - 5 Downward Shakti triangles (#f4c96b warm gold)
  // --------------------------------------------------------------------------
  const trianglesGroup = svgEl("g", {
    class: "sy-layer-triangles",
    fill: "none",
    "stroke-linejoin": "miter",
    "stroke-miterlimit": "4"
  });

  // Downward Shakti (5)
  SHAKTI_TRIANGLES.forEach((tri) => {
    const isCore = tri.id === "D5";
    const path = svgEl("path", {
      d: buildTrianglePath(tri),
      stroke: isCore ? "rgba(244, 201, 107, 0.88)" : "rgba(244, 201, 107, 0.56)",
      "stroke-width": isCore ? "1.25" : "1.0",
      fill: isCore ? "rgba(244, 201, 107, 0.03)" : "none"
    });
    trianglesGroup.appendChild(path);
    revealTargets.push({ el: path, delay: 110 + tri.tier * 85, dur: 420 });
  });

  // Upward Shiva (4)
  SHIVA_TRIANGLES.forEach((tri) => {
    const path = svgEl("path", {
      d: buildTrianglePath(tri),
      stroke: tri.tier === 1 ? "rgba(56, 214, 196, 0.82)" : "rgba(56, 214, 196, 0.62)",
      "stroke-width": tri.tier === 4 ? "1.12" : "1.0",
      fill: "none"
    });
    trianglesGroup.appendChild(path);
    revealTargets.push({ el: path, delay: 155 + tri.tier * 85, dur: 420 });
  });

  // Delicate luminous apex anchor dots on U1 and D1
  const [u1x, u1y] = toSvg(0, 1.0);
  const [d1x, d1y] = toSvg(0, -1.0);
  [
    [u1x, u1y, "#38d6c4"],
    [d1x, d1y, "#f4c96b"]
  ].forEach(([px, py, fill]) => {
    trianglesGroup.appendChild(
      svgEl("circle", {
        cx: fmt(px),
        cy: fmt(py),
        r: 2.3,
        fill,
        opacity: "0.8",
        class: "sy-fade-dot",
        "data-sy-fade-delay": "760"
      })
    );
  });

  svg.appendChild(trianglesGroup);

  // --------------------------------------------------------------------------
  // LAYER 0 (Draws 0ms): Central Bindu + Soft Breathing Aura
  // --------------------------------------------------------------------------
  const binduGroup = svgEl("g", { class: "sy-layer-bindu" });

  const binduGlow = svgEl("circle", {
    cx: CX,
    cy: CY,
    r: 68,
    fill: `url(#${uid}_binduAura)`,
    class: "sy-bindu-aura"
  });
  binduGroup.appendChild(binduGlow);

  const binduHaloRing = svgEl("circle", {
    cx: CX,
    cy: CY,
    r: 9.5,
    fill: "none",
    stroke: "rgba(244, 201, 107, 0.55)",
    "stroke-width": "0.75",
    class: "sy-bindu-ring"
  });
  binduGroup.appendChild(binduHaloRing);

  const binduDot = svgEl("circle", {
    cx: CX,
    cy: CY,
    r: 2.8,
    fill: "#f4c96b",
    filter: `url(#${uid}_softGlow)`,
    class: "sy-bindu-core"
  });
  binduGroup.appendChild(binduDot);

  svg.appendChild(binduGroup);

  stage.appendChild(svg);
  container.appendChild(stage);

  // Prepare progressive stroke-dashoffset assembly (skipped when reduced motion is enabled)
  const fadeDots = Array.from(svg.querySelectorAll(".sy-fade-dot"));
  if (!prefersReduced) {
    revealTargets.forEach(({ el, delay, dur }) => {
      prepStrokeReveal(el, delay, dur);
    });
    fadeDots.forEach((dot) => {
      dot.style.opacity = "0";
      dot.style.transition = "opacity 480ms cubic-bezier(0.22, 1, 0.36, 1)";
    });

    // Trigger outward radial assembly on next animation frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        revealTargets.forEach(({ el }) => {
          const delay = el.dataset.syDelay || "0";
          const dur = el.dataset.syDuration || "500";
          el.style.transition = `stroke-dashoffset ${dur}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`;
          el.style.strokeDashoffset = "0";
        });
        fadeDots.forEach((dot) => {
          const d = dot.getAttribute("data-sy-fade-delay") || "900";
          dot.style.transitionDelay = `${d}ms`;
          dot.style.opacity = "0.72";
        });
      });
    });
  } else {
    stage.classList.add("is-reduced-motion");
  }

  // Interactive motion loop:
  // - Ultra-slow counter-rotating lotus rings (0.08 deg/s)
  // - Subtle mouse-tilt 3D perspective (±5deg max)
  // - Scroll-linked gentle expansion & parallax
  let rafId = null;
  let lastTs = 0;
  let angleInner = 0;
  let angleOuter = 0;
  let targetRx = 0;
  let targetRy = 0;
  let curRx = 0;
  let curRy = 0;
  let scrollProgress = 0;
  let isVisible = true;
  let destroyed = false;

  const updateScrollProgress = () => {
    if (!enableScroll || prefersReduced) return;
    const vh = Math.max(window.innerHeight || 800, 1);
    const y = window.scrollY || window.pageYOffset || 0;
    scrollProgress = Math.max(0, Math.min(1.5, y / (vh * 1.15)));
  };

  const onPointerMove = (e) => {
    if (!enableTilt || prefersReduced || window.innerWidth < 768) return;
    const vw = Math.max(window.innerWidth || 1280, 1);
    const vh = Math.max(window.innerHeight || 800, 1);
    const nx = (e.clientX / vw - 0.5) * 2; // -1 .. +1
    const ny = (e.clientY / vh - 0.5) * 2; // -1 .. +1
    targetRy = Math.max(-maxTiltDeg, Math.min(maxTiltDeg, nx * maxTiltDeg));
    targetRx = Math.max(-maxTiltDeg, Math.min(maxTiltDeg, -ny * maxTiltDeg));
  };

  const onPointerLeave = () => {
    targetRx = 0;
    targetRy = 0;
  };

  let io = null;
  if (typeof IntersectionObserver === "function") {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(container);
  }

  const tick = (ts) => {
    if (destroyed) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.1, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;

    if (isVisible && !document.hidden) {
      // Counter-rotating lotus rings at 0.08 deg/s
      angleInner = (angleInner + rotSpeed * dt) % 360;
      angleOuter = (angleOuter - rotSpeed * dt) % 360;
      innerLotusGroup.setAttribute("transform", `rotate(${angleInner.toFixed(4)} ${CX} ${CY})`);
      outerLotusGroup.setAttribute("transform", `rotate(${angleOuter.toFixed(4)} ${CX} ${CY})`);

      // Smooth 3D perspective tilt + scroll expansion/parallax
      curRx += (targetRx - curRx) * 0.075;
      curRy += (targetRy - curRy) * 0.075;

      const scale = 1 + scrollProgress * 0.13;
      const parallaxY = scrollProgress * 42;

      stage.style.transform =
        `perspective(1200px) translate3d(0, ${parallaxY.toFixed(2)}px, 0) ` +
        `rotateX(${curRx.toFixed(3)}deg) rotateY(${curRy.toFixed(3)}deg) scale(${scale.toFixed(4)})`;

      if (enableScroll) {
        const fade = Math.max(0.28, 1 - scrollProgress * 0.45);
        svg.style.opacity = fade.toFixed(3);
      }
    }

    rafId = requestAnimationFrame(tick);
  };

  if (!prefersReduced) {
    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    rafId = requestAnimationFrame(tick);
  }

  return {
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (io) io.disconnect();
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    }
  };
}
