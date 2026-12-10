/**
 * Belvoid Studio — Projects, Auto-Save & Crash Recovery (`desktop/project-io.js`)
 *
 * - `.belvoid` JSON project files (format "belvoid-project", schema v1) saved atomically on disk
 * - Auto-save a few seconds after you stop editing (and at least every 30 s while editing), disk in Tauri,
 *   localStorage on web; every manual save also keeps the previous version as `<name>.belvoid.bak`
 * - Crash-recovery prompt on startup when an auto-save survives an unclean exit
 * - Recent projects list, unsaved-changes guard on New / Open / window close
 * - Missing-media relink dialog (locate one file and the rest of that folder is matched automatically)
 */

import { createInitialEdl, normalizeEdl, ASPECT_PRESETS } from "./edl-store.js";
import {
  isTauriRuntime,
  pickSavePath,
  pickOpenPath,
  pickBrowserFile,
  downloadBlob,
  saveProjectFile,
  readProjectFile,
  writeAutosave,
  readAutosave,
  clearAutosave,
  checkPathsExist,
  convertLocalFileSrc
} from "./tauri-bridge.js";
import { openModal } from "./belvoid-shell.js";

export const PROJECT_FORMAT = "belvoid-project";
export const PROJECT_SCHEMA = 1;
const RECENTS_KEY = "belvoid_recent_projects";
const SESSION_KEY = "belvoid_session_open";
const WEB_AUTOSAVE_KEY = "belvoid_autosave";
const AUTOSAVE_MS = 60_000;
/** Quiet time after the last edit before an auto-save, and the longest an edit waits while you keep editing. */
const AUTOSAVE_IDLE_MS = 4_000;
const AUTOSAVE_MAX_WAIT_MS = 30_000;

function round3(n) {
  return Math.round(Number(n) * 1000) / 1000;
}

function baseName(p) {
  return String(p || "").split(/[\\/]/).pop() || "";
}

function dirName(p) {
  const s = String(p || "");
  const i = Math.max(s.lastIndexOf("\\"), s.lastIndexOf("/"));
  return i >= 0 ? s.slice(0, i) : "";
}

function joinPath(dir, file) {
  if (!dir) return file;
  const sep = dir.includes("\\") ? "\\" : "/";
  return `${dir.replace(/[\\/]+$/, "")}${sep}${file}`;
}

