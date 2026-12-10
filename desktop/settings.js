/**
 * Belvoid Studio — Preferences (`desktop/settings.js`)
 *
 * Edit › Preferences (Ctrl+,). Every setting here takes effect straight away and is
 * kept on this PC: start mode, welcome screen, interface size, timeline filmstrips,
 * reduced motion, keyboard focus outlines and safe-zone guides.
 */

import { openModal } from "./belvoid-shell.js";
import { isTauriRuntime } from "./tauri-bridge.js";

const KEY = "belvoid_prefs_v1";
const WELCOME_KEY = "belvoid_show_welcome";
const DEFAULTS = { startMode: "last", uiScale: 1, reduceMotion: false, focusRings: false, safeGuides: true };
const SCALES = [0.9, 1, 1.1, 1.25];

export function loadPrefs() {
  try {
    return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem(KEY) || "{}") || {}) };
  } catch {
    return { ...DEFAULTS };
  }
}

function savePrefs(p) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // storage full or blocked: settings still apply for this session
  }
}

async function applyScale(scale) {
  const s = SCALES.includes(Number(scale)) ? Number(scale) : 1;
  const webview = window.__TAURI__?.webview?.getCurrentWebview?.();
  if (isTauriRuntime() && webview?.setZoom) {
    try {
      await webview.setZoom(s);
      document.documentElement.style.zoom = "";
      return;
    } catch {
      // fall back to CSS zoom below
    }
  }
  document.documentElement.style.zoom = s === 1 ? "" : String(s);
}

export function installSettings(host, registry, { thumbs } = {}) {
  const { state, $ } = host;
  let prefs = loadPrefs();

  const applyAll = () => {
    document.body.classList.toggle("bv-reduce-motion", Boolean(prefs.reduceMotion));
    document.body.classList.toggle("bv-focus-rings", Boolean(prefs.focusRings));
    applyScale(prefs.uiScale).then(() => window.dispatchEvent(new Event("resize")));
  };

  // Startup: preferred mode and guides.
  if ((prefs.startMode === "creator" || prefs.startMode === "pro") && state.uiMode !== prefs.startMode) {
    host.applyUiMode(prefs.startMode, { silent: true });
  }
  if (prefs.safeGuides === false && state.showSafeGuides) $("toggleSafeGuidesBtn")?.click();
  applyAll();

  const open = () => {
    const welcomeOn = localStorage.getItem(WELCOME_KEY) !== "0";
    const filmOn = thumbs ? thumbs.isEnabled() : true;
    const radio = (name, val, label, cur) => `<label class="bv-pref-opt"><input type="radio" name="${name}" value="${val}" ${String(cur) === String(val) ? "checked" : ""}/> ${label}</label>`;
    const check = (id, label, on, hint = "") => `<label class="bv-pref-check"><input type="checkbox" id="${id}" ${on ? "checked" : ""}/> <span>${label}${hint ? `<small>${hint}</small>` : ""}</span></label>`;
    const m = openModal({
      title: "Preferences",
      subtitle: "Saved on this PC. Changes apply right away.",
      className: "bv-prefs-modal",
      bodyHtml: `
        <div class="bv-prefs">
          <section><h4>When Belvoid Studio opens</h4>
            <div class="bv-pref-row">${radio("bvPrefMode", "last", "Last used mode", prefs.startMode)}${radio("bvPrefMode", "creator", "Creator mode", prefs.startMode)}${radio("bvPrefMode", "pro", "Pro editor", prefs.startMode)}</div>
            ${check("bvPrefWelcome", "Show the welcome screen", welcomeOn, "New project, recent projects and templates")}
            ${check("bvPrefGuides", "Show safe-zone guides on the preview", prefs.safeGuides !== false, "Where phone apps put their buttons and captions")}
          </section>
          <section><h4>Look and feel</h4>
            <div class="bv-pref-label">Interface size</div>
            <div class="bv-pref-row">${SCALES.map((s) => radio("bvPrefScale", s, `${Math.round(s * 100)}%`, prefs.uiScale)).join("")}</div>
            ${check("bvPrefFilm", "Picture thumbnails on timeline clips", filmOn, "Turn off on slow PCs")}
            ${check("bvPrefMotion", "Reduce motion", prefs.reduceMotion, "Fewer animations in menus and panels")}
            ${check("bvPrefFocus", "Always show keyboard focus outlines", prefs.focusRings, "Helps when you work with the keyboard")}
          </section>
          <section><h4>Workspace</h4>
            <div class="bv-pref-row">
              <button type="button" class="btn btn-xs" id="bvPrefLayout">Reset panel sizes</button>
              <button type="button" class="btn btn-xs" id="bvPrefKeys">Keyboard shortcuts…</button>
              <button type="button" class="btn btn-xs" id="bvPrefReset">Reset all preferences</button>
            </div>
          </section>
        </div>`,
      actions: [{ label: "Done", kind: "primary" }]
    });
    const q = (sel) => m.el.querySelector(sel);
    const update = (patch) => {
      prefs = { ...prefs, ...patch };
      savePrefs(prefs);
      applyAll();
    };
    m.el.querySelectorAll('input[name="bvPrefMode"]').forEach((r) => r.addEventListener("change", () => update({ startMode: r.value })));
    m.el.querySelectorAll('input[name="bvPrefScale"]').forEach((r) => r.addEventListener("change", () => update({ uiScale: Number(r.value) })));
    q("#bvPrefWelcome").addEventListener("change", (e) => localStorage.setItem(WELCOME_KEY, e.target.checked ? "1" : "0"));
    q("#bvPrefGuides").addEventListener("change", (e) => {
      update({ safeGuides: e.target.checked });
      if (Boolean(state.showSafeGuides) !== e.target.checked) $("toggleSafeGuidesBtn")?.click();
    });
    q("#bvPrefFilm").addEventListener("change", (e) => thumbs?.setEnabled(e.target.checked));
    q("#bvPrefMotion").addEventListener("change", (e) => update({ reduceMotion: e.target.checked }));
    q("#bvPrefFocus").addEventListener("change", (e) => update({ focusRings: e.target.checked }));
    q("#bvPrefLayout").addEventListener("click", () => {
      registry.run("layout.reset");
      host.showToast("Panel sizes reset.");
    });
    q("#bvPrefKeys").addEventListener("click", () => {
      m.close();
      registry.run("help.shortcuts");
    });
    q("#bvPrefReset").addEventListener("click", () => {
      prefs = { ...DEFAULTS };
      savePrefs(prefs);
      localStorage.setItem(WELCOME_KEY, "1");
      thumbs?.setEnabled(true);
      applyAll();
      m.close();
      host.showToast("Preferences reset.");
    });
  };

  registry.register({ id: "app.preferences", title: "Preferences…", group: "Edit", run: open, keywords: "settings options interface size zoom scale theme welcome" });
  return { open, prefs: () => prefs };
}
