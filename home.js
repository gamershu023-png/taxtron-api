/* ============================================================================
   Taxtron.in — Home Page Controller
   - IntersectionObserver staggered card reveal (honors prefers-reduced-motion)
   - Firebase v10.12.5 Google Auth + Firestore live user credits sync
   - Live top updates preview from Firestore `taxtron_updates`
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

initRevealAnimations();
initFirebaseHome();
