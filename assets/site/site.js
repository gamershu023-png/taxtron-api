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
    // Same-origin and never rate limited: the version and the one-line "new in" first; GitHub's
    // release (section 4) then fills the exact installer link, size and checksum.
    const v = String(m.latestVersion || "");
    if (/^\d+\.\d+\.\d+$/.test(v)) {
      $$(".js-version-full").forEach((el) => (el.textContent = v));
      $$(".js-version").forEach((el) => (el.textContent = v.split(".").slice(0, 2).join(".")));
    }
    if (m.tagline) $$(".js-tagline").forEach((el) => (el.textContent = String(m.tagline).slice(0, 90)));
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
let accountPromise = null;
/** Load Firebase once; resolves to { fb, auth, db, provider } or null when it cannot load. */
function loadAccount() {
  if (accountPromise) return accountPromise;
  accountPromise = (async () => {
    try {
      const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
      const [appMod, authMod, storeMod] = await Promise.all([
        import(`${base}/firebase-app.js`),
        import(`${base}/firebase-auth.js`),
        import(`${base}/firebase-firestore.js`)
      ]);
      const fb = { ...appMod, ...authMod, ...storeMod };
      const app = fb.initializeApp(firebaseConfig);
      const auth = fb.getAuth(app);
      const db = fb.getFirestore(app);
      const provider = new fb.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      return { fb, auth, db, provider };
    } catch (err) {
      console.warn("[Belvoid] Sign-in unavailable:", err && err.message);
      return null;
    }
  })();
  return accountPromise;
}

async function initAccount() {
  const signInBtn = $("#homeSignInBtn");
  const chip = $("#homeAuthChip");
  const avatar = $("#homeAuthAvatar");
  const nameEl = $("#homeAuthName");
  const creditsEl = $("#homeAuthCredits");
  const signOutBtn = $("#homeSignOutBtn");
  if (!signInBtn || !chip) return;

  const acct = await loadAccount();
  if (!acct) {
    signInBtn.disabled = true;
    signInBtn.title = "Sign-in could not load. Check your connection or content blocker.";
    return;
  }
  const { fb, auth, db, provider } = acct;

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
    if (avatar) avatar.src = user.photoURL || "/assets/site/belvoid-mark-56.png";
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

/* ---------- 6b. Buy credit packs (Razorpay) ----------
   The server fixes the price and the buyer when it creates the order, checks the
   payment signature and asks Razorpay for the payment before it adds credits.
   A webhook adds them too, so closing the tab after paying never loses credits. */
const PACK_NAMES = {
  starter_200: "Starter (200 credits)",
  creator_550: "Creator (550 credits)",
  studio_pro_1800: "Studio Pro (1,800 credits)",
  agency_5200: "Agency (5,200 credits)",
  ai_3m_150: "Belvoid AI at cost (3 months)",
  own_ai_3m_200: "Your own AI (3 months)",
  lifetime_1500: "Belvoid Lifetime",
  own_ai_upgrade_50: "Upgrade to Your own AI",
  ai_autopay_129: "Belvoid AI at cost (1-year auto-pay)",
  own_ai_autopay_150: "Your own AI (1-year auto-pay)",
  ai_balance_usd_2: "US$2 AI balance",
  ai_balance_usd_5: "US$5 AI balance",
  ai_balance_usd_10: "US$10 AI balance",
  ai_balance_usd_20: "US$20 AI balance",
  ai_balance_100: "₹100 AI balance",
  ai_balance_250: "₹250 AI balance",
  ai_balance_500: "₹500 AI balance",
  ai_balance_1000: "₹1,000 AI balance"
};
const PLAN_IDS = ["ai_3m_150", "own_ai_3m_200", "lifetime_1500", "own_ai_upgrade_50", "ai_autopay_129", "own_ai_autopay_150"];
const AUTOPAY_IDS = ["ai_autopay_129", "own_ai_autopay_150"];
const fmtDate = (iso) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
// Links from older apps and pages: the one-time unlocks became 3-month plans in 2.16.0.
const OLD_PLAN_IDS = { ai_unlock_150: "ai_3m_150", own_ai_200: "own_ai_3m_200", byok_pass_3m: "own_ai_3m_200", ai_unlock: "ai_3m_150", own_ai: "own_ai_3m_200", lifetime: "lifetime_1500" };
const CREDIT_PACK_IDS = ["starter_200", "creator_550", "studio_pro_1800", "agency_5200"];
let checkoutScript = null;
function loadRazorpayCheckout() {
  if (window.Razorpay) return Promise.resolve();
  if (checkoutScript) return checkoutScript;
  checkoutScript = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      checkoutScript = null;
      reject(new Error("Razorpay checkout could not load. Turn off any ad blocker for this page and try again."));
    };
    document.head.appendChild(s);
  });
  return checkoutScript;
}

