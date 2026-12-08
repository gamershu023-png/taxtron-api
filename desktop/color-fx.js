/**
 * Belvoid Studio — Color, Filters & Looks (`desktop/color-fx.js`)
 *
 * Exposure, Contrast, Saturation, Temperature, Tint, Vignette and Sharpen sliders, one-click
 * cinematic looks, and a draggable Before/After split view. Values feed the WebGL2 preview
 * shader and the FFmpeg export chain (`exposure`, `eq`, `colortemperature`, `colorbalance`,
 * `unsharp`, `vignette`).
 */

export const COLOR_SLIDERS = [
  { key: "exposure", label: "Exposure", min: -2, max: 2, step: 0.05, def: 0, fmt: (v) => `${v >= 0 ? "+" : ""}${v.toFixed(2)} EV` },
  { key: "contrast", label: "Contrast", min: 0.5, max: 1.8, step: 0.02, def: 1, fmt: (v) => v.toFixed(2) },
  { key: "saturation", label: "Saturation", min: 0, max: 2, step: 0.02, def: 1, fmt: (v) => v.toFixed(2) },
  { key: "temperature", label: "Temperature", min: -1, max: 1, step: 0.02, def: 0, fmt: (v) => (v === 0 ? "Neutral" : v > 0 ? `Warm ${Math.round(v * 100)}` : `Cool ${Math.round(-v * 100)}`) },
  { key: "tint", label: "Tint", min: -1, max: 1, step: 0.02, def: 0, fmt: (v) => (v === 0 ? "0" : v > 0 ? `Magenta ${Math.round(v * 100)}` : `Green ${Math.round(-v * 100)}`) },
  { key: "vignette", label: "Vignette", min: 0, max: 1, step: 0.02, def: 0, fmt: (v) => `${Math.round(v * 100)}%` },
  { key: "sharpen", label: "Sharpen", min: 0, max: 1, step: 0.02, def: 0, fmt: (v) => `${Math.round(v * 100)}%` }
];

export const LOOK_PRESETS = {
  neutral: { label: "Neutral", grade: "none", adj: {} },
  teal_orange: { label: "Teal & Orange", grade: "cinema_teal", adj: { exposure: 0.05, contrast: 1.12, saturation: 1.08, temperature: 0.18, tint: -0.04, vignette: 0.25, sharpen: 0.15 } },
  moody_film: { label: "Moody Film", grade: "film_grain", adj: { exposure: -0.2, contrast: 1.18, saturation: 0.82, temperature: -0.1, vignette: 0.45, sharpen: 0.1 } },
  clean_bright: { label: "Clean Bright", grade: "punchy_brand", adj: { exposure: 0.25, contrast: 1.04, saturation: 1.1, temperature: 0.05, sharpen: 0.25 } },
  golden_hour: { label: "Golden Hour", grade: "warm_vlog", adj: { exposure: 0.1, contrast: 1.06, saturation: 1.15, temperature: 0.45, tint: 0.06, vignette: 0.2 } },
  vintage_fade: { label: "Vintage Fade", grade: "none", adj: { exposure: 0.1, contrast: 0.82, saturation: 0.75, temperature: 0.25, tint: 0.1, vignette: 0.35 } },
  bw_punch: { label: "B&W Punch", grade: "noir_contrast", adj: { exposure: 0.05, contrast: 1.2, saturation: 0, vignette: 0.3, sharpen: 0.3 } },
  cool_tech: { label: "Cool Tech", grade: "none", adj: { exposure: 0, contrast: 1.1, saturation: 0.95, temperature: -0.35, tint: -0.05, sharpen: 0.2 } }
};

export function applyLook(store, key) {
  const look = LOOK_PRESETS[key];
  if (!look) return;
  store.commit(
    (d) => {
      d.colorGrade = look.grade;
      const base = Object.fromEntries(COLOR_SLIDERS.map((s) => [s.key, s.def]));
      d.colorAdjust = { ...d.colorAdjust, ...base, brightness: 0, ...look.adj };
    },
    { reason: "look-preset", trackManualAction: "colorEdits" }
  );
}

