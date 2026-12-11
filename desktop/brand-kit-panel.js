/**
 * Belvoid Studio — Brand kit (`desktop/brand-kit-panel.js`, 2.9.0)
 *
 * Save your name, @handle, contact, colours, caption font and logo once. "Apply to this video"
 * recolours every text graphic and the captions and puts the logo in a corner (one Undo step).
 * With "Use my brand on every template" on, the template library fills shop / brand / @handle /
 * contact fields from the kit and applies the brand right after the template.
 */

import { openModal } from "./belvoid-shell.js";
import { pickLocalMediaFiles, isTauriRuntime } from "./tauri-bridge.js";
import { normalizeBrandKit, isEmptyKit, brandFieldDefaults, applyBrandToDraft, BRAND_FONTS, LOGO_CORNERS } from "./brand-kit-core.js";

const KEY = "belvoid_brand_kit_v1";
const CORNER_LABEL = { "top-right": "Top right", "top-left": "Top left", "bottom-right": "Bottom right", "bottom-left": "Bottom left", off: "No logo" };

const CSS = `
.bv-brand{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px;min-width:min(620px,88vw)}
.bv-brand label{display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:#aab6cc}
.bv-brand .wide{grid-column:1 / span 2}
.bv-brand-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.bv-brand-logo{display:flex;gap:10px;align-items:center}
.bv-brand-logo img{width:52px;height:52px;object-fit:contain;border-radius:8px;background:#0c1018;border:1px solid #2f3b55}
.bv-brand-note{font-size:11.5px;color:#8d9ab3;line-height:1.5}
.bv-brand-swatches{display:flex;gap:8px;align-items:flex-end}
`;

function injectCss() {
  if (document.getElementById("bv-brand-css")) return;
  const st = document.createElement("style");
  st.id = "bv-brand-css";
  st.textContent = CSS;
  document.head.appendChild(st);
}

