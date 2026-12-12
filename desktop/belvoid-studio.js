/**
 * Belvoid Studio — Orchestrator (`desktop/belvoid-studio.js`)
 *
 * Wires every Belvoid Studio module into the app through one command registry:
 * shell (menus, resizable panels, minimap, welcome, about), command palette, keyboard shortcuts,
 * .belvoid projects (save / auto-save / recovery / relink), silence remover, color looks,
 * audio chain + VU meters, pro inspector, timeline toolbar, export modal and update checker.
 */

import { CommandRegistry, installCommandPalette } from "./command-palette.js";
import { installShell, showAbout, showWelcome, shouldShowWelcome, openModal } from "./belvoid-shell.js";
import { installShortcuts } from "./shortcuts.js";
import { installProjectIO } from "./project-io.js";
import { installSilenceRemover } from "./silence-remover.js";
import { installColorFx, LOOK_PRESETS } from "./color-fx.js";
import { installAudioChain } from "./audio-chain.js";
import { installInspectorPro } from "./inspector-pro.js";
import { installTimelineTools } from "./timeline-tools.js";
import { installExportModal } from "./export-modal.js";
import { installClipActions } from "./clip-actions.js";
import { installTemplateStudio } from "./template-studio.js";
import { installAiStudio } from "./ai-studio.js";
import { installVoiceover } from "./voiceover-panel.js";
import { installBgRemove } from "./bg-remove-panel.js";
import { installPersonCutout } from "./person-cutout.js";
import { installDub } from "./dub-panel.js";
import { installBrandKit } from "./brand-kit-panel.js";
import { installBeatSync } from "./beat-sync-panel.js";
import { installCopilotPanel } from "./copilot-panel.js";
import { installByok } from "./byok-panel.js";
import { installUiPolish } from "./ui-polish.js";
import { installMediaThumbs } from "./media-thumbs.js";
import { installEffectsBrowser } from "./effects-browser.js";
import { installContentLibrary } from "./content-library.js";
import { installWebMedia } from "./web-media.js";
import { installAutopilot } from "./autopilot-panel.js";
import { installStarter } from "./starter-flow.js";
import { installTour } from "./tour.js";
import { installSettings } from "./settings.js";
import { installUpdateChecker, installWebDownloadBanner } from "./update-checker.js";
import { MG_TEMPLATES } from "./transitions-mg.js";
import { EDIT_OPS_VERSION } from "./edit-ops.js";
import { getAppVersion, openExternalUrl, APP_VERSION, isTauriRuntime } from "./tauri-bridge.js";

const WEBSITE_URL = "https://belvoid.com/";

/** Sorted unique edit points (clip/caption/graphic boundaries) on the timeline. */
export function collectEditPoints(edl) {
  const pts = new Set([0]);
  const add = (v) => Number.isFinite(v) && pts.add(Math.round(v * 1000) / 1000);
  for (const c of [...edl.videoClips, ...edl.audioClips]) {
    const t0 = Number(c.timelineStartSec) || 0;
    add(t0);
    add(t0 + (c.endSec - c.startSec) / Math.max(0.25, Number(c.speed) || 1));
  }
  for (const c of [...edl.captions, ...(edl.motionGraphics || [])]) {
    add(Number(c.startSec));
    add(Number(c.endSec));
  }
  return [...pts].sort((a, b) => a - b);
}