async function postJson(path, body, token) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

function initCreditPacks() {
  const buttons = $$("[data-buy-pack]");
  const status = $("#packStatus");
  if (!buttons.length) return;
  const say = (msg, kind = "") => {
    if (!status) return;
    status.textContent = msg;
    status.classList.toggle("is-error", kind === "error");
    status.classList.toggle("is-ok", kind === "ok");
  };
  loadAccount(); // warm up so the sign-in popup opens straight from the click

  // Arriving from the desktop app: /pricing/?buy=own_ai_3m_200#plans
  let wanted = new URLSearchParams(location.search).get("buy");
  if (wanted && OLD_PLAN_IDS[wanted]) wanted = OLD_PLAN_IDS[wanted];
  if (wanted && wanted.startsWith("ai_balance") && document.documentElement.dataset.currency === "USD" && !wanted.startsWith("ai_balance_usd")) wanted = "ai_balance_usd_5";
  const wantedBtn = wanted && buttons.find((b) => b.dataset.buyPack === wanted);
  if (wanted && PLAN_IDS.includes(wanted)) {
    (wantedBtn || $("#plans"))?.scrollIntoView({ block: "center" });
    wantedBtn?.focus({ preventScroll: true });
    say("Buy with the same Google account you use in Belvoid Studio, then press \"I paid, check again\" in AI & costs.");
  } else if (wanted && wanted.startsWith("ai_balance")) {
    $("#ai-balance")?.scrollIntoView({ block: "center" });
    (wantedBtn || buttons[0]).focus({ preventScroll: true });
    say("Pick an amount. It shows up in Belvoid Studio's AI & costs right away when you use the same Google account.");
  } else if (wanted && CREDIT_PACK_IDS.includes(wanted) && !wantedBtn) {
    $("#plans")?.scrollIntoView({ block: "center" });
    say("Credit packs are replaced by real AI prices. Your credits keep working; for more AI, unlock a plan below.");
  } else if (wanted) {
    $("#buy-credits")?.scrollIntoView({ block: "center" });
    (wantedBtn || buttons[0]).focus({ preventScroll: true });
    say("Pick a pack. Credits you buy here show up in Belvoid Studio right away when you use the same Google account.");
  }

  let busy = false;
  const setBusy = (on) => {
    busy = on;
    buttons.forEach((b) => (b.disabled = on));
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (busy) return;
      const packId = btn.dataset.buyPack;
      const packName = PACK_NAMES[packId] || packId;
      setBusy(true);
      try {
        const acct = await loadAccount();
        if (!acct) throw new Error("Sign-in could not load. Check your connection or content blocker.");
        const { fb, auth, provider } = acct;
        let user = auth.currentUser;
        if (!user) {
          say("Sign in with Google so the credits go to your wallet.");
          try {
            user = (await fb.signInWithPopup(auth, provider)).user;
          } catch (err) {
            if (err && (err.code === "auth/popup-closed-by-user" || err.code === "auth/cancelled-popup-request")) {
              say("Sign-in was closed. You were not charged.");
              return;
            }
            throw new Error("Google sign-in did not finish. Allow pop-ups for this site and try again.");
          }
        }

        say(`Starting checkout for ${packName}...`);
        // The server may turn plan 2 into the cheaper upgrade for people already on plan 1, and
        // picks INR or USD (India always pays INR).
        const token = await user.getIdToken();
        const currency = document.documentElement.dataset.currency === "USD" ? "USD" : "INR";
        const [order] = await Promise.all([
          postJson("/api/create-export-order", { packId, currency }, token),
          loadRazorpayCheckout()
        ]);
        if (!order.ok) {
          if (order.data.code === "AUTOPAY_SWITCH") {
            const sw = buttons.find((b) => b.dataset.buyPack === order.data.switchTo);
            sw?.scrollIntoView({ block: "center" });
            sw?.focus({ preventScroll: true });
          }
          throw new Error(order.data.error || `Could not start checkout (HTTP ${order.status}).`);
        }
        const isAutopay = order.data.kind === "ai_autopay";

        const paid = await new Promise((resolve, reject) => {
          let done = false;
          const rzp = new window.Razorpay({
            key: order.data.keyId,
            ...(isAutopay ? { subscription_id: order.data.subscriptionId } : { order_id: order.data.orderId, amount: order.data.amount, currency: order.data.currency || "INR" }),
            name: "Belvoid",
            description: order.data.label || packName,
            image: `${location.origin}/∫.png`,
            prefill: { name: user.displayName || "", email: user.email || "" },
            notes: { packId },
            theme: { color: "#d6aa5c" },
            handler: (resp) => {
              done = true;
              resolve(resp);
            },
            modal: {
              ondismiss: () => {
                if (!done) {
                  done = true;
                  resolve(null);
                }
              }
            }
          });
          rzp.on("payment.failed", (resp) => {
            // Razorpay keeps its window open so the buyer can retry another method; we only report it.
            say(`Payment failed: ${resp?.error?.description || "please try another method"}. You were not charged.`, "error");
          });
          try {
            rzp.open();
          } catch (err) {
            reject(err);
          }
        });

        if (!paid) {
          say("Checkout closed. You were not charged.");
          return;
        }

        say(PLAN_IDS.includes(packId) ? "Payment received. Unlocking..." : packId.startsWith("ai_balance") ? "Payment received. Adding to your AI balance..." : "Payment received. Adding credits to your wallet...");
        const fresh = await user.getIdToken();
        let verify = await postJson("/api/verify-export-payment", paid, fresh);
        if (!verify.ok && verify.status >= 500) {
          await new Promise((r) => setTimeout(r, 2000));
          verify = await postJson("/api/verify-export-payment", paid, fresh);
        }
        if (verify.ok && verify.data.verified && verify.data.kind === "ai_plan") {
          window.dispatchEvent(new Event("belvoid:plan-changed"));
          const name = verify.data.plan === "own_ai" ? "Your own AI" : "Belvoid AI at cost";
          const p = verify.data.pass || {};
          const ap = p.autopay || verify.data.autopay || {};
          const until = p.lifetime ? "for life" : p.expiresAt ? `until ${fmtDate(p.expiresAt)}${ap.on ? `, auto-pay on (next charge ${ap.nextChargeAt ? fmtDate(ap.nextChargeAt) : "in 3 months"}, ${ap.chargesLeft ?? 3} left; turn it off anytime on this page or in Studio)` : " (it will not renew by itself)"}` : "";
          say(`${verify.data.alreadyGranted ? "Already added" : "Done"}: ${p.lifetime && verify.data.packId === "lifetime_1500" ? "Belvoid Lifetime" : name}${until ? `, ${until}` : ""}. In Belvoid Studio open AI › AI & costs and press "I paid, check again".${verify.data.plan === "at_cost" || verify.data.plan === "own_ai" ? " Add AI balance below to run AI at cost." : ""} Payment ID ${paid.razorpay_payment_id}.`, "ok");
        } else if (verify.ok && verify.data.verified && verify.data.kind === "ai_balance") {
          const bal = Number(verify.data.aiBalanceInr);
          say(`${verify.data.alreadyCredited ? "Already added" : "Done"}: ${PACK_NAMES[verify.data.packId] || "AI balance"}.${Number.isFinite(bal) ? ` Your AI balance is ₹${bal.toLocaleString("en-IN", { maximumFractionDigits: 2 })}.` : ""} Payment ID ${paid.razorpay_payment_id}.`, "ok");
        } else if (verify.ok && verify.data.verified && verify.data.kind === "byok_pass") {
          const end = verify.data.pass?.expiresAt ? new Date(verify.data.pass.expiresAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
          say(`${verify.data.alreadyGranted ? "Already added" : "Done"}: Your own AI pass${end ? `, active until ${end}` : ""}. In Belvoid Studio open Copilot › Your own AI and connect OpenRouter, Claude or Gemini. Payment ID ${paid.razorpay_payment_id}.`, "ok");
        } else if (verify.ok && verify.data.verified) {
          const bal = Number(verify.data.balance);
          say(
            `${verify.data.alreadyCredited ? "Already added" : "Done"}: ${packName}${verify.data.ultraUnlocked ? ", Ultra unlocked" : ""}. ` +
              (Number.isFinite(bal) ? `Your balance is ${bal.toLocaleString("en-IN")} credits. ` : "") +
              `Payment ID ${paid.razorpay_payment_id}.`,
            "ok"
          );
        } else {
          say(
            `${verify.data.error || "We could not confirm the payment yet."} If money left your account, the credits are added automatically within a few minutes. Payment ID ${paid.razorpay_payment_id}.`,
            "error"
          );
        }
      } catch (err) {
        say((err && err.message) || "Checkout could not start. Please try again.", "error");
      } finally {
        setBusy(false);
      }
    });
  });
}