export function installBrandKit(host, registry) {
  injectCss();
  const { store, state, showToast, escapeHtml: esc } = host;

  const load = () => {
    try {
      return normalizeBrandKit(JSON.parse(localStorage.getItem(KEY) || "null"));
    } catch {
      return normalizeBrandKit(null);
    }
  };
  const save = (kit) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(normalizeBrandKit(kit)));
    } catch {
      // storage blocked: kit lives for this session only
    }
  };

  const images = () => [...state.mediaPool.values()].filter((m) => m.kind === "image");
  const findLogoMedia = (kit) => images().find((m) => m.sourcePath === kit.logoPath) || null;

  /** Make sure the logo is in the media bin (it may be a file from an earlier session). */
  async function ensureLogo(kit) {
    if (!kit.logoPath || kit.logoCorner === "off") return null;
    let m = findLogoMedia(kit);
    if (!m && isTauriRuntime()) {
      try {
        const [asset] = await host.ingestMediaEntries([{ name: kit.logoName || kit.logoPath.split(/[\\/]/).pop(), kind: "image", path: kit.logoPath, isNativePath: true }], { autoPlace: false });
        m = asset || findLogoMedia(kit);
      } catch {
        m = null;
      }
    }
    if (!m) return null;
    if (!(m.width > 0 && m.height > 0)) {
      const el = state.mediaElements?.get?.(m.id);
      if (el?.naturalWidth) {
        m.width = el.naturalWidth;
        m.height = el.naturalHeight;
      }
    }
    return m;
  }

  /** For the template library: kit values for a template's fields (empty when the kit is off). */
  function fieldDefaults(tpl) {
    const kit = load();
    return kit.useOnTemplates && !isEmptyKit(kit) ? brandFieldDefaults(kit, tpl) : {};
  }
  function active() {
    const kit = load();
    return kit.useOnTemplates && !isEmptyKit(kit) ? kit : null;
  }
  /** Apply inside an existing commit (template library). Logo only if it is already in the bin. */
  function applyToDraft(d, kit = load()) {
    return applyBrandToDraft(d, kit, { logo: findLogoMedia(kit), newId: (p) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}` });
  }

  async function applyNow(kit = load()) {
    if (isEmptyKit(kit)) {
      showToast("Fill in your brand kit first (AI → Brand kit).", "error");
      return null;
    }
    const logo = await ensureLogo(kit);
    let report = null;
    store.commit((d) => {
      report = applyToDraft(d, kit);
      if (!logo) d.videoClips = d.videoClips.filter((c) => !c.brandLogo);
    }, { reason: "brand-kit", trackManualAction: "captionEdits" });
    host.renderTimeline?.();
    host.renderInspector?.();
    host.renderPreviewNow?.();
    const bits = [`${report.graphics} text graphic${report.graphics === 1 ? "" : "s"} and captions recoloured`];
    if (report.logoPlaced) bits.push(`logo placed ${CORNER_LABEL[kit.logoCorner].toLowerCase()}`);
    else if (kit.logoPath && kit.logoCorner !== "off") bits.push(store.edl.videoClips.some((c) => c.track === "V1") ? "logo not found, pick it again" : "logo goes on once your video is in");
    showToast(`Brand applied: ${bits.join(", ")}. Ctrl+Z undoes it.`);
    return report;
  }

  function open() {
    let kit = load();
    const fontOpts = [["", "Keep each template's font"], ...BRAND_FONTS.map((f) => [f, f])].map(([v, l]) => `<option value="${esc(v)}"${v === kit.font ? " selected" : ""}>${esc(l)}</option>`).join("");
    const cornerOpts = LOGO_CORNERS.map((c) => `<option value="${c}"${c === kit.logoCorner ? " selected" : ""}>${CORNER_LABEL[c]}</option>`).join("");
    const dlg = openModal({
      title: "Brand kit",
      subtitle: "Your name, colours and logo on every video and template",
      wide: true,
      bodyHtml: `
        <div class="bv-brand">
          <label>Brand or shop name<input type="text" data-k="name" maxlength="40" value="${esc(kit.name)}" placeholder="e.g. Sharma Sweets" /></label>
          <label>@handle<input type="text" data-k="handle" maxlength="30" value="${esc(kit.handle)}" placeholder="@yourname" /></label>
          <label>Phone or website<input type="text" data-k="contact" maxlength="40" value="${esc(kit.contact)}" placeholder="98xxxxxx10 or yoursite.com" /></label>
          <label>City or area<input type="text" data-k="place" maxlength="30" value="${esc(kit.place)}" placeholder="e.g. Raipur" /></label>
          <div class="bv-brand-swatches">
            <label>Brand colour<input type="color" data-k="accent" value="${kit.accent.toLowerCase()}" /></label>
            <label>Caption highlight<input type="color" data-k="highlight" value="${kit.highlight.toLowerCase()}" /></label>
          </div>
          <label>Caption font<select data-k="font">${fontOpts}</select></label>
          <div class="wide bv-brand-logo">
            <img data-logo-img alt="" hidden />
            <label style="flex:1">Logo<select data-k="logoPath"></select></label>
            <button type="button" class="btn" data-pick>Choose logo file…</button>
          </div>
          <label>Logo corner<select data-k="logoCorner">${cornerOpts}</select></label>
          <div class="bv-brand-row">
            <label>Logo size <input type="range" data-k="logoSize" min="0.06" max="0.3" step="0.01" value="${kit.logoSize}" /></label>
            <label>See-through <input type="range" data-k="logoOpacity" min="0.2" max="1" step="0.05" value="${kit.logoOpacity}" /></label>
          </div>
          <label class="wide" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" data-k="useOnTemplates"${kit.useOnTemplates ? " checked" : ""} /> Use my brand on every template I apply (fills shop, @handle and contact; brand colour on all text)</label>
          <div class="wide bv-brand-note">Saved on this PC. "Apply to this video" recolours the text graphics and captions and puts the logo on the Logo / Top track for the whole video. Free.</div>
        </div>`,
      actions: [
        { label: "Close" },
        { label: "Save", onClick: () => { kit = read(); save(kit); showToast("Brand kit saved."); } },
        { label: "Save & apply to this video", kind: "primary", onClick: () => { kit = read(); save(kit); applyNow(kit); } }
      ]
    });
    const q = (s) => dlg.body.querySelector(s);
    const fillLogos = (selected) => {
      const sel = q('[data-k="logoPath"]');
      const list = images();
      const opts = [`<option value="">No logo</option>`, ...list.map((m) => `<option value="${esc(m.sourcePath)}">${esc(m.name)}</option>`)];
      if (selected && !list.some((m) => m.sourcePath === selected)) opts.push(`<option value="${esc(selected)}">${esc(kit.logoName || selected.split(/[\\/]/).pop())}</option>`);
      sel.innerHTML = opts.join("");
      sel.value = selected || "";
      const m = list.find((x) => x.sourcePath === sel.value);
      const img = q("[data-logo-img]");
      img.hidden = !m?.playbackUrl;
      if (m?.playbackUrl) img.src = m.playbackUrl;
    };
    function read() {
      const v = (k) => q(`[data-k="${k}"]`);
      const logoPath = v("logoPath").value;
      const media = images().find((m) => m.sourcePath === logoPath);
      return normalizeBrandKit({
        name: v("name").value,
        handle: v("handle").value,
        contact: v("contact").value,
        place: v("place").value,
        accent: v("accent").value,
        highlight: v("highlight").value,
        font: v("font").value,
        logoPath,
        logoName: media?.name || (logoPath ? kit.logoName : ""),
        logoCorner: v("logoCorner").value,
        logoSize: v("logoSize").value,
        logoOpacity: v("logoOpacity").value,
        useOnTemplates: v("useOnTemplates").checked
      });
    }
    q('[data-k="logoPath"]').addEventListener("change", (e) => fillLogos(e.target.value));
    q("[data-pick]").addEventListener("click", async () => {
      const picked = (await pickLocalMediaFiles()).filter((e) => /\.(png|jpe?g|webp)$/i.test(e.name));
      if (!picked.length) return showToast("Pick a PNG, JPG or WebP logo (a PNG with a see-through background looks best).", "error");
      const [asset] = await host.ingestMediaEntries([{ ...picked[0], kind: "image" }], { autoPlace: false });
      host.renderMediaViews?.();
      fillLogos(asset?.sourcePath || picked[0].path);
    });
    fillLogos(kit.logoPath);
    return dlg;
  }

  registry.register({ id: "brand.kit", title: "Brand kit (logo, colours, @handle)…", group: "AI", run: () => open(), keywords: "brand kit logo watermark colours colors font handle business shop" });
  registry.register({ id: "brand.apply", title: "Apply my brand to this video", group: "AI", run: () => applyNow(), keywords: "brand kit logo watermark colours" });

  const api = { open, load, save, active, fieldDefaults, applyToDraft, applyNow, ensureLogo };
  if (window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.brandKit = api;
  return api;
}
