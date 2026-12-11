/**
 * Belvoid Studio — Keyboard Shortcuts (`desktop/shortcuts.js`)
 *
 * Space play/pause · J/K/L shuttle · S or Ctrl+B split · Delete/Backspace ripple delete ·
 * Ctrl+Z / Ctrl+Y (Ctrl+Shift+Z) undo/redo · Ctrl+S save · Ctrl+K command palette, and more.
 * Each binding runs a registered command, so menus and the palette show the same keys.
 */

import { isModalOpen } from "./belvoid-shell.js";

/** [combo, commandId, allowInTextFields] — combo format: "ctrl+shift+key" (lowercase key). */
export const KEYMAP = [
  ["ctrl+k", "palette.open", true],
  ["ctrl+s", "project.save", true],
  ["ctrl+shift+s", "project.saveAs", true],
  ["ctrl+o", "project.open", true],
  ["ctrl+n", "project.new", false],
  ["ctrl+e", "export.video", true],
  ["ctrl+shift+e", "export.frame", false],
  ["ctrl+i", "media.import", false],
  ["ctrl+t", "templates.open", true],
  ["ctrl+j", "copilot.toggle", true],
  ["ctrl+z", "edit.undo", false],
  ["ctrl+y", "edit.redo", false],
  ["ctrl+shift+z", "edit.redo", false],
  ["ctrl+b", "edit.split", false],
  ["ctrl+shift+k", "edit.splitAll", false],
  ["alt+arrowleft", "edit.nudgeBack", false],
  ["alt+arrowright", "edit.nudgeFwd", false],
  ["alt+shift+arrowleft", "edit.nudgeBack10", false],
  ["alt+shift+arrowright", "edit.nudgeFwd10", false],
  ["ctrl+c", "edit.copy", false],
  ["ctrl+v", "edit.paste", false],
  ["ctrl+d", "edit.duplicate", false],
  ["shift+f", "clip.freeze", false],
  ["ctrl+shift+d", "clip.detachAudio", false],
  ["m", "marker.add", false],
  ["[", "marker.prev", false],
  ["]", "marker.next", false],
  ["s", "edit.split", false],
  ["delete", "edit.rippleDelete", false],
  ["backspace", "edit.rippleDelete", false],
  [" ", "transport.playPause", false],
  ["j", "transport.j", false],
  ["k", "transport.k", false],
  ["l", "transport.l", false],
  ["home", "transport.start", false],
  ["end", "transport.end", false],
  ["arrowleft", "transport.frameBack", false],
  ["arrowright", "transport.frameFwd", false],
  ["shift+arrowleft", "transport.secBack", false],
  ["shift+arrowright", "transport.secFwd", false],
  ["arrowup", "transport.prevEdit", false],
  ["arrowdown", "transport.nextEdit", false],
  ["v", "tool.select", false],
  ["b", "tool.blade", false],
  ["y", "tool.slip", false],
  ["n", "edit.toggleSnap", false],
  ["r", "edit.toggleRipple", false],
  ["=", "view.zoomIn", false],
  ["+", "view.zoomIn", false],
  ["-", "view.zoomOut", false],
  ["shift+z", "view.zoomFit", false],
  ["alt+k", "keyframe.add", false],
  ["?", "help.shortcuts", false],
  ["shift+?", "help.shortcuts", false],
  ["f1", "help.shortcuts", true],
  ["q", "edit.trimStart", false],
  ["w", "edit.trimEnd", false],
  ["ctrl+,", "app.preferences", true]
];

export function comboFromEvent(e) {
  const parts = [];
  if (e.ctrlKey || e.metaKey) parts.push("ctrl");
  if (e.altKey) parts.push("alt");
  let key = String(e.key || "").toLowerCase();
  if (key === "spacebar") key = " ";
  // Shift is implicit for symbols like "?" and "+"
  if (e.shiftKey && !["?", "+"].includes(key)) parts.push("shift");
  parts.push(key);
  return parts.join("+");
}

export function prettyCombo(combo) {
  return combo
    .split("+")
    .map((p) => ({ ctrl: "Ctrl", shift: "Shift", alt: "Alt", " ": "Space", arrowleft: "←", arrowright: "→", arrowup: "↑", arrowdown: "↓", delete: "Del", backspace: "⌫", home: "Home", end: "End", f1: "F1", ",": "," }[p] || p.toUpperCase()))
    .join("+");
}

export function installShortcuts(host, registry) {
  // Annotate commands with their primary key for menus / palette
  const firstKey = new Map();
  for (const [combo, id] of KEYMAP) {
    if (!firstKey.has(id)) firstKey.set(id, prettyCombo(combo));
  }
  for (const [id, keys] of firstKey) {
    const cmd = registry.get(id);
    if (cmd && !cmd.keys) cmd.keys = keys;
  }

  const lookup = new Map(KEYMAP.map(([combo, id, inText]) => [combo, { id, inText }]));

  window.addEventListener(
    "keydown",
    (e) => {
      if (e.defaultPrevented || e.isComposing) return;
      const tag = (e.target?.tagName || "").toLowerCase();
      const inText = tag === "input" || tag === "textarea" || tag === "select" || e.target?.isContentEditable;
      const combo = comboFromEvent(e);
      const hit = lookup.get(combo);
      if (!hit) return;
      if (inText && !hit.inText) return;
      // While a modal / palette is open only the palette + save shortcuts pass through
      if ((isModalOpen() || document.querySelector(".bv-palette-backdrop")) && !["palette.open", "project.save"].includes(hit.id)) return;
      if (document.body.classList.contains("bv-welcome-open") && hit.id !== "palette.open") return;
      const cmd = registry.get(hit.id);
      if (!cmd) return;
      if (typeof cmd.enabled === "function" && !cmd.enabled()) return;
      e.preventDefault();
      e.stopPropagation();
      registry.run(hit.id);
    },
    true
  );

  return {
    listBindings() {
      // One row per command, with every key that runs it ("Ctrl+Y / Ctrl+Shift+Z")
      const byId = new Map();
      for (const [combo, id] of KEYMAP) {
        const cmd = registry.get(id);
        if (!cmd) continue;
        if (!byId.has(id)) byId.set(id, { keys: [], title: cmd.title, group: cmd.group || "" });
        const pretty = prettyCombo(combo);
        const row = byId.get(id);
        if (!row.keys.includes(pretty) && !(pretty === "Shift+?" && row.keys.includes("?"))) row.keys.push(pretty);
      }
      return [...byId.values()].map((r) => ({ ...r, keys: r.keys.join(" / ") }));
    }
  };
}
