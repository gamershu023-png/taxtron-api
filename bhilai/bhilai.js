/* ============================================================================
   Taxtron Bhilai — Hidden Admin Template, Theme & Asset Studio Controller
   Strictly restricted to ADMIN_UID: VxlPIeqMleUaw0cXuFM9TBbuhqt2
   ============================================================================ */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const ADMIN_UID = "VxlPIeqMleUaw0cXuFM9TBbuhqt2";
const API_BASE = "https://project-0wxuy.vercel.app/api";

const firebaseConfig = {
  apiKey: "AIzaSyAi0b3zJoFQBt_9izjsbJTLvQh3ZQoOpuI",
  authDomain: "taxtron-ai.firebaseapp.com",
  projectId: "taxtron-ai",
  storageBucket: "taxtron-ai.firebasestorage.app",
  messagingSenderId: "1009675616284",
  appId: "1:1009675616284:web:27c8e67f2107d9a4255fd9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

const EDL = window.TaxtronEDL;
const Motion = window.TaxtronMotion;

const SAFE_OVERLAYS = [
  "brand_pr_badge",
  "callout_2d",
  "card_3d",
  "plate_3d",
  "number_counter",
  "headline_wall",
  "glass_card"
];

const state = {
  user: null,
  isAdmin: false,
  templates: [],
  music: [],
  libraryFilter: "all",
  editorSource: "admin-bhilai",
  previewTime: 1.2,
  isPreviewPlaying: true,
  lastTs: 0,
  rafId: null,
  unsubTemplates: null,
  unsubMusic: null
};

const dom = {
  gateSignIn: document.getElementById("gateSignIn"),
  gateDenied: document.getElementById("gateDenied"),
  gateError: document.getElementById("gateError"),
  deniedUidPill: document.getElementById("deniedUidPill"),
  adminSignInBtn: document.getElementById("adminSignInBtn"),
  deniedSignOutBtn: document.getElementById("deniedSignOutBtn"),
  adminApp: document.getElementById("adminApp"),
  adminAvatar: document.getElementById("adminAvatar"),
  adminEmailLabel: document.getElementById("adminEmailLabel"),
  adminSignOutBtn: document.getElementById("adminSignOutBtn"),
  adminStatusBanner: document.getElementById("adminStatusBanner"),
  tplCountBadge: document.getElementById("tplCountBadge"),
  musicCountBadge: document.getElementById("musicCountBadge"),

  topicInput: document.getElementById("topicInput"),
  modelTierSelect: document.getElementById("modelTierSelect"),
  categoryHintSelect: document.getElementById("categoryHintSelect"),
  styleNotesInput: document.getElementById("styleNotesInput"),
  generateTemplateBtn: document.getElementById("generateTemplateBtn"),
  resetEditorBtn: document.getElementById("resetEditorBtn"),

  editorSourceBadge: document.getElementById("editorSourceBadge"),
  tplNameInput: document.getElementById("tplNameInput"),
  tplIdInput: document.getElementById("tplIdInput"),
  tplCategoryInput: document.getElementById("tplCategoryInput"),
  tplStatusInput: document.getElementById("tplStatusInput"),
  tplZoomPolicyInput: document.getElementById("tplZoomPolicyInput"),
  tplTagsInput: document.getElementById("tplTagsInput"),
  tplPrimaryColor: document.getElementById("tplPrimaryColor"),
  tplSecondaryColor: document.getElementById("tplSecondaryColor"),
  tplCapTheme: document.getElementById("tplCapTheme"),
  tplCapY: document.getElementById("tplCapY"),
  tplCapScale: document.getElementById("tplCapScale"),
  tplMusicMood: document.getElementById("tplMusicMood"),
  overlayCheckboxes: document.getElementById("overlayCheckboxes"),
  tplOverlayTitle: document.getElementById("tplOverlayTitle"),
  tplOverlaySub: document.getElementById("tplOverlaySub"),
  tplBrandCornerCheck: document.getElementById("tplBrandCornerCheck"),
  tplPromptInput: document.getElementById("tplPromptInput"),
  saveTemplateBtn: document.getElementById("saveTemplateBtn"),
  copyJsonBtn: document.getElementById("copyJsonBtn"),

  previewCanvas: document.getElementById("templatePreviewCanvas"),
  previewPlayBtn: document.getElementById("previewPlayBtn"),
  previewScrub: document.getElementById("previewScrub"),
  previewTimeLabel: document.getElementById("previewTimeLabel"),
  safetyStatusPill: document.getElementById("safetyStatusPill"),
  jsonPreviewBox: document.getElementById("jsonPreviewBox"),

  libraryFilterBar: document.getElementById("libraryFilterBar"),
  templatesLibraryList: document.getElementById("templatesLibraryList"),

  musicTitleInput: document.getElementById("musicTitleInput"),
  musicMoodInput: document.getElementById("musicMoodInput"),
  musicBpmInput: document.getElementById("musicBpmInput"),
  musicUrlInput: document.getElementById("musicUrlInput"),
  musicTagsInput: document.getElementById("musicTagsInput"),
  saveMusicBtn: document.getElementById("saveMusicBtn"),
  musicLibraryList: document.getElementById("musicLibraryList")
};

const previewCtx = dom.previewCanvas.getContext("2d", { alpha: false });

function esc(str) {
  return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function slugify(str) {
  return String(str || "custom-template")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || `tpl-${Date.now().toString(36)}`;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function showBanner(msg, isError) {
  dom.adminStatusBanner.textContent = msg;
  dom.adminStatusBanner.classList.toggle("error", Boolean(isError));
  dom.adminStatusBanner.classList.remove("hidden");
  clearTimeout(showBanner._timer);
  showBanner._timer = setTimeout(() => {
    dom.adminStatusBanner.classList.add("hidden");
  }, 5500);
}

/* ----------------------------------------------------------------------------
   Read / Write Form <-> Validated Template JSON
   ---------------------------------------------------------------------------- */
function readEditorTemplate() {
  const checkedOverlays = Array.from(
    dom.overlayCheckboxes.querySelectorAll('input[type="checkbox"]:checked')
  )
    .map((el) => el.value)
    .filter((v) => SAFE_OVERLAYS.includes(v));

  if (checkedOverlays.length === 0) {
    checkedOverlays.push("callout_2d");
  }

  const moodRaw = dom.tplMusicMood.value.trim();
  const moodParts = moodRaw.split("•");
  const moodName = (moodParts[0] || "modern-clean").trim();
  const bpmMatch = moodRaw.match(/(\d{2,3})\s*-\s*(\d{2,3})/);
  const bpmMin = bpmMatch ? clamp(Number(bpmMatch[1]), 55, 170) : 100;
  const bpmMax = bpmMatch ? clamp(Number(bpmMatch[2]), bpmMin, 190) : 126;

  const yPct = Math.round(clamp(Number(dom.tplCapY.value) || 76, 20, 88));
  const scale = Math.round(clamp(Number(dom.tplCapScale.value) || 1.0, 0.75, 1.35) * 100) / 100;
  const theme = dom.tplCapTheme.value || "kinetic_pop";
  const category = dom.tplCategoryInput.value || "2d";

  return {
    id: slugify(dom.tplIdInput.value || dom.tplNameInput.value),
    name: dom.tplNameInput.value.trim() || "Untitled Studio Template",
    category,
    description: `${dom.tplNameInput.value.trim() || "Custom"} (${category}) — transparent 2D/3D studio preset.`,
    tags: dom.tplTagsInput.value
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
      .slice(0, 10),
    palette: {
      primary: dom.tplPrimaryColor.value || "#38d6c4",
      secondary: dom.tplSecondaryColor.value || "#f5a524",
      surface: "#0b1426",
      text: "#eef4fc"
    },
    captionStyle: {
      theme,
      yPct,
      scale,
      depth3d: theme === "depth_3d",
      uppercase: true
    },
    motionPreset: {
      preferredOverlays: checkedOverlays.slice(0, 3),
      zoomPolicy: dom.tplZoomPolicyInput.value || "rhythmic",
      showBrandCorner: Boolean(dom.tplBrandCornerCheck.checked),
      cornerLabel: (dom.tplNameInput.value.trim() || "TAXTRON").slice(0, 26),
      defaultOverlayTitle: dom.tplOverlayTitle.value.trim() || "KEY HIGHLIGHT",
      defaultOverlaySubtitle: dom.tplOverlaySub.value.trim() || "Taxtron AI Studio",
      allowFullscreen: false
    },
    pacingRule: {
      avgCutSec: category === "vlog" ? 4.0 : 2.8,
      cutStyle: category === "vlog" ? "Conversational Rhythm" : "Snappy Hook + Speech Cuts",
      introHookSec: 2.4
    },
    musicMood: {
      mood: moodName,
      bpmMin,
      bpmMax,
      energy: category === "vlog" ? "low" : "high"
    },
    prompt: dom.tplPromptInput.value.trim(),
    source: state.editorSource || "admin-bhilai",
    status: dom.tplStatusInput.value === "draft" ? "draft" : "active"
  };
}

function populateEditorForm(tpl) {
  if (!tpl || typeof tpl !== "object") return;
  state.editorSource = tpl.source || "admin-bhilai";
  dom.editorSourceBadge.textContent = state.editorSource;
  dom.editorSourceBadge.className = `badge ${state.editorSource === "auto-director" ? "gold" : "teal"}`;

  dom.tplNameInput.value = tpl.name || "";
  dom.tplIdInput.value = tpl.id || slugify(tpl.name);
  dom.tplCategoryInput.value = tpl.category || "2d";
  dom.tplStatusInput.value = tpl.status === "draft" ? "draft" : "active";
  dom.tplZoomPolicyInput.value = tpl.motionPreset?.zoomPolicy || "rhythmic";
  dom.tplTagsInput.value = Array.isArray(tpl.tags) ? tpl.tags.join(", ") : "";
  dom.tplPrimaryColor.value = tpl.palette?.primary || "#38d6c4";
  dom.tplSecondaryColor.value = tpl.palette?.secondary || "#f5a524";
  dom.tplCapTheme.value = tpl.captionStyle?.theme || "kinetic_pop";
  dom.tplCapY.value = String(clamp(Number(tpl.captionStyle?.yPct) || 76, 20, 88));
  dom.tplCapScale.value = String(clamp(Number(tpl.captionStyle?.scale) || 1.0, 0.75, 1.35));

  const moodObj = tpl.musicMood || {};
  dom.tplMusicMood.value = `${moodObj.mood || "modern-clean"} • ${moodObj.bpmMin || 100}-${moodObj.bpmMax || 125} BPM`;

  const pref = Array.isArray(tpl.motionPreset?.preferredOverlays) ? tpl.motionPreset.preferredOverlays : ["callout_2d"];
  dom.overlayCheckboxes.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.checked = pref.includes(cb.value);
  });

  dom.tplOverlayTitle.value = tpl.motionPreset?.defaultOverlayTitle || tpl.name || "KEY HIGHLIGHT";
  dom.tplOverlaySub.value = tpl.motionPreset?.defaultOverlaySubtitle || "Taxtron AI Studio";
  dom.tplBrandCornerCheck.checked = Boolean(tpl.motionPreset?.showBrandCorner);
  dom.tplPromptInput.value = tpl.prompt || "";

  syncJsonAndPreview();
}

/* ----------------------------------------------------------------------------
   Live 9:16 Mini-Canvas Preview using exact TaxtronMotion Compositor
   ---------------------------------------------------------------------------- */
const sampleClips = [
  { clipId: "sample_1", fileName: "hook.mp4", durationSec: 3.0, isDemo: true, demoTheme: 0, demoLabel: "SCENE 01 • HOOK" },
  { clipId: "sample_2", fileName: "detail.mp4", durationSec: 3.0, isDemo: true, demoTheme: 1, demoLabel: "SCENE 02 • VALUE" },
  { clipId: "sample_3", fileName: "cta.mp4", durationSec: 3.0, isDemo: true, demoTheme: 2, demoLabel: "SCENE 03 • FINISH" }
];
const sampleClipsMap = new Map(sampleClips.map((c) => [c.clipId, c]));

let cachedPreviewEdl = null;
let cachedPreviewCapOpts = { theme: "kinetic_pop", yPct: 76, scale: 1.0 };

function syncJsonAndPreview() {
  const tpl = readEditorTemplate();
  dom.jsonPreviewBox.value = JSON.stringify(tpl, null, 2);

  const pref = tpl.motionPreset.preferredOverlays;
  const ov1Type = pref[0] || "brand_pr_badge";
  const ov2Type = pref[1] || pref[0] || "number_counter";
  const ov3Type = pref[2] || pref[0] || "glass_card";

  const rawPreviewEdl = {
    projectTitle: tpl.name,
    stylePreset: tpl.name,
    templateId: tpl.motionPreset.showBrandCorner ? "brand" : tpl.category,
    brandCornerTag: tpl.motionPreset.showBrandCorner ? tpl.motionPreset.cornerLabel : "",
    cuts: [
      { clipId: "sample_1", startSec: 0, endSec: 3.0, zoomPunch: true },
      { clipId: "sample_2", startSec: 0, endSec: 3.0, zoomPunch: tpl.motionPreset.zoomPolicy !== "conversational" },
      { clipId: "sample_3", startSec: 0, endSec: 3.0, zoomPunch: true }
    ],
    captions: [
      {
        startSec: 0.15,
        endSec: 2.85,
        words: [
          { text: "STOP", startSec: 0.15, endSec: 0.85, highlight: true },
          { text: "AND", startSec: 0.85, endSec: 1.45, highlight: false },
          { text: "WATCH", startSec: 1.45, endSec: 2.15, highlight: false },
          { text: "THIS", startSec: 2.15, endSec: 2.85, highlight: true }
        ]
      },
      {
        startSec: 3.1,
        endSec: 5.85,
        words: [
          { text: "REAL", startSec: 3.1, endSec: 3.85, highlight: false },
          { text: "₹50,000+", startSec: 3.85, endSec: 4.85, highlight: true },
          { text: "VALUE", startSec: 4.85, endSec: 5.85, highlight: true }
        ]
      },
      {
        startSec: 6.1,
        endSec: 8.85,
        words: [
          { text: "READY", startSec: 6.1, endSec: 6.9, highlight: true },
          { text: "IN", startSec: 6.9, endSec: 7.5, highlight: false },
          { text: "ONE", startSec: 7.5, endSec: 8.15, highlight: false },
          { text: "CLICK", startSec: 8.15, endSec: 8.85, highlight: true }
        ]
      }
    ],
    overlays: [
      {
        type: ov1Type,
        startSec: 0.2,
        endSec: 2.8,
        title: tpl.motionPreset.defaultOverlayTitle,
        subtitle: tpl.motionPreset.defaultOverlaySubtitle,
        fromValue: 0,
        toValue: 100,
        prefix: "",
        suffix: "%",
        bullets: ["Transparent card design", "Video visible underneath", "Synced to speech"],
        accentColor: tpl.palette.primary
      },
      {
        type: ov2Type,
        startSec: 3.2,
        endSec: 5.8,
        title: "VALUE LIFT",
        subtitle: tpl.name,
        fromValue: 0,
        toValue: 50000,
        prefix: "₹",
        suffix: "+",
        bullets: ["Hook in first 2s", "Clean 2D/3D typography", "WhatsApp H.264 MP4"],
        accentColor: tpl.palette.secondary
      },
      {
        type: ov3Type,
        startSec: 6.2,
        endSec: 8.8,
        title: "KEY TAKEAWAYS",
        subtitle: "Taxtron Bhilai Preset",
        fromValue: 0,
        toValue: 350,
        prefix: "+",
        suffix: "%",
        bullets: ["Zero opaque full-screen boxes", "Safe caption margins", "Instant Firestore sync"],
        accentColor: tpl.palette.primary
      }
    ]
  };

  const cross = EDL.runEveryTurnCrossCheck({
    turnType: "template_switch",
    rawEdl: rawPreviewEdl,
    clipsMap: sampleClipsMap,
    captionOptions: tpl.captionStyle,
    ensureFullCoverage: true
  });

  cachedPreviewEdl = cross.edl;
  cachedPreviewCapOpts = cross.captionOptions;

  dom.safetyStatusPill.textContent = cross.ok
    ? `✓ Compositor Safe: Video-first, ${pref.join(", ")}, Y=${cross.captionOptions.yPct}% (${cross.captionOptions.theme})`
    : `⚠ Check warning: ${cross.warnings[0] || "Review bounds"}`;

  drawPreviewFrame();
}

function drawPreviewFrame() {
  if (!cachedPreviewEdl || !Motion) return;
  Motion.renderCompositeFrame(previewCtx, {
    canvasW: dom.previewCanvas.width,
    canvasH: dom.previewCanvas.height,
    edl: cachedPreviewEdl,
    editedTime: state.previewTime,
    clipsMap: sampleClipsMap,
    getVideoElement: () => null,
    showCaptions: true,
    showOverlays: true,
    aspectRatio: "9:16",
    captionOptions: cachedPreviewCapOpts
  });
  dom.previewScrub.value = String(state.previewTime.toFixed(2));
  dom.previewTimeLabel.textContent = `${state.previewTime.toFixed(1)}s`;
}

function previewTick(ts) {
  if (state.isPreviewPlaying && state.isAdmin) {
    if (state.lastTs) {
      const dt = Math.min(0.1, (ts - state.lastTs) / 1000);
      state.previewTime = (state.previewTime + dt) % 9.0;
      drawPreviewFrame();
    }
    state.lastTs = ts;
  } else {
    state.lastTs = ts;
  }
  state.rafId = requestAnimationFrame(previewTick);
}

/* ----------------------------------------------------------------------------
   AI Topic-to-Template Generator Call
   ---------------------------------------------------------------------------- */
async function generateTemplateFromTopic() {
  if (!state.isAdmin || !state.user) return;
  const topic = dom.topicInput.value.trim();
  if (topic.length < 3) {
    showBanner("Please enter a topic or niche first (e.g. Car Detailing Brand PR).", true);
    dom.topicInput.focus();
    return;
  }

  dom.generateTemplateBtn.disabled = true;
  dom.generateTemplateBtn.textContent = "Generating with Gemini...";
  try {
    const idToken = await state.user.getIdToken();
    const res = await fetch(`${API_BASE}/generate-template`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`
      },
      body: JSON.stringify({
        topic,
        categoryHint: dom.categoryHintSelect.value,
        modelTier: dom.modelTierSelect.value,
        styleNotes: dom.styleNotesInput.value.trim(),
        adminUid: state.user.uid
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.template) {
      throw new Error(data.error || `Template generation failed (HTTP ${res.status}).`);
    }

    populateEditorForm(data.template);
    showBanner(`Generated "${data.template.name}" using ${data.model}. Preview live on right & click Save to publish!`);
  } catch (err) {
    console.error("[Bhilai Generator]", err);
    showBanner(err.message || "Failed to generate template.", true);
  } finally {
    dom.generateTemplateBtn.disabled = false;
    dom.generateTemplateBtn.textContent = "✦ Generate Template with AI";
  }
}

/* ----------------------------------------------------------------------------
   Firestore Subscriptions & CRUD (Admin UID Enforced)
   ---------------------------------------------------------------------------- */
function assertAdminWrite() {
  if (!state.user || state.user.uid !== ADMIN_UID) {
    throw new Error("Write blocked: Admin UID required.");
  }
}

async function saveCurrentTemplate() {
  try {
    assertAdminWrite();
    const tpl = readEditorTemplate();
    dom.saveTemplateBtn.disabled = true;
    await setDoc(
      doc(db, "edit_templates", tpl.id),
      {
        ...tpl,
        updatedBy: state.user.uid,
        updatedAt: serverTimestamp(),
        createdAt: serverTimestamp()
      },
      { merge: true }
    );
    showBanner(`Saved template "${tpl.name}" (edit_templates/${tpl.id}) to Firestore — now live on /edit!`);
  } catch (err) {
    console.error("[Bhilai Save Template]", err);
    showBanner(err.message || "Could not save template to Firestore.", true);
  } finally {
    dom.saveTemplateBtn.disabled = false;
  }
}

function renderTemplatesLibrary() {
  dom.tplCountBadge.textContent = String(state.templates.length);
  const filtered = state.templates.filter((t) => {
    if (state.libraryFilter === "admin") return t.source !== "auto-director";
    if (state.libraryFilter === "auto-director") return t.source === "auto-director";
    if (state.libraryFilter === "draft") return t.status === "draft";
    return true;
  });

  if (filtered.length === 0) {
    dom.templatesLibraryList.innerHTML = `<p class="sub-hint">No templates in this filter yet. Generate one in Tab 1 or run Auto-Edit on /edit!</p>`;
    return;
  }

  dom.templatesLibraryList.innerHTML = filtered
    .map((t) => {
      const isAuto = t.source === "auto-director";
      const isDraft = t.status === "draft";
      const overlays = Array.isArray(t.motionPreset?.preferredOverlays) ? t.motionPreset.preferredOverlays.join(", ") : "callout_2d";
      return `
        <article class="lib-item">
          <div class="lib-top">
            <div>
              <div class="lib-title">${esc(t.name)}</div>
              <div style="font-family:var(--mono);font-size:10.5px;color:var(--text-dim);">${esc(t.id)} • ${esc(t.category || "2d")}</div>
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;">
              <span class="badge ${isAuto ? "gold" : "teal"}">${esc(t.source || "admin-bhilai")}</span>
              ${isDraft ? '<span class="badge dim">DRAFT</span>' : '<span class="badge teal">LIVE</span>'}
            </div>
          </div>
          <div class="swatch-row">
            <span class="swatch" style="background:${esc(t.palette?.primary || "#38d6c4")}"></span>
            <span class="swatch" style="background:${esc(t.palette?.secondary || "#f5a524")}"></span>
            <span>${esc(t.captionStyle?.theme || "kinetic_pop")} • ${esc(overlays)}</span>
          </div>
          <p class="sub-hint">${esc((t.tags || []).join(", ") || t.description || "")}</p>
          <div class="lib-actions">
            <button type="button" class="btn btn-sm btn-primary" data-load-tpl="${esc(t.id)}">Preview &amp; Edit</button>
            <button type="button" class="btn btn-sm" data-toggle-tpl="${esc(t.id)}">${isDraft ? "Approve Live" : "Set Draft"}</button>
            <button type="button" class="btn btn-sm btn-danger" data-del-tpl="${esc(t.id)}">Delete</button>
          </div>
        </article>
      `;
    })
    .join("");
}

async function saveMusicTrack() {
  try {
    assertAdminWrite();
    const title = dom.musicTitleInput.value.trim();
    const audioUrl = dom.musicUrlInput.value.trim();
    if (!title || !/^https:\/\//i.test(audioUrl)) {
      showBanner("Please enter a track title and valid HTTPS direct audio URL.", true);
      return;
    }

    const id = slugify(title);
    dom.saveMusicBtn.disabled = true;
    await setDoc(
      doc(db, "edit_music", id),
      {
        id,
        title,
        mood: dom.musicMoodInput.value.trim() || "modern-clean",
        bpm: clamp(Number(dom.musicBpmInput.value) || 115, 50, 200),
        tags: dom.musicTagsInput.value
          .split(",")
          .map((s) => s.trim().toLowerCase())
          .filter(Boolean)
          .slice(0, 8),
        audioUrl,
        active: true,
        updatedBy: state.user.uid,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );

    dom.musicTitleInput.value = "";
    dom.musicUrlInput.value = "";
    showBanner(`Saved music track "${title}" to Firestore edit_music/${id}!`);
  } catch (err) {
    console.error("[Bhilai Save Music]", err);
    showBanner(err.message || "Could not save music track.", true);
  } finally {
    dom.saveMusicBtn.disabled = false;
  }
}

function renderMusicLibrary() {
  dom.musicCountBadge.textContent = String(state.music.length);
  if (state.music.length === 0) {
    dom.musicLibraryList.innerHTML = `<p class="sub-hint">No music tracks saved yet. Add royalty-free MP3/WAV URLs above.</p>`;
    return;
  }

  dom.musicLibraryList.innerHTML = state.music
    .map((m) => `
      <article class="lib-item">
        <div class="lib-top">
          <div>
            <div class="lib-title">${esc(m.title)}</div>
            <div style="font-family:var(--mono);font-size:10.5px;color:var(--text-dim);">${esc(m.mood || "clean")} • ${esc(m.bpm || 110)} BPM</div>
          </div>
          <span class="badge ${m.active !== false ? "teal" : "dim"}">${m.active !== false ? "ACTIVE" : "MUTED"}</span>
        </div>
        <audio class="audio-preview" controls preload="none" src="${esc(m.audioUrl)}"></audio>
        <p class="sub-hint">${esc((m.tags || []).join(", "))}</p>
        <div class="lib-actions">
          <button type="button" class="btn btn-sm" data-toggle-music="${esc(m.id)}">${m.active !== false ? "Disable" : "Enable"}</button>
          <button type="button" class="btn btn-sm btn-danger" data-del-music="${esc(m.id)}">Delete</button>
        </div>
      </article>
    `)
    .join("");
}

function subscribeAdminCollections() {
  if (state.unsubTemplates) state.unsubTemplates();
  if (state.unsubMusic) state.unsubMusic();

  state.unsubTemplates = onSnapshot(
    collection(db, "edit_templates"),
    (snap) => {
      const list = [];
      snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
      list.sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
      state.templates = list;
      renderTemplatesLibrary();
    },
    (err) => {
      console.error("[Bhilai edit_templates]", err);
      dom.templatesLibraryList.innerHTML = `<p class="sub-hint" style="color:#fca5a5;">Firestore read error: ${esc(err.message)}</p>`;
    }
  );

  state.unsubMusic = onSnapshot(
    collection(db, "edit_music"),
    (snap) => {
      const list = [];
      snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
      list.sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
      state.music = list;
      renderMusicLibrary();
    },
    (err) => {
      console.error("[Bhilai edit_music]", err);
      dom.musicLibraryList.innerHTML = `<p class="sub-hint" style="color:#fca5a5;">Firestore read error: ${esc(err.message)}</p>`;
    }
  );
}

/* ----------------------------------------------------------------------------
   Auth Gate Lifecycle
   ---------------------------------------------------------------------------- */
onAuthStateChanged(auth, (user) => {
  state.user = user || null;
  state.isAdmin = Boolean(user && user.uid === ADMIN_UID);

  if (!user) {
    dom.gateSignIn.classList.remove("hidden");
    dom.gateDenied.classList.add("hidden");
    dom.adminApp.classList.add("hidden");
    return;
  }

  if (!state.isAdmin) {
    dom.gateSignIn.classList.add("hidden");
    dom.gateDenied.classList.remove("hidden");
    dom.adminApp.classList.add("hidden");
    dom.deniedUidPill.textContent = `Signed in UID: ${user.uid}`;
    return;
  }

  dom.gateSignIn.classList.add("hidden");
  dom.gateDenied.classList.add("hidden");
  dom.adminApp.classList.remove("hidden");
  dom.adminAvatar.src = user.photoURL || "/∫.png";
  dom.adminEmailLabel.textContent = user.email || user.displayName || "Admin";

  subscribeAdminCollections();
  syncJsonAndPreview();
  if (!state.rafId) {
    state.rafId = requestAnimationFrame(previewTick);
  }
});

/* ----------------------------------------------------------------------------
   Event Wiring
   ---------------------------------------------------------------------------- */
dom.adminSignInBtn.addEventListener("click", async () => {
  dom.gateError.textContent = "";
  dom.adminSignInBtn.disabled = true;
  try {
    await signInWithPopup(auth, provider);
  } catch (err) {
    dom.gateError.textContent = err.message || "Sign-in failed.";
  } finally {
    dom.adminSignInBtn.disabled = false;
  }
});

const doSignOut = () => signOut(auth);
dom.deniedSignOutBtn.addEventListener("click", doSignOut);
dom.adminSignOutBtn.addEventListener("click", doSignOut);

// View Tabs
document.querySelectorAll("[data-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const view = btn.dataset.view;
    document.querySelectorAll("[data-view]").forEach((b) => b.classList.toggle("active", b === btn));
    ["generator", "templates", "music"].forEach((v) => {
      const el = document.getElementById(`view-${v}`);
      if (el) el.classList.toggle("hidden", v !== view);
    });
  });
});

// Topic Presets
document.querySelectorAll("[data-topic-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    dom.topicInput.value = btn.dataset.topicPreset;
    dom.topicInput.focus();
  });
});

dom.generateTemplateBtn.addEventListener("click", generateTemplateFromTopic);
dom.saveTemplateBtn.addEventListener("click", saveCurrentTemplate);
dom.saveMusicBtn.addEventListener("click", saveMusicTrack);

dom.resetEditorBtn.addEventListener("click", () => {
  populateEditorForm({
    id: "custom-studio-template",
    name: "New Studio Template",
    category: "2d",
    tags: ["creator", "viral"],
    palette: { primary: "#38d6c4", secondary: "#f5a524", surface: "#0b1426", text: "#eef4fc" },
    captionStyle: { theme: "kinetic_pop", yPct: 76, scale: 1.0, depth3d: false, uppercase: true },
    motionPreset: {
      preferredOverlays: ["callout_2d", "headline_wall"],
      zoomPolicy: "rhythmic",
      showBrandCorner: false,
      defaultOverlayTitle: "NEW TEMPLATE",
      defaultOverlaySubtitle: "Taxtron AI Studio"
    },
    musicMood: { mood: "modern-clean", bpmMin: 105, bpmMax: 125, energy: "medium" },
    prompt: "Create a crisp speech-synced edit spanning 100% of the timeline with transparent 2D/3D overlays.",
    source: "admin-bhilai",
    status: "active"
  });
});

dom.copyJsonBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(dom.jsonPreviewBox.value);
    showBanner("Template JSON copied to clipboard.");
  } catch {
    showBanner("Copy failed — select and copy directly from the JSON box.", true);
  }
});

// Live preview update on every editor input
[
  dom.tplNameInput,
  dom.tplIdInput,
  dom.tplCategoryInput,
  dom.tplStatusInput,
  dom.tplZoomPolicyInput,
  dom.tplTagsInput,
  dom.tplPrimaryColor,
  dom.tplSecondaryColor,
  dom.tplCapTheme,
  dom.tplCapY,
  dom.tplCapScale,
  dom.tplMusicMood,
  dom.tplOverlayTitle,
  dom.tplOverlaySub,
  dom.tplBrandCornerCheck,
  dom.tplPromptInput,
  dom.overlayCheckboxes
].forEach((el) => {
  if (!el) return;
  el.addEventListener("input", syncJsonAndPreview);
  el.addEventListener("change", syncJsonAndPreview);
});

dom.previewPlayBtn.addEventListener("click", () => {
  state.isPreviewPlaying = !state.isPreviewPlaying;
  dom.previewPlayBtn.textContent = state.isPreviewPlaying ? "⏸ Pause" : "▶ Play";
});

dom.previewScrub.addEventListener("input", () => {
  state.isPreviewPlaying = false;
  dom.previewPlayBtn.textContent = "▶ Play";
  state.previewTime = Number(dom.previewScrub.value) || 0;
  drawPreviewFrame();
});

// Library filter tabs
dom.libraryFilterBar.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-filter]");
  if (!btn) return;
  state.libraryFilter = btn.dataset.filter;
  dom.libraryFilterBar.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("active", b === btn));
  renderTemplatesLibrary();
});

// Template Library actions
dom.templatesLibraryList.addEventListener("click", async (e) => {
  const loadBtn = e.target.closest("[data-load-tpl]");
  if (loadBtn) {
    const found = state.templates.find((t) => t.id === loadBtn.dataset.loadTpl);
    if (found) {
      populateEditorForm(found);
      document.querySelector('[data-view="generator"]').click();
      showBanner(`Loaded "${found.name}" into Live Preview & Quick-Tweak editor.`);
    }
    return;
  }

  const toggleBtn = e.target.closest("[data-toggle-tpl]");
  if (toggleBtn) {
    try {
      assertAdminWrite();
      const found = state.templates.find((t) => t.id === toggleBtn.dataset.toggleTpl);
      if (!found) return;
      const nextStatus = found.status === "draft" ? "active" : "draft";
      await setDoc(doc(db, "edit_templates", found.id), { status: nextStatus, updatedAt: serverTimestamp() }, { merge: true });
      showBanner(`Template "${found.name}" set to ${nextStatus}.`);
    } catch (err) {
      showBanner(err.message, true);
    }
    return;
  }

  const delBtn = e.target.closest("[data-del-tpl]");
  if (delBtn) {
    try {
      assertAdminWrite();
      const id = delBtn.dataset.delTpl;
      if (!confirm(`Delete template "${id}" from Firestore?`)) return;
      await deleteDoc(doc(db, "edit_templates", id));
      showBanner(`Deleted template "${id}".`);
    } catch (err) {
      showBanner(err.message, true);
    }
  }
});

// Music Library actions
dom.musicLibraryList.addEventListener("click", async (e) => {
  const toggleBtn = e.target.closest("[data-toggle-music]");
  if (toggleBtn) {
    try {
      assertAdminWrite();
      const found = state.music.find((m) => m.id === toggleBtn.dataset.toggleMusic);
      if (!found) return;
      await setDoc(doc(db, "edit_music", found.id), { active: found.active === false, updatedAt: serverTimestamp() }, { merge: true });
      showBanner(`Updated music track "${found.title}".`);
    } catch (err) {
      showBanner(err.message, true);
    }
    return;
  }

  const delBtn = e.target.closest("[data-del-music]");
  if (delBtn) {
    try {
      assertAdminWrite();
      const id = delBtn.dataset.delMusic;
      if (!confirm(`Delete music track "${id}" from Firestore?`)) return;
      await deleteDoc(doc(db, "edit_music", id));
      showBanner(`Deleted music track "${id}".`);
    } catch (err) {
      showBanner(err.message, true);
    }
  }
});
