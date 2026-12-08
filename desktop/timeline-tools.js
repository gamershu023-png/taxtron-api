/**
 * Belvoid Studio — Timeline toolbar (`desktop/timeline-tools.js`)
 *
 * Adds Slip tool, Ripple / Snap toggles, one-click Remove Silence, Add Graphic, Zoom-to-Fit and
 * the minimap toggle to the timeline toolbar. Every button runs a command from the registry, so
 * the toolbar, menus, palette and keyboard always stay in sync.
 */

import { MG_TEMPLATES } from "./transitions-mg.js";

export function installTimelineTools(host, registry) {
  const toolbar = document.querySelector(".edit-zone-timeline .timeline-toolbar");
  if (!toolbar) return { sync() {} };
  const left = toolbar.firstElementChild;
  const right = toolbar.lastElementChild;

  const slip = document.createElement("button");
  slip.type = "button";
  slip.className = "btn btn-xs pro-only";
  slip.id = "toolSlipBtn";
  slip.title = "Slip tool (Y): drag a clip to change its source in/out without moving it";
  slip.textContent = "Y Slip";
  host.$("toolBladeBtn")?.after(slip);

  const group = document.createElement("div");
  group.className = "bv-tl-group pro-only";
  group.innerHTML = `
    <button type="button" class="btn btn-xs bv-toggle" id="bvRippleBtn" data-cmd="edit.toggleRipple" title="Ripple edit: deletes and trims close gaps (R)">Ripple</button>
    <button type="button" class="btn btn-xs bv-toggle" id="bvSnapBtn" data-cmd="edit.toggleSnap" title="Snap to playhead and clip edges (N)">Snap</button>
    <div class="bv-dropdown" id="bvGfxDropdown">
      <button type="button" class="btn btn-xs" id="bvGfxBtn" title="Add an animated title, callout, lower third or progress bar">+ Graphic ▾</button>
      <div class="bv-dropdown-list" role="menu">
        ${Object.entries(MG_TEMPLATES).map(([k, t]) => `<button type="button" class="bv-menu-item" data-mg="${k}">${t.label}</button>`).join("")}
      </div>
    </div>`;
  left.appendChild(group);
  // Remove Silence is the main offline (0 credit) cleanup tool, so Creator Mode gets it too.
  const silenceBtn = document.createElement("button");
  silenceBtn.type = "button";
  silenceBtn.className = "btn btn-xs";
  silenceBtn.id = "bvSilenceBtn";
  silenceBtn.dataset.cmd = "edit.silence";
  silenceBtn.title = "Detect and remove silent gaps (RMS threshold + padding)";
  silenceBtn.textContent = "✂ Remove Silence";
  left.appendChild(silenceBtn);

  const fit = document.createElement("button");
  fit.type = "button";
  fit.className = "btn btn-xs";
  fit.id = "bvZoomFitBtn";
  fit.title = "Zoom timeline to fit (Shift+Z)";
  fit.textContent = "Fit";
  fit.dataset.cmd = "view.zoomFit";
  const minimapBtn = document.createElement("button");
  minimapBtn.type = "button";
  minimapBtn.className = "btn btn-xs bv-toggle";
  minimapBtn.id = "bvMinimapBtn";
  minimapBtn.title = "Show the timeline minimap";
  minimapBtn.textContent = "Map";
  right.append(fit, minimapBtn);

  const hint = right.querySelector(".timeline-keys-hint");
  if (hint) hint.innerHTML = "<strong>Ctrl+K</strong> Commands · <strong>S</strong> Split · <strong>J/K/L</strong> Shuttle · <strong>?</strong> Keys";

  slip.addEventListener("click", () => registry.run("tool.slip"));
  toolbar.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cmd]");
    if (b) registry.run(b.dataset.cmd);
  });

  const dd = host.$("bvGfxDropdown");
  host.$("bvGfxBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    const open = dd.classList.toggle("open");
    // The timeline toolbar clips overflow, so place the list in viewport coordinates.
    const list = dd.querySelector(".bv-dropdown-list");
    if (open && list) {
      const r = host.$("bvGfxBtn").getBoundingClientRect();
      list.style.position = "fixed";
      list.style.top = `${Math.round(r.bottom + 4)}px`;
      list.style.left = `${Math.round(Math.min(r.left, window.innerWidth - 260))}px`;
    }
  });
  dd.querySelector(".bv-dropdown-list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mg]");
    if (!b) return;
    dd.classList.remove("open");
    registry.run(`graphic.add.${b.dataset.mg}`);
  });
  document.addEventListener("mousedown", (e) => {
    if (!dd.contains(e.target)) dd.classList.remove("open");
  });

  const MINIMAP_KEY = "belvoid_minimap_visible";
  const applyMinimap = (on) => {
    document.body.classList.toggle("bv-minimap-on", on);
    minimapBtn.classList.toggle("btn-active", on);
    try {
      localStorage.setItem(MINIMAP_KEY, on ? "1" : "0");
    } catch {
      // storage unavailable
    }
    document.dispatchEvent(new CustomEvent("belvoid:minimap", { detail: on }));
  };
  let minimapOn = true;
  try {
    minimapOn = localStorage.getItem(MINIMAP_KEY) !== "0";
  } catch {
    // default on
  }
  applyMinimap(minimapOn);
  minimapBtn.addEventListener("click", () => {
    minimapOn = !minimapOn;
    applyMinimap(minimapOn);
  });

  const sync = () => {
    const edl = host.store.edl;
    host.$("bvRippleBtn").classList.toggle("btn-active", Boolean(edl.rippleEdit));
    host.$("bvSnapBtn").classList.toggle("btn-active", Boolean(edl.snapping));
    slip.classList.toggle("btn-active", host.state.activeTool === "slip");
    const badge = host.$("magneticBadge");
    if (badge) badge.textContent = `Magnetic V1: ON · Ripple: ${edl.rippleEdit ? "ON" : "OFF"}`;
  };
  host.store.subscribe(sync);
  document.addEventListener("belvoid:tool", sync);
  sync();
  return { sync };
}
