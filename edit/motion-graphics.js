/* ============================================================================
   Belvoid Studio — Canvas 2D Compositor & Motion Graphics Engine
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

  let globalLastFrameCanvas = null;

  function drawCoverMedia(ctx, media, mediaW, mediaH, canvasW, canvasH, scale, panXPct = 0) {
    if (!media || !mediaW || !mediaH) return false;
    const canvasRatio = canvasW / canvasH;
    const mediaRatio = mediaW / mediaH;

    let drawW = canvasW;
    let drawH = canvasH;
    if (mediaRatio > canvasRatio) {
      drawH = canvasH;
      drawW = canvasH * mediaRatio;
    } else {
      drawW = canvasW;
      drawH = canvasW / mediaRatio;
    }

    drawW *= scale;
    drawH *= scale;

    const maxShiftX = Math.max(0, (drawW - canvasW) / 2);
    const shiftX = clamp((Number(panXPct) || 0) * canvasW, -maxShiftX, maxShiftX);
    const dx = (canvasW - drawW) / 2 - shiftX;
    const dy = (canvasH - drawH) / 2;

    ctx.save();
    ctx.drawImage(media, dx, dy, drawW, drawH);
    ctx.restore();
    return true;
  }

  function cacheFrameSnapshot(targetCanvas, sourceEl) {
    const sw = sourceEl.videoWidth;
    const sh = sourceEl.videoHeight;
    if (!sw || !sh) return targetCanvas;
    // Cap snapshot dimensions to 720px on long edge so caching stays fast & lightweight
    const maxEdge = 720;
    const ratio = Math.min(1, maxEdge / Math.max(sw, sh));
    const cw = Math.max(2, Math.round(sw * ratio));
    const ch = Math.max(2, Math.round(sh * ratio));
    const canvas = targetCanvas || document.createElement("canvas");
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    const cctx = canvas.getContext("2d", { alpha: false });
    if (cctx) {
      try {
        cctx.drawImage(sourceEl, 0, 0, cw, ch);
      } catch {
        // ignore transient frame read errors
      }
    }
    return canvas;
  }

  /**
   * Draw active video element (or demo scene) with aspect-fill cover crop and smooth zoom punch.
   * Always draws the crisp, unobstructed video frame first without any full-screen dark veil.
   * Never drops to a blank dark frame while footage exists: falls back to the clip's last
   * decoded frame, nearest valid clip frame, clip thumbnail, or last rendered good frame.
   */
  function drawVideoFrame(ctx, sourceEl, canvasW, canvasH, zoomScale, clip, sourceTime, fallbackCtx, panXPct = 0) {
    const scale = Math.max(1.0, Number(zoomScale) || 1.0);
    let drewVideo = false;

    if (clip && clip.isDemo) {
      drawDemoScene(ctx, clip, sourceTime, canvasW, canvasH, scale);
      drewVideo = true;
    } else if (sourceEl && sourceEl.readyState >= 2 && sourceEl.videoWidth > 0 && sourceEl.videoHeight > 0) {
      drewVideo = drawCoverMedia(ctx, sourceEl, sourceEl.videoWidth, sourceEl.videoHeight, canvasW, canvasH, scale, panXPct);
      if (drewVideo) {
        if (clip) {
          clip._lastFrameCanvas = cacheFrameSnapshot(clip._lastFrameCanvas, sourceEl);
        }
        globalLastFrameCanvas = cacheFrameSnapshot(globalLastFrameCanvas, sourceEl);
      }
    }

    // Fallback 1: same clip's high-res last decoded frame
    if (!drewVideo && clip && clip._lastFrameCanvas && clip._lastFrameCanvas.width > 0) {
      drewVideo = drawCoverMedia(
        ctx,
        clip._lastFrameCanvas,
        clip._lastFrameCanvas.width,
        clip._lastFrameCanvas.height,
        canvasW,
        canvasH,
        scale,
        panXPct
      );
    }

    // Fallback 2: global last rendered good video frame
    if (!drewVideo && globalLastFrameCanvas && globalLastFrameCanvas.width > 0) {
      drewVideo = drawCoverMedia(
        ctx,
        globalLastFrameCanvas,
        globalLastFrameCanvas.width,
        globalLastFrameCanvas.height,
        canvasW,
        canvasH,
        scale,
        panXPct
      );
    }

    // Fallback 3: nearest valid clip's live video or cached frame in clipsMap
    if (!drewVideo && fallbackCtx && fallbackCtx.clipsMap instanceof Map) {
      for (const candidate of fallbackCtx.clipsMap.values()) {
        const candVid =
          typeof fallbackCtx.getVideoElement === "function" ? fallbackCtx.getVideoElement(candidate.clipId) : null;
        if (candVid && candVid.readyState >= 2 && candVid.videoWidth > 0 && candVid.videoHeight > 0) {
          drewVideo = drawCoverMedia(ctx, candVid, candVid.videoWidth, candVid.videoHeight, canvasW, canvasH, scale, panXPct);
          if (drewVideo) {
            globalLastFrameCanvas = cacheFrameSnapshot(globalLastFrameCanvas, candVid);
            break;
          }
        }
        if (candidate._lastFrameCanvas && candidate._lastFrameCanvas.width > 0) {
          drewVideo = drawCoverMedia(
            ctx,
            candidate._lastFrameCanvas,
            candidate._lastFrameCanvas.width,
            candidate._lastFrameCanvas.height,
            canvasW,
            canvasH,
            scale
          );
          if (drewVideo) break;
        }
      }
    }

    // Fallback 4: clip's extracted thumbnail image
    if (!drewVideo && clip && clip._thumbImg && clip._thumbImg.complete && clip._thumbImg.naturalWidth > 0) {
      drewVideo = drawCoverMedia(
        ctx,
        clip._thumbImg,
        clip._thumbImg.naturalWidth,
        clip._thumbImg.naturalHeight,
        canvasW,
        canvasH,
        scale
      );
    }

    // Final fallback only if zero footage exists in the project
    if (!drewVideo) {
      const grad = ctx.createLinearGradient(0, 0, canvasW, canvasH);
      grad.addColorStop(0, "#0b1426");
      grad.addColorStop(1, "#13233e");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvasW, canvasH);
    }
  }

  const DEVANAGARI_RE = /[\u0900-\u097F]/;

  function hasDevanagariText(text) {
    return DEVANAGARI_RE.test(String(text || ""));
  }

  function getCanvasFontStack(text, baseStack) {
    const fallback = baseStack || '"Plus Jakarta Sans", "Inter", sans-serif';
    return hasDevanagariText(text) ? `"Noto Sans Devanagari", ${fallback}` : fallback;
  }

  function getCaptionFontStack(text) {
    return getCanvasFontStack(text, '"Plus Jakarta Sans", "Inter", sans-serif');
  }

  /**
   * Spring-pop scale emphasis aligned with Modal ASS/libass (\t(0,95,\fscx112\fscy112)):
   * Active spoken words spring-pop over 95ms and settle at 1.12x (112%),
   * while highlighted power words maintain subtle 1.06x emphasis.
   */
  function getCaptionWordSpringScale(isActive, isPower, wordElapsedSec, theme) {
    if (isActive) {
      const t = clamp((Number(wordElapsedSec) || 0) / 0.095, 0, 1);
      if (theme === "vlog_natural") {
        return 1 + 0.06 * easeOutCubic(t);
      }
      return 1 + 0.12 * easeOutBack(t);
    }
    if (isPower) {
      return theme === "vlog_natural" ? 1.03 : 1.06;
    }
    return 1.0;
  }

  /**
   * Enforce 9:16 Reels/Shorts safe-zone clearance (yPct <= 78, bottom <= 0.80*H, width <= 0.78*W)
   * matching Modal `_build_ass_subtitles` and `drawSafeZones`.
   */
  function computeCaptionSafePosition(canvasW, canvasH, options, totalH, lineHeight, padY) {
    const opts = options || {};
    const isPortrait916 = opts.aspectRatio === "9:16" || (!opts.aspectRatio && canvasH > canvasW);
    const maxYPct = isPortrait916 ? 78 : 86;
    const rawY = Number(opts.yPct);
    const clampedYPct = clamp(Number.isFinite(rawY) ? rawY : 76, 20, maxYPct);
    const yFrac = clampedYPct / 100;
    const maxLineW = canvasW * (isPortrait916 ? 0.78 : 0.84);
    const topSafeY = canvasH * (isPortrait916 ? 0.13 : 0.08);
    const bottomSafeY = canvasH * (isPortrait916 ? 0.80 : 0.92);
    const safeTotalH = Math.max(0, Number(totalH) || 0);
    const safeLineH = Math.max(1, Number(lineHeight) || 1);
    const safePadY = Math.max(0, Number(padY) || 0);

    const rawBaseY = canvasH * yFrac - safeTotalH / 2 + safeLineH / 2;
    const minBaseY = topSafeY + safeLineH / 2 + safePadY;
    const maxBaseY = bottomSafeY - (safeTotalH - safeLineH / 2) - safePadY;
    const baseY = maxBaseY >= minBaseY ? clamp(rawBaseY, minBaseY, maxBaseY) : rawBaseY;

    return {
      isPortrait916,
      maxYPct,
      yPct: clampedYPct,
      maxLineW,
      topSafeY,
      bottomSafeY,
      baseY
    };
  }

  /**
   * Draw kinetic word-by-word captions synced to the edited timeline.
   */
  function drawKineticCaptions(ctx, caption, editedTime, canvasW, canvasH, options) {
    if (!caption || !Array.isArray(caption.words) || caption.words.length === 0) return;

    const opts = options || {};
    const theme = opts.theme || "kinetic_pop";
    const userScale = clamp(Number(opts.scale) || 1.0, 0.65, 1.5);

    const minDim = Math.min(canvasW, canvasH);
    const fontSize = Math.round(minDim * 0.072 * userScale);
    const wordGap = Math.round(fontSize * 0.34);
    const lineHeight = fontSize * 1.32;
    const safeMetricsPre = computeCaptionSafePosition(canvasW, canvasH, opts, lineHeight, lineHeight, 0);
    const maxLineW = safeMetricsPre.maxLineW;

    const phraseElapsed = Math.max(0, editedTime - caption.startSec);
    const phraseEnter = easeOutBack(clamp(phraseElapsed / 0.16, 0, 1));
    const phraseRemaining = Math.max(0, caption.endSec - editedTime);
    const phraseExit = clamp(phraseRemaining / 0.1, 0, 1);
    const phraseAlpha = clamp(phraseEnter, 0, 1) * phraseExit;

    const phraseText = caption.words.map((w) => String(w.text || "").trim()).join(" ");
    const captionFontStack = getCaptionFontStack(phraseText);

    ctx.save();
    ctx.globalAlpha = phraseAlpha;
    ctx.font = `800 ${fontSize}px ${captionFontStack}`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    // Measure and lay out words into 1–2 balanced lines
    const measured = caption.words.map((w) => {
      const text = String(w.text || "").trim();
      const width = ctx.measureText(text).width;
      const isActive = editedTime >= w.startSec && editedTime <= w.endSec;
      const isSpoken = editedTime >= w.startSec;
      const wordElapsed = isActive ? Math.max(0, editedTime - w.startSec) : 0;
      const activeProg = isActive ? clamp(wordElapsed / Math.max(0.08, w.endSec - w.startSec), 0, 1) : 0;
      const popScale = getCaptionWordSpringScale(isActive, Boolean(w.highlight), wordElapsed, theme);
      // Lay out popped words at their drawn size so they never cover the gap to the next word.
      return { word: w, text, width: width * popScale, textWidth: width, popScale, isActive, isSpoken, wordElapsed, activeProg };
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

    const totalH = lines.length * lineHeight;
    const backdropPadY = theme === "claude_clean" || theme === "brand_clean" ? fontSize * 0.32 : fontSize * 0.18;
    const safeMetrics = computeCaptionSafePosition(canvasW, canvasH, opts, totalH, lineHeight, backdropPadY);
    const baseY = safeMetrics.baseY;

    // Subtle compact frosted backdrop for Claude Clean & Brand Clean themes (never full-screen)
    if (theme === "claude_clean" || theme === "brand_clean") {
      const widest = Math.max(...lines.map((l) => l.width));
      const padX = fontSize * 0.52;
      const padY = fontSize * 0.32;
      const bx = (canvasW - widest) / 2 - padX;
      const by = baseY - lineHeight / 2 - padY;
      const bw = widest + padX * 2;
      const bh = totalH + padY * 2;
      roundRectPath(ctx, bx, by, bw, bh, fontSize * 0.34);
      ctx.fillStyle = theme === "brand_clean" ? "rgba(8, 13, 24, 0.62)" : "rgba(8, 14, 26, 0.68)";
      ctx.fill();
      ctx.strokeStyle = theme === "brand_clean" ? "rgba(245, 165, 36, 0.42)" : "rgba(56, 214, 196, 0.28)";
      ctx.lineWidth = Math.max(1.5, minDim * 0.0025);
      ctx.stroke();

      if (theme === "brand_clean") {
        // Sleek left brand accent bar
        roundRectPath(ctx, bx + 2, by + bh * 0.18, Math.max(3.5, minDim * 0.007), bh * 0.64, 3);
        ctx.fillStyle = "#f5a524";
        ctx.fill();
      }
    }

    for (let li = 0; li < lines.length; li++) {
      const line = lines[li];
      let x = (canvasW - line.width) / 2;
      const y = baseY + li * lineHeight;

      for (const item of line.items) {
        const cx = x + item.width / 2;
        const popScale = item.popScale;

        ctx.save();
        ctx.translate(cx, y);
        ctx.scale(popScale, popScale);
        if (theme === "depth_3d") {
          // Subtle perspective tilt & italic shear strictly bounded inside safe margins
          const tiltY = item.isActive ? -0.045 : -0.025;
          ctx.transform(1, tiltY, -0.09, 1, 0, 0);
        }
        ctx.translate(-item.textWidth / 2, 0);

        const isPower = item.word.highlight;

        // Active word pill highlight for kinetic_pop & subtle warm pill for vlog_natural
        if (theme === "kinetic_pop" && item.isActive) {
          const px = fontSize * 0.24;
          const py = fontSize * 0.18;
          roundRectPath(ctx, -px, -fontSize * 0.54 - py * 0.4, item.textWidth + px * 2, fontSize * 1.08 + py * 0.8, fontSize * 0.24);
          ctx.fillStyle = isPower ? "#f5a524" : "#38d6c4";
          ctx.shadowColor = hexToRgba(isPower ? "#f5a524" : "#38d6c4", 0.5);
          ctx.shadowBlur = fontSize * 0.45;
          ctx.fill();
          ctx.shadowBlur = 0;
        } else if (theme === "vlog_natural" && item.isActive) {
          const px = fontSize * 0.2;
          const py = fontSize * 0.12;
          roundRectPath(ctx, -px, -fontSize * 0.5 - py * 0.4, item.textWidth + px * 2, fontSize * 1.0 + py * 0.8, fontSize * 0.28);
          ctx.fillStyle = isPower ? "rgba(245, 165, 36, 0.26)" : "rgba(56, 214, 196, 0.24)";
          ctx.fill();
        }

        if (theme === "depth_3d") {
          // 3D Depth Captions: multi-layer extrusion stack + drop shadow + crisp specular bevel face
          const depthLayers = Math.max(4, Math.round(fontSize * 0.12));
          const stepX = Math.max(1.2, fontSize * 0.024);
          const stepY = Math.max(1.4, fontSize * 0.028);

          // Soft ambient floor shadow behind extrusion
          ctx.save();
          ctx.fillStyle = "rgba(3, 7, 16, 0.58)";
          ctx.shadowColor = "rgba(0, 0, 0, 0.72)";
          ctx.shadowBlur = fontSize * 0.34;
          ctx.fillText(item.text, depthLayers * stepX + 2, depthLayers * stepY + 4);
          ctx.restore();

          // Extruded 3D side layers (back to front)
          const sideColor = item.isActive
            ? isPower
              ? "#9a5607"
              : "#0f7268"
            : isPower
            ? "#7c470b"
            : "#17253e";
          for (let d = depthLayers; d >= 1; d--) {
            ctx.fillStyle = d === depthLayers ? "rgba(5, 10, 22, 0.92)" : sideColor;
            ctx.fillText(item.text, d * stepX, d * stepY);
          }

          // Outer edge stroke for crisp legibility over bright footage
          ctx.lineWidth = Math.max(2.5, fontSize * 0.09);
          ctx.lineJoin = "round";
          ctx.strokeStyle = "rgba(5, 10, 22, 0.9)";
          ctx.strokeText(item.text, 0, 0);

          // Top bright gradient face
          const faceGrad = ctx.createLinearGradient(0, -fontSize * 0.55, 0, fontSize * 0.55);
          if (item.isActive) {
            faceGrad.addColorStop(0, "#ffffff");
            faceGrad.addColorStop(0.55, isPower ? "#ffd166" : "#5ef2e0");
            faceGrad.addColorStop(1, isPower ? "#f59e0b" : "#14b8a6");
          } else if (isPower) {
            faceGrad.addColorStop(0, "#fff4cc");
            faceGrad.addColorStop(1, "#f5a524");
          } else {
            faceGrad.addColorStop(0, "#ffffff");
            faceGrad.addColorStop(1, "#cbd5e1");
          }
          ctx.fillStyle = faceGrad;
          ctx.fillText(item.text, 0, 0);
        } else {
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
          } else if (theme === "vlog_natural") {
            ctx.fillStyle = item.isActive ? (isPower ? "#ffcf66" : "#67f0df") : isPower ? "#ffbe4d" : "#f8fafc";
          } else if (theme === "brand_clean") {
            ctx.fillStyle = item.isActive ? "#f5a524" : isPower ? "#38d6c4" : "#f8fafc";
          } else {
            // claude_clean
            ctx.fillStyle = item.isActive ? "#38d6c4" : isPower ? "#ffbe4d" : "rgba(241, 245, 249, 0.95)";
          }

          ctx.fillText(item.text, 0, 0);
        }
        ctx.restore();

        x += item.width + wordGap;
      }
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 1: number_counter (Translucent Lower-Third Badge)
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
    const isPortrait = h >= w;
    const cardW = Math.min(w * 0.78, minDim * 0.78);
    const cardH = Math.round(minDim * 0.27);
    const cx = w / 2;
    const cy = isPortrait ? h * 0.59 : h * 0.58;
    const slideY = (1 - clamp(enter, 0, 1)) * 22;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy + slideY);
    const sc = 0.92 + 0.08 * clamp(enter, 0, 1);
    ctx.scale(sc, sc);

    // Compact translucent glass card — underlying video stays clearly visible
    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, minDim * 0.036);
    ctx.fillStyle = "rgba(9, 15, 28, 0.58)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
    ctx.shadowBlur = minDim * 0.045;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Accent border
    ctx.strokeStyle = hexToRgba(accent, 0.75);
    ctx.lineWidth = Math.max(2, minDim * 0.0038);
    ctx.stroke();

    // Accent top bar
    const barW = cardW * 0.34;
    roundRectPath(ctx, -barW / 2, -cardH / 2, barW, Math.max(3.5, minDim * 0.008), 4);
    ctx.fillStyle = accent;
    ctx.fill();

    // Title eyebrow
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const titleSize = Math.round(minDim * 0.027);
    ctx.font = `700 ${titleSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = accent;
    ctx.fillText(String(overlay.title || "METRIC").toUpperCase().slice(0, 36), 0, -cardH * 0.3);

    // Big animated counter
    let numSize = Math.round(minDim * 0.105);
    ctx.font = `800 ${numSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    while (ctx.measureText(displayNum).width > cardW * 0.86 && numSize > minDim * 0.05) {
      numSize -= 2;
      ctx.font = `800 ${numSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    }
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = minDim * 0.025;
    ctx.fillText(displayNum, 0, cardH * 0.01);
    ctx.shadowBlur = 0;

    // Progress meter inside card
    const trackW = cardW * 0.7;
    const trackH = Math.max(4, minDim * 0.009);
    const trackY = cardH * 0.27;
    roundRectPath(ctx, -trackW / 2, trackY, trackW, trackH, trackH / 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
    ctx.fill();

    roundRectPath(ctx, -trackW / 2, trackY, Math.max(trackH, trackW * countProg), trackH, trackH / 2);
    ctx.fillStyle = accent;
    ctx.fill();

    // Optional subtitle
    if (overlay.subtitle) {
      const subSize = Math.round(minDim * 0.023);
      ctx.font = `500 ${subSize}px "Inter", sans-serif`;
      ctx.fillStyle = "rgba(238, 244, 252, 0.9)";
      ctx.fillText(String(overlay.subtitle).slice(0, 52), 0, cardH * 0.4);
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 2: headline_wall (Compact Floating Banner — No Opaque Veil)
     -------------------------------------------------------------------------- */
  function drawHeadlineWall(ctx, overlay, localTime, duration, w, h) {
    const accent = overlay.accentColor || "#38d6c4";
    const enter = easeOutExpo(clamp(localTime / 0.34, 0, 1));
    const exit = easeOutCubic(clamp((duration - localTime) / 0.26, 0, 1));
    const alpha = enter * exit;

    const minDim = Math.min(w, h);
    const isPortrait = h >= w;
    const maxTextW = w * 0.78;
    const cx = w / 2;
    const cy = isPortrait ? h * 0.21 : h * 0.22;

    ctx.save();
    ctx.globalAlpha = alpha;

    const headSize = Math.round(minDim * 0.068);
    ctx.font = `800 ${headSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    const lines = wrapLines(ctx, String(overlay.title || "KEY INSIGHT").toUpperCase(), maxTextW, 2);
    const lh = headSize * 1.16;

    const tagSize = Math.round(minDim * 0.024);
    const hasSub = Boolean(overlay.subtitle);
    const padX = Math.round(minDim * 0.05);
    const padY = Math.round(minDim * 0.032);
    const widestLine = Math.max(...lines.map((l) => ctx.measureText(l).width), minDim * 0.36);
    const cardW = Math.min(w * 0.86, widestLine + padX * 2);
    const cardH = padY * 2 + lines.length * lh + (hasSub ? tagSize * 1.9 : 0) + minDim * 0.028;

    const slideY = (1 - enter) * -18;
    ctx.translate(cx, cy + slideY);

    // Compact translucent floating banner — never covers the full video frame
    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, minDim * 0.034);
    ctx.fillStyle = "rgba(8, 14, 26, 0.56)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
    ctx.shadowBlur = minDim * 0.04;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = hexToRgba(accent, 0.62);
    ctx.lineWidth = Math.max(1.5, minDim * 0.003);
    ctx.stroke();

    let cursorY = -cardH / 2 + padY;

    // Animated accent eyebrow badge
    if (hasSub) {
      ctx.font = `700 ${tagSize}px "JetBrains Mono", monospace`;
      const tagText = String(overlay.subtitle).toUpperCase().slice(0, 42);
      ctx.fillStyle = accent;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tagText, 0, cursorY + tagSize * 0.55);
      cursorY += tagSize * 1.7;
    }

    // Crisp editorial headline
    ctx.font = `800 ${headSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = minDim * 0.024;
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], 0, cursorY + lh * 0.5 + i * lh);
    }
    ctx.shadowBlur = 0;

    // Animated wipe accent bar underneath
    const wipeW = Math.min(cardW * 0.52, minDim * 0.45) * enter;
    const barY = cardH / 2 - padY * 0.55;
    roundRectPath(ctx, -wipeW / 2, barY, wipeW, Math.max(4, minDim * 0.009), 5);
    ctx.fillStyle = accent;
    ctx.fill();

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 3: glass_card (Translucent Lower-Third Bullet Card)
     -------------------------------------------------------------------------- */
  function drawGlassCard(ctx, overlay, localTime, duration, w, h) {
    const accent = overlay.accentColor || "#38d6c4";
    const enter = easeOutExpo(clamp(localTime / 0.36, 0, 1));
    const exit = easeOutCubic(clamp((duration - localTime) / 0.28, 0, 1));
    const alpha = enter * exit;

    const minDim = Math.min(w, h);
    const isPortrait = h >= w;
    const bullets = Array.isArray(overlay.bullets) && overlay.bullets.length
      ? overlay.bullets.slice(0, 3)
      : ["Key insight synced to timeline"];

    const cardW = Math.min(w * 0.84, minDim * 0.84);
    const padX = Math.round(minDim * 0.048);
    const padY = Math.round(minDim * 0.036);
    const titleSize = Math.round(minDim * 0.041);
    const subSize = Math.round(minDim * 0.024);
    const bulletSize = Math.round(minDim * 0.029);
    const rowH = Math.round(bulletSize * 1.9);

    const headerH = titleSize * 1.3 + (overlay.subtitle ? subSize * 1.45 : 0);
    const cardH = padY * 2 + headerH + bullets.length * rowH + minDim * 0.02;
    const x = (w - cardW) / 2;
    // Lower-third placement (above kinetic captions) so the speaker/subject in upper/mid frame stays clear
    const targetBottom = isPortrait ? h * 0.69 : h * 0.72;
    const y = Math.max(h * 0.14, targetBottom - cardH) + (1 - enter) * 20;

    ctx.save();
    ctx.globalAlpha = alpha;

    // Translucent glass card — keeps underlying video clearly visible
    roundRectPath(ctx, x, y, cardW, cardH, minDim * 0.036);
    ctx.fillStyle = "rgba(9, 15, 28, 0.60)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = minDim * 0.05;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = hexToRgba(accent, 0.62);
    ctx.lineWidth = Math.max(1.6, minDim * 0.0032);
    ctx.stroke();

    // Left vertical accent edge strip
    roundRectPath(ctx, x, y + minDim * 0.03, Math.max(4.5, minDim * 0.009), cardH - minDim * 0.06, 4);
    ctx.fillStyle = accent;
    ctx.fill();

    // Title
    let cursorY = y + padY + titleSize * 0.45;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0, 0, 0, 0.6)";
    ctx.shadowBlur = 6;
    ctx.fillText(String(overlay.title || "Takeaways").slice(0, 34), x + padX, cursorY);
    ctx.shadowBlur = 0;

    cursorY += titleSize * 0.85;
    if (overlay.subtitle) {
      ctx.font = `600 ${subSize}px "JetBrains Mono", monospace`;
      ctx.fillStyle = accent;
      ctx.fillText(String(overlay.subtitle).slice(0, 48), x + padX, cursorY);
      cursorY += subSize * 1.35;
    } else {
      cursorY += minDim * 0.015;
    }

    // Subtle divider
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + padX, cursorY - minDim * 0.008);
    ctx.lineTo(x + cardW - padX, cursorY - minDim * 0.008);
    ctx.stroke();

    cursorY += minDim * 0.026;

    // Staggered bullet items
    ctx.font = `600 ${bulletSize}px "Inter", sans-serif`;
    for (let i = 0; i < bullets.length; i++) {
      const delay = 0.14 + i * 0.2;
      const bEnter = easeOutExpo(clamp((localTime - delay) / 0.3, 0, 1));
      const bx = x + padX + (1 - bEnter) * 16;
      const by = cursorY + i * rowH;

      ctx.save();
      ctx.globalAlpha = alpha * bEnter;

      // Bullet icon pill
      const badgeR = bulletSize * 0.42;
      ctx.beginPath();
      ctx.arc(bx + badgeR, by, badgeR, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(accent, 0.25);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(1.4, minDim * 0.0028);
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.font = `700 ${Math.round(bulletSize * 0.72)}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.fillText(String(i + 1), bx + badgeR, by + 1);

      ctx.textAlign = "left";
      ctx.font = `600 ${bulletSize}px "Inter", sans-serif`;
      ctx.fillStyle = "#f1f5f9";
      ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = 4;
      const textMaxW = cardW - padX * 2 - badgeR * 3;
      let txt = String(bullets[i]);
      while (ctx.measureText(txt).width > textMaxW && txt.length > 6) {
        txt = txt.slice(0, -2) + "…";
      }
      ctx.fillText(txt, bx + badgeR * 2.7, by);
      ctx.restore();
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 4: Explicit Full-Screen Slate / End-Card ONLY
     -------------------------------------------------------------------------- */
  function drawFullscreenSlate(ctx, overlay, localTime, duration, w, h) {
    const accent = overlay.accentColor || "#38d6c4";
    const enter = easeOutExpo(clamp(localTime / 0.34, 0, 1));
    const exit = easeOutCubic(clamp((duration - localTime) / 0.28, 0, 1));
    const alpha = enter * exit;
    const minDim = Math.min(w, h);

    ctx.save();
    ctx.globalAlpha = alpha;

    // Dedicated full-screen opaque slate/end-card (only rendered when explicitly active)
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#071020");
    grad.addColorStop(1, "#0f1e36");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.translate(w / 2, h / 2);
    const titleSize = Math.round(minDim * 0.085);
    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lines = wrapLines(ctx, String(overlay.title || "THANK YOU").toUpperCase(), w * 0.82, 3);
    const lh = titleSize * 1.18;
    const startY = -((lines.length - 1) * lh) / 2;

    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], 0, startY + i * lh);
    }

    if (overlay.subtitle) {
      const subSize = Math.round(minDim * 0.032);
      ctx.font = `600 ${subSize}px "JetBrains Mono", monospace`;
      ctx.fillStyle = accent;
      ctx.fillText(String(overlay.subtitle).slice(0, 60), 0, startY + lines.length * lh + minDim * 0.04);
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 4b: brand_pr_badge (Compact Translucent PR Pill)
     -------------------------------------------------------------------------- */
  function drawBrandPrBadge(ctx, overlay, localTime, duration, w, h) {
    const accent = overlay.accentColor || "#f5a524";
    const enter = easeOutBack(clamp(localTime / 0.34, 0, 1));
    const exit = easeOutCubic(clamp((duration - localTime) / 0.25, 0, 1));
    const alpha = clamp(enter, 0, 1) * exit;
    const minDim = Math.min(w, h);

    const titleText = String(overlay.title || "FEATURED BRAND").toUpperCase().slice(0, 34);
    const subText = String(overlay.subtitle || "OFFICIAL PR • VALUE SPOTLIGHT").slice(0, 44);

    const titleSize = Math.round(minDim * 0.042);
    const subSize = Math.round(minDim * 0.023);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    const tw = ctx.measureText(titleText).width;
    ctx.font = `600 ${subSize}px "JetBrains Mono", monospace`;
    const sw = ctx.measureText(subText).width;

    const dotArea = Math.round(minDim * 0.055);
    const padX = Math.round(minDim * 0.042);
    const padY = Math.round(minDim * 0.028);
    const cardW = Math.min(w * 0.86, Math.max(tw, sw) + dotArea + padX * 2);
    const cardH = padY * 2 + titleSize * 1.25 + subSize * 1.35;
    const x = (w - cardW) / 2;
    const y = h * 0.14 + (1 - clamp(enter, 0, 1)) * -18;

    // Compact translucent pill — car/product footage remains fully visible around and behind it
    roundRectPath(ctx, x, y, cardW, cardH, cardH * 0.32);
    ctx.fillStyle = "rgba(8, 14, 26, 0.54)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
    ctx.shadowBlur = minDim * 0.036;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = hexToRgba(accent, 0.72);
    ctx.lineWidth = Math.max(1.6, minDim * 0.0032);
    ctx.stroke();

    // Glowing accent pulse dot
    const dotX = x + padX + dotArea * 0.32;
    const dotY = y + cardH / 2;
    const dotR = Math.max(4, minDim * 0.011);
    ctx.beginPath();
    ctx.arc(dotX, dotY, dotR * 1.7, 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(accent, 0.24);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(dotX, dotY, dotR, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();

    // Brand PR eyebrow + bold headline
    const textX = x + padX + dotArea;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${subSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = accent;
    ctx.fillText(subText.toUpperCase(), textX, y + padY + subSize * 0.55);

    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = 5;
    ctx.fillText(titleText, textX, y + cardH - padY - titleSize * 0.45);
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 5: callout_2d (Lightweight 2D Motion / Vlog Marker)
     -------------------------------------------------------------------------- */
  function drawCallout2D(ctx, overlay, localTime, duration, w, h) {
    const accent = overlay.accentColor || "#38d6c4";
    const enter = easeOutBack(clamp(localTime / 0.3, 0, 1));
    const exit = easeOutCubic(clamp((duration - localTime) / 0.24, 0, 1));
    const alpha = clamp(enter, 0, 1) * exit;
    const minDim = Math.min(w, h);

    const titleText = String(overlay.title || "KEY MOMENT").toUpperCase().slice(0, 30);
    const subText = String(overlay.subtitle || "").slice(0, 38);

    const titleSize = Math.round(minDim * 0.036);
    const subSize = Math.round(minDim * 0.022);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    const tw = ctx.measureText(titleText).width;
    ctx.font = `600 ${subSize}px "JetBrains Mono", monospace`;
    const sw = subText ? ctx.measureText(subText).width : 0;

    const padX = Math.round(minDim * 0.036);
    const padY = Math.round(minDim * 0.022);
    const barGap = Math.round(minDim * 0.028);
    const cardW = Math.min(w * 0.78, Math.max(tw, sw) + padX * 2 + barGap);
    const cardH = padY * 2 + titleSize * 1.2 + (subText ? subSize * 1.35 : 0);

    // Compact top-left safe-zone placement so vlogger/subject stays completely clear
    const x = Math.round(w * 0.06) + (1 - clamp(enter, 0, 1)) * -20;
    const y = Math.round(h * 0.14);

    roundRectPath(ctx, x, y, cardW, cardH, minDim * 0.024);
    ctx.fillStyle = "rgba(8, 14, 26, 0.52)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
    ctx.shadowBlur = minDim * 0.028;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = hexToRgba(accent, 0.65);
    ctx.lineWidth = Math.max(1.5, minDim * 0.0028);
    ctx.stroke();

    // Crisp 2D left marker pill
    roundRectPath(ctx, x + padX * 0.45, y + padY * 0.8, Math.max(4, minDim * 0.009), cardH - padY * 1.6, 4);
    ctx.fillStyle = accent;
    ctx.fill();

    const tx = x + padX * 0.45 + barGap;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    if (subText) {
      ctx.font = `700 ${subSize}px "JetBrains Mono", monospace`;
      ctx.fillStyle = accent;
      ctx.fillText(subText.toUpperCase(), tx, y + padY + subSize * 0.5);
      ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
      ctx.fillStyle = "#ffffff";
      ctx.fillText(titleText, tx, y + cardH - padY - titleSize * 0.48);
    } else {
      ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
      ctx.fillStyle = "#ffffff";
      ctx.fillText(titleText, tx, y + cardH / 2);
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 6: card_3d (Tilted 3D Metric / Stat Card — Translucent)
     -------------------------------------------------------------------------- */
  function drawCard3D(ctx, overlay, localTime, duration, w, h) {
    const accent = overlay.accentColor || "#f5a524";
    const enter = easeOutBack(clamp(localTime / 0.38, 0, 1));
    const exit = easeOutCubic(clamp((duration - localTime) / 0.26, 0, 1));
    const alpha = clamp(enter, 0, 1) * exit;
    const countProg = easeOutExpo(clamp((localTime - 0.08) / Math.max(0.55, duration * 0.66), 0, 1));

    const fromVal = Number(overlay.fromValue) || 0;
    const toVal = Number(overlay.toValue) || 100;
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
    const isPortrait = h >= w;
    const cardW = Math.min(w * 0.74, minDim * 0.74);
    const cardH = Math.round(minDim * 0.27);
    const radius = minDim * 0.036;
    const cx = w / 2;
    const cy = isPortrait ? h * 0.56 : h * 0.55;
    const floatY = Math.sin(localTime * 2.6) * (minDim * 0.008);
    const slideY = (1 - clamp(enter, 0, 1)) * 26;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy + slideY + floatY);
    const sc = 0.9 + 0.1 * clamp(enter, 0, 1);
    ctx.scale(sc, sc);
    // Controlled 3D perspective tilt keeping card strictly inside safe margins
    ctx.transform(1, -0.04, -0.08, 0.98, 0, 0);

    // 3D depth extrusion base layers (back-to-front thickness wall)
    const depthSteps = 7;
    const dxStep = minDim * 0.0026;
    const dyStep = minDim * 0.0036;
    for (let d = depthSteps; d >= 1; d--) {
      roundRectPath(ctx, -cardW / 2 + d * dxStep, -cardH / 2 + d * dyStep, cardW, cardH, radius);
      ctx.fillStyle = d === depthSteps ? "rgba(4, 9, 18, 0.55)" : hexToRgba(accent, 0.18 + (1 - d / depthSteps) * 0.16);
      ctx.fill();
    }

    // Main translucent 3D front face (underlying video remains clearly visible)
    const faceGrad = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
    faceGrad.addColorStop(0, "rgba(18, 30, 54, 0.64)");
    faceGrad.addColorStop(1, "rgba(7, 13, 25, 0.56)");
    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, radius);
    ctx.fillStyle = faceGrad;
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = minDim * 0.04;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Top specular glass highlight edge
    ctx.strokeStyle = hexToRgba(accent, 0.82);
    ctx.lineWidth = Math.max(2, minDim * 0.0038);
    ctx.stroke();

    // Subtle glossy diagonal sheen stripe
    ctx.save();
    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, radius);
    ctx.clip();
    const sheenGrad = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW * 0.25, cardH * 0.25);
    sheenGrad.addColorStop(0, "rgba(255, 255, 255, 0.14)");
    sheenGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(-cardW / 2, -cardH / 2, cardW, cardH * 0.55);
    ctx.restore();

    // Eyebrow badge
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const titleSize = Math.round(minDim * 0.026);
    ctx.font = `700 ${titleSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = accent;
    ctx.fillText(String(overlay.title || "3D METRIC").toUpperCase().slice(0, 32), 0, -cardH * 0.3);

    // Extruded 3D metric value
    let numSize = Math.round(minDim * 0.098);
    ctx.font = `800 ${numSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    while (ctx.measureText(displayNum).width > cardW * 0.84 && numSize > minDim * 0.048) {
      numSize -= 2;
      ctx.font = `800 ${numSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    }
    ctx.fillStyle = "rgba(5, 10, 22, 0.82)";
    ctx.fillText(displayNum, 3, cardH * 0.02 + 4);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(displayNum, 0, cardH * 0.01);

    // 3D metric bar
    const trackW = cardW * 0.68;
    const trackH = Math.max(4, minDim * 0.01);
    const trackY = cardH * 0.26;
    roundRectPath(ctx, -trackW / 2, trackY, trackW, trackH, trackH / 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.fill();
    roundRectPath(ctx, -trackW / 2, trackY, Math.max(trackH, trackW * countProg), trackH, trackH / 2);
    ctx.fillStyle = accent;
    ctx.fill();

    if (overlay.subtitle) {
      const subSize = Math.round(minDim * 0.022);
      ctx.font = `600 ${subSize}px "Inter", sans-serif`;
      ctx.fillStyle = "rgba(235, 243, 252, 0.9)";
      ctx.fillText(String(overlay.subtitle).slice(0, 44), 0, cardH * 0.4);
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Motion Graphic Template 7: plate_3d (Tilted 3D Depth Callout Plate — Translucent)
     -------------------------------------------------------------------------- */
  function drawPlate3D(ctx, overlay, localTime, duration, w, h) {
    const accent = overlay.accentColor || "#38d6c4";
    const enter = easeOutExpo(clamp(localTime / 0.34, 0, 1));
    const exit = easeOutCubic(clamp((duration - localTime) / 0.25, 0, 1));
    const alpha = enter * exit;
    const minDim = Math.min(w, h);
    const isPortrait = h >= w;

    const titleText = String(overlay.title || "3D CALLOUT").toUpperCase().slice(0, 32);
    const subText = String(overlay.subtitle || "STUDIO MOTION").toUpperCase().slice(0, 40);

    const titleSize = Math.round(minDim * 0.048);
    const subSize = Math.round(minDim * 0.022);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    const tw = ctx.measureText(titleText).width;
    ctx.font = `700 ${subSize}px "JetBrains Mono", monospace`;
    const sw = ctx.measureText(subText).width;

    const padX = Math.round(minDim * 0.048);
    const padY = Math.round(minDim * 0.028);
    const cardW = Math.min(w * 0.78, Math.max(tw, sw, minDim * 0.36) + padX * 2);
    const cardH = padY * 2 + titleSize * 1.24 + subSize * 1.45;
    const radius = minDim * 0.032;

    const cx = w / 2;
    const cy = (isPortrait ? h * 0.2 : h * 0.21) + (1 - enter) * -18;
    const floatY = Math.sin(localTime * 2.4) * (minDim * 0.006);

    ctx.translate(cx, cy + floatY);
    // Subtle opposite perspective tilt for dynamic 3D plate look inside safe bounds
    ctx.transform(1, 0.028, -0.075, 0.99, 0, 0);

    // Multi-layer 3D extruded bevel edge
    const layers = 6;
    const sx = minDim * 0.0024;
    const sy = minDim * 0.0034;
    for (let d = layers; d >= 1; d--) {
      roundRectPath(ctx, -cardW / 2 + d * sx, -cardH / 2 + d * sy, cardW, cardH, radius);
      ctx.fillStyle = d === layers ? "rgba(4, 9, 18, 0.56)" : hexToRgba(accent, 0.2 + (1 - d / layers) * 0.18);
      ctx.fill();
    }

    // Translucent 3D plate body
    const bodyGrad = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
    bodyGrad.addColorStop(0, "rgba(16, 28, 50, 0.62)");
    bodyGrad.addColorStop(1, "rgba(7, 13, 24, 0.54)");
    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, radius);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    ctx.strokeStyle = hexToRgba(accent, 0.8);
    ctx.lineWidth = Math.max(1.8, minDim * 0.0034);
    ctx.stroke();

    // Accent eyebrow & extruded 3D title
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${subSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = accent;
    ctx.fillText(subText, 0, -cardH / 2 + padY + subSize * 0.52);

    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
    const ty = cardH / 2 - padY - titleSize * 0.45;
    ctx.fillStyle = "rgba(4, 9, 18, 0.85)";
    ctx.fillText(titleText, 2.5, ty + 3);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(titleText, 0, ty);

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Subtle Brand Corner Accent (Only when Brand template is active)
     -------------------------------------------------------------------------- */
  function drawBrandCornerTag(ctx, label, w, h) {
    const clean = String(label || "").trim().slice(0, 24);
    if (!clean) return;
    const minDim = Math.min(w, h);
    const fontSize = Math.round(minDim * 0.022);

    ctx.save();
    ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
    const text = clean.toUpperCase();
    const tw = ctx.measureText(text).width;
    const padX = fontSize * 0.85;
    const padY = fontSize * 0.48;
    const dotSpace = fontSize * 0.9;
    const bw = Math.min(w * 0.46, tw + padX * 2 + dotSpace);
    const bh = fontSize + padY * 2;
    const x = minDim * 0.04;
    const y = minDim * 0.04;

    roundRectPath(ctx, x, y, bw, bh, bh / 2);
    ctx.fillStyle = "rgba(8, 14, 26, 0.48)";
    ctx.fill();
    ctx.strokeStyle = "rgba(245, 165, 36, 0.52)";
    ctx.lineWidth = Math.max(1, minDim * 0.002);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x + padX * 0.85, y + bh / 2, Math.max(3, fontSize * 0.24), 0, Math.PI * 2);
    ctx.fillStyle = "#f5a524";
    ctx.fill();

    ctx.fillStyle = "rgba(248, 250, 252, 0.92)";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + padX * 0.85 + dotSpace * 0.72, y + bh / 2);
    ctx.restore();
  }

  /**
   * Dispatch active motion-graphic overlay renderer.
   * All 2D & 3D cards stay translucent and bounded around their box;
   * full-screen opaque backgrounds are ONLY drawn for explicit slate/end_card overlays.
   */
  // Belvoid Library items (edit/content-core.js specs). Specs are re-checked by validateSpec
  // once per object, then drawn frame by frame, so preview and export match.
  const LIB_SPEC_CACHE = typeof WeakMap === "function" ? new WeakMap() : null;
  const LIB_PLACE_Y = { center: 0.5, lower: 0.8, top: 0.2, corner: 0.12, full: 0.5 };
  /** Brand kit logo in a corner (edit/brand-kit.js keeps the picture). */
  function drawBrandLogo(ctx, edl, canvasW, canvasH) {
    const bk = global.BelvoidBrandKitWeb;
    if (edl && edl.brandLogo && bk && typeof bk.drawLogo === "function") bk.drawLogo(ctx, edl, canvasW, canvasH);
  }
  const brandImages = () => {
    const img = global.BelvoidBrandKitWeb && global.BelvoidBrandKitWeb.logoImage;
    return img ? { logo: img } : {};
  };

  function drawLibraryAsset(ctx, overlay, localTime, canvasW, canvasH) {
    const C = global.BelvoidContentCore;
    const raw = overlay.asset && overlay.asset.spec;
    if (!C || !raw || typeof raw !== "object") return;
    let spec = LIB_SPEC_CACHE ? LIB_SPEC_CACHE.get(raw) : null;
    if (spec === undefined || spec === null) {
      const v = C.validateSpec(raw);
      spec = v.ok ? v.spec : false;
      if (LIB_SPEC_CACHE) LIB_SPEC_CACHE.set(raw, spec);
    }
    if (!spec) return;
    const t = spec.loop ? localTime : Math.min(localTime, spec.dur);
    ctx.save();
    if (spec.place === "full") {
      C.drawSpec(ctx, spec, t, canvasW, canvasH, { values: overlay.asset.values || {}, images: brandImages() });
    } else {
      let bw = canvasW * spec.scale;
      let bh = (bw * spec.h) / spec.w;
      const maxH = canvasH * (spec.place === "lower" ? 0.3 : 0.6);
      if (bh > maxH) {
        bw *= maxH / bh;
        bh = maxH;
      }
      const cx = spec.place === "corner" ? canvasW - bw / 2 - canvasW * 0.04 : canvasW / 2;
      const cy = Math.min(canvasH - bh / 2 - canvasH * 0.04, Math.max(bh / 2 + canvasH * 0.04, canvasH * (LIB_PLACE_Y[spec.place] || 0.5)));
      ctx.translate(cx - bw / 2, cy - bh / 2);
      C.drawSpec(ctx, spec, t, bw, bh, { values: overlay.asset.values || {}, images: brandImages() });
    }
    ctx.restore();
  }

  function drawMotionOverlay(ctx, overlay, editedTime, canvasW, canvasH) {
    if (!overlay) return;
    const localTime = editedTime - overlay.startSec;
    const duration = Math.max(0.4, overlay.endSec - overlay.startSec);
    if (localTime < 0 || localTime > duration) return;

    if (overlay.type === "belvoid_asset") {
      drawLibraryAsset(ctx, overlay, localTime, canvasW, canvasH);
    } else if (overlay.type === "slate" || overlay.type === "end_card") {
      drawFullscreenSlate(ctx, overlay, localTime, duration, canvasW, canvasH);
    } else if (overlay.type === "brand_pr_badge") {
      drawBrandPrBadge(ctx, overlay, localTime, duration, canvasW, canvasH);
    } else if (overlay.type === "callout_2d") {
      drawCallout2D(ctx, overlay, localTime, duration, canvasW, canvasH);
    } else if (overlay.type === "card_3d") {
      drawCard3D(ctx, overlay, localTime, duration, canvasW, canvasH);
    } else if (overlay.type === "plate_3d") {
      drawPlate3D(ctx, overlay, localTime, duration, canvasW, canvasH);
    } else if (overlay.type === "number_counter") {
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
   * Subtle Belvoid · Taxtron watermark for Free 720p Preview exports.
   * Omitted entirely on 1080p HD watermark-free exports.
   */
  function drawWatermark(ctx, w, h) {
    const minDim = Math.min(w, h);
    const fontSize = Math.round(minDim * 0.025);
    const label = "Taxtron by Belvoid • belvoid.com/edit";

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
    ctx.fillStyle = "rgba(8, 14, 26, 0.56)";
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
   * Render a complete composite frame:
   * 1. ALWAYS draw active video frame first (falling back to nearest valid clip/frame if seeking)
   * 2. Composite translucent 2D/3D motion graphics & optional brand corner accent on top
   * 3. Composite kinetic / 3D captions on top
   * 4. Optional watermark / preview safe-zone guides
   */
  function cubicBezier(p1x, p1y, p2x, p2y, t) {
    const x = clamp(t, 0, 1);
    const u = 1 - x;
    return 3 * u * u * x * p1y + 3 * u * x * x * p2y + x * x * x;
  }

  const brollImageCache = new Map();

  function getOrLoadBrollImage(url) {
    if (!url) return null;
    const cached = brollImageCache.get(url);
    if (cached) return cached;
    const img = new Image();
    img.crossOrigin = "anonymous";
    const entry = { img, loaded: false, failed: false };
    img.onload = () => {
      entry.loaded = true;
    };
    img.onerror = () => {
      entry.failed = true;
    };
    img.src = url;
    brollImageCache.set(url, entry);
    return entry;
  }

  function applyColorGradeOverlay(ctx, colorGrade, w, h, vignette = false) {
    const grade = String(colorGrade || "none").toLowerCase();
    ctx.save();
    if (grade === "cinema_teal") {
      ctx.globalCompositeOperation = "soft-light";
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "rgba(18, 92, 118, 0.24)");
      g.addColorStop(1, "rgba(218, 128, 48, 0.16)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    } else if (grade === "warm_vlog") {
      ctx.globalCompositeOperation = "soft-light";
      ctx.fillStyle = "rgba(245, 176, 86, 0.18)";
      ctx.fillRect(0, 0, w, h);
    } else if (grade === "punchy_brand") {
      ctx.globalCompositeOperation = "overlay";
      ctx.fillStyle = "rgba(56, 214, 196, 0.10)";
      ctx.fillRect(0, 0, w, h);
    } else if (grade === "clean_studio") {
      ctx.globalCompositeOperation = "soft-light";
      ctx.fillStyle = "rgba(235, 244, 255, 0.10)";
      ctx.fillRect(0, 0, w, h);
    } else if (grade === "noir_contrast") {
      ctx.globalCompositeOperation = "saturation";
      ctx.fillStyle = "rgba(20, 24, 34, 0.72)";
      ctx.fillRect(0, 0, w, h);
    } else if (grade === "film_grain") {
      ctx.globalCompositeOperation = "overlay";
      ctx.fillStyle = "rgba(240, 232, 214, 0.08)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      const step = Math.max(18, Math.round(Math.min(w, h) / 28));
      for (let gx = 0; gx < w; gx += step) {
        for (let gy = 0; gy < h; gy += step) {
          if (((gx * 7 + gy * 13) % 11) === 0) {
            ctx.fillRect(gx, gy, 2, 2);
          }
        }
      }
    }

    if (vignette) {
      ctx.globalCompositeOperation = "source-over";
      const rad = Math.max(w, h) * 0.72;
      const vg = ctx.createRadialGradient(w / 2, h / 2, rad * 0.38, w / 2, h / 2, rad);
      vg.addColorStop(0, "rgba(0, 0, 0, 0)");
      vg.addColorStop(1, "rgba(0, 0, 0, 0.46)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }

  function drawBrollKenBurnsLayer(ctx, edl, editedTime, w, h) {
    const assets = edl && Array.isArray(edl.brollAssets) ? edl.brollAssets : [];
    if (!assets.length) return;

    for (const item of assets) {
      if (!item || !item.url) continue;
      const start = Number(item.startSec) || 0;
      const end = Number(item.endSec) || start + 2.5;
      if (editedTime < start || editedTime > end) continue;

      const entry = getOrLoadBrollImage(item.url);
      if (!entry || !entry.loaded || entry.failed) continue;

      const dur = Math.max(0.4, end - start);
      const p = clamp((editedTime - start) / dur, 0, 1);
      const fadeIn = cubicBezier(0.22, 1, 0.36, 1, clamp((editedTime - start) / 0.22, 0, 1));
      const fadeOut = cubicBezier(0.4, 0, 0.2, 1, clamp((end - editedTime) / 0.22, 0, 1));
      const alpha = clamp(Math.min(fadeIn, fadeOut) * (Number(item.opacity) || 1), 0, 1);
      if (alpha <= 0.01) continue;

      const motion = String(item.kenBurns || "zoom_in");
      const layerMode = item.layerMode === "overlay" ? "overlay" : "fullscreen";
      const blendMap = { normal: "source-over", screen: "screen", multiply: "multiply", overlay: "overlay" };
      const compositeOp = blendMap[String(item.blendMode || "normal")] || "source-over";

      if (layerMode === "overlay") {
        // Positioned Logo / Image / Watermark / PiP card with X/Y %, scale, rounded corners, shadow & parallax
        const xPct = clamp(Number(item.xPct) || 50, 5, 95);
        const yPct = clamp(Number(item.yPct) || 50, 5, 95);
        const scaleFrac = clamp(Number(item.scale) || 0.34, 0.12, 0.95);
        const radius = Math.max(0, Number(item.borderRadius) || 0) * (Math.min(w, h) / 720);
        const natW = entry.img.naturalWidth || 300;
        const natH = entry.img.naturalHeight || 300;
        const drawW = w * scaleFrac;
        const drawH = drawW * (natH / Math.max(1, natW));

        let dx = (w * xPct) / 100 - drawW / 2;
        let dy = (h * yPct) / 100 - drawH / 2;
        let animScale = 1.0;

        if (motion === "zoom_in") animScale = 1.0 + 0.08 * p;
        else if (motion === "zoom_out") animScale = 1.08 - 0.08 * p;
        else if (motion === "pan_left") dx += (0.5 - p) * w * 0.04;
        else if (motion === "pan_right") dx += (p - 0.5) * w * 0.04;
        else if (motion === "parallax_float") dy += Math.sin(p * Math.PI * 2) * h * 0.012;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.globalCompositeOperation = compositeOp;
        const cx = dx + drawW / 2;
        const cy = dy + drawH / 2;
        ctx.translate(cx, cy);
        ctx.scale(animScale, animScale);
        ctx.translate(-drawW / 2, -drawH / 2);

        if (item.shadow) {
          ctx.shadowColor = "rgba(0, 0, 0, 0.52)";
          ctx.shadowBlur = Math.max(10, Math.round(w * 0.025));
          ctx.shadowOffsetY = Math.max(4, Math.round(h * 0.008));
        }

        if (radius > 0) {
          roundRectPath(ctx, 0, 0, drawW, drawH, radius);
          ctx.clip();
        }
        ctx.drawImage(entry.img, 0, 0, drawW, drawH);
        ctx.restore();
        continue;
      }

      // Full-screen B-roll mode with Ken Burns motion
      let scale = motion === "none" ? 1.0 : 1.0 + 0.16 * p;
      let offsetX = 0;
      let offsetY = 0;
      if (motion === "zoom_out") {
        scale = 1.18 - 0.16 * p;
      } else if (motion === "pan_left") {
        scale = 1.14;
        offsetX = (0.5 - p) * w * 0.08;
      } else if (motion === "pan_right") {
        scale = 1.14;
        offsetX = (p - 0.5) * w * 0.08;
      } else if (motion === "parallax_float") {
        scale = 1.12 + 0.04 * Math.sin(p * Math.PI);
        offsetY = Math.sin(p * Math.PI * 2) * h * 0.018;
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.globalCompositeOperation = compositeOp;
      ctx.translate(w / 2 + offsetX, h / 2 + offsetY);
      ctx.scale(scale, scale);
      ctx.translate(-w / 2, -h / 2);
      drawCoverMedia(ctx, entry.img, entry.img.naturalWidth || w, entry.img.naturalHeight || h, w, h, 1.0);
      ctx.restore();
    }
  }

  function getCutLocalTimeSec(mapped) {
    if (!mapped || !mapped.cut) return 0;
    if (Number.isFinite(Number(mapped.localTime))) {
      return Math.max(0, Number(mapped.localTime));
    }
    const cutDur = Math.max(0.2, Number(mapped.cut.duration) || Number(mapped.cutDuration) || 1);
    return Math.max(0, (Number(mapped.localProgress) || 0) * cutDur);
  }

  /**
   * Shared 0.24s cut transition transform & alpha parameters aligned with Modal FFmpeg xfade:
   *   dissolve -> xfade dissolve (0.24s)
   *   whip_pan -> xfade smoothleft (0.24s)
   *   zoom_in  -> xfade zoomin (0.24s, 1.0 -> 1.12 cubic range)
   */
  function getTransitionTransform(mapped) {
    const transDur = (global.TaxtronEDL && global.TaxtronEDL.TRANSITION_DURATION_SEC) || 0.24;
    if (!mapped || !mapped.cut) {
      return { active: false, transition: "cut", progress: 1, eased: 1, zoomMultiplier: 1.0, panXPct: 0, overlayAlpha: 0 };
    }
    const transition = String(mapped.cut.transition || "cut");
    if (transition === "cut" || mapped.cutIndex === 0) {
      return { active: false, transition, progress: 1, eased: 1, zoomMultiplier: 1.0, panXPct: 0, overlayAlpha: 0 };
    }
    const elapsedInCut = getCutLocalTimeSec(mapped);
    if (elapsedInCut > transDur) {
      return { active: false, transition, progress: 1, eased: 1, zoomMultiplier: 1.0, panXPct: 0, overlayAlpha: 0 };
    }

    const progress = clamp(elapsedInCut / transDur, 0, 1);
    const eased = easeOutCubic(progress);
    let zoomMultiplier = 1.0;
    let panXPct = 0;
    let overlayAlpha = 0;

    if (transition === "zoom_in") {
      zoomMultiplier = 1.0 + (1 - eased) * 0.12;
    } else if (transition === "whip_pan") {
      panXPct = (1 - eased) * 0.08;
      zoomMultiplier = 1.0 + Math.abs(panXPct);
      overlayAlpha = (1 - eased) * 0.35;
    } else if (transition === "dissolve") {
      overlayAlpha = (1 - eased) * 0.55;
    } else if (transition === "glitch") {
      overlayAlpha = (1 - eased) * 0.42;
    } else if (transition === "shake") {
      overlayAlpha = (1 - eased) * 0.26;
    }

    return {
      active: true,
      transition,
      progress,
      eased,
      zoomMultiplier,
      panXPct,
      overlayAlpha
    };
  }

  function applyCutTransitionFx(ctx, mapped, canvasW, canvasH) {
    const fx = getTransitionTransform(mapped);
    if (!fx.active) return;

    ctx.save();
    if (fx.transition === "dissolve") {
      ctx.fillStyle = `rgba(6, 10, 20, ${fx.overlayAlpha})`;
      ctx.fillRect(0, 0, canvasW, canvasH);
    } else if (fx.transition === "whip_pan") {
      const grad = ctx.createLinearGradient(0, 0, canvasW, 0);
      grad.addColorStop(0, `rgba(56, 214, 196, ${fx.overlayAlpha})`);
      grad.addColorStop(0.5, `rgba(255, 255, 255, ${fx.overlayAlpha * 0.65})`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvasW, canvasH);
    } else if (fx.transition === "glitch") {
      ctx.fillStyle = `rgba(56, 214, 196, ${fx.overlayAlpha})`;
      ctx.fillRect(0, canvasH * 0.28, canvasW, canvasH * 0.05);
      ctx.fillStyle = `rgba(245, 165, 36, ${fx.overlayAlpha})`;
      ctx.fillRect(0, canvasH * 0.62, canvasW, canvasH * 0.04);
    } else if (fx.transition === "shake") {
      ctx.strokeStyle = `rgba(255, 255, 255, ${fx.overlayAlpha})`;
      ctx.lineWidth = Math.max(3, Math.round(canvasW * 0.01));
      ctx.strokeRect(4, 4, canvasW - 8, canvasH - 8);
    }
    ctx.restore();
  }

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

    const mapped = global.TaxtronEDL.mapEditedTimeToSource(edl, editedTime, clipsMap);
    const clip = mapped && clipsMap instanceof Map
      ? clipsMap.get(mapped.cut.clipId) || clipsMap.values().next().value || null
      : clipsMap instanceof Map
      ? clipsMap.values().next().value || null
      : null;

    if (!mapped && !clip) {
      ctx.fillStyle = "#040812";
      ctx.fillRect(0, 0, canvasW, canvasH);
      return null;
    }

    const activeClipId = clip ? clip.clipId : mapped.cut.clipId;
    const localTime = getCutLocalTimeSec(mapped);
    const transFx = getTransitionTransform(mapped);
    const zoomScale =
      (mapped ? global.TaxtronEDL.getZoomScale(mapped.cut, localTime) : 1.0) * transFx.zoomMultiplier;
    const sourceTime = mapped ? mapped.sourceTime : 0;
    const videoEl = typeof getVideoElement === "function" ? getVideoElement(activeClipId) : null;

    // Step 1: ALWAYS draw the active video frame onto the canvas FIRST
    drawVideoFrame(ctx, videoEl, canvasW, canvasH, zoomScale, clip, sourceTime, {
      clipsMap,
      getVideoElement
    }, transFx.panXPct);

    // Step 1b: Subtle LUT color grade + vignette, multi-layer B-roll/logos & cubic-bezier cut transition accents
    if (edl && ((edl.colorGrade && edl.colorGrade !== "none") || edl.vignette)) {
      applyColorGradeOverlay(ctx, edl.colorGrade, canvasW, canvasH, Boolean(edl.vignette));
    }
    if (edl) {
      drawBrollKenBurnsLayer(ctx, edl, editedTime, canvasW, canvasH);
    }
    applyCutTransitionFx(ctx, mapped, canvasW, canvasH);

    // Step 2: Composite 2D/3D motion graphic overlays cleanly on top of the video
    if (showOverlays && edl) {
      if (edl.templateId === "brand" && edl.brandCornerTag) {
        drawBrandCornerTag(ctx, edl.brandCornerTag, canvasW, canvasH);
      }
      const overlays = global.TaxtronEDL.getActiveOverlays(edl, editedTime);
      for (const ov of overlays) {
        drawMotionOverlay(ctx, ov, editedTime, canvasW, canvasH);
      }
      drawBrandLogo(ctx, edl, canvasW, canvasH);
    }

    // Step 3: Composite kinetic / 3D captions cleanly on top
    if (showCaptions && edl) {
      const caption = global.TaxtronEDL.getActiveCaption(edl, editedTime);
      if (caption) {
        drawKineticCaptions(ctx, caption, editedTime, canvasW, canvasH, { ...captionOptions, aspectRatio });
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

  /**
   * Clamp any target source timestamp strictly inside [0, clipDuration - 0.04]
   * so browsers never seek onto an ended/blank trailing frame.
   */
  function clampSafeSourceTime(targetSec, clipDurationSec, videoEl) {
    const vidDur = videoEl && Number.isFinite(Number(videoEl.duration)) && videoEl.duration > 0
      ? Number(videoEl.duration)
      : NaN;
    const clipDur = Number.isFinite(Number(clipDurationSec)) && clipDurationSec > 0
      ? Number(clipDurationSec)
      : NaN;
    const effectiveDur = Number.isFinite(vidDur) && Number.isFinite(clipDur)
      ? Math.min(vidDur, clipDur)
      : Number.isFinite(vidDur)
      ? vidDur
      : Number.isFinite(clipDur)
      ? clipDur
      : Math.max(0.04, Number(targetSec) || 0.04);
    const maxSafe = Math.max(0, effectiveDur - 0.04);
    return clamp(Number(targetSec) || 0, 0, maxSafe);
  }

  /**
   * Wait for videoEl to finish seeking to clampedSec with readyState >= 2 (bounded timeout).
   */
  function waitForSafeVideoFrame(videoEl, clampedSec, timeoutMs) {
    return new Promise((resolve) => {
      if (!videoEl || videoEl.readyState < 1) {
        resolve(false);
        return;
      }
      const alreadyAtFrame =
        Math.abs((videoEl.currentTime || 0) - clampedSec) <= 0.02 &&
        videoEl.readyState >= 2 &&
        !videoEl.seeking;
      if (alreadyAtFrame) {
        resolve(true);
        return;
      }

      let settled = false;
      const finish = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        videoEl.removeEventListener("seeked", onSeeked);
        videoEl.removeEventListener("canplay", onReady);
        videoEl.removeEventListener("loadeddata", onReady);
        resolve(Boolean(ok));
      };

      const onReady = () => {
        if (videoEl.readyState >= 2 && !videoEl.seeking) finish(true);
      };

      const onSeeked = () => {
        if (videoEl.readyState >= 2) {
          finish(true);
        } else {
          videoEl.addEventListener("canplay", onReady, { once: true });
          videoEl.addEventListener("loadeddata", onReady, { once: true });
        }
      };

      const timer = setTimeout(() => finish(videoEl.readyState >= 2), timeoutMs || 420);
      videoEl.addEventListener("seeked", onSeeked, { once: true });
      try {
        videoEl.currentTime = clampedSec;
      } catch {
        finish(videoEl.readyState >= 2);
      }
    });
  }

  /**
   * Safe async video frame drawer:
   * - Clamps targetTime within [0, clip.duration - 0.04]
   * - Waits for `seeked` & `video.readyState >= 2` when seeking
   * - Draws active source video frame first and falls back to the last valid rendered frame
   *   rather than ever painting a blank/black frame during fast seeks or exports.
   */
  async function drawFrameSafely(ctx, opts) {
    const {
      videoEl,
      targetTime = 0,
      canvasW,
      canvasH,
      zoomScale = 1.0,
      panXPct = 0,
      clip = null,
      fallbackCtx = null,
      timeoutMs = 420
    } = opts || {};

    const safeTime = clampSafeSourceTime(targetTime, clip ? clip.durationSec : NaN, videoEl);

    if (videoEl && !(clip && clip.isDemo)) {
      let ok = await waitForSafeVideoFrame(videoEl, safeTime, timeoutMs);
      if (!ok && videoEl.readyState < 2) {
        // One internal retry on transient browser seek hiccup
        await waitForSafeVideoFrame(videoEl, Math.max(0, safeTime - 0.02), Math.min(600, (timeoutMs || 420) + 150));
      }
    }

    drawVideoFrame(ctx, videoEl, canvasW, canvasH, zoomScale, clip, safeTime, fallbackCtx, panXPct);
    return safeTime;
  }

  /* --------------------------------------------------------------------------
     Automated Visual Frame Inspection (Canvas Pixel Sampling QA)
     -------------------------------------------------------------------------- */

  /**
   * Inspect rendered canvas pixels for blank/black frames, opaque full-screen coverage,
   * and compute a compact 4x4 luminance fingerprint for frozen-frame detection.
   */
  function analyzeCanvasPixels(ctx, w, h, activeOverlays) {
    if (!ctx || typeof ctx.getImageData !== "function" || !w || !h) {
      return {
        meanLuminance: 64,
        stdDevLuminance: 24,
        darkPixelRatio: 0,
        borderMeanLuminance: 64,
        borderStdDev: 24,
        isBlankOrBlack: false,
        isOpaqueCovered: false,
        frameHash: null
      };
    }

    let data;
    try {
      data = ctx.getImageData(0, 0, w, h).data;
    } catch {
      return {
        meanLuminance: 64,
        stdDevLuminance: 24,
        darkPixelRatio: 0,
        borderMeanLuminance: 64,
        borderStdDev: 24,
        isBlankOrBlack: false,
        isOpaqueCovered: false,
        frameHash: null
      };
    }

    const stride = Math.max(1, Math.floor(Math.min(w, h) / 48));
    let count = 0;
    let sumL = 0;
    let sumL2 = 0;
    let darkCount = 0;

    let borderCount = 0;
    let borderSum = 0;
    let borderSum2 = 0;

    // 4x4 grid luminance fingerprint
    const bins = new Float64Array(16);
    const binCounts = new Uint32Array(16);

    for (let y = 0; y < h; y += stride) {
      const gy = Math.min(3, Math.floor((y * 4) / h));
      const isBorderY = y < h * 0.1 || y > h * 0.9;
      for (let x = 0; x < w; x += stride) {
        const idx = (y * w + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;

        count++;
        sumL += luma;
        sumL2 += luma * luma;
        if (luma < 14) darkCount++;

        const gx = Math.min(3, Math.floor((x * 4) / w));
        const bIdx = gy * 4 + gx;
        bins[bIdx] += luma;
        binCounts[bIdx]++;

        const isBorder = isBorderY || x < w * 0.08 || x > w * 0.92;
        if (isBorder) {
          borderCount++;
          borderSum += luma;
          borderSum2 += luma * luma;
        }
      }
    }

    const safeCount = Math.max(1, count);
    const meanLuminance = sumL / safeCount;
    const variance = Math.max(0, sumL2 / safeCount - meanLuminance * meanLuminance);
    const stdDevLuminance = Math.sqrt(variance);
    const darkPixelRatio = darkCount / safeCount;

    const safeBorder = Math.max(1, borderCount);
    const borderMeanLuminance = borderSum / safeBorder;
    const borderStdDev = Math.sqrt(Math.max(0, borderSum2 / safeBorder - borderMeanLuminance * borderMeanLuminance));

    const frameHash = [];
    for (let i = 0; i < 16; i++) {
      frameHash.push(binCounts[i] ? Math.round(bins[i] / binCounts[i]) : 0);
    }

    const hasExplicitSlate = Array.isArray(activeOverlays) && activeOverlays.some(
      (o) => o && (o.type === "slate" || o.type === "end_card")
    );
    const hasNonSlateOverlay = Array.isArray(activeOverlays) && activeOverlays.some(
      (o) => o && o.type !== "slate" && o.type !== "end_card"
    );

    const isBlankOrBlack =
      (meanLuminance < 11 && stdDevLuminance < 4.5) ||
      darkPixelRatio > 0.965;

    // Detect an opaque dark/flat wall covering outer video borders while a non-slate overlay is active
    const isOpaqueCovered =
      !hasExplicitSlate &&
      hasNonSlateOverlay &&
      borderStdDev < 3.5 &&
      borderMeanLuminance < 26 &&
      !isBlankOrBlack;

    return {
      meanLuminance: Math.round(meanLuminance * 10) / 10,
      stdDevLuminance: Math.round(stdDevLuminance * 10) / 10,
      darkPixelRatio: Math.round(darkPixelRatio * 1000) / 1000,
      borderMeanLuminance: Math.round(borderMeanLuminance * 10) / 10,
      borderStdDev: Math.round(borderStdDev * 10) / 10,
      isBlankOrBlack,
      isOpaqueCovered,
      frameHash
    };
  }

  function frameHashDiff(hashA, hashB) {
    if (!Array.isArray(hashA) || !Array.isArray(hashB) || hashA.length !== hashB.length) return 999;
    let sum = 0;
    for (let i = 0; i < hashA.length; i++) {
      sum += Math.abs(hashA[i] - hashB[i]);
    }
    return sum / hashA.length;
  }

  /**
   * Build strategic QA sample timestamps across start, cut boundaries, every ~2.5-3s, midpoint, and end.
   */
  function buildSampleTimestamps(edl, maxSamples) {
    if (!edl || !Array.isArray(edl.cuts) || edl.cuts.length === 0 || edl.totalDuration <= 0.1) {
      return [];
    }
    const total = edl.totalDuration;
    const cap = Math.max(4, Number(maxSamples) || 14);
    const pts = new Set();

    const addPt = (t) => {
      const clamped = clamp(Math.round(t * 100) / 100, 0.08, Math.max(0.08, total - 0.12));
      pts.add(clamped);
    };

    // Start, midpoint, and near-end
    addPt(Math.min(0.25, total * 0.1));
    addPt(total * 0.5);
    addPt(Math.max(0.15, total - 0.25));

    // Key cut boundaries (inside start and near end of each cut)
    for (const cut of edl.cuts) {
      addPt(cut.editedStart + Math.min(0.25, cut.duration * 0.2));
      if (cut.duration >= 1.2) {
        addPt(cut.editedEnd - Math.min(0.25, cut.duration * 0.2));
      }
    }

    // Regular ~2.8s cadence across full duration
    const interval = Math.max(2.2, total / Math.max(4, cap - 2));
    for (let t = interval; t < total - 0.3; t += interval) {
      addPt(t);
    }

    const sorted = Array.from(pts).sort((a, b) => a - b);
    if (sorted.length <= cap) return sorted;

    // Evenly subsample while preserving first and last timestamps
    const picked = [sorted[0]];
    const step = (sorted.length - 1) / (cap - 1);
    for (let i = 1; i < cap - 1; i++) {
      picked.push(sorted[Math.round(i * step)]);
    }
    picked.push(sorted[sorted.length - 1]);
    return picked;
  }

  /**
   * Sample frames across the timeline on a lightweight offscreen QA canvas and inspect pixels
   * for black/blank frames, frozen frames, and opaque full-screen overlays masking the video.
   */
  async function sampleTimelineFrames(params) {
    const {
      edl,
      clipsMap,
      getVideoElement,
      aspectRatio = "9:16",
      captionOptions = {},
      showCaptions = true,
      showOverlays = true,
      maxSamples = 12,
      onSampleProgress
    } = params || {};

    const timestamps = buildSampleTimestamps(edl, maxSamples);
    if (timestamps.length === 0) {
      return { sampledCount: 0, blankFrames: [], coveredFrames: [], frozenFrames: [], samples: [] };
    }

    // Lightweight QA canvas dimensions (fast pixel readback, preserves aspect ratio)
    const qaW = aspectRatio === "16:9" ? 288 : aspectRatio === "1:1" ? 200 : 180;
    const qaH = aspectRatio === "16:9" ? 162 : aspectRatio === "1:1" ? 200 : 320;

    let qaCanvas = null;
    let qaCtx = null;
    if (typeof document !== "undefined" && typeof document.createElement === "function") {
      qaCanvas = document.createElement("canvas");
      qaCanvas.width = qaW;
      qaCanvas.height = qaH;
      qaCtx = qaCanvas.getContext("2d", { willReadFrequently: true });
    }

    const samples = [];
    const blankFrames = [];
    const coveredFrames = [];
    const frozenFrames = [];

    // Remember original video playback positions so sampling doesn't disturb user scrub point
    const savedVideoTimes = new Map();
    if (typeof getVideoElement === "function" && clipsMap instanceof Map) {
      for (const clipId of clipsMap.keys()) {
        const v = getVideoElement(clipId);
        if (v && Number.isFinite(v.currentTime)) {
          savedVideoTimes.set(clipId, v.currentTime);
        }
      }
    }

    try {
      for (let i = 0; i < timestamps.length; i++) {
        const t = timestamps[i];
        if (typeof onSampleProgress === "function") {
          onSampleProgress(i + 1, timestamps.length, t);
        }

        const mapped = global.TaxtronEDL.mapEditedTimeToSource(edl, t, clipsMap);
        const clip = mapped && clipsMap instanceof Map ? clipsMap.get(mapped.cut.clipId) || null : null;
        const videoEl = clip && typeof getVideoElement === "function" ? getVideoElement(clip.clipId) : null;
        const localTime = getCutLocalTimeSec(mapped);
        const transFx = getTransitionTransform(mapped);
        const zoomScale =
          (mapped ? global.TaxtronEDL.getZoomScale(mapped.cut, localTime) : 1.0) * transFx.zoomMultiplier;
        const activeOverlays = showOverlays ? global.TaxtronEDL.getActiveOverlays(edl, t) : [];

        if (qaCtx) {
          await drawFrameSafely(qaCtx, {
            videoEl,
            targetTime: mapped ? mapped.sourceTime : 0,
            canvasW: qaW,
            canvasH: qaH,
            zoomScale,
            panXPct: transFx.panXPct,
            clip,
            fallbackCtx: { clipsMap, getVideoElement },
            timeoutMs: 360
          });

          if (showOverlays && edl) {
            if (edl.templateId === "brand" && edl.brandCornerTag) {
              drawBrandCornerTag(qaCtx, edl.brandCornerTag, qaW, qaH);
            }
            for (const ov of activeOverlays) {
              drawMotionOverlay(qaCtx, ov, t, qaW, qaH);
            }
            drawBrandLogo(qaCtx, edl, qaW, qaH);
          }

          if (showCaptions && edl) {
            const cap = global.TaxtronEDL.getActiveCaption(edl, t);
            if (cap) {
              drawKineticCaptions(qaCtx, cap, t, qaW, qaH, captionOptions);
            }
          }
        }

        const metrics = qaCtx
          ? analyzeCanvasPixels(qaCtx, qaW, qaH, activeOverlays)
          : {
              meanLuminance: 64,
              stdDevLuminance: 24,
              darkPixelRatio: 0,
              borderMeanLuminance: 64,
              borderStdDev: 24,
              isBlankOrBlack: false,
              isOpaqueCovered: false,
              frameHash: null
            };

        const sample = {
          time: t,
          cutIndex: mapped ? mapped.cutIndex : -1,
          clipId: mapped ? mapped.cut.clipId : null,
          sourceTime: mapped ? mapped.sourceTime : 0,
          localProgress: mapped ? mapped.localProgress : 0,
          isDemo: Boolean(clip && clip.isDemo),
          activeOverlayTypes: activeOverlays.map((o) => o.type),
          ...metrics
        };

        if (sample.isBlankOrBlack) {
          blankFrames.push(sample);
        }
        if (sample.isOpaqueCovered) {
          coveredFrames.push(sample);
        }

        // Check for frozen frame: identical pixel hash on same real clip across >= 1.8s source delta
        if (samples.length > 0 && !sample.isDemo && sample.frameHash) {
          const prev = samples[samples.length - 1];
          if (
            prev.clipId === sample.clipId &&
            Math.abs(sample.sourceTime - prev.sourceTime) >= 1.8 &&
            frameHashDiff(prev.frameHash, sample.frameHash) < 1.2 &&
            !sample.isBlankOrBlack
          ) {
            frozenFrames.push(sample);
          }
        }

        samples.push(sample);
      }
    } finally {
      // Restore original video seek positions quietly
      if (typeof getVideoElement === "function") {
        for (const [clipId, origTime] of savedVideoTimes.entries()) {
          const v = getVideoElement(clipId);
          if (v && v.readyState >= 1) {
            try {
              v.currentTime = origTime;
            } catch {
              // ignore restore error
            }
          }
        }
      }
    }

    return {
      sampledCount: samples.length,
      blankFrames,
      coveredFrames,
      frozenFrames,
      samples
    };
  }

  global.TaxtronMotion = {
    clampSafeSourceTime,
    waitForSafeVideoFrame,
    drawFrameSafely,
    drawVideoFrame,
    getTransitionTransform,
    applyCutTransitionFx,
    hasDevanagariText,
    getCanvasFontStack,
    getCaptionFontStack,
    getCaptionWordSpringScale,
    computeCaptionSafePosition,
    drawKineticCaptions,
    drawMotionOverlay,
    drawBrandCornerTag,
    drawBrandLogo,
    drawSafeZones,
    drawWatermark,
    renderCompositeFrame,
    analyzeCanvasPixels,
    buildSampleTimestamps,
    sampleTimelineFrames
  };
})(window);