export function installColorFx(host) {
  const { store, state } = host;
  const panelBody = document.querySelector("#page-color .panel .panel-body");
  // ---- Color page: extended sliders + looks
  if (panelBody) {
    const sec = document.createElement("div");
    sec.className = "inspector-section";
    sec.innerHTML = `<h4>Light, Balance &amp; Detail</h4>
      ${COLOR_SLIDERS.filter((s) => !["contrast", "saturation"].includes(s.key))
        .map(
          (s) => `<div class="field-row"><label for="bvColor_${s.key}">${s.label}</label>
            <input type="range" id="bvColor_${s.key}" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.def}" />
            <span class="field-val" id="bvColor_${s.key}Val"></span></div>`
        )
        .join("")}
      <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-xs" id="bvSplitToggle">◧ Before / After</button>
      </div>`;
    const looks = document.createElement("div");
    looks.className = "inspector-section";
    looks.innerHTML = `<h4>Cinematic Looks</h4><div class="bv-look-grid">${Object.entries(LOOK_PRESETS)
      .map(([k, l]) => `<button type="button" class="bv-look" data-look="${k}"><span class="bv-look-swatch ${k}"></span>${l.label}</button>`)
      .join("")}</div>`;
    panelBody.append(sec, looks);
    for (const s of COLOR_SLIDERS.filter((x) => !["contrast", "saturation"].includes(x.key))) {
      document.getElementById(`bvColor_${s.key}`)?.addEventListener("input", (e) => {
        const v = Number(e.target.value);
        store.commit((d) => {
          d.colorAdjust[s.key] = v;
        }, { reason: "color-adjust", trackManualAction: "colorEdits" });
      });
      document.getElementById(`bvColor_${s.key}`)?.addEventListener("dblclick", () => {
        store.commit((d) => {
          d.colorAdjust[s.key] = s.def;
        }, { reason: "color-reset" });
      });
    }
    looks.addEventListener("click", (e) => {
      const b = e.target.closest("[data-look]");
      if (b) applyLook(store, b.dataset.look);
    });
    document.getElementById("bvSplitToggle")?.addEventListener("click", () => toggleSplit());
  }

  // ---- Inspector quick looks (available in Creator mode too)
  const insp = document.getElementById("inspectorBody");
  if (insp) {
    const quick = document.createElement("div");
    quick.className = "inspector-section";
    quick.id = "bvQuickLooks";
    quick.innerHTML = `<h4>Look &amp; Color</h4>
      <div class="bv-chip-row">${Object.entries(LOOK_PRESETS)
        .slice(0, 6)
        .map(([k, l]) => `<button type="button" class="bv-chip" data-look="${k}">${l.label}</button>`)
        .join("")}</div>
      <div class="field-row"><label for="bvQuickExposure">Exposure</label><input type="range" id="bvQuickExposure" min="-2" max="2" step="0.05" value="0"/><span class="field-val" id="bvQuickExposureVal">0</span></div>
      <div class="field-row"><label for="bvQuickTemp">Temperature</label><input type="range" id="bvQuickTemp" min="-1" max="1" step="0.02" value="0"/><span class="field-val" id="bvQuickTempVal">0</span></div>
      <button type="button" class="btn btn-xs" id="bvQuickSplit">◧ Before / After</button>`;
    insp.appendChild(quick);
    quick.addEventListener("click", (e) => {
      const b = e.target.closest("[data-look]");
      if (b) applyLook(store, b.dataset.look);
    });
    quick.querySelector("#bvQuickExposure").addEventListener("input", (e) => {
      store.commit((d) => {
        d.colorAdjust.exposure = Number(e.target.value);
      }, { reason: "color-adjust", trackManualAction: "colorEdits" });
    });
    quick.querySelector("#bvQuickTemp").addEventListener("input", (e) => {
      store.commit((d) => {
        d.colorAdjust.temperature = Number(e.target.value);
      }, { reason: "color-adjust", trackManualAction: "colorEdits" });
    });
    quick.querySelector("#bvQuickSplit").addEventListener("click", () => toggleSplit());
  }

  // ---- Before/After split: drag on the viewer to move the divider
  const wrap = document.getElementById("viewerCanvasWrap");
  if (wrap) {
    wrap.addEventListener("mousedown", (e) => {
      if (!state.splitView) return;
      const rect = wrap.getBoundingClientRect();
      const set = (ev) => {
        state.splitPos = Math.max(0.02, Math.min(0.98, (ev.clientX - rect.left) / Math.max(1, rect.width)));
        host.renderPreviewNow();
      };
      set(e);
      const up = () => {
        window.removeEventListener("mousemove", set);
        window.removeEventListener("mouseup", up);
      };
      window.addEventListener("mousemove", set);
      window.addEventListener("mouseup", up);
    });
  }

  function toggleSplit(force) {
    state.splitView = typeof force === "boolean" ? force : !state.splitView;
    if (!state.splitPos) state.splitPos = 0.5;
    document.querySelectorAll("#bvSplitToggle, #bvQuickSplit, #bvViewerSplitBtn").forEach((b) => b.classList.toggle("btn-active", state.splitView));
    document.getElementById("viewerCanvasWrap")?.classList.toggle("bv-split-active", state.splitView);
    host.renderPreviewNow();
    host.showToast(state.splitView ? "Before/After: drag on the viewer to move the divider." : "Before/After off.");
  }

  const sync = () => {
    const adj = store.edl.colorAdjust || {};
    for (const s of COLOR_SLIDERS) {
      const el = document.getElementById(`bvColor_${s.key}`);
      if (el && document.activeElement !== el) el.value = adj[s.key] ?? s.def;
      const val = document.getElementById(`bvColor_${s.key}Val`);
      if (val) val.textContent = s.fmt(Number(adj[s.key] ?? s.def));
    }
    const qe = document.getElementById("bvQuickExposure");
    if (qe && document.activeElement !== qe) qe.value = adj.exposure ?? 0;
    const qt = document.getElementById("bvQuickTemp");
    if (qt && document.activeElement !== qt) qt.value = adj.temperature ?? 0;
    const qev = document.getElementById("bvQuickExposureVal");
    if (qev) qev.textContent = COLOR_SLIDERS[0].fmt(Number(adj.exposure) || 0);
    const qtv = document.getElementById("bvQuickTempVal");
    if (qtv) qtv.textContent = COLOR_SLIDERS[3].fmt(Number(adj.temperature) || 0);
  };
  store.subscribe(sync);
  sync();
  return { toggleSplit, applyLook: (k) => applyLook(store, k) };
}
