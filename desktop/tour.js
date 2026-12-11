/**
 * Belvoid Studio — first-run tour (`desktop/tour.js`, 2.9.0)
 *
 * Five short spotlight steps the first time Studio opens: Import, Get top output, the timeline,
 * the AI menu, Export. Shown once (localStorage), skippable with Esc / Skip, and again any time from
 * Help → Take the tour. Steps whose button isn't on screen (e.g. Pro mode hides the creator panel)
 * use the next fallback target or are left out.
 */

export const TOUR_KEY = "belvoid_tour_done_v1";

export const TOUR_STEPS = [
  { targets: ["#topImportBtn", "#editImportBtn"], title: "1 · Bring your video", text: "Import the video you recorded, or drag it onto the window. Photos and music work too." },
  { targets: ["#creatorTopBtn", "[data-menu='AI']", "#bvMenuBar"], title: "2 · Get top output", text: "The easy way: pick what you're making and a look, see the price, press Make it. You get a preview and keep it with one click." },
  { targets: [".edit-zone-timeline"], title: "3 · Your timeline", text: "Cuts, captions, music and text live here. Press S to split, Delete to remove, Ctrl+Z to undo anything." },
  { targets: ["[data-menu='AI']", "#bvMenuBar"], title: "4 · AI tools", text: "Voiceover in Hindi or Hinglish, green-screen removal, captions, best clips and Copilot. Every paid step shows its price first." },
  { targets: ["#bvExportBtn"], title: "5 · Export (free)", text: "Exports run on your PC and are always free. Ctrl+E opens it." }
];

const CSS = `
.bv-tour-shade{position:fixed;inset:0;z-index:9000;pointer-events:auto}
.bv-tour-hole{position:fixed;border-radius:10px;box-shadow:0 0 0 9999px rgba(4,7,14,.72);outline:2px solid #38d6c4;transition:all .2s ease;pointer-events:none;z-index:9001}
.bv-tour-card{position:fixed;z-index:9002;width:min(320px,90vw);background:#121826;border:1px solid #2f3b52;border-radius:12px;padding:12px 14px;color:#e7eefb;box-shadow:0 12px 40px rgba(0,0,0,.5);font-size:13px;line-height:1.45}
.bv-tour-card h5{margin:0 0 4px;font-size:14px}
.bv-tour-card p{margin:0 0 10px;color:#c8d3e6}
.bv-tour-btns{display:flex;gap:6px;justify-content:flex-end;align-items:center}
.bv-tour-btns .bv-tour-n{margin-right:auto;font-size:11px;color:#8d9ab3}
`;

function visible(el) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.width > 4 && r.height > 4 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
}

/** Steps that have something on screen to point at, each with its resolved element. */
export function resolveSteps(steps = TOUR_STEPS, query = (s) => document.querySelector(s)) {
  const out = [];
  for (const st of steps) {
    const el = st.targets.map((s) => {
      try {
        return query(s);
      } catch {
        return null;
      }
    }).find((e) => e && visible(e));
    if (el) out.push({ ...st, el });
  }
  return out;
}

export function installTour(host, registry) {
  if (!document.getElementById("bvTourCss")) {
    const st = document.createElement("style");
    st.id = "bvTourCss";
    st.textContent = CSS;
    document.head.appendChild(st);
  }
  let cur = null;

  const done = () => {
    try {
      return localStorage.getItem(TOUR_KEY) === "1";
    } catch {
      return true;
    }
  };
  const markDone = () => {
    try {
      localStorage.setItem(TOUR_KEY, "1");
    } catch {
      // ignore
    }
  };

  function close() {
    if (!cur) return;
    cur.shade.remove();
    cur.hole.remove();
    cur.card.remove();
    removeEventListener("keydown", cur.onKey, true);
    removeEventListener("resize", cur.place);
    cur = null;
    markDone();
  }

  function start() {
    close();
    const steps = resolveSteps();
    if (!steps.length) return false;
    const shade = document.createElement("div");
    shade.className = "bv-tour-shade";
    const hole = document.createElement("div");
    hole.className = "bv-tour-hole";
    const card = document.createElement("div");
    card.className = "bv-tour-card";
    card.setAttribute("role", "dialog");
    card.id = "bvTourCard";
    document.body.append(shade, hole, card);
    let i = 0;
    const place = () => {
      const s = steps[i];
      const r = s.el.getBoundingClientRect();
      const pad = 6;
      Object.assign(hole.style, { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + pad * 2}px`, height: `${r.height + pad * 2}px` });
      const cw = Math.min(320, innerWidth * 0.9);
      const ch = card.offsetHeight || 140;
      let top = r.bottom + 12;
      if (top + ch > innerHeight - 8) top = Math.max(8, r.top - ch - 12);
      if (top + ch > innerHeight - 8) top = Math.max(8, (innerHeight - ch) / 2);
      const left = Math.min(Math.max(8, r.left + r.width / 2 - cw / 2), innerWidth - cw - 8);
      Object.assign(card.style, { left: `${left}px`, top: `${top}px` });
    };
    const show = () => {
      const s = steps[i];
      const last = i === steps.length - 1;
      card.innerHTML = `<h5>${s.title}</h5><p>${s.text}</p><div class="bv-tour-btns"><span class="bv-tour-n">${i + 1} / ${steps.length}</span><button type="button" class="btn btn-xs" data-t="skip">Skip</button>${i ? '<button type="button" class="btn btn-xs" data-t="back">Back</button>' : ""}<button type="button" class="btn btn-xs btn-primary" data-t="next">${last ? "Start editing" : "Next"}</button></div>`;
      place();
      requestAnimationFrame(place);
    };
    card.addEventListener("click", (e) => {
      const t = e.target.closest("[data-t]")?.dataset.t;
      if (t === "skip") close();
      else if (t === "back" && i > 0) {
        i -= 1;
        show();
      } else if (t === "next") {
        if (i >= steps.length - 1) close();
        else {
          i += 1;
          show();
        }
      }
    });
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.stopPropagation();
        e.preventDefault();
        card.querySelector('[data-t="next"]')?.click();
      } else if (e.key === "ArrowLeft") {
        e.stopPropagation();
        card.querySelector('[data-t="back"]')?.click();
      }
    };
    addEventListener("keydown", onKey, true);
    addEventListener("resize", place);
    cur = { shade, hole, card, onKey, place, steps };
    show();
    return true;
  }

  /** First run only. Robots (navigator.webdriver) never get it unless they ask for it. */
  function maybeStart() {
    if (done() || cur) return false;
    if (navigator.webdriver && !window.__BELVOID_TOUR_FORCE__) return false;
    return start();
  }

  registry.register({ id: "help.tour", title: "Take the tour", group: "Help", run: () => start(), keywords: "tour guide help first time beginner how to start walkthrough" });
  const api = { start, maybeStart, close, isOpen: () => Boolean(cur), step: () => (cur ? cur.steps.length : 0) };
  host.tour = api;
  if (window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.tour = api;
  return api;
}
