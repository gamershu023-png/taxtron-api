/**
 * Belvoid Studio Web Lite — Ctrl+K command palette (`edit/command-palette.js`)
 *
 * Indexes every visible, enabled action button on the page (by its label, title and
 * aria-label) plus a few navigation commands, and runs the chosen one with a real click.
 * Shares the look and keyboard model of the Belvoid Studio desktop palette.
 */
(function (global) {
  "use strict";

  const NAV_COMMANDS = [
    { title: "Open Belvoid Studio desktop download", group: "Go", run: () => (global.location.href = "/studio") },
    { title: "Latest updates & release notes", group: "Go", run: () => (global.location.href = "/updates/") },
    { title: "Belvoid home", group: "Go", run: () => (global.location.href = "/") }
  ];

  function labelFor(el) {
    const text = (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
    const title = (el.getAttribute("title") || "").replace(/\s+/g, " ").trim();
    return { text: text.slice(0, 90), title: title.slice(0, 140) };
  }

  function isActionable(el) {
    if (el.disabled || el.closest(".bv-wpal")) return false;
    if (el.closest("[hidden]")) return false;
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return false;
    const st = global.getComputedStyle(el);
    return st.visibility !== "hidden" && st.display !== "none";
  }

  function collectCommands() {
    const seen = new Set();
    const out = [];
    document.querySelectorAll("button, a.btn, [role='button']").forEach((el) => {
      if (!isActionable(el)) return;
      const { text, title } = labelFor(el);
      if (!text || text.length < 2) return;
      const key = `${text}|${title}`;
      if (seen.has(key)) return;
      seen.add(key);
      const section = el.closest("section, aside, header, nav, [role='dialog']");
      const group = (section?.getAttribute("aria-label") || section?.querySelector("h2, h3")?.textContent || "Action").replace(/\s+/g, " ").trim().slice(0, 24);
      out.push({ title: text, hint: title, group, run: () => el.click() });
    });
    return [...out, ...NAV_COMMANDS];
  }

  function score(query, text) {
    const q = query.toLowerCase().trim();
    const t = text.toLowerCase();
    if (!q) return 0;
    const idx = t.indexOf(q);
    if (idx !== -1) return 1000 - idx * 2;
    let qi = 0;
    let s = 0;
    let streak = 0;
    for (let i = 0; i < t.length && qi < q.length; i++) {
      if (t[i] === q[qi]) {
        qi++;
        streak++;
        s += 10 + streak * 4 + (i === 0 || t[i - 1] === " " ? 12 : 0);
      } else {
        streak = 0;
      }
    }
    return qi === q.length ? s : -1;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  let root = null;
  function close() {
    if (root) root.remove();
    root = null;
  }

  function open() {
    if (root) return;
    const commands = collectCommands();
    let results = commands.slice(0, 60);
    let sel = 0;
    root = document.createElement("div");
    root.className = "bv-wpal";
    root.innerHTML = `<div class="bv-wpal-box" role="dialog" aria-label="Command palette">
        <input class="bv-wpal-input" type="text" placeholder="Search actions… (export, captions, AI cut, aspect)" aria-label="Search actions" />
        <div class="bv-wpal-list" role="listbox"></div>
        <div class="bv-wpal-foot">↑↓ navigate · Enter run · Esc close · Belvoid Studio Web Lite</div>
      </div>`;
    document.body.appendChild(root);
    const input = root.querySelector(".bv-wpal-input");
    const list = root.querySelector(".bv-wpal-list");
    const render = () => {
      list.innerHTML = results.length
        ? results
            .map(
              (c, i) => `<button type="button" class="bv-wpal-item${i === sel ? " active" : ""}" data-i="${i}">
                <span class="g">${esc(c.group)}</span><span class="t">${esc(c.title)}</span>${c.hint ? `<span class="h">${esc(c.hint)}</span>` : ""}</button>`
            )
            .join("")
        : '<div class="bv-wpal-empty">No matching action</div>';
      list.querySelector(".active")?.scrollIntoView({ block: "nearest" });
    };
    const run = (i) => {
      const c = results[i];
      close();
      if (c) setTimeout(() => c.run(), 0);
    };
    input.addEventListener("input", () => {
      const q = input.value;
      results = commands
        .map((c) => ({ c, s: Math.max(score(q, c.title), score(q, c.hint || "") - 50) }))
        .filter((x) => x.s >= 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, 60)
        .map((x) => x.c);
      sel = 0;
      render();
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        sel = Math.min(results.length - 1, sel + 1);
        render();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        sel = Math.max(0, sel - 1);
        render();
      } else if (e.key === "Enter") {
        e.preventDefault();
        run(sel);
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });
    list.addEventListener("click", (e) => {
      const b = e.target.closest("[data-i]");
      if (b) run(Number(b.dataset.i));
    });
    root.addEventListener("mousedown", (e) => {
      if (e.target === root) close();
    });
    render();
    input.focus();
  }

  const style = document.createElement("style");
  style.textContent = `
.bv-wpal{position:fixed;inset:0;z-index:100000;background:rgba(3,5,10,.55);display:flex;justify-content:center;align-items:flex-start;padding-top:12vh;font-family:Inter,system-ui,sans-serif}
.bv-wpal-box{width:min(620px,calc(100vw - 32px));background:#10151f;border:1px solid #2f3b55;border-radius:12px;box-shadow:0 18px 48px rgba(0,0,0,.55);overflow:hidden;color:#edf3fc}
.bv-wpal-input{width:100%;border:0;border-bottom:1px solid #212a3d;background:transparent;color:#edf3fc;padding:14px 16px;font-size:14px;outline:none}
.bv-wpal-list{max-height:360px;overflow:auto;padding:5px}
.bv-wpal-item{width:100%;display:grid;grid-template-columns:96px 1fr;gap:2px 10px;padding:7px 10px;border:0;border-radius:7px;background:transparent;color:#edf3fc;text-align:left;cursor:pointer;font-size:12.5px}
.bv-wpal-item.active,.bv-wpal-item:hover{background:rgba(56,214,196,.13)}
.bv-wpal-item .g{font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:#62748f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bv-wpal-item .h{grid-column:2;font-size:11px;color:#8fa3bf;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bv-wpal-empty{padding:18px;text-align:center;color:#62748f}
.bv-wpal-foot{padding:8px 14px;border-top:1px solid #212a3d;font-size:10.5px;color:#62748f}`;
  document.head.appendChild(style);

  global.addEventListener(
    "keydown",
    (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (root) close();
        else open();
      }
    },
    true
  );

  global.BelvoidCommandPalette = { open, close };
})(window);
