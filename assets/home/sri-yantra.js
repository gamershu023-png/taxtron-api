/* Belvoid home: Sri Yantra canvas (scroll-choreographed sacred geometry). Extracted from index.html and re-toned for the 2026 site. */
(function () {
  "use strict";
  const canvas = document.getElementById("sri-yantra-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const TAU = Math.PI * 2;
  const DEG = Math.PI / 180;

  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  const prefersReducedMedia = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  let prefersReduced = Boolean(prefersReducedMedia && prefersReducedMedia.matches);

  /* ----------------------------------------------------------------------
     1. MATHEMATICAL SRI YANTRA GEOMETRY (Unit Navayoni R = 1.0)
     4 Upward Shiva triangles + 5 Downward Shakti triangles
     Ordered innermost -> outermost for Act 1 progressive stroke assembly
     ---------------------------------------------------------------------- */
  const RAW_TRIANGLES = [
    // Inner core -> outer shell (screen space: -y is up, +y is down)
    { id: "D5", kind: "shakti", apexY: 0.175, baseY: -0.088, halfW: 0.2048 },
    { id: "U4", kind: "shiva", apexY: -0.405, baseY: 0.175, halfW: 0.3752 },
    { id: "D4", kind: "shakti", apexY: 0.355, baseY: -0.225, halfW: 0.3927 },
    { id: "U3", kind: "shiva", apexY: -0.615, baseY: 0.355, halfW: 0.4607 },
    { id: "D3", kind: "shakti", apexY: 0.575, baseY: -0.405, halfW: 0.4811 },
    { id: "U2", kind: "shiva", apexY: -0.775, baseY: 0.775, halfW: 0.6320 },
    { id: "D2", kind: "shakti", apexY: 0.775, baseY: -0.775, halfW: 0.6320 },
    { id: "U1", kind: "shiva", apexY: -1.000, baseY: 0.575, halfW: 0.8182 },
    { id: "D1", kind: "shakti", apexY: 1.000, baseY: -0.615, halfW: 0.7885 }
  ];

  const TRIANGLES = RAW_TRIANGLES.map((t, idx) => {
    const v0 = [0, t.apexY];
    const v1 = [t.halfW, t.baseY];
    const v2 = [-t.halfW, t.baseY];
    const d01 = Math.hypot(v1[0] - v0[0], v1[1] - v0[1]);
    const d12 = Math.hypot(v2[0] - v1[0], v2[1] - v1[1]);
    const d20 = Math.hypot(v0[0] - v2[0], v0[1] - v2[1]);
    const perim = d01 + d12 + d20;
    const startP = idx * 0.088;
    const spanP = 0.28;
    return {
      idx,
      id: t.id,
      kind: t.kind,
      verts: [v0, v1, v2],
      segLens: [d01, d12, d20],
      perim,
      startP,
      spanP
    };
  });

  function segmentIntersection(a, b, c, d) {
    const rX = b[0] - a[0];
    const rY = b[1] - a[1];
    const sX = d[0] - c[0];
    const sY = d[1] - c[1];
    const denom = rX * sY - rY * sX;
    if (Math.abs(denom) < 1e-6) return null;
    const qpX = c[0] - a[0];
    const qpY = c[1] - a[1];
    const t = (qpX * sY - qpY * sX) / denom;
    const u = (qpX * rY - qpY * rX) / denom;
    if (t >= -0.004 && t <= 1.004 && u >= -0.004 && u <= 1.004) {
      return {
        x: a[0] + t * rX,
        y: a[1] + t * rY,
        t: clamp(t, 0, 1),
        u: clamp(u, 0, 1)
      };
    }
    return null;
  }

  // Precompute exact triangle-triangle intersections + vertices for golden sparks
  const SPARKS = [];
  (function buildSparks() {
    const addSpark = (x, y, revealAt, importance) => {
      for (let i = 0; i < SPARKS.length; i++) {
        const dx = SPARKS[i].x - x;
        const dy = SPARKS[i].y - y;
        if (dx * dx + dy * dy < 0.00055) {
          if (revealAt < SPARKS[i].revealAt) SPARKS[i].revealAt = revealAt;
          if (importance > SPARKS[i].importance) SPARKS[i].importance = importance;
          return;
        }
      }
      SPARKS.push({
        x,
        y,
        revealAt: clamp(revealAt, 0.02, 0.99),
        importance,
        phase: (SPARKS.length * 1.6180339) % TAU
      });
    };

    const edgeProgressAt = (tri, edgeIdx, frac) => {
      let dist = 0;
      for (let e = 0; e < edgeIdx; e++) dist += tri.segLens[e];
      dist += tri.segLens[edgeIdx] * frac;
      return tri.startP + (dist / tri.perim) * tri.spanP;
    };

    for (let i = 0; i < TRIANGLES.length; i++) {
      const ta = TRIANGLES[i];
      addSpark(ta.verts[0][0], ta.verts[0][1], ta.startP + 0.03, 1.0);
      addSpark(ta.verts[1][0], ta.verts[1][1], edgeProgressAt(ta, 0, 1), 0.85);
      addSpark(ta.verts[2][0], ta.verts[2][1], edgeProgressAt(ta, 1, 1), 0.85);

      for (let j = i + 1; j < TRIANGLES.length; j++) {
        const tb = TRIANGLES[j];
        for (let ea = 0; ea < 3; ea++) {
          const a1 = ta.verts[ea];
          const a2 = ta.verts[(ea + 1) % 3];
          for (let eb = 0; eb < 3; eb++) {
            const b1 = tb.verts[eb];
            const b2 = tb.verts[(eb + 1) % 3];
            const hit = segmentIntersection(a1, a2, b1, b2);
            if (hit) {
              const pA = edgeProgressAt(ta, ea, hit.t);
              const pB = edgeProgressAt(tb, eb, hit.u);
              addSpark(hit.x, hit.y, Math.max(pA, pB), 0.9);
            }
          }
        }
      }
    }
  })();

  // Precompute sculpted cubic-Bezier lotus petals (8-petal & 16-petal)
  function sampleCubic(p0, p1, p2, p3, steps, out) {
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const u = 1 - t;
      const x =
        u * u * u * p0[0] +
        3 * u * u * t * p1[0] +
        3 * u * t * t * p2[0] +
        t * t * t * p3[0];
      const y =
        u * u * u * p0[1] +
        3 * u * u * t * p1[1] +
        3 * u * t * t * p2[1] +
        t * t * t * p3[1];
      out.push([x, y]);
    }
  }

  function buildLotusData(count, rIn, rOut, shoulderRatio, bulgeFactor, segsPerHalf) {
    const step = TAU / count;
    const half = step * 0.495;
    const petals = [];
    for (let i = 0; i < count; i++) {
      const a = -Math.PI / 2 + i * step;
      const aL = a - half;
      const aR = a + half;
      const p0 = [rIn * Math.cos(aL), rIn * Math.sin(aL)];
      const pTip = [rOut * Math.cos(a), rOut * Math.sin(a)];
      const pEnd = [rIn * Math.cos(aR), rIn * Math.sin(aR)];
      const rMid = rIn + (rOut - rIn) * shoulderRatio;
      const rNeck = rIn + (rOut - rIn) * 0.84;

      const c1L = [rMid * Math.cos(a - half * bulgeFactor), rMid * Math.sin(a - half * bulgeFactor)];
      const c2L = [rNeck * Math.cos(a - half * 0.24), rNeck * Math.sin(a - half * 0.24)];
      const c1R = [rNeck * Math.cos(a + half * 0.24), rNeck * Math.sin(a + half * 0.24)];
      const c2R = [rMid * Math.cos(a + half * bulgeFactor), rMid * Math.sin(a + half * bulgeFactor)];

      const pts = [];
      sampleCubic(p0, c1L, c2L, pTip, segsPerHalf, pts);
      pts.pop();
      sampleCubic(pTip, c1R, c2R, pEnd, segsPerHalf, pts);

      const rV0 = rIn + (rOut - rIn) * 0.16;
      const rV1 = rOut - (rOut - rIn) * 0.18;
      petals.push({
        idx: i,
        pts,
        tip: pTip,
        vein: [
          [rV0 * Math.cos(a), rV0 * Math.sin(a)],
          [rV1 * Math.cos(a), rV1 * Math.sin(a)]
        ]
      });
    }
    return petals;
  }

  const LOTUS_8 = buildLotusData(8, 1.03, 1.30, 0.62, 0.86, 10);
  const LOTUS_16 = buildLotusData(16, 1.32, 1.56, 0.58, 0.88, 8);

  // 3 Concentric Mekhala circles (96-point rings)
  function buildCirclePts(r, count) {
    const pts = [];
    for (let i = 0; i <= count; i++) {
      const a = (i / count) * TAU;
      pts.push([r * Math.cos(a), r * Math.sin(a)]);
    }
    return pts;
  }

  const MEKHALA_RINGS = [
    { r: 1.60, pts: buildCirclePts(1.60, 96), color: "indigo", width: 1.05 },
    { r: 1.66, pts: buildCirclePts(1.66, 96), color: "gold", width: 0.9 },
    { r: 1.72, pts: buildCirclePts(1.72, 96), color: "violet", width: 1.0 }
  ];

  // 3-Tiered Bhupura outer square with 4 cardinal T-shaped sanctuary gates
  function buildBhupuraPoly(S, G1, G2, D1, D2) {
    const raw = [
      [-S, -S], [-G1, -S], [-G1, -S - D1], [-G2, -S - D1], [-G2, -S - D2],
      [G2, -S - D2], [G2, -S - D1], [G1, -S - D1], [G1, -S], [S, -S],
      [S, -G1], [S + D1, -G1], [S + D1, -G2], [S + D2, -G2], [S + D2, G2],
      [S + D1, G2], [S + D1, G1], [S, G1], [S, S],
      [G1, S], [G1, S + D1], [G2, S + D1], [G2, S + D2], [-G2, S + D2],
      [-G2, S + D1], [-G1, S + D1], [-G1, S], [-S, S],
      [-S, G1], [-S - D1, G1], [-S - D1, G2], [-S - D2, G2], [-S - D2, -G2],
      [-S - D1, -G2], [-S - D1, -G1], [-S, -G1], [-S, -S]
    ];
    // Subdivide long spans for clean depth-fog shading under 58deg perspective tilt
    const pts = [];
    for (let i = 0; i < raw.length - 1; i++) {
      const a = raw[i];
      const b = raw[i + 1];
      const dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const steps = dist > 0.6 ? 6 : 1;
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    pts.push(raw[raw.length - 1]);
    return pts;
  }

  const BHUPURA_TIERS = [
    { pts: buildBhupuraPoly(1.82, 0.16, 0.34, 0.095, 0.19), color: "indigo", width: 1.15 },
    { pts: buildBhupuraPoly(1.89, 0.21, 0.40, 0.095, 0.19), color: "gold", width: 0.9 },
    { pts: buildBhupuraPoly(1.96, 0.26, 0.46, 0.095, 0.19), color: "violet", width: 1.1 }
  ];

  const BHUPURA_CORNERS = [
    [-1.96, -1.96], [1.96, -1.96], [1.96, 1.96], [-1.96, 1.96]
  ];

  // Act 3 radiating perspective floor lines (16 azimuth rays + 3 outer cosmic rings)
  const FLOOR_RAYS = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    FLOOR_RAYS.push([Math.cos(a), Math.sin(a)]);
  }
  const FLOOR_RINGS = [
    buildCirclePts(2.45, 72),
    buildCirclePts(3.10, 72),
    buildCirclePts(3.85, 72)
  ];

  /* ----------------------------------------------------------------------
     2. FLOATING MICRO-PARTICLES (60% fewer on mobile <= 767px)
        Grouped into 4 color buckets for 4-draw-call batched rendering
     ---------------------------------------------------------------------- */
  const DESKTOP_PARTICLES = 75;
  const MOBILE_PARTICLES = 30; // 60% reduction
  const PARTICLE_COLORS = [
    "224, 152, 62",   // sacred gold
    "201, 162, 94",   // electric indigo
    "176, 112, 64",   // violet
    "244, 238, 226"   // starlight white
  ];
  let particles = [];

  function seedParticles(count) {
    particles = new Array(count);
    for (let i = 0; i < count; i++) {
      const palettePick = i % 10;
      const colorIdx =
        palettePick === 0 ? 0 : palettePick <= 4 ? 1 : palettePick <= 8 ? 2 : 3;
      particles[i] = {
        x: Math.random(),
        y: Math.random(),
        z: 0.35 + Math.random() * 0.9,
        r: 0.7 + Math.random() * 1.45,
        vx: (Math.random() - 0.5) * 0.00018,
        vy: -0.00012 - Math.random() * 0.00024,
        phase: Math.random() * TAU,
        baseAlpha: 0.22 + Math.random() * 0.38,
        colorIdx
      };
    }
  }

  /* ----------------------------------------------------------------------
     2B. CACHED OFFSCREEN GLOW SPRITES (Eliminates per-frame gradient churn)
     ---------------------------------------------------------------------- */
  function makeRadialSprite(size, stops) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const gctx = c.getContext("2d");
    if (!gctx) return c;
    const half = size * 0.5;
    const grad = gctx.createRadialGradient(half, half, 0, half, half, half);
    for (let i = 0; i < stops.length; i++) {
      grad.addColorStop(stops[i][0], stops[i][1]);
    }
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    return c;
  }

  const AURA_SPRITE = makeRadialSprite(256, [
    [0.0, "rgba(201, 162, 94, 0.34)"],
    [0.34, "rgba(176, 112, 64, 0.20)"],
    [0.64, "rgba(224, 152, 62, 0.055)"],
    [1.0, "rgba(12, 11, 10, 0)"]
  ]);

  const BINDU_SPRITE = makeRadialSprite(128, [
    [0.0, "rgba(255, 250, 238, 0.98)"],
    [0.18, "rgba(224, 152, 62, 0.76)"],
    [0.48, "rgba(176, 112, 64, 0.32)"],
    [1.0, "rgba(201, 162, 94, 0)"]
  ]);

  /* ----------------------------------------------------------------------
     3. VIEWPORT, DPR (Capped at 2), SCROLL & POINTER STATE
     ---------------------------------------------------------------------- */
  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let isMobile = vw <= 767;
  let baseRadius = 150;

  let targetProgress = 0;
  let currentProgress = 0;
  let lastScrollY = window.scrollY || 0;
  let smoothVelocity = 0;

  let targetMouseX = 0;
  let targetMouseY = 0;
  let curMouseX = 0;
  let curMouseY = 0;

  let rafId = null;
  let lastTime = performance.now();
  let ambientTime = 0;

  function computeTargetScroll() {
    const doc = document.documentElement;
    // The journey ends when the closing call-to-action is centred on screen, so the
    // finished yantra settles behind it instead of behind the footer.
    const finale = document.querySelector("[data-yantra-finale]");
    let maxScroll = (doc.scrollHeight || 1) - vh;
    if (finale) {
      const r = finale.getBoundingClientRect();
      const centred = (window.scrollY || 0) + r.top + r.height / 2 - vh / 2;
      maxScroll = Math.min(maxScroll, centred);
    }
    maxScroll = Math.max(1, maxScroll);
    return clamp((window.scrollY || 0) / maxScroll, 0, 1);
  }

  function resize() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextMobile = vw <= 767;
    isMobile = nextMobile;

    canvas.width = Math.max(1, Math.round(vw * dpr));
    canvas.height = Math.max(1, Math.round(vh * dpr));
    canvas.style.width = vw + "px";
    canvas.style.height = vh + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const minDim = Math.min(vw, vh);
    baseRadius = isMobile ? minDim * 0.215 : clamp(minDim * 0.205, 130, 215);

    const desiredCount = isMobile ? MOBILE_PARTICLES : DESKTOP_PARTICLES;
    if (particles.length !== desiredCount) {
      seedParticles(desiredCount);
    }

    targetProgress = computeTargetScroll();
    if (prefersReduced) {
      renderStaticReducedMotion();
    }
  }

  /* ----------------------------------------------------------------------
     4. ANALYTICAL 3D PERSPECTIVE CAMERA PROJECTION (Zero-allocation)
     ---------------------------------------------------------------------- */
  const proj = { x: 0, y: 0, z: 0, k: 1, fog: 1 };
  let camCx = 0;
  let camCy = 0;
  let camScale = 1;
  let cosPitch = 1;
  let sinPitch = 0;
  let cosYaw = 1;
  let sinYaw = 0;
  let focalLen = 1150;
  let fogStrength = 0;

  function setCamera(cx, cy, scale, pitchRad, yawRad, act3Fog) {
    camCx = cx;
    camCy = cy;
    camScale = scale;
    cosPitch = Math.cos(pitchRad);
    sinPitch = Math.sin(pitchRad);
    cosYaw = Math.cos(yawRad);
    sinYaw = Math.sin(yawRad);
    focalLen = Math.max(760, Math.min(vw, vh) * 1.45);
    fogStrength = act3Fog;
  }

  function project3D(nx, ny, nz, layerRotZ, layerScale) {
    const sr = Math.sin(layerRotZ);
    const cr = Math.cos(layerRotZ);
    const lx = (nx * cr - ny * sr) * baseRadius * layerScale;
    const ly = (nx * sr + ny * cr) * baseRadius * layerScale;
    const lz = nz * baseRadius;

    // Yaw around Y
    const x1 = lx * cosYaw + lz * sinYaw;
    const z1 = -lx * sinYaw + lz * cosYaw;

    // Pitch around X (positive pitch tilts top back into depth -> cosmic floor)
    const y2 = ly * cosPitch - z1 * sinPitch;
    const z2 = ly * sinPitch + z1 * cosPitch;

    const denom = Math.max(180, focalLen - z2);
    const k = (focalLen / denom) * camScale;

    proj.x = camCx + x1 * k;
    proj.y = camCy + y2 * k;
    proj.z = z2;
    proj.k = k;

    if (fogStrength > 0.001) {
      // Farther receding points (negative z2) dim gently into depth fog
      const depthNorm = clamp((z2 + baseRadius * 2.2) / (baseRadius * 4.4), 0.14, 1);
      proj.fog = lerp(1, depthNorm, fogStrength);
    } else {
      proj.fog = 1;
    }
  }

  function addPolylineToPath(pts, rotZ, scale, zOff, closed) {
    const len = pts.length;
    if (len < 2) return;
    for (let i = 0; i < len; i++) {
      project3D(pts[i][0], pts[i][1], zOff, rotZ, scale);
      if (i === 0) ctx.moveTo(proj.x, proj.y);
      else ctx.lineTo(proj.x, proj.y);
    }
    if (closed) ctx.closePath();
  }

  function strokePolyline(pts, rotZ, scale, zOff, strokeStyle, lineWidth, closed) {
    ctx.beginPath();
    addPolylineToPath(pts, rotZ, scale, zOff, closed);
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  function addTrianglePartialToPath(tri, drawFrac, rotZ, scale, zOff) {
    if (drawFrac <= 0.001) return;
    let remaining = tri.perim * clamp(drawFrac, 0, 1);
    project3D(tri.verts[0][0], tri.verts[0][1], zOff, rotZ, scale);
    ctx.moveTo(proj.x, proj.y);

    for (let e = 0; e < 3 && remaining > 1e-5; e++) {
      const a = tri.verts[e];
      const b = tri.verts[(e + 1) % 3];
      const segLen = tri.segLens[e];
      if (remaining >= segLen - 1e-5) {
        project3D(b[0], b[1], zOff, rotZ, scale);
        ctx.lineTo(proj.x, proj.y);
        remaining -= segLen;
      } else {
        const f = remaining / segLen;
        project3D(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, zOff, rotZ, scale);
        ctx.lineTo(proj.x, proj.y);
        remaining = 0;
      }
    }
    if (drawFrac >= 0.999) ctx.closePath();
  }

  /* ----------------------------------------------------------------------
     5. FRAME RENDERER (4-Act Scroll Choreography + Batched 60fps Pipeline)
     ---------------------------------------------------------------------- */
  function drawScene(p, velBoost, tSec, staticMode) {
    ctx.clearRect(0, 0, vw, vh);

    // 4-Act progress envelopes
    const act1 = smoothstep(0.0, 0.25, p);
    // 2026: the yantra assembles itself on load (time-based), so the hero never shows a half-drawn figure.
    const introT = clamp(tSec / 3.2, 0, 1);
    const introEase = 1 - Math.pow(1 - introT, 3);
    const assemble = Math.max(act1, introEase);
    // Hero framing: desktop puts the yantra in the right column beside the headline,
    // then it glides to centre as Act 3 opens.
    const heroWide = vw >= 1100;
    const heroWeight = 1 - smoothstep(0.5, 0.66, p);
    const act2 = smoothstep(0.25, 0.55, p);
    const act3In = smoothstep(0.55, 0.72, p);
    const act4 = smoothstep(0.80, 1.00, p);

    // Act 3 intensity rises over 0.55->0.72 and smoothly unwinds in Act 4 (0.80->1.00)
    const act3 = act3In * (1 - act4);

    // Act 2 off-center desktop framing peaks during 0.25->0.55, centers back for Act 3 & 4
    const act2Weight = smoothstep(0.22, 0.40, p) * (1 - smoothstep(0.52, 0.66, p));

    // Master opacity: WCAG-safe lower opacity on mobile (0.28) and serene halo in Act 4
    const desktopAlpha = staticMode
      ? 0.42
      : lerp(0.92, 0.62, act4) + velBoost * 0.08 * (1 - act4);
    // Narrow layouts draw the yantra behind text, so keep it quieter there.
    const mobileAlpha = lerp(isMobile ? 0.26 : 0.3, 0.3, act4);
    // Quiet the figure while it passes behind body copy; full strength in the hero and finale.
    const quiet = staticMode ? 1 : 1 - 0.62 * smoothstep(0.03, 0.1, p) * (1 - smoothstep(0.88, 0.98, p));
    const masterAlpha = clamp(isMobile || !heroWide ? mobileAlpha : desktopAlpha, 0.14, 1.0) * quiet;

    // Desktop cursor parallax (±12px translate, ±4deg tilt); disabled on mobile & reduced-motion
    const parallaxOn = !isMobile && !staticMode;
    const mouseShiftX = parallaxOn ? curMouseX * 12 : 0;
    const mouseShiftY = parallaxOn ? curMouseY * 12 : 0;
    const mouseYaw = parallaxOn ? curMouseX * 4 * DEG : 0;
    const mousePitch = parallaxOn ? -curMouseY * 4 * DEG : 0;

    // Center positioning across acts
    const desktopOffsetX = isMobile || !heroWide
      ? 0
      : Math.max(heroWeight * Math.min(vw * 0.235, 345), act2Weight * vw * 0.22);
    const verticalShift = act3 * vh * 0.075 - act1 * vh * 0.015 + (heroWide ? vh * 0.03 * heroWeight : 0);
    const cx = vw * 0.5 + desktopOffsetX + mouseShiftX;
    const cy = vh * 0.5 + verticalShift + mouseShiftY;

    // 3D Perspective Tilt (up to 58deg in Act 3) & Scale (up to 1.35 in Act 3, condensed in Act 4)
    const pitchRad = act3 * 58 * DEG + mousePitch;
    const yawRad = mouseYaw;
    const baseScale = lerp(1.0, 1.35, act3In);
    const sceneScale = lerp(baseScale, 0.78, act4);

    setCamera(cx, cy, sceneScale, pitchRad, yawRad, act3);

    /* ---- A. Reactive Radial Indigo / Violet / Gold Cosmic Aura (Cached Sprite) ---- */
    const auraR = Math.max(vw, vh) * (0.48 + act3 * 0.16 + velBoost * 0.08);
    const auraCx = cx + (parallaxOn ? curMouseX * 26 : 0);
    const auraCy = cy + (parallaxOn ? curMouseY * 22 : 0);
    const auraAlpha = clamp(
      (0.62 + velBoost * 0.34) * (isMobile ? 0.52 : 1) * lerp(1, 0.56, act4) * (0.45 + 0.55 * quiet),
      0,
      1
    );
    ctx.globalAlpha = auraAlpha;
    ctx.drawImage(AURA_SPRITE, auraCx - auraR, auraCy - auraR, auraR * 2, auraR * 2);
    ctx.globalAlpha = 1;

    /* ---- B. Floating Micro-Particles (Batched into 4 Color Draw Calls) ---- */
    if (!staticMode) {
      const speedMul = 1 + velBoost * 3.2;
      const pBoost = (isMobile ? 0.65 : 1) * (1 + velBoost * 0.45) * lerp(1, 0.5, act4);
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        pt.x += pt.vx * speedMul;
        pt.y += pt.vy * speedMul - smoothVelocity * 0.000045 * pt.z;
        if (pt.x < -0.02) pt.x = 1.02;
        else if (pt.x > 1.02) pt.x = -0.02;
        if (pt.y < -0.02) pt.y = 1.02;
        else if (pt.y > 1.02) pt.y = -0.02;
      }
      for (let c = 0; c < PARTICLE_COLORS.length; c++) {
        const bucketAlpha = clamp(0.46 * pBoost, 0.08, 0.85);
        ctx.fillStyle = `rgba(${PARTICLE_COLORS[c]}, ${bucketAlpha.toFixed(3)})`;
        ctx.beginPath();
        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          if (pt.colorIdx !== c) continue;
          const px = pt.x * vw + (parallaxOn ? curMouseX * 14 * pt.z : 0);
          const py = pt.y * vh + (parallaxOn ? curMouseY * 14 * pt.z : 0);
          const rad = pt.r * (0.82 + 0.28 * Math.sin(tSec * 1.4 + pt.phase)) * (1 + velBoost * 0.22);
          ctx.moveTo(px + rad, py);
          ctx.arc(px, py, rad, 0, TAU);
        }
        ctx.fill();
      }
    }

    /* ---- C. Act 3 Radiating Cosmic Perspective Floor / Tunnel Lines (Batched) ---- */
    if (act3 > 0.015) {
      const tunnelAlpha = act3 * masterAlpha * (0.28 + velBoost * 0.26);
      ctx.lineCap = "round";

      // Inner luminous floor rays (indigo + gold cardinal axes)
      ctx.beginPath();
      for (let i = 0; i < FLOOR_RAYS.length; i++) {
        if (i % 4 === 0) continue;
        const ray = FLOOR_RAYS[i];
        project3D(ray[0] * 1.78, ray[1] * 1.78, -0.02, 0, 1);
        ctx.moveTo(proj.x, proj.y);
        project3D(ray[0] * 3.1, ray[1] * 3.1, -0.02, 0, 1);
        ctx.lineTo(proj.x, proj.y);
      }
      ctx.strokeStyle = `rgba(201, 162, 94, ${(tunnelAlpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < FLOOR_RAYS.length; i++) {
        if (i % 4 === 0) continue;
        const ray = FLOOR_RAYS[i];
        project3D(ray[0] * 3.1, ray[1] * 3.1, -0.02, 0, 1);
        ctx.moveTo(proj.x, proj.y);
        project3D(ray[0] * 4.4, ray[1] * 4.4, -0.02, 0, 1);
        ctx.lineTo(proj.x, proj.y);
      }
      ctx.strokeStyle = `rgba(176, 112, 64, ${(tunnelAlpha * 0.25).toFixed(3)})`;
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // 4 cardinal golden perspective axes
      ctx.beginPath();
      for (let i = 0; i < FLOOR_RAYS.length; i += 4) {
        const ray = FLOOR_RAYS[i];
        project3D(ray[0] * 1.78, ray[1] * 1.78, -0.02, 0, 1);
        ctx.moveTo(proj.x, proj.y);
        project3D(ray[0] * 4.2, ray[1] * 4.2, -0.02, 0, 1);
        ctx.lineTo(proj.x, proj.y);
      }
      ctx.strokeStyle = `rgba(224, 152, 62, ${(tunnelAlpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = 1.05;
      ctx.stroke();

      // 3 concentric floor horizon rings (batched)
      ctx.beginPath();
      for (let r = 0; r < FLOOR_RINGS.length; r++) {
        addPolylineToPath(FLOOR_RINGS[r], 0, 1, -0.02, true);
      }
      ctx.strokeStyle = `rgba(201, 162, 94, ${(tunnelAlpha * 0.44).toFixed(3)})`;
      ctx.lineWidth = 0.75;
      ctx.stroke();
    }

    /* ---- D. Counter-Rotation Angles (Act 2 onward + gentle ambient drift) ---- */
    const ambientRot = staticMode ? 0 : tSec * 0.045;
    const scrollSpin = act2 * 0.95 + act3In * 0.45 - act4 * 0.35;
    const triRot = staticMode ? 0 : scrollSpin + ambientRot;                      // Clockwise
    const lotus8Rot = staticMode ? 0 : -(scrollSpin * 0.72 + ambientRot * 0.85);  // Counter-clockwise
    const lotus16Rot = staticMode ? 0 : -(scrollSpin * 0.50 + ambientRot * 0.65); // Counter-clockwise
    // Outer Bhupura & Mekhala remain anchored (rot = 0)

    // Subtle Z-separation during Act 3 3D tilt for architectural floating depth
    const zBhupura = -0.02 * act3;
    const zMekhala = 0.01 * act3;
    const zLotus16 = 0.04 * act3;
    const zLotus8 = 0.075 * act3;
    const zTri = 0.125 * act3;
    const zBindu = 0.18 * act3;

    const glowBoost = 1 + velBoost * (0.35 + act3 * 0.65);

    /* ---- E. Layer 6: Anchored Bhupura Outer Square with 4 T-Gates ---- */
    const bhupuraReveal = staticMode ? 1 : smoothstep(0.36, 0.55, p);
    if (bhupuraReveal > 0.005) {
      const bScale = lerp(0.84, 1.0, bhupuraReveal);
      const bAlpha = bhupuraReveal * masterAlpha * (0.58 + act3 * 0.22) * glowBoost;
      for (let i = 0; i < BHUPURA_TIERS.length; i++) {
        const tier = BHUPURA_TIERS[i];
        const rgb =
          tier.color === "gold"
            ? "224, 152, 62"
            : tier.color === "violet"
            ? "176, 112, 64"
            : "201, 162, 94";
        strokePolyline(
          tier.pts,
          0,
          bScale,
          zBhupura,
          `rgba(${rgb}, ${clamp(bAlpha * (tier.color === "gold" ? 0.55 : 0.72), 0, 0.95).toFixed(3)})`,
          tier.width,
          true
        );
      }

      // 4 subtle golden corner pins on anchored Bhupura (batched)
      ctx.fillStyle = `rgba(224, 152, 62, ${clamp(bAlpha * 0.85, 0, 0.95).toFixed(3)})`;
      ctx.beginPath();
      for (let c = 0; c < BHUPURA_CORNERS.length; c++) {
        project3D(BHUPURA_CORNERS[c][0], BHUPURA_CORNERS[c][1], zBhupura, 0, bScale);
        const rPin = 2.2 * proj.k;
        ctx.moveTo(proj.x + rPin, proj.y);
        ctx.arc(proj.x, proj.y, rPin, 0, TAU);
      }
      ctx.fill();
    }

    /* ---- F. Layer 5: 3 Concentric Mekhala Circles ---- */
    const mekhalaReveal = staticMode ? 1 : smoothstep(0.32, 0.52, p);
    if (mekhalaReveal > 0.005) {
      const mScale = lerp(0.80, 1.0, mekhalaReveal);
      const mAlpha = mekhalaReveal * masterAlpha * 0.62 * glowBoost;
      for (let i = 0; i < MEKHALA_RINGS.length; i++) {
        const ring = MEKHALA_RINGS[i];
        const rgb =
          ring.color === "gold"
            ? "224, 152, 62"
            : ring.color === "violet"
            ? "176, 112, 64"
            : "201, 162, 94";
        strokePolyline(
          ring.pts,
          0,
          mScale,
          zMekhala,
          `rgba(${rgb}, ${clamp(mAlpha * (ring.color === "gold" ? 0.62 : 0.78), 0, 0.95).toFixed(3)})`,
          ring.width,
          true
        );
      }
    }

    /* ---- G. Layer 4: 16-Petal Outer Lotus (Counter-Clockwise, Batched) ---- */
    const lotus16Reveal = staticMode ? 1 : smoothstep(0.28, 0.49, p);
    if (lotus16Reveal > 0.005) {
      const l16Scale = lerp(0.72, 1.0, lotus16Reveal);
      const l16Alpha = lotus16Reveal * masterAlpha * 0.68 * glowBoost;

      ctx.lineWidth = 1.0;
      ctx.beginPath();
      for (let i = 0; i < LOTUS_16.length; i += 2) {
        addPolylineToPath(LOTUS_16[i].pts, lotus16Rot, l16Scale, zLotus16, false);
      }
      ctx.strokeStyle = `rgba(176, 112, 64, ${clamp(l16Alpha * 0.78, 0, 0.95).toFixed(3)})`;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 1; i < LOTUS_16.length; i += 2) {
        addPolylineToPath(LOTUS_16[i].pts, lotus16Rot, l16Scale, zLotus16, false);
      }
      ctx.strokeStyle = `rgba(201, 162, 94, ${clamp(l16Alpha * 0.64, 0, 0.95).toFixed(3)})`;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < LOTUS_16.length; i++) {
        addPolylineToPath(LOTUS_16[i].vein, lotus16Rot, l16Scale, zLotus16, false);
      }
      ctx.strokeStyle = `rgba(224, 152, 62, ${clamp(l16Alpha * 0.28, 0, 0.65).toFixed(3)})`;
      ctx.lineWidth = 0.65;
      ctx.stroke();
    }

    /* ---- H. Layer 3: 8-Petal Inner Lotus (Counter-Clockwise, Batched) ---- */
    const lotus8Reveal = staticMode ? 1 : Math.max(smoothstep(0.23, 0.43, p), smoothstep(0.55, 1, introT));
    if (lotus8Reveal > 0.005) {
      const l8Scale = lerp(0.70, 1.0, lotus8Reveal);
      const l8Alpha = lotus8Reveal * masterAlpha * 0.76 * glowBoost;

      ctx.lineWidth = 1.15;
      ctx.beginPath();
      for (let i = 0; i < LOTUS_8.length; i += 2) {
        addPolylineToPath(LOTUS_8[i].pts, lotus8Rot, l8Scale, zLotus8, false);
      }
      ctx.strokeStyle = `rgba(201, 162, 94, ${clamp(l8Alpha * 0.84, 0, 0.96).toFixed(3)})`;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 1; i < LOTUS_8.length; i += 2) {
        addPolylineToPath(LOTUS_8[i].pts, lotus8Rot, l8Scale, zLotus8, false);
      }
      ctx.strokeStyle = `rgba(224, 152, 62, ${clamp(l8Alpha * 0.66, 0, 0.96).toFixed(3)})`;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < LOTUS_8.length; i++) {
        addPolylineToPath(LOTUS_8[i].vein, lotus8Rot, l8Scale, zLotus8, false);
      }
      ctx.strokeStyle = `rgba(236, 226, 204, ${clamp(l8Alpha * 0.34, 0, 0.7).toFixed(3)})`;
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }

    /* ---- I. Layer 2: 9 Interlocking Triangles (Navayoni, Clockwise, Batched) ---- */
    const triMasterProgress = staticMode ? 1.05 : lerp(0.18, 1.05, assemble);
    const triAlphaBase = masterAlpha * (0.86 + act3 * 0.14) * glowBoost;
    ctx.lineJoin = "miter";

    // Shiva (4 upward triangles — electric indigo)
    ctx.beginPath();
    for (let i = 0; i < TRIANGLES.length; i++) {
      const tri = TRIANGLES[i];
      if (tri.kind !== "shiva") continue;
      const localDraw = staticMode ? 1 : clamp((triMasterProgress - tri.startP) / tri.spanP, 0, 1);
      addTrianglePartialToPath(tri, localDraw, triRot, 1.0, zTri);
    }
    ctx.strokeStyle = `rgba(201, 162, 94, ${clamp(triAlphaBase * 0.28, 0, 0.55).toFixed(3)})`;
    ctx.lineWidth = 3.6;
    ctx.stroke();
    ctx.strokeStyle = `rgba(236, 226, 204, ${clamp(triAlphaBase * 0.88, 0, 0.98).toFixed(3)})`;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Shakti (5 downward triangles — luminous violet)
    ctx.beginPath();
    for (let i = 0; i < TRIANGLES.length; i++) {
      const tri = TRIANGLES[i];
      if (tri.kind !== "shakti") continue;
      const localDraw = staticMode ? 1 : clamp((triMasterProgress - tri.startP) / tri.spanP, 0, 1);
      addTrianglePartialToPath(tri, localDraw, triRot, 1.0, zTri);
    }
    ctx.strokeStyle = `rgba(176, 112, 64, ${clamp(triAlphaBase * 0.28, 0, 0.55).toFixed(3)})`;
    ctx.lineWidth = 3.6;
    ctx.stroke();
    ctx.strokeStyle = `rgba(232, 206, 152, ${clamp(triAlphaBase * 0.88, 0, 0.98).toFixed(3)})`;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    /* ---- J. Golden Vertex Sparks at Triangle Intersections (Batched) ---- */
    const sparkAuraPath = [];
    const sparkCorePath = [];
    const sparkStarPath = [];
    for (let i = 0; i < SPARKS.length; i++) {
      const sp = SPARKS[i];
      const delta = triMasterProgress - sp.revealAt;
      if (delta < 0) continue;
      const flare = staticMode ? 0 : Math.exp(-delta * 6.5);
      project3D(sp.x, sp.y, zTri + 0.005 * act3, triRot, 1.0);
      const rCore = (1.35 + flare * 2.1 + velBoost * 0.6) * proj.k * 0.92;
      sparkAuraPath.push(proj.x, proj.y, rCore * 3.1);
      sparkCorePath.push(proj.x, proj.y, rCore);
      if (flare > 0.14 || velBoost > 0.35) {
        const arm = (5.5 + flare * 9 + velBoost * 4) * proj.k * 0.85;
        sparkStarPath.push(proj.x, proj.y, arm);
      }
    }

    if (sparkAuraPath.length) {
      ctx.fillStyle = `rgba(224, 152, 62, ${clamp(masterAlpha * (0.28 + velBoost * 0.18), 0, 0.6).toFixed(3)})`;
      ctx.beginPath();
      for (let i = 0; i < sparkAuraPath.length; i += 3) {
        const sx = sparkAuraPath[i];
        const sy = sparkAuraPath[i + 1];
        const sr = sparkAuraPath[i + 2];
        ctx.moveTo(sx + sr, sy);
        ctx.arc(sx, sy, sr, 0, TAU);
      }
      ctx.fill();

      ctx.fillStyle = `rgba(250, 240, 214, ${clamp(masterAlpha * (0.78 + velBoost * 0.22), 0, 1).toFixed(3)})`;
      ctx.beginPath();
      for (let i = 0; i < sparkCorePath.length; i += 3) {
        const sx = sparkCorePath[i];
        const sy = sparkCorePath[i + 1];
        const sr = sparkCorePath[i + 2];
        ctx.moveTo(sx + sr, sy);
        ctx.arc(sx, sy, sr, 0, TAU);
      }
      ctx.fill();
    }

    if (sparkStarPath.length) {
      ctx.strokeStyle = `rgba(240, 198, 112, ${clamp(masterAlpha * (0.58 + velBoost * 0.35), 0, 0.95).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      for (let i = 0; i < sparkStarPath.length; i += 3) {
        const sx = sparkStarPath[i];
        const sy = sparkStarPath[i + 1];
        const arm = sparkStarPath[i + 2];
        ctx.moveTo(sx - arm, sy);
        ctx.lineTo(sx + arm, sy);
        ctx.moveTo(sx, sy - arm);
        ctx.lineTo(sx, sy + arm);
      }
      ctx.stroke();
    }

    /* ---- K. Layer 1: Glowing Sacred Bindu Center (Cached Sprite) ---- */
    project3D(0, 0, zBindu, 0, 1.0);
    const bx = proj.x;
    const by = proj.y;
    const breathe = staticMode ? 1 : 0.92 + 0.12 * Math.sin(tSec * 1.8);
    const binduGlowR = (38 + velBoost * 22 + (1 - assemble) * 18) * proj.k * breathe;
    const binduAlpha = clamp(masterAlpha * (0.95 + velBoost * 0.2), 0.2, 1);

    ctx.globalAlpha = binduAlpha;
    ctx.drawImage(BINDU_SPRITE, bx - binduGlowR, by - binduGlowR, binduGlowR * 2, binduGlowR * 2);
    ctx.globalAlpha = 1;

    ctx.fillStyle = `rgba(255, 250, 238, ${binduAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(bx, by, 3.2 * proj.k, 0, TAU);
    ctx.fill();

    ctx.strokeStyle = `rgba(224, 152, 62, ${(binduAlpha * 0.75).toFixed(3)})`;
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.arc(bx, by, (10.5 * breathe) * proj.k, 0, TAU);
    ctx.stroke();

    /* ---- L. Act 3 Atmospheric Horizon Depth Fog ---- */
    if (act3 > 0.02) {
      const fogGrad = ctx.createLinearGradient(0, 0, 0, vh * 0.62);
      fogGrad.addColorStop(0, `rgba(12, 11, 10, ${(act3 * 0.86).toFixed(3)})`);
      fogGrad.addColorStop(0.45, `rgba(12, 11, 10, ${(act3 * 0.32).toFixed(3)})`);
      fogGrad.addColorStop(1, "rgba(12, 11, 10, 0)");
      ctx.fillStyle = fogGrad;
      ctx.fillRect(0, 0, vw, vh * 0.65);
    }
  }

  function renderStaticReducedMotion() {
    drawScene(0.55, 0, 0, true);
  }

  /* ----------------------------------------------------------------------
     6. 60FPS DAMPED LERP ANIMATION LOOP
     ---------------------------------------------------------------------- */
  function tick(now) {
    if (prefersReduced || document.hidden) {
      rafId = null;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
    lastTime = now;
    ambientTime += dt;

    // Damped lerp scroll scrubbing
    targetProgress = computeTargetScroll();
    currentProgress += (targetProgress - currentProgress) * 0.08;

    // Scroll velocity decay -> velocity glow boost Math.min(Math.abs(velocity) * 0.02, 1)
    const scrollY = window.scrollY || 0;
    const instantVel = scrollY - lastScrollY;
    lastScrollY = scrollY;
    smoothVelocity += (instantVel - smoothVelocity) * 0.16;
    const velBoost = Math.min(Math.abs(smoothVelocity) * 0.02, 1);

    // Damped cursor parallax (desktop only)
    if (!isMobile) {
      curMouseX += (targetMouseX - curMouseX) * 0.08;
      curMouseY += (targetMouseY - curMouseY) * 0.08;
    } else {
      curMouseX = 0;
      curMouseY = 0;
    }

    drawScene(currentProgress, velBoost, ambientTime, false);
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (prefersReduced) {
      renderStaticReducedMotion();
      return;
    }
    if (rafId === null && !document.hidden) {
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }
  }

  /* ----------------------------------------------------------------------
     7. EVENT LISTENERS (Passive scroll, resize, desktop pointer, visibility)
     ---------------------------------------------------------------------- */
  window.addEventListener(
    "scroll",
    () => {
      targetProgress = computeTargetScroll();
    },
    { passive: true }
  );

  window.addEventListener("resize", resize, { passive: true });

  window.addEventListener(
    "pointermove",
    (e) => {
      if (isMobile || prefersReduced) return;
      targetMouseX = clamp((e.clientX / Math.max(1, vw)) * 2 - 1, -1, 1);
      targetMouseY = clamp((e.clientY / Math.max(1, vh)) * 2 - 1, -1, 1);
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    targetMouseX = 0;
    targetMouseY = 0;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      lastScrollY = window.scrollY || 0;
      startLoop();
    }
  });

  if (prefersReducedMedia && typeof prefersReducedMedia.addEventListener === "function") {
    prefersReducedMedia.addEventListener("change", (e) => {
      prefersReduced = Boolean(e.matches);
      if (prefersReduced) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        renderStaticReducedMotion();
      } else {
        startLoop();
      }
    });
  }

  resize();
  currentProgress = targetProgress;
  startLoop();

})();
