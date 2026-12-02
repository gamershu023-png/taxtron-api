/**
 * Taxtron Desktop NLE — Firebase Auth & Live Prepaid Credit Wallet (`desktop/firebase-wallet.js`)
 *
 * Connects to `taxtron-ai` Firebase Auth & Firestore `users/{uid}/wallet/main` when online.
 * Gracefully degrades to offline mode so all local NLE editing & FFmpeg rendering work 100% offline.
 */

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAi0b3zJoFQBt_9izjsbJTLvQh3ZQoOpuI",
  authDomain: "taxtron-ai.firebaseapp.com",
  projectId: "taxtron-ai",
  storageBucket: "taxtron-ai.firebasestorage.app",
  appId: "1:1009675616284:web:27c8e67f2107d9a4255fd9"
};

export const AI_API_BASE = "https://taxtron.in/api";

export class FirebaseWalletClient {
  constructor() {
    this.ready = false;
    this.offline = false;
    this.auth = null;
    this.db = null;
    this.googleProvider = null;
    this.sdk = null;
    this.user = null;
    this.wallet = {
      balance: null,
      lifetimePurchased: 0,
      ultraUnlocked: false,
      styleProfile: {}
    };
    this.unsubWallet = null;
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    const snapshot = {
      ready: this.ready,
      offline: this.offline,
      user: this.user
        ? {
            uid: this.user.uid,
            email: this.user.email || "",
            displayName: this.user.displayName || "Creator"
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
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      this.offline = true;
      this.emit();
      return;
    }

    try {
      const [appMod, authMod, fsMod] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js"),
        import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js")
      ]);

      const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FIREBASE_CONFIG);
      this.auth = authMod.getAuth(app);
      this.db = fsMod.getFirestore(app);
      this.googleProvider = new authMod.GoogleAuthProvider();
      this.googleProvider.setCustomParameters({ prompt: "select_account" });
      this.sdk = { authMod, fsMod };
      this.ready = true;
      this.offline = false;

      authMod.onAuthStateChanged(this.auth, (user) => {
        this.user = user || null;
        this.attachWalletListener();
        this.emit();
      });
    } catch (err) {
      console.warn("[FirebaseWallet] Running in offline mode:", err?.message || err);
      this.offline = true;
      this.ready = false;
      this.emit();
    }
  }

  attachWalletListener() {
    if (this.unsubWallet) {
      this.unsubWallet();
      this.unsubWallet = null;
    }

    if (!this.user || !this.db || !this.sdk) {
      this.wallet = { balance: null, lifetimePurchased: 0, ultraUnlocked: false, styleProfile: {} };
      return;
    }

    const { doc, onSnapshot } = this.sdk.fsMod;
    const walletRef = doc(this.db, "users", this.user.uid, "wallet", "main");
    this.unsubWallet = onSnapshot(
      walletRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() || {};
          this.wallet = {
            balance: Number.isFinite(Number(data.balance)) ? Number(data.balance) : 30,
            lifetimePurchased: Number(data.lifetimePurchased) || 0,
            ultraUnlocked: Boolean(data.ultraUnlocked),
            styleProfile: data.styleProfile && typeof data.styleProfile === "object" ? data.styleProfile : {}
          };
        } else {
          // New users receive 30 free signup credits automatically on first server reservation
          this.wallet = {
            balance: 30,
            lifetimePurchased: 0,
            ultraUnlocked: false,
            styleProfile: {}
          };
        }
        this.emit();
      },
      (err) => {
        console.warn("[FirebaseWallet] Wallet snapshot warning:", err?.message || err);
      }
    );
  }

  async signIn() {
    if (!this.ready) await this.init();
    if (!this.auth || !this.sdk) {
      throw new Error("Offline mode: connect to the internet to sign in to Taxtron Cloud AI.");
    }
    const { signInWithPopup } = this.sdk.authMod;
    const cred = await signInWithPopup(this.auth, this.googleProvider);
    this.user = cred.user;
    this.attachWalletListener();
    this.emit();
    return this.user;
  }

  async signOut() {
    if (!this.auth || !this.sdk) return;
    await this.sdk.authMod.signOut(this.auth);
    this.user = null;
    this.attachWalletListener();
    this.emit();
  }

  async getBearerToken() {
    if (!this.user || typeof this.user.getIdToken !== "function") return "";
    return this.user.getIdToken();
  }

  applyServerWalletUpdate(walletPayload, styleProfile = null) {
    if (walletPayload && Number.isFinite(Number(walletPayload.balance))) {
      this.wallet.balance = Number(walletPayload.balance);
    }
    if (styleProfile && typeof styleProfile === "object") {
      this.wallet.styleProfile = styleProfile;
    }
    this.emit();
  }
}