export function installBelvoidStudio(baseHost) {
  const host = { ...baseHost, appVersion: APP_VERSION };
  const { store, state, $ } = host;
  const registry = new CommandRegistry();

  // ---------------------------------------------------------------- host services
  host.openExternal = (url) => openExternalUrl(url).catch((err) => host.showToast(`Could not open link: ${err?.message || err}`, "error"));

  const updateWindowTitle = () => {
    const title = `${store.dirty ? "● " : ""}${store.edl.projectTitle || "Untitled"} — Belvoid Studio`;
    if (document.title !== title) document.title = title;
    const win = window.__TAURI__?.window?.getCurrentWindow?.();
    win?.setTitle?.(title).catch?.(() => {});
  };

  host.syncProjectChrome = () => {
    const edl = store.edl;
    if ($("projectTitleInput")) $("projectTitleInput").value = edl.projectTitle || "";
    const sel = $("aspectSelect");
    if (sel) sel.value = edl.aspectRatio;
    host.getViewer()?.resizeForAspect(edl.aspectRatio);
    if ($("deliverBurnCaptions")) $("deliverBurnCaptions").checked = edl.burnCaptions !== false;
    host.renderMediaViews();
    host.renderTimeline();
    host.renderInspector();
    host.renderColorAndAudioPage();
    host.updatePlayheadUi();
    host.updateOnboardingAndJourneyUi();
    host.renderPreviewNow();
    updateWindowTitle();
  };

  // ---------------------------------------------------------------- modules
  const projects = installProjectIO(host);
  host.newProject = projects.newProject;
  host.openProjectPath = projects.openProjectPath;
  host.openProjectDialog = projects.openProjectDialog;
  host.getRecentProjects = projects.getRecentProjects;

  const silence = installSilenceRemover(host);
  const color = installColorFx(host);
  installAudioChain(host);
  const inspector = installInspectorPro(host);
  const exporter = installExportModal(host);
  const updates = installUpdateChecker(host);
  host.checkForUpdates = (opts) => updates.check(opts);

  // ---------------------------------------------------------------- commands
  const reg = (id, title, group, run, extra = {}) => registry.register({ id, title, group, run, ...extra });
  const hasSelection = () => Boolean(host.findSelectedItem());
  const total = () => store.getTotalDuration();
  const fps = () => Math.max(1, Number(store.edl.fps) || 30);
  const seek = (sec) => {
    state.playheadSec = Math.max(0, Math.min(Math.max(0, total() - 0.001), sec));
    host.updatePlayheadUi();
    host.renderPreviewNow();
  };

  // File / project
  reg("project.new", "New Project", "File", () => projects.newProject(store.edl.aspectRatio), { keywords: "create blank" });
  reg("project.open", "Open Project…", "File", () => projects.openProjectDialog(), { keywords: ".belvoid load" });
  reg("project.save", "Save Project", "File", () => projects.save());
  reg("project.saveAs", "Save Project As…", "File", () => projects.saveAs());
  reg("project.welcome", "Show Welcome Screen", "File", () => openWelcome(), { keywords: "recent dashboard start" });
  reg("media.import", "Import Media…", "File", () => host.importLocalMedia(), { keywords: "add video audio image" });
  reg("captions.importSrt", "Import Subtitles (.srt)…", "File", () => inspector.importSrt(), { keywords: "vtt captions" });
  reg("captions.exportSrt", "Export Subtitles (.srt)…", "File", () => inspector.exportSrt(), { keywords: "captions" });
  reg("export.video", "Export Video…", "File", () => exporter.open(), { keywords: "render mp4 deliver 4k 1080p" });
  reg("export.frame", "Export Current Frame as PNG", "File", () => exporter.exportFrame(1080).catch((err) => host.showToast(String(err?.message || err), "error")), { keywords: "still screenshot thumbnail" });

  // Edit
  reg("edit.undo", "Undo", "Edit", () => store.undo() || host.showToast("Nothing to undo."), { enabled: () => store.canUndo() });
  reg("edit.redo", "Redo", "Edit", () => store.redo() || host.showToast("Nothing to redo."), { enabled: () => store.canRedo() });
  reg("edit.split", "Split at Playhead", "Edit", () => host.splitAtPlayhead(), { keywords: "blade cut razor" });
  reg(
    "edit.splitAll",
    "Split All Tracks at Playhead",
    "Edit",
    () => {
      const ids = store.splitAllAt(state.playheadSec);
      host.showToast(ids.length ? `Split ${ids.length} clip${ids.length === 1 ? "" : "s"} at the playhead.` : "No unlocked clip under the playhead.");
    },
    { keywords: "blade cut razor every track" }
  );
  const nudge = (frames) => {
    const sel = host.findSelectedItem();
    if (!sel) {
      host.showToast("Select a clip, caption or graphic to nudge.");
      return;
    }
    if (store.isItemLocked(sel.item.id)) {
      host.showToast(`Track ${sel.item.track} is locked.`, "error");
      return;
    }
    const moved = store.nudgeItems([sel.item.id], frames, host.mediaDurationFor);
    if (!moved && sel.item.track === "V1") host.showToast("This clip can't slide further (it needs room in the clips next to it).");
  };
  reg("edit.nudgeBack", "Nudge Selected 1 Frame Earlier", "Edit", () => nudge(-1), { enabled: hasSelection, keywords: "move slide frame" });
  reg("edit.nudgeFwd", "Nudge Selected 1 Frame Later", "Edit", () => nudge(1), { enabled: hasSelection, keywords: "move slide frame" });
  reg("edit.nudgeBack10", "Nudge Selected 10 Frames Earlier", "Edit", () => nudge(-10), { enabled: hasSelection, keywords: "move slide" });
  reg("edit.nudgeFwd10", "Nudge Selected 10 Frames Later", "Edit", () => nudge(10), { enabled: hasSelection, keywords: "move slide" });
  reg(
    "edit.rippleDelete",
    "Delete Selected (Ripple)",
    "Edit",
    () => {
      const sel = host.findSelectedItem();
      if (!sel) {
        host.showToast("Select a clip, caption or graphic to delete.");
        return;
      }
      if (store.edl.rippleEdit) store.rippleDeleteItem(sel.item.id);
      else store.deleteItem(sel.item.id);
      state.selectedItemId = null;
      host.renderInspector();
    },
    { enabled: hasSelection, keywords: "remove" }
  );
  reg("edit.silence", "Remove Silence…", "Edit", () => silence.openDialog(), { keywords: "dead air jump cut rms" });
  reg("edit.toggleRipple", "Ripple Edit", "Edit", () => {
    store.commit((d) => {
      d.rippleEdit = !d.rippleEdit;
    }, { reason: "ripple-toggle", skipUndo: true });
    host.showToast(`Ripple edit ${store.edl.rippleEdit ? "ON" : "OFF"}`);
  }, { checked: () => Boolean(store.edl.rippleEdit) });
  reg("edit.toggleSnap", "Snapping", "Edit", () => {
    store.commit((d) => {
      d.snapping = !d.snapping;
    }, { reason: "snap-toggle", skipUndo: true });
    host.showToast(`Snapping ${store.edl.snapping ? "ON" : "OFF"}`);
  }, { checked: () => Boolean(store.edl.snapping) });
  reg("tool.select", "Select / Trim Tool", "Tools", () => host.setActiveTool("select"), { checked: () => state.activeTool === "select" });
  reg("tool.blade", "Blade Tool", "Tools", () => host.setActiveTool("blade"), { checked: () => state.activeTool === "blade" });
  reg("tool.slip", "Slip Tool", "Tools", () => host.setActiveTool("slip"), { checked: () => state.activeTool === "slip" });
  reg("keyframe.add", "Add Keyframe at Playhead", "Edit", () => inspector.addKeyframeAtPlayhead(), { keywords: "animate key" });
  reg("edit.speedRamp", "Apply Speed Ramp to Selected Clip", "Edit", () => inspector.applySpeedRamp(), { enabled: hasSelection });
  for (const [k, t] of Object.entries(MG_TEMPLATES)) {
    reg(`graphic.add.${k}`, `Add ${t.label}`, "Graphics", () => inspector.addGraphic(k), { keywords: "motion graphics title text" });
  }

  // View / workspace
  reg("mode.creator", "Creator Mode", "View", () => host.applyUiMode("creator"), { checked: () => state.uiMode === "creator" });
  reg("mode.pro", "Pro Editor Mode", "View", () => host.applyUiMode("pro"), { checked: () => state.uiMode === "pro" });
  for (const ar of ["16:9", "9:16", "1:1", "4:5"]) {
    reg(`aspect.${ar}`, `Aspect ${ar}`, "View", () => host.setAspect(ar), { checked: () => store.edl.aspectRatio === ar, keywords: "ratio canvas" });
  }
  reg("view.safeGuides", "Safe-Zone Guides", "View", () => $("toggleSafeGuidesBtn")?.click(), { checked: () => Boolean(state.showSafeGuides) });
  reg("view.beforeAfter", "Before / After Split", "View", () => color.toggleSplit(), { checked: () => Boolean(state.splitView), keywords: "compare grade" });
  const zoomBy = (f) => {
    const sl = $("timelineZoomSlider");
    if (!sl) return;
    const next = Math.max(Number(sl.min) || 5, Math.min(Number(sl.max) || 400, Math.round(Number(sl.value) * f)));
    sl.value = String(next);
    sl.dispatchEvent(new Event("input"));
  };
  reg("view.zoomIn", "Zoom Timeline In", "View", () => zoomBy(1.25));
  reg("view.zoomOut", "Zoom Timeline Out", "View", () => zoomBy(0.8));
  reg("view.zoomFit", "Zoom Timeline to Fit", "View", () => shell.minimap?.zoomToFit());
  reg("layout.toggleMedia", "Show / Hide Media Panel", "View", () => shell.layout?.toggle("left"), { checked: () => !shell.layout?.isHidden("left") });
  reg("layout.toggleInspector", "Show / Hide Inspector", "View", () => shell.layout?.toggle("right"), { checked: () => !shell.layout?.isHidden("right") });
  reg("layout.reset", "Reset Panel Layout", "View", () => shell.layout?.reset());
  for (const [page, label] of [["media", "Media"], ["edit", "Edit"], ["aicut", "AI Auto-Cut"], ["color", "Color & Audio"], ["deliver", "Deliver"]]) {
    reg(`page.${page}`, `Go to ${label} Page`, "Navigate", () => {
      if ((page === "media" || page === "color") && state.uiMode !== "pro") host.applyUiMode("pro");
      host.switchPage(page);
    });
  }
  for (const [k, look] of Object.entries(LOOK_PRESETS)) {
    reg(`look.${k}`, `Color Look: ${look.label || k}`, "Color", () => color.applyLook(k), { keywords: "grade lut preset" });
  }
  const toggleAudio = (key, label) =>
    reg(`audio.${key}`, label, "Audio", () => {
      store.commit((d) => {
        d[key] = !d[key];
      }, { reason: "audio-toggle", trackManualAction: "audioEdits" });
      host.showToast(`${label}: ${store.edl[key] ? "ON" : "OFF"}`);
    }, { checked: () => Boolean(store.edl[key]) });
  toggleAudio("enableLoudnorm", "Even Out Loudness (-14 LUFS)");
  toggleAudio("enableSidechainDucking", "Auto-Duck Music under Voice");
  toggleAudio("noiseGate", "Cut Hiss Between Words (noise gate)");
  toggleAudio("deHum", "Remove Hum (de-hum)");

  // Transport
  reg("transport.playPause", "Play / Pause", "Playback", () => host.togglePlayPause());
  reg("transport.j", "Shuttle Reverse (J)", "Playback", () => host.shuttleJ());
  reg("transport.k", "Stop (K)", "Playback", () => host.shuttleK());
  reg("transport.l", "Shuttle Forward (L)", "Playback", () => host.shuttleL());
  reg("transport.start", "Go to Start", "Playback", () => seek(0));
  reg("transport.end", "Go to End", "Playback", () => seek(total()));
  reg("transport.frameBack", "Previous Frame", "Playback", () => seek(state.playheadSec - 1 / fps()));
  reg("transport.frameFwd", "Next Frame", "Playback", () => seek(state.playheadSec + 1 / fps()));
  reg("transport.secBack", "Back 1 Second", "Playback", () => seek(state.playheadSec - 1));
  reg("transport.secFwd", "Forward 1 Second", "Playback", () => seek(state.playheadSec + 1));
  reg("transport.prevEdit", "Previous Edit Point", "Playback", () => {
    const p = [...collectEditPoints(store.edl)].reverse().find((t) => t < state.playheadSec - 0.01);
    seek(p ?? 0);
  });
  reg("transport.nextEdit", "Next Edit Point", "Playback", () => {
    const p = collectEditPoints(store.edl).find((t) => t > state.playheadSec + 0.01);
    if (p !== undefined) seek(p);
  });

  // Help
  reg("palette.open", "Command Palette", "Help", () => palette.open());
  reg("help.shortcuts", "Keyboard Shortcuts", "Help", () => showShortcuts());
  reg("help.checkUpdates", "Check for Updates…", "Help", () => updates.check({ manual: true }));
  reg("help.website", "Visit belvoid.com", "Help", () => host.openExternal(WEBSITE_URL));
  reg("help.about", "About Belvoid Studio", "Help", () => showAbout(host));

  // Everyday clip actions: copy/paste/duplicate, freeze, detach audio, mirror, framing, markers, voiceover
  installClipActions(host, registry);
  // AI on real speech: transcript editor, fillers, captions, best clips, smart reframe.
  const ai = installAiStudio(host, registry);
  // AI voiceover on credits: Sarvam voices, Gemini stands in (2.9.0).
  host.voiceover = installVoiceover(host, registry);
  // Remove background: green/blue screen or plain colour, live preview, free (2.9.0).
  host.bgRemove = installBgRemove(host, registry);
  // AI person cut-out without a green screen: MediaPipe on this PC + FFmpeg (2.12.0).
  installPersonCutout(host, registry);
  // Brand kit: name, colours, font, logo on every video and template (2.9.0).
  host.brandKit = installBrandKit(host, registry);
  // Beat sync: cuts on the music's beat, or every N beats (2.9.0).
  host.beatSync = installBeatSync(host, registry);
  installByok(host, registry);
  installCopilotPanel(host, registry, { ai });
  host.ai = ai;
  // AI dubbing: translate + AI voice line by line, in time with the video (2.12.0).
  installDub(host, registry);
  baseHost.ai = ai;
  // app.js reads the plan for AI Auto-Cut prices (2.12.0).
  baseHost.ownAi = host.ownAi;
  baseHost.byok = host.byok;
  if (window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.ai = ai;

  // Templates & ideas: the shared template library (same 42 looks as the web editor)
  const templates = installTemplateStudio(host, registry);
  host.openTemplates = (tab, id) => templates.open(tab, id);
  host.templates = templates;
  if (window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.templates = templates;

  // Workspace polish: top bar fit, drag & drop import, bin → timeline drag, Q/W trims,
  // thumbnails + filmstrips, the Effects browser and Preferences.
  installUiPolish(host, registry);
  const thumbs = installMediaThumbs(host);
  installEffectsBrowser(host, registry);
  // Belvoid Library: shared cloud content (stickers, titles, 3D...) + AI that makes what is missing
  installContentLibrary(host, registry);
  // Free photos / videos / music from the internet + "paste a link"; also fills Copilot media steps.
  installWebMedia(host, registry);
  // One-click Autopilot: pick a goal, get a finished, checked edit (preview + one Undo).
  installAutopilot(host, registry);
  // "Get top output": the beginner's guided path (goal -> video -> look -> extras -> price -> Make it).
  installStarter(host, registry);
  const tour = installTour(host, registry);
  // One-click upgrades (also Edit Ops for Copilot, CLI and MCP): auto zoom punch-ins, clear voice.
  const quickOp = (step, done, none) => {
    if (!store.edl.videoClips.some((c) => c.track === "V1")) return host.showToast("Add a video first.", "error");
    const out = store.applyEditPlan({ version: EDIT_OPS_VERSION, steps: [step] }, { transcripts: store.edl.transcripts }, { reason: step.op });
    const skipped = out.ok && out.report?.skipped?.length;
    host.showToast(!out.ok ? (out.validation?.errors?.[0]?.message || "Couldn't do that here.") : skipped ? none : done, !out.ok || skipped ? "error" : undefined);
  };
  reg("ai.autoZoom", "Auto zoom punch-ins (Shorts style)", "AI", () => quickOp({ op: "add_zoom_punches", args: {} }, "Added zoom punch-ins on sentence starts. Ctrl+Z to undo.", "No new place for a zoom (clips are locked or already zoomed there)."), { keywords: "zoom punch in auto zoom shorts reels retention keyframe scale" });
  reg("audio.clearVoice", "Clear voice: remove background noise", "Audio", () => quickOp({ op: "set_audio", args: { clearVoice: 2 } }, "Clear voice is on (medium). You'll hear it in the export. Change the strength in Color & Audio.", ""), { keywords: "noise reduction denoise fan ac traffic hiss studio sound voice enhance" });
  installSettings(host, registry, { thumbs });

  // ---------------------------------------------------------------- UI installs
  const shell = installShell(host, registry);
  const palette = installCommandPalette(host, registry);
  const shortcuts = installShortcuts(host, registry);
  installTimelineTools(host, registry);

  function showShortcuts() {
    const rows = shortcuts.listBindings();
    const groups = new Map();
    for (const r of rows) {
      if (!groups.has(r.group)) groups.set(r.group, []);
      groups.get(r.group).push(r);
    }
    const html = [...groups]
      .map(
        ([g, list]) => `<div class="bv-keys-group"><h4>${host.escapeHtml(g || "General")}</h4>${list
          .map((r) => `<div class="bv-keys-row"><span>${host.escapeHtml(r.title)}</span><kbd>${host.escapeHtml(r.keys)}</kbd></div>`)
          .join("")}</div>`
      )
      .join("");
    openModal({
      title: "Keyboard Shortcuts",
      subtitle: "Drag a clip up/down to change track · Ctrl+drag an edge to roll a cut · Ctrl+drag a main-video clip to slide it · Alt+drag to slip · Esc cancels a drag · Shift turns snapping off",
      wide: true,
      bodyHtml: `<div class="bv-keys">${html}</div>`,
      actions: [{ label: "Close", kind: "primary" }]
    });
  }

  function openWelcome() {
    document.body.classList.add("bv-welcome-open");
    showWelcome(host);
    // The welcome modal is the topmost .bv-welcome backdrop; clear the flag once it is gone.
    const watch = new MutationObserver(() => {
      if (!document.querySelector(".bv-modal-backdrop.bv-welcome")) {
        document.body.classList.remove("bv-welcome-open");
        watch.disconnect();
        // First run: a short tour once the welcome screen is out of the way (unless a dialog is open).
        setTimeout(() => {
          if (!document.querySelector(".bv-modal-backdrop")) tour.maybeStart();
        }, 400);
      }
    });
    watch.observe(document.body, { childList: true });
  }

  // Top bar chrome: palette button + save status tooltip + title sync
  $("bvPaletteBtn")?.addEventListener("click", () => palette.open());
  $("bvSaveStatus")?.addEventListener("click", () => registry.run("project.save"));
  $("bvExportBtn")?.addEventListener("click", () => registry.run("export.video"));
  $("bvTemplatesBtn")?.addEventListener("click", () => registry.run("templates.open"));
  $("creatorTemplatesBtn")?.addEventListener("click", () => registry.run("templates.open"));
  $("creatorTopBtn")?.addEventListener("click", () => registry.run("start.topOutput"));
  $("bvViewerSplitBtn")?.addEventListener("click", () => registry.run("view.beforeAfter"));
  store.subscribe(updateWindowTitle);
  document.addEventListener("belvoid:command-error", (e) => {
    host.showToast(`${e.detail?.id || "Command"} failed: ${e.detail?.error?.message || e.detail?.error}`, "error");
  });

  // ---------------------------------------------------------------- startup
  (async () => {
    try {
      host.appVersion = await getAppVersion();
    } catch {
      host.appVersion = APP_VERSION;
    }
    const badge = $("bvVersionBadge");
    if (badge) badge.textContent = `v${host.appVersion}`;
    host.appendLog("deliverConsoleLog", `Belvoid Studio v${host.appVersion} ready. ${isTauriRuntime() ? "Exports are free and run on your PC." : "Browser preview mode."}`);
    updateWindowTitle();
    installWebDownloadBanner(host).catch(() => {});
    const recovered = await projects.checkRecovery().catch(() => false);
    if (!recovered && shouldShowWelcome() && !store.edl.videoClips.length) openWelcome();
    else if (!recovered) setTimeout(() => !document.querySelector(".bv-modal-backdrop") && tour.maybeStart(), 1200);
  })();

  return { registry, host, projects, exporter, updates, palette, templates };
}
