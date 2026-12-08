/**
 * Taxtron Desktop NLE — Firebase Auth & Live Prepaid Credit Wallet (`desktop/firebase-wallet.js`)
 *
 * Connects to `taxtron-ai` Firebase Auth & Firestore `users/{uid}/wallet/main` when online.
 * Inside Tauri v2 WebView2, uses native system-browser handoff (`tauri-plugin-opener` + `127.0.0.1`
 * loopback callback -> `signInWithCredential` / `signInWithCustomToken`) so Google Sign-In never
 * fails with `auth/popup-blocked`. Also supports `signInWithRedirect` + `getRedirectResult`,
 * WebView2 long-polling Firestore transport, clean sign-in cancellation, and 30-credit signup fallback.
 * Gracefully degrades to offline mode so all local NLE editing & FFmpeg rendering work 100% offline.
 */

import {
  isTauriRuntime,
  startDesktopGoogleAuth,
  cancelDesktopGoogleAuth
} from "./tauri-bridge.js";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAi0b3zJoFQBt_9izjsbJTLvQh3ZQoOpuI",
  authDomain: "taxtron-ai.firebaseapp.com",
  projectId: "taxtron-ai",
  storageBucket: "taxtron-ai.firebasestorage.app",
  messagingSenderId: "1009675616284",
  appId: "1:1009675616284:web:27c8e67f2107d9a4255fd9"
};

export const AI_API_BASE = "https://taxtron.in/api";
export const DESKTOP_AUTH_HANDOFF_URL = "https://taxtron.in/studio/auth/";
export const FREE_SIGNUP_CREDITS = 30;
const DESKTOP_AUTH_TIMEOUT_MS = 125_000;

const POPUP_FALLBACK_CODES = new Set([
  "auth/popup-blocked",
  "auth/operation-not-supported-in-this-environment",
  "auth/cancelled-popup-request",
  "auth/unauthorized-domain"
]);

function createEmptyWallet() {
  return {
    balance: null,
    lifetimePurchased: 0,
    ultraUnlocked: false,
    styleProfile: {},
    isFallbackDefault: false,
    syncWarning: ""
  };
}

export class FirebaseWalletClient {
  constructor() {
    this.ready = false;
    this.offline = false;
    this.auth = null;
    this.db = null;
    this.googleProvider = null;
    this.sdk = null;
    this.user = null;
    this.signInPending = false;
    this.lastAuthError = "";
    this.wallet = createEmptyWallet();
    this.unsubWallet = null;
    this._walletUid = null;
    this._initPromise = null;
    this._authTimeoutId = null;
    this._signInGeneration = 0;
    this.listeners = new Set();

    if (typeof window !== "undefined") {
      window.addEventListener("online", () => {
        if (!this.ready) {
          this.offline = false;
          this.init().catch(() => {});
        } else {
          this.offline = false;
          if (this.user) this.attachWalletListener(true);
          this.emit();
        }
      });
      window.addEventListener("offline", () => {
        this.offline = true;
        this.emit();
      });
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    const snapshot = {
      ready: this.ready,
      offline: this.offline,
      signInPending: this.signInPending,
      lastAuthError: this.lastAuthError,
      user: this.user
        ? {
            uid: this.user.uid,
            email: this.user.email || "",
            displayName: this.user.displayName || "Creator",
            photoURL: this.user.photoURL || ""
          }
        : null,
      wallet: { ...this.wallet }
    };
    for (const fn of this.listeners) {
      try {
        fn(snapshot);
      } catch (err) {
        console.error("[FirebaseWallet] Listener error:", err);
      }
    }
  }

  async init() {
    if (this.ready && this.auth && this.db) return true;
    if (this._initPromise) return this._initPromise;

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      this.offline = true;
      this.ready = false;
      this.emit();
      return false;
    }

    this._initPromise = (async () => {
      try {
        const [appMod, authMod, fsMod] = await Promise.all([
          import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js"),
          import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js"),
          import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js")
        ]);

        const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FIREBASE_CONFIG);
        this.auth = authMod.getAuth(app);

        // Inside Tauri v2 WebView2 on Windows, Firestore WebChannel streaming can stall;
        // auto-detect long polling makes wallet sync reliable behind proxies and firewalls.
        try {
          if (typeof fsMod.initializeFirestore === "function") {
            this.db = fsMod.initializeFirestore(app, {
              experimentalAutoDetectLongPolling: true
            });
          } else {
            this.db = fsMod.getFirestore(app);
          }
        } catch {
          this.db = fsMod.getFirestore(app);
        }

        this.googleProvider = new authMod.GoogleAuthProvider();
        this.googleProvider.setCustomParameters({ prompt: "select_account" });
        this.sdk = { authMod, fsMod };
        this.ready = true;
        this.offline = false;

        if (typeof authMod.setPersistence === "function" && authMod.browserLocalPersistence) {
          try {
            await authMod.setPersistence(this.auth, authMod.browserLocalPersistence);
          } catch (persistErr) {
            console.warn("[FirebaseWallet] Persistence fallback:", persistErr?.message || persistErr);
          }
        }

        authMod.onAuthStateChanged(this.auth, (user) => {
          const prevUid = this.user?.uid || null;
          const nextUid = user?.uid || null;
          this.user = user || null;
          if (prevUid !== nextUid) {
            this.wallet = createEmptyWallet();
          }
          this.attachWalletListener();
          this.emit();
        });

        // Complete any pending signInWithRedirect flow (browser preview or redirect fallback)
        if (typeof authMod.getRedirectResult === "function") {
          authMod
            .getRedirectResult(this.auth)
            .then((res) => {
              if (res && res.user) {
                const changed = this.user?.uid !== res.user.uid;
                this.user = res.user;
                if (changed) this.wallet = createEmptyWallet();
                this.attachWalletListener();
                this.emit();
              }
            })
            .catch((redirErr) => {
              if (redirErr && redirErr.code !== "auth/null-user") {
                console.warn("[FirebaseWallet] Redirect result notice:", redirErr?.message || redirErr);
              }
            });
        }

        this.emit();
        return true;
      } catch (err) {
        console.warn("[FirebaseWallet] Running in offline mode:", err?.message || err);
        this.offline = true;
        this.ready = false;
        this.emit();
        return false;
      } finally {
        this._initPromise = null;
      }
    })();

