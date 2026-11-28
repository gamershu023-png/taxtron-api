/* ============================================================================
   Taxtron AI Video Studio — Canvas 2D Compositor & Motion Graphics Engine
   Renders video frames with zoom punch, kinetic captions, and 3 Claude-style
   templates: number_counter, headline_wall, glass_card.
   ============================================================================ */

(function (global) {
  "use strict";

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function easeOutCubic(t) {
    const x = clamp(t, 0, 1);
    return 1 - Math.pow(1 - x, 3);
  }

  function easeOutExpo(t) {
    const x = clamp(t, 0, 1);
    return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
  }

  function easeOutBack(t) {
    const x = clamp(t, 0, 1);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || "#38d6c4").replace("#", "").trim();
    let r = 56, g = 214, b = 196;
    if (clean.length === 3) {
      r = parseInt(clean[0] + clean[0], 16);
      g = parseInt(clean[1] + clean[1], 16);
      b = parseInt(clean[2] + clean[2], 16);
    } else if (clean.length >= 6) {
      r = parseInt(clean.slice(0, 2), 16);
      g = parseInt(clean.slice(2, 4), 16);
      b = parseInt(clean.slice(4, 6), 16);
    }
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
      r = 56; g = 214; b = 196;
    }
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const lines = [];
    let current = words[0];

    for (let i = 1; i < words.length; i++) {
      const test = current + " " + words[i];
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        lines.push(current);
        current = words[i];
        if (maxLines && lines.length >= maxLines - 1) {
          const rest = words.slice(i + 1);
          if (rest.length) current += " " + rest.join(" ");
          break;
        }
      }
    }
    lines.push(current);
    return maxLines ? lines.slice(0, maxLines) : lines;
  }

  /**
   * Draw procedural animated demo background when a clip is a synthetic demo scene.
   */
  function drawDemoScene(ctx, clip, sourceTime, w, h, zoomScale) {
    const t = Number(sourceTime) || 0;
    const theme = clip.demoTheme || 0;

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(zoomScale, zoomScale);
    ctx.translate(-w / 2, -h / 2);

    const palettes = [
      ["#071426", "#0d2945", "#38d6c4", "#38bdf8"],
      ["#140d24", "#271746", "#f5a524", "#38d6c4"],
      ["#071b1e", "#0f333a", "#38d6c4", "#8b5cf6"]
    ];
    const pal = palettes[theme % palettes.length];

    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, pal[0]);
    bgGrad.addColorStop(1, pal[1]);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Animated floating aurora orbs
    const orb1X = w * (0.28 + 0.16 * Math.sin(t * 0.9 + theme));
    const orb1Y = h * (0.3 + 0.1 * Math.cos(t * 0.7));
    const r1 = Math.max(w, h) * 0.45;
    const g1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, r1);
    g1.addColorStop(0, hexToRgba(pal[2], 0.34));
    g1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    const orb2X = w * (0.72 + 0.14 * Math.cos(t * 0.8 + theme * 2));
    const orb2Y = h * (0.7 + 0.12 * Math.sin(t * 0.65));
    const r2 = Math.max(w, h) * 0.48;
    const g2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, r2);
    g2.addColorStop(0, hexToRgba(pal[3], 0.28));
    g2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);

    // Subtle studio dot/line grid
    ctx.strokeStyle = "rgba(255,255,255,0.045)";
    ctx.lineWidth = Math.max(1, w * 0.0018);
    const step = Math.round(Math.min(w, h) / 10);
    const drift = (t * 18) % step;
    for (let x = -step + drift; x < w + step; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = -step + drift; y < h + step; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Minimal geometric studio ring
    ctx.strokeStyle = hexToRgba(pal[2], 0.22);
    ctx.lineWidth = Math.max(1.5, w * 0.003);
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.44, Math.min(w, h) * (0.22 + 0.02 * Math.sin(t * 2.2)), 0, Math.PI * 2);
    ctx.stroke();

    // Scene label pill at top
    const pillFont = Math.round(Math.min(w, h) * 0.026);
    ctx.font = `600 ${pillFont}px "JetBrains Mono", monospace`;
    const tagText = clip.demoLabel || `SCENE 0${(theme % 3) + 1}`;
    const tagW = ctx.measureText(tagText).width + pillFont * 1.8;
    const tagH = pillFont * 2.0;
    const tagX = (w - tagW) / 2;
    const tagY = h * 0.08;
    roundRectPath(ctx, tagX, tagY, tagW, tagH, tagH / 2);
    ctx.fillStyle = "rgba(8, 14, 26, 0.55)";
    ctx.fill();
    ctx.strokeStyle = hexToRgba(pal[2], 0.45);
    ctx.lineWidth = Math.max(1, w * 0.002);
    ctx.stroke();

    ctx.fillStyle = pal[2];
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(tagText, w / 2, tagY + tagH / 2);

    ctx.restore();
  }

  /**
   * Draw active video element (or demo scene) with aspect-fill cover crop and smooth zoom punch.
   */
  function drawVideoFrame(ctx, sourceEl, canvasW, canvasH, zoomScale, clip, sourceTime) {
    ctx.fillStyle = "#040812";
    ctx.fillRect(0, 0, canvasW, canvasH);

    const scale = Math.max(1.0, Number(zoomScale) || 1.0);

    if (clip && clip.isDemo) {
      drawDemoScene(ctx, clip, sourceTime, canvasW, canvasH, scale);
    } else if (sourceEl && sourceEl.readyState >= 2 && sourceEl.videoWidth > 0 && sourceEl.videoHeight > 0) {
      const vw = sourceEl.videoWidth;
      const vh = sourceEl.videoHeight;
      const canvasRatio = canvasW / canvasH;
      const videoRatio = vw / vh;

      let drawW = canvasW;
      let drawH = canvasH;
      if (videoRatio > canvasRatio) {
        drawH = canvasH;
        drawW = canvasH * videoRatio;
      } else {
        drawW = canvasW;
        drawH = canvasW / videoRatio;
      }

      drawW *= scale;
      drawH *= scale;

      const dx = (canvasW - drawW) / 2;
      const dy = (canvasH - drawH) / 2;

      ctx.save();
      ctx.drawImage(sourceEl, dx, dy, drawW, drawH);
      ctx.restore();
    } else {
      // Fallback gradient frame while video buffers
      const grad = ctx.createLinearGradient(0, 0, canvasW, canvasH);
      grad.addColorStop(0, "#0b1426");
      grad.addColorStop(1, "#13233e");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvasW, canvasH);
    }

    // Subtle cinematic edge vignette for caption legibility
    const vig = ctx.createRadialGradient(
      canvasW * 0.5,
      canvasH * 0.48,
      Math.min(canvasW, canvasH) * 0.3,
      canvasW * 0.5,
      canvasH * 0.5,
      Math.max(canvasW, canvasH) * 0.78
    );
    vig.addColorStop(0, "rgba(0, 0, 0, 0)");
    vig.addColorStop(1, "rgba(3, 6, 14, 0.44)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, canvasW, canvasH);
  }

  /**
   * Draw kinetic word-by-word captions synced to the edited timeline.
   */
  function drawKineticCaptions(ctx, caption, editedTime, canvasW, canvasH, options) {
    if (!caption || !Array.isArray(caption.words) || caption.words.length === 0) return;

    const opts = options || {};
    const theme = opts.theme || "kinetic_pop";
    const yPct = clamp(Number(opts.yPct) || 76, 15, 92) / 100;
    const userScale = clamp(Number(opts.scale) || 1.0, 0.65, 1.5);

    const minDim = Math.min(canvasW, canvasH);
    const fontSize = Math.round(minDim * 0.072 * userScale);
    const wordGap = Math.round(fontSize * 0.34);
    const maxLineW = canvasW * 0.86;

    const phraseElapsed = Math.max(0, editedTime - caption.startSec);
    const phraseEnter = easeOutBack(clamp(phraseElapsed / 0.16, 0, 1));
    const phraseRemaining = Math.max(0, caption.endSec - editedTime);
    const phraseExit = clamp(phraseRemaining / 0.1, 0, 1);
    const phraseAlpha = clamp(phraseEnter, 0, 1) * phraseExit;

    ctx.save();
    ctx.globalAlpha = phraseAlpha;
    ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    // Measure and lay out words into 1–2 balanced lines
    const measured = caption.words.map((w) => {
      const text = String(w.text || "").trim();
      const width = ctx.measureText(text).width;
      const isActive = editedTime >= w.startSec && editedTime <= w.endSec;
      const isSpoken = editedTime >= w.startSec;
      const activeProg = isActive ? clamp((editedTime - w.startSec) / Math.max(0.08, w.endSec - w.startSec), 0, 1) : 0;
      return { word: w, text, width, isActive, isSpoken, activeProg };
    });

    const lines = [];
    let currentLine = [];
    let currentW = 0;

    for (const item of measured) {
      const addW = currentLine.length ? wordGap + item.width : item.width;
      if (currentLine.length > 0 && currentW + addW > maxLineW) {
        lines.push({ items: currentLine, width: currentW });
        currentLine = [item];
        currentW = item.width;
      } else {
        currentLine.push(item);
        currentW += addW;
      }
    }
    if (currentLine.length) {
      lines.push({ items: currentLine, width: currentW });
    }

    const lineHeight = fontSize * 1.32;
    const totalH = lines.length * lineHeight;
    const baseY = canvasH * yPct - totalH / 2 + lineHeight / 2;

    // Subtle frosted backdrop for Claude Clean theme
    if (theme === "claude_clean") {
      const widest = Math.max(...lines.map((l) => l.width));
      const padX = fontSize * 0.55;
      const padY = fontSize * 0.35;
      roundRectPath(
        ctx,
        (canvasW - widest) / 2 - padX,
        baseY - lineHeight / 2 - padY,
        widest + padX * 2,
        totalH + padY * 2,
        fontSize * 0.38
      );
      ctx.fillStyle = "rgba(8, 14, 26, 0.72)";
      ctx.fill();
      ctx.strokeStyle = "rgba(56, 214, 196, 0.28)";
      ctx.lineWidth = Math.max(1.5, minDim * 0.0025);
      ctx.stroke();
    }

    for (let li = 0; li < lines.length; li++) {
      const line = lines[li];
      let x = (canvasW - line.width) / 2;
      const y = baseY + li * lineHeight;

      for (const item of line.items) {
        const cx = x + item.width / 2;
        const popScale = item.isActive
          ? 1 + 0.13 * Math.sin(clamp(item.activeProg * 2.2, 0, 1) * Math.PI)
          : 1;

        ctx.save();
        ctx.translate(cx, y);
        ctx.scale(popScale, popScale);
        ctx.translate(-item.width / 2, 0);

        const isPower = item.word.highlight;

        // Active word pill highlight for kinetic_pop
        if (theme === "kinetic_pop" && item.isActive) {
          const px = fontSize * 0.24;
          const py = fontSize * 0.18;
          roundRectPath(ctx, -px, -fontSize * 0.54 - py * 0.4, item.width + px * 2, fontSize * 1.08 + py * 0.8, fontSize * 0.24);
          ctx.fillStyle = isPower ? "#f5a524" : "#38d6c4";
          ctx.shadowColor = hexToRgba(isPower ? "#f5a524" : "#38d6c4", 0.5);
          ctx.shadowBlur = fontSize * 0.45;
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        // Crisp dark outline & drop shadow for universal legibility
        if (!(theme === "kinetic_pop" && item.isActive)) {
          ctx.lineWidth = Math.max(4, fontSize * 0.17);
          ctx.lineJoin = "round";
          ctx.strokeStyle = "rgba(4, 8, 18, 0.94)";
          ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
          ctx.shadowBlur = fontSize * 0.28;
          ctx.shadowOffsetY = fontSize * 0.08;
          ctx.strokeText(item.text, 0, 0);
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
        }

        // Fill color by theme
        if (theme === "kinetic_pop") {
          ctx.fillStyle = item.isActive ? "#05141a" : isPower ? "#ffbe4d" : item.isSpoken ? "#ffffff" : "rgba(255,255,255,0.78)";
        } else if (theme === "gold_bold") {
          ctx.fillStyle = item.isActive ? "#ffbe4d" : isPower ? "#38d6c4" : "#ffffff";
        } else {
          // claude_clean
          ctx.fillStyle = item.isActive ? "#38d6c4" : isPower ? "#ffbe4d" : "rgba(241, 245, 249, 0.95)";
        }

        ctx.fillText(item.text, 0, 0);
        ctx.restore();

        x += item.width + wordGap;
      }
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 1: number_counter
     -------------------------------------------------------------------------- */
  function drawNumberCounter(ctx, overlay, localTime, duration, w, h) {
    const accent = overlay.accentColor || "#f5a524";
    const enter = easeOutBack(clamp(localTime / 0.36, 0, 1));
    const exit = easeOutCubic(clamp((duration - localTime) / 0.26, 0, 1));
    const alpha = clamp(enter, 0, 1) * exit;
    const countProg = easeOutExpo(clamp((localTime - 0.08) / Math.max(0.55, duration * 0.68), 0, 1));

    const fromVal = Number(overlay.fromValue) || 0;
    const toVal = Number(overlay.toValue) || 0;
    const currentVal = fromVal + (toVal - fromVal) * countProg;
    const isInt = Number.isInteger(fromVal) && Number.isInteger(toVal);
    const prefix = overlay.prefix || "";
    const suffix = overlay.suffix || "";
    const locale = prefix.includes("₹") ? "en-IN" : "en-US";
    const formattedNum = isInt
      ? Math.round(currentVal).toLocaleString(locale)
      : currentVal.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const displayNum = `${prefix}${formattedNum}${suffix}`;

    const minDim = Math.min(w, h);
    const cardW = Math.min(w * 0.84, minDim * 0.86);
    const cardH = Math.round(minDim * 0.34);
    const cx = w / 2;
    const cy = h * 0.34;
    const slideY = (1 - clamp(enter, 0, 1)) * 28;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy + slideY);
    const sc = 0.9 + 0.1 * clamp(enter, 0, 1);
    ctx.scale(sc, sc);

    // Frosted glass card
    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, minDim * 0.04);
    ctx.fillStyle = "rgba(9, 15, 28, 0.86)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = minDim * 0.06;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Accent border & subtle top glow
    ctx.strokeStyle = hexToRgba(accent, 0.68);
    ctx.lineWidth = Math.max(2, minDim * 0.004);
    ctx.stroke();

    // Accent top bar
    const barW = cardW * 0.38;
    roundRectPath(ctx, -barW / 2, -cardH / 2, barW, Math.max(4, minDim * 0.009), 4);
    ctx.fillStyle = accent;
    ctx.fill();

    // Title eyebrow
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const titleSize = Math.round(minDim * 0.03);
    ctx.font = `700 ${titleSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = accent;
    ctx.fillText(String(overlay.title || "METRIC").toUpperCase().slice(0, 36), 0, -cardH * 0.29);

    // Big animated counter
    let numSize = Math.round(minDim * 0.125);
    ctx.font = `800 ${numSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    while (ctx.measureText(displayNum).width > cardW * 0.86 && numSize > minDim * 0.055) {
      numSize -= 2;
      ctx.font = `800 ${numSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    }
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = hexToRgba(accent, 0.4);
    ctx.shadowBlur = minDim * 0.04;
    ctx.fillText(displayNum, 0, cardH * 0.02);
    ctx.shadowBlur = 0;

    // Progress meter inside card
    const trackW = cardW * 0.72;
    const trackH = Math.max(5, minDim * 0.011);
    const trackY = cardH * 0.27;
    roundRectPath(ctx, -trackW / 2, trackY, trackW, trackH, trackH / 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
    ctx.fill();

    roundRectPath(ctx, -trackW / 2, trackY, Math.max(trackH, trackW * countProg), trackH, trackH / 2);
    ctx.fillStyle = accent;
    ctx.fill();

    // Optional subtitle
    if (overlay.subtitle) {
      const subSize = Math.round(minDim * 0.026);
      ctx.font = `500 ${subSize}px "Inter", sans-serif`;
      ctx.fillStyle = "rgba(226, 232, 240, 0.82)";
      ctx.fillText(String(overlay.subtitle).slice(0, 52), 0, cardH * 0.39);
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 2: headline_wall
     -------------------------------------------------------------------------- */
  function drawHeadlineWall(ctx, overlay, localTime, duration, w, h) {
    const accent = overlay.accentColor || "#38d6c4";
    const enter = easeOutExpo(clamp(localTime / 0.34, 0, 1));
    const exit = easeOutCubic(clamp((duration - localTime) / 0.26, 0, 1));
    const alpha = enter * exit;

    const minDim = Math.min(w, h);
    const cardW = w * 0.88;
    const cx = w / 2;
    const cy = h * 0.36;

    ctx.save();
    ctx.globalAlpha = alpha;

    // Subtle full-width cinematic dark veil behind headline
    const veilH = minDim * 0.44;
    const veilGrad = ctx.createLinearGradient(0, cy - veilH * 0.75, 0, cy + veilH * 0.75);
    veilGrad.addColorStop(0, "rgba(6, 11, 20, 0)");
    veilGrad.addColorStop(0.25, "rgba(6, 11, 20, 0.78)");
    veilGrad.addColorStop(0.75, "rgba(6, 11, 20, 0.78)");
    veilGrad.addColorStop(1, "rgba(6, 11, 20, 0)");
    ctx.fillStyle = veilGrad;
    ctx.fillRect(0, cy - veilH * 0.75, w, veilH * 1.5);

    const slideX = (1 - enter) * -32;
    ctx.translate(cx + slideX, cy);

    // Animated accent badge / subtitle above
    if (overlay.subtitle) {
      const tagSize = Math.round(minDim * 0.028);
      ctx.font = `700 ${tagSize}px "JetBrains Mono", monospace`;
      const tagText = String(overlay.subtitle).toUpperCase().slice(0, 42);
      const tagW = ctx.measureText(tagText).width + tagSize * 1.8;
      const tagH = tagSize * 2.05;
      roundRectPath(ctx, -tagW / 2, -minDim * 0.14, tagW, tagH, tagH / 2);
      ctx.fillStyle = hexToRgba(accent, 0.18);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(accent, 0.7);
      ctx.lineWidth = Math.max(1.5, minDim * 0.003);
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tagText, 0, -minDim * 0.14 + tagH / 2);
    }

    // Main bold editorial headline
    const headSize = Math.round(minDim * 0.088);
    ctx.font = `800 ${headSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lines = wrapLines(ctx, String(overlay.title || "KEY INSIGHT").toUpperCase(), cardW, 3);
    const lh = headSize * 1.14;
    const startY = -((lines.length - 1) * lh) / 2 + minDim * 0.03;

    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = minDim * 0.04;
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], 0, startY + i * lh);
    }
    ctx.shadowBlur = 0;

    // Animated wipe accent bar underneath
    const wipeW = Math.min(cardW * 0.56, minDim * 0.52) * enter;
    const barY = startY + (lines.length - 0.5) * lh + minDim * 0.035;
    roundRectPath(ctx, -wipeW / 2, barY, wipeW, Math.max(5, minDim * 0.011), 6);
    ctx.fillStyle = accent;
    ctx.shadowColor = hexToRgba(accent, 0.55);
    ctx.shadowBlur = minDim * 0.03;
    ctx.fill();

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 3: glass_card
     -------------------------------------------------------------------------- */
  function drawGlassCard(ctx, overlay, localTime, duration, w, h) {
    const accent = overlay.accentColor || "#38d6c4";
    const enter = easeOutExpo(clamp(localTime / 0.36, 0, 1));
    const exit = easeOutCubic(clamp((duration - localTime) / 0.28, 0, 1));
    const alpha = enter * exit;

    const minDim = Math.min(w, h);
    const bullets = Array.isArray(overlay.bullets) && overlay.bullets.length
      ? overlay.bullets.slice(0, 3)
      : ["Key insight synced to timeline"];

    const cardW = Math.min(w * 0.86, minDim * 0.88);
    const padX = Math.round(minDim * 0.055);
    const padY = Math.round(minDim * 0.048);
    const titleSize = Math.round(minDim * 0.046);
    const subSize = Math.round(minDim * 0.028);
    const bulletSize = Math.round(minDim * 0.033);
    const rowH = Math.round(bulletSize * 2.05);

    const headerH = titleSize * 1.4 + (overlay.subtitle ? subSize * 1.55 : 0);
    const cardH = padY * 2 + headerH + bullets.length * rowH + minDim * 0.025;
    const x = (w - cardW) / 2;
    const y = h * 0.22 + (1 - enter) * 26;

    ctx.save();
    ctx.globalAlpha = alpha;

    // Glass body
    roundRectPath(ctx, x, y, cardW, cardH, minDim * 0.04);
    ctx.fillStyle = "rgba(10, 17, 32, 0.86)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.58)";
    ctx.shadowBlur = minDim * 0.065;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = hexToRgba(accent, 0.52);
    ctx.lineWidth = Math.max(1.8, minDim * 0.0035);
    ctx.stroke();

    // Left vertical accent edge strip
    roundRectPath(ctx, x, y + minDim * 0.035, Math.max(5, minDim * 0.01), cardH - minDim * 0.07, 4);
    ctx.fillStyle = accent;
    ctx.fill();

    // Title
    let cursorY = y + padY + titleSize * 0.5;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(String(overlay.title || "Takeaways").slice(0, 34), x + padX, cursorY);

    cursorY += titleSize * 0.9;
    if (overlay.subtitle) {
      ctx.font = `600 ${subSize}px "JetBrains Mono", monospace`;
      ctx.fillStyle = accent;
      ctx.fillText(String(overlay.subtitle).slice(0, 48), x + padX, cursorY);
      cursorY += subSize * 1.45;
    } else {
      cursorY += minDim * 0.02;
    }

    // Subtle divider
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + padX, cursorY - minDim * 0.01);
    ctx.lineTo(x + cardW - padX, cursorY - minDim * 0.01);
    ctx.stroke();

    cursorY += minDim * 0.032;

    // Staggered bullet items
    ctx.font = `600 ${bulletSize}px "Inter", sans-serif`;
    for (let i = 0; i < bullets.length; i++) {
      const delay = 0.14 + i * 0.2;
      const bEnter = easeOutExpo(clamp((localTime - delay) / 0.3, 0, 1));
      const bx = x + padX + (1 - bEnter) * 18;
      const by = cursorY + i * rowH;

      ctx.save();
      ctx.globalAlpha = alpha * bEnter;

      // Bullet icon pill
      const badgeR = bulletSize * 0.44;
      ctx.beginPath();
      ctx.arc(bx + badgeR, by, badgeR, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(accent, 0.2);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(1.5, minDim * 0.003);
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.font = `700 ${Math.round(bulletSize * 0.72)}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.fillText(String(i + 1), bx + badgeR, by + 1);

      ctx.textAlign = "left";
      ctx.font = `600 ${bulletSize}px "Inter", sans-serif`;
      ctx.fillStyle = "#e8f0fa";
      const textMaxW = cardW - padX * 2 - badgeR * 3;
      let txt = String(bullets[i]);
      while (ctx.measureText(txt).width > textMaxW && txt.length > 6) {
        txt = txt.slice(0, -2) + "…";
      }
      ctx.fillText(txt, bx + badgeR * 2.8, by);
      ctx.restore();
    }

    ctx.restore();
  }

  /**
   * Dispatch active motion-graphic overlay renderer.
   */
  function drawMotionOverlay(ctx, overlay, editedTime, canvasW, canvasH) {
    if (!overlay) return;
    const localTime = editedTime - overlay.startSec;
    const duration = Math.max(0.4, overlay.endSec - overlay.startSec);
    if (localTime < 0 || localTime > duration) return;

    if (overlay.type === "number_counter") {
      drawNumberCounter(ctx, overlay, localTime, duration, canvasW, canvasH);
    } else if (overlay.type === "glass_card") {
      drawGlassCard(ctx, overlay, localTime, duration, canvasW, canvasH);
    } else {
      drawHeadlineWall(ctx, overlay, localTime, duration, canvasW, canvasH);
    }
  }

  /**
   * Optional Reels / Shorts safe-zone guide (preview-only, never exported).
   */
  function drawSafeZones(ctx, w, h, aspectRatio) {
    ctx.save();
    ctx.strokeStyle = "rgba(56, 214, 196, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);

    if (aspectRatio === "9:16") {
      const topSafe = h * 0.13;
      const bottomSafe = h * 0.8;
      const rightSafe = w * 0.84;
      ctx.strokeRect(w * 0.05, topSafe, rightSafe - w * 0.05, bottomSafe - topSafe);

      ctx.fillStyle = "rgba(56, 214, 196, 0.78)";
      ctx.font = `600 ${Math.round(w * 0.024)}px "JetBrains Mono", monospace`;
      ctx.fillText("REELS / SHORTS SAFE ZONE", w * 0.07, topSafe + 16);
    } else {
      const pad = Math.min(w, h) * 0.08;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    }
    ctx.restore();
  }

  /**
   * Subtle Taxtron watermark for Free 720p Preview exports.
   * Omitted entirely on 1080p HD watermark-free exports.
   */
  function drawWatermark(ctx, w, h) {
    const minDim = Math.min(w, h);
    const fontSize = Math.round(minDim * 0.025);
    const label = "Taxtron AI • taxtron.in/edit";

    ctx.save();
    ctx.font = `700 ${fontSize}px "Inter", sans-serif`;
    const tw = ctx.measureText(label).width;
    const padX = fontSize * 0.9;
    const padY = fontSize * 0.55;
    const bw = tw + padX * 2;
    const bh = fontSize + padY * 2;
    const x = w - bw - minDim * 0.04;
    const y = minDim * 0.04;

    roundRectPath(ctx, x, y, bw, bh, bh / 2);
    ctx.fillStyle = "rgba(8, 14, 26, 0.62)";
    ctx.fill();
    ctx.strokeStyle = "rgba(56, 214, 196, 0.45)";
    ctx.lineWidth = Math.max(1, minDim * 0.002);
    ctx.stroke();

    ctx.fillStyle = "rgba(238, 244, 252, 0.9)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x + bw / 2, y + bh / 2);
    ctx.restore();
  }

  /**
   * Render a complete composite frame (video + motion graphics + captions + optional guides/watermark).
   */
  function renderCompositeFrame(ctx, params) {
    const {
      canvasW,
      canvasH,
      edl,
      editedTime,
      clipsMap,
      getVideoElement,
      showCaptions = true,
      showOverlays = true,
      showSafeZones = false,
      watermark = false,
      aspectRatio = "9:16",
      captionOptions = {}
    } = params;

    const mapped = global.TaxtronEDL.mapEditedTimeToSource(edl, editedTime);
    if (!mapped) {
      ctx.fillStyle = "#040812";
      ctx.fillRect(0, 0, canvasW, canvasH);
      return null;
    }

    const clip = clipsMap.get(mapped.cut.clipId);
    const zoomScale = global.TaxtronEDL.getZoomScale(mapped.cut, mapped.localProgress);
    const videoEl = typeof getVideoElement === "function" ? getVideoElement(mapped.cut.clipId) : null;

    drawVideoFrame(ctx, videoEl, canvasW, canvasH, zoomScale, clip, mapped.sourceTime);

    if (showOverlays) {
      const overlays = global.TaxtronEDL.getActiveOverlays(edl, editedTime);
      for (const ov of overlays) {
        drawMotionOverlay(ctx, ov, editedTime, canvasW, canvasH);
      }
    }

    if (showCaptions) {
      const caption = global.TaxtronEDL.getActiveCaption(edl, editedTime);
      if (caption) {
        drawKineticCaptions(ctx, caption, editedTime, canvasW, canvasH, captionOptions);
      }
    }

    if (watermark) {
      drawWatermark(ctx, canvasW, canvasH);
    }

    if (showSafeZones) {
      drawSafeZones(ctx, canvasW, canvasH, aspectRatio);
    }

    return mapped;
  }

  global.TaxtronMotion = {
    drawVideoFrame,
    drawKineticCaptions,
    drawMotionOverlay,
    drawSafeZones,
    drawWatermark,
    renderCompositeFrame
  };
})(window);
