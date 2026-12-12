/**
 * Belvoid Studio — Remove background panel (`desktop/bg-remove-panel.js`, 2.9.0)
 *
 * Green screen, blue screen or any solid-colour background: pick the clip, press Auto-detect
 * (reads the frame edges), fine-tune strength and edge softness while the preview updates live,
 * and choose what shows behind: the tracks below (put yourself on V2 over any video or photo),
 * a solid colour, or dark. Free: it runs on this PC (ffmpeg chromakey on export; the preview
 * uses the same maths). One Undo step.
 */

import { openModal } from "./belvoid-shell.js";
import { normalizeBgKey, guessKeyColor } from "./bg-key-core.js";

const CSS = `
.bv-bgr{display:flex;flex-direction:column;gap:10px;min-width:min(520px,86vw)}
.bv-bgr-row{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap}
.bv-bgr-row label{display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:#aab6cc}
.bv-bgr-row input[type=range]{width:180px}
.bv-bgr-note{font-size:11.5px;color:#8d9ab3;line-height:1.5}
.bv-bgr-status{font-size:12px;min-height:16px;color:#7ce3b3}
.bv-bgr-status.err{color:#ff8a8a}
.bv-bgr-swatch{width:26px;height:26px;border-radius:6px;border:1px solid #2f3b55;display:inline-block}
`;

function injectCss() {
  if (document.getElementById("bv-bgr-css")) return;
  const st = document.createElement("style");
  st.id = "bv-bgr-css";
  st.textContent = CSS;
  document.head.appendChild(st);
}