export function installProjectIO(host) {
  const { store, state, escapeHtml: esc, showToast } = host;
  let currentPath = "";
  let lastAutosaveAt = 0;
  let autosaveTimer = null;
  let savingNow = false;

  // ---------------------------------------------------------------- serialize
  const serialize = () => {
    const edl = JSON.parse(JSON.stringify(store.edl));
    for (const c of [...edl.videoClips, ...edl.audioClips]) delete c.peaks;
    const media = [...state.mediaPool.values()].map((m) => ({
      id: m.id,
      name: m.name,
      kind: m.kind,
      sourcePath: m.sourcePath || "",
      durationSec: round3(m.durationSec || 0),
      width: m.width || 0,
      height: m.height || 0,
      hasAudio: Boolean(m.hasAudio),
      licenseTag: m.licenseTag || "",
      attribution: m.attribution || "",
      peaks: Array.isArray(m.peaks) ? m.peaks.map((p) => Math.round(Number(p) * 1000) / 1000) : []
    }));
    return JSON.stringify({
      format: PROJECT_FORMAT,
      schema: PROJECT_SCHEMA,
      app: "Belvoid Studio",
      appVersion: host.appVersion,
      savedAt: new Date().toISOString(),
      edl,
      media,
      ui: { pxPerSec: state.pxPerSec, playheadSec: round3(state.playheadSec), uiMode: state.uiMode }
    });
  };

  // ---------------------------------------------------------------- recents
  const getRecentProjects = () => {
    try {
      const list = JSON.parse(localStorage.getItem(RECENTS_KEY) || "[]");
      return Array.isArray(list) ? list.filter((r) => r && r.path) : [];
    } catch {
      return [];
    }
  };
  const pushRecent = (path, title) => {
    const list = getRecentProjects().filter((r) => r.path !== path);
    list.unshift({ path, title: title || baseName(path), savedAt: Date.now() });
    try {
      localStorage.setItem(RECENTS_KEY, JSON.stringify(list.slice(0, 10)));
    } catch {
      // ignore quota
    }
  };
  const removeRecent = (path) => {
    try {
      localStorage.setItem(RECENTS_KEY, JSON.stringify(getRecentProjects().filter((r) => r.path !== path)));
    } catch {
      // ignore
    }
  };

  // ---------------------------------------------------------------- status badge
  const statusEl = document.getElementById("bvSaveStatus");
  const updateStatus = () => {
    if (!statusEl) return;
    const name = currentPath ? baseName(currentPath) : "Unsaved project";
    if (store.dirty) {
      statusEl.textContent = `● ${name}`;
      statusEl.title = lastAutosaveAt ? `Unsaved changes · auto-saved ${new Date(lastAutosaveAt).toLocaleTimeString()}` : "Unsaved changes (Ctrl+S to save)";
      statusEl.classList.add("dirty");
    } else {
      statusEl.textContent = `✓ ${name}`;
      statusEl.title = currentPath || "Saved";
      statusEl.classList.remove("dirty");
    }
    document.title = `${store.dirty ? "• " : ""}${store.edl.projectTitle || "Untitled"} — Belvoid Studio`;
  };
  store.subscribe(() => updateStatus());

  // Debounced auto-save: a crash loses seconds of work, not a minute
  let idleTimer = null;
  let firstPendingAt = 0;
  store.subscribe((_edl, reason) => {
    if (!store.dirty || reason === "replace") return;
    const now = Date.now();
    if (!firstPendingAt) firstPendingAt = now;
    clearTimeout(idleTimer);
    const wait = Math.max(0, Math.min(AUTOSAVE_IDLE_MS, firstPendingAt + AUTOSAVE_MAX_WAIT_MS - now));
    idleTimer = setTimeout(() => {
      firstPendingAt = 0;
      // Never write half a drag: try again once the mouse is released
      if (store.gestureActive) {
        idleTimer = setTimeout(() => doAutosave(), AUTOSAVE_IDLE_MS);
        return;
      }
      doAutosave();
    }, wait);
  });

  // ---------------------------------------------------------------- autosave
  const doAutosave = async () => {
    if (!store.dirty || savingNow) return;
    try {
      const json = serialize();
      if (isTauriRuntime()) {
        await writeAutosave(json);
      } else {
        // Strip waveform peaks to stay inside the localStorage quota
        const slim = JSON.parse(json);
        slim.media.forEach((m) => {
          m.peaks = [];
        });
        slim.projectPath = currentPath;
        localStorage.setItem(WEB_AUTOSAVE_KEY, JSON.stringify(slim));
      }
      lastAutosaveAt = Date.now();
      updateStatus();
    } catch (err) {
      host.appendLog("deliverConsoleLog", `[Auto-save] ${err?.message || err}`);
    }
  };
  const discardAutosave = async () => {
    try {
      if (isTauriRuntime()) await clearAutosave();
      localStorage.removeItem(WEB_AUTOSAVE_KEY);
    } catch {
      // ignore
    }
  };
  const readAnyAutosave = async () => {
    if (isTauriRuntime()) {
      try {
        const res = await readAutosave();
        if (res?.contents) return { contents: res.contents, modifiedMs: res.modifiedMs || 0 };
      } catch {
        // ignore
      }
      return null;
    }
    const raw = localStorage.getItem(WEB_AUTOSAVE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      return { contents: raw, modifiedMs: Date.parse(parsed.savedAt) || 0 };
    } catch {
      return null;
    }
  };

  // ---------------------------------------------------------------- unsaved guard
  const confirmDiscardIfDirty = (verb = "continue") =>
    new Promise((resolve) => {
      if (!store.dirty) {
        resolve(true);
        return;
      }
      let decided = false;
      const m = openModal({
        title: "Save changes first?",
        bodyHtml: `<p>“${esc(store.edl.projectTitle || "Untitled")}” has unsaved changes. Save before you ${esc(verb)}?</p>`,
        actions: [
          { label: "Cancel", onClick: () => { decided = true; resolve(false); } },
          { label: "Don't Save", kind: "danger", onClick: async () => { decided = true; await discardAutosave(); resolve(true); } },
          {
            label: "Save",
            kind: "primary",
            onClick: async () => {
              decided = true;
              const ok = await save();
              resolve(Boolean(ok));
            }
          }
        ]
      });
      const obs = new MutationObserver(() => {
        if (!document.body.contains(m.el)) {
          obs.disconnect();
          if (!decided) resolve(false);
        }
      });
      obs.observe(document.body, { childList: true });
    });

  // ---------------------------------------------------------------- save
  async function saveAs() {
    const json = serialize();
    const safe = (store.edl.projectTitle || "Belvoid Project").replace(/[<>:"/\\|?*]+/g, "_").slice(0, 80);
    if (isTauriRuntime()) {
      const chosen = await pickSavePath({
        title: "Save Belvoid Project",
        defaultPath: currentPath || `${safe}.belvoid`,
        filters: [{ name: "Belvoid Project", extensions: ["belvoid"] }]
      });
      if (!chosen) return false;
      // A still-untitled project takes the name the user just typed in the save dialog.
      const stem = String(baseName(chosen) || "").replace(/\.belvoid$/i, "").trim();
      if (stem && /^(untitled( belvoid cut)?)?$/i.test(String(store.edl.projectTitle || "").trim())) {
        store.edl.projectTitle = stem;
        const titleInput = document.getElementById("projectTitleInput");
        if (titleInput) titleInput.value = stem;
        return writeTo(chosen, serialize());
      }
      return writeTo(chosen, json);
    }
    downloadBlob(json, `${safe}.belvoid`, "application/json");
    store.markSaved();
    await discardAutosave();
    updateStatus();
    showToast("Project downloaded as .belvoid (browser preview).");
    return true;
  }

  async function writeTo(path, json) {
    savingNow = true;
    try {
      const finalPath = await saveProjectFile(path, json);
      currentPath = finalPath;
      store.markSaved();
      pushRecent(finalPath, store.edl.projectTitle);
      await discardAutosave();
      updateStatus();
      showToast(`Saved ${baseName(finalPath)}`);
      return true;
    } catch (err) {
      showToast(`Save failed: ${err?.message || err}`, "error");
      return false;
    } finally {
      savingNow = false;
    }
  }

  async function save() {
    if (currentPath && isTauriRuntime()) return writeTo(currentPath, serialize());
    return saveAs();
  }

  // ---------------------------------------------------------------- load
  async function relinkDialog(missing) {
    // missing: [{ id, name, sourcePath, kind }] -> resolves Map(id -> { path?, objectUrl? }) or null
    return new Promise((resolve) => {
      const fixes = new Map();
      const tauri = isTauriRuntime();
      const rows = () =>
        missing
          .map(
            (m, i) => `<div class="bv-relink-row${fixes.has(m.id) ? " ok" : ""}">
              <div><strong>${esc(m.name)}</strong><div class="bv-dim">${esc(fixes.get(m.id)?.path || fixes.get(m.id)?.label || m.sourcePath || "(browser file)")}</div></div>
              <button type="button" class="btn btn-xs" data-locate="${i}">${fixes.has(m.id) ? "Change…" : "Locate…"}</button>
            </div>`
          )
          .join("");
      const modal = openModal({
        title: "Relink Missing Media",
        subtitle: `${missing.length} file(s) moved or renamed. Locate them to restore the edit.`,
        wide: true,
        bodyHtml: `<div class="bv-relink-list">${rows()}</div><p class="bv-dim">Tip: locating one file automatically relinks any other missing files found in the same folder.</p>`,
        actions: [
          { label: "Open Without Missing Media", onClick: () => resolve(fixes) },
          { label: "Cancel", onClick: () => resolve(null) },
          { label: "Relink & Open", kind: "primary", onClick: () => resolve(fixes) }
        ]
      });
      const refresh = () => {
        modal.body.querySelector(".bv-relink-list").innerHTML = rows();
      };
      modal.body.addEventListener("click", async (e) => {
        const btn = e.target.closest("[data-locate]");
        if (!btn) return;
        const m = missing[Number(btn.dataset.locate)];
        if (tauri) {
          const ext = (m.name.split(".").pop() || "").toLowerCase();
          const path = await pickOpenPath({
            title: `Locate ${m.name}`,
            filters: [{ name: m.name, extensions: ext ? [ext, ext.toUpperCase()] : ["*"] }, { name: "All files", extensions: ["*"] }]
          });
          if (!path) return;
          fixes.set(m.id, { path });
          // Auto-match the rest of the missing files in the same folder
          const dir = dirName(path);
          const others = missing.filter((x) => !fixes.has(x.id));
          if (others.length) {
            const candidates = others.map((x) => joinPath(dir, baseName(x.sourcePath) || x.name));
            const exists = await checkPathsExist(candidates);
            others.forEach((x, i) => {
              if (exists[i]) fixes.set(x.id, { path: candidates[i] });
            });
          }
        } else {
          const file = await pickBrowserFile(m.kind === "audio" ? "audio/*" : m.kind === "image" ? "image/*" : "video/*");
          if (!file) return;
          fixes.set(m.id, { objectUrl: URL.createObjectURL(file), file, label: file.name });
        }
        refresh();
      });
    });
  }

  async function loadProjectJson(text, path = "") {
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      throw new Error(`Not a valid project file (${err.message}).`);
    }
    if (parsed?.format !== PROJECT_FORMAT || !parsed.edl) throw new Error("This file is not a Belvoid Studio project.");
    const edl = normalizeEdl(parsed.edl);
    const media = Array.isArray(parsed.media) ? parsed.media : [];

    // Missing-media detection
    const tauri = isTauriRuntime();
    let missing = [];
    if (tauri) {
      const exists = await checkPathsExist(media.map((m) => m.sourcePath || ""));
      missing = media.filter((m, i) => !exists[i]);
    } else {
      missing = media.slice();
    }
    let fixes = new Map();
    if (missing.length) {
      const res = await relinkDialog(missing);
      if (res === null) return false;
      fixes = res;
    }

    host.clearMediaPool();
    // Apply relinked paths to media + clips
    const entries = [];
    for (const m of media) {
      const fix = fixes.get(m.id);
      const isMissing = missing.some((x) => x.id === m.id);
      const path = fix?.path || m.sourcePath;
      if (fix?.path) {
        for (const c of [...edl.videoClips, ...edl.audioClips]) {
          if (c.mediaId === m.id) {
            c.sourcePath = fix.path;
            c.playbackUrl = convertLocalFileSrc(fix.path);
          }
        }
      }
      if (isMissing && !fix) {
        entries.push({ restoreId: m.id, name: m.name, path: m.sourcePath, isNativePath: tauri, objectUrl: "", offline: true, ...m });
        continue;
      }
      if (fix?.objectUrl) {
        for (const c of [...edl.videoClips, ...edl.audioClips]) {
          if (c.mediaId === m.id) c.playbackUrl = fix.objectUrl;
        }
        entries.push({ restoreId: m.id, name: m.name, kind: m.kind, path: "", objectUrl: fix.objectUrl, file: fix.file, isNativePath: false, durationSec: m.durationSec, durationProbed: true, width: m.width, height: m.height, hasAudio: m.hasAudio, peaks: m.peaks });
        continue;
      }
      entries.push({
        restoreId: m.id,
        name: m.name,
        kind: m.kind,
        path,
        isNativePath: tauri,
        durationSec: m.durationSec,
        durationProbed: true,
        width: m.width,
        height: m.height,
        hasAudio: m.hasAudio,
        peaks: m.peaks,
        licenseTag: m.licenseTag,
        attribution: m.attribution
      });
    }
    // Restore waveform peaks on clips from their media
    const peaksById = new Map(media.map((m) => [m.id, m.peaks || []]));
    for (const c of [...edl.videoClips, ...edl.audioClips]) c.peaks = peaksById.get(c.mediaId) || [];

    store.replaceEdl(edl, { markClean: !fixes.size });
    await host.ingestMediaEntries(
      entries.filter((e) => !e.offline),
      { autoPlace: false }
    );
    for (const off of entries.filter((e) => e.offline)) {
      // Keep offline media visible so the user can see what is missing
      await host.ingestMediaEntries([{ restoreId: off.restoreId, name: off.name, path: off.path, isNativePath: false, objectUrl: "", durationSec: off.durationSec, durationProbed: true, hasAudio: off.hasAudio }], { autoPlace: false });
      const asset = state.mediaPool.get(off.restoreId);
      if (asset) asset.loadError = "Media offline — use File › Open to relink";
    }

    if (parsed.ui) {
      if (Number(parsed.ui.pxPerSec) > 0) state.pxPerSec = Number(parsed.ui.pxPerSec);
      state.playheadSec = Math.max(0, Number(parsed.ui.playheadSec) || 0);
    }
    currentPath = path && tauri ? path : "";
    if (currentPath) pushRecent(currentPath, edl.projectTitle);
    host.syncProjectChrome();
    updateStatus();
    showToast(`Opened “${edl.projectTitle || baseName(path) || "project"}”${missing.length ? ` · ${missing.length - fixes.size} offline` : ""}`);
    return true;
  }

  async function openProjectPath(path) {
    if (!(await confirmDiscardIfDirty("open another project"))) return false;
    try {
      const text = await readProjectFile(path);
      return await loadProjectJson(text, path);
    } catch (err) {
      showToast(`Could not open project: ${err?.message || err}`, "error");
      if (/cannot open|not found|os error 2/i.test(String(err))) removeRecent(path);
      return false;
    }
  }

  async function openProjectDialog() {
    if (isTauriRuntime()) {
      const path = await pickOpenPath({ title: "Open Belvoid Project", filters: [{ name: "Belvoid Project", extensions: ["belvoid", "json"] }] });
      if (!path) return false;
      return openProjectPath(path);
    }
    if (!(await confirmDiscardIfDirty("open another project"))) return false;
    const file = await pickBrowserFile(".belvoid,application/json");
    if (!file) return false;
    try {
      return await loadProjectJson(await file.text(), "");
    } catch (err) {
      showToast(`Could not open project: ${err?.message || err}`, "error");
      return false;
    }
  }

  async function newProject(aspect = "9:16") {
    if (!(await confirmDiscardIfDirty("start a new project"))) return false;
    host.clearMediaPool();
    const edl = createInitialEdl();
    edl.aspectRatio = ASPECT_PRESETS[aspect] ? aspect : "9:16";
    store.replaceEdl(edl, { markClean: true });
    host.matchEditorPackToAspect?.(edl.aspectRatio);
    currentPath = "";
    state.playheadSec = 0;
    state.shuttleSpeed = 0;
    await discardAutosave();
    host.syncProjectChrome();
    updateStatus();
    showToast(`New ${edl.aspectRatio} project — import media to begin.`);
    return true;
  }

  // ---------------------------------------------------------------- recovery
  async function checkRecovery() {
    const crashed = (() => {
      try {
        return Boolean(localStorage.getItem(SESSION_KEY));
      } catch {
        return false;
      }
    })();
    try {
      localStorage.setItem(SESSION_KEY, String(Date.now()));
    } catch {
      // ignore
    }
    const snap = await readAnyAutosave();
    if (!snap) return false;
    let parsed = null;
    try {
      parsed = JSON.parse(snap.contents);
    } catch {
      await discardAutosave();
      return false;
    }
    const when = snap.modifiedMs ? new Date(snap.modifiedMs).toLocaleString() : "recently";
    return new Promise((resolve) => {
      openModal({
        title: crashed ? "Recover your unsaved project?" : "Unsaved work found",
        subtitle: crashed ? "Belvoid Studio didn't close cleanly last time." : "An auto-saved snapshot is available.",
        dismissible: false,
        bodyHtml: `<div class="bv-recover">
            <div class="bv-recover-icon">⟲</div>
            <div><strong>${esc(parsed?.edl?.projectTitle || "Untitled")}</strong>
            <div class="bv-dim">Auto-saved ${esc(when)} · ${(parsed?.edl?.videoClips || []).length} video clip(s), ${(parsed?.edl?.captions || []).length} caption(s)</div></div>
          </div>`,
        actions: [
          {
            label: "Discard",
            kind: "danger",
            onClick: async () => {
              await discardAutosave();
              resolve(false);
            }
          },
          {
            label: "Recover Project",
            kind: "primary",
            onClick: async () => {
              try {
                const ok = await loadProjectJson(snap.contents, parsed?.projectPath || "");
                store.dirty = true;
                updateStatus();
                resolve(ok);
              } catch (err) {
                showToast(`Recovery failed: ${err?.message || err}`, "error");
                resolve(false);
              }
            }
          }
        ]
      });
    });
  }

  // ---------------------------------------------------------------- lifecycle
  autosaveTimer = setInterval(doAutosave, AUTOSAVE_MS);
  window.addEventListener("beforeunload", (e) => {
    if (store.dirty && !isTauriRuntime()) {
      doAutosave();
      e.preventDefault();
      e.returnValue = "";
      return;
    }
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  });

  // Tauri window close: guard unsaved changes, then exit cleanly
  const tauriWin = window.__TAURI__?.window?.getCurrentWindow?.();
  if (tauriWin?.onCloseRequested) {
    tauriWin
      .onCloseRequested(async (event) => {
        if (!store.dirty) {
          try {
            localStorage.removeItem(SESSION_KEY);
          } catch {
            // ignore
          }
          return;
        }
        event.preventDefault();
        const ok = await confirmDiscardIfDirty("quit");
        if (ok) {
          try {
            localStorage.removeItem(SESSION_KEY);
          } catch {
            // ignore
          }
          clearInterval(autosaveTimer);
          await tauriWin.destroy();
        }
      })
      .catch(() => {});
  }

  updateStatus();

  return {
    save,
    saveAs,
    newProject,
    openProjectDialog,
    openProjectPath,
    checkRecovery,
    getRecentProjects,
    serialize,
    autosaveNow: doAutosave,
    getCurrentPath: () => currentPath
  };
}
