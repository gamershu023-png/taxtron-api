/* Belvoid home page controller (2026 redesign)
   - Header state, mobile menu, scroll reveals
   - Download links that always point at the newest Windows installer on GitHub Releases
   - Release notes from /desktop/version.json
   - Google sign-in + wallet credits (Firebase, loaded lazily so the page never waits on it)
   The Sri Yantra canvas lives in /assets/home/sri-yantra.js. */

const REPO = "gamershu023-png/taxtron-api";
const FIREBASE_VERSION = "10.12.5";
const firebaseConfig = {
  apiKey: "AIzaSyAi0b3zJoFQBt_9izjsbJTLvQh3ZQoOpuI",
  authDomain: "taxtron-ai.firebaseapp.com",
  projectId: "taxtron-ai",
  storageBucket: "taxtron-ai.firebasestorage.app",
  messagingSenderId: "1009675616284",
  appId: "1:1009675616284:web:27c8e67f2107d9a4255fd9"
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- 1. Header + menu ---------- */
function initHeader() {
  const header = $("#siteHeader");
  const toggle = $("#menuToggle");
  const nav = $("#siteNav");
  if (!header) return;

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (!toggle || !nav) return;
  const setOpen = (open) => {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(!header.classList.contains("menu-open")));
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("menu-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 900px)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}

/* ---------- 2. Scroll reveals ---------- */
function initReveals() {
  const nodes = $$(".reveal");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!nodes.length || reduced || typeof IntersectionObserver !== "function") {
    nodes.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  nodes.forEach((el) => io.observe(el));
}

/* ---------- 3. FAQ deep link (#verify opens its answer) ---------- */
function initFaqLinks() {
  const openFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (el && el.tagName === "DETAILS") el.open = true;
  };
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
}

/* ---------- 4. Latest installer ---------- */
function formatMB(bytes) {
  const mb = bytes / (1024 * 1024);
  return `${Math.round(mb)} MB`;
}

async function initDownloads() {
  let release;
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!res.ok) return;
    release = await res.json();
  } catch {
    return; // keep the static links
  }
  const assets = Array.isArray(release.assets) ? release.assets : [];
  const exe = assets.find((a) => /x64-setup\.exe$/i.test(a.name)) || assets.find((a) => /\.exe$/i.test(a.name));
  if (!exe || !exe.browser_download_url) return;

  $$(".js-download").forEach((a) => {
    a.href = exe.browser_download_url;
  });

  const version = String(release.tag_name || "").replace(/^v/i, "");
  if (version) {
    $$(".js-version-full").forEach((el) => (el.textContent = version));
    $$(".js-version").forEach((el) => (el.textContent = version.split(".").slice(0, 2).join(".")));
  }
  if (exe.size) $$(".js-size").forEach((el) => (el.textContent = formatMB(exe.size)));

  $$(".js-hash-cmd").forEach((el) => {
    el.textContent = `Get-FileHash ".\\${exe.name}" -Algorithm SHA256`;
  });
  $$(".js-file").forEach((el) => (el.textContent = exe.name));
  const digest = typeof exe.digest === "string" ? exe.digest.replace(/^sha256:/i, "") : "";
  if (/^[a-f0-9]{64}$/i.test(digest)) {
    $$(".js-sha-hex").forEach((el) => (el.textContent = digest.toUpperCase()));
  }
  if (/^[a-f0-9]{64}$/i.test(digest)) {
    $$(".js-sha").forEach((el) => {
      el.textContent = "";
      const code = document.createElement("code");
      code.textContent = digest.toUpperCase();
      el.append("this SHA-256: ", code);
    });
  }
}

