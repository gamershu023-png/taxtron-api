/**
 * Belvoid Studio — Workspace polish (`desktop/ui-polish.js`)
 *
 * Everyday behaviour editors expect, added without touching the edit engine:
 * - Top bar that always fits: less important labels drop out one step at a time when
 *   space runs out (any window width, Creator or Pro, 100-150% Windows scaling)
 * - Drag files from Explorer / Finder straight into the app (Tauri `tauri://drag-drop`
 *   gives real paths; the browser preview uses HTML5 files), dropped onto a track they
 *   land at the time under the cursor
 * - Drag a clip from the media bin onto any track at the cursor time, with a ghost and
 *   a drop line (pointer events, so it also works in WebView2 where HTML5 drag is off)
 * - Empty-timeline hint, Q / W trim-to-playhead, select-all-on-track helpers
 */

import { isTauriRuntime, listenEvent } from "./tauri-bridge.js";

const MEDIA_EXT = /\.(mp4|mov|m4v|mkv|webm|mp3|wav|m4a|aac|ogg|flac|png|jpe?g|webp)$/i;
const FIT_LEVELS = 8;

export function installUiPolish(host, registry) {
  const { store, state, $ } = host;

  // ------------------------------------------------------------------ top bar fit
  const topbar = document.querySelector(".topbar");
  const left = document.querySelector(".topbar-left");
  const setFit = (n) => {
    for (let i = 1; i <= FIT_LEVELS; i += 1) document.body.classList.toggle(`bv-fit-${i}`, i <= n);
  };
  const overflowing = () => {
    if (!topbar || !left) return false;
    const leftOver = left.scrollWidth > left.clientWidth + 1;
    const barOver = topbar.scrollWidth > topbar.clientWidth + 1;
    const title = $("projectTitleInput");
    const titleSquashed = title && title.offsetParent !== null && title.getBoundingClientRect().width < 90;
    return leftOver || barOver || titleSquashed;
  };
  let fitQueued = false;
  const fitTopbar = () => {
    fitQueued = false;
    if (!topbar) return;
    // Start from the level we have: each check is a full layout, which is slow on a long timeline.
    let level = Math.max(0, Math.min(FIT_LEVELS, Number(document.body.dataset.bvFit) || 0));
    setFit(level);
    if (overflowing()) {
      while (level < FIT_LEVELS && overflowing()) {
        level += 1;
        setFit(level);
      }
    } else {
      while (level > 0) {
        setFit(level - 1);
        if (overflowing()) {
          setFit(level);
          break;
        }
        level -= 1;
      }
    }
    document.body.dataset.bvFit = String(level);
    // Our own bv-fit-* class changes must not queue another fit (that looped every frame).
    bodyObserver.takeRecords();
  };
  const queueFit = () => {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(fitTopbar);
  };
  window.addEventListener("resize", queueFit);
  const bodyObserver = new MutationObserver(queueFit);
  bodyObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  if (topbar) new MutationObserver(queueFit).observe(topbar, { childList: true, subtree: true, characterData: true });
  if (document.fonts?.ready) document.fonts.ready.then(queueFit).catch(() => {});
  queueFit();

  // ------------------------------------------------------------------ placing media at a time
  const VIDEO_TRACKS = ["V1", "V2", "V3", "V4", "V5", "V6"];
  const AUDIO_TRACKS = ["A1", "A2", "A3", "A4", "A5", "A6"];
  const laneAt = (x, y) => {
    const el = document.elementFromPoint(x, y);
    const lane = el?.closest?.(".track-lane[data-track]");
    if (!lane) return null;
    const key = lane.dataset.track;
    if (!VIDEO_TRACKS.includes(key) && !AUDIO_TRACKS.includes(key)) return { lane, key, sec: 0, usable: false };
    const rect = $("timelineTracksContainer").getBoundingClientRect();
    const sec = Math.max(0, (x - rect.left) / Math.max(1, state.pxPerSec));
    return { lane, key, sec, usable: true };
  };
  const trackFor = (asset, key) => {
    if (asset.kind === "audio") return AUDIO_TRACKS.includes(key) ? key : "A3";
    if (VIDEO_TRACKS.includes(key)) return key;
    return asset.kind === "image" ? "V2" : "V1";
  };
  const clipDur = (c) => Math.max(0.1, (c.endSec - c.startSec) / Math.max(0.25, Number(c.speed) || 1));

  /** Add `asset` on `track` starting at `sec` (V1 stays magnetic: the clip slots in between clips). */
  const placeMediaAt = (asset, trackKey, sec) => {
    if (store.edl.tracks?.[trackKey]?.locked) {
      host.showToast(`Track ${trackKey} is locked. Unlock it (L) to drop clips there.`, "error");
      return null;
    }
    const id = host.addClipAndPreview(asset, trackKey);
    if (!id) return null;
    const snapped = Math.round((typeof store.frame === "function" ? store.frame(sec) : sec) * 1000) / 1000;
    store.commit(
      (d) => {
        const list = asset.kind === "audio" ? d.audioClips : d.videoClips;
        const clip = list.find((c) => c.id === id);
        if (!clip) return;
        if (trackKey === "V1") {
          const others = d.videoClips.filter((c) => c.track === "V1" && c.id !== id).sort((a, b) => (a.timelineStartSec || 0) - (b.timelineStartSec || 0));
          const before = others.find((c) => (c.timelineStartSec || 0) + clipDur(c) / 2 > snapped);
          clip.timelineStartSec = before ? Math.max(0, (before.timelineStartSec || 0) - 0.0005) : 1e6;
        } else {
          clip.timelineStartSec = snapped;
          // Overwrite edit, like a moved clip: the dropped clip cuts away what it covers on its track
          store.resolveOverlaps?.(id, d);
        }
      },
      { reason: "drop-place", skipUndo: true }
    );
    state.selectedItemId = id;
    const clip = [...store.edl.videoClips, ...store.edl.audioClips].find((c) => c.id === id);
    if (clip) state.playheadSec = Number(clip.timelineStartSec) || 0;
    host.renderTimeline();
    host.renderInspector();
    host.updatePlayheadUi();
    host.renderPreviewNow();
    return id;
  };
  host.placeMediaAt = placeMediaAt;

  // ------------------------------------------------------------------ drop line + ghost
  let dropLine = null;
  const showDropLine = (hit) => {
    if (!hit?.usable) {
      dropLine?.remove();
      dropLine = null;
      document.querySelectorAll(".track-lane.bv-drop-target").forEach((n) => n.classList.remove("bv-drop-target"));
      return;
    }
    document.querySelectorAll(".track-lane.bv-drop-target").forEach((n) => n !== hit.lane && n.classList.remove("bv-drop-target"));
    hit.lane.classList.add("bv-drop-target");
    if (!dropLine) {
      dropLine = document.createElement("div");
      dropLine.className = "bv-drop-line";
    }
    if (dropLine.parentElement !== hit.lane) hit.lane.appendChild(dropLine);
    dropLine.style.left = `${Math.round(hit.sec * state.pxPerSec)}px`;
    dropLine.dataset.label = host.formatTimecode ? host.formatTimecode(hit.sec, store.edl.fps || 30).slice(3) : `${hit.sec.toFixed(2)}s`;
  };

  // ------------------------------------------------------------------ media bin → timeline (pointer drag)
  const startBinDrag = (ev, mediaId, sourceEl) => {
    const asset = state.mediaPool.get(mediaId);
    if (!asset) return;
    const x0 = ev.clientX;
    const y0 = ev.clientY;
    let ghost = null;
    let hit = null;
    const move = (e) => {
      if (!ghost) {
        if (Math.hypot(e.clientX - x0, e.clientY - y0) < 6) return;
        ghost = document.createElement("div");
        ghost.className = `bv-drag-ghost kind-${asset.kind}`;
        const thumb = sourceEl.querySelector("img, canvas.bv-thumb");
        let thumbHtml = `<span class="bv-drag-kind">${host.escapeHtml(asset.kind)}</span>`;
        if (thumb?.tagName === "IMG") thumbHtml = `<img src="${host.escapeHtml(thumb.src)}" alt=""/>`;
        ghost.innerHTML = `${thumbHtml}<span>${host.escapeHtml(asset.name)}</span><small>${asset.durationSec.toFixed(1)}s</small>`;
        if (thumb?.tagName === "CANVAS") {
          const c = document.createElement("canvas");
          c.width = thumb.width;
          c.height = thumb.height;
          try {
            c.getContext("2d").drawImage(thumb, 0, 0);
          } catch {
            // tainted canvases still draw; ignore failures
          }
          ghost.prepend(c);
          ghost.querySelector(".bv-drag-kind")?.remove();
        }
        document.body.appendChild(ghost);
        document.body.classList.add("bv-dragging-media");
      }
      ghost.style.transform = `translate(${e.clientX + 12}px, ${e.clientY + 10}px)`;
      hit = laneAt(e.clientX, e.clientY);
      if (hit?.usable) {
        hit.key = trackFor(asset, hit.key);
        hit.lane = document.querySelector(`.track-lane[data-track="${hit.key}"]`) || hit.lane;
      }
      showDropLine(hit);
      e.preventDefault();
    };
    const up = () => {
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", up, true);
      document.body.classList.remove("bv-dragging-media");
      ghost?.remove();
      showDropLine(null);
      if (ghost && hit?.usable) {
        placeMediaAt(asset, hit.key, hit.sec);
        host.showToast(`Added ${asset.name} to ${hit.key} at ${hit.sec.toFixed(1)}s`);
      }
    };
    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", up, true);
  };

  document.addEventListener(
    "pointerdown",
    (ev) => {
      if (ev.button !== 0) return;
      const card = ev.target.closest?.(".media-card[data-media-id], .media-tile[data-media-id]");
      if (!card || ev.target.closest("button, input, select, a")) return;
      startBinDrag(ev, card.dataset.mediaId, card);
    },
    true
  );
  // Native HTML5 dragging of bin cards fights the pointer drag (and is off in WebView2 anyway).
  document.addEventListener(
    "dragstart",
    (ev) => {
      if (ev.target?.closest?.(".media-card, .media-tile")) ev.preventDefault();
    },
    true
  );

  // ------------------------------------------------------------------ files from the OS
  const overlay = document.createElement("div");
  overlay.className = "bv-drop-overlay";
  overlay.innerHTML = `<div class="bv-drop-card"><div class="bv-drop-icon">⤓</div><strong>Drop to import</strong><span>Videos, music, voice and pictures. Drop on a track to place them there.</span></div>`;
  document.body.appendChild(overlay);
  const setOverlay = (on) => overlay.classList.toggle("show", Boolean(on));

  const importDropped = async (entries, point) => {
    const usable = entries.filter((e) => MEDIA_EXT.test(e.name));
    const skipped = entries.length - usable.length;
    if (!usable.length) {
      host.showToast("Those files can't be used. Drop MP4, MOV, MP3, WAV, PNG or JPG files.", "error");
      return;
    }
    const hit = point ? laneAt(point.x, point.y) : null;
    const onTrack = hit?.usable;
    const added = await host.ingestMediaEntries(usable, { autoPlace: !onTrack });
    if (onTrack) {
      let at = hit.sec;
      for (const asset of added) {
        placeMediaAt(asset, trackFor(asset, hit.key), at);
        at += Math.max(0.5, Number(asset.durationSec) || 5);
      }
    }
    host.showToast(`Imported ${added.length} file${added.length === 1 ? "" : "s"}${onTrack ? ` onto ${hit.key}` : ""}${skipped ? ` (${skipped} skipped: not a video, sound or picture)` : ""}.`);
  };

  if (isTauriRuntime()) {
    const toCss = (pos) => {
      const r = window.devicePixelRatio || 1;
      return pos ? { x: Number(pos.x) / r, y: Number(pos.y) / r } : null;
    };
    listenEvent("tauri://drag-enter", () => setOverlay(true)).catch(() => {});
    listenEvent("tauri://drag-over", (p) => {
      setOverlay(true);
      const pt = toCss(p?.position);
      if (pt) {
        overlay.classList.toggle("over-timeline", Boolean(laneAt(pt.x, pt.y)?.usable));
        showDropLine(laneAt(pt.x, pt.y));
      }
    }).catch(() => {});
    listenEvent("tauri://drag-leave", () => {
      setOverlay(false);
      showDropLine(null);
    }).catch(() => {});
    listenEvent("tauri://drag-drop", (p) => {
      setOverlay(false);
      showDropLine(null);
      const paths = Array.isArray(p?.paths) ? p.paths : [];
      if (!paths.length) return;
      const entries = paths.map((path) => ({ isNativePath: true, path: String(path), name: String(path).split(/[\\/]/).pop() || "media" }));
      importDropped(entries, toCss(p?.position)).catch((err) => host.showToast(`Import failed: ${err?.message || err}`, "error"));
    }).catch(() => {});
  } else {
    let depth = 0;
    const hasFiles = (e) => [...(e.dataTransfer?.types || [])].includes("Files");
    window.addEventListener("dragenter", (e) => {
      if (!hasFiles(e)) return;
      depth += 1;
      setOverlay(true);
    });
    window.addEventListener("dragleave", (e) => {
      if (!hasFiles(e)) return;
      depth = Math.max(0, depth - 1);
      if (!depth) {
        setOverlay(false);
        showDropLine(null);
      }
    });
    window.addEventListener("dragover", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      const hit = laneAt(e.clientX, e.clientY);
      overlay.classList.toggle("over-timeline", Boolean(hit?.usable));
      showDropLine(hit);
    });
    window.addEventListener("drop", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      e.stopPropagation();
      depth = 0;
      setOverlay(false);
      showDropLine(null);
      const files = [...(e.dataTransfer?.files || [])];
      const entries = files.map((file) => ({ isNativePath: false, file, path: file.name, name: file.name, objectUrl: URL.createObjectURL(file) }));
      importDropped(entries, { x: e.clientX, y: e.clientY }).catch((err) => host.showToast(`Import failed: ${err?.message || err}`, "error"));
    }, true);
  }

  // ------------------------------------------------------------------ empty timeline hint
  const tracks = $("timelineTracksContainer");
  const scroll = $("timelineScroll");
  const hint = document.createElement("div");
  hint.className = "bv-timeline-empty";
  hint.innerHTML = `<div><strong>Your timeline is empty</strong><span>Drag videos here from your folder or the media bin, or</span></div><button type="button" class="btn btn-xs btn-primary" data-bv-empty-import>+ Import media</button><button type="button" class="btn btn-xs" data-bv-empty-tpl>✦ Start from a template</button>`;
  hint.querySelector("[data-bv-empty-import]").addEventListener("click", () => registry.run("media.import"));
  hint.querySelector("[data-bv-empty-tpl]").addEventListener("click", () => registry.run("templates.open"));
  if (scroll) {
    scroll.style.position = scroll.style.position || "relative";
    scroll.appendChild(hint);
  }
  const syncEmpty = () => {
    const e = store.edl;
    const empty = !e.videoClips.length && !e.audioClips.length && !e.captions.length && !(e.motionGraphics || []).length;
    hint.classList.toggle("show", empty);
  };
  store.subscribe(syncEmpty);
  syncEmpty();
  void tracks;

  // ------------------------------------------------------------------ media bin search + filter
  const filterBox = $("bvBinFilter");
  const binFilter = { q: "", kind: "all" };
  const applyBinFilter = () => {
    const count = state.mediaPool.size;
    if (filterBox) filterBox.hidden = count < 2;
    const q = binFilter.q.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll("#editMediaPoolList .media-card[data-media-id], #mediaPageGrid .media-tile[data-media-id]").forEach((el) => {
      const asset = state.mediaPool.get(el.dataset.mediaId);
      const ok = asset && (binFilter.kind === "all" || asset.kind === binFilter.kind) && (!q || asset.name.toLowerCase().includes(q));
      el.hidden = !ok;
      if (ok && el.classList.contains("media-card")) shown += 1;
    });
    const list = $("editMediaPoolList");
    let none = list?.querySelector(".bv-bin-none");
    const needNone = count > 0 && shown === 0 && (q || binFilter.kind !== "all");
    if (needNone && list && !none) {
      none = document.createElement("div");
      none.className = "bv-bin-none";
      list.appendChild(none);
    }
    if (none) {
      none.hidden = !needNone;
      none.textContent = needNone ? "Nothing matches. Clear the search or pick All." : "";
    }
  };
  $("bvBinSearch")?.addEventListener("input", (e) => {
    binFilter.q = e.target.value;
    applyBinFilter();
  });
  filterBox?.querySelectorAll(".bv-chip").forEach((chip) =>
    chip.addEventListener("click", () => {
      binFilter.kind = chip.dataset.kind;
      filterBox.querySelectorAll(".bv-chip").forEach((c) => c.classList.toggle("active", c === chip));
      applyBinFilter();
    })
  );
  for (const id of ["editMediaPoolList", "mediaPageGrid"]) {
    const el = $(id);
    if (el) new MutationObserver(() => requestAnimationFrame(applyBinFilter)).observe(el, { childList: true });
  }
  applyBinFilter();

  // ------------------------------------------------------------------ trim to playhead (Q / W)
  const selectedClip = () => {
    const sel = host.findSelectedItem();
    if (sel && (sel.kind === "video" || sel.kind === "audio")) return sel;
    // No selection: the clip on V1 (or the first video track) under the playhead.
    const t = state.playheadSec;
    const under = store.edl.videoClips.find((c) => c.track === "V1" && t >= (c.timelineStartSec || 0) && t < (c.timelineStartSec || 0) + clipDur(c));
    return under ? { kind: "video", item: under } : null;
  };
  const trimTo = (side) => {
    const sel = selectedClip();
    if (!sel) {
      host.showToast("Put the playhead over a clip (or select one) to trim it.");
      return;
    }
    const c = sel.item;
    const t0 = Number(c.timelineStartSec) || 0;
    const speed = Math.max(0.25, Number(c.speed) || 1);
    const local = state.playheadSec - t0;
    if (local <= 0.05 || local >= clipDur(c) - 0.05) {
      host.showToast("Move the playhead inside the clip first.");
      return;
    }
    const listKey = sel.kind === "audio" ? "audioClips" : "videoClips";
    store.commit(
      (d) => {
        const clip = d[listKey].find((x) => x.id === c.id);
        if (!clip) return;
        if (side === "start") {
          clip.startSec = Math.round((clip.startSec + local * speed) * 1000) / 1000;
          if (clip.track !== "V1" && !d.rippleEdit) clip.timelineStartSec = Math.round((t0 + local) * 1000) / 1000;
        } else {
          clip.endSec = Math.round((clip.startSec + local * speed) * 1000) / 1000;
        }
        clip.userLocked = true;
      },
      { reason: "trim-to-playhead", trackManualAction: "cutsTrimmed" }
    );
    if (side === "start" && (c.track === "V1" || store.edl.rippleEdit)) state.playheadSec = t0;
    host.renderTimeline();
    host.renderInspector();
    host.updatePlayheadUi();
    host.renderPreviewNow();
    host.showToast(side === "start" ? "Trimmed the start to the playhead." : "Trimmed the end to the playhead.");
  };
  registry.register({ id: "edit.trimStart", title: "Trim Start to Playhead", group: "Edit", run: () => trimTo("start"), keywords: "ripple trim q in point" });
  registry.register({ id: "edit.trimEnd", title: "Trim End to Playhead", group: "Edit", run: () => trimTo("end"), keywords: "ripple trim w out point" });

  return { placeMediaAt, fitTopbar };
}