export function installBgRemove(host, registry) {
  injectCss();
  const { store, state, showToast } = host;

  function targetClip() {
    const sel = host.findSelectedItem?.();
    const item = sel?.item;
    if (item && store.edl.videoClips.some((c) => c.id === item.id)) return item;
    const t = state.playheadSec;
    const active = store.edl.videoClips
      .filter((c) => {
        const t0 = Number(c.timelineStartSec) || 0;
        const d = (c.endSec - c.startSec) / Math.max(0.25, Number(c.speed) || 1);
        return t >= t0 && t < t0 + d;
      })
      .sort((a, b) => String(b.track).localeCompare(String(a.track)));
    return active[0] || store.edl.videoClips[0] || null;
  }

  /** Read the clip's current frame into pixels for Auto-detect. */
  function framePixels(clip) {
    const el = state.mediaElements?.get?.(clip.mediaId) || null;
    const w = el?.videoWidth || el?.naturalWidth || 0;
    const h = el?.videoHeight || el?.naturalHeight || 0;
    if (!el || !w || !h) return null;
    const scale = Math.min(1, 320 / w);
    const cv = document.createElement("canvas");
    cv.width = Math.max(2, Math.round(w * scale));
    cv.height = Math.max(2, Math.round(h * scale));
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    try {
      ctx.drawImage(el, 0, 0, cv.width, cv.height);
      return { data: ctx.getImageData(0, 0, cv.width, cv.height).data, width: cv.width, height: cv.height };
    } catch {
      return null;
    }
  }

  function open() {
    const clip = targetClip();
    if (!clip) {
      showToast("Add a video or photo to the timeline first, then select it.", "error");
      return null;
    }
    const original = clip.bgKey ? { ...clip.bgKey } : null;
    let key = normalizeBgKey(original) || normalizeBgKey({ mode: "green" });
    const overlay = clip.track !== "V1";
    const dlg = openModal({
      title: "Remove background",
      subtitle: `${host.escapeHtml(clip.name || "Clip")} on ${clip.track} · green screen, blue screen or any plain background · free, runs on your PC`,
      bodyHtml: `
        <div class="bv-bgr">
          <div class="bv-bgr-row">
            <label>Background is
              <select id="bvBgrMode">
                <option value="green">Green screen</option>
                <option value="blue">Blue screen</option>
                <option value="color">Another plain colour</option>
              </select>
            </label>
            <label>Colour <input type="color" id="bvBgrColor" /></label>
            <button type="button" class="btn" id="bvBgrAuto">Auto-detect from this frame</button>
          </div>
          <div class="bv-bgr-row">
            <label>Strength <input type="range" id="bvBgrSim" min="0.05" max="0.6" step="0.01" /></label>
            <label>Soft edges <input type="range" id="bvBgrBlend" min="0" max="0.3" step="0.01" /></label>
          </div>
          <div class="bv-bgr-row">
            <label>Show behind
              <select id="bvBgrBack">
                <option value="none">${overlay ? "The track below (see-through)" : "Nothing (dark)"}</option>
                <option value="color">A solid colour</option>
                <option value="dark">Dark</option>
              </select>
            </label>
            <label>Backdrop colour <input type="color" id="bvBgrBackColor" /></label>
          </div>
          <div class="bv-bgr-note">${
            overlay
              ? "This clip is on an upper track, so whatever is on the tracks below shows through. Put a video, photo or template on V1 to place yourself in front of it."
              : "Tip: to put yourself in front of another video or photo, drag this clip to V2 and put the new background on V1."
          } Raise Strength if green edges stay; lower it if parts of you vanish.</div>
          <div class="bv-bgr-note">No green screen? <button type="button" class="btn" id="bvBgrPerson">Cut out the person with AI</button> (free, on this PC)</div>
          <div class="bv-bgr-status" id="bvBgrStatus"></div>
        </div>`,
      actions: [
        { label: "Cancel", onClick: () => { restore(); } },
        ...(original ? [{ label: "Turn off", kind: "danger", onClick: () => { commit(null); } }] : []),
        { label: "Apply", kind: "primary", onClick: () => { commit(key); } }
      ],
      onClose: () => { if (!done) restore(); }
    });
    const q = (s) => dlg.body.querySelector(s);
    let done = false;
    const live = () => store.edl.videoClips.find((c) => c.id === clip.id);
    const preview = () => {
      const c = live();
      if (c) c.bgKey = { ...key };
      host.renderPreviewNow?.();
    };
    function restore() {
      if (done) return;
      done = true;
      const c = live();
      if (c) {
        if (original) c.bgKey = original;
        else delete c.bgKey;
      }
      host.renderPreviewNow?.();
    }
    function commit(next) {
      if (done) return;
      done = true;
      const c = live();
      if (c) {
        if (original) c.bgKey = original;
        else delete c.bgKey;
      }
      store.commit(
        (edl) => {
          const t = edl.videoClips.find((x) => x.id === clip.id);
          if (!t) return;
          if (next) t.bgKey = { ...next };
          else delete t.bgKey;
          t.userLocked = true;
        },
        { reason: next ? "bg-key" : "bg-key-off", trackManualAction: "transformEdits" }
      );
      host.renderPreviewNow?.();
      host.renderTimeline?.();
      showToast(next ? `Background removed from ${clip.name}. It shows in the export too. Ctrl+Z undoes it.` : `Background removal is off for ${clip.name}.`);
    }
    const sync = () => {
      q("#bvBgrMode").value = key.mode;
      q("#bvBgrColor").value = key.color.toLowerCase();
      q("#bvBgrSim").value = String(key.similarity);
      q("#bvBgrBlend").value = String(key.blend);
      q("#bvBgrBack").value = key.backdrop;
      q("#bvBgrBackColor").value = key.backdropColor.toLowerCase();
      q("#bvBgrBackColor").disabled = key.backdrop !== "color";
    };
    const read = () => {
      key = normalizeBgKey({
        mode: q("#bvBgrMode").value,
        color: q("#bvBgrColor").value,
        similarity: q("#bvBgrSim").value,
        blend: q("#bvBgrBlend").value,
        backdrop: q("#bvBgrBack").value,
        backdropColor: q("#bvBgrBackColor").value
      });
      q("#bvBgrBackColor").disabled = key.backdrop !== "color";
      preview();
    };
    q("#bvBgrMode").addEventListener("change", () => {
      const mode = q("#bvBgrMode").value;
      if (mode !== "color") q("#bvBgrColor").value = normalizeBgKey({ mode }).color.toLowerCase();
      read();
    });
    ["#bvBgrColor", "#bvBgrSim", "#bvBgrBlend", "#bvBgrBack", "#bvBgrBackColor"].forEach((s) => q(s).addEventListener("input", read));
    q("#bvBgrAuto").addEventListener("click", () => {
      const px = framePixels(clip);
      const st = q("#bvBgrStatus");
      const g = px ? guessKeyColor(px.data, px.width, px.height) : null;
      if (!g) {
        st.textContent = "Couldn't find one plain background colour at the edges of this frame. Pick the colour yourself.";
        st.className = "bv-bgr-status err";
        return;
      }
      key = normalizeBgKey({ ...key, mode: g.mode, color: g.color });
      sync();
      preview();
      st.textContent = `Found a ${g.mode === "color" ? "plain" : g.mode} background (${g.color}).`;
      st.className = "bv-bgr-status";
    });
    q("#bvBgrPerson")?.addEventListener("click", () => {
      restore();
      dlg.close();
      host.personCutout?.open();
    });
    sync();
    preview();
    return dlg;
  }

  registry.register({
    id: "ai.bgRemove",
    title: "Remove background (green screen)…",
    group: "AI",
    run: () => open(),
    keywords: "background remover chroma key green screen blue screen cut out isolate subject transparent"
  });
  const api = { open };
  if (window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.bgRemove = api;
  return api;
}
