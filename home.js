/* ============================================================================
   Taxtron.in — Home Page Controller
   - Interactive Sri Yantra sacred geometry centerpiece
   - IntersectionObserver staggered card reveal (honors prefers-reduced-motion)
   - Firebase v10.12.5 Google Auth + Firestore live user credits sync
   - Live top updates preview from Firestore `taxtron_updates`
   - Micro-interactive Bento card cursor spotlight
   ============================================================================ */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { mountSriYantra } from "./sri-yantra-engine.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import {
  getFirestore,
  doc,
  collection,
  query,
  orderBy,
  limit,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAi0b3zJoFQBt_9izjsbJTLvQh3ZQoOpuI",
  authDomain: "taxtron-ai.firebaseapp.com",
  projectId: "taxtron-ai",
  storageBucket: "taxtron-ai.firebasestorage.app",
  messagingSenderId: "1009675616284",
  appId: "1:1009675616284:web:27c8e67f2107d9a4255fd9"
};

function esc(str) {
  return String(str == null ? "" : str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

/* ----------------------------------------------------------------------------
   1. Smooth Staggered Card Reveal via IntersectionObserver
   ---------------------------------------------------------------------------- */
function initRevealAnimations() {
  const nodes = document.querySelectorAll(".reveal");
  if (!nodes.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || typeof IntersectionObserver !== "function") {
    nodes.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  nodes.forEach((el) => observer.observe(el));
}

/* ----------------------------------------------------------------------------
   2. Firebase Google Sign-In, Live Credit Badge & Updates Preview
   ---------------------------------------------------------------------------- */
function initFirebaseHome() {
  const signInBtn = document.getElementById("homeSignInBtn");
  const authChip = document.getElementById("homeAuthChip");
  const authAvatar = document.getElementById("homeAuthAvatar");
  const authName = document.getElementById("homeAuthName");
  const authCredits = document.getElementById("homeAuthCredits");
  const signOutBtn = document.getElementById("homeSignOutBtn");
  const updatesList = document.getElementById("homeUpdatesList");

  let app;
  let auth;
  let db;
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (err) {
    console.warn("[Taxtron Home] Firebase initialization skipped:", err);
    return;
  }

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

  let unsubCredits = null;
  let unsubWallet = null;

  if (signInBtn) {
    signInBtn.addEventListener("click", async () => {
      signInBtn.disabled = true;
      try {
        await signInWithPopup(auth, provider);
      } catch (err) {
        if (err && err.code !== "auth/popup-closed-by-user" && err.code !== "auth/cancelled-popup-request") {
          console.warn("[Taxtron Home] Sign-in error:", err.message);
        }
      } finally {
        signInBtn.disabled = false;
      }
    });
  }

  if (signOutBtn) {
    signOutBtn.addEventListener("click", async () => {
      try {
        await signOut(auth);
      } catch (err) {
        console.warn("[Taxtron Home] Sign-out error:", err);
      }
    });
  }

  onAuthStateChanged(auth, (user) => {
    if (unsubCredits) {
      unsubCredits();
      unsubCredits = null;
    }
    if (unsubWallet) {
      unsubWallet();
      unsubWallet = null;
    }

    if (!user) {
      if (signInBtn) signInBtn.classList.remove("hidden");
      if (authChip) authChip.classList.add("hidden");
      return;
    }

    if (signInBtn) signInBtn.classList.add("hidden");
    if (authChip) authChip.classList.remove("hidden");
    if (authAvatar) authAvatar.src = user.photoURL || "/∫.png";
    if (authName) {
      const display = (user.displayName || user.email || "Creator").trim();
      authName.textContent = display.split(" ")[0] || display;
      authName.title = user.email || display;
    }

    let walletBalance = 30;
    let legacyHdCredits = 0;

    const renderCreditBadge = () => {
      if (!authCredits) return;
      authCredits.textContent = `${walletBalance} cr`;
      const parts = [`${walletBalance} Taxtron Studio AI credits (synced via wallet)`];
      if (legacyHdCredits > 0) {
        parts.push(`${legacyHdCredits} Web HD export credit${legacyHdCredits === 1 ? "" : "s"}`);
      }
      authCredits.title = parts.join(" • ");
    };

    renderCreditBadge();

    const walletRef = doc(db, "users", user.uid, "wallet", "main");
    unsubWallet = onSnapshot(
      walletRef,
      (snap) => {
        if (snap.exists()) {
          const wData = snap.data() || {};
          walletBalance = Number.isFinite(Number(wData.balance)) ? Math.max(0, Number(wData.balance)) : 30;
        } else {
          walletBalance = 30;
        }
        renderCreditBadge();
      },
      () => {
        renderCreditBadge();
      }
    );

    const userRef = doc(db, "users", user.uid);
    unsubCredits = onSnapshot(
      userRef,
      (snap) => {
        const data = snap.exists() ? snap.data() : null;
        legacyHdCredits = data ? Math.max(0, Number(data.videoExportCredits) || 0) : 0;
        renderCreditBadge();
      },
      () => {
        legacyHdCredits = 0;
        renderCreditBadge();
      }
    );
  });

  // Enhance Latest Updates bento card with live Firestore `taxtron_updates` if available
  if (updatesList) {
    try {
      const updatesQuery = query(collection(db, "taxtron_updates"), orderBy("createdAt", "desc"), limit(2));
      onSnapshot(
        updatesQuery,
        (snap) => {
          if (snap.empty) return;
          const liveItems = [];
          snap.forEach((docSnap) => {
            const d = docSnap.data() || {};
            if (!d.message) return;
            const dateStr =
              d.createdAt && typeof d.createdAt.toDate === "function"
                ? d.createdAt.toDate().toLocaleDateString("en-IN", { day: "numeric", month: "short" })
                : "Recent";
            liveItems.push(`
              <li class="update-mini-item">
                <div class="update-mini-top">
                  <span>${esc(d.category || "UPDATE")}</span>
                  <span class="update-mini-date">${esc(dateStr)}</span>
                </div>
                <span class="update-mini-text">${esc(d.message)}</span>
              </li>
            `);
          });
          if (liveItems.length > 0) {
            updatesList.innerHTML = liveItems.join("");
          }
        },
        () => {
          // Keep static highlights quietly if Firestore updates collection is unreachable
        }
      );
    } catch {
      // Keep static highlights quietly
    }
  }
}

/* ----------------------------------------------------------------------------
   3. Interactive 3D Perspective UI Stage (Taxtron Studio PC v1.1.0 Preview)
   ---------------------------------------------------------------------------- */
function initPerspectiveShowcase() {
  const wrap = document.getElementById("homePerspectiveShowcase");
  const stage = document.getElementById("homePerspectiveStage");
  if (!wrap || !stage) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const sceneBtns = Array.from(wrap.querySelectorAll("[data-home-scene]"));
  const scenePanels = Array.from(wrap.querySelectorAll("[data-scene-panel]"));
  const binItems = Array.from(wrap.querySelectorAll("[data-bin-scene]"));
  const playBtn = document.getElementById("homeStagePlayBtn");
  const counterEl = document.getElementById("homeStageSceneCounter");
  const timecodeEl = document.getElementById("homeStageTimecode");
  const playheadEl = document.getElementById("homePlayhead");
  const trimRangeEl = document.getElementById("homeTrimRange");
  const headingEl = document.getElementById("homeSceneHeading");
  const subEl = document.getElementById("homeSceneSub");
  const toastEl = document.getElementById("homeShortcutToast");

  const inspMode = document.getElementById("homeInspectorMode");
  const inspK1 = document.getElementById("homeInspK1");
  const inspV1 = document.getElementById("homeInspV1");
  const inspK2 = document.getElementById("homeInspK2");
  const inspV2 = document.getElementById("homeInspV2");
  const inspK3 = document.getElementById("homeInspK3");
  const inspV3 = document.getElementById("homeInspV3");
  const inspK4 = document.getElementById("homeInspK4");
  const inspV4 = document.getElementById("homeInspV4");

  const captionBox = document.getElementById("homeCaptionStageBox");
  const captionWords = Array.from(wrap.querySelectorAll("#homeCaptionLine .caption-word"));
  const captionPresetBtns = Array.from(wrap.querySelectorAll("[data-home-caption-preset]"));

  const deliverPctEl = document.getElementById("homeDeliverPct");
  const deliverMetaEl = document.getElementById("homeDeliverMeta");
  const deliverBarEl = document.getElementById("homeDeliverBar");

  const SCENES = [
    {
      id: "media",
      label: "01 / 06 · Media & Proxy",
      timecode: "00:00:04:12",
      playhead: "16%",
      rx: "11deg",
      ry: "-11deg",
      rz: "1.2deg",
      heading: "Media & Proxy — 4K Raw Ingest + Instant 540p Proxy",
      sub: "Drop multi-GB 4K camera footage directly from SSD with zero upload wait and automatic 0-credit proxy caching.",
      inspector: ["PROXY", "Source", "4K 60fps", "Proxy", "540p NVENC", "Audio", "16kHz Peaks", "Cost", "0 Credits"]
    },
    {
      id: "aicut",
      label: "02 / 06 · AI Cut & Transcript",
      timecode: "00:00:11:06",
      playhead: "31%",
      rx: "8deg",
      ry: "9deg",
      rz: "-1deg",
      heading: "AI Cut & Transcript — Silence Detection & Filler Removal",
      sub: "Automatically trims dead air and strikes through filler words, tightening a 04:18 take down to a punchy 02:34 cut.",
      inspector: ["AI CUT", "Dead Air", "-38 dB Cut", "Fillers", "9 Removed", "Saved", "-40% Time", "Engine", "Ultra DNA"]
    },
    {
      id: "timeline",
      label: "03 / 06 · Multi-Track Timeline",
      timecode: "00:00:14:18",
      playhead: "48%",
      rx: "13deg",
      ry: "-6deg",
      rz: "0.9deg",
      heading: "Multi-Track Timeline — V1–V6 / A1–A6 Magnetic Ripple",
      sub: "Edit with J/L audio overlap bridges, magnetic snapping, razor blade cuts, and a full 100-step undo history.",
      inspector: ["TIMELINE", "Tracks", "V1–V6 / A1–A6", "Overlap", "J/L Bridge", "Snap", "Magnetic ON", "History", "100 Steps"]
    },
    {
      id: "audio",
      label: "04 / 06 · Broadcast Audio (-14 LUFS)",
      timecode: "00:00:22:09",
      playhead: "62%",
      rx: "9deg",
      ry: "11deg",
      rz: "-1.2deg",
      heading: "Broadcast Audio (-14 LUFS) — Loudness & Voice Isolation",
      sub: "Hit YouTube & Reels -14 LUFS loudness targets automatically with Voice Isolation and -14 dB sidechain music ducking.",
      inspector: ["AUDIO", "Target", "-14.0 LUFS", "True Peak", "-1.0 dBTP", "Voice Iso", "-22 dB Floor", "Ducking", "A3 -14 dB"]
    },
    {
      id: "captions",
      label: "05 / 06 · Kinetic Captions",
      timecode: "00:00:29:15",
      playhead: "76%",
      rx: "7deg",
      ry: "-9deg",
      rz: "1.1deg",
      heading: "Kinetic Captions — Hormozi Bold & Minimal Neon (.ASS)",
      sub: "Switch live between high-retention word-pop presets burned natively via FFmpeg with English and Devanagari support.",
      inspector: ["CAPTIONS", "Format", "Burned .ASS", "Position", "yPct: 76%", "Word Pop", "Scale 1.10x", "Scripts", "EN + HI"]
    },
    {
      id: "deliver",
      label: "06 / 06 · GPU Deliver (NVENC)",
      timecode: "00:00:38:04",
      playhead: "89%",
      rx: "10deg",
      ry: "8deg",
      rz: "-0.8deg",
      heading: "GPU Deliver (NVENC) — 0-Credit Local 4K60 Exports",
      sub: "Auto-detects NVIDIA NVENC, AMD AMF, or Intel QSV with real-time render speed, percentage, and ETA telemetry.",
      inspector: ["DELIVER", "Encoder", "h264_nvenc", "Output", "4K 60fps", "Speed", "3.8x Live", "Credits", "0 Credits"]
    }
  ];

  let activeIdx = 0;
  let isPaused = prefersReduced;
  let isHovered = false;
  let autoTimer = null;
  let toastTimer = null;
  let deliverPct = 78.4;
  let activeWordIdx = 1;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 1700);
  };

  const updatePlayBtn = () => {
    if (!playBtn) return;
    playBtn.setAttribute("aria-pressed", isPaused ? "true" : "false");
    playBtn.innerHTML = isPaused
      ? '<span aria-hidden="true">▶</span><span>Paused</span>'
      : '<span aria-hidden="true">⏸</span><span>Auto</span>';
  };

  const applyScene = (idx) => {
    activeIdx = ((idx % SCENES.length) + SCENES.length) % SCENES.length;
    const sc = SCENES[activeIdx];

    stage.style.setProperty("--cam-rx", sc.rx);
    stage.style.setProperty("--cam-ry", sc.ry);
    stage.style.setProperty("--cam-rz", sc.rz);

    sceneBtns.forEach((btn) => {
      const match = btn.dataset.homeScene === sc.id;
      btn.classList.toggle("active", match);
      btn.setAttribute("aria-selected", match ? "true" : "false");
    });

    scenePanels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.scenePanel === sc.id);
    });

    binItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.binScene === sc.id);
    });

    if (counterEl) counterEl.textContent = sc.label;
    if (timecodeEl) timecodeEl.textContent = sc.timecode;
    if (playheadEl) playheadEl.style.left = sc.playhead;
    if (headingEl) headingEl.textContent = sc.heading;
    if (subEl) subEl.textContent = sc.sub;

    const [mode, k1, v1, k2, v2, k3, v3, k4, v4] = sc.inspector;
    if (inspMode) inspMode.textContent = mode;
    if (inspK1) inspK1.textContent = k1;
    if (inspV1) inspV1.textContent = v1;
    if (inspK2) inspK2.textContent = k2;
    if (inspV2) inspV2.textContent = v2;
    if (inspK3) inspK3.textContent = k3;
    if (inspV3) inspV3.textContent = v3;
    if (inspK4) inspK4.textContent = k4;
    if (inspV4) inspV4.textContent = v4;
  };

  sceneBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = SCENES.findIndex((s) => s.id === btn.dataset.homeScene);
      if (idx >= 0) {
        isPaused = true;
        updatePlayBtn();
        applyScene(idx);
      }
    });
  });

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      updatePlayBtn();
    });
  }

  // Interactive caption preset toggle (Hormozi Bold vs Minimal Neon)
  captionPresetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.dataset.homeCaptionPreset;
      if (!preset || !captionBox) return;
      captionBox.setAttribute("data-caption-preset", preset);
      captionPresetBtns.forEach((b) => b.classList.toggle("active", b === btn));
      showToast(preset === "hormozi" ? "Caption Preset: Hormozi Bold" : "Caption Preset: Minimal Neon");
    });
  });

  // Interactive shortcut buttons (J / K / L, I / O, Ctrl+Z)
  wrap.querySelectorAll("[data-home-shortcut]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.homeShortcut;
      btn.classList.add("is-flash");
      setTimeout(() => btn.classList.remove("is-flash"), 280);

      if (action === "j") {
        isPaused = true;
        updatePlayBtn();
        applyScene(activeIdx - 1);
        showToast("J · Shuttle Reverse → Prev Scene");
      } else if (action === "k") {
        isPaused = !isPaused;
        updatePlayBtn();
        showToast(isPaused ? "K · Playback Paused" : "K · Auto-Play Resumed");
      } else if (action === "l") {
        isPaused = true;
        updatePlayBtn();
        applyScene(activeIdx + 1);
        showToast("L · Shuttle Forward → Next Scene");
      } else if (action === "io") {
        if (trimRangeEl) {
          const on = trimRangeEl.classList.toggle("is-active");
          showToast(on ? "I / O · In-Out Range Marked (00:08–00:22)" : "I / O · Range Cleared");
        }
      } else if (action === "undo") {
        showToast("Ctrl+Z · Undo Razor Cut (History 99 / 100)");
      }
    });
  });

  // Pointer-driven subtle 3D tilt (respects prefers-reduced-motion)
  if (!prefersReduced) {
    let rafId = null;
    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;

    const tickTilt = () => {
      curRx += (targetRx - curRx) * 0.14;
      curRy += (targetRy - curRy) * 0.14;
      stage.style.setProperty("--tilt-rx", `${curRx.toFixed(2)}deg`);
      stage.style.setProperty("--tilt-ry", `${curRy.toFixed(2)}deg`);
      if (Math.abs(targetRx - curRx) > 0.03 || Math.abs(targetRy - curRy) > 0.03) {
        rafId = requestAnimationFrame(tickTilt);
      } else {
        rafId = null;
      }
    };

    stage.addEventListener("pointermove", (e) => {
      if (window.innerWidth < 768) return;
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRy = nx * 9;
      targetRx = -ny * 7;
      stage.classList.add("is-pointer-active");
      if (!rafId) rafId = requestAnimationFrame(tickTilt);
    });

    stage.addEventListener("pointerleave", () => {
      targetRx = 0;
      targetRy = 0;
      stage.classList.remove("is-pointer-active");
      if (!rafId) rafId = requestAnimationFrame(tickTilt);
    });
  }

  wrap.addEventListener("mouseenter", () => {
    isHovered = true;
  });
  wrap.addEventListener("mouseleave", () => {
    isHovered = false;
  });

  // Subtle live animations (caption word step + GPU deliver progress tick)
  if (!prefersReduced) {
    setInterval(() => {
      if (captionWords.length && SCENES[activeIdx].id === "captions") {
        activeWordIdx = (activeWordIdx + 1) % captionWords.length;
        captionWords.forEach((w, i) => w.classList.toggle("is-active", i === activeWordIdx));
      }
      if (SCENES[activeIdx].id === "deliver" && deliverPctEl && deliverBarEl && deliverMetaEl) {
        deliverPct = deliverPct >= 97.6 ? 64.2 : Number((deliverPct + 1.8).toFixed(1));
        const etaSec = Math.max(1, Math.round((100 - deliverPct) * 0.42));
        deliverPctEl.textContent = `${deliverPct.toFixed(1)}%`;
        deliverBarEl.style.width = `${deliverPct.toFixed(1)}%`;
        deliverMetaEl.textContent = `3.8x NVENC · ETA 00:${String(etaSec).padStart(2, "0")}`;
      }
    }, 850);

    autoTimer = setInterval(() => {
      if (!isPaused && !isHovered && !document.hidden) {
        applyScene(activeIdx + 1);
      }
    }, 5200);
  }

  updatePlayBtn();
  applyScene(0);
  return () => {
    if (autoTimer) clearInterval(autoTimer);
  };
}

/* ----------------------------------------------------------------------------
   4. Subtle Cursor Spotlight on Bento Cards (honors prefers-reduced-motion)
   ---------------------------------------------------------------------------- */
function initCardSpotlights() {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const cards = document.querySelectorAll(".bento-card");
  cards.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (window.innerWidth < 768) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x.toFixed(1)}px`);
      card.style.setProperty("--my", `${y.toFixed(1)}px`);
    });
  });
}

mountSriYantra("#homeSriYantraBackdrop", {
  preset: "hero",
  maxTiltDeg: 5,
  rotationDegPerSec: 0.08,
  enableScroll: true,
  enableTilt: true
});
initRevealAnimations();
initFirebaseHome();
initPerspectiveShowcase();
initCardSpotlights();