/* ---------- 6c. Auto-pay: show it and turn it off (pricing page) ----------
   Asks the server (/api/autopay) so the site shows exactly what Studio and Razorpay know. */
function initAutopayBox() {
  const box = $("#autopayBox");
  const line = $("#autopayLine");
  const off = $("#autopayOff");
  if (!box || !line || !off) return;
  let user = null;
  let confirming = false;
  const show = (d) => {
    const ap = d?.autopay || {};
    const pass = d?.pass || {};
    if (!ap.on && !(ap.status === "halted" || ap.endedReason === "payment_failed")) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    line.classList.toggle("is-warn", Boolean(ap.failing || !ap.on));
    const name = ap.plan === "own_ai" ? "Your own AI" : "Belvoid AI at cost";
    if (!ap.on) {
      line.textContent = `Auto-pay for ${name} stopped because a payment failed. Your plan runs until ${pass.expiresAt ? fmtDate(pass.expiresAt) : "its end date"}; start auto-pay again or buy 3 months when you are ready.`;
      off.hidden = true;
      return;
    }
    off.hidden = false;
    const money = ap.currency === "USD" ? `$${(Number(ap.amount) / 100).toFixed(2)}` : `₹${(Number(ap.amount) / 100).toLocaleString("en-IN")}`;
    line.textContent = ap.failing
      ? `Auto-pay for ${name}: the last charge failed and Razorpay is retrying. Check your UPI app or card. Your plan runs until ${pass.expiresAt ? fmtDate(pass.expiresAt) : "its end date"}.`
      : `Auto-pay is on for ${name}: ${money} ${ap.nextChargeAt ? `on ${fmtDate(ap.nextChargeAt)}` : "every 3 months"}, ${ap.chargesLeft} of ${ap.totalCount} payments left in this year. Your plan runs until ${pass.expiresAt ? fmtDate(pass.expiresAt) : "the end of the paid months"}.`;
  };
  const call = async (op) => {
    if (!user) return null;
    const r = await postJson("/api/autopay", { op }, await user.getIdToken());
    if (!r.ok) throw new Error(r.data.error || `Auto-pay could not be reached (HTTP ${r.status}).`);
    return r.data;
  };
  const refresh = () => call("status").then(show).catch(() => (box.hidden = true));
  window.addEventListener("belvoid:plan-changed", refresh);
  off.addEventListener("click", async () => {
    if (!confirming) {
      confirming = true;
      off.textContent = "Yes, turn off auto-pay";
      setTimeout(() => {
        confirming = false;
        off.textContent = "Turn off auto-pay";
      }, 6000);
      return;
    }
    confirming = false;
    off.disabled = true;
    try {
      const d = await call("cancel");
      show(d);
      const st = $("#packStatus");
      if (st) {
        st.textContent = d?.message || "Auto-pay is off. Nothing more will be charged.";
        st.classList.add("is-ok");
        st.classList.remove("is-error");
      }
    } catch (err) {
      line.textContent = err.message;
      line.classList.add("is-warn");
    } finally {
      off.disabled = false;
      off.textContent = "Turn off auto-pay";
    }
  });
  loadAccount().then((acct) => {
    if (!acct) return;
    acct.fb.onAuthStateChanged(acct.auth, (u) => {
      user = u;
      if (!u) box.hidden = true;
      else refresh();
    });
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
initCreditPacks();
initAutopayBox();

/* Shared Firebase loader for page tools (/your-data). */
window.belvoidLoadAccount = loadAccount;