/* ---------- 5. Release notes ---------- */
async function initReleaseNotes() {
  try {
    const res = await fetch("/desktop/version.json", { cache: "no-cache" });
    if (!res.ok) return;
    const m = await res.json();
    const list = $("#releaseHighlights");
    if (list && Array.isArray(m.highlights) && m.highlights.length) {
      list.replaceChildren(
        ...m.highlights.slice(0, 12).map((text) => {
          const li = document.createElement("li");
          li.textContent = String(text);
          return li;
        })
      );
    }
    if (m.title) $$(".js-title").forEach((el) => (el.textContent = m.title));
    if (m.releaseDate) {
      const d = new Date(`${m.releaseDate}T12:00:00`);
      if (!Number.isNaN(d.getTime())) {
        const nice = d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
        $$(".js-date").forEach((el) => (el.textContent = `Released ${nice}.`));
      }
    }
  } catch {
    // static notes stay
  }
}

/* ---------- 6. Google sign-in + wallet ---------- */
async function initAccount() {
  const signInBtn = $("#homeSignInBtn");
  const chip = $("#homeAuthChip");
  const avatar = $("#homeAuthAvatar");
  const nameEl = $("#homeAuthName");
  const creditsEl = $("#homeAuthCredits");
  const signOutBtn = $("#homeSignOutBtn");
  if (!signInBtn || !chip) return;

  let fb;
  try {
    const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
    const [appMod, authMod, storeMod] = await Promise.all([
      import(`${base}/firebase-app.js`),
      import(`${base}/firebase-auth.js`),
      import(`${base}/firebase-firestore.js`)
    ]);
    fb = { ...appMod, ...authMod, ...storeMod };
  } catch (err) {
    console.warn("[Belvoid] Sign-in unavailable:", err && err.message);
    signInBtn.disabled = true;
    signInBtn.title = "Sign-in could not load. Check your connection or content blocker.";
    return;
  }

  const app = fb.initializeApp(firebaseConfig);
  const auth = fb.getAuth(app);
  const db = fb.getFirestore(app);
  const provider = new fb.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

  signInBtn.addEventListener("click", async () => {
    signInBtn.disabled = true;
    try {
      await fb.signInWithPopup(auth, provider);
    } catch (err) {
      if (err && err.code !== "auth/popup-closed-by-user" && err.code !== "auth/cancelled-popup-request") {
        console.warn("[Belvoid] Sign-in error:", err.message);
      }
    } finally {
      signInBtn.disabled = false;
    }
  });
  signOutBtn?.addEventListener("click", () => fb.signOut(auth).catch(() => {}));

  let unsubWallet = null;
  fb.onAuthStateChanged(auth, (user) => {
    if (unsubWallet) {
      unsubWallet();
      unsubWallet = null;
    }
    if (!user) {
      signInBtn.classList.remove("hidden");
      chip.classList.add("hidden");
      return;
    }
    signInBtn.classList.add("hidden");
    chip.classList.remove("hidden");
    if (avatar) avatar.src = user.photoURL || "/∫.png";
    if (nameEl) {
      const display = (user.displayName || user.email || "Account").trim();
      nameEl.textContent = display.split(" ")[0] || display;
      nameEl.title = user.email || display;
    }
    const render = (balance) => {
      if (creditsEl) creditsEl.textContent = `${balance} cr`;
    };
    render(30);
    unsubWallet = fb.onSnapshot(
      fb.doc(db, "users", user.uid, "wallet", "main"),
      (snap) => {
        const bal = snap.exists() ? Number((snap.data() || {}).balance) : 30;
        render(Number.isFinite(bal) ? Math.max(0, bal) : 30);
      },
      () => render(30)
    );
  });
}

/* ---------- 7. Copy buttons ---------- */
function initCopyButtons() {
  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copy);
      if (!target) return;
      const label = btn.textContent;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        btn.textContent = "Copied";
      } catch {
        btn.textContent = "Select and press Ctrl+C";
      }
      setTimeout(() => (btn.textContent = label), 1800);
    });
  });
}

/* ---------- boot ---------- */
initHeader();
initReveals();
initFaqLinks();
initCopyButtons();
window.__belvoidHomeReady = true;
initDownloads();
initReleaseNotes();
initAccount();