    return this._initPromise;
  }

  _applyWalletDocData(data, { isFallbackDefault = false, syncWarning = "" } = {}) {
    if (data && typeof data === "object") {
      this.wallet = {
        balance: Number.isFinite(Number(data.balance)) ? Number(data.balance) : FREE_SIGNUP_CREDITS,
        lifetimePurchased: Number(data.lifetimePurchased) || 0,
        ultraUnlocked: Boolean(data.ultraUnlocked),
        styleProfile: data.styleProfile && typeof data.styleProfile === "object" ? data.styleProfile : {},
        isFallbackDefault,
        syncWarning
      };
    } else {
      // New users receive 30 free signup credits automatically on first server reservation
      this.wallet = {
        balance: FREE_SIGNUP_CREDITS,
        lifetimePurchased: 0,
        ultraUnlocked: false,
        styleProfile: {},
        isFallbackDefault: true,
        syncWarning
      };
    }
    this.emit();
  }

  attachWalletListener(force = false) {
    const uid = this.user?.uid || null;

    if (!uid || !this.db || !this.sdk) {
      if (this.unsubWallet) {
        try {
          this.unsubWallet();
        } catch {
          // Ignore unsubscribe errors
        }
        this.unsubWallet = null;
      }
      this._walletUid = null;
      this.wallet = createEmptyWallet();
      return;
    }

    if (!force && this._walletUid === uid && this.unsubWallet) {
      return;
    }

    if (this.unsubWallet) {
      try {
        this.unsubWallet();
      } catch {
        // Ignore unsubscribe errors
      }
      this.unsubWallet = null;
    }

    this._walletUid = uid;
    const { doc, onSnapshot, getDoc } = this.sdk.fsMod;
    const walletRef = doc(this.db, "users", uid, "wallet", "main");

    // Eagerly fetch once so UI reflects balance immediately even if snapshot stream takes a moment
    if (typeof getDoc === "function") {
      getDoc(walletRef)
        .then((snap) => {
          if (this._walletUid !== uid) return;
          if (snap.exists()) {
            this._applyWalletDocData(snap.data());
          } else {
            this._applyWalletDocData(null);
          }
        })
        .catch((err) => {
          if (this._walletUid !== uid) return;
          console.warn("[FirebaseWallet] Initial wallet read warning:", err?.message || err);
        });
    }

    this.unsubWallet = onSnapshot(
      walletRef,
      (snap) => {
        if (this._walletUid !== uid) return;
        if (snap.exists()) {
          this._applyWalletDocData(snap.data());
        } else {
          this._applyWalletDocData(null);
        }
      },
      (err) => {
        if (this._walletUid !== uid) return;
        const msg = err?.message || String(err || "Wallet sync warning");
        console.warn("[FirebaseWallet] Wallet snapshot warning:", msg);
        // Never leave a signed-in user stuck on "-- cr"; fall back to 30 free credits until next sync
        if (this.wallet.balance === null) {
          this._applyWalletDocData(null, { isFallbackDefault: true, syncWarning: msg });
        } else {
          this.wallet.syncWarning = msg;
          this.emit();
        }
      }
    );
  }

  _clearAuthTimeout() {
    if (this._authTimeoutId) {
      clearTimeout(this._authTimeoutId);
      this._authTimeoutId = null;
    }
  }

  clearAuthError() {
    if (this.lastAuthError) {
      this.lastAuthError = "";
      this.emit();
    }
  }

  setAuthError(message) {
    this.lastAuthError = String(message || "").trim();
    this.emit();
  }

  async refreshWallet() {
    const uid = this.user?.uid || null;
    if (!uid || !this.db || !this.sdk?.fsMod?.getDoc) return;
    try {
      const { doc, getDoc } = this.sdk.fsMod;
      const snap = await getDoc(doc(this.db, "users", uid, "wallet", "main"));
      if (this._walletUid !== uid) return;
      if (snap.exists()) {
        this._applyWalletDocData(snap.data());
      } else {
        this._applyWalletDocData(null);
      }
    } catch (err) {
      console.warn("[FirebaseWallet] Wallet refresh warning:", err?.message || err);
    }
  }

  async cancelSignIn() {
    this._signInGeneration += 1;
    this._clearAuthTimeout();
    const wasPending = this.signInPending;
    this.signInPending = false;
    this.lastAuthError = "";
    this.emit();
    if (isTauriRuntime()) {
      try {
        await cancelDesktopGoogleAuth();
      } catch (err) {
        console.warn("[FirebaseWallet] Cancel loopback auth warning:", err?.message || err);
      }
    }
    return wasPending;
  }

  async signInViaDesktopBrowser(gen) {
    const { GoogleAuthProvider, signInWithCredential, signInWithCustomToken } = this.sdk.authMod;

    const timeoutPromise = new Promise((_, reject) => {
      this._clearAuthTimeout();
      this._authTimeoutId = setTimeout(() => {
        cancelDesktopGoogleAuth().catch(() => {});
        reject(new Error("Browser sign-in timed out. Please click Sign In again."));
      }, DESKTOP_AUTH_TIMEOUT_MS);
    });

    let callbackData;
    try {
      callbackData = await Promise.race([
        startDesktopGoogleAuth(DESKTOP_AUTH_HANDOFF_URL),
        timeoutPromise
      ]);
    } finally {
      this._clearAuthTimeout();
    }

    if (gen !== this._signInGeneration) {
      throw new Error("Sign-in canceled.");
    }

    if (!callbackData || typeof callbackData !== "object") {
      throw new Error("Browser sign-in did not return an authentication credential.");
    }

    let userCred;
    if (callbackData.customToken && typeof signInWithCustomToken === "function") {
      userCred = await signInWithCustomToken(this.auth, callbackData.customToken);
    } else if (callbackData.idToken || callbackData.accessToken) {
      const googleCred = GoogleAuthProvider.credential(
        callbackData.idToken || null,
        callbackData.accessToken || null
      );
      userCred = await signInWithCredential(this.auth, googleCred);
    } else {
      throw new Error("No Google OAuth token received from browser sign-in.");
    }

    const prevUid = this.user?.uid || null;
    this.user = userCred.user;
    this.lastAuthError = "";
    if (prevUid !== this.user?.uid) {
      this.wallet = createEmptyWallet();
    }
    this.attachWalletListener(true);
    this.emit();
    return this.user;
  }

  async signIn({ preferRedirect = false } = {}) {
    if (!this.ready) await this.init();
    if (!this.auth || !this.sdk) {
      const msg = "Offline mode: connect to the internet to sign in to Taxtron Cloud AI (local editing & export still work offline).";
      this.lastAuthError = msg;
      this.emit();
      throw new Error(msg);
    }
    if (this.signInPending) {
      return null;
    }

    const { signInWithPopup, signInWithRedirect } = this.sdk.authMod;
    const myGen = ++this._signInGeneration;
    this.signInPending = true;
    this.lastAuthError = "";
    this.emit();

    try {
      // 1. Inside Tauri v2 Desktop WebView2: always use system browser handoff + 127.0.0.1 loopback
      //    so Google Sign-In never hits `auth/popup-blocked` or WebView `disallowed_useragent`.
      if (isTauriRuntime()) {
        try {
          return await this.signInViaDesktopBrowser(myGen);
        } catch (desktopErr) {
          const msg = String(desktopErr?.message || desktopErr || "");
          const missingCommand = /command\s+start_desktop_google_auth\s+not\s+found/i.test(msg);
          if (!missingCommand) {
            if (!/canceled|superseded/i.test(msg)) {
              this.lastAuthError = msg;
            }
            throw desktopErr;
          }
          // Legacy Tauri binary fallback: avoid signInWithPopup and use redirect cleanly
          await signInWithRedirect(this.auth, this.googleProvider);
          return null;
        }
      }

      // 2. Standard web browser preview: prefer popup with automatic signInWithRedirect fallback
      if (preferRedirect) {
        await signInWithRedirect(this.auth, this.googleProvider);
        return null;
      }

      try {
        const cred = await signInWithPopup(this.auth, this.googleProvider);
        const prevUid = this.user?.uid || null;
        this.user = cred.user;
        this.lastAuthError = "";
        if (prevUid !== this.user?.uid) {
          this.wallet = createEmptyWallet();
        }
        this.attachWalletListener(true);
        this.emit();
        return this.user;
      } catch (popupErr) {
        if (popupErr && POPUP_FALLBACK_CODES.has(popupErr.code)) {
          await signInWithRedirect(this.auth, this.googleProvider);
          return null;
        }
        const msg = popupErr?.message || String(popupErr || "Sign-in failed.");
        if (!/popup-closed-by-user|cancelled-popup-request/i.test(msg)) {
          this.lastAuthError = msg;
        }
        throw popupErr;
      }
    } finally {
      this._clearAuthTimeout();
      if (myGen === this._signInGeneration) {
        this.signInPending = false;
        this.emit();
      }
    }
  }

  async signOut() {
    await this.cancelSignIn();
    if (this.auth && this.sdk) {
      try {
        await this.sdk.authMod.signOut(this.auth);
      } catch (err) {
        console.warn("[FirebaseWallet] Sign-out warning:", err?.message || err);
      }
    }
    this.user = null;
    this.attachWalletListener();
    this.wallet = createEmptyWallet();
    this.emit();
  }

  async switchAccount() {
    await this.signOut();
    return this.signIn();
  }

  async getBearerToken(forceRefresh = false) {
    if (!this.user || typeof this.user.getIdToken !== "function") return "";
    try {
      return await this.user.getIdToken(Boolean(forceRefresh));
    } catch (err) {
      const code = err?.code || "";
      console.warn("[FirebaseWallet] Failed to refresh ID token:", err?.message || err);
      if (
        code === "auth/user-token-expired" ||
        code === "auth/invalid-user-token" ||
        code === "auth/user-disabled"
      ) {
        this.setAuthError("Your sign-in session expired. Click Sign In to reconnect your account.");
      }
      return "";
    }
  }

  applyServerWalletUpdate(walletPayload, styleProfile = null) {
    if (walletPayload && Number.isFinite(Number(walletPayload.balance))) {
      this.wallet.balance = Number(walletPayload.balance);
      this.wallet.isFallbackDefault = false;
      this.wallet.syncWarning = "";
    }
    if (walletPayload && typeof walletPayload.ultraUnlocked === "boolean") {
      this.wallet.ultraUnlocked = walletPayload.ultraUnlocked;
    }
    if (styleProfile && typeof styleProfile === "object") {
      this.wallet.styleProfile = styleProfile;
    }
    this.emit();
  }
}
