/* ============================================================================
   Belvoid Studio — Main Application Controller
   ============================================================================ */

(function () {
  "use strict";

  const API_BASE = "https://project-0wxuy.vercel.app/api";
  const EDL = window.TaxtronEDL;
  const Templates = window.TaxtronTemplates;
  const Motion = window.TaxtronMotion;
  const Exporter = window.TaxtronExport;

  const PREVIEW_SIZES = {
    "9:16": { width: 540, height: 960 },
    "16:9": { width: 960, height: 540 },
    "1:1": { width: 720, height: 720 }
  };

  /* --------------------------------------------------------------------------
     Application State
     -------------------------------------------------------------------------- */
  const state = {
    clips: [],
    clipsMap: new Map(),
    videoElements: new Map(),
    clipCounter: 0,
    edl: null,
    history: new EDL.HistoryStack(40),
    selectedTemplate: "2d",
    selectedPreset: "Claude Minimal",
    cloudTemplates: [],
    cloudMusic: [],
    lastCrossCheck: null,
    aspectRatio: "9:16",
    showCaptions: true,
    showOverlays: true,
    showSafeZones: false,
    captionOptions: {
      theme: "kinetic_pop",
      yPct: 76,
      scale: 1.0
    },
    currentTime: 0,
    isPlaying: false,
    isMuted: false,
    volume: 1.0,
    activeCutIndex: -1,
    activeVideoEl: null,
    lastFrameTs: 0,
    rafId: null,
    timelineZoom: 1,
    magneticSilenceSnap: true,
    selectedItem: { type: null, index: -1 },
    isAiRunning: false,
    listenGeneration: 0,
    isListenRunning: false,
    lastAudioFingerprint: "",
    lastAudioExtraction: null,
    listenAnalysis: null,
    scoutReport: null,
    lastListenCostTelemetry: null,
    lastSynthCostTelemetry: null,
    activeDagSession: null,
    exportAbortController: null,
    lastExportUrl: null,
    lastExportResult: null,
    lastExportQuality: "1080p",
    cloudExports: [],
    sessionExports: [],
    unsubUserExports: null,
    user: null,
    credits: 0,
    walletBalance: null,
    walletUltraUnlocked: false,
    pendingAuthAction: null
  };

  /* --------------------------------------------------------------------------
     DOM References
     -------------------------------------------------------------------------- */
  const dom = {
    projectTitleInput: document.getElementById("projectTitleInput"),
    edlModelBadge: document.getElementById("edlModelBadge"),
    aspectBtns: document.querySelectorAll(".aspect-btn"),
    undoBtn: document.getElementById("undoBtn"),
    redoBtn: document.getElementById("redoBtn"),
    openExportsVaultBtn: document.getElementById("openExportsVaultBtn"),
    exportsCountBadge: document.getElementById("exportsCountBadge"),
    googleSignInBtn: document.getElementById("googleSignInBtn"),
    userAccountChip: document.getElementById("userAccountChip"),
    userAvatarImg: document.getElementById("userAvatarImg"),
    userDisplayName: document.getElementById("userDisplayName"),
    signOutBtn: document.getElementById("signOutBtn"),
    creditsPillBtn: document.getElementById("creditsPillBtn"),
    creditsCountLabel: document.getElementById("creditsCountLabel"),
    openExportBtn: document.getElementById("openExportBtn"),

    rawDurationMeter: document.getElementById("rawDurationMeter"),
    loadDemoBtn: document.getElementById("loadDemoBtn"),
    dropzone: document.getElementById("dropzone"),
    fileInput: document.getElementById("fileInput"),
    clipList: document.getElementById("clipList"),

    templateStrip: document.getElementById("templateStrip"),
    templateDescHint: document.getElementById("templateDescHint"),
    cloudTemplateSelect: document.getElementById("cloudTemplateSelect"),
    refineModeToggle: document.getElementById("refineModeToggle"),
    presetStrip: document.getElementById("presetStrip"),
    brandPrPresetBtn: document.getElementById("brandPrPresetBtn"),
    optionalPromptDisclosure: document.getElementById("optionalPromptDisclosure"),
    directorPrompt: document.getElementById("directorPrompt"),
    autoEditBtn: document.getElementById("autoEditBtn"),
    autoEditBtnLabel: document.getElementById("autoEditBtnLabel"),
    directorStatus: document.getElementById("directorStatus"),
    directorStepPill: document.getElementById("directorStepPill"),
    directorStatusText: document.getElementById("directorStatusText"),
    listenScoutCard: document.getElementById("listenScoutCard"),
    listenScoutStatusBadge: document.getElementById("listenScoutStatusBadge"),
    listenScoutSummary: document.getElementById("listenScoutSummary"),
    listenScoutPackBadge: document.getElementById("listenScoutPackBadge"),
    listenScoutApplyBtn: document.getElementById("listenScoutApplyBtn"),
    listenScoutRefreshBtn: document.getElementById("listenScoutRefreshBtn"),
    listenScoutTags: document.getElementById("listenScoutTags"),
    dagTelemetryBox: document.getElementById("dagTelemetryBox"),
    dagCostBadge: document.getElementById("dagCostBadge"),
    dagAgentTrail: document.getElementById("dagAgentTrail"),
    directorNotesBox: document.getElementById("directorNotesBox"),
    directorNotesText: document.getElementById("directorNotesText"),
    audioSyncTag: document.getElementById("audioSyncTag"),
    crossCheckBadge: document.getElementById("crossCheckBadge"),
    crossCheckBox: document.getElementById("crossCheckBox"),
    crossCheckTurnTag: document.getElementById("crossCheckTurnTag"),
    crossCheckSummaryText: document.getElementById("crossCheckSummaryText"),
    crossCheckFixesList: document.getElementById("crossCheckFixesList"),

    toggleCaptions: document.getElementById("toggleCaptions"),
    toggleOverlays: document.getElementById("toggleOverlays"),
    toggleSafeZones: document.getElementById("toggleSafeZones"),
    stageResBadge: document.getElementById("stageResBadge"),
    activeCutBadge: document.getElementById("activeCutBadge"),
    canvasFrame: document.getElementById("canvasFrame"),
    previewCanvas: document.getElementById("previewCanvas"),
    stageEmptyOverlay: document.getElementById("stageEmptyOverlay"),
    stageUploadBtn: document.getElementById("stageUploadBtn"),
    stageDemoBtn: document.getElementById("stageDemoBtn"),

    jumpStartBtn: document.getElementById("jumpStartBtn"),
    stepBackBtn: document.getElementById("stepBackBtn"),
    playPauseBtn: document.getElementById("playPauseBtn"),
    playIcon: document.getElementById("playIcon"),
    pauseIcon: document.getElementById("pauseIcon"),
    stepFwdBtn: document.getElementById("stepFwdBtn"),
    jumpEndBtn: document.getElementById("jumpEndBtn"),
    timecodeDisplay: document.getElementById("timecodeDisplay"),
    muteBtn: document.getElementById("muteBtn"),
    volOnIcon: document.getElementById("volOnIcon"),
    volOffIcon: document.getElementById("volOffIcon"),
    volumeSlider: document.getElementById("volumeSlider"),

    aiRefineBar: document.getElementById("aiRefineBar"),
    aiRefineInput: document.getElementById("aiRefineInput"),
    aiRefineBtn: document.getElementById("aiRefineBtn"),
    aiRefineChips: document.getElementById("aiRefineChips"),

    tabBtns: document.querySelectorAll(".tab-btn"),
    cutsCountBadge: document.getElementById("cutsCountBadge"),
    captionsCountBadge: document.getElementById("captionsCountBadge"),
    overlaysCountBadge: document.getElementById("overlaysCountBadge"),
    assetsCountBadge: document.getElementById("assetsCountBadge"),
    addCutBtn: document.getElementById("addCutBtn"),
    inspectorSplitCutBtn: document.getElementById("inspectorSplitCutBtn"),
    cutsInspectorList: document.getElementById("cutsInspectorList"),
    captionStyleSelect: document.getElementById("captionStyleSelect"),
    captionYRange: document.getElementById("captionYRange"),
    captionYVal: document.getElementById("captionYVal"),
    captionScaleRange: document.getElementById("captionScaleRange"),
    captionScaleVal: document.getElementById("captionScaleVal"),
    captionSafeZoneHint: document.getElementById("captionSafeZoneHint"),
    syncWhisperCaptionsBtn: document.getElementById("syncWhisperCaptionsBtn"),
    addCaptionBtn: document.getElementById("addCaptionBtn"),
    captionsInspectorList: document.getElementById("captionsInspectorList"),
    overlaysInspectorList: document.getElementById("overlaysInspectorList"),

    openTemplateBrowserBtn: document.getElementById("openTemplateBrowserBtn"),
    saveCurrentTemplateBtn: document.getElementById("saveCurrentTemplateBtn"),
    templateBrowserModal: document.getElementById("templateBrowserModal"),
    closeTemplateBrowserBtn: document.getElementById("closeTemplateBrowserBtn"),
    saveTplNameInput: document.getElementById("saveTplNameInput"),
    saveTplCategorySelect: document.getElementById("saveTplCategorySelect"),
    saveTplVisibilitySelect: document.getElementById("saveTplVisibilitySelect"),
    saveTplConfirmBtn: document.getElementById("saveTplConfirmBtn"),
    templateBrowserGrid: document.getElementById("templateBrowserGrid"),

    colorGradeSelect: document.getElementById("colorGradeSelect"),
    defaultTransitionSelect: document.getElementById("defaultTransitionSelect"),
    vignetteToggle: document.getElementById("vignetteToggle"),
    motionBlurToggle: document.getElementById("motionBlurToggle"),
    beatSyncToggle: document.getElementById("beatSyncToggle"),
    aiMusicPrompt: document.getElementById("aiMusicPrompt"),
    aiMusicBpm: document.getElementById("aiMusicBpm"),
    generateMusicBtn: document.getElementById("generateMusicBtn"),
    aiMusicStatus: document.getElementById("aiMusicStatus"),
    activeMusicBar: document.getElementById("activeMusicBar"),
    activeMusicAudio: document.getElementById("activeMusicAudio"),
    clearMusicBtn: document.getElementById("clearMusicBtn"),
    aiVoiceEngineSelect: document.getElementById("aiVoiceEngineSelect"),
    aiVoiceScript: document.getElementById("aiVoiceScript"),
    generateVoiceBtn: document.getElementById("generateVoiceBtn"),
    aiVoiceStatus: document.getElementById("aiVoiceStatus"),
    activeVoiceBar: document.getElementById("activeVoiceBar"),
    activeVoiceAudio: document.getElementById("activeVoiceAudio"),
    clearVoiceBtn: document.getElementById("clearVoiceBtn"),
    aiBrollPrompt: document.getElementById("aiBrollPrompt"),
    aiBrollType: document.getElementById("aiBrollType"),
    aiBrollMotion: document.getElementById("aiBrollMotion"),
    generateBrollBtn: document.getElementById("generateBrollBtn"),
    autoPlaceStockBrollBtn: document.getElementById("autoPlaceStockBrollBtn"),
    overlayLayerModeSelect: document.getElementById("overlayLayerModeSelect"),
    overlayBlendSelect: document.getElementById("overlayBlendSelect"),
    overlayXInput: document.getElementById("overlayXInput"),
    overlayYInput: document.getElementById("overlayYInput"),
    overlayScaleInput: document.getElementById("overlayScaleInput"),
    overlayOpacityInput: document.getElementById("overlayOpacityInput"),
    overlayShadowToggle: document.getElementById("overlayShadowToggle"),
    overlayImageInput: document.getElementById("overlayImageInput"),
    uploadOverlayImageBtn: document.getElementById("uploadOverlayImageBtn"),
    aiBrollStatus: document.getElementById("aiBrollStatus"),
    brollAssetsList: document.getElementById("brollAssetsList"),

    timelineSummary: document.getElementById("timelineSummary"),
    splitCutBtn: document.getElementById("splitCutBtn"),
    magneticSilenceSnapToggle: document.getElementById("magneticSilenceSnapToggle"),
    timelineZoom: document.getElementById("timelineZoom"),
    timelineScroll: document.getElementById("timelineScroll"),
    timelineLanes: document.getElementById("timelineLanes"),
    timelineRuler: document.getElementById("timelineRuler"),
    trackCuts: document.getElementById("trackCuts"),
    trackBroll: document.getElementById("trackBroll"),
    trackCaptions: document.getElementById("trackCaptions"),
    trackOverlays: document.getElementById("trackOverlays"),
    playhead: document.getElementById("playhead"),

    studioShell: document.getElementById("studioShell"),
    sheetSwitcher: document.getElementById("sheetSwitcher"),
    inlineCreditsCount: document.getElementById("inlineCreditsCount"),
    inlineAuthStatus: document.getElementById("inlineAuthStatus"),
    inlineExport720Btn: document.getElementById("inlineExport720Btn"),
    inlineExport1080Btn: document.getElementById("inlineExport1080Btn"),
    inlineExport1080Label: document.getElementById("inlineExport1080Label"),
    mobileExport720Btn: document.getElementById("mobileExport720Btn"),
    mobileExport1080Btn: document.getElementById("mobileExport1080Btn"),
    mobileExport1080Label: document.getElementById("mobileExport1080Label"),

    exportModal: document.getElementById("exportModal"),
    closeExportModalBtn: document.getElementById("closeExportModalBtn"),
    modalCreditsCount: document.getElementById("modalCreditsCount"),
    modalAuthStatus: document.getElementById("modalAuthStatus"),
    export720Btn: document.getElementById("export720Btn"),
    export720Label: document.getElementById("export720Label"),
    export1080Btn: document.getElementById("export1080Btn"),
    export1080Label: document.getElementById("export1080Label"),
    exportProgressBox: document.getElementById("exportProgressBox"),
    exportStageChips: document.getElementById("exportStageChips"),
    exportProgressLabel: document.getElementById("exportProgressLabel"),
    exportProgressPct: document.getElementById("exportProgressPct"),
    exportProgressFill: document.getElementById("exportProgressFill"),
    exportFallbackNotice: document.getElementById("exportFallbackNotice"),
    exportProgressMeta: document.getElementById("exportProgressMeta"),
    cancelExportBtn: document.getElementById("cancelExportBtn"),
    exportResultBox: document.getElementById("exportResultBox"),
    exportResultTitle: document.getElementById("exportResultTitle"),
    exportResultMeta: document.getElementById("exportResultMeta"),
    exportDownloadLink: document.getElementById("exportDownloadLink"),
    exportWhatsAppShareBtn: document.getElementById("exportWhatsAppShareBtn"),
    exportOpenVaultBtn: document.getElementById("exportOpenVaultBtn"),
    exportErrorWrap: document.getElementById("exportErrorWrap"),
    exportErrorBox: document.getElementById("exportErrorBox"),
    exportRetryBtn: document.getElementById("exportRetryBtn"),

    exportsVaultModal: document.getElementById("exportsVaultModal"),
    exportsVaultSub: document.getElementById("exportsVaultSub"),
    closeExportsVaultBtn: document.getElementById("closeExportsVaultBtn"),
    exportsVaultList: document.getElementById("exportsVaultList"),

    authPromptModal: document.getElementById("authPromptModal"),
    authPromptSubtitle: document.getElementById("authPromptSubtitle"),
    authPromptError: document.getElementById("authPromptError"),
    authPromptGoogleBtn: document.getElementById("authPromptGoogleBtn"),
    authPromptCancelBtn: document.getElementById("authPromptCancelBtn"),
    closeAuthPromptBtn: document.getElementById("closeAuthPromptBtn"),

    webLiteWalletChip: document.getElementById("webLiteWalletChip"),
    desktopAppModal: document.getElementById("desktopAppModal"),
    closeDesktopAppModalBtn: document.getElementById("closeDesktopAppModalBtn"),
    desktopAppModalContinueBtn: document.getElementById("desktopAppModalContinueBtn"),
    desktopAppModalKicker: document.getElementById("desktopAppModalKicker"),
    desktopAppModalTitle: document.getElementById("desktopAppModalTitle"),
    desktopAppModalSubtitle: document.getElementById("desktopAppModalSubtitle"),
    desktopModalWalletStatus: document.getElementById("desktopModalWalletStatus"),

    toastStack: document.getElementById("toastStack")
  };

  const previewCtx = dom.previewCanvas.getContext("2d", { alpha: false });

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */
  /**
   * Turns technical failure text (browser network errors, HTTP codes, Firebase codes,
   * server stack messages) into a plain sentence a creator can act on.
   * Messages that are already plain pass through unchanged.
   */
  function friendlyErrorText(message) {
    const raw = String(message == null ? "" : message).trim();
    const m = raw.toLowerCase();
    if (!raw) return "Something went wrong. Please try again.";
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return "You're offline. Check your internet connection, then try again.";
    }
    if (/failed to fetch|networkerror|network error|load failed|err_internet|err_network|network request failed/.test(m)) {
      return "Couldn't reach Belvoid. Check your internet connection and try again.";
    }
    if (/\b429\b|too many requests|rate.?limit|resource.?exhausted/.test(m)) {
      return "Lots of people are using the AI right now. Wait a minute, then try again.";
    }
    if (/\b402\b|insufficient (credits|balance)|not enough credits/.test(m)) {
      return "You don't have enough credits or AI balance for this. Unlock AI at real prices on belvoid.com/pricing, or pick a cheaper option.";
    }
    if (/\b401\b|\b403\b|unauthori[sz]ed|forbidden|auth\/(id-token-expired|user-token-expired)/.test(m)) {
      return "Your sign-in has expired. Sign in again, then retry.";
    }
    if (/auth\/popup-blocked/.test(m)) return "Your browser blocked the sign-in window. Allow pop-ups for this site, then try again.";
    if (/auth\/network-request-failed/.test(m)) return "Sign-in couldn't reach Google. Check your internet and try again.";
    if (/\b(504|408)\b|timeout|timed out|function_invocation_timeout/.test(m)) {
      return "The AI took too long to answer. Try again, or use a shorter clip.";
    }
    if (/\b(500|502|503)\b|internal server error|service unavailable|bad gateway|not served/.test(m)) {
      return "Belvoid's AI is having a hiccup. Your edit is safe. Try again in a minute.";
    }
    if (/quotaexceeded|quota.?exceeded.*storage|storage.*full/.test(m)) {
      return "Your browser's storage is full. Delete old exports in My Exports, then try again.";
    }
    if (/unexpected token|unexpected end of json|expected ',' or|is not valid json/.test(m)) {
      return "The AI sent back an incomplete answer. Press the button again, it usually works the second time.";
    }
    if (/notallowederror|permission denied/.test(m)) return "Your browser blocked this. Allow the permission in the address bar, then try again.";
    if (/notsupportederror|no supported source|media_err|decode/.test(m)) {
      return "This browser can't read that video. Try an MP4 (H.264) file, or use Belvoid Studio for PC.";
    }
    return raw;
  }

  function showToast(message, variant) {
    const isError = variant === "error";
    const text = isError ? friendlyErrorText(message) : String(message == null ? "" : message);
    const el = document.createElement("div");
    el.className = "toast" + (variant ? " " + variant : "");
    el.textContent = text;
    if (isError) {
      el.setAttribute("role", "alert");
      if (text !== String(message)) el.title = `Details: ${message}`;
    }
    let gone = false;
    const dismiss = () => {
      if (gone) return;
      gone = true;
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    };
    el.addEventListener("click", dismiss);
    dom.toastStack.appendChild(el);
    // Errors stay longer so there is time to read what to do next; click any toast to close it.
    setTimeout(dismiss, isError ? 7000 : 3400);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setActiveSheet(sheetName) {
    const valid = ["ai", "inspect", "export"].includes(sheetName) ? sheetName : "ai";
    if (dom.studioShell) {
      dom.studioShell.dataset.activeSheet = valid;
    }
    if (dom.sheetSwitcher) {
      dom.sheetSwitcher.querySelectorAll(".sheet-tab").forEach((btn) => {
        const isActive = btn.dataset.sheet === valid;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });
    }
  }

  function updateAuthUI() {
    const user = state.user;
    if (user) {
      dom.googleSignInBtn.classList.add("hidden");
      dom.userAccountChip.classList.remove("hidden");
      dom.userDisplayName.textContent = user.displayName || user.email || "Creator";
      dom.userAvatarImg.src = user.photoURL || "/∫.png";
      const syncedText = `Synced to ${user.email || user.displayName || "Google account"}`;
      if (dom.modalAuthStatus) {
        dom.modalAuthStatus.textContent = syncedText;
        dom.modalAuthStatus.classList.add("synced");
      }
      if (dom.inlineAuthStatus) {
        dom.inlineAuthStatus.textContent = syncedText;
        dom.inlineAuthStatus.classList.add("synced");
      }
    } else {
      dom.googleSignInBtn.classList.remove("hidden");
      dom.userAccountChip.classList.add("hidden");
      const guestText = "Sign in with Google to buy & sync Pro credits across devices";
      if (dom.modalAuthStatus) {
        dom.modalAuthStatus.textContent = guestText;
        dom.modalAuthStatus.classList.remove("synced");
      }
      if (dom.inlineAuthStatus) {
        dom.inlineAuthStatus.textContent = guestText;
        dom.inlineAuthStatus.classList.remove("synced");
      }
    }
  }

  function updateWalletFunnelUI() {
    const hasWallet = state.user && Number.isFinite(Number(state.walletBalance));
    const bal = hasWallet ? Math.max(0, Number(state.walletBalance)) : null;

    if (dom.webLiteWalletChip) {
      dom.webLiteWalletChip.textContent = hasWallet
        ? `Wallet: ${bal} cr synced`
        : "30 free cr on sign-in";
    }
    if (dom.desktopModalWalletStatus) {
      dom.desktopModalWalletStatus.textContent = hasWallet
        ? `${bal} AI credits synced to ${state.user.email || state.user.displayName || "your Google account"}`
        : "30 free AI credits included on Google sign-in";
    }
  }

  const DESKTOP_FEATURE_COPY = {
    pro: {
      kicker: "PRO STUDIO • BELVOID STUDIO PC v2.16.0",
      title: "Unlock Pro Studio AI Director on PC",
      subtitle:
        "Pro Studio (about ₹10 a run at the real AI price, or 45 welcome credits) combines Claude Sonnet + Gemini Pro multi-agent directing with 0-credit local 4K FFmpeg exports on Windows 10/11. Sign in with Google for 30 free AI credits synced via users/{uid}/wallet/main."
    },
    ultra: {
      kicker: "ULTRA SELF-EVOLVING • BELVOID STUDIO PC v2.16.0",
      title: "Unlock Ultra Self-Evolving Creator DNA on PC",
      subtitle:
        "Ultra Self-Evolving (about ₹11 a run at the real AI price, or 90 welcome credits) pairs frontier models with your personal styleProfile — learning automatically from your post-AI manual edits and syncing via users/{uid}/wallet/main."
    },
    export: {
      kicker: "0-CREDIT LOCAL FFMPEG • TAXTRON STUDIO PC v2.16.0",
      title: "Export Unlimited 1080p 60fps & 4K Locally at 0 Credits",
      subtitle:
        "Skip browser memory limits and cloud queues. Belvoid Studio bundles FFmpeg with NVENC / AMF / QSV GPU acceleration, -14 LUFS loudness mastering, and burned-in .ass kinetic captions."
    },
    multitrack: {
      kicker: "5-TAB PRO NLE • TAXTRON STUDIO PC v2.16.0",
      title: "Edit Longer Footage & V1–V6 / A1–A6 Multi-Track on PC",
      subtitle:
        "Web Lite Preview is tuned for fast browser tryouts under 5 minutes. Download Belvoid Studio (v2.16.0) for uncompressed multi-GB camera footage, 720p local proxies, V1–V6 / A1–A6 magnetic tracks, and 0-credit GPU exports."
    }
  };

  function openDesktopAppModal(featureKey = "pro") {
    if (!dom.desktopAppModal) return;
    const cfg = DESKTOP_FEATURE_COPY[featureKey] || DESKTOP_FEATURE_COPY.pro;
    if (dom.desktopAppModalKicker) dom.desktopAppModalKicker.textContent = cfg.kicker;
    if (dom.desktopAppModalTitle) dom.desktopAppModalTitle.textContent = cfg.title;
    if (dom.desktopAppModalSubtitle) dom.desktopAppModalSubtitle.textContent = cfg.subtitle;
    updateWalletFunnelUI();
    dom.desktopAppModal.classList.remove("hidden");
  }

  function closeDesktopAppModal() {
    if (!dom.desktopAppModal) return;
    dom.desktopAppModal.classList.add("hidden");
  }

  const CREDITS_EXPLAINER =
    "AI credits are only used by AI actions: AI Auto-Cut (12 credits) and Indian AI voices. " +
    "Editing, trimming, captions you type, effects and the browser preview export are free and never use credits. " +
    "With an AI plan, AI actions are paid from your AI balance at the real AI price instead.";

  function updateCreditsUI() {
    const credits = state.user ? state.credits : Exporter.getCredits();
    const hasWallet = state.user && Number.isFinite(Number(state.walletBalance));
    if (hasWallet) {
      dom.creditsCountLabel.textContent = `${state.walletBalance} AI cr`;
    } else if (state.user) {
      dom.creditsCountLabel.textContent = "30 AI cr";
    } else {
      dom.creditsCountLabel.textContent = "Sign in: 30 free AI cr";
    }
    if (dom.creditsPillBtn) dom.creditsPillBtn.title = CREDITS_EXPLAINER;

    const modalCreditText = hasWallet
      ? `${state.walletBalance} AI Credits${credits > 0 ? ` • ${credits} Legacy HD` : ""}`
      : "30 Free AI cr on Sign-In";
    dom.modalCreditsCount.textContent = modalCreditText;
    if (dom.inlineCreditsCount) {
      dom.inlineCreditsCount.textContent = modalCreditText;
    }

    if (dom.export720Label) {
      dom.export720Label.textContent = "Download Browser Preview (Free)";
    }

    let full1080Label = "Get 0-Credit 4K Exports (Belvoid Studio ↓)";
    let mobile1080Label = "Belvoid Studio (0 cr)";
    if (state.user && credits > 0) {
      full1080Label = "Render Cloud 1080p MP4 (1 Legacy Credit)";
      mobile1080Label = "Render 1080p";
    }

    dom.export1080Label.textContent = full1080Label;
    if (dom.inlineExport1080Label) dom.inlineExport1080Label.textContent = full1080Label;
    if (dom.mobileExport1080Label) dom.mobileExport1080Label.textContent = mobile1080Label;

    updateWalletFunnelUI();
  }

  function updateHistoryButtons() {
    dom.undoBtn.disabled = !state.history.canUndo();
    dom.redoBtn.disabled = !state.history.canRedo();
  }

  function syncCaptionControlsUI() {
    const isPortrait916 = (state.aspectRatio || "9:16") === "9:16";
    const maxYPct = isPortrait916 ? 78 : 86;
    if (EDL && typeof EDL.clampCaptionOptions === "function") {
      state.captionOptions = EDL.clampCaptionOptions(state.captionOptions, state.aspectRatio || "9:16").captionOptions;
    } else {
      state.captionOptions.yPct = Math.max(20, Math.min(maxYPct, Number(state.captionOptions.yPct) || 76));
    }
    if (dom.captionStyleSelect && state.captionOptions.theme) {
      dom.captionStyleSelect.value = state.captionOptions.theme;
    }
    if (dom.captionYRange) {
      dom.captionYRange.max = String(maxYPct);
      dom.captionYRange.value = String(Math.round(state.captionOptions.yPct));
    }
    if (dom.captionYVal) {
      dom.captionYVal.textContent = `${Math.round(state.captionOptions.yPct)}%`;
    }
    if (dom.captionSafeZoneHint) {
      dom.captionSafeZoneHint.textContent = isPortrait916
        ? "9:16 Safe Zone: clamped ≤78% above Reels/Shorts UI"
        : `${state.aspectRatio} Safe Zone: clamped ≤86% inside frame margins`;
    }
    if (dom.captionScaleRange) {
      dom.captionScaleRange.value = String(state.captionOptions.scale);
    }
    if (dom.captionScaleVal) {
      dom.captionScaleVal.textContent = `${Number(state.captionOptions.scale).toFixed(2)}x`;
    }
  }

  function syncTemplateUI(templateId) {
    if (!Templates) return;
    const tpl = Templates.getTemplate(templateId);
    state.selectedTemplate = tpl.id;
    if (dom.templateStrip) {
      dom.templateStrip.querySelectorAll(".template-pill").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.template === tpl.id);
      });
    }
    if (dom.templateDescHint) {
      dom.templateDescHint.textContent = `${tpl.label}: ${tpl.description}`;
    }
  }

  function applyCrossCheckReport(report, options) {
    if (!report) return;
    state.lastCrossCheck = report;
    const opts = options || {};
    const fixCount = Array.isArray(report.fixes) ? report.fixes.length : 0;
    const warnCount = Array.isArray(report.warnings) ? report.warnings.length : 0;

    if (dom.crossCheckBadge) {
      dom.crossCheckBadge.classList.remove("repaired", "warn");
      if (warnCount > 0 || !report.ok) {
        dom.crossCheckBadge.classList.add("warn");
        dom.crossCheckBadge.textContent = `⚠ Check (${warnCount || 1})`;
      } else if (fixCount > 0) {
        dom.crossCheckBadge.classList.add("repaired");
        dom.crossCheckBadge.textContent = `✦ Fixed (${fixCount})`;
      } else {
        dom.crossCheckBadge.textContent = "✓ Verified";
      }
      dom.crossCheckBadge.title = report.summary;
    }

    if (dom.crossCheckBox && dom.crossCheckSummaryText && dom.crossCheckTurnTag && dom.crossCheckFixesList) {
      dom.crossCheckBox.classList.remove("repaired", "warn");
      if (warnCount > 0 || !report.ok) {
        dom.crossCheckBox.classList.add("warn");
        dom.crossCheckTurnTag.textContent = "Needs Attention";
      } else if (fixCount > 0) {
        dom.crossCheckBox.classList.add("repaired");
        dom.crossCheckTurnTag.textContent = `Auto-Fixed (${fixCount})`;
      } else {
        dom.crossCheckTurnTag.textContent = "All Checks Passed";
      }
      dom.crossCheckSummaryText.textContent = report.summary;

      const items = [...(report.fixes || []), ...(report.warnings || [])];
      if (items.length > 0) {
        dom.crossCheckFixesList.innerHTML = items.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
        dom.crossCheckFixesList.classList.remove("hidden");
        dom.crossCheckBox.classList.remove("hidden");
      } else {
        dom.crossCheckFixesList.innerHTML = "";
        dom.crossCheckFixesList.classList.add("hidden");
        if (opts.forceShow) {
          dom.crossCheckBox.classList.remove("hidden");
        }
      }
    }

    if (fixCount > 0 && opts.notifyFixes !== false) {
      console.info("[Taxtron Cross-Check]", report.turnType, report.fixes);
    }
  }

  function setEdl(rawEdl, pushHistory, normOptions) {
    const opts = normOptions && typeof normOptions === "object" ? normOptions : {};
    const turnType = opts.turnType || (opts.ensureFullCoverage ? "ai_director" : "timeline_update");

    // Mandatory Every-Turn Cross-Check runs on EVERY EDL update
    const report = EDL.runEveryTurnCrossCheck({
      turnType,
      rawEdl,
      clipsMap: state.clipsMap,
      captionOptions: state.captionOptions,
      aspectRatio: state.aspectRatio,
      ensureFullCoverage: Boolean(opts.ensureFullCoverage),
      exportCheck: opts.exportCheck || null
    });

    const normalized = report.edl;
    state.edl = normalized;
    state.captionOptions = report.captionOptions;
    syncCaptionControlsUI();
    if (normalized.templateId) {
      syncTemplateUI(normalized.templateId);
    }
    applyCrossCheckReport(report, { notifyFixes: opts.notifyFixes !== false });

    if (pushHistory !== false) {
      state.history.push(EDL.serializeEdlForApi(normalized));
    }
    dom.projectTitleInput.value = normalized.projectTitle;
    if (normalized.directorNotes) {
      dom.directorNotesBox.classList.remove("hidden");
      dom.directorNotesText.textContent = normalized.directorNotes;
    } else {
      dom.directorNotesBox.classList.add("hidden");
    }
    state.currentTime = EDL.clamp(state.currentTime, 0, Math.max(0, normalized.totalDuration));
    updateHistoryButtons();
    renderAllViews();
    renderPreviewFrame();

    if (report.fixes.length > 0 && (turnType === "ai_director" || turnType === "template_switch")) {
      showToast(`Cross-check auto-fixed ${report.fixes.length} item${report.fixes.length > 1 ? "s" : ""}: ${report.fixes[0]}`, "gold");
    }
    if (turnType === "manual_edit" && state.activeDagSession) {
      state.activeDagSession.manualEditsCount = (Number(state.activeDagSession.manualEditsCount) || 0) + 1;
      const denom = Math.max(3, Number(state.activeDagSession.cutsCount) || 3);
      state.activeDagSession.keptWithoutEditRatio = Math.max(
        0,
        Math.round((1 - state.activeDagSession.manualEditsCount / (denom + 1)) * 1000) / 1000
      );
    }
    return report;
  }

  function applyProductionTemplate(templateId, opts) {
    if (!Templates) return;
    const options = opts || {};
    const tpl = Templates.getTemplate(templateId);
    syncTemplateUI(tpl.id);

    state.selectedPreset = tpl.presetName;
    if (dom.presetStrip) {
      dom.presetStrip.querySelectorAll(".preset-pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.preset === tpl.presetName);
      });
    }

    if (options.updatePrompt !== false && (!dom.directorPrompt.value.trim() || options.forcePrompt)) {
      dom.directorPrompt.value = tpl.prompt;
    }

    state.captionOptions = { ...tpl.captionOptions };
    syncCaptionControlsUI();

    if (state.clips.length > 0) {
      const baseRaw = state.edl ? EDL.serializeEdlForApi(state.edl) : EDL.serializeEdlForApi(EDL.buildDefaultEdl(state.clips));
      const applied = Templates.applyTemplateToEdl(baseRaw, tpl.id, state.clipsMap);
      const surgeon =
        EDL && typeof EDL.applyContinuityAndSoundSurgeon === "function"
          ? EDL.applyContinuityAndSoundSurgeon(applied.edl, state.clipsMap, {
              listenAnalysis: state.listenAnalysis,
              audioOffsets: state.lastAudioExtraction ? state.lastAudioExtraction.audioOffsets : null,
              musicBpm: (applied.edl.musicTrack && applied.edl.musicTrack.bpm) || (tpl.musicMood && tpl.musicMood.targetBpm) || 0,
              ensureFullCoverage: true
            })
          : null;
      const finalEdl = surgeon ? surgeon.edl : applied.edl;
      if (tpl.musicMood && !finalEdl.musicTrack) {
        if (dom.aiMusicBpm && tpl.musicMood.targetBpm) dom.aiMusicBpm.value = String(tpl.musicMood.targetBpm);
        if (dom.aiMusicPrompt && tpl.musicMood.mood && !dom.aiMusicPrompt.value.trim()) {
          dom.aiMusicPrompt.value = tpl.musicMood.mood;
        }
      }
      state.captionOptions = { ...applied.captionOptions };
      syncCaptionControlsUI();
      setEdl(finalEdl, true, { ensureFullCoverage: true, turnType: "template_switch" });
      showToast(`${tpl.label} template applied across cuts, captions & motion graphics!`);
    } else {
      renderPreviewFrame();
      showToast(`${tpl.label} template selected — upload clips or click ✦ Try Sample Reel to preview.`, "gold");
    }
  }

  function refreshClipsMap() {
    state.clipsMap = new Map(state.clips.map((c) => [c.clipId, c]));
    const totalRaw = state.clips.reduce((acc, c) => acc + c.durationSec, 0);
    dom.rawDurationMeter.textContent = `${EDL.formatShortTime(totalRaw)} / 5:00`;
    dom.rawDurationMeter.classList.toggle("warn", totalRaw > 260);
    dom.stageEmptyOverlay.classList.toggle("hidden", state.clips.length > 0);
  }

  /* --------------------------------------------------------------------------
     Media Ingestion & Procedural Demo Reel
     -------------------------------------------------------------------------- */
  function generateDemoThumb(theme, label) {
    const c = document.createElement("canvas");
    c.width = 96;
    c.height = 96;
    const ctx = c.getContext("2d");
    Motion.drawVideoFrame(ctx, null, 96, 96, 1, { isDemo: true, demoTheme: theme, demoLabel: label }, 1.2);
    return c.toDataURL("image/jpeg", 0.75);
  }

  function loadDemoReel() {
    stopPlayback();
    resetListenScoutState();
    // Clear existing real object URLs if user only had demos, or replace with fresh demo project
    for (const c of state.clips) {
      if (c.objectUrl) URL.revokeObjectURL(c.objectUrl);
    }
    for (const v of state.videoElements.values()) {
      v.pause();
      v.removeAttribute("src");
    }
    state.clips = [];
    state.videoElements.clear();
    state.history.clear();
    state.clipCounter = 0;

    const demoSpecs = [
      { fileName: "01_hook_intro.mp4", durationSec: 4.5, demoTheme: 0, demoLabel: "HOOK SCENE" },
      { fileName: "02_revenue_proof.mp4", durationSec: 5.0, demoTheme: 1, demoLabel: "GROWTH STATS" },
      { fileName: "03_blueprint_outro.mp4", durationSec: 5.5, demoTheme: 2, demoLabel: "ACTION PLAN" }
    ];

    for (const spec of demoSpecs) {
      const clipId = `clip_${++state.clipCounter}`;
      state.clips.push({
        clipId,
        fileName: spec.fileName,
        durationSec: spec.durationSec,
        width: 1080,
        height: 1920,
        isDemo: true,
        demoTheme: spec.demoTheme,
        demoLabel: spec.demoLabel,
        thumbUrl: generateDemoThumb(spec.demoTheme, spec.demoLabel),
        objectUrl: null,
        file: null,
        audioBuffer: null
      });
    }

    refreshClipsMap();
    const demoEdl = EDL.buildDemoEdl(state.clips);
    state.currentTime = 0;
    dom.edlModelBadge.textContent = "Demo Reel";
    dom.edlModelBadge.classList.remove("hidden");
    dom.audioSyncTag.textContent = "Visual Demo";
    setEdl(demoEdl, true);
    showToast("Demo Reel loaded! Press Play or prompt AI Director to customize it.", "gold");
  }

  function extractVideoMetadataAndThumb(file, objectUrl) {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.src = objectUrl;
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";

      let settled = false;
      const fail = (msg) => {
        if (settled) return;
        settled = true;
        reject(new Error(msg));
      };

      const timeout = setTimeout(() => fail(`Timed out loading ${file.name}`), 15000);

      // Recordings made in a browser (screen recorders, WhatsApp Web, MediaRecorder WebM)
      // often carry no duration in their header, so the browser reports Infinity. Seek far
      // past the end once: the browser then scans the file and reports the real length.
      const resolveFiniteDuration = () =>
        new Promise((done) => {
          if (Number.isFinite(video.duration) && video.duration > 0) return done(video.duration);
          let finished = false;
          const finish = () => {
            if (finished) return;
            finished = true;
            video.removeEventListener("durationchange", onChange);
            clearTimeout(guard);
            const d = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
            try {
              video.currentTime = 0;
            } catch {
              // ignore
            }
            done(d);
          };
          const onChange = () => {
            if (Number.isFinite(video.duration) && video.duration > 0) finish();
          };
          const guard = setTimeout(finish, 8000);
          video.addEventListener("durationchange", onChange);
          try {
            video.currentTime = 1e7;
          } catch {
            finish();
          }
        });

      video.addEventListener(
        "loadedmetadata",
        async () => {
          const realDuration = await resolveFiniteDuration();
          if (!realDuration) {
            fail(`Couldn't read the length of ${file.name}. Try saving it as MP4 first.`);
            return;
          }
          const durationSec = Math.max(0.4, realDuration);
          const width = video.videoWidth || 1080;
          const height = video.videoHeight || 1920;

          const captureThumb = () => {
            if (settled) return;
            settled = true;
            clearTimeout(timeout);
            let thumbUrl = "";
            let posterCanvas = null;
            try {
              if (video.videoWidth > 0 && video.videoHeight > 0) {
                const maxEdge = 720;
                const scaleRatio = Math.min(1, maxEdge / Math.max(video.videoWidth, video.videoHeight));
                posterCanvas = document.createElement("canvas");
                posterCanvas.width = Math.max(2, Math.round(video.videoWidth * scaleRatio));
                posterCanvas.height = Math.max(2, Math.round(video.videoHeight * scaleRatio));
                const pctx = posterCanvas.getContext("2d", { alpha: false });
                if (pctx) pctx.drawImage(video, 0, 0, posterCanvas.width, posterCanvas.height);
              }
              const tc = document.createElement("canvas");
              tc.width = 96;
              tc.height = 96;
              const tctx = tc.getContext("2d");
              Motion.drawVideoFrame(tctx, video, 96, 96, 1, null, 0);
              thumbUrl = tc.toDataURL("image/jpeg", 0.72);
            } catch {
              thumbUrl = "";
            }
            try {
              video.currentTime = 0;
            } catch {
              // ignore
            }
            resolve({ video, durationSec, width, height, thumbUrl, posterCanvas });
          };

          video.addEventListener("seeked", captureThumb, { once: true });
          const seekForThumb = () => {
            try {
              video.currentTime = Math.min(0.35, durationSec * 0.25);
            } catch {
              captureThumb();
            }
          };
          // The duration scan above may already have loaded frame data.
          if (video.readyState >= 2) seekForThumb();
          else video.addEventListener("loadeddata", seekForThumb, { once: true });
        },
        { once: true }
      );

      video.addEventListener("error", () => {
        clearTimeout(timeout);
        fail(`Unsupported or corrupted video file: ${file.name}`);
      }, { once: true });

      video.load();
    });
  }

  async function handleFilesUpload(fileList) {
    const files = Array.from(fileList || []).filter((f) => f && f.type.startsWith("video/"));
    if (!files.length) {
      showToast("Please select valid video files (MP4, MOV, or WebM).", "error");
      return;
    }

    // If only demo clips were loaded, clear them when user uploads real footage
    if (state.clips.length > 0 && state.clips.every((c) => c.isDemo)) {
      stopPlayback();
      state.clips = [];
      state.videoElements.clear();
      state.history.clear();
      state.clipCounter = 0;
      state.edl = null;
    }

    let currentRawDur = state.clips.reduce((acc, c) => acc + c.durationSec, 0);
    let addedCount = 0;

    for (const file of files) {
      if (state.clips.length >= EDL.MAX_CLIPS) {
        showToast(`Maximum ${EDL.MAX_CLIPS} clips reached.`, "error");
        break;
      }

      const objectUrl = URL.createObjectURL(file);
      try {
        const meta = await extractVideoMetadataAndThumb(file, objectUrl);
        if (currentRawDur + meta.durationSec > EDL.MAX_RAW_DURATION_SEC + 1) {
          URL.revokeObjectURL(objectUrl);
          showToast(
            `Skipped "${file.name}" — exceeds 5-minute Web Lite Preview cap. Use Belvoid Studio (v2.16.0) for unlimited local footage & 0-credit exports.`,
            "gold"
          );
          openDesktopAppModal("multitrack");
          continue;
        }

        const clipId = `clip_${++state.clipCounter}`;
        meta.video.muted = state.isMuted;
        meta.video.volume = state.volume;
        meta.video.addEventListener("seeked", () => {
          if (!state.isPlaying) renderPreviewFrame();
        });
        state.videoElements.set(clipId, meta.video);

        let thumbImg = null;
        if (meta.thumbUrl) {
          thumbImg = new Image();
          thumbImg.src = meta.thumbUrl;
        }

        state.clips.push({
          clipId,
          fileName: file.name,
          durationSec: EDL.round3(meta.durationSec),
          width: meta.width,
          height: meta.height,
          isDemo: false,
          thumbUrl: meta.thumbUrl,
          _thumbImg: thumbImg,
          _lastFrameCanvas: meta.posterCanvas || null,
          objectUrl,
          file,
          audioBuffer: null
        });

        currentRawDur += meta.durationSec;
        addedCount++;
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        showToast(err.message || `Failed to load ${file.name}`, "error");
      }
    }

    if (addedCount > 0) {
      refreshClipsMap();
      if (!state.edl || state.edl.cuts.length === 0) {
        setEdl(EDL.buildDefaultEdl(state.clips), true);
      } else {
        // Append newly uploaded clips as cuts at the end of current EDL
        const nextEdl = EDL.serializeEdlForApi(state.edl);
        const newClips = state.clips.slice(-addedCount);
        for (const nc of newClips) {
          nextEdl.cuts.push({
            clipId: nc.clipId,
            startSec: 0,
            endSec: nc.durationSec,
            zoomPunch: false
          });
        }
        setEdl(nextEdl, true);
      }
      showToast(`Added ${addedCount} clip${addedCount > 1 ? "s" : ""}. Listening to audio & scouting Style Pack...`);
      runListenAndScout({ trigger: "clip_drop", force: true }).catch((listenErr) => {
        console.warn("[TaxtronStudio] Auto-listen warning:", listenErr?.message || listenErr);
      });
    }
  }

  function removeClip(clipId) {
    stopPlayback();
    const idx = state.clips.findIndex((c) => c.clipId === clipId);
    if (idx === -1) return;
    const [removed] = state.clips.splice(idx, 1);
    if (removed.objectUrl) URL.revokeObjectURL(removed.objectUrl);
    const vid = state.videoElements.get(clipId);
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
      state.videoElements.delete(clipId);
    }

    refreshClipsMap();
    if (state.clips.length === 0) {
      resetListenScoutState();
      state.edl = null;
      state.currentTime = 0;
      state.history.clear();
      updateHistoryButtons();
      renderAllViews();
      renderPreviewFrame();
      return;
    }

    if (state.edl) {
      const next = EDL.serializeEdlForApi(state.edl);
      next.cuts = next.cuts.filter((c) => c.clipId !== clipId);
      setEdl(next, true);
    }
    state.lastAudioFingerprint = "";
    runListenAndScout({ trigger: "clip_change", force: true }).catch(() => {});
  }

  function moveClip(clipId, delta) {
    const idx = state.clips.findIndex((c) => c.clipId === clipId);
    const target = idx + delta;
    if (idx === -1 || target < 0 || target >= state.clips.length) return;
    const [item] = state.clips.splice(idx, 1);
    state.clips.splice(target, 0, item);
    refreshClipsMap();
    renderClipList();
  }

  /* --------------------------------------------------------------------------
     Agent 1 & Agent 2: Zero-Prompt Audio Listener + Style Pack & Asset Scout
     -------------------------------------------------------------------------- */
  function getClipsFingerprint(clips) {
    return (Array.isArray(clips) ? clips : [])
      .map((c) => `${c.clipId}:${c.fileName}:${c.durationSec}`)
      .join("|");
  }

  function resetListenScoutState() {
    state.listenGeneration += 1;
    state.isListenRunning = false;
    state.lastAudioFingerprint = "";
    state.lastAudioExtraction = null;
    state.listenAnalysis = null;
    state.scoutReport = null;
    state.lastListenCostTelemetry = null;
    state.lastSynthCostTelemetry = null;
    state.activeDagSession = null;
    if (dom.listenScoutCard) {
      dom.listenScoutCard.classList.add("hidden");
      dom.listenScoutCard.classList.remove("listening");
    }
    if (dom.dagTelemetryBox) {
      dom.dagTelemetryBox.classList.add("hidden");
    }
    if (dom.listenScoutTags) {
      dom.listenScoutTags.innerHTML = "";
      dom.listenScoutTags.classList.add("hidden");
    }
  }

  function renderListenScoutCard(opts) {
    if (!dom.listenScoutCard) return;
    const cfg = opts || {};
    dom.listenScoutCard.classList.remove("hidden");
    dom.listenScoutCard.classList.toggle("listening", Boolean(cfg.listening));
    if (dom.listenScoutStatusBadge) {
      dom.listenScoutStatusBadge.textContent = cfg.badge || "Ready";
    }
    if (dom.listenScoutSummary) {
      dom.listenScoutSummary.textContent = cfg.summary || "";
    }
    if (dom.listenScoutPackBadge) {
      dom.listenScoutPackBadge.textContent = cfg.packLabel || "Style: 2D Motion";
    }
    if (dom.listenScoutApplyBtn) {
      dom.listenScoutApplyBtn.disabled = Boolean(cfg.listening || !state.scoutReport);
    }
    if (dom.listenScoutRefreshBtn) {
      dom.listenScoutRefreshBtn.disabled = Boolean(cfg.listening);
    }
    if (dom.listenScoutTags) {
      const tags = Array.isArray(cfg.tags) ? cfg.tags.filter(Boolean) : [];
      if (tags.length > 0) {
        dom.listenScoutTags.innerHTML = tags
          .slice(0, 6)
          .map((t) => `<span class="listen-scout-tag">${escapeHtml(t)}</span>`)
          .join("");
        dom.listenScoutTags.classList.remove("hidden");
      } else {
        dom.listenScoutTags.innerHTML = "";
        dom.listenScoutTags.classList.add("hidden");
      }
    }
  }

  function hasUserCustomizedEdl(edl) {
    if (!edl) return false;
    const lockedCut = (edl.cuts || []).some((c) => Boolean(c && c.userLocked));
    const lockedCap = (edl.captions || []).some((c) => Boolean(c && c.userLocked));
    const lockedOv = (edl.overlays || []).some((o) => Boolean(o && o.userLocked));
    return lockedCut || lockedCap || lockedOv || (edl.captions || []).length > 0 || (edl.overlays || []).length > 0;
  }

  function applyScoutedStyleSelection(scoutReport) {
    if (!scoutReport || !scoutReport.selectedTemplate || !Templates) return;
    const tpl = scoutReport.selectedTemplate;
    syncTemplateUI(tpl.isDynamic ? tpl.family : tpl.id);
    if (dom.cloudTemplateSelect) {
      dom.cloudTemplateSelect.value = tpl.isDynamic ? tpl.id : "";
    }
    if (tpl.presetName) {
      state.selectedPreset = tpl.presetName;
      if (dom.presetStrip) {
        dom.presetStrip.querySelectorAll(".preset-pill").forEach((p) => {
          p.classList.toggle("active", p.dataset.preset === tpl.presetName);
        });
      }
    }
    if (tpl.captionOptions) {
      state.captionOptions = { ...tpl.captionOptions };
      syncCaptionControlsUI();
    }
    if (state.edl && !hasUserCustomizedEdl(state.edl)) {
      state.edl.templateId = tpl.showBrandCorner ? "brand" : tpl.id;
      state.edl.activeCloudTemplateId = tpl.isDynamic ? tpl.id : "";
      state.edl.stylePreset = tpl.presetName || state.selectedPreset;
      if (tpl.colorGrade) state.edl.colorGrade = tpl.colorGrade;
      if (typeof tpl.vignette === "boolean") state.edl.vignette = tpl.vignette;
      if (tpl.musicMood && !state.edl.musicTrack) {
        if (dom.aiMusicBpm && tpl.musicMood.targetBpm) dom.aiMusicBpm.value = String(tpl.musicMood.targetBpm);
        if (dom.aiMusicPrompt && tpl.musicMood.mood && !dom.aiMusicPrompt.value.trim()) {
          dom.aiMusicPrompt.value = tpl.musicMood.mood;
        }
      }
      const brollSources = Array.isArray(scoutReport.brollHooks) && scoutReport.brollHooks.length > 0
        ? scoutReport.brollHooks
        : Array.isArray(tpl.brollHooks)
        ? tpl.brollHooks.map((kw, i) => ({
            startSec: Math.round((i + 0.5) * 1.6 * 100) / 100,
            endSec: Math.round(((i + 0.5) * 1.6 + 2.2) * 100) / 100,
            keywordPrompt: kw
          }))
        : [];
      if (brollSources.length > 0) {
        state.edl.brollSuggestions = brollSources.map((h) => ({
          startSec: h.startSec,
          endSec: h.endSec,
          prompt: h.keywordPrompt,
          kenBurns: "zoom_in"
        }));
      }
      renderPreviewFrame();
      if (typeof renderAiAssetsPanel === "function") renderAiAssetsPanel();
    }
  }

  async function runListenAndScout(options) {
    const opts = options && typeof options === "object" ? options : {};
    if (state.clips.length === 0) {
      resetListenScoutState();
      return null;
    }

    const gen = ++state.listenGeneration;
    const fp = getClipsFingerprint(state.clips);
    const hasOnlyDemos = state.clips.every((c) => c.isDemo);

    state.isListenRunning = true;
    renderListenScoutCard({
      listening: true,
      badge: "Listening...",
      summary: "Agent 1 analyzing speech, silence gaps, energy spikes & entity triggers...",
      packLabel: "Scouting Style Packs...",
      tags: []
    });

    try {
      let audioResult =
        !opts.force && state.lastAudioFingerprint === fp && state.lastAudioExtraction
          ? state.lastAudioExtraction
          : null;

      if (!audioResult) {
        audioResult = await EDL.extractConcatenatedAudioWav(state.clips, (msg) => {
          if (gen !== state.listenGeneration) return;
          renderListenScoutCard({
            listening: true,
            badge: "Agent 1 DSP",
            summary: msg,
            packLabel: "Extracting 16kHz Audio...",
            tags: []
          });
        });
        if (gen !== state.listenGeneration) return null;
        state.lastAudioFingerprint = fp;
        state.lastAudioExtraction = audioResult;
      }

      const payload = EDL.buildListenAnalyzePayload(state.clips, audioResult, {
        aspectRatio: state.aspectRatio || "9:16"
      });

      let listenData = null;
      if (!hasOnlyDemos) {
        try {
          const res = await fetch(`${API_BASE}/listen-analyze`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (res.ok) {
            listenData = await res.json().catch(() => null);
          }
        } catch (apiErr) {
          console.warn("[TaxtronStudio] /api/listen-analyze fallback to local DSP:", apiErr?.message || apiErr);
        }
      }

      if (gen !== state.listenGeneration) return null;

      if (!listenData || typeof listenData !== "object") {
        const totalDur = audioResult.totalAudioDurationSec || state.clips.reduce((acc, c) => acc + c.durationSec, 0);
        listenData = {
          agent: "agent-1-audio-listener",
          provider: "client-dsp",
          model: hasOnlyDemos ? "demo-signal" : "client-dsp-fallback",
          degraded: !hasOnlyDemos,
          totalDurationSec: totalDur,
          hasSpeech: audioResult.hasAudio,
          transcript: "",
          language: "en",
          script: "latin",
          topic: hasOnlyDemos ? "finance" : "general",
          tone: audioResult.audioStats?.estimatedCadence === "fast" ? "high_energy" : "conversational",
          wordsPerMinute: audioResult.hasAudio ? 125 : 0,
          summary: hasOnlyDemos
            ? "Demo Reel detected: finance/growth metrics & hook cadence."
            : `Local audio DSP: ${(audioResult.combinedSilenceGaps || []).length} pause(s), ${(audioResult.combinedEnergySpikes || []).length} peak(s).`,
          words: [],
          phrases: [],
          silenceGaps: audioResult.combinedSilenceGaps || [],
          energySpikes: audioResult.combinedEnergySpikes || [],
          entityTriggers: [],
          brollHooks: [],
          audioStats: audioResult.audioStats || null
        };
      }

      state.listenAnalysis = listenData;
      state.lastListenCostTelemetry = listenData.costTelemetry || null;

      let scoutReport =
        Templates && typeof Templates.scoreAndSelectStylePack === "function"
          ? Templates.scoreAndSelectStylePack(listenData, {
              aspectRatio: state.aspectRatio || "9:16"
            })
          : null;

      // Agent 3: Auto-synthesize a compact (< 15 KB) Layer 3 Style Pack when Agent 2 confidence is below threshold
      if (scoutReport && scoutReport.needsSynthesis && Templates) {
        renderListenScoutCard({
          listening: true,
          badge: "Agent 3",
          summary: "No existing Style Pack matched confidently — synthesizing custom Layer 3 Style Pack...",
          packLabel: "Synthesizing Pack...",
          tags: []
        });

        let synthPack = null;
        if (!hasOnlyDemos && typeof Templates.buildSynthesizeStylePackPayload === "function") {
          try {
            const synthPayload = Templates.buildSynthesizeStylePackPayload(listenData, scoutReport, {
              aspectRatio: state.aspectRatio || "9:16"
            });
            if (state.lastListenCostTelemetry) {
              synthPayload.priorCostTelemetry = state.lastListenCostTelemetry;
            }
            const synthRes = await fetch(`${API_BASE}/generate-template`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(synthPayload)
            });
            if (synthRes.ok) {
              const synthData = await synthRes.json().catch(() => null);
              if (synthData && synthData.costTelemetry) {
                state.lastSynthCostTelemetry = synthData.costTelemetry;
              }
              if (synthData && (synthData.stylePack || synthData.template)) {
                synthPack = synthData.stylePack || synthData.template;
              }
            }
          } catch (synthErr) {
            console.warn("[TaxtronStudio] Agent 3 remote synthesis fallback:", synthErr?.message || synthErr);
          }
        }
        if (gen !== state.listenGeneration) return null;

        if (!synthPack && typeof Templates.buildFallbackSynthesizedPack === "function") {
          synthPack = Templates.buildFallbackSynthesizedPack(listenData, {
            aspectRatio: state.aspectRatio || "9:16"
          });
        }

        if (synthPack && typeof Templates.registerDynamicTemplates === "function") {
          const sizeCheck =
            typeof Templates.validateStylePackSize === "function"
              ? Templates.validateStylePackSize(synthPack)
              : { ok: true, byteSize: 0 };
          if (sizeCheck.ok) {
            const registered = Templates.registerDynamicTemplates([synthPack]);
            if (registered.length > 0) {
              const reg = registered[0];
              scoutReport = {
                ...scoutReport,
                selectedTemplateId: reg.id,
                selectedTemplate: reg,
                confidence: Math.max(0.78, Number(scoutReport.confidence) || 0.78),
                needsSynthesis: false,
                synthesized: true,
                source: "agent-3-synthesizer",
                reasons: ["Agent 3 synthesized Layer 3 Style Pack", ...(scoutReport.reasons || []).slice(0, 2)]
              };
              if (window.TaxtronFirebase && typeof window.TaxtronFirebase.saveAutoSynthesizedTemplate === "function") {
                window.TaxtronFirebase.saveAutoSynthesizedTemplate(synthPack).catch((saveErr) => {
                  console.warn("[Taxtron Agent 3 Save]", saveErr?.message || saveErr);
                });
              }
            }
          }
        }
      }

      state.scoutReport = scoutReport;
      if (scoutReport) {
        applyScoutedStyleSelection(scoutReport);
      }

      // Agent 5: Continuity & Sound Surgeon (±0.08s cut snap, J/L audio overlap, -14 LUFS ducking plan)
      let surgeonReport = null;
      if (state.edl && EDL && typeof EDL.applyContinuityAndSoundSurgeon === "function") {
        surgeonReport = EDL.applyContinuityAndSoundSurgeon(state.edl, state.clipsMap, {
          listenAnalysis: listenData,
          audioOffsets: audioResult.audioOffsets,
          musicBpm:
            (state.edl.musicTrack && state.edl.musicTrack.bpm) ||
            (scoutReport && scoutReport.selectedTemplate && scoutReport.selectedTemplate.musicMood
              ? scoutReport.selectedTemplate.musicMood.targetBpm
              : 0),
          ensureFullCoverage: false
        });
        if (!hasUserCustomizedEdl(state.edl)) {
          let nextSurgeonEdl = surgeonReport.edl;
          if (
            Array.isArray(listenData.words) &&
            listenData.words.length > 0 &&
            (!nextSurgeonEdl.captions || nextSurgeonEdl.captions.length === 0) &&
            typeof EDL.buildCaptionsFromListenAnalysis === "function"
          ) {
            const whisperCaps = EDL.buildCaptionsFromListenAnalysis(
              listenData,
              nextSurgeonEdl.cuts,
              audioResult.audioOffsets
            );
            if (whisperCaps.length > 0) {
              nextSurgeonEdl = EDL.normalizeEdl(
                { ...nextSurgeonEdl, captions: whisperCaps },
                state.clipsMap,
                { ensureFullCoverage: false }
              );
            }
          }
          state.edl = nextSurgeonEdl;
          renderAllViews();
          renderPreviewFrame();
        }
      }

      const confPct = scoutReport ? Math.round((scoutReport.confidence || 0) * 100) : 0;
      const gapsCount = Array.isArray(listenData.silenceGaps) ? listenData.silenceGaps.length : 0;
      const spikesCount = Array.isArray(listenData.energySpikes) ? listenData.energySpikes.length : 0;
      const entCount = Array.isArray(listenData.entityTriggers) ? listenData.entityTriggers.length : 0;
      const langTag = `${String(listenData.language || "en").toUpperCase()}/${String(listenData.script || "latin")}`;
      const wpmTag = listenData.wordsPerMinute ? `${listenData.wordsPerMinute} WPM` : "Visual";

      const detailTags = [
        ...(scoutReport && scoutReport.synthesized ? ["✨ Agent 3 Pack"] : []),
        `${gapsCount} silence gap${gapsCount === 1 ? "" : "s"}`,
        `${spikesCount} energy peak${spikesCount === 1 ? "" : "s"}`,
        `${entCount} entity trigger${entCount === 1 ? "" : "s"}`,
        ...(surgeonReport && surgeonReport.snappedCount > 0 ? [`⚡ ${surgeonReport.snappedCount} cut snapped`] : []),
        ...(surgeonReport ? ["🔊 -14 LUFS"] : []),
        ...(listenData.entityTriggers || []).slice(0, 2).map((e) => `⚡ ${e.text}`),
        ...((scoutReport && scoutReport.brollHooks) || []).slice(0, 1).map((h) => `🎬 ${h.keywordPrompt}`)
      ];

      const packLabel = scoutReport
        ? `${scoutReport.synthesized ? "Synthesized" : "Pack"}: ${scoutReport.selectedTemplate?.label || scoutReport.selectedTemplateId} (${confPct}%)`
        : "Pack: 2D Motion";

      renderListenScoutCard({
        listening: false,
        badge: `${langTag} • ${wpmTag}`,
        summary: listenData.summary || "Audio signals analyzed & Layer 3 Style Pack matched.",
        packLabel,
        tags: detailTags
      });

      if (dom.audioSyncTag && listenData.hasSpeech) {
        dom.audioSyncTag.textContent = `Audio Listened (${langTag})`;
      }

      if (opts.trigger === "clip_drop" && scoutReport?.selectedTemplate?.label) {
        const actionVerb = scoutReport.synthesized ? "Synthesized" : "Auto-selected";
        showToast(
          `Audio listened (${wpmTag}) • ${actionVerb} "${scoutReport.selectedTemplate.label}" (${confPct}% match)`,
          "gold"
        );
      }

      return { listenAnalysis: listenData, scoutReport };
    } finally {
      if (gen === state.listenGeneration) {
        state.isListenRunning = false;
      }
    }
  }

  /* --------------------------------------------------------------------------
     True One-Click Auto-Edit + Automated Self-Review & Repair Loop
     (POST https://project-0wxuy.vercel.app/api/auto-edit -> reviewAndRepairEdit)
     -------------------------------------------------------------------------- */
  // What each Auto-Direct step means, in plain words (the technical detail stays in the tooltip).
  const PLAIN_DIRECTOR_STEPS = {
    "1/6": "Listening to your video...",
    "2/6": "Planning cuts, captions and effects...",
    "3/6": "Lining cuts up with pauses and beats...",
    "4/6": "Checking the edit for mistakes...",
    "5/6": "Fixing a few small issues...",
    "6/6": "Putting the edit on your timeline..."
  };

  function setDirectorStage(stepTag, statusMsg, btnLabel) {
    if (dom.directorStepPill && stepTag) {
      dom.directorStepPill.textContent = stepTag;
    }
    if (dom.directorStatusText && statusMsg) {
      dom.directorStatusText.textContent = PLAIN_DIRECTOR_STEPS[stepTag] || statusMsg;
      dom.directorStatusText.title = statusMsg;
    }
    if (dom.autoEditBtnLabel && btnLabel) {
      dom.autoEditBtnLabel.textContent = btnLabel;
    }
  }

  function setAiControlsLocked(locked) {
    dom.autoEditBtn.disabled = locked;
    if (dom.brandPrPresetBtn) dom.brandPrPresetBtn.disabled = locked;
    if (dom.templateStrip) {
      dom.templateStrip.querySelectorAll(".template-pill").forEach((b) => {
        b.disabled = locked;
      });
    }
  }

  async function fetchAutoEditWithRetry(payload, onAttempt) {
    const maxAttempts = 3;
    let lastError = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      if (attempt > 1 && typeof onAttempt === "function") {
        onAttempt(attempt, maxAttempts);
      }
      try {
        // Send the signed-in user's token so the run is charged to their wallet / AI plan.
        // Without it the server treats the run as an anonymous free run and credits never change.
        const headers = Exporter && typeof Exporter.getAuthHeaders === "function"
          ? await Exporter.getAuthHeaders().catch(() => ({ "Content-Type": "application/json" }))
          : { "Content-Type": "application/json" };
        const res = await fetch(`${API_BASE}/auto-edit`, {
          method: "POST",
          headers,
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 402) {
          const err = new Error(
            data.code === "AI_BALANCE_LOW"
              ? "Your AI balance is too low for AI Auto-Cut. Add balance on the Pricing page (belvoid.com/pricing)."
              : `Not enough AI credits for AI Auto-Cut (needs ${data.required || 12}, you have ${Number(data.balance) || 0}). Get a plan on the Pricing page (belvoid.com/pricing). Editing and browser export stay free.`
          );
          err.code = data.code || "INSUFFICIENT_CREDITS";
          throw err;
        }

        const isTransientHttp = res.status === 429 || res.status >= 500;
        if (!res.ok) {
          const err = new Error(data.error || `AI Director request failed (HTTP ${res.status}).`);
          if (isTransientHttp && attempt < maxAttempts) {
            lastError = err;
            await new Promise((r) => setTimeout(r, 850 * attempt));
            continue;
          }
          throw err;
        }

        if (!data || !data.edl || !Array.isArray(data.edl.cuts)) {
          const err = new Error("The AI couldn't finish planning this edit. Please try again.");
          if (attempt < maxAttempts) {
            lastError = err;
            await new Promise((r) => setTimeout(r, 750 * attempt));
            continue;
          }
          throw err;
        }

        return data;
      } catch (err) {
        lastError = err;
        const isNetworkErr = err && (err.name === "TypeError" || /network|fetch|timeout/i.test(String(err.message)));
        if (isNetworkErr && attempt < maxAttempts) {
          await new Promise((r) => setTimeout(r, 900 * attempt));
          continue;
        }
        if (attempt >= maxAttempts) {
          throw lastError;
        }
        throw err;
      }
    }
    throw lastError || new Error("AI Director request failed after retries.");
  }

  function collectPriorCostTelemetry() {
    const entries = [];
    const pushFrom = (src) => {
      if (!src || typeof src !== "object") return;
      if (Array.isArray(src.entries)) {
        for (const e of src.entries) {
          if (e && typeof e === "object") entries.push(e);
        }
      }
    };
    pushFrom(state.lastListenCostTelemetry);
    pushFrom(state.lastSynthCostTelemetry);
    if (entries.length === 0) return null;
    const totalCostUsd = entries.reduce((s, e) => s + (Number(e.costUsd) || 0), 0);
    const totalCostInr = entries.reduce((s, e) => s + (Number(e.costInr) || 0), 0);
    return {
      entries,
      totalCostUsd: Math.round(totalCostUsd * 1000000) / 1000000,
      totalCostInr: Math.round(totalCostInr * 10000) / 10000
    };
  }

  function renderDagTelemetry(telemetry) {
    if (!dom.dagTelemetryBox || !telemetry) return;
    const cc = telemetry.costControl || {};
    const costInr = Number(cc.totalCostInr) || 0;
    const targetInr = Number(cc.targetInr) || 13;
    const ceilingInr = Number(cc.ceilingInr) || 28;
    const withinTarget = costInr <= targetInr;

    dom.dagTelemetryBox.classList.remove("hidden");
    dom.dagTelemetryBox.classList.toggle("budget-warn", !withinTarget);
    if (dom.dagCostBadge) {
      dom.dagCostBadge.classList.toggle("over-target", !withinTarget);
      dom.dagCostBadge.textContent = `₹${costInr.toFixed(2)} / ₹${targetInr} target (≤₹${ceilingInr})`;
    }
    if (dom.dagAgentTrail) {
      const dirModel = telemetry.directorModel || "gemini-3.8-flash";
      const qaScore = Number.isFinite(Number(telemetry.qaScore)) ? `${telemetry.qaScore}/100` : "OK";
      const modeTag = telemetry.zeroPromptMode ? "Zero-Prompt" : "Custom Prompt";
      const downgradeTag = cc.downgradedToFlash ? " • Flash-Downgraded" : "";
      const capTag = cc.hardCapTriggered ? " • Hard Cap Active" : "";
      dom.dagAgentTrail.textContent = `${modeTag} • Director: ${dirModel} • QA: ${qaScore} • Pack: ${telemetry.templateId || "2d"}${downgradeTag}${capTag}`;
    }
  }

  async function runAiDirector() {
    if (state.isAiRunning) return;
    if (state.clips.length === 0) {
      showToast("Add a video first: upload a clip, or click ✦ Try Sample Reel to practise.", "error");
      return;
    }

    stopPlayback();
    state.isAiRunning = true;
    setAiControlsLocked(true);

    // Zero-Bleed RPD Guard: enforce daily AI-draft quota per user before hitting Gemini
    const fb = window.TaxtronFirebase;
    if (fb && typeof fb.checkAndConsumeAiDraftQuota === "function") {
      try {
        const quota = await fb.checkAndConsumeAiDraftQuota();
        if (quota && quota.allowed === false) {
          state.isAiRunning = false;
          setAiControlsLocked(false);
          showToast(
            quota.message ||
              `Daily free AI draft limit (${quota.limit || 15}/day) reached. Unlock Pro credits or try again tomorrow!`,
            "error"
          );
          return;
        }
      } catch (qErr) {
        console.warn("[TaxtronStudio] AI quota check fallback:", qErr);
      }
    }

    const dagStartMs = Date.now();
    const dagJobId = `txd_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    dom.directorStatus.classList.remove("hidden");
    setDirectorStage("1/6", "Agent 8 DAG Boss: checking audio perception & Style Pack...", "1/6 Listening & Scouting...");

    try {
      const fp = getClipsFingerprint(state.clips);

      // Step 1 (Agents 1, 2 & 3): Reuse cached audio/scout or run Listen & Scout automatically
      if (!state.listenAnalysis || !state.scoutReport || state.lastAudioFingerprint !== fp) {
        await runListenAndScout({ trigger: "dag_boss", force: false });
      }

      const audioResult =
        state.lastAudioFingerprint === fp && state.lastAudioExtraction
          ? state.lastAudioExtraction
          : await EDL.extractConcatenatedAudioWav(state.clips, (msg) => {
              setDirectorStage("1/6", msg, "1/6 Analyzing Audio...");
            });
      if (state.lastAudioFingerprint !== fp) {
        state.lastAudioFingerprint = fp;
        state.lastAudioExtraction = audioResult;
      }

      const clipsManifest = state.clips.map((c) => ({
        clipId: c.clipId,
        fileName: c.fileName,
        durationSec: c.durationSec,
        width: c.width,
        height: c.height,
        audioOffsetSec: audioResult.audioOffsets.get(c.clipId) || 0,
        speechSegments:
          (audioResult.speechSegmentsByClip && audioResult.speechSegmentsByClip.get(c.clipId)) ||
          c.speechSegments ||
          []
      }));

      // Default to a clean fresh draft replacement unless the user explicitly enabled Refine mode
      const useRefine = Boolean(dom.refineModeToggle && dom.refineModeToggle.checked && state.edl && state.edl.cuts.length > 0);
      const priorRefineEdl = useRefine ? EDL.serializeEdlForApi(state.edl) : null;
      const rawPromptText = dom.directorPrompt ? dom.directorPrompt.value.trim() : "";
      const zeroPromptMode = !rawPromptText;
      const scoutedTpl = state.scoutReport && state.scoutReport.selectedTemplate ? state.scoutReport.selectedTemplate : null;
      const effectivePreset = (scoutedTpl && scoutedTpl.presetName) || state.selectedPreset;
      const promptText = rawPromptText;

      setDirectorStage(
        "2/6",
        audioResult.hasAudio
          ? "Agents 4, 6 & 7: Directing, QA reviewing & enforcing ₹13 target..."
          : "Agents 4, 6 & 7: Directing visual cuts & enforcing ₹13 target...",
        "2/6 Directing & QA..."
      );

      const availableTemplates =
        Templates && typeof Templates.getAvailableTemplatesForApi === "function"
          ? Templates.getAvailableTemplatesForApi(
              promptText || (state.listenAnalysis && `${state.listenAnalysis.topic || ""} ${state.listenAnalysis.summary || ""}`) || ""
            )
          : [];
      const availableMusic = (state.cloudMusic || []).slice(0, 20).map((m) => ({
        id: m.id,
        title: m.title,
        mood: m.mood || "",
        bpm: Number(m.bpm) || 110,
        tags: Array.isArray(m.tags) ? m.tags : []
      }));

      const compactListenAnalysis = state.listenAnalysis
        ? {
            topic: state.listenAnalysis.topic || "general",
            tone: state.listenAnalysis.tone || "conversational",
            script: state.listenAnalysis.script || "latin",
            language: state.listenAnalysis.language || "en",
            wordsPerMinute: Number(state.listenAnalysis.wordsPerMinute) || 0,
            summary: String(state.listenAnalysis.summary || "").slice(0, 220),
            silenceGaps: Array.isArray(state.listenAnalysis.silenceGaps) ? state.listenAnalysis.silenceGaps.slice(0, 30) : [],
            energySpikes: Array.isArray(state.listenAnalysis.energySpikes) ? state.listenAnalysis.energySpikes.slice(0, 20) : [],
            entityTriggers: Array.isArray(state.listenAnalysis.entityTriggers) ? state.listenAnalysis.entityTriggers.slice(0, 12) : [],
            brollHooks: Array.isArray(state.listenAnalysis.brollHooks) ? state.listenAnalysis.brollHooks.slice(0, 6) : []
          }
        : null;

      const data = await fetchAutoEditWithRetry(
        {
          jobId: dagJobId,
          clipsManifest,
          prompt: promptText,
          existingEdl: priorRefineEdl,
          audioBase64: audioResult.audioBase64,
          audioMimeType: audioResult.audioMimeType,
          audioSampleRate: audioResult.sampleRate || 16000,
          audioDurationSec: audioResult.totalAudioDurationSec || null,
          stylePreset: effectivePreset,
          aspectRatio: state.aspectRatio || "9:16",
          availableTemplates,
          availableMusic,
          allowAutoTemplateSynthesis: true,
          listenAnalysis: compactListenAnalysis,
          captionOptions: state.captionOptions,
          priorCostTelemetry: collectPriorCostTelemetry()
        },
        (attempt, maxAttempts) => {
          setDirectorStage(
            "2/6",
            `Retrying AI Director automatically (${attempt}/${maxAttempts})...`,
            `2/6 Retrying (${attempt}/${maxAttempts})...`
          );
        }
      );

      const qaReview = data.qaReview || null;
      dom.edlModelBadge.textContent = qaReview && qaReview.surgicalRetryUsed
        ? `${data.model || "Gemini AI"} • QA Patched`
        : data.model || "Gemini AI";
      dom.edlModelBadge.classList.remove("hidden");
      dom.audioSyncTag.textContent = audioResult.hasAudio
        ? `Audio Synced (${Math.round((audioResult.sampleRate || 16000) / 1000)}kHz)`
        : "Visual B-Roll Mode";

      // Cleanly reset transient draft state so re-running Auto-Direct never stacks stale selections/cuts
      state.selectedItem = { type: null, index: -1 };
      state.currentTime = 0;
      state.activeCutIndex = -1;

      // Register & persist any autonomously synthesized template returned by /api/auto-edit
      let synthesizedNote = "";
      let resolvedTemplateId = (scoutedTpl && scoutedTpl.id) || state.selectedTemplate;
      if (data.synthesizedTemplate && Templates && typeof Templates.registerDynamicTemplates === "function") {
        const registered = Templates.registerDynamicTemplates([data.synthesizedTemplate]);
        if (registered.length > 0) {
          resolvedTemplateId = registered[0].id;
          synthesizedNote = `Synthesized new template "${registered[0].label}"`;
          // Persist safely to Firestore edit_templates/{id} (source: "auto-director") in background
          if (window.TaxtronFirebase && typeof window.TaxtronFirebase.saveAutoSynthesizedTemplate === "function") {
            window.TaxtronFirebase.saveAutoSynthesizedTemplate(data.synthesizedTemplate).catch((saveErr) => {
              console.warn("[Taxtron Auto-Template Save]", saveErr?.message || saveErr);
            });
          }
        }
      } else if (data.matchedTemplateId && Templates) {
        resolvedTemplateId = data.matchedTemplateId;
      }

      setDirectorStage("3/6", "Agent 5: Snapping cuts to beats/pauses & mastering -14 LUFS...", "3/6 Sound Surgery...");
      const activeTpl = Templates ? Templates.getTemplate(resolvedTemplateId) : null;
      const mergedAiEdl =
        priorRefineEdl && typeof EDL.mergeUserLockedItems === "function"
          ? EDL.mergeUserLockedItems(priorRefineEdl, data.edl)
          : data.edl;
      const rawDraftEdl = {
        ...mergedAiEdl,
        templateId: activeTpl && activeTpl.showBrandCorner ? "brand" : resolvedTemplateId,
        activeCloudTemplateId: activeTpl && activeTpl.isDynamic ? activeTpl.id : (mergedAiEdl.activeCloudTemplateId || ""),
        vignette:
          typeof mergedAiEdl.vignette === "boolean"
            ? mergedAiEdl.vignette
            : Boolean(activeTpl && activeTpl.vignette),
        brandCornerTag:
          activeTpl && activeTpl.showBrandCorner
            ? String(activeTpl.cornerLabel || mergedAiEdl.projectTitle || "TAXTRON BRAND").slice(0, 26)
            : ""
      };
      const surgeonDraft =
        EDL && typeof EDL.applyContinuityAndSoundSurgeon === "function"
          ? EDL.applyContinuityAndSoundSurgeon(rawDraftEdl, state.clipsMap, {
              listenAnalysis: state.listenAnalysis,
              audioOffsets: audioResult.audioOffsets,
              musicBpm:
                (rawDraftEdl.musicTrack && rawDraftEdl.musicTrack.bpm) ||
                (activeTpl && activeTpl.musicMood ? activeTpl.musicMood.targetBpm : 0),
              ensureFullCoverage: true
            })
          : null;
      const draftEdl = surgeonDraft ? surgeonDraft.edl : rawDraftEdl;
      const targetCaptionOptions = activeTpl ? { ...activeTpl.captionOptions } : { ...state.captionOptions };

      // Step 4 & 5: Automated Self-Review & Iterative Repair Loop (up to 3 cycles with visual Canvas QA)
      setDirectorStage("4/6", "Visual QA: cross-checking timeline & sampled frames...", "4/6 Visual QA...");

      const review = await EDL.reviewAndRepairEdit({
        turnType: "ai_director",
        rawEdl: draftEdl,
        clipsMap: state.clipsMap,
        captionOptions: targetCaptionOptions,
        getVideoElement: (clipId) => state.videoElements.get(clipId) || null,
        aspectRatio: state.aspectRatio,
        showCaptions: state.showCaptions,
        showOverlays: state.showOverlays,
        ensureFullCoverage: true,
        maxPasses: 3,
        onStage: (stage, message, pass) => {
          if (stage === "repairing") {
            setDirectorStage("5/6", message, `5/6 Repairing (${pass}/3)...`);
          } else {
            setDirectorStage("4/6", message, "4/6 Visual QA...");
          }
        }
      });

      // Step 6: Finalize, display telemetry, and persist to edit_jobs/{jobId} & edit_templates
      setDirectorStage("6/6", "Agent 7 & 8: Logging telemetry & applying verified timeline...", "6/6 Finalizing...");
      state.captionOptions = review.captionOptions;
      syncCaptionControlsUI();
      if (activeTpl) {
        syncTemplateUI(activeTpl.isDynamic ? activeTpl.family : activeTpl.id);
        if (dom.cloudTemplateSelect && activeTpl.isDynamic) {
          dom.cloudTemplateSelect.value = activeTpl.id;
        }
      }

      // Commit cleanly without double-notifying fixes; then display the full self-review report
      setEdl(review.edl, true, { ensureFullCoverage: false, turnType: "ai_director", notifyFixes: false });
      applyCrossCheckReport(review, { forceShow: review.repairs.length > 0, notifyFixes: false });

      const costControl = data.costControl || {
        targetInr: 13,
        ceilingInr: 28,
        totalCostUsd: 0,
        totalCostInr: 0,
        withinTarget: true,
        withinCeiling: true,
        downgradedToFlash: false,
        hardCapTriggered: false,
        modelsUsed: data.modelsUsed || [data.model || "gemini-3.8-flash"]
      };
      const effectiveQaScore =
        qaReview && Number.isFinite(Number(qaReview.qaScore))
          ? Number(qaReview.qaScore)
          : review.ok
          ? 95
          : 78;

      const dagTelemetry = {
        jobId: dagJobId,
        runId: data.runId || dagJobId,
        zeroPromptMode,
        durationMs: Date.now() - dagStartMs,
        directorModel: data.model || "gemini-3.8-flash",
        reviewerModel: (qaReview && qaReview.reviewerModel) || "deterministic-fallback",
        surgicalRetryUsed: Boolean(qaReview && qaReview.surgicalRetryUsed),
        qaScore: effectiveQaScore,
        templateId: resolvedTemplateId,
        templateSource: activeTpl && activeTpl.isDynamic ? "edit_templates" : "built_in",
        costControl,
        agents: {
          agent1_listener: state.listenAnalysis?.model || "client-dsp",
          agent2_scout: state.scoutReport?.selectedTemplateId || resolvedTemplateId,
          agent3_synth: state.scoutReport?.synthesized ? (state.scoutReport?.selectedTemplateId || resolvedTemplateId) : null,
          agent4_director: data.model || "gemini-3.8-flash",
          agent5_surgeon: surgeonDraft ? `${surgeonDraft.snappedCount || 0} snapped` : "applied",
          agent6_qa: (qaReview && qaReview.reviewerModel) || "deterministic",
          agent7_cost: `₹${Number(costControl.totalCostInr || 0).toFixed(2)}/${costControl.targetInr || 13}`,
          agent8_boss: "completed"
        }
      };

      state.activeDagSession = {
        jobId: dagJobId,
        templateId: resolvedTemplateId,
        isDynamicTemplate: Boolean(activeTpl && activeTpl.isDynamic),
        cutsCount: state.edl.cuts.length,
        manualEditsCount: 0,
        keptWithoutEditRatio: 1.0,
        qaScore: effectiveQaScore,
        zeroPromptMode,
        costControl,
        agentTelemetry: dagTelemetry
      };

      renderDagTelemetry(dagTelemetry);

      if (state.user && fb && typeof fb.logAgentJobTelemetry === "function") {
        fb.logAgentJobTelemetry({
          jobId: dagJobId,
          projectTitle: state.edl.projectTitle || "Taxtron Reel",
          templateId: resolvedTemplateId,
          zeroPromptMode,
          qaScore: effectiveQaScore,
          keptWithoutEditRatio: 1.0,
          costControl,
          agentTelemetry: dagTelemetry
        }).catch(() => {});
      }

      if (state.user && activeTpl && activeTpl.isDynamic && fb && typeof fb.recordTemplateWinRate === "function") {
        fb.recordTemplateWinRate(activeTpl.id, {
          event: "render",
          retentionScore: effectiveQaScore / 100,
          directorModel: dagTelemetry.directorModel
        }).catch(() => {});
      }

      const costTag = ` • ₹${Number(costControl.totalCostInr || 0).toFixed(2)}`;
      const qaNote = qaReview && qaReview.surgicalRetryUsed ? ` • Agent 6 QA ${qaReview.qaScore}/100` : "";
      const suffix = `${synthesizedNote ? ` • ${synthesizedNote}` : ""}${qaNote}${costTag}`;
      if (review.repairs.length > 0 || synthesizedNote || qaNote) {
        showToast(
          `Zero-Prompt Auto-Direct ready! ${review.summary}${suffix} (${state.edl.cuts.length} cuts, ${state.edl.captions.length} captions, ${state.edl.overlays.length} FX)`,
          "gold"
        );
      } else {
        showToast(
          `Zero-Prompt Auto-Direct ready! ${review.summary}${costTag} (${state.edl.cuts.length} cuts, ${state.edl.captions.length} captions, ${state.edl.overlays.length} FX)`
        );
      }
    } catch (err) {
      console.error("[Taxtron AI Director]", err);
      showToast(err.message || "AI Director encountered an error.", "error");
    } finally {
      state.isAiRunning = false;
      setAiControlsLocked(false);
      dom.autoEditBtnLabel.textContent = "Zero-Prompt Auto-Direct";
      dom.directorStatus.classList.add("hidden");
    }
  }

  /* --------------------------------------------------------------------------
     Playback & Preview Compositor Loop
     -------------------------------------------------------------------------- */
  function syncActiveVideoForTime(editedTime, shouldPlay) {
    if (!state.edl || state.edl.cuts.length === 0) return;
    const mapped = EDL.mapEditedTimeToSource(state.edl, editedTime, state.clipsMap);
    if (!mapped) return;

    const clip = state.clipsMap.get(mapped.cut.clipId);
    const nextVid = clip && !clip.isDemo ? state.videoElements.get(mapped.cut.clipId) || null : null;

    if (state.activeVideoEl && state.activeVideoEl !== nextVid) {
      try {
        state.activeVideoEl.pause();
      } catch {
        // ignore
      }
    }

    const cutChanged = mapped.cutIndex !== state.activeCutIndex;
    state.activeCutIndex = mapped.cutIndex;
    state.activeVideoEl = nextVid;

    if (nextVid) {
      nextVid.muted = state.isMuted;
      nextVid.volume = state.volume;
      const safeTarget = Motion.clampSafeSourceTime(mapped.sourceTime, clip ? clip.durationSec : NaN, nextVid);
      const drift = Math.abs((nextVid.currentTime || 0) - safeTarget);
      if (cutChanged || !shouldPlay || drift > 0.22) {
        try {
          nextVid.currentTime = safeTarget;
        } catch {
          // ignore
        }
      }
      if (shouldPlay && nextVid.paused) {
        nextVid.play().catch(() => {});
      } else if (!shouldPlay && !nextVid.paused) {
        nextVid.pause();
      }
    }
  }

  function renderPreviewFrame() {
    const w = dom.previewCanvas.width;
    const h = dom.previewCanvas.height;

    if (!state.edl || state.edl.cuts.length === 0) {
      previewCtx.fillStyle = "#040812";
      previewCtx.fillRect(0, 0, w, h);
      dom.timecodeDisplay.textContent = "00:00.00 / 00:00.00";
      dom.activeCutBadge.textContent = "No Cuts";
      updatePlayheadUI();
      return;
    }

    const mapped = Motion.renderCompositeFrame(previewCtx, {
      canvasW: w,
      canvasH: h,
      edl: state.edl,
      editedTime: state.currentTime,
      clipsMap: state.clipsMap,
      getVideoElement: (id) => state.videoElements.get(id) || null,
      showCaptions: state.showCaptions,
      showOverlays: state.showOverlays,
      showSafeZones: state.showSafeZones,
      watermark: false,
      aspectRatio: state.aspectRatio,
      captionOptions: state.captionOptions
    });

    dom.timecodeDisplay.textContent = `${EDL.formatTimecode(state.currentTime)} / ${EDL.formatTimecode(state.edl.totalDuration)}`;
    if (mapped) {
      const zTag = mapped.cut.zoomPunch ? " • Zoom" : "";
      dom.activeCutBadge.textContent = `Cut ${mapped.cutIndex + 1}/${state.edl.cuts.length}${zTag}`;
    }
    updatePlayheadUI();
  }

  function startPlayback() {
    if (!state.edl || state.edl.totalDuration <= 0) return;
    if (state.currentTime >= state.edl.totalDuration - 0.03) {
      state.currentTime = 0;
    }
    state.isPlaying = true;
    state.lastFrameTs = performance.now();
    dom.playIcon.classList.add("hidden");
    dom.pauseIcon.classList.remove("hidden");

    syncActiveVideoForTime(state.currentTime, true);

    const tick = (now) => {
      if (!state.isPlaying) return;
      const dt = Math.min(0.1, (now - state.lastFrameTs) / 1000);
      state.lastFrameTs = now;
      state.currentTime += dt;

      if (state.currentTime >= state.edl.totalDuration) {
        state.currentTime = state.edl.totalDuration;
        renderPreviewFrame();
        stopPlayback();
        return;
      }

      syncActiveVideoForTime(state.currentTime, true);
      renderPreviewFrame();
      state.rafId = requestAnimationFrame(tick);
    };

    state.rafId = requestAnimationFrame(tick);
  }

  function stopPlayback() {
    state.isPlaying = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (state.activeVideoEl) {
      try {
        state.activeVideoEl.pause();
      } catch {
        // ignore
      }
    }
    dom.playIcon.classList.remove("hidden");
    dom.pauseIcon.classList.add("hidden");
  }

  function seekTo(sec) {
    if (!state.edl) return;
    state.currentTime = EDL.clamp(sec, 0, Math.max(0, state.edl.totalDuration));
    syncActiveVideoForTime(state.currentTime, state.isPlaying);
    renderPreviewFrame();
  }

  function setAspectRatio(ratio) {
    if (!PREVIEW_SIZES[ratio]) return;
    state.aspectRatio = ratio;
    const dim = PREVIEW_SIZES[ratio];
    dom.previewCanvas.width = dim.width;
    dom.previewCanvas.height = dim.height;
    dom.canvasFrame.dataset.aspect = ratio;
    dom.stageResBadge.textContent = `${ratio} • Web Lite`;
    dom.aspectBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.aspect === ratio));
    syncCaptionControlsUI();
    renderPreviewFrame();
  }

  /* --------------------------------------------------------------------------
     UI Rendering: Media Bin, Inspector, Timeline
     -------------------------------------------------------------------------- */
  function renderAllViews() {
    renderClipList();
    renderCutsInspector();
    renderCaptionsInspector();
    renderOverlaysInspector();
    if (typeof renderAiAssetsPanel === "function") renderAiAssetsPanel();
    renderTimeline();
  }

  function renderClipList() {
    if (state.clips.length === 0) {
      dom.clipList.innerHTML =
        '<div class="empty-hint empty-steps"><strong>Make your first edit in 3 steps</strong>' +
        '<ol><li>Upload a clip, or try the sample reel.</li>' +
        '<li>Pick an <strong>AI recipe</strong> below.</li>' +
        '<li>Press <strong>Auto-Direct</strong>, then <strong>Export</strong>.</li></ol>' +
        '<span class="empty-steps-tip">Press <kbd>?</kbd> for keyboard shortcuts.</span></div>';
      return;
    }

    dom.clipList.innerHTML = state.clips
      .map(
        (clip, idx) => `
      <div class="clip-card" data-clip-id="${escapeHtml(clip.clipId)}">
        <img class="clip-thumb" src="${escapeHtml(clip.thumbUrl || "/∫.png")}" alt="${escapeHtml(clip.fileName)}" />
        <div class="clip-info">
          <div class="clip-name" title="${escapeHtml(clip.fileName)}">${escapeHtml(clip.fileName)}</div>
          <div class="clip-meta">${escapeHtml(clip.clipId)} • ${clip.durationSec.toFixed(1)}s • ${clip.width}×${clip.height}</div>
        </div>
        <div class="clip-actions">
          <button type="button" class="clip-mini-btn" data-clip-move="up" data-clip-id="${escapeHtml(clip.clipId)}" title="Move up" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button type="button" class="clip-mini-btn" data-clip-move="down" data-clip-id="${escapeHtml(clip.clipId)}" title="Move down" ${idx === state.clips.length - 1 ? "disabled" : ""}>↓</button>
          <button type="button" class="clip-mini-btn del" data-clip-del="${escapeHtml(clip.clipId)}" title="Remove clip">✕</button>
        </div>
      </div>`
      )
      .join("");
  }

  function renderCutsInspector() {
    const cuts = state.edl ? state.edl.cuts : [];
    dom.cutsCountBadge.textContent = String(cuts.length);

    if (!cuts.length) {
      dom.cutsInspectorList.innerHTML = '<div class="empty-hint">Upload clips to inspect and trim cuts.</div>';
      return;
    }

    const clipOptions = (selectedId) =>
      state.clips
        .map(
          (c) =>
            `<option value="${escapeHtml(c.clipId)}" ${c.clipId === selectedId ? "selected" : ""}>${escapeHtml(c.fileName)} (${c.durationSec.toFixed(1)}s)</option>`
        )
        .join("");

    dom.cutsInspectorList.innerHTML = cuts
      .map((cut, i) => {
        const sel = state.selectedItem.type === "cut" && state.selectedItem.index === i;
        const srcClip = state.clipsMap.get(cut.clipId);
        const clipMax = srcClip ? EDL.round3(srcClip.durationSec) : cut.endSec;
        return `
        <div class="inspector-card ${sel ? "selected" : ""}" data-cut-idx="${i}">
          <div class="card-head">
            <div class="card-title">
              <span class="card-tag">CUT ${i + 1}</span>
              <span>${cut.duration.toFixed(2)}s</span>
            </div>
            <div class="clip-actions">
              <button type="button" class="clip-mini-btn ${cut.userLocked ? "locked" : ""}" data-toggle-lock="cut:${i}" title="${cut.userLocked ? "User-locked (protected from AI Refine & auto-repair) — click to unlock" : "Lock cut against AI Refine & auto-repair"}">${cut.userLocked ? "🔒" : "🔓"}</button>
              <button type="button" class="clip-mini-btn" data-jump-sec="${cut.editedStart}" title="Jump playhead here">▶</button>
              <button type="button" class="clip-mini-btn del" data-del-cut="${i}" title="Delete cut" ${cuts.length <= 1 ? "disabled" : ""}>✕</button>
            </div>
          </div>
          <div class="field-row">
            <label>Source Clip</label>
            <select class="studio-select" data-cut-field="clipId" data-cut-idx="${i}">${clipOptions(cut.clipId)}</select>
          </div>
          <div class="field-grid">
            <div class="field-row">
              <label>In (sec)</label>
              <input type="number" step="0.05" min="0" max="${clipMax}" class="studio-input mono" value="${cut.startSec}" data-cut-field="startSec" data-cut-idx="${i}" />
            </div>
            <div class="field-row">
              <label>Out (sec)</label>
              <input type="number" step="0.05" min="0.1" max="${clipMax}" class="studio-input mono" value="${cut.endSec}" data-cut-field="endSec" data-cut-idx="${i}" />
            </div>
          </div>
          <label class="toggle-inline">
            <input type="checkbox" ${cut.zoomPunch ? "checked" : ""} data-cut-field="zoomPunch" data-cut-idx="${i}" />
            <span>Viral 1.18x Zoom Punch</span>
          </label>
        </div>`;
      })
      .join("");
  }

  function renderCaptionsInspector() {
    const captions = state.edl ? state.edl.captions : [];
    dom.captionsCountBadge.textContent = String(captions.length);

    if (!captions.length) {
      dom.captionsInspectorList.innerHTML =
        '<div class="empty-hint">Run AI Director, click <strong>2–4w Sync</strong>, or click <strong>+ Phrase</strong> to add kinetic captions.</div>';
      return;
    }

    dom.captionsInspectorList.innerHTML = captions
      .map((cap, i) => {
        const sel = state.selectedItem.type === "caption" && state.selectedItem.index === i;
        const phraseText = cap.words.map((w) => w.text).join(" ");
        const isDevanagari = EDL && typeof EDL.hasDevanagariText === "function"
          ? EDL.hasDevanagariText(phraseText)
          : /[\u0900-\u097F]/.test(phraseText);
        const hasPowerWord = cap.words.some((w) => Boolean(w.highlight));
        const needsRechunk = cap.words.length > 4;
        const chips = cap.words
          .map(
            (w, wi) =>
              `<button type="button" class="word-chip ${w.highlight ? "highlighted" : ""} ${isDevanagari ? "devanagari-script" : ""}" data-toggle-word-hi="${i}:${wi}" title="Toggle power-word highlight (${w.startSec.toFixed(2)}s–${w.endSec.toFixed(2)}s)"><span>${escapeHtml(w.text)}</span><span class="word-chip-time">${w.startSec.toFixed(1)}s</span></button>`
          )
          .join("");

        const wordTimingRows = sel
          ? `<div class="word-timing-list">
              ${cap.words
                .map(
                  (w, wi) => `
                  <div class="word-timing-row">
                    <span class="word-timing-token ${w.highlight ? "highlighted" : ""} ${isDevanagari ? "devanagari-script" : ""}">${escapeHtml(w.text)}</span>
                    <div class="word-timing-controls">
                      <button type="button" class="nudge-btn" data-nudge-word="${i}:${wi}:startSec:-0.1" title="Move word start -0.1s">-0.1</button>
                      <span>${w.startSec.toFixed(2)}s–${w.endSec.toFixed(2)}s</span>
                      <button type="button" class="nudge-btn" data-nudge-word="${i}:${wi}:endSec:0.1" title="Move word end +0.1s">+0.1</button>
                    </div>
                  </div>`
                )
                .join("")}
            </div>`
          : "";

        return `
        <div class="inspector-card ${sel ? "selected" : ""}" data-cap-idx="${i}">
          <div class="card-head">
            <div class="card-title">
              <span class="card-tag">T${i + 1}</span>
              <span>${cap.startSec.toFixed(2)}s – ${cap.endSec.toFixed(2)}s</span>
              ${isDevanagari ? '<span class="script-badge" title="Noto Sans Devanagari auto-selected on Canvas">अ Noto</span>' : ""}
            </div>
            <div class="clip-actions">
              <button type="button" class="clip-mini-btn ${hasPowerWord ? "active-gold" : ""}" data-toggle-phrase-hi="${i}" title="Toggle phrase power-word highlight">★</button>
              ${needsRechunk ? `<button type="button" class="clip-mini-btn" data-rechunk-cap="${i}" title="Split into 2–4 word active-speaker Whisper chunks">2–4w</button>` : ""}
              <button type="button" class="clip-mini-btn ${cap.userLocked ? "locked" : ""}" data-toggle-lock="caption:${i}" title="${cap.userLocked ? "User-locked (protected from AI Refine & auto-repair) — click to unlock" : "Lock caption against AI Refine & auto-repair"}">${cap.userLocked ? "🔒" : "🔓"}</button>
              <button type="button" class="clip-mini-btn" data-jump-sec="${cap.startSec}" title="Jump to phrase">▶</button>
              <button type="button" class="clip-mini-btn del" data-del-cap="${i}" title="Delete phrase">✕</button>
            </div>
          </div>
          <div class="field-row">
            <label>Phrase Words</label>
            <input type="text" class="studio-input ${isDevanagari ? "devanagari-script" : ""}" value="${escapeHtml(phraseText)}" data-cap-text="${i}" />
          </div>
          <div class="word-chip-row">${chips}</div>
          ${wordTimingRows}
          <div class="field-grid">
            <div class="field-row">
              <label>Start (sec)</label>
              <div class="nudge-input-wrap">
                <button type="button" class="nudge-btn" data-nudge-cap="${i}:startSec:-0.1" title="Shift start -0.1s">-0.1s</button>
                <input type="number" step="0.1" min="0" class="studio-input mono" value="${cap.startSec}" data-cap-time="startSec" data-cap-idx="${i}" />
                <button type="button" class="nudge-btn" data-nudge-cap="${i}:startSec:0.1" title="Shift start +0.1s">+0.1s</button>
              </div>
            </div>
            <div class="field-row">
              <label>End (sec)</label>
              <div class="nudge-input-wrap">
                <button type="button" class="nudge-btn" data-nudge-cap="${i}:endSec:-0.1" title="Shift end -0.1s">-0.1s</button>
                <input type="number" step="0.1" min="0.2" class="studio-input mono" value="${cap.endSec}" data-cap-time="endSec" data-cap-idx="${i}" />
                <button type="button" class="nudge-btn" data-nudge-cap="${i}:endSec:0.1" title="Shift end +0.1s">+0.1s</button>
              </div>
            </div>
          </div>
        </div>`;
      })
      .join("");
  }

  function renderOverlaysInspector() {
    const overlays = state.edl ? state.edl.overlays : [];
    dom.overlaysCountBadge.textContent = String(overlays.length);

    if (!overlays.length) {
      dom.overlaysInspectorList.innerHTML =
        '<div class="empty-hint">No motion graphics yet. Run AI Director or add Counter, Headline, or Glass Card above.</div>';
      return;
    }

    dom.overlaysInspectorList.innerHTML = overlays
      .map((ov, i) => {
        const sel = state.selectedItem.type === "overlay" && state.selectedItem.index === i;
        const typeLabel =
          ov.type === "number_counter"
            ? "COUNTER"
            : ov.type === "card_3d"
            ? "3D CARD"
            : ov.type === "plate_3d"
            ? "3D PLATE"
            : ov.type === "callout_2d"
            ? "2D BADGE"
            : ov.type === "glass_card"
            ? "GLASS CARD"
            : ov.type === "brand_pr_badge"
            ? "BRAND PR"
            : ov.type === "belvoid_asset"
            ? "LIBRARY"
            : "HEADLINE";

        let extraFields = "";
        if (ov.type === "number_counter" || ov.type === "card_3d") {
          extraFields = `
            <div class="field-grid">
              <div class="field-row">
                <label>From</label>
                <input type="number" class="studio-input mono" value="${escapeHtml(String(ov.fromValue ?? ""))}" data-ov-field="fromValue" data-ov-idx="${i}" />
              </div>
              <div class="field-row">
                <label>To</label>
                <input type="number" class="studio-input mono" value="${escapeHtml(String(ov.toValue ?? ""))}" data-ov-field="toValue" data-ov-idx="${i}" />
              </div>
            </div>
            <div class="field-grid">
              <div class="field-row">
                <label>Prefix (₹, $, +)</label>
                <input type="text" class="studio-input mono" value="${escapeHtml(ov.prefix)}" data-ov-field="prefix" data-ov-idx="${i}" />
              </div>
              <div class="field-row">
                <label>Suffix (%, +, K)</label>
                <input type="text" class="studio-input mono" value="${escapeHtml(ov.suffix)}" data-ov-field="suffix" data-ov-idx="${i}" />
              </div>
            </div>`;
        } else if (ov.type === "glass_card") {
          extraFields = `
            <div class="field-row">
              <label>Bullets (one per line, max 3)</label>
              <textarea rows="3" class="studio-input" data-ov-field="bullets" data-ov-idx="${i}">${escapeHtml((ov.bullets || []).join("\n"))}</textarea>
            </div>`;
        }

        return `
        <div class="inspector-card ${sel ? "selected" : ""}" data-ov-idx="${i}">
          <div class="card-head">
            <div class="card-title">
              <span class="card-tag gold">${typeLabel}</span>
              <span>${ov.startSec.toFixed(1)}s – ${ov.endSec.toFixed(1)}s</span>
            </div>
            <div class="clip-actions">
              <button type="button" class="clip-mini-btn ${ov.userLocked ? "locked" : ""}" data-toggle-lock="overlay:${i}" title="${ov.userLocked ? "User-locked (protected from AI Refine & auto-repair) — click to unlock" : "Lock overlay against AI Refine & auto-repair"}">${ov.userLocked ? "🔒" : "🔓"}</button>
              <button type="button" class="clip-mini-btn" data-jump-sec="${ov.startSec + 0.3}" title="Preview overlay">▶</button>
              <button type="button" class="clip-mini-btn del" data-del-ov="${i}" title="Delete overlay">✕</button>
            </div>
          </div>
          <div class="field-row">
            <label>Title</label>
            <input type="text" class="studio-input" value="${escapeHtml(ov.title)}" data-ov-field="title" data-ov-idx="${i}" />
          </div>
          <div class="field-row">
            <label>Subtitle</label>
            <input type="text" class="studio-input" value="${escapeHtml(ov.subtitle)}" data-ov-field="subtitle" data-ov-idx="${i}" />
          </div>
          ${extraFields}
          <div class="field-grid">
            <div class="field-row">
              <label>Start (sec)</label>
              <input type="number" step="0.1" min="0" class="studio-input mono" value="${ov.startSec}" data-ov-field="startSec" data-ov-idx="${i}" />
            </div>
            <div class="field-row">
              <label>End (sec)</label>
              <input type="number" step="0.1" min="0.4" class="studio-input mono" value="${ov.endSec}" data-ov-field="endSec" data-ov-idx="${i}" />
            </div>
          </div>
          <div class="field-row">
            <label>Accent Color</label>
            <input type="color" class="studio-input" style="height:30px;padding:2px 4px;cursor:pointer;" value="${escapeHtml(ov.accentColor || "#38d6c4")}" data-ov-field="accentColor" data-ov-idx="${i}" />
          </div>
        </div>`;
      })
      .join("");
  }

  /* --------------------------------------------------------------------------
     Timeline Rendering & Playhead Scrubbing
     -------------------------------------------------------------------------- */
  function getTimelinePixelsPerSec() {
    const total = state.edl ? Math.max(4, state.edl.totalDuration) : 10;
    const viewportW = Math.max(400, dom.timelineScroll.clientWidth - 20);
    return (viewportW / total) * state.timelineZoom;
  }

  function updateSplitButtonState() {
    const hasCuts = Boolean(state.edl && Array.isArray(state.edl.cuts) && state.edl.cuts.length > 0);
    const splitCheck = hasCuts && typeof EDL.canSplitCutAtPlayhead === "function"
      ? EDL.canSplitCutAtPlayhead(state.edl, state.currentTime, state.clipsMap)
      : { ok: false };
    const canSplit = Boolean(splitCheck && splitCheck.ok);

    [dom.splitCutBtn, dom.inspectorSplitCutBtn].forEach((btn) => {
      if (!btn) return;
      btn.disabled = !hasCuts;
      btn.classList.toggle("can-split", canSplit);
    });
  }

  function performSplitCutAtPlayhead() {
    if (!state.edl || !Array.isArray(state.edl.cuts) || state.edl.cuts.length === 0) {
      showToast("Upload clips or load a sample reel before splitting.", "error");
      return;
    }
    if (typeof EDL.splitCutAtPlayhead !== "function") return;
    if (state.isPlaying) stopPlayback();

    const res = EDL.splitCutAtPlayhead(state.edl, state.currentTime, state.clipsMap, {
      snapStepSec: EDL.TRIM_SNAP_STEP_SEC || 0.05,
      magneticSilenceSnap: state.magneticSilenceSnap,
      silenceGaps: state.listenAnalysis?.silenceGaps,
      audioOffsets: state.lastAudioExtraction?.audioOffsets
    });

    if (!res || !res.ok) {
      showToast((res && res.reason) || "Move playhead inside a cut to split.", "error");
      return;
    }

    state.selectedItem = { type: "cut", index: res.newCutIndex };
    setEdl(res.edl, true, { turnType: "manual_edit" });
    seekTo(res.splitEditedSec);
    const snapTag = res.snappedToSilence ? " (⚡ Silence Snap)" : " (0.05s snap)";
    showToast(`Split Cut ${res.cutIndex + 1} at ${res.splitSourceSec.toFixed(2)}s${snapTag}`);
  }

  function renderTimeline(trimUiState) {
    if (!state.edl || state.edl.totalDuration <= 0) {
      dom.timelineSummary.textContent = "0 cuts • 0.00s total";
      dom.timelineRuler.innerHTML = "";
      dom.trackCuts.innerHTML = "";
      if (dom.trackBroll) dom.trackBroll.innerHTML = "";
      dom.trackCaptions.innerHTML = "";
      dom.trackOverlays.innerHTML = "";
      dom.timelineLanes.style.width = "100%";
      updatePlayheadUI();
      updateSplitButtonState();
      return;
    }

    const total = state.edl.totalDuration;
    const pps = getTimelinePixelsPerSec();
    const lanesW = Math.max(dom.timelineScroll.clientWidth, Math.ceil(total * pps) + 32);
    dom.timelineLanes.style.width = lanesW + "px";

    const brolls = Array.isArray(state.edl.brollAssets) ? state.edl.brollAssets : [];
    if (trimUiState && Number.isInteger(trimUiState.cutIndex)) {
      const tCut = state.edl.cuts[trimUiState.cutIndex];
      const edgeLabel = trimUiState.edge === "left" ? "In" : "Out";
      const valSec = tCut ? (trimUiState.edge === "left" ? tCut.startSec : tCut.endSec) : 0;
      const durSec = tCut ? tCut.duration : 0;
      const snapLabel = trimUiState.snappedToSilence ? "⚡ Silence Snap" : "0.05s grid";
      dom.timelineSummary.textContent = `✂ Cut ${trimUiState.cutIndex + 1} ${edgeLabel}: ${valSec.toFixed(2)}s • Dur ${durSec.toFixed(2)}s (${snapLabel})`;
    } else if (trimUiState && Number.isInteger(trimUiState.brollIndex)) {
      const tBroll = brolls[trimUiState.brollIndex];
      const actionLabel =
        trimUiState.mode === "trim_left"
          ? "In"
          : trimUiState.mode === "trim_right"
          ? "Out"
          : "Move";
      const startTxt = tBroll ? Number(tBroll.startSec).toFixed(2) : "0.00";
      const endTxt = tBroll ? Number(tBroll.endSec).toFixed(2) : "0.00";
      const durTxt = tBroll ? Math.max(0, Number(tBroll.endSec) - Number(tBroll.startSec)).toFixed(2) : "0.00";
      const snapLabel = trimUiState.snapped ? `⚡ ${trimUiState.snapLabel || "Snap"}` : "0.05s grid";
      dom.timelineSummary.textContent = `🎬 Layer ${trimUiState.brollIndex + 1} ${actionLabel}: ${startTxt}s–${endTxt}s • Dur ${durTxt}s (${snapLabel})`;
    } else {
      dom.timelineSummary.textContent = `${state.edl.cuts.length} cuts • ${brolls.length} B-roll • ${state.edl.captions.length} captions • ${state.edl.overlays.length} FX • ${total.toFixed(2)}s`;
    }

    // Ruler ticks
    const tickStep = pps >= 70 ? 1 : pps >= 30 ? 2 : 5;
    let ticksHtml = "";
    for (let s = 0; s <= Math.ceil(total); s += tickStep) {
      const left = Math.round(s * pps);
      ticksHtml += `<div class="ruler-tick" style="left:${left}px">${EDL.formatShortTime(s)}</div>`;
    }
    dom.timelineRuler.innerHTML = ticksHtml;

    const globalSilence = state.listenAnalysis?.silenceGaps || null;
    const audioOffsets = state.lastAudioExtraction?.audioOffsets || null;

    // V1 Cuts track (with left/right drag-trim handles & detected silence markers)
    dom.trackCuts.innerHTML = state.edl.cuts
      .map((cut, i) => {
        const left = cut.editedStart * pps;
        const width = Math.max(24, cut.duration * pps - 2);
        const clip = state.clipsMap.get(cut.clipId);
        const label = clip ? clip.fileName : cut.clipId;
        const sel = state.selectedItem.type === "cut" && state.selectedItem.index === i;
        const isTrimming = trimUiState && trimUiState.cutIndex === i;
        const isSnappedSilence = Boolean(isTrimming && trimUiState.snappedToSilence);

        let silenceHtml = "";
        if (typeof EDL.collectClipSilenceGaps === "function" && cut.endSec > cut.startSec + 0.05) {
          const clipGaps = EDL.collectClipSilenceGaps(cut.clipId, state.clipsMap, globalSilence, audioOffsets);
          const span = cut.endSec - cut.startSec;
          for (const g of clipGaps) {
            const gs = Math.max(cut.startSec, g.startSec);
            const ge = Math.min(cut.endSec, g.endSec);
            if (ge - gs < 0.05) continue;
            const leftPct = ((gs - cut.startSec) / span) * 100;
            const widthPct = Math.max(1.5, ((ge - gs) / span) * 100);
            silenceHtml += `<span class="tl-silence-gap" style="left:${leftPct.toFixed(2)}%;width:${widthPct.toFixed(2)}%" title="Detected silence ${gs.toFixed(2)}s–${ge.toFixed(2)}s"></span>`;
          }
        }

        return `<div class="tl-block tl-cut ${cut.zoomPunch ? "zoom-punch" : ""} ${sel ? "selected" : ""} ${isTrimming ? "trimming" : ""} ${isSnappedSilence ? "snapped-silence" : ""}"
          style="left:${left}px;width:${width}px"
          data-tl-select="cut:${i}"
          data-tl-time="${cut.editedStart}"
          title="${escapeHtml(label)} (${cut.startSec.toFixed(2)}s–${cut.endSec.toFixed(2)}s)${cut.userLocked ? " [User-Locked]" : ""} • Drag edges to trim">
          <span class="tl-trim-handle tl-trim-left" data-trim-handle="left" data-cut-idx="${i}" title="Drag to trim In point (0.05s / Silence Snap)"></span>
          ${silenceHtml}
          <span class="tl-cut-label">${cut.userLocked ? "🔒 " : ""}${cut.zoomPunch ? "⚡ " : ""}${escapeHtml(label)}</span>
          <span class="tl-trim-handle tl-trim-right" data-trim-handle="right" data-cut-idx="${i}" title="Drag to trim Out point (0.05s / Silence Snap)"></span>
        </div>`;
      })
      .join("");

    // V2 B-Roll & Logo Overlay lane (with cut-seam ticks, Agent 1 entity windows & drag/resize handles)
    if (dom.trackBroll) {
      const snapInfo =
        typeof EDL.collectBrollSnapTargets === "function"
          ? EDL.collectBrollSnapTargets(state.edl, state.listenAnalysis || null, { audioOffsets })
          : { cutSeams: [], entityWindows: [] };

      let seamGuidesHtml = "";
      for (const seam of snapInfo.cutSeams || []) {
        if (seam.time <= 0.01 || seam.time >= total - 0.01) continue;
        const gx = seam.time * pps;
        seamGuidesHtml += `<span class="tl-seam-guide" style="left:${gx}px" title="${escapeHtml(seam.label)} (${seam.time.toFixed(2)}s)"></span>`;
      }

      let entityWindowsHtml = "";
      for (const win of snapInfo.entityWindows || []) {
        const wLeft = win.startSec * pps;
        const wWidth = Math.max(8, (win.endSec - win.startSec) * pps);
        const isActiveSnap = Boolean(
          trimUiState &&
            Number.isInteger(trimUiState.brollIndex) &&
            trimUiState.snapped &&
            Number.isFinite(trimUiState.snapTime) &&
            (Math.abs(trimUiState.snapTime - win.startSec) <= 0.03 || Math.abs(trimUiState.snapTime - win.endSec) <= 0.03)
        );
        entityWindowsHtml += `<span class="tl-entity-window ${isActiveSnap ? "active" : ""}" style="left:${wLeft}px;width:${wWidth}px" title="Agent 1 Entity Trigger: ${escapeHtml(win.text)} (${win.startSec.toFixed(2)}s–${win.endSec.toFixed(2)}s)"></span>`;
      }

      let activeSnapGuideHtml = "";
      if (
        trimUiState &&
        Number.isInteger(trimUiState.brollIndex) &&
        trimUiState.snapped &&
        Number.isFinite(trimUiState.snapTime)
      ) {
        activeSnapGuideHtml = `<span class="tl-snap-guide" style="left:${trimUiState.snapTime * pps}px"></span>`;
      }

      const brollBlocksHtml = brolls
        .map((b, i) => {
          const left = (Number(b.startSec) || 0) * pps;
          const dur = Math.max(0.1, (Number(b.endSec) || 0) - (Number(b.startSec) || 0));
          const width = Math.max(24, dur * pps - 2);
          const isOverlay = b.layerMode === "overlay";
          const sel = state.selectedItem.type === "broll" && state.selectedItem.index === i;
          const isDragging = trimUiState && trimUiState.brollIndex === i;
          const isSnapped = Boolean(isDragging && trimUiState.snapped);
          const icon = isOverlay ? "🖼" : "🎬";
          const name = b.prompt || (isOverlay ? "Logo / Overlay" : "B-Roll");
          const seekTarget = Math.min(Math.max(0, total - 0.05), (Number(b.startSec) || 0) + Math.min(0.1, dur * 0.25));

          return `<div class="tl-block tl-broll ${isOverlay ? "is-overlay" : "is-fullscreen"} ${sel ? "selected" : ""} ${isDragging ? "dragging" : ""} ${isSnapped ? "snapped-target" : ""}"
            style="left:${left}px;width:${width}px"
            data-tl-select="broll:${i}"
            data-broll-idx="${i}"
            data-tl-time="${seekTarget.toFixed(3)}"
            title="${escapeHtml(name)} (${Number(b.startSec).toFixed(2)}s–${Number(b.endSec).toFixed(2)}s)${b.userLocked ? " [User-Locked]" : ""} • Drag block to move, drag edges to resize">
            <span class="tl-trim-handle tl-trim-left" data-broll-handle="left" data-broll-idx="${i}" title="Resize start (snaps to cut seams &amp; entity triggers)"></span>
            <span class="tl-broll-label">${b.userLocked ? "🔒 " : ""}${icon} ${escapeHtml(name)}</span>
            <span class="tl-trim-handle tl-trim-right" data-broll-handle="right" data-broll-idx="${i}" title="Resize end (snaps to cut seams &amp; entity triggers)"></span>
          </div>`;
        })
        .join("");

      dom.trackBroll.innerHTML = `${seamGuidesHtml}${entityWindowsHtml}${brollBlocksHtml}${activeSnapGuideHtml}`;
    }

    // T1 Captions track
    dom.trackCaptions.innerHTML = state.edl.captions
      .map((cap, i) => {
        const left = cap.startSec * pps;
        const width = Math.max(22, (cap.endSec - cap.startSec) * pps - 2);
        const txt = cap.words.map((w) => w.text).join(" ");
        const sel = state.selectedItem.type === "caption" && state.selectedItem.index === i;
        return `<div class="tl-block tl-caption ${sel ? "selected" : ""}"
          style="left:${left}px;width:${width}px"
          data-tl-select="caption:${i}"
          data-tl-time="${cap.startSec}"
          title="${escapeHtml(txt)}${cap.userLocked ? " [User-Locked]" : ""}">
          ${cap.userLocked ? "🔒 " : ""}${escapeHtml(txt)}
        </div>`;
      })
      .join("");

    // FX Overlays track
    dom.trackOverlays.innerHTML = state.edl.overlays
      .map((ov, i) => {
        const left = ov.startSec * pps;
        const width = Math.max(26, (ov.endSec - ov.startSec) * pps - 2);
        const sel = state.selectedItem.type === "overlay" && state.selectedItem.index === i;
        return `<div class="tl-block tl-overlay ${sel ? "selected" : ""}"
          style="left:${left}px;width:${width}px;border-color:${escapeHtml(ov.accentColor || "#f5a524")}"
          data-tl-select="overlay:${i}"
          data-tl-time="${ov.startSec + 0.25}"
          title="${escapeHtml(ov.title)} (${escapeHtml(ov.type)})${ov.userLocked ? " [User-Locked]" : ""}">
          ${ov.userLocked ? "🔒 " : ""}✦ ${escapeHtml(ov.title)}
        </div>`;
      })
      .join("");

    updatePlayheadUI();
    updateSplitButtonState();
  }

  function updatePlayheadUI() {
    if (!state.edl || state.edl.totalDuration <= 0) {
      dom.playhead.style.transform = "translateX(0px)";
      updateSplitButtonState();
      return;
    }
    const pps = getTimelinePixelsPerSec();
    const x = Math.max(0, state.currentTime * pps);
    dom.playhead.style.transform = `translateX(${x}px)`;
    updateSplitButtonState();
  }

  function switchInspectorTab(tabName) {
    dom.tabBtns.forEach((b) => {
      const active = b.dataset.tab === tabName;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".inspector-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.id === `tab-${tabName}`);
    });
  }

  /* --------------------------------------------------------------------------
     Google Authentication & Auth Prompt Modal
     -------------------------------------------------------------------------- */
  function openAuthPromptModal(reasonText, pendingAction) {
    state.pendingAuthAction = typeof pendingAction === "function" ? pendingAction : null;
    if (reasonText && dom.authPromptSubtitle) {
      dom.authPromptSubtitle.textContent = reasonText;
    }
    dom.authPromptError.classList.add("hidden");
    dom.authPromptModal.classList.remove("hidden");
  }

  function closeAuthPromptModal(clearPending) {
    dom.authPromptModal.classList.add("hidden");
    dom.authPromptError.classList.add("hidden");
    if (clearPending !== false) {
      state.pendingAuthAction = null;
    }
  }

  async function triggerGoogleSignIn(fromModal) {
    const fb = window.TaxtronFirebase;
    if (!fb || typeof fb.signInWithGoogle !== "function") {
      const msg = "Firebase Sign-In is still initializing. Please try again in a second.";
      if (fromModal) {
        dom.authPromptError.textContent = msg;
        dom.authPromptError.classList.remove("hidden");
      } else {
        showToast(msg, "error");
      }
      return null;
    }

    const activeBtn = fromModal ? dom.authPromptGoogleBtn : dom.googleSignInBtn;
    if (activeBtn) activeBtn.disabled = true;
    dom.authPromptError.classList.add("hidden");

    try {
      const user = await fb.signInWithGoogle();
      state.user = user;
      const latestCredits = await fb.getCreditsOnce().catch(() => state.credits);
      state.credits = latestCredits;
      Exporter.syncAuthState(user, latestCredits);
      updateAuthUI();
      updateCreditsUI();

      const pending = state.pendingAuthAction;
      closeAuthPromptModal(true);
      showToast(`Signed in as ${user.displayName || user.email}`, "gold");

      if (typeof pending === "function") {
        // Brief tick so Firestore onSnapshot & modal state settle cleanly
        setTimeout(() => pending(), 120);
      }
      return user;
    } catch (err) {
      const msg =
        err && err.code === "auth/popup-closed-by-user"
          ? "Google sign-in popup was closed before completing login."
          : (err && err.message) || "Google sign-in failed. Please try again.";
      if (fromModal) {
        dom.authPromptError.textContent = msg;
        dom.authPromptError.classList.remove("hidden");
      } else {
        showToast(msg, "error");
      }
      return null;
    } finally {
      if (activeBtn) activeBtn.disabled = false;
    }
  }

  async function triggerSignOut() {
    const fb = window.TaxtronFirebase;
    if (!fb || typeof fb.signOutUser !== "function") return;
    try {
      await fb.signOutUser();
      state.user = null;
      state.credits = 0;
      state.walletBalance = null;
      state.walletUltraUnlocked = false;
      Exporter.syncAuthState(null, 0);
      updateAuthUI();
      updateCreditsUI();
      showToast("Signed out of Taxtron Web Lite Preview.");
    } catch (err) {
      showToast((err && err.message) || "Failed to sign out.", "error");
    }
  }

  function initFirebaseAuthSync() {
    const attach = () => {
      const fb = window.TaxtronFirebase;
      if (!fb || typeof fb.subscribeAuthAndCredits !== "function") return;

      fb.subscribeAuthAndCredits({
        onAuthChange: (user) => {
          state.user = user || null;
          if (state.unsubUserExports) {
            state.unsubUserExports();
            state.unsubUserExports = null;
          }
          if (!user) {
            state.credits = 0;
            state.walletBalance = null;
            state.walletUltraUnlocked = false;
            state.cloudExports = [];
            renderExportsVault();
          } else if (typeof fb.subscribeUserExports === "function") {
            state.unsubUserExports = fb.subscribeUserExports((jobs) => {
              state.cloudExports = Array.isArray(jobs) ? jobs : [];
              renderExportsVault();
            });
          }
          Exporter.syncAuthState(state.user, state.credits);
          updateAuthUI();
          updateCreditsUI();
        },
        onCreditsChange: (credits) => {
          state.credits = Math.max(0, Number(credits) || 0);
          Exporter.syncAuthState(state.user, state.credits);
          updateCreditsUI();
        },
        onWalletChange: (wallet) => {
          if (wallet && Number.isFinite(Number(wallet.balance))) {
            state.walletBalance = Math.max(0, Number(wallet.balance));
            state.walletUltraUnlocked = Boolean(wallet.ultraUnlocked);
          } else {
            state.walletBalance = null;
            state.walletUltraUnlocked = false;
          }
          updateCreditsUI();
        },
        onGuestMigrated: (count) => {
          showToast(
            `Migrated ${count} existing Pro credit${count > 1 ? "s" : ""} into your Google account!`,
            "gold"
          );
        },
        onError: (err) => {
          console.warn("[TaxtronStudio] Firestore credit sync warning:", err);
        }
      });

      // Live sync of admin-created & auto-director templates from Firestore `edit_templates`
      if (typeof fb.subscribeDynamicTemplates === "function") {
        fb.subscribeDynamicTemplates((list) => {
          state.cloudTemplates = Array.isArray(list) ? list : [];
          if (Templates && typeof Templates.registerDynamicTemplates === "function") {
            Templates.registerDynamicTemplates(state.cloudTemplates);
          }
          if (dom.cloudTemplateSelect) {
            if (state.cloudTemplates.length > 0) {
              const currentVal = dom.cloudTemplateSelect.value;
              dom.cloudTemplateSelect.innerHTML =
                `<option value="">✦ Cloud Studio Templates (${state.cloudTemplates.length})...</option>` +
                state.cloudTemplates
                  .map(
                    (t) =>
                      `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name || t.id)} (${escapeHtml(
                        t.source === "auto-director" ? "AI" : t.category || "custom"
                      )})</option>`
                  )
                  .join("");
              dom.cloudTemplateSelect.value = currentVal;
              dom.cloudTemplateSelect.classList.remove("hidden");
            } else {
              dom.cloudTemplateSelect.classList.add("hidden");
            }
          }
          if (
            state.listenAnalysis &&
            state.clips.length > 0 &&
            !state.isAiRunning &&
            !hasUserCustomizedEdl(state.edl) &&
            Templates &&
            typeof Templates.scoreAndSelectStylePack === "function"
          ) {
            const rescored = Templates.scoreAndSelectStylePack(state.listenAnalysis, {
              aspectRatio: state.aspectRatio || "9:16"
            });
            state.scoutReport = rescored;
            applyScoutedStyleSelection(rescored);
            const confPct = Math.round((rescored.confidence || 0) * 100);
            if (dom.listenScoutPackBadge) {
              dom.listenScoutPackBadge.textContent = `Pack: ${rescored.selectedTemplate?.label || rescored.selectedTemplateId} (${confPct}%)`;
            }
          }
        });
      }

      // Live sync of royalty-free music tracks from Firestore `edit_music`
      if (typeof fb.subscribeMusicLibrary === "function") {
        fb.subscribeMusicLibrary((tracks) => {
          state.cloudMusic = Array.isArray(tracks) ? tracks : [];
        });
      }
    };

    if (window.TaxtronFirebase) {
      attach();
    } else {
      window.addEventListener("taxtron:firebase-ready", attach, { once: true });
    }
  }

  /* --------------------------------------------------------------------------
     Plain-English AI Refine Bar & 1-Tap Chips
     -------------------------------------------------------------------------- */
  async function runPlainEnglishRefine(rawInstruction) {
    const instruction = String(rawInstruction || "").trim();
    if (!instruction) {
      showToast("Type what you want to refine or tap a quick chip.", "error");
      return;
    }
    if (state.isAiRunning) {
      showToast("AI Director is already running — wait a moment.", "gold");
      return;
    }

    // Zero-friction: auto-load sample reel if timeline is empty
    if (state.clips.length === 0) {
      loadDemoReel();
    }

    const lower = instruction.toLowerCase();
    // Apply instant visual/template hints immediately so the canvas responds crisply
    if (lower.includes("3d caption") || lower.includes("bigger 3d")) {
      state.captionOptions.theme = "depth_3d";
      state.captionOptions.scale = Math.min(1.35, Math.max(1.15, Number(state.captionOptions.scale) || 1.15));
      syncCaptionControlsUI();
    } else if (lower.includes("vlog")) {
      if (typeof applyTemplateFamily === "function") {
        applyTemplateFamily("vlog", { silent: true });
      }
    } else if (lower.includes("offer badge") || lower.includes("₹")) {
      if (state.edl) {
        const next = EDL.serializeEdlForApi(state.edl);
        const start = Math.min(Math.max(0.4, state.currentTime), Math.max(0.4, (state.edl.totalDuration || 6) - 2.6));
        next.overlays.push({
          type: "number_counter",
          startSec: Number(start.toFixed(2)),
          endSec: Number(Math.min(state.edl.totalDuration || 8, start + 3.2).toFixed(2)),
          title: "SPECIAL OFFER",
          subtitle: "LIMITED LAUNCH VALUE",
          bullets: [],
          fromValue: 0,
          toValue: 199,
          prefix: "₹",
          suffix: "",
          accentColor: "#f5a524",
          userLocked: true
        });
        setEdl(next, true, { turnType: "manual_edit" });
      }
    }

    if (dom.aiRefineInput) dom.aiRefineInput.value = instruction;
    if (dom.directorPrompt) dom.directorPrompt.value = instruction;
    if (dom.refineModeToggle) dom.refineModeToggle.checked = true;

    const refineBtns = [dom.aiRefineBtn, ...(dom.aiRefineChips ? dom.aiRefineChips.querySelectorAll(".refine-chip") : [])].filter(Boolean);
    refineBtns.forEach((b) => (b.disabled = true));
    try {
      await runAiDirector();
    } finally {
      refineBtns.forEach((b) => (b.disabled = false));
    }
  }

  /* --------------------------------------------------------------------------
     My Exports Vault & WhatsApp Sharing
     -------------------------------------------------------------------------- */
  function getMergedExportsList() {
    const byId = new Map();
    for (const item of state.sessionExports) {
      if (item && item.jobId && item.recordType !== "ai_dag_run" && item.status !== "ai_directed") {
        byId.set(item.jobId, item);
      }
    }
    for (const item of state.cloudExports) {
      if (!item || item.recordType === "ai_dag_run" || item.status === "ai_directed") continue;
      const id = item.jobId || item.id;
      if (!id) continue;
      const existing = byId.get(id);
      const remoteUrl = item.downloadUrl || item.outputUrl || "";
      byId.set(id, {
        ...item,
        jobId: id,
        downloadUrl: remoteUrl,
        outputUrl: remoteUrl,
        // Prefer live session blob URL if cloud URL is empty (browser-rendered export metadata)
        url: remoteUrl || (existing && existing.url) || ""
      });
    }
    return Array.from(byId.values()).sort(
      (a, b) => Number(b.updatedAtMs || b.createdAtMs || 0) - Number(a.updatedAtMs || a.createdAtMs || 0)
    );
  }

  async function shareVideoToWhatsApp(item) {
    if (!item) return;
    const title = item.projectTitle || "Taxtron AI Reel";
    const fileName = item.fileName || "taxtron-reel.mp4";
    const shareText = `Check out "${title}" edited with Belvoid Studio by Belvoid (https://belvoid.com/edit)`;

    try {
      if (navigator.share && item.blob instanceof Blob) {
        const file = new File([item.blob], fileName, { type: "video/mp4" });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          await navigator.share({ title, text: shareText, files: [file] });
          return;
        }
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }

    const remoteUrl = item.downloadUrl || item.outputUrl || "";
    const shareUrl =
      remoteUrl && /^https:\/\//i.test(remoteUrl)
        ? `${shareText}\n${remoteUrl}`
        : `${shareText} — Download the MP4 and attach it directly on WhatsApp.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(shareUrl)}`, "_blank", "noopener");
  }

  function renderExportsVault() {
    const items = getMergedExportsList();
    if (dom.exportsCountBadge) {
      dom.exportsCountBadge.textContent = String(items.length);
      dom.exportsCountBadge.classList.toggle("hidden", items.length === 0);
    }
    if (!dom.exportsVaultList) return;

    if (items.length === 0) {
      dom.exportsVaultList.innerHTML = `<div class="empty-hint">No exports yet. Render your first reel and it will appear here for instant playback, download &amp; WhatsApp sharing.</div>`;
      return;
    }

    dom.exportsVaultList.innerHTML = items
      .map((item) => {
        const playableUrl = item.url || item.downloadUrl || item.outputUrl || "";
        const isCloud = item.mode === "cloud" && /^https:\/\//i.test(playableUrl);
        const dims = item.width && item.height ? `${item.width}×${item.height}` : (item.quality || "HD").toUpperCase();
        const dur = item.durationSec ? `${Number(item.durationSec).toFixed(1)}s` : "";
        const sizeMb = item.sizeBytes ? `${(Number(item.sizeBytes) / (1024 * 1024)).toFixed(2)} MB` : "";
        const metaStr = [dims, item.fps ? `${item.fps}fps` : "", dur, sizeMb].filter(Boolean).join(" • ");
        const safeId = escapeHtml(item.jobId);

        return `<article class="export-vault-card" data-vault-id="${safeId}">
          <div class="vault-video-wrap">
            ${
              playableUrl
                ? `<video class="vault-video-preview" src="${escapeHtml(playableUrl)}" controls playsinline preload="metadata"></video>`
                : `<div class="vault-video-placeholder">Local browser export from a previous session.<br/>Re-render to download again, or use Cloud 1080p Pro for permanent links.</div>`
            }
          </div>
          <div class="vault-card-body">
            <div class="vault-card-top">
              <strong class="vault-card-title" title="${escapeHtml(item.projectTitle || "Taxtron Reel")}">${escapeHtml(item.projectTitle || "Taxtron Reel")}</strong>
              <span class="vault-badge ${isCloud ? "" : "local"}">${isCloud ? "CLOUD 60FPS" : "LOCAL MP4"}</span>
            </div>
            <div class="vault-card-meta">${escapeHtml(metaStr || "Verified MP4")}</div>
            <div class="vault-card-actions">
              ${
                playableUrl
                  ? `<a class="btn btn-primary" href="${escapeHtml(playableUrl)}" download="${escapeHtml(item.fileName || "taxtron-reel.mp4")}">Download MP4</a>
                     <button type="button" class="btn btn-whatsapp" data-vault-share="${safeId}">WhatsApp</button>`
                  : ""
              }
              <button type="button" class="btn-chip danger" data-vault-del="${safeId}">Delete</button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function openExportsVault() {
    stopPlayback();
    renderExportsVault();
    if (dom.exportsVaultSub) {
      dom.exportsVaultSub.textContent = state.user
        ? `Synced exports for ${state.user.email || state.user.displayName || "your account"} • Cloud MP4s auto-expire after 7 days (download to keep permanently)`
        : "Sign in with Google to sync Cloud 1080p exports across devices (auto-deleted after 7 days)";
    }
    if (dom.exportsVaultModal) dom.exportsVaultModal.classList.remove("hidden");
  }

  function closeExportsVault() {
    if (dom.exportsVaultModal) dom.exportsVaultModal.classList.add("hidden");
  }

  /* --------------------------------------------------------------------------
     Export Modal, 5-Stage Progress & Unified Cloud Wallet Razorpay Top-Ups
     -------------------------------------------------------------------------- */
  const EXPORT_STAGE_ORDER = ["uploading", "transcribing", "directing_and_reviewing", "rendering", "ready"];

  // Credit packs are no longer sold (2.12.0). AI plans (3 months, 1-year auto-pay or Lifetime) are bought on
  // belvoid.com/pricing in ₹ or US$; AI then runs at the real provider price from the AI balance.
  const PRICING_PRODUCTS = {
    ai_3m_150: "Belvoid AI at cost (3 months)",
    own_ai_3m_200: "Your own AI (3 months)",
    lifetime_1500: "Belvoid Lifetime",
    ai_autopay_129: "Belvoid AI at cost (1-year auto-pay)",
    own_ai_autopay_150: "Your own AI (1-year auto-pay)",
    ai_balance_100: "₹100 AI balance",
    ai_balance_250: "₹250 AI balance"
  };

  function setExportStage(activeStage) {
    if (!dom.exportStageChips) return;
    const activeIdx = EXPORT_STAGE_ORDER.indexOf(activeStage);
    dom.exportStageChips.querySelectorAll(".stage-chip").forEach((chip) => {
      const st = chip.dataset.stage;
      const idx = EXPORT_STAGE_ORDER.indexOf(st);
      chip.classList.toggle("done", activeIdx >= 0 && idx < activeIdx);
      chip.classList.toggle("active", idx === activeIdx);
    });
  }

  function hideExportError() {
    if (dom.exportErrorWrap) dom.exportErrorWrap.classList.add("hidden");
    if (dom.exportErrorBox) dom.exportErrorBox.textContent = "";
  }

  function openExportModal() {
    if (!state.edl || state.edl.cuts.length === 0) {
      showToast("Add clips or click ✦ Try Sample Reel before exporting.", "error");
      return;
    }
    stopPlayback();
    updateAuthUI();
    updateCreditsUI();
    hideExportError();
    if (dom.exportFallbackNotice) dom.exportFallbackNotice.classList.add("hidden");
    dom.exportModal.classList.remove("hidden");
  }

  function closeExportModal() {
    if (state.exportAbortController) {
      state.exportAbortController.abort();
      state.exportAbortController = null;
    }
    dom.exportModal.classList.add("hidden");
  }

  function showExportError(msg) {
    if (dom.exportErrorBox) dom.exportErrorBox.textContent = msg;
    if (dom.exportErrorWrap) dom.exportErrorWrap.classList.remove("hidden");
  }

  function handleBuyTier(tier) {
    hideExportError();
    const OLD = { ai_unlock_150: "ai_3m_150", own_ai_200: "own_ai_3m_200" };
    const id = PRICING_PRODUCTS[OLD[tier] || tier] ? OLD[tier] || tier : "ai_3m_150";
    const url = `/pricing/?buy=${encodeURIComponent(id)}${id.startsWith("ai_balance") ? "#ai-balance" : "#plans"}`;
    const win = window.open(url, "_blank", "noopener");
    if (!win) window.location.href = url;
    showToast(`${PRICING_PRODUCTS[id]}: finish on the pricing page with the same Google account. Come back here when done.`, "gold");
    return true;
  }

  async function runExport(quality) {
    if (state.isExporting) return;
    if (state.exportAbortController) {
      try {
        state.exportAbortController.abort();
      } catch {
        // ignore stale abort errors
      }
      state.exportAbortController = null;
    }

    state.lastExportQuality = quality;
    hideExportError();
    dom.exportResultBox.classList.add("hidden");
    if (dom.exportFallbackNotice) {
      dom.exportFallbackNotice.classList.add("hidden");
      dom.exportFallbackNotice.textContent = "";
    }

    if (quality === "1080p") {
      if (!state.user || Exporter.getCredits() <= 0) {
        closeExportModal();
        openDesktopAppModal("export");
        return;
      }
    }

    state.isExporting = true;
    const controller = new AbortController();
    state.exportAbortController = controller;

    dom.export720Btn.disabled = true;
    dom.export1080Btn.disabled = true;
    if (dom.exportRetryBtn) dom.exportRetryBtn.disabled = true;
    dom.exportProgressBox.classList.remove("hidden");
    setExportStage("directing_and_reviewing");
    dom.exportProgressFill.style.width = "3%";
    dom.exportProgressPct.textContent = "3%";
    dom.exportProgressLabel.textContent = "Self-reviewing timeline & frames before export...";
    dom.exportProgressMeta.textContent = "QA Pass 1/3";

    const fb = window.TaxtronFirebase;

    try {
      // Mandatory Pre-Export Automated Self-Review & Repair Loop (up to 3 cycles)
      const preExportReview = await EDL.reviewAndRepairEdit({
        turnType: "pre_export",
        rawEdl: state.edl,
        clipsMap: state.clipsMap,
        captionOptions: state.captionOptions,
        getVideoElement: (clipId) => state.videoElements.get(clipId) || null,
        aspectRatio: state.aspectRatio,
        showCaptions: state.showCaptions,
        showOverlays: state.showOverlays,
        ensureFullCoverage: false,
        maxPasses: 3,
        exportCheck: {
          quality,
          aspectRatio: state.aspectRatio,
          isSignedIn: Boolean(state.user),
          credits: Exporter.getCredits()
        },
        onStage: (stage, msg, pass) => {
          setExportStage("directing_and_reviewing");
          dom.exportProgressLabel.textContent = msg;
          dom.exportProgressMeta.textContent = stage === "repairing" ? `Auto-Repair Pass ${pass}/3` : `QA Pass ${pass}/3`;
        }
      });

      state.edl = preExportReview.edl;
      state.captionOptions = preExportReview.captionOptions;
      syncCaptionControlsUI();
      applyCrossCheckReport(preExportReview, { forceShow: preExportReview.repairs.length > 0, notifyFixes: false });

      if (preExportReview.lastCrossCheck && !preExportReview.lastCrossCheck.ok) {
        throw new Error(preExportReview.warnings[0] || "Pre-export self-review failed. No credit was deducted.");
      }

      if (preExportReview.repairs.length > 0) {
        showToast(`Pre-export ${preExportReview.summary}`, "gold");
      }

      const result = await Exporter.exportVideoCloudOrHybrid({
        edl: state.edl,
        clipsMap: state.clipsMap,
        quality,
        aspectRatio: state.aspectRatio,
        captionOptions: state.captionOptions,
        showCaptions: state.showCaptions,
        showOverlays: state.showOverlays,
        watermark: quality !== "1080p",
        signal: controller.signal,
        onStage: (stage, pct, label, meta) => {
          setExportStage(stage);
          dom.exportProgressFill.style.width = `${Math.round(pct)}%`;
          dom.exportProgressPct.textContent = `${Math.round(pct)}%`;
          dom.exportProgressLabel.textContent = label || "Rendering...";
          dom.exportProgressMeta.textContent = meta || "";
        },
        onFallbackNotice: (reason) => {
          if (dom.exportFallbackNotice) {
            dom.exportFallbackNotice.textContent = `Hybrid Fallback: ${reason}`;
            dom.exportFallbackNotice.classList.remove("hidden");
          }
        }
      });

      // Deduct 1 Firestore credit ONLY after render reaches status === "ready" AND passes MP4 validation!
      if (quality === "1080p") {
        if (result.status !== "ready" || !result.url || !result.integrity || !result.integrity.ok) {
          throw new Error("1080p Pro video verification did not pass. No credit was deducted.");
        }
        const remaining = await Exporter.deductExportCredit();
        state.credits = remaining;
        updateCreditsUI();
      } else if (typeof Exporter.markStarterExportUsed === "function") {
        Exporter.markStarterExportUsed();
        updateCreditsUI();
      }

      const dagSession = state.activeDagSession;
      const vaultEntry = {
        jobId: result.jobId || `local_${Date.now().toString(36)}`,
        projectTitle: (state.edl && state.edl.projectTitle) || "Taxtron Reel",
        status: "ready",
        stage: "ready",
        progress: 100,
        mode: result.mode || "browser",
        quality,
        aspectRatio: state.aspectRatio,
        fps: result.fps || (result.mode === "cloud" ? 60 : 30),
        width: result.width,
        height: result.height,
        durationSec: result.durationSec,
        sizeBytes: result.sizeBytes,
        fileName: result.fileName,
        url: result.url,
        downloadUrl: result.downloadUrl || (result.mode === "cloud" ? result.url : ""),
        outputUrl: result.mode === "cloud" ? result.url : "",
        blob: result.blob || null,
        templateId: (state.edl && (state.edl.activeCloudTemplateId || state.edl.templateId)) || (dagSession && dagSession.templateId) || "",
        ...(dagSession
          ? {
              qaScore: dagSession.qaScore,
              keptWithoutEditRatio: dagSession.keptWithoutEditRatio ?? 1.0,
              costControl: dagSession.costControl,
              agentTelemetry: dagSession.agentTelemetry
            }
          : {}),
        updatedAtMs: Date.now(),
        createdAtMs: Date.now(),
        isNew: true
      };

      state.sessionExports.unshift(vaultEntry);
      if (state.user && fb && typeof fb.upsertExportJob === "function") {
        fb.upsertExportJob(vaultEntry).catch((e) => console.warn("[TaxtronStudio] edit_jobs save warning:", e));
      }
      if (state.user && state.edl && state.edl.activeCloudTemplateId && fb) {
        if (typeof fb.recordTemplateWinRate === "function") {
          fb.recordTemplateWinRate(state.edl.activeCloudTemplateId, {
            event: "export",
            keptWithoutEditRatio: dagSession ? dagSession.keptWithoutEditRatio : 1.0,
            retentionScore: dagSession ? dagSession.qaScore / 100 : 0.88,
            directorModel: dagSession?.agentTelemetry?.directorModel || ""
          }).catch(() => {});
        } else if (typeof fb.recordTemplateMetric === "function") {
          fb.recordTemplateMetric(state.edl.activeCloudTemplateId, "exportsCompleted");
        }
      }
      renderExportsVault();

      state.lastExportUrl = result.url;
      state.lastExportResult = vaultEntry;
      const modeTag = result.mode === "cloud" ? "Cloud 60fps" : "Local H.264";
      dom.exportResultTitle.textContent = `${quality.toUpperCase()} ${modeTag} Render Complete!`;
      dom.exportResultMeta.textContent = `${result.width}×${result.height} • ${result.fps || 30}fps • ${result.durationSec.toFixed(1)}s • ${(result.sizeBytes / (1024 * 1024)).toFixed(2)} MB • Verified`;
      dom.exportDownloadLink.href = result.url;
      dom.exportDownloadLink.download = result.fileName;
      dom.exportResultBox.classList.remove("hidden");

      showToast(`${quality.toUpperCase()} MP4 verified & saved to My Exports!`, "gold");
    } catch (err) {
      if (!controller.signal.aborted) {
        showExportError(err.message || "Export failed. No credit was deducted.");
      } else {
        showToast("Export canceled.");
      }
    } finally {
      state.isExporting = false;
      state.exportAbortController = null;
      dom.exportProgressBox.classList.add("hidden");
      dom.export720Btn.disabled = false;
      dom.export1080Btn.disabled = false;
      if (dom.exportRetryBtn) dom.exportRetryBtn.disabled = false;
    }
  }

  /* --------------------------------------------------------------------------
     Event Wiring
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // Project title
    dom.projectTitleInput.addEventListener("change", () => {
      if (!state.edl) return;
      const next = EDL.serializeEdlForApi(state.edl);
      next.projectTitle = dom.projectTitleInput.value.trim() || "Untitled Viral Reel";
      setEdl(next, true);
    });

    // Aspect ratio buttons
    dom.aspectBtns.forEach((btn) => {
      btn.addEventListener("click", () => setAspectRatio(btn.dataset.aspect));
    });

    // Undo / Redo
    dom.undoBtn.addEventListener("click", () => {
      const prev = state.history.undo();
      if (prev) setEdl(prev, false);
    });
    dom.redoBtn.addEventListener("click", () => {
      const next = state.history.redo();
      if (next) setEdl(next, false);
    });

    // File upload & drag/drop
    dom.dropzone.addEventListener("click", () => dom.fileInput.click());
    dom.stageUploadBtn.addEventListener("click", () => dom.fileInput.click());
    dom.dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        dom.fileInput.click();
      }
    });
    dom.fileInput.addEventListener("change", (e) => {
      handleFilesUpload(e.target.files);
      dom.fileInput.value = "";
    });

    ["dragenter", "dragover"].forEach((evt) => {
      dom.dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dom.dropzone.classList.add("drag-over");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      dom.dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dom.dropzone.classList.remove("drag-over");
      });
    });
    dom.dropzone.addEventListener("drop", (e) => {
      if (e.dataTransfer && e.dataTransfer.files) {
        handleFilesUpload(e.dataTransfer.files);
      }
    });

    // Demo loader
    dom.loadDemoBtn.addEventListener("click", loadDemoReel);
    dom.stageDemoBtn.addEventListener("click", loadDemoReel);

    // Clip list actions (delegated)
    dom.clipList.addEventListener("click", (e) => {
      const delBtn = e.target.closest("[data-clip-del]");
      if (delBtn) {
        removeClip(delBtn.dataset.clipDel);
        return;
      }
      const moveBtn = e.target.closest("[data-clip-move]");
      if (moveBtn) {
        moveClip(moveBtn.dataset.clipId, moveBtn.dataset.clipMove === "up" ? -1 : 1);
      }
    });

    // Template Production Engine strip (Brand, Vlog, 2D, 3D Captions, 3D Graphics)
    if (dom.templateStrip) {
      dom.templateStrip.addEventListener("click", (e) => {
        const btn = e.target.closest(".template-pill");
        if (!btn) return;
        if (dom.cloudTemplateSelect) dom.cloudTemplateSelect.value = "";
        applyProductionTemplate(btn.dataset.template, { forcePrompt: true });
      });
    }

    if (dom.cloudTemplateSelect) {
      dom.cloudTemplateSelect.addEventListener("change", () => {
        const id = dom.cloudTemplateSelect.value;
        if (!id) return;
        applyProductionTemplate(id, { forcePrompt: true });
      });
    }

    // Cross-Check status badge click: toggle detailed cross-check report
    if (dom.crossCheckBadge) {
      dom.crossCheckBadge.addEventListener("click", () => {
        if (state.edl) {
          const check = EDL.runEveryTurnCrossCheck({
            turnType: "manual_check",
            rawEdl: state.edl,
            clipsMap: state.clipsMap,
            captionOptions: state.captionOptions,
            aspectRatio: state.aspectRatio,
            ensureFullCoverage: false
          });
          applyCrossCheckReport(check, { forceShow: true, notifyFixes: false });
        }
        if (dom.crossCheckBox) {
          dom.crossCheckBox.classList.toggle("hidden");
        }
        if (dom.studioShell && window.innerWidth <= 1024 && dom.crossCheckBox && !dom.crossCheckBox.classList.contains("hidden")) {
          dom.studioShell.dataset.activeSheet = "ai";
        }
      });
    }

    // Presets & Quick prompts
    const selectPreset = (presetName) => {
      state.selectedPreset = presetName;
      dom.presetStrip.querySelectorAll(".preset-pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.preset === presetName);
      });
    };

    dom.presetStrip.addEventListener("click", (e) => {
      const btn = e.target.closest(".preset-pill");
      if (!btn) return;
      selectPreset(btn.dataset.preset);
      if (Templates) {
        const inferred = Templates.inferTemplateIdFromPreset(btn.dataset.preset);
        syncTemplateUI(inferred);
      }
      if (EDL.PRESET_PROMPTS && EDL.PRESET_PROMPTS[btn.dataset.preset] && !dom.directorPrompt.value.trim()) {
        dom.directorPrompt.value = EDL.PRESET_PROMPTS[btn.dataset.preset];
      }
    });

    if (dom.brandPrPresetBtn) {
      dom.brandPrPresetBtn.addEventListener("click", () => {
        const presetName = "Brand & PR (Viral + Finance)";
        selectPreset(presetName);
        syncTemplateUI("brand");
        if (Templates) {
          const tpl = Templates.getTemplate("brand");
          state.captionOptions = { ...tpl.captionOptions };
          syncCaptionControlsUI();
        }
        dom.directorPrompt.value =
          (EDL.PRESET_PROMPTS && EDL.PRESET_PROMPTS[presetName]) ||
          "Create a viral Brand & PR + Finance/Value product reel with a 1.18x zoom-punch hook, Brand PR badge, kinetic captions, ₹/value counter, and translucent 3-bullet glass card.";
        if (state.clips.length > 0) {
          runAiDirector();
        } else {
          dom.directorPrompt.focus();
          showToast("Brand & PR (Viral + Finance) preset loaded! Upload a clip or click ✦ Try Sample Reel to run.", "gold");
        }
      });
    }

    document.querySelectorAll(".quick-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        dom.directorPrompt.value = chip.dataset.prompt || "";
        dom.directorPrompt.focus();
      });
    });

    // Auto-edit button
    dom.autoEditBtn.addEventListener("click", runAiDirector);

    if (dom.listenScoutApplyBtn) {
      dom.listenScoutApplyBtn.addEventListener("click", () => {
        if (!state.scoutReport || !state.scoutReport.selectedTemplateId) return;
        applyProductionTemplate(state.scoutReport.selectedTemplateId, { forcePrompt: false });
      });
    }
    if (dom.listenScoutRefreshBtn) {
      dom.listenScoutRefreshBtn.addEventListener("click", () => {
        if (!state.clips.length) {
          showToast("Upload a clip first to listen & scout Style Packs.", "error");
          return;
        }
        runListenAndScout({ trigger: "manual_refresh", force: true }).catch((err) => {
          showToast(err?.message || "Audio listener refresh failed.", "error");
        });
      });
    }

    // Stage toggles
    dom.toggleCaptions.addEventListener("change", () => {
      state.showCaptions = dom.toggleCaptions.checked;
      renderPreviewFrame();
    });
    dom.toggleOverlays.addEventListener("change", () => {
      state.showOverlays = dom.toggleOverlays.checked;
      renderPreviewFrame();
    });
    dom.toggleSafeZones.addEventListener("change", () => {
      state.showSafeZones = dom.toggleSafeZones.checked;
      renderPreviewFrame();
    });

    // Transport controls
    dom.playPauseBtn.addEventListener("click", () => {
      if (state.isPlaying) stopPlayback();
      else startPlayback();
    });
    dom.jumpStartBtn.addEventListener("click", () => seekTo(0));
    dom.jumpEndBtn.addEventListener("click", () => {
      if (state.edl) seekTo(state.edl.totalDuration);
    });
    dom.stepBackBtn.addEventListener("click", () => seekTo(state.currentTime - 0.5));
    dom.stepFwdBtn.addEventListener("click", () => seekTo(state.currentTime + 0.5));

    dom.muteBtn.addEventListener("click", () => {
      state.isMuted = !state.isMuted;
      dom.volOnIcon.classList.toggle("hidden", state.isMuted);
      dom.volOffIcon.classList.toggle("hidden", !state.isMuted);
      if (state.activeVideoEl) state.activeVideoEl.muted = state.isMuted;
    });
    dom.volumeSlider.addEventListener("input", () => {
      state.volume = Number(dom.volumeSlider.value);
      if (state.activeVideoEl) state.activeVideoEl.volume = state.volume;
    });

    // Inspector tabs
    dom.tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => switchInspectorTab(btn.dataset.tab));
    });

    // Caption global style controls (every adjustment runs cross-check on safe margins & scale)
    const runCaptionOptionsCrossCheck = () => {
      if (state.edl) {
        const rep = EDL.runEveryTurnCrossCheck({
          turnType: "manual_edit",
          rawEdl: state.edl,
          clipsMap: state.clipsMap,
          captionOptions: state.captionOptions,
          aspectRatio: state.aspectRatio,
          ensureFullCoverage: false
        });
        state.captionOptions = rep.captionOptions;
        syncCaptionControlsUI();
        applyCrossCheckReport(rep, { notifyFixes: false });
      }
      renderPreviewFrame();
    };

    dom.captionStyleSelect.addEventListener("change", () => {
      state.captionOptions.theme = dom.captionStyleSelect.value;
      runCaptionOptionsCrossCheck();
    });
    dom.captionYRange.addEventListener("input", () => {
      state.captionOptions.yPct = Number(dom.captionYRange.value);
      dom.captionYVal.textContent = `${state.captionOptions.yPct}%`;
      runCaptionOptionsCrossCheck();
    });
    dom.captionScaleRange.addEventListener("input", () => {
      state.captionOptions.scale = Number(dom.captionScaleRange.value);
      dom.captionScaleVal.textContent = `${state.captionOptions.scale.toFixed(2)}x`;
      runCaptionOptionsCrossCheck();
    });

    // Add Cut & Split Cut at Playhead (S)
    if (dom.splitCutBtn) {
      dom.splitCutBtn.addEventListener("click", performSplitCutAtPlayhead);
    }
    if (dom.inspectorSplitCutBtn) {
      dom.inspectorSplitCutBtn.addEventListener("click", performSplitCutAtPlayhead);
    }
    if (dom.magneticSilenceSnapToggle) {
      state.magneticSilenceSnap = Boolean(dom.magneticSilenceSnapToggle.checked);
      dom.magneticSilenceSnapToggle.addEventListener("change", () => {
        state.magneticSilenceSnap = Boolean(dom.magneticSilenceSnapToggle.checked);
        showToast(
          state.magneticSilenceSnap
            ? "Magnetic Silence Snap enabled for cut trim & split."
            : "Magnetic Silence Snap disabled (0.05s grid snap active)."
        );
      });
    }
    dom.addCutBtn.addEventListener("click", () => {
      if (!state.clips.length) {
        showToast("Upload a clip first.", "error");
        return;
      }
      const base = state.edl ? EDL.serializeEdlForApi(state.edl) : EDL.serializeEdlForApi(EDL.buildDefaultEdl(state.clips));
      const clip = state.clips[0];
      base.cuts.push({
        clipId: clip.clipId,
        startSec: 0,
        endSec: Math.min(3, clip.durationSec),
        zoomPunch: false,
        userLocked: true
      });
      setEdl(base, true, { turnType: "manual_edit" });
    });

    // Cuts inspector edits (strictly clamped to source clip bounds; marks cut userLocked)
    dom.cutsInspectorList.addEventListener("change", (e) => {
      const el = e.target;
      const field = el.dataset.cutField;
      if (!field || !state.edl) return;
      const idx = Number(el.dataset.cutIdx);
      const next = EDL.serializeEdlForApi(state.edl);
      const cut = next.cuts[idx];
      if (!cut) return;

      if (field === "zoomPunch") {
        cut.zoomPunch = el.checked;
      } else if (field === "clipId") {
        cut.clipId = el.value;
        const targetClip = state.clipsMap.get(el.value);
        if (targetClip) {
          const maxDur = Math.max(0.1, Number(targetClip.durationSec) || 5);
          const minCut = Math.min(EDL.MIN_CUT_SEC, maxDur);
          cut.startSec = EDL.clamp(cut.startSec, 0, Math.max(0, maxDur - minCut));
          cut.endSec = EDL.clamp(cut.endSec, cut.startSec + minCut, maxDur);
        }
      } else {
        const srcClip = state.clipsMap.get(cut.clipId);
        const maxDur = srcClip ? Math.max(0.1, Number(srcClip.durationSec) || 5) : 300;
        const minCut = Math.min(EDL.MIN_CUT_SEC, maxDur);
        const parsed = Number(el.value);
        if (!Number.isFinite(parsed)) return;
        if (field === "startSec") {
          cut.startSec = EDL.clamp(parsed, 0, Math.max(0, maxDur - minCut));
          if (cut.endSec < cut.startSec + minCut) {
            cut.endSec = EDL.clamp(cut.startSec + minCut, minCut, maxDur);
          }
        } else if (field === "endSec") {
          cut.endSec = EDL.clamp(parsed, minCut, maxDur);
          if (cut.startSec > cut.endSec - minCut) {
            cut.startSec = Math.max(0, cut.endSec - minCut);
          }
        }
      }
      cut.userLocked = true;
      setEdl(next, true, { turnType: "manual_edit" });
    });
    dom.cutsInspectorList.addEventListener("click", (e) => {
      const lockBtn = e.target.closest("[data-toggle-lock]");
      if (lockBtn && state.edl) {
        const [, idxStr] = lockBtn.dataset.toggleLock.split(":");
        const idx = Number(idxStr);
        const next = EDL.serializeEdlForApi(state.edl);
        if (next.cuts[idx]) {
          next.cuts[idx].userLocked = !next.cuts[idx].userLocked;
          setEdl(next, true, { turnType: "manual_edit" });
        }
        return;
      }
      const del = e.target.closest("[data-del-cut]");
      if (del && state.edl && state.edl.cuts.length > 1) {
        const next = EDL.serializeEdlForApi(state.edl);
        next.cuts.splice(Number(del.dataset.delCut), 1);
        setEdl(next, true, { turnType: "manual_edit" });
        return;
      }
      const jump = e.target.closest("[data-jump-sec]");
      if (jump) seekTo(Number(jump.dataset.jumpSec));
    });

    // Sync 2-4 word Whisper active-speaker caption chunks
    if (dom.syncWhisperCaptionsBtn) {
      dom.syncWhisperCaptionsBtn.addEventListener("click", () => {
        if (!state.edl || state.edl.totalDuration <= 0) {
          showToast("Add clips to your timeline first.", "error");
          return;
        }
        const next = EDL.serializeEdlForApi(state.edl);
        const lockedCaps = next.captions.filter((c) => Boolean(c && c.userLocked));
        let syncedCaps = [];
        if (
          state.listenAnalysis &&
          Array.isArray(state.listenAnalysis.words) &&
          state.listenAnalysis.words.length > 0
        ) {
          syncedCaps = EDL.buildCaptionsFromListenAnalysis(
            state.listenAnalysis,
            state.edl.cuts,
            state.lastAudioExtraction ? state.lastAudioExtraction.audioOffsets : null,
            { preserveLockedCaptions: lockedCaps }
          );
        } else {
          const unlockedWords = next.captions
            .filter((c) => !c.userLocked)
            .flatMap((c) => c.words || []);
          const chunked = EDL.chunkWordsToActiveSpeakerPhrases(unlockedWords, {
            maxTimelineSec: state.edl.totalDuration
          });
          syncedCaps = [...chunked, ...lockedCaps].sort((a, b) => a.startSec - b.startSec);
        }
        if (!syncedCaps.length) {
          showToast("No spoken word timestamps detected yet — add a phrase or run Auto-Direct.", "gold");
          return;
        }
        next.captions = syncedCaps;
        setEdl(next, true, { turnType: "manual_edit" });
        showToast(`Synced ${syncedCaps.length} active-speaker 2–4 word caption phrases.`);
      });
    }

    // Add Caption
    dom.addCaptionBtn.addEventListener("click", () => {
      if (!state.edl || state.edl.totalDuration <= 0) {
        showToast("Add clips to your timeline first.", "error");
        return;
      }
      const next = EDL.serializeEdlForApi(state.edl);
      const start = EDL.clamp(state.currentTime, 0, Math.max(0, state.edl.totalDuration - 0.5));
      const end = EDL.clamp(start + 1.8, start + 0.5, state.edl.totalDuration);
      const mid = (start + end) / 2;
      next.captions.push({
        startSec: start,
        endSec: end,
        userLocked: true,
        words: [
          { text: "NEW", startSec: start, endSec: mid, highlight: false },
          { text: "CAPTION", startSec: mid, endSec: end, highlight: true }
        ]
      });
      state.selectedItem = { type: "caption", index: next.captions.length - 1 };
      setEdl(next, true, { turnType: "manual_edit" });
    });

    // Captions inspector edits (marks edited caption userLocked)
    dom.captionsInspectorList.addEventListener("change", (e) => {
      if (!state.edl) return;
      const el = e.target;
      const next = EDL.serializeEdlForApi(state.edl);

      if (el.dataset.capText !== undefined) {
        const idx = Number(el.dataset.capText);
        const cap = next.captions[idx];
        if (!cap) return;
        const tokens = el.value.trim().split(/\s+/).filter(Boolean);
        if (!tokens.length) return;
        const rawWords = tokens.map((t, wi) => ({
          text: t.toUpperCase(),
          highlight: Boolean(cap.words[wi] && cap.words[wi].highlight)
        }));
        cap.words =
          typeof EDL.distributeWordTimings === "function"
            ? EDL.distributeWordTimings(rawWords, cap.startSec, cap.endSec, 1)
            : rawWords.map((w, wi) => {
                const dur = Math.max(0.2, cap.endSec - cap.startSec);
                const step = dur / tokens.length;
                return {
                  ...w,
                  startSec: EDL.round3(cap.startSec + wi * step),
                  endSec: EDL.round3(cap.startSec + (wi + 1) * step)
                };
              });
        cap.userLocked = true;
        state.selectedItem = { type: "caption", index: idx };
        setEdl(next, true, { turnType: "manual_edit" });
      } else if (el.dataset.capTime) {
        const idx = Number(el.dataset.capIdx);
        const cap = next.captions[idx];
        if (!cap) return;
        const totalDur = Math.max(0.25, state.edl.totalDuration);
        const val = Number(el.value);
        if (!Number.isFinite(val)) return;
        if (el.dataset.capTime === "startSec") {
          cap.startSec = EDL.clamp(val, 0, Math.max(0, totalDur - 0.2));
          if (cap.endSec < cap.startSec + 0.2) {
            cap.endSec = Math.min(totalDur, cap.startSec + 0.6);
          }
        } else {
          cap.endSec = EDL.clamp(val, Math.min(totalDur, cap.startSec + 0.2), totalDur);
        }
        if (typeof EDL.distributeWordTimings === "function") {
          cap.words = EDL.distributeWordTimings(cap.words, cap.startSec, cap.endSec, 1);
        } else {
          const dur = Math.max(0.2, cap.endSec - cap.startSec);
          const step = dur / Math.max(1, cap.words.length);
          cap.words.forEach((w, wi) => {
            w.startSec = EDL.round3(cap.startSec + wi * step);
            w.endSec = EDL.round3(cap.startSec + (wi + 1) * step);
          });
        }
        cap.userLocked = true;
        state.selectedItem = { type: "caption", index: idx };
        setEdl(next, true, { turnType: "manual_edit" });
      }
    });

    dom.captionsInspectorList.addEventListener("click", (e) => {
      if (!state.edl) return;
      const lockBtn = e.target.closest("[data-toggle-lock]");
      if (lockBtn) {
        const [, idxStr] = lockBtn.dataset.toggleLock.split(":");
        const idx = Number(idxStr);
        const next = EDL.serializeEdlForApi(state.edl);
        if (next.captions[idx]) {
          next.captions[idx].userLocked = !next.captions[idx].userLocked;
          setEdl(next, true, { turnType: "manual_edit" });
        }
        return;
      }
      const hiBtn = e.target.closest("[data-toggle-word-hi]");
      if (hiBtn) {
        const [ci, wi] = hiBtn.dataset.toggleWordHi.split(":").map(Number);
        const res = EDL.toggleCaptionWordHighlight(state.edl, ci, wi, state.clipsMap);
        if (res && res.ok) {
          state.selectedItem = { type: "caption", index: ci };
          setEdl(res.edl, true, { turnType: "manual_edit" });
          const word = res.edl.captions[ci]?.words?.[wi];
          if (word) seekTo(word.startSec + 0.02);
        }
        return;
      }
      const phraseHiBtn = e.target.closest("[data-toggle-phrase-hi]");
      if (phraseHiBtn) {
        const ci = Number(phraseHiBtn.dataset.togglePhraseHi);
        const res = EDL.toggleCaptionWordHighlight(state.edl, ci, -1, state.clipsMap);
        if (res && res.ok) {
          state.selectedItem = { type: "caption", index: ci };
          setEdl(res.edl, true, { turnType: "manual_edit" });
          const cap = res.edl.captions[ci];
          if (cap) seekTo(cap.startSec + 0.04);
        }
        return;
      }
      const rechunkBtn = e.target.closest("[data-rechunk-cap]");
      if (rechunkBtn) {
        const ci = Number(rechunkBtn.dataset.rechunkCap);
        const res = EDL.rechunkCaptionToActiveSpeaker(state.edl, ci, state.clipsMap);
        if (res && res.ok) {
          state.selectedItem = { type: "caption", index: ci };
          setEdl(res.edl, true, { turnType: "manual_edit" });
          showToast(`Split caption into ${res.insertedCount} Whisper-paced phrases.`);
        }
        return;
      }
      const nudgeCapBtn = e.target.closest("[data-nudge-cap]");
      if (nudgeCapBtn) {
        const [ciStr, field, deltaStr] = nudgeCapBtn.dataset.nudgeCap.split(":");
        const ci = Number(ciStr);
        const res = EDL.nudgeCaptionTiming(state.edl, ci, field, Number(deltaStr), state.clipsMap);
        if (res && res.ok) {
          state.selectedItem = { type: "caption", index: ci };
          setEdl(res.edl, true, { turnType: "manual_edit" });
          seekTo((field === "startSec" ? res.startSec : Math.max(res.startSec, res.endSec - 0.05)) + 0.01);
        }
        return;
      }
      const nudgeWordBtn = e.target.closest("[data-nudge-word]");
      if (nudgeWordBtn) {
        const [ciStr, wiStr, field, deltaStr] = nudgeWordBtn.dataset.nudgeWord.split(":");
        const ci = Number(ciStr);
        const wi = Number(wiStr);
        const res = EDL.nudgeCaptionWordTiming(state.edl, ci, wi, field, Number(deltaStr), state.clipsMap);
        if (res && res.ok) {
          state.selectedItem = { type: "caption", index: ci };
          setEdl(res.edl, true, { turnType: "manual_edit" });
          seekTo(res.startSec + 0.01);
        }
        return;
      }
      const del = e.target.closest("[data-del-cap]");
      if (del) {
        const next = EDL.serializeEdlForApi(state.edl);
        next.captions.splice(Number(del.dataset.delCap), 1);
        setEdl(next, true, { turnType: "manual_edit" });
        return;
      }
      const jump = e.target.closest("[data-jump-sec]");
      if (jump) {
        seekTo(Number(jump.dataset.jumpSec));
        return;
      }
      if (!e.target.closest("input, textarea, select, button")) {
        const card = e.target.closest("[data-cap-idx]");
        if (card) {
          const ci = Number(card.dataset.capIdx);
          const cap = state.edl.captions[ci];
          state.selectedItem = { type: "caption", index: ci };
          renderAllViews();
          if (cap) seekTo(cap.startSec + 0.04);
        }
      }
    });

    // Add Motion Graphic Overlays (marks newly added overlay userLocked)
    document.querySelectorAll("[data-add-overlay]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.edl || state.edl.totalDuration <= 0) {
          showToast("Add clips to your timeline first.", "error");
          return;
        }
        const type = btn.dataset.addOverlay;
        const next = EDL.serializeEdlForApi(state.edl);
        const start = EDL.clamp(state.currentTime, 0, Math.max(0, state.edl.totalDuration - 0.8));
        const end = EDL.clamp(start + (type === "glass_card" ? 3.2 : 2.4), start + 0.8, state.edl.totalDuration);

        if (type === "number_counter") {
          next.overlays.push({
            type,
            startSec: start,
            endSec: end,
            title: "REVENUE GROWTH",
            subtitle: "Monthly creator milestone",
            bullets: [],
            fromValue: 0,
            toValue: 50000,
            prefix: "₹",
            suffix: "+",
            accentColor: "#f5a524",
            userLocked: true
          });
        } else if (type === "card_3d") {
          next.overlays.push({
            type,
            startSec: start,
            endSec: end,
            title: "3D METRIC LIFT",
            subtitle: "Verified performance jump",
            bullets: [],
            fromValue: 0,
            toValue: 350,
            prefix: "+",
            suffix: "%",
            accentColor: "#f5a524",
            userLocked: true
          });
        } else if (type === "plate_3d") {
          next.overlays.push({
            type,
            startSec: start,
            endSec: end,
            title: "3D SPOTLIGHT",
            subtitle: "DEPTH CALLOUT",
            bullets: [],
            fromValue: 0,
            toValue: 0,
            prefix: "",
            suffix: "",
            accentColor: "#38d6c4",
            userLocked: true
          });
        } else if (type === "callout_2d") {
          next.overlays.push({
            type,
            startSec: start,
            endSec: end,
            title: "KEY MOMENT",
            subtitle: "2D Story Beat",
            bullets: [],
            fromValue: 0,
            toValue: 0,
            prefix: "",
            suffix: "",
            accentColor: "#38d6c4",
            userLocked: true
          });
        } else if (type === "glass_card") {
          next.overlays.push({
            type,
            startSec: start,
            endSec: end,
            title: "3 Key Takeaways",
            subtitle: "Taxtron AI Framework",
            bullets: ["Hook in first 2 seconds", "Cut silent dead air", "End with a crisp CTA"],
            fromValue: 0,
            toValue: 0,
            prefix: "",
            suffix: "",
            accentColor: "#38d6c4",
            userLocked: true
          });
        } else {
          next.overlays.push({
            type: "headline_wall",
            startSec: start,
            endSec: end,
            title: "THE BIG SHIFT",
            subtitle: "Chapter 01",
            bullets: [],
            fromValue: 0,
            toValue: 0,
            prefix: "",
            suffix: "",
            accentColor: "#38d6c4",
            userLocked: true
          });
        }

        setEdl(next, true, { turnType: "manual_edit" });
        seekTo(start + 0.45);
      });
    });

    // Overlays inspector edits (marks edited overlay userLocked)
    dom.overlaysInspectorList.addEventListener("change", (e) => {
      if (!state.edl) return;
      const el = e.target;
      const field = el.dataset.ovField;
      if (!field) return;
      const idx = Number(el.dataset.ovIdx);
      const next = EDL.serializeEdlForApi(state.edl);
      if (!next.overlays[idx]) return;

      if (field === "bullets") {
        next.overlays[idx].bullets = el.value
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 3);
      } else if (["fromValue", "toValue", "startSec", "endSec"].includes(field)) {
        next.overlays[idx][field] = Number(el.value);
      } else {
        next.overlays[idx][field] = el.value;
      }
      next.overlays[idx].userLocked = true;
      setEdl(next, true, { turnType: "manual_edit" });
    });

    dom.overlaysInspectorList.addEventListener("click", (e) => {
      if (!state.edl) return;
      const lockBtn = e.target.closest("[data-toggle-lock]");
      if (lockBtn) {
        const [, idxStr] = lockBtn.dataset.toggleLock.split(":");
        const idx = Number(idxStr);
        const next = EDL.serializeEdlForApi(state.edl);
        if (next.overlays[idx]) {
          next.overlays[idx].userLocked = !next.overlays[idx].userLocked;
          setEdl(next, true, { turnType: "manual_edit" });
        }
        return;
      }
      const del = e.target.closest("[data-del-ov]");
      if (del) {
        const next = EDL.serializeEdlForApi(state.edl);
        next.overlays.splice(Number(del.dataset.delOv), 1);
        setEdl(next, true, { turnType: "manual_edit" });
        return;
      }
      const jump = e.target.closest("[data-jump-sec]");
      if (jump) seekTo(Number(jump.dataset.jumpSec));
    });

    // Timeline Zoom & Scrubbing
    dom.timelineZoom.addEventListener("input", () => {
      state.timelineZoom = Number(dom.timelineZoom.value);
      renderTimeline();
    });

    let isScrubbing = false;
    const scrubFromClientX = (clientX) => {
      if (!state.edl || state.edl.totalDuration <= 0) return;
      const rect = dom.timelineLanes.getBoundingClientRect();
      const x = Math.max(0, clientX - rect.left);
      const pps = getTimelinePixelsPerSec();
      seekTo(x / pps);
    };

    dom.timelineRuler.addEventListener("pointerdown", (e) => {
      isScrubbing = true;
      dom.timelineRuler.setPointerCapture(e.pointerId);
      scrubFromClientX(e.clientX);
    });
    dom.timelineRuler.addEventListener("pointermove", (e) => {
      if (isScrubbing) scrubFromClientX(e.clientX);
    });
    dom.timelineRuler.addEventListener("pointerup", () => {
      isScrubbing = false;
    });

    let suppressTimelineClickUntil = 0;

    if (dom.trackCuts) {
      dom.trackCuts.addEventListener("pointerdown", (e) => {
        const handle = e.target.closest("[data-trim-handle]");
        if (!handle || !state.edl || !Array.isArray(state.edl.cuts)) return;
        const cutIndex = Number(handle.dataset.cutIdx);
        const edge = handle.dataset.trimHandle;
        const targetCut = state.edl.cuts[cutIndex];
        if (!targetCut || (edge !== "left" && edge !== "right")) return;

        e.preventDefault();
        e.stopPropagation();
        if (state.isPlaying) stopPlayback();

        const drag = {
          cutIndex,
          edge,
          startClientX: e.clientX,
          pps: Math.max(4, getTimelinePixelsPerSec()),
          baseEdl: EDL.serializeEdlForApi(state.edl),
          initialStartSec: targetCut.startSec,
          initialEndSec: targetCut.endSec,
          speed: Math.max(0.65, Number(targetCut.speed) || 1.0),
          lastTrimResult: null
        };

        state.selectedItem = { type: "cut", index: cutIndex };

        const onPointerMove = (moveEv) => {
          const deltaPx = moveEv.clientX - drag.startClientX;
          const deltaSourceSec = (deltaPx / drag.pps) * drag.speed;
          const candidateSourceSec =
            drag.edge === "left"
              ? drag.initialStartSec + deltaSourceSec
              : drag.initialEndSec + deltaSourceSec;

          const res = EDL.trimCutEdge(
            drag.baseEdl,
            drag.cutIndex,
            drag.edge,
            candidateSourceSec,
            state.clipsMap,
            {
              snapStepSec: EDL.TRIM_SNAP_STEP_SEC || 0.05,
              magneticSilenceSnap: state.magneticSilenceSnap,
              silenceGaps: state.listenAnalysis?.silenceGaps,
              audioOffsets: state.lastAudioExtraction?.audioOffsets
            }
          );
          if (!res || !res.ok) return;

          drag.lastTrimResult = res;
          state.edl = res.edl;
          const trimmedCut = res.edl.cuts[drag.cutIndex];
          if (trimmedCut) {
            state.currentTime =
              drag.edge === "left"
                ? trimmedCut.editedStart
                : Math.max(trimmedCut.editedStart, trimmedCut.editedEnd - 0.04);
          }
          syncActiveVideoForTime(state.currentTime, false);
          renderTimeline({
            cutIndex: drag.cutIndex,
            edge: drag.edge,
            snappedToSilence: res.snappedToSilence
          });
          renderPreviewFrame();
        };

        const cleanupListeners = () => {
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerUp);
          window.removeEventListener("pointercancel", onPointerUp);
        };

        const onPointerUp = () => {
          cleanupListeners();
          suppressTimelineClickUntil = performance.now() + 140;

          const res = drag.lastTrimResult;
          const trimmedCut = res && res.edl && res.edl.cuts ? res.edl.cuts[drag.cutIndex] : null;
          const changed =
            trimmedCut &&
            (Math.abs(trimmedCut.startSec - drag.initialStartSec) > 0.001 ||
              Math.abs(trimmedCut.endSec - drag.initialEndSec) > 0.001);

          if (changed && res) {
            setEdl(EDL.serializeEdlForApi(res.edl), true, { turnType: "manual_edit" });
            if (res.snappedToSilence) {
              showToast(`Cut ${drag.cutIndex + 1} ${drag.edge === "left" ? "In" : "Out"} snapped to silence at ${res.sourceTime.toFixed(2)}s ⚡`, "gold");
            }
          } else {
            setEdl(drag.baseEdl, false, { turnType: "timeline_update", notifyFixes: false });
          }
        };

        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
        window.addEventListener("pointercancel", onPointerUp);
      });
    }

    if (dom.trackBroll) {
      dom.trackBroll.addEventListener("pointerdown", (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (!state.edl || !Array.isArray(state.edl.brollAssets) || typeof EDL.updateBrollAssetTiming !== "function") return;

        const handle = e.target.closest("[data-broll-handle]");
        const block = e.target.closest("[data-broll-idx]");
        if (!block) return;

        const assetIndex = Number(handle ? handle.dataset.brollIdx : block.dataset.brollIdx);
        const targetBroll = state.edl.brollAssets[assetIndex];
        if (!targetBroll) return;

        const mode = handle
          ? handle.dataset.brollHandle === "left"
            ? "trim_left"
            : "trim_right"
          : "move";

        e.preventDefault();
        e.stopPropagation();

        const drag = {
          assetIndex,
          mode,
          startClientX: e.clientX,
          pps: Math.max(4, getTimelinePixelsPerSec()),
          baseEdl: EDL.serializeEdlForApi(state.edl),
          initialStartSec: Number(targetBroll.startSec) || 0,
          initialEndSec: Number(targetBroll.endSec) || 0,
          moved: false,
          lastResult: null
        };

        const onPointerMove = (moveEv) => {
          const deltaPx = moveEv.clientX - drag.startClientX;
          if (!drag.moved && Math.abs(deltaPx) < 3) return;
          if (!drag.moved) {
            drag.moved = true;
            if (state.isPlaying) stopPlayback();
            state.selectedItem = { type: "broll", index: drag.assetIndex };
          }

          const deltaSec = deltaPx / drag.pps;
          const params =
            drag.mode === "trim_left"
              ? { startSec: drag.initialStartSec + deltaSec }
              : drag.mode === "trim_right"
              ? { endSec: drag.initialEndSec + deltaSec }
              : { startSec: drag.initialStartSec + deltaSec };

          const res = EDL.updateBrollAssetTiming(
            drag.baseEdl,
            drag.assetIndex,
            drag.mode,
            params,
            state.clipsMap,
            {
              snapStepSec: EDL.TRIM_SNAP_STEP_SEC || 0.05,
              magneticSnap: state.magneticSilenceSnap,
              listenAnalysis: state.listenAnalysis,
              audioOffsets: state.lastAudioExtraction?.audioOffsets
            }
          );
          if (!res || !res.ok) return;

          drag.lastResult = res;
          state.edl = res.edl;
          state.currentTime =
            drag.mode === "trim_right"
              ? Math.max(res.startSec, res.endSec - 0.04)
              : Math.min(Math.max(0, res.edl.totalDuration - 0.02), res.startSec + 0.04);

          syncActiveVideoForTime(state.currentTime, false);
          renderTimeline({
            brollIndex: drag.assetIndex,
            mode: drag.mode,
            snapped: res.snapped,
            snapKind: res.snapKind,
            snapLabel: res.snapLabel,
            snapTime: res.snapTime
          });
          renderPreviewFrame();
        };

        const cleanupListeners = () => {
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerUp);
          window.removeEventListener("pointercancel", onPointerUp);
        };

        const onPointerUp = () => {
          cleanupListeners();
          if (!drag.moved) return;

          suppressTimelineClickUntil = performance.now() + 140;
          const res = drag.lastResult;
          const updated = res && res.edl && res.edl.brollAssets ? res.edl.brollAssets[drag.assetIndex] : null;
          const changed =
            updated &&
            (Math.abs(updated.startSec - drag.initialStartSec) > 0.001 ||
              Math.abs(updated.endSec - drag.initialEndSec) > 0.001);

          if (changed && res) {
            setEdl(EDL.serializeEdlForApi(res.edl), true, { turnType: "manual_edit" });
            if (res.snapped) {
              showToast(`B-Roll ${drag.assetIndex + 1} snapped to ${res.snapLabel} ⚡`, "gold");
            }
          } else {
            setEdl(drag.baseEdl, false, { turnType: "timeline_update", notifyFixes: false });
          }
        };

        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
        window.addEventListener("pointercancel", onPointerUp);
      });
    }

    dom.timelineLanes.addEventListener("click", (e) => {
      if (performance.now() < suppressTimelineClickUntil) return;
      if (e.target.closest("[data-trim-handle], [data-broll-handle]")) return;
      const block = e.target.closest("[data-tl-select]");
      if (!block) return;
      const [type, idxStr] = block.dataset.tlSelect.split(":");
      state.selectedItem = { type, index: Number(idxStr) };
      setActiveSheet("inspect");
      if (type === "cut") switchInspectorTab("cuts");
      else if (type === "broll") switchInspectorTab("assets");
      else if (type === "caption") switchInspectorTab("captions");
      else if (type === "overlay") switchInspectorTab("overlays");
      renderAllViews();
      seekTo(Number(block.dataset.tlTime) || 0);
    });

    // Mobile & Tablet focused sheet switcher
    if (dom.sheetSwitcher) {
      dom.sheetSwitcher.addEventListener("click", (e) => {
        const tab = e.target.closest(".sheet-tab");
        if (!tab) return;
        setActiveSheet(tab.dataset.sheet);
      });
    }

    window.addEventListener("resize", renderTimeline);

    // Google Auth & Auth Prompt Modal
    dom.googleSignInBtn.addEventListener("click", () => triggerGoogleSignIn(false));
    dom.signOutBtn.addEventListener("click", triggerSignOut);
    dom.authPromptGoogleBtn.addEventListener("click", () => triggerGoogleSignIn(true));
    dom.authPromptCancelBtn.addEventListener("click", () => closeAuthPromptModal(true));
    dom.closeAuthPromptBtn.addEventListener("click", () => closeAuthPromptModal(true));
    dom.authPromptModal.addEventListener("click", (e) => {
      if (e.target === dom.authPromptModal) closeAuthPromptModal(true);
    });

    // Plain-English AI Refine Bar & 1-Tap Chips
    if (dom.aiRefineBtn) {
      dom.aiRefineBtn.addEventListener("click", () => {
        runPlainEnglishRefine(dom.aiRefineInput ? dom.aiRefineInput.value : "");
      });
    }
    if (dom.aiRefineInput) {
      dom.aiRefineInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          runPlainEnglishRefine(dom.aiRefineInput.value);
        }
      });
    }
    if (dom.aiRefineChips) {
      dom.aiRefineChips.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-refine-chip]");
        if (!chip) return;
        runPlainEnglishRefine(chip.dataset.refineChip);
      });
    }

    // My Exports Vault Modal
    if (dom.openExportsVaultBtn) {
      dom.openExportsVaultBtn.addEventListener("click", openExportsVault);
    }
    if (dom.closeExportsVaultBtn) {
      dom.closeExportsVaultBtn.addEventListener("click", closeExportsVault);
    }
    if (dom.exportsVaultModal) {
      dom.exportsVaultModal.addEventListener("click", (e) => {
        if (e.target === dom.exportsVaultModal) closeExportsVault();
      });
    }
    if (dom.exportsVaultList) {
      dom.exportsVaultList.addEventListener("click", async (e) => {
        const shareBtn = e.target.closest("[data-vault-share]");
        if (shareBtn) {
          const id = shareBtn.dataset.vaultShare;
          const item = getMergedExportsList().find((x) => x.jobId === id);
          if (item) await shareVideoToWhatsApp(item);
          return;
        }
        const delBtn = e.target.closest("[data-vault-del]");
        if (delBtn) {
          const id = delBtn.dataset.vaultDel;
          state.sessionExports = state.sessionExports.filter((x) => x.jobId !== id);
          state.cloudExports = state.cloudExports.filter((x) => (x.jobId || x.id) !== id);
          renderExportsVault();
          const fb = window.TaxtronFirebase;
          if (state.user && fb && typeof fb.deleteExportJob === "function") {
            fb.deleteExportJob(id).catch((err) => console.warn("[TaxtronStudio] Delete export job warning:", err));
          }
          showToast("Removed export from My Exports.");
        }
      });
    }

    // Export modal & Razorpay
    dom.openExportBtn.addEventListener("click", openExportModal);
    dom.creditsPillBtn.addEventListener("click", () => {
      stopPlayback();
      updateAuthUI();
      updateCreditsUI();
      hideExportError();
      dom.exportModal.classList.remove("hidden");
    });
    dom.closeExportModalBtn.addEventListener("click", closeExportModal);
    dom.exportModal.addEventListener("click", (e) => {
      if (e.target === dom.exportModal) closeExportModal();
    });
    if (dom.exportWhatsAppShareBtn) {
      dom.exportWhatsAppShareBtn.addEventListener("click", () => {
        if (state.lastExportResult) shareVideoToWhatsApp(state.lastExportResult);
      });
    }
    if (dom.exportOpenVaultBtn) {
      dom.exportOpenVaultBtn.addEventListener("click", () => {
        closeExportModal();
        openExportsVault();
      });
    }
    if (dom.exportRetryBtn) {
      dom.exportRetryBtn.addEventListener("click", () => {
        runExport(state.lastExportQuality || "1080p");
      });
    }

    // Bind Razorpay buy buttons across BOTH Export Modal and Mobile/Tablet inline Export panel
    document.querySelectorAll("[data-buy-tier]").forEach((btn) => {
      btn.addEventListener("click", () => handleBuyTier(btn.dataset.buyTier));
    });

    const launchExportFromSheet = (quality) => {
      if (!state.edl || state.edl.cuts.length === 0) {
        showToast("Upload clips or click ✦ Try Sample Reel before exporting.", "error");
        return;
      }
      openExportModal();
      runExport(quality);
    };

    if (dom.inlineExport720Btn) dom.inlineExport720Btn.addEventListener("click", () => launchExportFromSheet("720p"));
    if (dom.inlineExport1080Btn) dom.inlineExport1080Btn.addEventListener("click", () => launchExportFromSheet("1080p"));
    if (dom.mobileExport720Btn) dom.mobileExport720Btn.addEventListener("click", () => launchExportFromSheet("720p"));
    if (dom.mobileExport1080Btn) dom.mobileExport1080Btn.addEventListener("click", () => launchExportFromSheet("1080p"));

    dom.export720Btn.addEventListener("click", () => {
      if (!state.edl || state.edl.cuts.length === 0) {
        showExportError("Add clips to your timeline before rendering.");
        return;
      }
      runExport("720p");
    });
    dom.export1080Btn.addEventListener("click", () => {
      if (!state.edl || state.edl.cuts.length === 0) {
        showExportError("Add clips to your timeline before rendering.");
        return;
      }
      runExport("1080p");
    });
    dom.cancelExportBtn.addEventListener("click", () => {
      if (state.exportAbortController) state.exportAbortController.abort();
    });

    // Belvoid Studio (v2.16.0) Desktop App upgrade modal triggers
    document.querySelectorAll("[data-desktop-feature]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const feature = btn.dataset.desktopFeature || "pro";
        if (dom.exportModal && !dom.exportModal.classList.contains("hidden")) {
          closeExportModal();
        }
        openDesktopAppModal(feature);
      });
    });

    if (dom.closeDesktopAppModalBtn) {
      dom.closeDesktopAppModalBtn.addEventListener("click", closeDesktopAppModal);
    }
    if (dom.desktopAppModalContinueBtn) {
      dom.desktopAppModalContinueBtn.addEventListener("click", closeDesktopAppModal);
    }
    if (dom.desktopAppModal) {
      dom.desktopAppModal.addEventListener("click", (e) => {
        if (e.target === dom.desktopAppModal) closeDesktopAppModal();
      });
    }

    // Keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && dom.desktopAppModal && !dom.desktopAppModal.classList.contains("hidden")) {
        closeDesktopAppModal();
        return;
      }
      const tag = (e.target && e.target.tagName) || "";
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || (e.target && e.target.isContentEditable)) return;

      if (e.code === "Space") {
        e.preventDefault();
        if (state.isPlaying) stopPlayback();
        else startPlayback();
      } else if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        performSplitCutAtPlayhead();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          const next = state.history.redo();
          if (next) setEdl(next, false);
        } else {
          const prev = state.history.undo();
          if (prev) setEdl(prev, false);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        seekTo(state.currentTime - 0.5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        seekTo(state.currentTime + 0.5);
      } else if (e.key === "Home") {
        e.preventDefault();
        seekTo(0);
      } else if (e.key === "End" && state.edl) {
        e.preventDefault();
        seekTo(state.edl.totalDuration);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Phase 2: Self-Evolving Cloud Template Browser & AI Creative Studio Assets
     -------------------------------------------------------------------------- */
  function base64ToBlob(b64, mimeType) {
    const clean = String(b64 || "").includes(",") ? b64.split(",")[1] : String(b64 || "");
    const bin = atob(clean);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mimeType || "application/octet-stream" });
  }

  /**
   * Clean procedural RIFF WAV synth beat loop (used seamlessly if Lyria model isn't enabled on current API key tier).
   */
  function synthesizeProceduralBeatWavBlob(bpm, durationSec) {
    const sr = 22050;
    const dur = Math.max(8, Math.min(30, Number(durationSec) || 16));
    const totalSamples = Math.floor(sr * dur);
    const pcm = new Int16Array(totalSamples);
    const beatSec = 60 / Math.max(70, Math.min(165, Number(bpm) || 118));
    const chordFreqs = [130.81, 164.81, 196.0, 246.94];

    for (let i = 0; i < totalSamples; i++) {
      const t = i / sr;
      const beatPos = (t % beatSec) / beatSec;
      const barStep = Math.floor(t / beatSec) % 4;

      // Kick on beats 0 & 2
      let kick = 0;
      if ((barStep === 0 || barStep === 2) && beatPos < 0.28) {
        const env = Math.exp(-beatPos * 16);
        const freq = 52 + 95 * Math.exp(-beatPos * 26);
        kick = Math.sin(2 * Math.PI * freq * t) * env * 0.55;
      }
      // Subtle hi-hat pulse
      let hat = 0;
      const halfBeat = ((t % (beatSec / 2)) / (beatSec / 2));
      if (halfBeat < 0.08) {
        hat = (Math.random() * 2 - 1) * Math.exp(-halfBeat * 45) * 0.14;
      }
      // Warm bass/pad
      const baseF = chordFreqs[Math.floor(t / (beatSec * 2)) % chordFreqs.length];
      const pad = (Math.sin(2 * Math.PI * baseF * t) * 0.18 + Math.sin(2 * Math.PI * baseF * 2 * t) * 0.08);
      const sample = Math.max(-0.92, Math.min(0.92, kick + hat + pad));
      pcm[i] = Math.round(sample * 32767);
    }

    const buf = new ArrayBuffer(44 + pcm.byteLength);
    const view = new DataView(buf);
    const writeStr = (off, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + pcm.byteLength, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sr, true);
    view.setUint32(28, sr * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, pcm.byteLength, true);
    new Int16Array(buf, 44).set(pcm);
    return new Blob([buf], { type: "audio/wav" });
  }

  function setAssetStatus(el, text, isErr) {
    if (!el) return;
    if (!text) {
      el.classList.add("hidden");
      el.textContent = "";
      return;
    }
    el.textContent = text;
    el.classList.toggle("error", Boolean(isErr));
    el.classList.remove("hidden");
  }

  function renderAiAssetsPanel() {
    const edl = state.edl;
    if (dom.colorGradeSelect && edl) {
      dom.colorGradeSelect.value = edl.colorGrade || "none";
    }
    if (dom.vignetteToggle && edl) {
      dom.vignetteToggle.checked = Boolean(edl.vignette);
    }
    if (dom.motionBlurToggle && edl) {
      dom.motionBlurToggle.checked = Boolean(edl.motionBlur);
    }
    if (dom.beatSyncToggle && edl) {
      dom.beatSyncToggle.checked = edl.beatSync !== false;
    }

    let activeCount = 0;
    if (edl && edl.musicTrack && edl.musicTrack.url) {
      activeCount++;
      if (dom.activeMusicBar) dom.activeMusicBar.classList.remove("hidden");
      if (dom.activeMusicAudio && dom.activeMusicAudio.src !== edl.musicTrack.url) {
        dom.activeMusicAudio.src = edl.musicTrack.url;
      }
    } else if (dom.activeMusicBar) {
      dom.activeMusicBar.classList.add("hidden");
    }

    if (edl && edl.voiceoverTrack && edl.voiceoverTrack.url) {
      activeCount++;
      if (dom.activeVoiceBar) dom.activeVoiceBar.classList.remove("hidden");
      if (dom.activeVoiceAudio && dom.activeVoiceAudio.src !== edl.voiceoverTrack.url) {
        dom.activeVoiceAudio.src = edl.voiceoverTrack.url;
      }
    } else if (dom.activeVoiceBar) {
      dom.activeVoiceBar.classList.add("hidden");
    }

    const brolls = edl && Array.isArray(edl.brollAssets) ? edl.brollAssets : [];
    activeCount += brolls.length;
    if (dom.assetsCountBadge) dom.assetsCountBadge.textContent = String(activeCount);

    if (dom.brollAssetsList) {
      if (!brolls.length) {
        dom.brollAssetsList.innerHTML = "";
      } else {
        dom.brollAssetsList.innerHTML = brolls
          .map((b, idx) => {
            const sel = state.selectedItem.type === "broll" && state.selectedItem.index === idx;
            const modeTag =
              b.layerMode === "overlay"
                ? `LOGO/PIP ${Math.round(Number(b.xPct) || 50)}%,${Math.round(Number(b.yPct) || 50)}%`
                : escapeHtml(b.kenBurns || "zoom_in");
            return `<div class="broll-item ${sel ? "selected" : ""}" data-select-broll="${idx}">
              <img class="broll-thumb" src="${escapeHtml(b.url)}" alt="${escapeHtml(b.prompt || "B-Roll")}" />
              <div class="broll-info">
                <strong>${b.userLocked ? "🔒 " : ""}${escapeHtml(b.prompt || "Image / B-Roll")}</strong>
                <span>${Number(b.startSec).toFixed(1)}s–${Number(b.endSec).toFixed(1)}s • ${modeTag}</span>
              </div>
              <button type="button" class="btn-chip danger" data-del-broll="${idx}">×</button>
            </div>`;
          })
          .join("");
      }
    }
  }

  async function handleGenerateMusic() {
    if (!state.edl) loadDemoReel();
    const prompt = (dom.aiMusicPrompt && dom.aiMusicPrompt.value.trim()) || "Upbeat modern tech reel background beat loop";
    const bpm = Number(dom.aiMusicBpm && dom.aiMusicBpm.value) || 118;
    const dur = Math.max(10, Math.min(30, Math.ceil((state.edl && state.edl.totalDuration) || 18)));

    if (dom.generateMusicBtn) dom.generateMusicBtn.disabled = true;
    setAssetStatus(dom.aiMusicStatus, "Synthesizing $0 beat-matched royalty-free music & risers...", false);

    try {
      const res = await fetch(`${API_BASE}/generate-audio`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "music", prompt, bpm, durationSec: dur })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Music synthesis failed (HTTP ${res.status})`);

      const targetBpm = Number(data.bpm) || bpm;
      const targetDur = Number(data.durationSec) || dur;
      const mood = data.mood || "modern_upbeat";

      let blob;
      let procedural = true;
      let labelNote = `Synthesized $0 ${targetBpm} BPM ${mood} beat + risers (auto-ducks under speech & snaps cuts)`;
      if (data.audioBase64) {
        blob = base64ToBlob(data.audioBase64, data.mimeType || "audio/wav");
        procedural = false;
        labelNote = `Attached audio track (${data.model || "custom"})`;
      } else {
        blob = synthesizeProceduralBeatWavBlob(targetBpm, targetDur);
      }

      let finalUrl = URL.createObjectURL(blob);
      let storagePath = "";
      const fb = window.TaxtronFirebase;
      // Zero-Bleed Storage: only upload custom non-procedural music to Firebase Storage.
      // Procedural beats are synthesized directly inside Modal at $0 storage cost!
      if (!procedural && state.user && fb && typeof fb.uploadAssetToStorage === "function") {
        setAssetStatus(dom.aiMusicStatus, "Saving music track to Firebase Storage (edit-assets)...", false);
        try {
          const uploaded = await fb.uploadAssetToStorage(blob, `music_${targetBpm}bpm.wav`, blob.type || "audio/wav");
          if (uploaded.downloadUrl) {
            finalUrl = uploaded.downloadUrl;
            storagePath = uploaded.storagePath;
          }
        } catch (upErr) {
          console.warn("[TaxtronStudio] Music Storage upload fallback to local blob:", upErr);
        }
      }

      const next = EDL.serializeEdlForApi(state.edl);
      next.musicTrack = {
        url: finalUrl,
        storagePath,
        title: prompt.slice(0, 48),
        bpm: targetBpm,
        mood,
        procedural
      };
      next.beatSync = dom.beatSyncToggle ? dom.beatSyncToggle.checked : true;
      setEdl(next, true, { turnType: "manual_edit" });
      setAssetStatus(dom.aiMusicStatus, `✓ ${labelNote}`, false);
      showToast("Royalty-free $0 music attached with auto-ducking!", "gold");
    } catch (err) {
      setAssetStatus(dom.aiMusicStatus, err.message || "Music synthesis failed.", true);
    } finally {
      if (dom.generateMusicBtn) dom.generateMusicBtn.disabled = false;
    }
  }

  async function handleGenerateVoiceover() {
    if (!state.edl) loadDemoReel();
    const text = (dom.aiVoiceScript && dom.aiVoiceScript.value.trim()) || "";
    if (!text) {
      setAssetStatus(dom.aiVoiceStatus, "Enter a voiceover script first.", true);
      return;
    }

    const rawSel = (dom.aiVoiceEngineSelect && dom.aiVoiceEngineSelect.value) || "tts_sarvam:hi-IN";
    const [mode, param] = rawSel.split(":");
    if (dom.generateVoiceBtn) dom.generateVoiceBtn.disabled = true;

    const speakBrowserFallback = (msg) => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = param && param.includes("-") ? param.slice(0, 5) : "en-US";
        utter.rate = 1.02;
        window.speechSynthesis.speak(utter);
        setAssetStatus(dom.aiVoiceStatus, msg, false);
        showToast("Playing free browser voiceover preview ($0).", "gold");
      } else {
        setAssetStatus(
          dom.aiVoiceStatus,
          "Browser speech preview unavailable — select Sarvam AI or deploy Modal Edge-TTS for an exportable audio track.",
          true
        );
      }
    };

    if (mode === "tts_free") {
      try {
        speakBrowserFallback(
          "✓ Playing $0 free English preview. Choose Edge-TTS Neural or Sarvam AI above to bake narration into your MP4 export."
        );
      } finally {
        if (dom.generateVoiceBtn) dom.generateVoiceBtn.disabled = false;
      }
      return;
    }

    const isEdge = mode === "tts_edge";
    setAssetStatus(
      dom.aiVoiceStatus,
      isEdge
        ? `Synthesizing $0 Neural English voiceover via Edge-TTS (${param || "en-US-JennyNeural"})...`
        : "Generating Indian-language voiceover via Sarvam AI...",
      false
    );

    try {
      const userId =
        (Exporter && typeof Exporter.getUserId === "function" && Exporter.getUserId()) ||
        (state.user && state.user.uid) ||
        "guest";
      let data;
      if (isEdge) {
        const res = await fetch(`${API_BASE}/generate-audio`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "tts_edge", text, voiceName: param || "en-US-JennyNeural", userId })
        });
        data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || `Voiceover generation failed (HTTP ${res.status})`);
      } else {
        // Indian AI voices run on Belvoid credits: Sarvam first, Gemini stands in if Sarvam is down.
        const auth = Exporter && typeof Exporter.getAuthHeaders === "function" ? await Exporter.getAuthHeaders().catch(() => ({})) : {};
        if (!auth || !auth.Authorization) {
          throw new Error("Sign in with Google to use AI voices (new accounts get 30 free credits). The English Edge-TTS voices are free.");
        }
        const res = await fetch(`${API_BASE}/ai-assist`, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...auth },
          body: JSON.stringify({ task: "voiceover", text: text.slice(0, 600), language: param || "hi-IN", voice: "priya", runId: `web${Date.now().toString(36)}` })
        });
        data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || `Voiceover generation failed (HTTP ${res.status})`);
        if (data.provider && data.provider !== "sarvam") data.model = `${data.provider} voice (Sarvam was busy)`;
        if (data.billing === "at_cost" && data.cost) data.model = `${data.model || data.provider}, real cost ₹${Number(data.cost.inr || 0).toFixed(2)} from your AI balance (zero markup)`;
        else if (data.creditsCharged) data.model = `${data.model || data.provider}, ${data.creditsCharged} credit${data.creditsCharged === 1 ? "" : "s"}`;
      }

      if (data.clientSynthesize && !data.audioUrl && !data.audioBase64) {
        speakBrowserFallback(
          "✓ Modal Edge-TTS not connected yet — playing $0 browser English preview. Deploy Modal or pick Sarvam AI for MP4-baked audio."
        );
        return;
      }

      let finalUrl = data.audioUrl || "";
      let storagePath = data.storagePath || "";
      if (!finalUrl && data.audioBase64) {
        const mime = data.mimeType || (isEdge ? "audio/mpeg" : "audio/wav");
        const ext = mime.includes("mpeg") ? "mp3" : "wav";
        const blob = base64ToBlob(data.audioBase64, mime);
        finalUrl = URL.createObjectURL(blob);
        const fb = window.TaxtronFirebase;
        if (state.user && fb && typeof fb.uploadAssetToStorage === "function") {
          setAssetStatus(dom.aiVoiceStatus, "Saving voiceover to Firebase Storage (edit-assets)...", false);
          try {
            const uploaded = await fb.uploadAssetToStorage(blob, `voiceover_${param || "en"}.${ext}`, mime);
            if (uploaded.downloadUrl) {
              finalUrl = uploaded.downloadUrl;
              storagePath = uploaded.storagePath;
            }
          } catch (upErr) {
            console.warn("[TaxtronStudio] Voiceover Storage upload fallback to local blob:", upErr);
          }
        }
      }

      if (!finalUrl) throw new Error("No playable audio returned from voiceover engine.");

      const next = EDL.serializeEdlForApi(state.edl);
      next.voiceoverTrack = { url: finalUrl, storagePath, text: text.slice(0, 120), language: param || "en-US" };
      setEdl(next, true, { turnType: "manual_edit" });
      setAssetStatus(
        dom.aiVoiceStatus,
        `✓ Voiceover ready (${data.model || (isEdge ? "edge-tts-neural" : "sarvam")}) — auto-ducks music & normalizes to -14 LUFS`,
        false
      );
      showToast(`${isEdge ? "Edge-TTS Neural ($0)" : "AI"} voiceover attached!`, "gold");
    } catch (err) {
      setAssetStatus(dom.aiVoiceStatus, err.message || "Voiceover generation failed.", true);
    } finally {
      if (dom.generateVoiceBtn) dom.generateVoiceBtn.disabled = false;
    }
  }

  async function handleGenerateBroll() {
    if (!state.edl) loadDemoReel();
    const prompt = (dom.aiBrollPrompt && dom.aiBrollPrompt.value.trim()) || "";
    if (!prompt) {
      setAssetStatus(dom.aiBrollStatus, "Describe the B-roll visual first (e.g. 'Mumbai night skyline').", true);
      return;
    }

    const mode = (dom.aiBrollType && dom.aiBrollType.value) || "stock";
    const kenBurns = (dom.aiBrollMotion && dom.aiBrollMotion.value) || "zoom_in";
    const isAdmin = Boolean(state.user && state.user.uid === "VxlPIeqMleUaw0cXuFM9TBbuhqt2");
    const currentCredits = Exporter && typeof Exporter.getCredits === "function" ? Exporter.getCredits() : 0;
    const hasWalletCredits = Number(state.walletBalance) > 0;
    const hasProCredits = isAdmin || hasWalletCredits || currentCredits > 0;
    const userId =
      (Exporter && typeof Exporter.getUserId === "function" && Exporter.getUserId()) ||
      (state.user && state.user.uid) ||
      "guest";

    if (mode === "pro_ai" && !hasProCredits) {
      setAssetStatus(
        dom.aiBrollStatus,
        "Pro AI SDXL-Turbo / FLUX B-Roll requires an active Unified Cloud Wallet balance. Switch to Instant Free Stock ($0) or sign in for 30 free AI credits.",
        true
      );
      showToast("Switch to Instant Free Stock ($0) or sign in for 30 free AI credits.", "error");
      return;
    }

    if (dom.generateBrollBtn) dom.generateBrollBtn.disabled = true;
    setAssetStatus(
      dom.aiBrollStatus,
      mode === "pro_ai"
        ? "Generating Pro AI B-roll on Modal T4 (SDXL-Turbo / FLUX)..."
        : "Finding $0 high-res stock B-roll via /api/stock-broll...",
      false
    );

    try {
      const endpoint = mode === "stock" ? `${API_BASE}/stock-broll` : `${API_BASE}/generate-broll`;
      const brollHeaders =
        mode === "pro_ai" && Exporter && typeof Exporter.getAuthHeaders === "function"
          ? await Exporter.getAuthHeaders()
          : { "Content-Type": "application/json" };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: brollHeaders,
        body: JSON.stringify({
          prompt,
          mode,
          assetType: "broll",
          aspectRatio: state.aspectRatio,
          kenBurns,
          userId,
          hasProCredits
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || (!data.imageUrl && !data.imageBase64)) {
        throw new Error(data.error || `B-roll lookup failed (HTTP ${res.status})`);
      }

      let finalUrl = data.imageUrl || "";
      let storagePath = data.storagePath || "";
      if (!finalUrl && data.imageBase64) {
        const blob = base64ToBlob(data.imageBase64, data.mimeType || "image/png");
        finalUrl = URL.createObjectURL(blob);
        const fb = window.TaxtronFirebase;
        if (state.user && fb && typeof fb.uploadAssetToStorage === "function") {
          setAssetStatus(dom.aiBrollStatus, "Saving B-roll to Firebase Storage (edit-assets)...", false);
          try {
            const uploaded = await fb.uploadAssetToStorage(blob, `broll_${mode}.png`, blob.type || "image/png");
            if (uploaded.downloadUrl) {
              finalUrl = uploaded.downloadUrl;
              storagePath = uploaded.storagePath;
            }
          } catch (upErr) {
            console.warn("[TaxtronStudio] B-roll Storage upload fallback to local blob:", upErr);
          }
        }
      }

      const total = Math.max(2, (state.edl && state.edl.totalDuration) || 8);
      const startSec = Number(Math.min(Math.max(0, state.currentTime), Math.max(0, total - 1.5)).toFixed(2));
      const endSec = Number(Math.min(total, startSec + 2.8).toFixed(2));

      const next = EDL.serializeEdlForApi(state.edl);
      next.brollAssets = Array.isArray(next.brollAssets) ? next.brollAssets : [];
      next.brollAssets.push({
        id: `broll_${Date.now().toString(36)}`,
        url: finalUrl,
        storagePath,
        prompt: prompt.slice(0, 120),
        source: data.source || mode,
        layerMode: "fullscreen",
        startSec,
        endSec,
        kenBurns,
        opacity: 1.0
      });
      setEdl(next, true, { turnType: "manual_edit" });
      seekTo(startSec + 0.35);
      const srcLabel = data.source === "modal_sdxl_turbo" ? "Modal T4 AI" : data.source || "Free Stock";
      setAssetStatus(
        dom.aiBrollStatus,
        `✓ Inserted ${srcLabel} B-roll at ${startSec.toFixed(1)}s–${endSec.toFixed(1)}s (${kenBurns})`,
        false
      );
      showToast(`B-roll inserted (${srcLabel}) with Ken Burns motion!`, "gold");
    } catch (err) {
      setAssetStatus(dom.aiBrollStatus, err.message || "B-roll generation failed.", true);
    } finally {
      if (dom.generateBrollBtn) dom.generateBrollBtn.disabled = false;
    }
  }

  async function handleAutoPlaceStockBroll() {
    if (!state.edl) loadDemoReel();
    const total = Math.max(4, (state.edl && state.edl.totalDuration) || 12);
    const basePrompt =
      (dom.aiBrollPrompt && dom.aiBrollPrompt.value.trim()) ||
      (dom.directorPrompt && dom.directorPrompt.value.trim()) ||
      (state.edl && state.edl.projectTitle) ||
      "modern studio creator desk";

    const suggestions =
      state.edl && Array.isArray(state.edl.brollSuggestions) && state.edl.brollSuggestions.length
        ? state.edl.brollSuggestions.slice(0, 3)
        : [
            {
              prompt: (state.edl.captions && state.edl.captions[0] && state.edl.captions[0].text) || basePrompt,
              startSec: Number((total * 0.22).toFixed(2)),
              endSec: Number(Math.min(total - 0.5, total * 0.22 + 2.4).toFixed(2))
            },
            {
              prompt:
                (state.edl.captions && state.edl.captions[Math.floor(state.edl.captions.length / 2)] && state.edl.captions[Math.floor(state.edl.captions.length / 2)].text) ||
                `${basePrompt} close up`,
              startSec: Number((total * 0.62).toFixed(2)),
              endSec: Number(Math.min(total - 0.4, total * 0.62 + 2.4).toFixed(2))
            }
          ];

    if (dom.autoPlaceStockBrollBtn) dom.autoPlaceStockBrollBtn.disabled = true;
    setAssetStatus(dom.aiBrollStatus, "Extracting scene keywords & auto-placing $0 stock B-roll across timeline...", false);

    try {
      const res = await fetch(`${API_BASE}/stock-broll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenes: suggestions,
          aspectRatio: state.aspectRatio,
          kenBurns: (dom.aiBrollMotion && dom.aiBrollMotion.value) || "zoom_in"
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(data.items) || data.items.length === 0) {
        throw new Error(data.error || "Could not find matching free stock visuals for these scenes.");
      }

      const next = EDL.serializeEdlForApi(state.edl);
      next.brollAssets = Array.isArray(next.brollAssets) ? next.brollAssets : [];
      for (const item of data.items) {
        next.brollAssets.push({
          id: `stock_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
          url: item.imageUrl,
          storagePath: "",
          prompt: item.prompt || item.keywords || "Free Stock B-Roll",
          source: item.source || "stock",
          layerMode: "fullscreen",
          startSec: item.startSec,
          endSec: item.endSec,
          kenBurns: item.kenBurns || "zoom_in",
          opacity: 1.0
        });
      }
      setEdl(next, true, { turnType: "manual_edit" });
      seekTo(data.items[0].startSec + 0.3);
      setAssetStatus(dom.aiBrollStatus, `✓ Auto-placed ${data.items.length} free stock B-roll slides ($0) onto timeline`, false);
      showToast(`Auto-placed ${data.items.length} matching free stock B-roll slides!`, "gold");
    } catch (err) {
      setAssetStatus(dom.aiBrollStatus, err.message || "Auto-place stock failed.", true);
    } finally {
      if (dom.autoPlaceStockBrollBtn) dom.autoPlaceStockBrollBtn.disabled = false;
    }
  }

  async function handleUploadOverlayImage(file) {
    if (!file) return;
    if (!state.edl) loadDemoReel();
    if (!/^image\/(png|jpeg|webp)$/i.test(file.type || "")) {
      setAssetStatus(dom.aiBrollStatus, "Please upload a PNG, JPG, or WebP image/logo.", true);
      return;
    }
    if (file.size > 30 * 1024 * 1024) {
      setAssetStatus(dom.aiBrollStatus, "Image/logo must be 30 MB or smaller.", true);
      return;
    }

    const layerMode = (dom.overlayLayerModeSelect && dom.overlayLayerModeSelect.value) || "overlay";
    const blendMode = (dom.overlayBlendSelect && dom.overlayBlendSelect.value) || "normal";
    const xPct = Math.max(5, Math.min(95, Number(dom.overlayXInput && dom.overlayXInput.value) || 80));
    const yPct = Math.max(5, Math.min(95, Number(dom.overlayYInput && dom.overlayYInput.value) || 18));
    const scale = Math.max(0.12, Math.min(0.95, (Number(dom.overlayScaleInput && dom.overlayScaleInput.value) || 28) / 100));
    const opacity = Math.max(0.15, Math.min(1.0, (Number(dom.overlayOpacityInput && dom.overlayOpacityInput.value) || 95) / 100));
    const shadow = Boolean(dom.overlayShadowToggle ? dom.overlayShadowToggle.checked : true);
    const kenBurns = (dom.aiBrollMotion && dom.aiBrollMotion.value) || (layerMode === "overlay" ? "parallax_float" : "zoom_in");

    if (dom.uploadOverlayImageBtn) dom.uploadOverlayImageBtn.disabled = true;
    setAssetStatus(dom.aiBrollStatus, `Adding "${file.name}" (${layerMode === "overlay" ? "Logo/PiP Overlay" : "Full-Screen Slide"})...`, false);

    try {
      let finalUrl = URL.createObjectURL(file);
      let storagePath = "";
      const fb = window.TaxtronFirebase;
      if (state.user && fb && typeof fb.uploadAssetToStorage === "function") {
        setAssetStatus(dom.aiBrollStatus, `Uploading "${file.name}" to Firebase Storage (edit-assets)...`, false);
        try {
          const uploaded = await fb.uploadAssetToStorage(file, file.name, file.type || "image/png");
          if (uploaded.downloadUrl) {
            finalUrl = uploaded.downloadUrl;
            storagePath = uploaded.storagePath;
          }
        } catch (upErr) {
          console.warn("[TaxtronStudio] Overlay upload fallback to local object URL:", upErr);
        }
      }

      const total = Math.max(2, (state.edl && state.edl.totalDuration) || 8);
      const startSec = layerMode === "overlay" ? 0 : Number(Math.min(Math.max(0, state.currentTime), Math.max(0, total - 1.5)).toFixed(2));
      const endSec = layerMode === "overlay" ? Number(total.toFixed(2)) : Number(Math.min(total, startSec + 3.0).toFixed(2));

      const next = EDL.serializeEdlForApi(state.edl);
      next.brollAssets = Array.isArray(next.brollAssets) ? next.brollAssets : [];
      next.brollAssets.push({
        id: `img_${Date.now().toString(36)}`,
        url: finalUrl,
        storagePath,
        prompt: file.name.slice(0, 60),
        source: "user_upload",
        layerMode,
        xPct,
        yPct,
        scale,
        blendMode,
        borderRadius: shadow ? 18 : 0,
        shadow,
        startSec,
        endSec,
        kenBurns,
        opacity
      });
      setEdl(next, true, { turnType: "manual_edit" });
      seekTo(Math.min(total - 0.1, startSec + 0.25));
      setAssetStatus(
        dom.aiBrollStatus,
        `✓ Added "${file.name}" (${layerMode === "overlay" ? `Overlay ${xPct}%,${yPct}%` : `${startSec.toFixed(1)}s–${endSec.toFixed(1)}s`})`,
        false
      );
      showToast(`Uploaded "${file.name}" to video timeline!`, "gold");
    } catch (err) {
      setAssetStatus(dom.aiBrollStatus, err.message || "Image upload failed.", true);
    } finally {
      if (dom.uploadOverlayImageBtn) dom.uploadOverlayImageBtn.disabled = false;
      if (dom.overlayImageInput) dom.overlayImageInput.value = "";
    }
  }

  function renderTemplateBrowser() {
    if (!dom.templateBrowserGrid || !Templates) return;
    const all = [...Templates.listDynamicTemplates(), ...Templates.listTemplates()];
    all.sort((a, b) => (Number(b.exportsCount || b.exportsCompleted) || 0) - (Number(a.exportsCount || a.exportsCompleted) || 0));

    dom.templateBrowserGrid.innerHTML = all
      .map((tpl) => {
        const exportsCnt = Number(tpl.exportsCount || tpl.exportsCompleted) || 0;
        const keepPct = Math.round((Number(tpl.keptWithoutEditRatio ?? tpl.keepRate) || 0.85) * 100);
        const ratingVal = Number(tpl.userRating || 4.8).toFixed(1);
        const vis = tpl.visibility === "private" ? "PRIVATE" : tpl.isDynamic ? "CLOUD" : "BUILT-IN";
        return `<article class="tpl-browser-card">
          <div class="tpl-card-head">
            <strong title="${escapeHtml(tpl.label)}">${escapeHtml(tpl.label)}</strong>
            <span class="asset-tag">${vis}</span>
          </div>
          <p class="tpl-card-desc">${escapeHtml(tpl.description || "Studio motion template")}</p>
          <div class="tpl-card-metrics">
            <span>${escapeHtml((tpl.category || tpl.family || "2d").toUpperCase())}</span>
            <span>•</span>
            <span>LUT: ${escapeHtml(tpl.colorGrade || "none")}</span>
            ${tpl.isDynamic ? `<span>• ${exportsCnt} exports • ${keepPct}% keep • ★ ${ratingVal}</span>` : ""}
          </div>
          <div class="tpl-card-actions">
            <button type="button" class="btn btn-primary compact-btn" data-browser-apply="${escapeHtml(tpl.id)}">Apply Template</button>
            ${
              tpl.isDynamic
                ? `<button type="button" class="btn-chip" data-rate-tpl="${escapeHtml(tpl.id)}" title="Upvote this template for AI Director learning">★ Like</button>`
                : ""
            }
          </div>
        </article>`;
      })
      .join("");
  }

  function openTemplateBrowser() {
    renderTemplateBrowser();
    if (dom.templateBrowserModal) dom.templateBrowserModal.classList.remove("hidden");
  }

  function closeTemplateBrowser() {
    if (dom.templateBrowserModal) dom.templateBrowserModal.classList.add("hidden");
  }

  async function handleSaveCurrentTemplate() {
    const fb = window.TaxtronFirebase;
    if (!state.user || !fb || typeof fb.saveUserTemplate !== "function") {
      openAuthPromptModal("Sign in with Google to save reusable custom templates to your Cloud Template Library.", () =>
        openTemplateBrowser()
      );
      return;
    }

    const name = (dom.saveTplNameInput && dom.saveTplNameInput.value.trim()) || "";
    if (!name) {
      showToast("Enter a name for your template first.", "error");
      return;
    }

    const category = (dom.saveTplCategorySelect && dom.saveTplCategorySelect.value) || state.selectedTemplate || "2d";
    const visibility = (dom.saveTplVisibilitySelect && dom.saveTplVisibilitySelect.value) || "public";
    const baseTpl = Templates ? Templates.getTemplate(category) : {};

    const payload = {
      name,
      category,
      visibility,
      aspectRatio: state.aspectRatio || "9:16",
      description: `Custom ${category} style with ${state.captionOptions.theme} captions & ${(state.edl && state.edl.colorGrade) || "natural"} LUT.`,
      tags: [category, (state.edl && state.edl.colorGrade) || "clean", "custom"],
      colorGrade: (state.edl && state.edl.colorGrade) || "none",
      beatSync: state.edl ? state.edl.beatSync !== false : true,
      palette: {
        primary: baseTpl.accentColor || "#38d6c4",
        secondary: baseTpl.secondaryColor || "#f5a524",
        surface: "#0b1426",
        text: "#eef4fc"
      },
      captionStyle: {
        theme: state.captionOptions.theme || "kinetic_pop",
        yPct: Math.round(Number(state.captionOptions.yPct) || 76),
        scale: Number(state.captionOptions.scale) || 1.0,
        depth3d: String(state.captionOptions.theme || "").includes("3d"),
        uppercase: true
      },
      motionPreset: {
        preferredOverlays: baseTpl.preferredOverlays || ["callout_2d", "headline_wall"],
        zoomPolicy: baseTpl.zoomPolicy || "rhythmic",
        showBrandCorner: category === "brand",
        cornerLabel: name.toUpperCase().slice(0, 22),
        allowFullscreen: false
      },
      pacingRule: { avgCutSec: 2.6, cutStyle: "Creator Custom Rhythm", introHookSec: 2.2 },
      prompt: `Apply "${name}" style (${category}, ${state.captionOptions.theme} captions, ${(state.edl && state.edl.colorGrade) || "none"} color grade).`
    };

    if (dom.saveTplConfirmBtn) dom.saveTplConfirmBtn.disabled = true;
    try {
      const saved = await fb.saveUserTemplate(payload);
      if (dom.saveTplNameInput) dom.saveTplNameInput.value = "";
      if (Templates && typeof Templates.registerDynamicTemplates === "function") {
        Templates.registerDynamicTemplates([saved]);
      }
      renderTemplateBrowser();
      showToast(`Saved "${name}" (${visibility}) to Cloud Template Library!`, "gold");
    } catch (err) {
      showToast((err && err.message) || "Failed to save template.", "error");
    } finally {
      if (dom.saveTplConfirmBtn) dom.saveTplConfirmBtn.disabled = false;
    }
  }

  function bindPhase2CreativeEvents() {
    if (dom.openTemplateBrowserBtn) dom.openTemplateBrowserBtn.addEventListener("click", openTemplateBrowser);
    if (dom.saveCurrentTemplateBtn) {
      dom.saveCurrentTemplateBtn.addEventListener("click", () => {
        openTemplateBrowser();
        if (dom.saveTplNameInput) dom.saveTplNameInput.focus();
      });
    }
    if (dom.closeTemplateBrowserBtn) dom.closeTemplateBrowserBtn.addEventListener("click", closeTemplateBrowser);
    if (dom.templateBrowserModal) {
      dom.templateBrowserModal.addEventListener("click", (e) => {
        if (e.target === dom.templateBrowserModal) closeTemplateBrowser();
      });
    }
    if (dom.saveTplConfirmBtn) dom.saveTplConfirmBtn.addEventListener("click", handleSaveCurrentTemplate);
    if (dom.templateBrowserGrid) {
      dom.templateBrowserGrid.addEventListener("click", async (e) => {
        const rateBtn = e.target.closest("[data-rate-tpl]");
        if (rateBtn) {
          const tplId = rateBtn.dataset.rateTpl;
          const fb = window.TaxtronFirebase;
          if (!state.user || !fb || typeof fb.rateCloudTemplate !== "function") {
            showToast("Sign in with Google to rate community templates.", "error");
            return;
          }
          rateBtn.disabled = true;
          const ok = await fb.rateCloudTemplate(tplId, 5);
          if (ok) {
            rateBtn.textContent = "★ Rated";
            showToast("Thanks! AI Director will prioritize this template style.", "gold");
          } else {
            rateBtn.disabled = false;
          }
          return;
        }
        const btn = e.target.closest("[data-browser-apply]");
        if (!btn) return;
        const tplId = btn.dataset.browserApply;
        if (!state.edl) loadDemoReel();
        if (typeof applyTemplateFamily === "function") {
          applyTemplateFamily(tplId);
        }
        closeTemplateBrowser();
      });
    }

    if (dom.colorGradeSelect) {
      dom.colorGradeSelect.addEventListener("change", () => {
        if (!state.edl) loadDemoReel();
        const next = EDL.serializeEdlForApi(state.edl);
        next.colorGrade = dom.colorGradeSelect.value || "none";
        setEdl(next, true, { turnType: "manual_edit" });
        const fb = window.TaxtronFirebase;
        if (state.edl.activeCloudTemplateId && fb && typeof fb.recordTemplateMetric === "function") {
          fb.recordTemplateMetric(state.edl.activeCloudTemplateId, "userOverrides");
        }
      });
    }

    if (dom.vignetteToggle) {
      dom.vignetteToggle.addEventListener("change", () => {
        if (!state.edl) loadDemoReel();
        const next = EDL.serializeEdlForApi(state.edl);
        next.vignette = dom.vignetteToggle.checked;
        setEdl(next, true, { turnType: "manual_edit" });
      });
    }

    if (dom.motionBlurToggle) {
      dom.motionBlurToggle.addEventListener("change", () => {
        if (!state.edl) loadDemoReel();
        const next = EDL.serializeEdlForApi(state.edl);
        next.motionBlur = dom.motionBlurToggle.checked;
        setEdl(next, true, { turnType: "manual_edit" });
      });
    }

    if (dom.defaultTransitionSelect) {
      dom.defaultTransitionSelect.addEventListener("change", () => {
        if (!state.edl) loadDemoReel();
        const trans = dom.defaultTransitionSelect.value || "cut";
        const next = EDL.serializeEdlForApi(state.edl);
        next.cuts = (next.cuts || []).map((c, idx) => ({ ...c, transition: idx === 0 ? "cut" : trans }));
        setEdl(next, true, { turnType: "manual_edit" });
        showToast(`Applied "${trans}" transitions across cuts.`);
      });
    }

    if (dom.beatSyncToggle) {
      dom.beatSyncToggle.addEventListener("change", () => {
        if (!state.edl) return;
        const next = EDL.serializeEdlForApi(state.edl);
        next.beatSync = dom.beatSyncToggle.checked;
        setEdl(next, true, { turnType: "manual_edit" });
      });
    }

    if (dom.generateMusicBtn) dom.generateMusicBtn.addEventListener("click", handleGenerateMusic);
    if (dom.clearMusicBtn) {
      dom.clearMusicBtn.addEventListener("click", () => {
        if (!state.edl) return;
        const next = EDL.serializeEdlForApi(state.edl);
        next.musicTrack = null;
        setEdl(next, true, { turnType: "manual_edit" });
      });
    }

    if (dom.generateVoiceBtn) dom.generateVoiceBtn.addEventListener("click", handleGenerateVoiceover);
    // Show the price before running: AI voices cost 1 credit per 300 characters, Edge/browser voices are free.
    const updateVoicePrice = () => {
      if (!dom.generateVoiceBtn) return;
      const sel = (dom.aiVoiceEngineSelect && dom.aiVoiceEngineSelect.value) || "";
      const n = ((dom.aiVoiceScript && dom.aiVoiceScript.value) || "").trim().length;
      const paid = sel.startsWith("tts_sarvam");
      const cost = Math.max(1, Math.ceil(n / 300));
      dom.generateVoiceBtn.textContent = paid ? (n ? `✦ Generate Voiceover (${cost} credit${cost === 1 ? "" : "s"})` : "✦ Generate Voiceover (1 credit / 300 characters)") : "✦ Generate Voiceover (free)";
    };
    if (dom.aiVoiceScript) dom.aiVoiceScript.addEventListener("input", updateVoicePrice);
    if (dom.aiVoiceEngineSelect) dom.aiVoiceEngineSelect.addEventListener("change", updateVoicePrice);
    updateVoicePrice();
    if (dom.clearVoiceBtn) {
      dom.clearVoiceBtn.addEventListener("click", () => {
        if (!state.edl) return;
        const next = EDL.serializeEdlForApi(state.edl);
        next.voiceoverTrack = null;
        setEdl(next, true, { turnType: "manual_edit" });
      });
    }

    if (dom.generateBrollBtn) dom.generateBrollBtn.addEventListener("click", handleGenerateBroll);
    if (dom.autoPlaceStockBrollBtn) dom.autoPlaceStockBrollBtn.addEventListener("click", handleAutoPlaceStockBroll);
    if (dom.uploadOverlayImageBtn && dom.overlayImageInput) {
      dom.uploadOverlayImageBtn.addEventListener("click", () => dom.overlayImageInput.click());
      dom.overlayImageInput.addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (f) handleUploadOverlayImage(f);
      });
    }
    if (dom.brollAssetsList) {
      dom.brollAssetsList.addEventListener("click", (e) => {
        const del = e.target.closest("[data-del-broll]");
        if (del) {
          if (!state.edl) return;
          const delIdx = Number(del.dataset.delBroll);
          if (state.selectedItem.type === "broll") {
            if (state.selectedItem.index === delIdx) {
              state.selectedItem = { type: null, index: -1 };
            } else if (state.selectedItem.index > delIdx) {
              state.selectedItem = { type: "broll", index: state.selectedItem.index - 1 };
            }
          }
          const next = EDL.serializeEdlForApi(state.edl);
          next.brollAssets = (next.brollAssets || []).filter((_, i) => i !== delIdx);
          setEdl(next, true, { turnType: "manual_edit" });
          return;
        }
        const selCard = e.target.closest("[data-select-broll]");
        if (!selCard || !state.edl || !Array.isArray(state.edl.brollAssets)) return;
        const idx = Number(selCard.dataset.selectBroll);
        const item = state.edl.brollAssets[idx];
        if (!item) return;
        state.selectedItem = { type: "broll", index: idx };
        renderAiAssetsPanel();
        renderTimeline();
        seekTo(Math.min(Math.max(0, state.edl.totalDuration - 0.05), (Number(item.startSec) || 0) + 0.05));
      });
    }
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  /* --------------------------------------------------------------------------
     Small, read-mostly bridge for add-on panels (edit/template-library.js).
     Every change goes through setEdl, so the cross-check, undo history and
     export paths stay exactly the same as a manual edit.
     -------------------------------------------------------------------------- */
  function overlayKey(ov) {
    return [ov.type, ov.title, ov.subtitle || "", Math.round((Number(ov.startSec) || 0) * 10)].join("|");
  }

  function installStudioBridge() {
    window.TaxtronStudioRerender = () => renderPreviewFrame();
    window.BelvoidStudioBridge = Object.freeze({
      hasClips: () => state.clips.length > 0,
      getDuration: () => (state.edl ? Number(state.edl.totalDuration) || 0 : 0),
      getCurrentTime: () => Number(state.currentTime) || 0,
      getAspect: () => state.aspectRatio,
      getOverlays: () => (state.edl ? EDL.serializeEdlForApi(state.edl).overlays : []),
      overlayKey,
      loadSample: () => loadDemoReel(),
      toast: (msg, variant) => showToast(msg, variant),
      seek: (sec) => seekTo(Number(sec) || 0),
      /**
       * Apply a ready-made look in one undo step.
       * look: { aspect, family, caption: {theme, yPct, scale}, colorGrade, vignette,
       *         transition, brandCornerTag, prompt, overlays: [...], removeOverlayKeys: [...] }
       */
      applyLook(look) {
        const L = look && typeof look === "object" ? look : {};
        if (L.aspect && PREVIEW_SIZES[L.aspect] && L.aspect !== state.aspectRatio) setAspectRatio(L.aspect);
        let tpl = null;
        if (L.family && Templates) {
          tpl = Templates.getTemplate(L.family);
          syncTemplateUI(tpl.id);
          if (tpl.presetName) {
            state.selectedPreset = tpl.presetName;
            if (dom.presetStrip) {
              dom.presetStrip.querySelectorAll(".preset-pill").forEach((p) => {
                p.classList.toggle("active", p.dataset.preset === tpl.presetName);
              });
            }
          }
        }
        if (L.caption && typeof L.caption === "object") {
          state.captionOptions = { ...state.captionOptions, ...L.caption };
          syncCaptionControlsUI();
        }
        if (typeof L.prompt === "string" && L.prompt && dom.directorPrompt) {
          dom.directorPrompt.value = L.prompt;
          dom.directorPrompt.dispatchEvent(new Event("input", { bubbles: true }));
        }
        if (!state.edl || state.clips.length === 0) {
          renderPreviewFrame();
          return { applied: false, overlays: [] };
        }
        const next = EDL.serializeEdlForApi(state.edl);
        if (tpl) {
          next.templateId = tpl.id;
          next.activeCloudTemplateId = "";
          if (tpl.presetName) next.stylePreset = tpl.presetName;
        }
        if (L.colorGrade) next.colorGrade = String(L.colorGrade);
        if (typeof L.vignette === "boolean") next.vignette = L.vignette;
        if (typeof L.brandCornerTag === "string") next.brandCornerTag = L.brandCornerTag.slice(0, 24);
        if (L.transition) {
          next.cuts = (next.cuts || []).map((c, idx) => ({ ...c, transition: idx === 0 ? "cut" : String(L.transition) }));
        }
        const drop = new Set(Array.isArray(L.removeOverlayKeys) ? L.removeOverlayKeys : []);
        // A template replaces the automatic graphics and its own earlier graphics; anything
        // the creator added or edited by hand (userLocked) stays.
        let kept = (next.overlays || []).filter((ov) => !drop.has(overlayKey(ov)));
        if (L.replaceAutoOverlays !== false) kept = kept.filter((ov) => ov.userLocked);
        const added = (Array.isArray(L.overlays) ? L.overlays : []).map((ov) => ({ ...ov, userLocked: true }));
        next.overlays = [...kept, ...added];
        if (dom.colorGradeSelect) dom.colorGradeSelect.value = next.colorGrade || "none";
        if (L.transition && dom.defaultTransitionSelect) dom.defaultTransitionSelect.value = String(L.transition);
        setEdl(next, true, { turnType: "manual_edit", notifyFixes: false });
        return { applied: true, overlays: EDL.serializeEdlForApi(state.edl).overlays };
      },
      /**
       * Web media (edit/media-finder.js): put a picture from the web on the timeline as a
       * full-screen B-roll slide with a gentle Ken Burns move, in one undo step.
       * item = { url, title, source, credit, creditRequired, sourcePageUrl, durationSec }
       */
      addBroll(item) {
        if (!state.edl || state.clips.length === 0) return { applied: false };
        const it = item && typeof item === "object" ? item : {};
        if (!/^https:\/\//.test(String(it.url || ""))) return { applied: false };
        const next = EDL.serializeEdlForApi(state.edl);
        next.brollAssets = Array.isArray(next.brollAssets) ? next.brollAssets : [];
        if (next.brollAssets.length >= 12) return { applied: false, error: "This video already has 12 pictures (the most for the web editor)." };
        const total = Math.max(1, Number(state.edl.totalDuration) || 1);
        const dur = Math.min(Math.max(1.2, Number(it.durationSec) || 3), total);
        const startSec = Number(Math.min(Math.max(0, Number(it.startSec ?? state.currentTime) || 0), Math.max(0, total - dur)).toFixed(2));
        next.brollAssets.push({
          id: `web_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
          url: String(it.url),
          storagePath: "",
          prompt: String(it.title || "Web picture").slice(0, 120),
          source: String(it.source || "web"),
          credit: String(it.credit || ""),
          creditRequired: Boolean(it.creditRequired),
          sourcePageUrl: String(it.sourcePageUrl || ""),
          layerMode: "fullscreen",
          startSec,
          endSec: Number((startSec + dur).toFixed(2)),
          kenBurns: it.kenBurns || "zoom_in",
          opacity: 1.0,
          userLocked: true
        });
        setEdl(next, true, { turnType: "manual_edit" });
        seekTo(startSec + 0.3);
        return { applied: true, startSec, endSec: startSec + dur };
      },
      getCaptions: () => (state.edl && Array.isArray(state.edl.captions) ? state.edl.captions.map((c) => ({ text: String(c.text || (Array.isArray(c.words) ? c.words.map((w) => w.text).join(" ") : "")), startSec: Number(c.startSec) || 0, endSec: Number(c.endSec) || 0 })) : []),
      getBrolls: () => (state.edl && Array.isArray(state.edl.brollAssets) ? state.edl.brollAssets.map((b) => ({ ...b })) : []),
      getAuthHeaders: () => (Exporter && typeof Exporter.getAuthHeaders === "function" ? Exporter.getAuthHeaders() : Promise.resolve({ "Content-Type": "application/json" })),
      apiBase: API_BASE,
      /**
       * Brand kit (edit/brand-kit.js) in one undo step: logo corner/size/opacity (or null to take it
       * off) and the brand colour on every text graphic (Library items keep their own colours).
       */
      applyBrand(b) {
        if (!state.edl || state.clips.length === 0) return { applied: false };
        const B = b && typeof b === "object" ? b : {};
        const next = EDL.serializeEdlForApi(state.edl);
        next.brandLogo = B.brandLogo || null;
        if (/^#[0-9a-f]{6}$/i.test(String(B.accent || ""))) {
          const second = /^#[0-9a-f]{6}$/i.test(String(B.highlight || "")) ? B.highlight : B.accent;
          next.overlays = (next.overlays || []).map((ov) => (ov.type === "belvoid_asset" ? ov : { ...ov, accentColor: ov.type === "number_counter" || ov.type === "card_3d" ? second : B.accent }));
        }
        setEdl(next, true, { turnType: "manual_edit", notifyFixes: false });
        return { applied: true };
      },
      /**
       * Copilot (edit/copilot-web.js): everything Copilot needs to see the project, read-only.
       * words are in the listen step's joined-audio time; offsets say where each clip starts there.
       */
      getCopilotContext() {
        if (!state.edl || state.clips.length === 0) return null;
        const offsets = state.lastAudioExtraction?.audioOffsets;
        return {
          edl: EDL.serializeEdlForApi(state.edl),
          clips: state.clips.map((c) => ({ clipId: c.clipId, fileName: c.fileName, durationSec: Number(c.durationSec) || 0 })),
          words: state.listenAnalysis && Array.isArray(state.listenAnalysis.words) ? state.listenAnalysis.words : [],
          offsets: offsets instanceof Map ? Object.fromEntries(offsets) : offsets || {},
          listening: Boolean(state.isListenRunning),
          aspect: state.aspectRatio,
          captionTheme: state.captionOptions.theme
        };
      },
      /** Apply a checked Copilot result in one undo step: { edl, aspect, captionTheme, captionYPct, captionsOn }. */
      applyCopilot(result) {
        if (!state.edl || state.clips.length === 0) return { applied: false };
        const r = result && typeof result === "object" ? result : {};
        if (!r.edl || !Array.isArray(r.edl.cuts) || !r.edl.cuts.length) return { applied: false };
        if (r.aspect && PREVIEW_SIZES[r.aspect] && r.aspect !== state.aspectRatio) setAspectRatio(r.aspect);
        if (r.captionTheme) state.captionOptions = { ...state.captionOptions, theme: String(r.captionTheme) };
        if (Number.isFinite(Number(r.captionYPct))) state.captionOptions = { ...state.captionOptions, yPct: Number(r.captionYPct) };
        if (r.captionsOn && dom.toggleCaptions) {
          state.showCaptions = true;
          dom.toggleCaptions.checked = true;
        }
        if (dom.colorGradeSelect && r.edl.colorGrade) dom.colorGradeSelect.value = r.edl.colorGrade;
        setEdl(r.edl, true, { turnType: "manual_edit", notifyFixes: false });
        return { applied: true, durationSec: Number(state.edl.totalDuration) || 0 };
      },
      /** Add text graphics (already timed in seconds) in one undo step. */
      addOverlays(list) {
        if (!state.edl || state.clips.length === 0) return { applied: false, overlays: [] };
        const next = EDL.serializeEdlForApi(state.edl);
        const added = (Array.isArray(list) ? list : []).map((ov) => ({ ...ov, userLocked: true }));
        next.overlays = [...(next.overlays || []), ...added];
        setEdl(next, true, { turnType: "manual_edit", notifyFixes: false });
        return { applied: true, overlays: EDL.serializeEdlForApi(state.edl).overlays };
      }
    });
  }

  function init() {
    installStudioBridge();
    updateAuthUI();
    updateCreditsUI();
    updateHistoryButtons();
    setAspectRatio("9:16");
    bindEvents();
    bindPhase2CreativeEvents();
    initFirebaseAuthSync();
    renderAllViews();
    renderPreviewFrame();
  }

  init();
})();
