/**
 * Belvoid Studio Web Lite — Brand kit (`edit/brand-kit.js`, 2.12.0)
 *
 * The same brand kit as the PC app, in the web editor: name, @handle, contact, place, two colours
 * and a logo. Saved in this browser (localStorage, the logo as a small PNG). It:
 *  - puts the logo in a corner of the whole video (edl.brandLogo: corner, size, opacity; drawn by
 *    motion-graphics.js in the preview and the in-browser MP4 export from the saved picture),
 *  - recolours the video's text graphics with the brand colour,
 *  - fills template fields (brand / shop / @handle / contact / place) in the Templates window,
 *  - lets Library items with a logo slot (3D logo, logo stings) be used on the web.
 * Free; nothing is uploaded.
 */
(function (global) {
  "use strict";
  const doc = global.document;
  const KEY = "belvoid_brand_kit_web_v1";
  const CORNERS = ["top-right", "top-left", "bottom-right", "bottom-left", "off"];
  const bridge = () => global.BelvoidStudioBridge || null;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const hex = (c, d) => (/^#[0-9a-f]{6}$/i.test(String(c || "").trim()) ? String(c).trim().toUpperCase() : d);
  const text = (v, n) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n);

  /** Same rules as normalizeBrandKit() in desktop/brand-kit-core.js (plus the logo picture). */
  function normalize(raw) {
    const r = raw && typeof raw === "object" ? raw : {};
    const handle = text(r.handle, 30);
    const size = Number(r.logoSize);
    const op = Number(r.logoOpacity);
    const logo = /^data:image\/(png|jpeg|webp);base64,/.test(String(r.logoData || "")) && String(r.logoData).length < 700_000 ? String(r.logoData) : "";
    return {
      name: text(r.name, 40),
      handle: handle && !handle.startsWith("@") && !/\s|\./.test(handle) ? `@${handle}` : handle,
      contact: text(r.contact, 40),
      place: text(r.place, 30),
      accent: hex(r.accent, "#38D6C4"),
      highlight: hex(r.highlight, hex(r.accent, "#FFD400")),
      logoData: logo,
      logoCorner: CORNERS.includes(r.logoCorner) ? r.logoCorner : "top-right",
      logoSize: Number.isFinite(size) ? Math.max(0.06, Math.min(0.3, size)) : 0.14,
      logoOpacity: Number.isFinite(op) ? Math.max(0.2, Math.min(1, op)) : 0.9,
      useOnTemplates: r.useOnTemplates !== false
    };
  }

  let kit = load();
  let logoImage = null;
  function load() {
    try {
      return normalize(JSON.parse(global.localStorage.getItem(KEY) || "{}"));
    } catch {
      return normalize({});
    }
  }
  function save(next) {
    kit = normalize(next);
    try {
      global.localStorage.setItem(KEY, JSON.stringify(kit));
    } catch {
      bridge()?.toast?.("This browser is out of storage space: the logo could not be saved. Try a smaller picture.", "error");
    }
    loadLogo();
  }
  function loadLogo() {
    logoImage = null;
    if (!kit.logoData) return;
    const img = new Image();
    img.onload = () => {
      logoImage = img;
      global.TaxtronStudioRerender?.();
    };
    img.src = kit.logoData;
  }

  /** Template field values the kit fills (only fields the template has). */
  function fieldDefaults(tpl) {
    if (!kit.useOnTemplates) return {};
    const map = { brand: kit.name, shop: kit.name, handle: kit.handle, contact: kit.contact || kit.handle, place: kit.place };
    const out = {};
    for (const fd of (tpl && tpl.fields) || []) if (map[fd.key]) out[fd.key] = map[fd.key];
    return out;
  }

  /** Box of the logo for a frame: { x, y, w, h } in pixels, or null. Mirrors logoPlacement() on the PC. */
  function logoBox(cfg, W, H, imgW, imgH) {
    if (!cfg || cfg.corner === "off" || !(imgW > 0 && imgH > 0)) return null;
    const side = Math.min(W, H) * Math.max(0.06, Math.min(0.3, Number(cfg.size) || 0.14));
    const ar = imgW / imgH;
    const w = side * Math.min(1, ar);
    const h = side * Math.min(1, 1 / ar);
    const m = Math.round(Math.min(W, H) * 0.04);
    const corner = CORNERS.includes(cfg.corner) ? cfg.corner : "top-right";
    const x = corner.endsWith("right") ? W - w - m : m;
    const y = corner.startsWith("bottom") ? H - h - m : m;
    return { x, y, w, h };
  }

  /** Drawn by motion-graphics.js on top of the video (preview and export). */
  function drawLogo(ctx, edl, W, H) {
    const cfg = edl && edl.brandLogo;
    if (!cfg || !logoImage) return;
    const b = logoBox(cfg, W, H, logoImage.naturalWidth, logoImage.naturalHeight);
    if (!b) return;
    ctx.save();
    ctx.globalAlpha = Math.max(0.2, Math.min(1, Number(cfg.opacity) || 0.9));
    ctx.drawImage(logoImage, b.x, b.y, b.w, b.h);
    ctx.restore();
  }

  /** Make a picked file into a PNG of at most 512 px on the long side (keeps transparency). */
  function fileToLogo(file) {
    return new Promise((resolve, reject) => {
      if (!file || !/^image\//.test(file.type)) return reject(new Error("Pick a PNG, JPG or WebP picture."));
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, 512 / Math.max(img.naturalWidth, img.naturalHeight));
        const cv = doc.createElement("canvas");
        cv.width = Math.max(2, Math.round(img.naturalWidth * k));
        cv.height = Math.max(2, Math.round(img.naturalHeight * k));
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        resolve(cv.toDataURL("image/png"));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("That picture could not be opened."));
      };
      img.src = url;
    });
  }

  /** Put the kit on the current video in one undo step. Returns a short report. */
  function applyToVideo() {
    const b = bridge();
    if (!b || !b.hasClips()) return { applied: false, error: "Add a video first, then apply your brand kit." };
    const recolour = (b.getOverlays() || []).filter((ov) => ov.type !== "belvoid_asset").length;
    const r = b.applyBrand({
      brandLogo: kit.logoData && kit.logoCorner !== "off" ? { corner: kit.logoCorner, size: kit.logoSize, opacity: kit.logoOpacity } : null,
      accent: kit.accent,
      highlight: kit.highlight
    });
    return { applied: Boolean(r && r.applied), logo: Boolean(kit.logoData && kit.logoCorner !== "off"), recoloured: recolour };
  }

  // ------------------------------------------------------------------ UI
  const CSS = `
.bvw-bk-back{position:fixed;inset:0;z-index:9500;background:rgba(3,6,12,.72);display:flex;align-items:center;justify-content:center;padding:16px}
.bvw-bk{width:min(620px,100%);max-height:92vh;overflow:auto;display:flex;flex-direction:column;gap:10px;background:#0f141f;border:1px solid #26314a;border-radius:14px;padding:16px;color:#dbe4f3;font-size:13px}
.bvw-bk h3{margin:0;font-size:16px;display:flex;align-items:center;gap:8px}
.bvw-bk h3 button{margin-left:auto}
.bvw-bk-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}
.bvw-bk label{display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:#9aa6bd}
.bvw-bk input[type=text],.bvw-bk select{padding:8px 10px;border-radius:8px;border:1px solid #2a3449;background:#0b0f18;color:#e7eefb;font:inherit}
.bvw-bk input[type=color]{width:100%;height:36px;border:1px solid #2a3449;border-radius:8px;background:#0b0f18}
.bvw-bk-logo{display:flex;gap:10px;align-items:center;border:1px dashed #3a4a66;border-radius:10px;padding:10px}
.bvw-bk-logo .pic{width:72px;height:72px;border-radius:8px;background:repeating-conic-gradient(#1a2130 0% 25%,#141a26 0% 50%) 50%/12px 12px;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none}
.bvw-bk-logo img{max-width:100%;max-height:100%}
.bvw-bk-note{font-size:11.5px;color:#8d9ab3;line-height:1.45}
.bvw-bk .btn-s{font:inherit;font-size:12px;padding:7px 12px;border-radius:8px;border:1px solid #2f3b55;background:#18202f;color:#dbe4f3;cursor:pointer}
.bvw-bk .btn-s.pri{background:#38d6c4;border-color:#38d6c4;color:#04201c;font-weight:700}
.bvw-bk-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
@media (max-width:560px){.bvw-bk-grid{grid-template-columns:1fr}}
`;
  let back = null;
  function close() {
    back?.remove();
    back = null;
  }
  function open() {
    if (!doc.getElementById("bvwBrandCss")) {
      const st = doc.createElement("style");
      st.id = "bvwBrandCss";
      st.textContent = CSS;
      doc.head.appendChild(st);
    }
    close();
    let draft = { ...kit };
    back = doc.createElement("div");
    back.className = "bvw-bk-back";
    back.innerHTML = `
      <div class="bvw-bk" role="dialog" aria-label="Brand kit">
        <h3>🎨 Brand kit <button type="button" class="btn-s" data-k="close">✕</button></h3>
        <div class="bvw-bk-note">Your name, colours and logo, saved in this browser. Apply puts the logo on every frame and recolours the text graphics; templates fill in your name and @handle. Free, nothing is uploaded.</div>
        <div class="bvw-bk-grid">
          <label>Brand or your name <input type="text" data-f="name" maxlength="40" value="${esc(draft.name)}" placeholder="Sharma Sweets" /></label>
          <label>@handle <input type="text" data-f="handle" maxlength="30" value="${esc(draft.handle)}" placeholder="@sharmasweets" /></label>
          <label>Contact (phone / website) <input type="text" data-f="contact" maxlength="40" value="${esc(draft.contact)}" /></label>
          <label>Place <input type="text" data-f="place" maxlength="30" value="${esc(draft.place)}" placeholder="Raipur" /></label>
          <label>Brand colour <input type="color" data-f="accent" value="${esc(draft.accent.toLowerCase())}" /></label>
          <label>Second colour <input type="color" data-f="highlight" value="${esc(draft.highlight.toLowerCase())}" /></label>
        </div>
        <div class="bvw-bk-logo">
          <div class="pic" data-k="pic">${draft.logoData ? `<img alt="Your logo" src="${esc(draft.logoData)}" />` : "No logo"}</div>
          <div style="display:flex;flex-direction:column;gap:6px;flex:1">
            <div class="bvw-bk-row" style="justify-content:flex-start">
              <label class="btn-s" style="flex-direction:row;cursor:pointer">Choose logo… <input type="file" data-k="file" accept="image/png,image/jpeg,image/webp" hidden /></label>
              <button type="button" class="btn-s" data-k="nologo"${draft.logoData ? "" : " hidden"}>Remove</button>
            </div>
            <div class="bvw-bk-grid">
              <label>Corner <select data-f="logoCorner">${CORNERS.map((c) => `<option value="${c}"${c === draft.logoCorner ? " selected" : ""}>${c === "off" ? "Don't show" : c.replace("-", " ")}</option>`).join("")}</select></label>
              <label>Size <input type="range" data-f="logoSize" min="0.06" max="0.3" step="0.01" value="${draft.logoSize}" /></label>
            </div>
          </div>
        </div>
        <label style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" data-f="useOnTemplates"${draft.useOnTemplates ? " checked" : ""} /> Fill templates with my name and @handle</label>
        <div class="bvw-bk-note" data-k="note"></div>
        <div class="bvw-bk-row">
          <button type="button" class="btn-s" data-k="save">Save</button>
          <button type="button" class="btn-s pri" data-k="apply">Save and apply to this video</button>
        </div>
      </div>`;
    doc.body.appendChild(back);
    const q = (s) => back.querySelector(s);
    const read = () => {
      back.querySelectorAll("[data-f]").forEach((el) => {
        draft[el.dataset.f] = el.type === "checkbox" ? el.checked : el.type === "range" ? Number(el.value) : el.value;
      });
      return draft;
    };
    back.addEventListener("click", (e) => {
      if (e.target === back) return close();
      const k = e.target.closest("[data-k]")?.dataset.k;
      if (k === "close") return close();
      if (k === "nologo") {
        draft.logoData = "";
        q('[data-k="pic"]').textContent = "No logo";
        e.target.hidden = true;
      }
      if (k === "save" || k === "apply") {
        save(read());
        if (k === "save") {
          bridge()?.toast?.("Brand kit saved in this browser.");
          return close();
        }
        const r = applyToVideo();
        if (!r.applied) {
          q('[data-k="note"]').textContent = r.error || "Couldn't apply the brand kit.";
          return;
        }
        bridge()?.toast?.(`Brand kit applied${r.logo ? ": logo on every frame" : ""}${r.recoloured ? `, ${r.recoloured} text graphic${r.recoloured === 1 ? "" : "s"} recoloured` : ""}. Undo takes it back.`);
        close();
      }
    });
    q('[data-k="file"]').addEventListener("change", async (e) => {
      try {
        draft.logoData = await fileToLogo(e.target.files[0]);
        q('[data-k="pic"]').innerHTML = `<img alt="Your logo" src="${esc(draft.logoData)}" />`;
        q('[data-k="nologo"]').hidden = false;
        q('[data-k="note"]').textContent = "";
      } catch (err) {
        q('[data-k="note"]').textContent = err.message;
      }
    });
  }

  function addButton() {
    const group = doc.querySelector("#tab-overlays .overlay-add-group");
    if (!group || doc.getElementById("bvwBrandBtn")) return;
    const btn = doc.createElement("button");
    btn.type = "button";
    btn.id = "bvwBrandBtn";
    btn.className = "btn-chip";
    btn.textContent = "🎨 Brand kit";
    btn.title = "Your name, colours and logo on every video and template.";
    btn.addEventListener("click", open);
    group.insertBefore(btn, group.firstChild);
  }

  global.BelvoidBrandKitWeb = {
    open,
    close,
    get kit() {
      return kit;
    },
    get logoImage() {
      return logoImage;
    },
    save,
    normalize,
    fieldDefaults,
    logoBox,
    drawLogo,
    applyToVideo,
    fileToLogo
  };
  loadLogo();
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", addButton);
  else addButton();
})(typeof window !== "undefined" ? window : globalThis);
