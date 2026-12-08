/**
 * Belvoid Studio — Command Registry & Command Palette (`desktop/command-palette.js`)
 *
 * Every menu item, shortcut and palette entry is a registered command, so all three stay in sync.
 * Ctrl+K opens a fuzzy-searchable palette with arrow-key navigation and Enter to run.
 */

export class CommandRegistry {
  constructor() {
    this.commands = new Map();
    this.recent = [];
  }

  /**
   * cmd: { id, title, group, keys?, run(), enabled?(), checked?(), keywords? }
   */
  register(cmd) {
    if (!cmd?.id || typeof cmd.run !== "function") throw new Error("Command needs id and run()");
    this.commands.set(cmd.id, cmd);
    return cmd;
  }

  get(id) {
    return this.commands.get(id) || null;
  }

  list() {
    return [...this.commands.values()].filter((c) => !c.hidden);
  }

  async run(id) {
    const cmd = this.commands.get(id);
    if (!cmd) return false;
    if (typeof cmd.enabled === "function" && !cmd.enabled()) return false;
    this.recent = [id, ...this.recent.filter((x) => x !== id)].slice(0, 6);
    try {
      await cmd.run();
    } catch (err) {
      console.error(`[Command] ${id} failed:`, err);
      document.dispatchEvent(new CustomEvent("belvoid:command-error", { detail: { id, error: err } }));
    }
    return true;
  }
}

/** Subsequence fuzzy score: higher is better, -1 = no match. */
export function fuzzyScore(query, text) {
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  if (!q) return 0;
  if (t.includes(q)) return 1000 - t.indexOf(q) * 2 - (t.length - q.length) * 0.1;
  let qi = 0;
  let score = 0;
  let streak = 0;
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (t[i] === q[qi]) {
      qi += 1;
      streak += 1;
      score += 10 + streak * 4 + (i === 0 || t[i - 1] === " " ? 12 : 0);
    } else {
      streak = 0;
    }
  }
  return qi === q.length ? score : -1;
}

export function installCommandPalette(host, registry) {
  let root = null;
  let selected = 0;
  let results = [];

  const close = () => {
    if (!root) return;
    root.remove();
    root = null;
  };

  const render = (query) => {
    const listEl = root.querySelector(".bv-palette-list");
    const all = registry.list().filter((c) => typeof c.enabled !== "function" || c.enabled());
    if (!query.trim()) {
      const rec = registry.recent.map((id) => registry.get(id)).filter(Boolean);
      results = [...rec, ...all.filter((c) => !rec.includes(c))];
    } else {
      results = all
        .map((c) => ({ c, s: Math.max(fuzzyScore(query, c.title), fuzzyScore(query, `${c.group} ${c.title} ${c.keywords || ""}`) - 5) }))
        .filter((x) => x.s >= 0)
        .sort((a, b) => b.s - a.s)
        .map((x) => x.c);
    }
    results = results.slice(0, 60);
    selected = Math.max(0, Math.min(selected, results.length - 1));
    listEl.innerHTML = results.length
      ? results
          .map(
            (c, i) => `<button type="button" class="bv-palette-item${i === selected ? " active" : ""}" data-idx="${i}" role="option" aria-selected="${i === selected}">
                <span class="bv-palette-group">${host.escapeHtml(c.group || "")}</span>
                <span class="bv-palette-title">${typeof c.checked === "function" && c.checked() ? "✓ " : ""}${host.escapeHtml(c.title)}</span>
                ${c.keys ? `<kbd>${host.escapeHtml(c.keys)}</kbd>` : ""}
              </button>`
          )
          .join("")
      : '<div class="bv-empty">No matching commands</div>';
    listEl.querySelector(".active")?.scrollIntoView({ block: "nearest" });
  };

  const runSelected = async () => {
    const cmd = results[selected];
    if (!cmd) return;
    close();
    await registry.run(cmd.id);
  };

  const open = () => {
    if (root) {
      root.querySelector("input")?.focus();
      return;
    }
    root = document.createElement("div");
    root.className = "bv-palette-backdrop";
    root.innerHTML = `
      <div class="bv-palette" role="dialog" aria-label="Command Palette">
        <input type="text" class="bv-palette-input" placeholder="Type a command… (split, export, captions, 9:16, update)" aria-label="Search commands" />
        <div class="bv-palette-list" role="listbox"></div>
        <div class="bv-palette-foot"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>Enter</kbd> run</span><span><kbd>Esc</kbd> close</span></div>
      </div>`;
    document.body.appendChild(root);
    const input = root.querySelector("input");
    selected = 0;
    render("");
    input.addEventListener("input", () => {
      selected = 0;
      render(input.value);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selected = Math.min(results.length - 1, selected + 1);
        render(input.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selected = Math.max(0, selected - 1);
        render(input.value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        runSelected();
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });
    root.addEventListener("mousedown", (e) => {
      if (e.target === root) close();
    });
    root.querySelector(".bv-palette-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-idx]");
      if (!btn) return;
      selected = Number(btn.dataset.idx);
      runSelected();
    });
    input.focus();
  };

  return { open, close, isOpen: () => Boolean(root) };
}
