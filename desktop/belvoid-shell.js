/**
 * Belvoid Studio — Workstation Shell (`desktop/belvoid-shell.js`)
 *
 * - Modal system (focus-trapped, Esc to dismiss) shared by every Belvoid module
 * - Menu bar (File / Edit / View / Help) generated from the command registry
 * - Welcome / splash screen with recent projects and new-project aspect presets
 * - About modal (version, Taxtron Engine, links)
 * - Resizable + collapsible panels (Media bin, Viewer, Inspector, Timeline) with persisted layout
 * - Timeline minimap + zoom-to-fit
 */

const LAYOUT_KEY = "belvoid_layout_v1";
const WELCOME_KEY = "belvoid_show_welcome";

let modalStackDepth = 0;

/**
 * Open a modal dialog. Returns `{ el, body, close }`.
 * actions: [{ id, label, kind: "primary"|"danger"|"", onClick(close) -> boolean|void (return false keeps open) }]
 * Each action button carries `data-action="<id>"`. `onClose()` runs once when the modal closes.
 */
export function openModal({ title, subtitle = "", bodyHtml = "", actions = [], dismissible = true, wide = false, className = "", onClose = null }) {
  const backdrop = document.createElement("div");
  backdrop.className = `bv-modal-backdrop ${className}`.trim();
  backdrop.style.zIndex = String(9000 + modalStackDepth * 2);
  backdrop.innerHTML = `
    <div class="bv-modal${wide ? " wide" : ""}" role="dialog" aria-modal="true" aria-label="${title.replace(/"/g, "&quot;")}">
      <div class="bv-modal-head">
        <div>
          <div class="bv-modal-title">${title}</div>
          ${subtitle ? `<div class="bv-modal-sub">${subtitle}</div>` : ""}
        </div>
        ${dismissible ? '<button type="button" class="bv-icon-btn" data-close aria-label="Close">✕</button>' : ""}
      </div>
      <div class="bv-modal-body">${bodyHtml}</div>
      ${actions.length ? '<div class="bv-modal-actions"></div>' : ""}
    </div>`;
  const prevFocus = document.activeElement;
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    modalStackDepth = Math.max(0, modalStackDepth - 1);
    document.removeEventListener("keydown", onKey, true);
    backdrop.remove();
    if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
    try {
      onClose?.();
    } catch (err) {
      console.error("[Belvoid] modal onClose error", err);
    }
  };
  const onKey = (e) => {
    if (e.key === "Escape" && dismissible) {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "Tab") {
      const focusables = [...backdrop.querySelectorAll("button, input, select, textarea, a[href]")].filter((n) => !n.disabled && n.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  const actionsEl = backdrop.querySelector(".bv-modal-actions");
  for (const a of actions) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `btn${a.kind === "primary" ? " btn-primary" : a.kind === "danger" ? " btn-danger" : ""}`;
    btn.textContent = a.label;
    if (a.id) {
      btn.id = a.id;
      btn.dataset.action = a.id;
    }
    btn.addEventListener("click", async () => {
      const keep = a.onClick ? await a.onClick(close) : undefined;
      if (keep !== false) close();
    });
    actionsEl.appendChild(btn);
  }
  backdrop.querySelector("[data-close]")?.addEventListener("click", close);
  backdrop.addEventListener("mousedown", (e) => {
    if (e.target === backdrop && dismissible) close();
  });
  document.body.appendChild(backdrop);
  modalStackDepth += 1;
  document.addEventListener("keydown", onKey, true);
  requestAnimationFrame(() => {
    const auto = backdrop.querySelector("[autofocus]") || backdrop.querySelector(".bv-modal-actions .btn-primary") || backdrop.querySelector("button");
    auto?.focus();
  });
  return { el: backdrop, body: backdrop.querySelector(".bv-modal-body"), close };
}

export function isModalOpen() {
  // Trust the page, not only the counter: a dialog removed some other way must not leave every
  // keyboard shortcut switched off for the rest of the session.
  if (modalStackDepth > 0 && !document.querySelector(".bv-modal-backdrop")) modalStackDepth = 0;
  return modalStackDepth > 0;
}

export const BELVOID_LOGO_SVG = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="bvg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38d6c4"/><stop offset="1" stop-color="#7c5cff"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="#0b1020"/><path d="M18 14h17c8 0 13 4 13 10.5 0 4.3-2.4 7.2-6 8.4 4.6 1.1 7.5 4.5 7.5 9.4C49.5 49.6 44 54 35.4 54H18z" fill="none" stroke="url(#bvg)" stroke-width="5" stroke-linejoin="round"/><path d="M27 23.5h7.2c3 0 4.6 1.4 4.6 3.6s-1.6 3.7-4.6 3.7H27zm0 14h8.4c3.4 0 5.2 1.6 5.2 4.1s-1.8 4.1-5.2 4.1H27z" fill="url(#bvg)"/></svg>`;

// ---------------------------------------------------------------------------
// Menu bar
// ---------------------------------------------------------------------------

const MENUS = [
  {
    label: "File",
    items: ["project.new", "project.open", "project.recent", "-", "project.save", "project.saveAs", "-", "media.import", "captions.importSrt", "captions.exportSrt", "-", "export.video", "export.frame"]
  },
  {
    label: "Edit",
    items: ["edit.undo", "edit.redo", "-", "edit.copy", "edit.paste", "edit.duplicate", "-", "edit.split", "edit.trimStart", "edit.trimEnd", "edit.rippleDelete", "edit.silence", "-", "marker.add", "marker.chapters", "marker.clear", "-", "edit.toggleRipple", "edit.toggleSnap", "tool.select", "tool.blade", "tool.slip", "-", "app.preferences"]
  },
  {
    label: "Clip",
    items: ["clip.freeze", "clip.detachAudio", "-", "clip.fit.fill", "clip.fit.fit", "clip.fit.blur", "clip.fitAllBlur", "-", "clip.flipH", "clip.flipV", "-", "voiceover.record", "audio.fitMusic", "audio.beatSync"]
  },
  {
    label: "AI",
    items: ["start.topOutput", "-", "ai.transcript", "ai.transcribe", "-", "ai.fillers", "ai.pauses", "ai.captions", "-", "ai.highlights", "ai.reframe", "-", "ai.voiceover", "ai.dub", "ai.bgRemove", "ai.personCutout", "-", "ai.costs"]
  },
  {
    label: "Templates",
    items: ["templates.open", "templates.text", "templates.ideas", "-", "brand.kit", "brand.apply", "-", "graphic.add.intro", "graphic.add.callout", "graphic.add.lowerthird", "graphic.add.list", "graphic.add.counter", "graphic.add.endcard", "graphic.add.progress", "-", "effects.open", "sticker.subscribe", "sticker.like", "sticker.arrow", "-", "templates.refit"]
  },
  {
    label: "View",
    items: ["mode.creator", "mode.pro", "-", "aspect.16:9", "aspect.9:16", "aspect.1:1", "aspect.4:5", "-", "view.safeGuides", "view.beforeAfter", "view.zoomFit", "-", "layout.toggleMedia", "layout.toggleInspector", "layout.reset"]
  },
  {
    label: "Help",
    items: ["help.tour", "palette.open", "help.shortcuts", "-", "help.checkUpdates", "help.website", "help.about"]
  }
];

function buildMenuBar(host, registry) {
  const bar = document.getElementById("bvMenuBar");
  if (!bar) return;
  bar.innerHTML = "";
  let openMenu = null;
  const closeAll = () => {
    bar.querySelectorAll(".bv-menu.open").forEach((m) => m.classList.remove("open"));
    openMenu = null;
  };
  for (const menu of MENUS) {
    const wrap = document.createElement("div");
    wrap.className = "bv-menu";
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "bv-menu-trigger";
    trigger.textContent = menu.label;
    trigger.dataset.menu = menu.label;
    const list = document.createElement("div");
    list.className = "bv-menu-list";
    list.setAttribute("role", "menu");
    const renderItems = () => {
      list.innerHTML = "";
      for (const id of menu.items) {
        if (id === "-") {
          list.appendChild(Object.assign(document.createElement("div"), { className: "bv-menu-sep" }));
          continue;
        }
        if (id === "project.recent") {
          const recents = host.getRecentProjects ? host.getRecentProjects() : [];
          const sub = document.createElement("div");
          sub.className = "bv-menu-label";
          sub.textContent = recents.length ? "Open Recent" : "Open Recent (none)";
          list.appendChild(sub);
          for (const r of recents.slice(0, 6)) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "bv-menu-item recent";
            b.textContent = r.title || r.path;
            b.title = r.path;
            b.addEventListener("click", () => {
              closeAll();
              host.openProjectPath?.(r.path);
            });
            list.appendChild(b);
          }
          continue;
        }
        const cmd = registry.get(id);
        if (!cmd) continue;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "bv-menu-item";
        b.setAttribute("role", "menuitem");
        const checked = typeof cmd.checked === "function" && cmd.checked();
        b.innerHTML = `<span>${checked ? "✓ " : ""}${cmd.title}</span>${cmd.keys ? `<kbd>${cmd.keys}</kbd>` : ""}`;
        b.disabled = typeof cmd.enabled === "function" && !cmd.enabled();
        b.addEventListener("click", () => {
          closeAll();
          registry.run(id);
        });
        list.appendChild(b);
      }
    };
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = wrap.classList.contains("open");
      closeAll();
      if (!isOpen) {
        renderItems();
        wrap.classList.add("open");
        openMenu = wrap;
      }
    });
    trigger.addEventListener("mouseenter", () => {
      if (openMenu && openMenu !== wrap) {
        closeAll();
        renderItems();
        wrap.classList.add("open");
        openMenu = wrap;
      }
    });
    wrap.append(trigger, list);
    bar.appendChild(wrap);
  }
  document.addEventListener("mousedown", (e) => {
    if (!bar.contains(e.target)) closeAll();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });
}

// ---------------------------------------------------------------------------
// Welcome / splash + About
// ---------------------------------------------------------------------------

export function showAbout(host) {
  const v = host.appVersion || "2.17.0";
  openModal({
    title: "About Belvoid Studio",
    bodyHtml: `
      <div class="bv-about">
        <div class="bv-about-logo">${BELVOID_LOGO_SVG}</div>
        <div>
          <div class="bv-about-name">Belvoid Studio</div>
          <div class="bv-about-ver">Version ${host.escapeHtml(v)} · Desktop</div>
          <p>Professional AI-assisted video editing workstation by <strong>Belvoid</strong> (belvoid.com).
          Rendering, proxies and cloud AI are powered by the <strong>Taxtron Engine</strong>, Belvoid's tools division.</p>
          <ul class="bv-about-list">
            <li>Runtime: ${host.escapeHtml(host.state.desktopInfo?.platform || "web")} · ${host.escapeHtml(host.state.desktopInfo?.arch || "")}</li>
            <li>Encoder: ${host.escapeHtml(host.state.desktopInfo?.encoder || "browser preview")}</li>
            <li>Local renders use the bundled FFmpeg engine at 0 credits.</li>
          </ul>
        </div>
      </div>`,
    actions: [
      { label: "belvoid.com", onClick: () => host.openExternal("https://belvoid.com/") },
      { label: "Check for Updates", onClick: () => host.checkForUpdates?.({ manual: true }) },
      { label: "Close", kind: "primary" }
    ]
  });
}

export function shouldShowWelcome() {
  try {
    return localStorage.getItem(WELCOME_KEY) !== "0";
  } catch {
    return true;
  }
}

export function showWelcome(host) {
  const recents = host.getRecentProjects ? host.getRecentProjects() : [];
  const esc = host.escapeHtml;
  const recentHtml = recents.length
    ? recents
        .slice(0, 6)
        .map(
          (r, i) => `<button type="button" class="bv-recent" data-recent="${i}" title="${esc(r.path)}">
              <span class="bv-recent-title">${esc(r.title || "Untitled")}</span>
              <span class="bv-recent-meta">${esc(new Date(r.savedAt || Date.now()).toLocaleString())} · ${esc(String(r.path).split(/[\\/]/).slice(-2).join("/"))}</span>
            </button>`
        )
        .join("")
    : `<div class="bv-empty">No recent projects yet. Projects save as <code>.belvoid</code> files.</div>`;
  const modal = openModal({
    title: "Welcome to Belvoid Studio",
    subtitle: `v${esc(host.appVersion || "2.17.0")} · Taxtron Engine`,
    wide: true,
    className: "bv-welcome",
    bodyHtml: `
      <div class="bv-welcome-grid">
        <div>
          <div class="bv-welcome-logo">${BELVOID_LOGO_SVG}<div><div class="bv-welcome-name">Belvoid Studio</div><div class="bv-welcome-tag">Edit fast. Finish like a pro.</div></div></div>
          <h4>New Project</h4>
          <div class="bv-aspect-grid">
            <button type="button" class="bv-aspect" data-new="9:16"><span class="shape s916"></span>9:16<small>Shorts · Reels</small></button>
            <button type="button" class="bv-aspect" data-new="16:9"><span class="shape s169"></span>16:9<small>YouTube</small></button>
            <button type="button" class="bv-aspect" data-new="1:1"><span class="shape s11"></span>1:1<small>Square</small></button>
            <button type="button" class="bv-aspect" data-new="4:5"><span class="shape s45"></span>4:5<small>Feed</small></button>
          </div>
          <div class="bv-welcome-actions">
            <button type="button" class="btn btn-primary" data-act="top">⚡ Get top output</button>
            <button type="button" class="btn" data-act="open">Open Project…</button>
            <button type="button" class="btn btn-primary" data-act="templates">✦ Start from a Template</button>
            <button type="button" class="btn" data-act="sample">Try the Sample Clip</button>
            <button type="button" class="btn" data-act="mode">${host.state.uiMode === "pro" ? "Switch to Creator Mode" : "Switch to Pro Editor"}</button>
          </div>
        </div>
        <div>
          <h4>Recent Projects</h4>
          <div class="bv-recent-list">${recentHtml}</div>
          <label class="bv-check"><input type="checkbox" id="bvWelcomeToggle" ${shouldShowWelcome() ? "checked" : ""}/> Show this screen on startup</label>
          <div class="bv-hint">Press <kbd>Ctrl</kbd>+<kbd>K</kbd> anytime for the command palette.</div>
        </div>
      </div>`,
    actions: [{ label: "Start Editing", kind: "primary" }]
  });
  const body = modal.el;
  body.querySelectorAll("[data-new]").forEach((b) =>
    b.addEventListener("click", async () => {
      modal.close();
      await host.newProject?.(b.dataset.new);
    })
  );
  body.querySelectorAll("[data-recent]").forEach((b) =>
    b.addEventListener("click", () => {
      const r = recents[Number(b.dataset.recent)];
      modal.close();
      if (r) host.openProjectPath?.(r.path);
    })
  );
  body.querySelector('[data-act="top"]')?.addEventListener("click", () => {
    modal.close();
    host.starter?.open?.();
  });
  body.querySelector('[data-act="open"]')?.addEventListener("click", () => {
    modal.close();
    host.openProjectDialog?.();
  });
  body.querySelector('[data-act="templates"]')?.addEventListener("click", () => {
    modal.close();
    host.openTemplates?.("templates");
  });
  body.querySelector('[data-act="sample"]')?.addEventListener("click", () => {
    modal.close();
    host.loadSampleProjectAndGuide?.();
  });
  body.querySelector('[data-act="mode"]')?.addEventListener("click", () => {
    host.applyUiMode(host.state.uiMode === "pro" ? "creator" : "pro");
    modal.close();
  });
  body.querySelector("#bvWelcomeToggle")?.addEventListener("change", (e) => {
    try {
      localStorage.setItem(WELCOME_KEY, e.target.checked ? "1" : "0");
    } catch {
      // ignore
    }
  });
  return modal;
}

// ---------------------------------------------------------------------------
// Resizable / collapsible panels
// ---------------------------------------------------------------------------

const DEFAULT_LAYOUT = { left: 290, right: 300, top: 56, hideLeft: false, hideRight: false };

function readLayout() {
  try {
    return { ...DEFAULT_LAYOUT, ...(JSON.parse(localStorage.getItem(LAYOUT_KEY) || "{}") || {}) };
  } catch {
    return { ...DEFAULT_LAYOUT };
  }
}

function saveLayout(layout) {
  try {
    localStorage.setItem(LAYOUT_KEY, JSON.stringify(layout));
  } catch {
    // ignore
  }
}

function installResizablePanels(host) {
  const page = document.getElementById("page-edit");
  if (!page) return null;
  let layout = readLayout();
  const apply = () => {
    const w = page.clientWidth || window.innerWidth;
    const left = layout.hideLeft ? 0 : Math.max(200, Math.min(w * 0.4, layout.left));
    const right = layout.hideRight ? 0 : Math.max(220, Math.min(w * 0.4, layout.right));
    page.style.setProperty("--bv-left", `${left}px`);
    page.style.setProperty("--bv-right", `${right}px`);
    page.style.setProperty("--bv-top", `${Math.max(30, Math.min(78, layout.top))}%`);
    page.classList.toggle("hide-left", Boolean(layout.hideLeft));
    page.classList.toggle("hide-right", Boolean(layout.hideRight));
    const sv = page.querySelector(".bv-split-v.left");
    const sr = page.querySelector(".bv-split-v.right");
    const sh = page.querySelector(".bv-split-h");
    if (sv) sv.style.left = `${left + 2}px`;
    if (sr) sr.style.right = `${right + 2}px`;
    if (sh) sh.style.top = `calc(${Math.max(30, Math.min(78, layout.top))}% + 2px)`;
    if (sv) sv.style.display = layout.hideLeft ? "none" : "";
    if (sr) sr.style.display = layout.hideRight ? "none" : "";
    requestAnimationFrame(() => {
      host.getViewer()?.resizeForAspect(host.store.edl.aspectRatio);
      host.renderPreviewNow();
    });
  };
  const mk = (cls, title) => {
    const d = document.createElement("div");
    d.className = cls;
    d.title = title;
    page.appendChild(d);
    return d;
  };
  const leftSplit = mk("bv-split-v left", "Drag to resize Media panel · double-click to reset");
  const rightSplit = mk("bv-split-v right", "Drag to resize Inspector · double-click to reset");
  const rowSplit = mk("bv-split-h", "Drag to resize Timeline · double-click to reset");
  const drag = (el, onMove) => {
    el.addEventListener("mousedown", (e) => {
      e.preventDefault();
      document.body.classList.add("bv-resizing");
      const rect = page.getBoundingClientRect();
      const move = (m) => {
        onMove(m, rect);
        apply();
      };
      const up = () => {
        document.body.classList.remove("bv-resizing");
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
        saveLayout(layout);
        host.renderTimeline();
      };
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    });
  };
  drag(leftSplit, (m, rect) => {
    layout.left = m.clientX - rect.left;
  });
  drag(rightSplit, (m, rect) => {
    layout.right = rect.right - m.clientX;
  });
  drag(rowSplit, (m, rect) => {
    layout.top = ((m.clientY - rect.top) / Math.max(1, rect.height)) * 100;
  });
  for (const el of [leftSplit, rightSplit, rowSplit]) {
    el.addEventListener("dblclick", () => {
      layout = { ...DEFAULT_LAYOUT, hideLeft: layout.hideLeft, hideRight: layout.hideRight };
      saveLayout(layout);
      apply();
    });
  }
  window.addEventListener("resize", apply);
  apply();
  return {
    toggle(side) {
      if (side === "left") layout.hideLeft = !layout.hideLeft;
      else layout.hideRight = !layout.hideRight;
      saveLayout(layout);
      apply();
    },
    reset() {
      layout = { ...DEFAULT_LAYOUT };
      saveLayout(layout);
      apply();
    },
    isHidden: (side) => (side === "left" ? Boolean(layout.hideLeft) : Boolean(layout.hideRight))
  };
}

// ---------------------------------------------------------------------------
// Timeline minimap + zoom-to-fit
// ---------------------------------------------------------------------------

function installMinimap(host) {
  const panel = document.querySelector(".edit-zone-timeline");
  const scrollEl = document.getElementById("timelineScroll");
  if (!panel || !scrollEl) return { zoomToFit() {} };
  const wrap = document.createElement("div");
  wrap.className = "bv-minimap";
  wrap.innerHTML = '<canvas id="bvMinimapCanvas" height="22"></canvas>';
  panel.appendChild(wrap);
  const canvas = wrap.querySelector("canvas");

  const draw = () => {
    const w = Math.max(100, wrap.clientWidth);
    canvas.width = w;
    const h = canvas.height;
    const ctx = canvas.getContext("2d");
    const edl = host.store.edl;
    const total = Math.max(1, host.store.getTotalDuration() + 2);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0a0e17";
    ctx.fillRect(0, 0, w, h);
    const lane = (clips, y, hh, color, startKey = "timelineStartSec", durFn) => {
      ctx.fillStyle = color;
      for (const c of clips) {
        const t0 = Number(c[startKey]) || 0;
        const d = durFn(c);
        ctx.fillRect((t0 / total) * w, y, Math.max(1, (d / total) * w - 1), hh);
      }
    };
    const clipDur = (c) => Math.max(0.05, (c.endSec - c.startSec) / Math.max(0.25, c.speed || 1));
    const spanDur = (c) => Math.max(0.05, (Number(c.endSec) || 0) - (Number(c.startSec) || 0));
    lane(edl.motionGraphics || [], 1, 3, "#a78bfa", "startSec", spanDur);
    lane(edl.captions, 5, 3, "#f5a524", "startSec", spanDur);
    lane(edl.videoClips.filter((c) => c.track !== "V1"), 9, 3, "#7dd3fc", "timelineStartSec", clipDur);
    lane(edl.videoClips.filter((c) => c.track === "V1"), 12, 4, "#4ea8de", "timelineStartSec", clipDur);
    lane(edl.audioClips, 17, 4, "#38d6c4", "timelineStartSec", clipDur);
    // viewport
    const pps = host.state.pxPerSec;
    const vx0 = (scrollEl.scrollLeft / pps / total) * w;
    const vw = (scrollEl.clientWidth / pps / total) * w;
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 1;
    ctx.strokeRect(Math.max(0.5, vx0) + 0.5, 0.5, Math.max(4, Math.min(w - 1, vw)), h - 1);
    ctx.fillStyle = "#ff4d4f";
    ctx.fillRect((host.state.playheadSec / total) * w, 0, 1.5, h);
  };

  const seekFromMinimap = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    const total = Math.max(1, host.store.getTotalDuration() + 2);
    const sec = ((clientX - rect.left) / Math.max(1, rect.width)) * total;
    scrollEl.scrollLeft = Math.max(0, sec * host.state.pxPerSec - scrollEl.clientWidth / 2);
    draw();
  };
  canvas.addEventListener("mousedown", (e) => {
    seekFromMinimap(e.clientX);
    const mv = (m) => seekFromMinimap(m.clientX);
    const up = () => {
      window.removeEventListener("mousemove", mv);
      window.removeEventListener("mouseup", up);
    };
    window.addEventListener("mousemove", mv);
    window.addEventListener("mouseup", up);
  });
  scrollEl.addEventListener("scroll", draw, { passive: true });
  document.addEventListener("belvoid:timeline-rendered", draw);
  window.addEventListener("resize", draw);
  setInterval(() => {
    if (host.state.shuttleSpeed !== 0) draw();
  }, 250);

  const zoomToFit = () => {
    const total = Math.max(2, host.store.getTotalDuration() + 1);
    const avail = Math.max(200, scrollEl.clientWidth - 20);
    const pps = Math.max(5, Math.min(400, avail / total));
    host.state.pxPerSec = pps;
    const slider = document.getElementById("timelineZoomSlider");
    if (slider) {
      slider.min = String(Math.min(Number(slider.min) || 20, Math.floor(pps)));
      slider.value = String(Math.round(pps));
    }
    scrollEl.scrollLeft = 0;
    host.renderTimeline();
  };
  draw();
  return { zoomToFit, draw };
}

/** Install the shell (menus, layout, minimap) and return its controller. */
export function installShell(host, registry) {
  const layout = installResizablePanels(host);
  const minimap = installMinimap(host);
  buildMenuBar(host, registry);
  const ver = document.getElementById("bvVersionBadge");
  if (ver) ver.textContent = `v${host.appVersion}`;
  return { layout, minimap };
}
