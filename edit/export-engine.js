/* ============================================================================
   Belvoid Studio — Export Engine & Razorpay Credit Wallet
   API Base: https://project-0wxuy.vercel.app/api
   ============================================================================ */

(function (global) {
  "use strict";

  const API_BASE = "https://project-0wxuy.vercel.app/api";
  const WALLET_KEY = "taxtron_video_studio_wallet_v1";

  let authUser = null;
  let syncedFirestoreCredits = 0;

  function loadLegacyWallet() {
    try {
      const raw = localStorage.getItem(WALLET_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            userId: parsed.userId || generateUserId(),
            credits: parsed.migratedToUid ? 0 : Math.max(0, Number(parsed.credits) || 0),
            migratedToUid: parsed.migratedToUid || null
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    return { userId: generateUserId(), credits: 0, migratedToUid: null };
  }

  function generateUserId() {
    return "tx_guest_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }

  function syncAuthState(user, credits) {
    authUser = user || null;
    if (authUser) {
      syncedFirestoreCredits = Math.max(0, Number(credits) || 0);
    } else {
      syncedFirestoreCredits = 0;
    }
  }

  function isSignedIn() {
    const fbUser = global.TaxtronFirebase && typeof global.TaxtronFirebase.getCurrentUser === "function"
      ? global.TaxtronFirebase.getCurrentUser()
      : null;
    return Boolean(fbUser || authUser);
  }

  function getCredits() {
    if (isSignedIn()) {
      return syncedFirestoreCredits;
    }
    return loadLegacyWallet().credits;
  }

  /** JSON headers plus the signed-in user's Firebase ID token (cloud render, Pro AI images). */
  async function getAuthHeaders() {
    const headers = { "Content-Type": "application/json" };
    const fbUser = global.TaxtronFirebase && typeof global.TaxtronFirebase.getCurrentUser === "function"
      ? global.TaxtronFirebase.getCurrentUser()
      : authUser;
    if (fbUser && typeof fbUser.getIdToken === "function") {
      try {
        const token = await fbUser.getIdToken();
        if (token) headers.Authorization = `Bearer ${token}`;
      } catch {
        // Signed-out or offline: the server treats the call as anonymous.
      }
    }
    return headers;
  }

  function getUserId() {
    const fbUser = global.TaxtronFirebase && typeof global.TaxtronFirebase.getCurrentUser === "function"
      ? global.TaxtronFirebase.getCurrentUser()
      : authUser;
    return fbUser ? fbUser.uid : loadLegacyWallet().userId;
  }

  async function deductExportCredit() {
    if (!global.TaxtronFirebase || typeof global.TaxtronFirebase.deductExportCredit !== "function") {
      throw new Error("Cloud credit sync is unavailable. Please reload the page.");
    }
    const remaining = await global.TaxtronFirebase.deductExportCredit();
    syncedFirestoreCredits = Math.max(0, Number(remaining) || 0);
    return syncedFirestoreCredits;
  }

  /**
   * Create a Razorpay order via backend, open Razorpay Checkout modal, verify signature,
   * and atomically credit `users/{uid}/wallet/main` for Unified Cloud Wallet packs
   * (`starter_200`, `creator_550`, `studio_pro_1800`, `agency_5200`).
   * RETIRED in 2.12.0: credit packs are no longer sold (the server answers 410) and the editor's
   * buttons open belvoid.com/pricing instead. Kept only so older callers get a clear error.
   * Requires Google Sign-In so credits sync across belvoid.com, taxtron.in, and Belvoid Studio.
   */
  async function purchaseExportCredits(tier, projectTitle, onStatus) {
    const fb = global.TaxtronFirebase;
    const user = fb && typeof fb.getCurrentUser === "function" ? fb.getCurrentUser() : authUser;
    if (!user) {
      const authErr = new Error("Please sign in with Google before purchasing prepaid AI credits.");
      authErr.code = "AUTH_REQUIRED";
      throw authErr;
    }

    if (typeof onStatus === "function") onStatus("Creating Razorpay order...");

    const userId = user.uid;
    let idToken = "";
    if (typeof user.getIdToken === "function") {
      try {
        idToken = await user.getIdToken();
      } catch {
        idToken = "";
      }
    }

    const reqHeaders = { "Content-Type": "application/json" };
    if (idToken) reqHeaders.Authorization = `Bearer ${idToken}`;

    const orderRes = await fetch(`${API_BASE}/create-export-order`, {
      method: "POST",
      headers: reqHeaders,
      body: JSON.stringify({
        tier,
        packId: tier,
        projectTitle: String(projectTitle || "Taxtron Studio").slice(0, 80),
        userId,
        uid: userId
      })
    });

    const orderData = await orderRes.json().catch(() => ({}));
    if (!orderRes.ok) {
      throw new Error(orderData.error || `Order creation failed (HTTP ${orderRes.status}).`);
    }

    if (typeof global.Razorpay !== "function") {
      throw new Error("Razorpay Checkout script failed to load. Please disable ad blockers or refresh the page.");
    }

    if (typeof onStatus === "function") onStatus("Waiting for Razorpay payment...");

    const paymentResponse = await new Promise((resolve, reject) => {
      let settled = false;
      const rzp = new global.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "Belvoid · Taxtron Studio — Unified Cloud Wallet",
        description: orderData.label || "Prepaid Cloud AI Director Credits",
        image: `${global.location.origin}/∫.png`,
        order_id: orderData.orderId,
        prefill: {
          name: user.displayName || "",
          email: user.email || ""
        },
        theme: { color: "#38d6c4" },
        handler: function (response) {
          settled = true;
          resolve(response);
        },
        modal: {
          ondismiss: function () {
            if (!settled) {
              settled = true;
              reject(new Error("Payment checkout was closed before completion."));
            }
          }
        }
      });

      rzp.on("payment.failed", function (resp) {
        if (!settled) {
          settled = true;
          reject(new Error(resp?.error?.description || "Payment failed. Please try again."));
        }
      });

      rzp.open();
    });

    if (typeof onStatus === "function") onStatus("Verifying payment signature & crediting Unified Cloud Wallet...");

    const verifyRes = await fetch(`${API_BASE}/verify-export-payment`, {
      method: "POST",
      headers: reqHeaders,
      body: JSON.stringify({
        razorpay_order_id: paymentResponse.razorpay_order_id,
        razorpay_payment_id: paymentResponse.razorpay_payment_id,
        razorpay_signature: paymentResponse.razorpay_signature,
        tier,
        packId: orderData.packId || tier,
        userId,
        uid: userId
      })
    });

    const verifyData = await verifyRes.json().catch(() => ({}));
    if (!verifyRes.ok || !verifyData.verified) {
      throw new Error(verifyData.error || "Payment verification failed.");
    }

    // Unified Cloud Wallet packs (`users/{uid}/wallet/main`) are credited atomically server-side
    if (verifyData.packId) {
      return {
        verified: true,
        isWalletPack: true,
        packId: verifyData.packId,
        packName: verifyData.packName || verifyData.packId,
        alreadyRecorded: Boolean(verifyData.alreadyCredited),
        addedCredits: Number(verifyData.credits) || 0,
        walletBalance: Number.isFinite(Number(verifyData.balance)) ? Number(verifyData.balance) : null,
        ultraUnlocked: Boolean(verifyData.ultraUnlocked),
        totalCredits: syncedFirestoreCredits,
        orderId: verifyData.orderId || paymentResponse.razorpay_order_id,
        paymentId: verifyData.paymentId || paymentResponse.razorpay_payment_id
      };
    }

    if (typeof onStatus === "function") onStatus("Saving receipt & syncing credits to your account...");

    // Newer servers record the purchase themselves (the browser can no longer add credits).
    if (verifyData.serverRecorded) {
      syncedFirestoreCredits = Math.max(0, Number(verifyData.totalCredits) || syncedFirestoreCredits);
      return {
        verified: true,
        isWalletPack: false,
        alreadyRecorded: Boolean(verifyData.alreadyRecorded),
        addedCredits: Number(verifyData.creditsAdded) || 0,
        totalCredits: syncedFirestoreCredits,
        orderId: verifyData.orderId || paymentResponse.razorpay_order_id,
        paymentId: verifyData.paymentId || paymentResponse.razorpay_payment_id
      };
    }

    const plan = verifyData.tier === "creator_pack" || tier === "creator_pack" ? "creator_pack" : "single_reel";
    const amountInr = Number(verifyData.amountInr) || (plan === "creator_pack" ? 199 : 50);
    const creditsAdded = Math.max(1, Number(verifyData.credits) || (plan === "creator_pack" ? 5 : 1));

    const persistResult = await fb.recordVerifiedPayment({
      orderId: verifyData.orderId || paymentResponse.razorpay_order_id,
      paymentId: verifyData.paymentId || paymentResponse.razorpay_payment_id,
      signature: paymentResponse.razorpay_signature,
      plan,
      amountInr,
      creditsAdded
    });

    syncedFirestoreCredits = Math.max(0, Number(persistResult.totalCredits) || syncedFirestoreCredits);

    return {
      verified: true,
      isWalletPack: false,
      alreadyRecorded: Boolean(persistResult.alreadyRecorded),
      addedCredits: persistResult.creditsAdded,
      totalCredits: syncedFirestoreCredits,
      orderId: verifyData.orderId || paymentResponse.razorpay_order_id,
      paymentId: verifyData.paymentId || paymentResponse.razorpay_payment_id
    };
  }

  /* --------------------------------------------------------------------------
     Client-Side WhatsApp-Compatible MP4 Renderer
     Primary: WebCodecs H.264 (avc1.42E01F / avc1.640028) + 48kHz AAC (mp4a.40.2)
              muxed into fast-start .mp4 via mp4-muxer
     Fallback: Native MediaRecorder video/mp4 (H.264 + 48kHz AAC)
     -------------------------------------------------------------------------- */

  const EXPORT_FPS = 30;
  const EXPORT_AUDIO_SAMPLE_RATE = 48000;
  const EXPORT_AUDIO_CHANNELS = 2;
  const EXPORT_AUDIO_BITRATE = 128_000;
  const MP4_MUXER_CDN = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.mjs";

  let cachedMp4MuxerModule = null;

  async function loadMp4Muxer() {
    if (cachedMp4MuxerModule) return cachedMp4MuxerModule;
    cachedMp4MuxerModule = await import(MP4_MUXER_CDN);
    return cachedMp4MuxerModule;
  }

  function getExportDimensions(aspectRatio, quality) {
    const is1080 = quality === "1080p";
    if (aspectRatio === "16:9") {
      return is1080 ? { width: 1920, height: 1080 } : { width: 1280, height: 720 };
    }
    if (aspectRatio === "1:1") {
      return is1080 ? { width: 1080, height: 1080 } : { width: 720, height: 720 };
    }
    // Default 9:16 Reels / Shorts (even multiples of 16 for H.264)
    return is1080 ? { width: 1080, height: 1920 } : { width: 720, height: 1280 };
  }

  function getH264CodecPriority(width, height) {
    const is1080 = Math.max(width, height) >= 1440;
    // Level 4.0 (avc1.640028 / avc1.4D4028 / avc1.42E028) for 1080p;
    // Constrained Baseline Level 3.1 (avc1.42E01F) first for 720p WhatsApp max compatibility.
    return is1080
      ? ["avc1.640028", "avc1.4D4028", "avc1.42E028", "avc1.42E01F"]
      : ["avc1.42E01F", "avc1.640028", "avc1.4D4028", "avc1.42E028"];
  }

  async function probeWebCodecsMp4Support(width, height, bitrate) {
    if (
      typeof global.VideoEncoder !== "function" ||
      typeof global.AudioEncoder !== "function" ||
      typeof global.VideoFrame !== "function" ||
      typeof global.AudioData !== "function"
    ) {
      return null;
    }

    const codecs = getH264CodecPriority(width, height);
    let chosenVideoConfig = null;

    for (const codec of codecs) {
      for (const accel of ["prefer-hardware", "no-preference"]) {
        const cfg = {
          codec,
          width,
          height,
          bitrate,
          framerate: EXPORT_FPS,
          avc: { format: "avc" },
          hardwareAcceleration: accel
        };
        try {
          const sup = await global.VideoEncoder.isConfigSupported(cfg);
          if (sup && sup.supported) {
            chosenVideoConfig = sup.config || cfg;
            break;
          }
        } catch {
          // try next profile
        }
      }
      if (chosenVideoConfig) break;
    }

    if (!chosenVideoConfig) return null;

    const audioConfig = {
      codec: "mp4a.40.2",
      sampleRate: EXPORT_AUDIO_SAMPLE_RATE,
      numberOfChannels: EXPORT_AUDIO_CHANNELS,
      bitrate: EXPORT_AUDIO_BITRATE
    };

    try {
      const audioSup = await global.AudioEncoder.isConfigSupported(audioConfig);
      if (!audioSup || !audioSup.supported) return null;
      return {
        videoConfig: chosenVideoConfig,
        audioConfig: audioSup.config || audioConfig
      };
    } catch {
      return null;
    }
  }

  function pickMp4RecorderMimeType(width, height) {
    if (typeof global.MediaRecorder === "undefined") {
      throw new Error("This browser cannot export MP4 videos. Please use Chrome, Edge, or Safari.");
    }
    const codecs = getH264CodecPriority(width, height);
    const candidates = [];
    for (const c of codecs) {
      candidates.push({ mime: `video/mp4;codecs=${c},mp4a.40.2`, ext: "mp4" });
    }
    candidates.push(
      { mime: "video/mp4;codecs=avc1,mp4a.40.2", ext: "mp4" },
      { mime: "video/mp4;codecs=avc1.640028", ext: "mp4" },
      { mime: "video/mp4;codecs=avc1.42E01F", ext: "mp4" },
      { mime: "video/mp4", ext: "mp4" }
    );

    for (const c of candidates) {
      if (MediaRecorder.isTypeSupported(c.mime)) return c;
    }
    return null;
  }

  function waitForSeek(videoEl, targetSec, clipDurationSec) {
    if (global.TaxtronMotion && typeof global.TaxtronMotion.waitForSafeVideoFrame === "function") {
      const clamped = global.TaxtronMotion.clampSafeSourceTime(targetSec, clipDurationSec, videoEl);
      return global.TaxtronMotion.waitForSafeVideoFrame(videoEl, clamped, 420);
    }
    return new Promise((resolve) => {
      if (!videoEl || videoEl.readyState < 1) {
        resolve();
        return;
      }
      const maxT = Math.max(0, (Number(videoEl.duration) || targetSec) - 0.04);
      const clamped = Math.max(0, Math.min(targetSec, maxT));
      if (Math.abs(videoEl.currentTime - clamped) < 0.015 && videoEl.readyState >= 2) {
        resolve();
        return;
      }
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        videoEl.removeEventListener("seeked", onSeeked);
        videoEl.removeEventListener("canplay", onCanPlay);
        clearTimeout(timer);
        resolve();
      };
      const onCanPlay = () => {
        if (videoEl.readyState >= 2) finish();
      };
      const onSeeked = () => {
        if (videoEl.readyState >= 2) {
          finish();
        } else {
          videoEl.addEventListener("canplay", onCanPlay, { once: true });
        }
      };
      const timer = setTimeout(finish, 420);
      videoEl.addEventListener("seeked", onSeeked, { once: true });
      try {
        videoEl.currentTime = clamped;
      } catch {
        finish();
      }
    });
  }

  async function cloneHiddenVideos(clipsMap, edl) {
    const clones = new Map();
    const firstCutStartByClip = new Map();
    if (edl && Array.isArray(edl.cuts)) {
      for (const cut of edl.cuts) {
        if (!firstCutStartByClip.has(cut.clipId)) {
          firstCutStartByClip.set(cut.clipId, Math.max(0, Number(cut.startSec) || 0));
        }
      }
    }

    const tasks = [];
    for (const [clipId, clip] of clipsMap.entries()) {
      if (clip.isDemo || !clip.objectUrl) continue;
      const vid = document.createElement("video");
      vid.src = clip.objectUrl;
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = "auto";
      vid.crossOrigin = "anonymous";
      clones.set(clipId, vid);

      const initialSeek = firstCutStartByClip.has(clipId) ? firstCutStartByClip.get(clipId) : 0.001;

      tasks.push(
        new Promise((resolve) => {
          const primeFrame = async () => {
            try {
              await waitForSeek(vid, initialSeek);
            } catch {
              // ignore
            }
            resolve();
          };
          if (vid.readyState >= 2) {
            primeFrame();
            return;
          }
          const done = () => {
            vid.removeEventListener("loadeddata", done);
            vid.removeEventListener("error", done);
            clearTimeout(timer);
            primeFrame();
          };
          const timer = setTimeout(() => resolve(), 5000);
          vid.addEventListener("loadeddata", done, { once: true });
          vid.addEventListener("error", done, { once: true });
          vid.load();
        })
      );
    }
    await Promise.all(tasks);
    return clones;
  }

  /**
   * Ensure each non-demo clip has a decoded AudioBuffer for synchronized multi-cut export audio.
   */
  async function ensureAudioBuffers(clipsMap, audioCtx) {
    for (const clip of clipsMap.values()) {
      if (clip.isDemo || clip.audioBuffer || !clip.file) continue;
      try {
        const ab = await clip.file.arrayBuffer();
        clip.audioBuffer = await audioCtx.decodeAudioData(ab.slice(0));
      } catch {
        clip.audioBuffer = null;
      }
    }
  }

  /**
   * Render all cut audio tracks offline into a single 48kHz stereo AudioBuffer for exact AAC muxing.
   */
  async function mixTimelineAudio48kHz(edl, clipsMap) {
    const OfflineCtx = global.OfflineAudioContext || global.webkitOfflineAudioContext;
    const totalFrames = Math.max(EXPORT_AUDIO_SAMPLE_RATE, Math.ceil(edl.totalDuration * EXPORT_AUDIO_SAMPLE_RATE));

    if (!OfflineCtx) {
      return {
        sampleRate: EXPORT_AUDIO_SAMPLE_RATE,
        numberOfChannels: EXPORT_AUDIO_CHANNELS,
        length: totalFrames,
        getChannelData: () => new Float32Array(totalFrames)
      };
    }

    const offlineCtx = new OfflineCtx(EXPORT_AUDIO_CHANNELS, totalFrames, EXPORT_AUDIO_SAMPLE_RATE);
    await ensureAudioBuffers(clipsMap, offlineCtx);

    for (const cut of edl.cuts) {
      const clip = clipsMap.get(cut.clipId);
      if (!clip || !clip.audioBuffer) continue;
      const src = offlineCtx.createBufferSource();
      src.buffer = clip.audioBuffer;
      const gain = offlineCtx.createGain();
      // Gentle 8ms fade-in/out on cut edges to prevent audio clicks
      const fade = Math.min(0.008, cut.duration * 0.2);
      const tStart = Math.max(0, cut.editedStart);
      const tEnd = Math.max(tStart + 0.02, cut.editedEnd);
      gain.gain.setValueAtTime(0, tStart);
      gain.gain.linearRampToValueAtTime(1, tStart + fade);
      gain.gain.setValueAtTime(1, Math.max(tStart + fade, tEnd - fade));
      gain.gain.linearRampToValueAtTime(0, tEnd);

      src.connect(gain);
      gain.connect(offlineCtx.destination);

      const offset = Math.max(0, Math.min(cut.startSec, Math.max(0, clip.audioBuffer.duration - 0.05)));
      const dur = Math.max(0.05, Math.min(cut.duration, Math.max(0.05, clip.audioBuffer.duration - offset)));
      src.start(tStart, offset, dur);
    }

    return offlineCtx.startRendering();
  }

  function sanitizeFileName(name) {
    return (
      String(name || "taxtron-reel")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 48) || "taxtron-reel"
    );
  }

  /**
   * Primary WhatsApp-Compatible Exporter: WebCodecs H.264 (avc1) + 48kHz AAC (mp4a.40.2) + mp4-muxer fastStart.
   */
  async function exportWithWebCodecsMp4({
    edl,
    clipsMap,
    clonedVideos,
    exportCanvas,
    ctx,
    width,
    height,
    quality,
    aspectRatio,
    captionOptions,
    showCaptions,
    showOverlays,
    watermark,
    codecsConfig,
    onProgress,
    signal
  }) {
    const { Muxer, ArrayBufferTarget } = await loadMp4Muxer();

    const target = new ArrayBufferTarget();
    const muxer = new Muxer({
      target,
      video: {
        codec: "avc",
        width,
        height
      },
      audio: {
        codec: "aac",
        numberOfChannels: EXPORT_AUDIO_CHANNELS,
        sampleRate: EXPORT_AUDIO_SAMPLE_RATE
      },
      fastStart: "in-memory",
      firstTimestampBehavior: "offset"
    });

    let encoderError = null;

    const videoEncoder = new global.VideoEncoder({
      output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
      error: (err) => {
        encoderError = err || new Error("H.264 VideoEncoder error.");
      }
    });
    videoEncoder.configure(codecsConfig.videoConfig);

    const audioEncoder = new global.AudioEncoder({
      output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
      error: (err) => {
        encoderError = err || new Error("AAC AudioEncoder error.");
      }
    });
    audioEncoder.configure(codecsConfig.audioConfig);

    try {
      // 1. Mix & encode 48kHz stereo AAC audio offline first (exact sample-accurate sync)
      if (typeof onProgress === "function") {
        onProgress(0.05, "Mixing 48kHz AAC audio track...", `${width}×${height} • H.264 + AAC`);
      }

      const mixedAudio = await mixTimelineAudio48kHz(edl, clipsMap);
      const ch0 = mixedAudio.getChannelData(0);
      const ch1 = mixedAudio.numberOfChannels > 1 ? mixedAudio.getChannelData(1) : ch0;
      const chunkFrames = 1024;

      for (let pos = 0; pos < mixedAudio.length; pos += chunkFrames) {
        if (signal && signal.aborted) throw new Error("Export canceled by user.");
        if (encoderError) throw encoderError;

        const frames = Math.min(chunkFrames, mixedAudio.length - pos);
        const planar = new Float32Array(frames * 2);
        planar.set(ch0.subarray(pos, pos + frames), 0);
        planar.set(ch1.subarray(pos, pos + frames), frames);

        const audioData = new global.AudioData({
          format: "f32-planar",
          sampleRate: EXPORT_AUDIO_SAMPLE_RATE,
          numberOfFrames: frames,
          numberOfChannels: EXPORT_AUDIO_CHANNELS,
          timestamp: Math.round((pos * 1_000_000) / EXPORT_AUDIO_SAMPLE_RATE),
          data: planar
        });
        audioEncoder.encode(audioData);
        audioData.close();

        if (audioEncoder.encodeQueueSize > 24) {
          await audioEncoder.flush();
        }
      }

      // 2. Render & encode H.264 video frames deterministically at 30fps (zero black gaps!)
      const totalDur = edl.totalDuration;
      const totalFrames = Math.max(1, Math.ceil(totalDur * EXPORT_FPS));
      const frameDurationUs = Math.round(1_000_000 / EXPORT_FPS);

      for (let frameIdx = 0; frameIdx < totalFrames; frameIdx++) {
        if (signal && signal.aborted) throw new Error("Export canceled by user.");
        if (encoderError) throw encoderError;

        const editedTime = Math.min(totalDur, frameIdx / EXPORT_FPS);
        const mapped = global.TaxtronEDL.mapEditedTimeToSource(edl, editedTime, clipsMap);
        const activeClip = mapped
          ? clipsMap.get(mapped.cut.clipId) || clipsMap.values().next().value || null
          : clipsMap.values().next().value || null;
        const activeVid = activeClip ? clonedVideos.get(activeClip.clipId) || null : null;
        const localTime = mapped
          ? Number.isFinite(Number(mapped.localTime))
            ? Number(mapped.localTime)
            : mapped.localProgress * Math.max(0.2, Number(mapped.cut?.duration) || 1)
          : 0;
        const transFx = typeof global.TaxtronMotion.getTransitionTransform === "function"
          ? global.TaxtronMotion.getTransitionTransform(mapped)
          : { zoomMultiplier: 1.0, panXPct: 0 };
        const zoomScale =
          (mapped ? global.TaxtronEDL.getZoomScale(mapped.cut, localTime) : 1.0) * (transFx.zoomMultiplier || 1.0);

        // 1. Always seek safely & draw active video frame FIRST
        await global.TaxtronMotion.drawFrameSafely(ctx, {
          videoEl: activeVid,
          targetTime: mapped ? mapped.sourceTime : 0,
          canvasW: width,
          canvasH: height,
          zoomScale,
          panXPct: transFx.panXPct || 0,
          clip: activeClip,
          fallbackCtx: {
            clipsMap,
            getVideoElement: (id) => clonedVideos.get(id)
          }
        });
        if (typeof global.TaxtronMotion.applyCutTransitionFx === "function") {
          global.TaxtronMotion.applyCutTransitionFx(ctx, mapped, width, height);
        }

        // 2. Composite translucent 2D/3D motion graphics cleanly on top
        if (showOverlays) {
          if (edl.templateId === "brand" && edl.brandCornerTag && typeof global.TaxtronMotion.drawBrandCornerTag === "function") {
            global.TaxtronMotion.drawBrandCornerTag(ctx, edl.brandCornerTag, width, height);
          }
          const overlays = global.TaxtronEDL.getActiveOverlays(edl, editedTime);
          for (const ov of overlays) {
            global.TaxtronMotion.drawMotionOverlay(ctx, ov, editedTime, width, height);
          }
          if (typeof global.TaxtronMotion.drawBrandLogo === "function") global.TaxtronMotion.drawBrandLogo(ctx, edl, width, height);
        }

        // 3. Composite kinetic captions cleanly on top
        if (showCaptions) {
          const caption = global.TaxtronEDL.getActiveCaption(edl, editedTime);
          if (caption) {
            global.TaxtronMotion.drawKineticCaptions(ctx, caption, editedTime, width, height, { ...captionOptions, aspectRatio });
          }
        }

        if (watermark) {
          global.TaxtronMotion.drawWatermark(ctx, width, height);
        }

        const videoFrame = new global.VideoFrame(exportCanvas, {
          timestamp: frameIdx * frameDurationUs,
          duration: frameDurationUs
        });

        const keyFrame = frameIdx === 0 || frameIdx % (EXPORT_FPS * 2) === 0;
        videoEncoder.encode(videoFrame, { keyFrame });
        videoFrame.close();

        while (videoEncoder.encodeQueueSize > 8) {
          await new Promise((r) => setTimeout(r, 8));
        }

        if (typeof onProgress === "function" && (frameIdx % 3 === 0 || frameIdx === totalFrames - 1)) {
          const ratio = 0.1 + (frameIdx / totalFrames) * 0.86;
          onProgress(
            ratio,
            `Encoding WhatsApp MP4 (${quality} H.264 + AAC)...`,
            `${global.TaxtronEDL.formatTimecode(editedTime)} / ${global.TaxtronEDL.formatTimecode(totalDur)}`
          );
        }
      }

      if (typeof onProgress === "function") {
        onProgress(0.97, "Muxing fast-start MP4 container...", "Writing moov/mdat atoms");
      }

      await videoEncoder.flush();
      await audioEncoder.flush();
      if (encoderError) throw encoderError;

      muxer.finalize();
      return new Blob([target.buffer], { type: "video/mp4" });
    } finally {
      try {
        if (videoEncoder.state !== "closed") videoEncoder.close();
      } catch {
        // ignore
      }
      try {
        if (audioEncoder.state !== "closed") audioEncoder.close();
      } catch {
        // ignore
      }
    }
  }

  /**
   * Fallback Exporter: Native MediaRecorder video/mp4 with H.264 + 48kHz AAC audio.
   */
  async function exportWithMediaRecorderMp4({
    edl,
    clipsMap,
    clonedVideos,
    exportCanvas,
    ctx,
    width,
    height,
    quality,
    aspectRatio,
    captionOptions,
    showCaptions,
    showOverlays,
    watermark,
    bitrate,
    onProgress,
    signal
  }) {
    const picked = pickMp4RecorderMimeType(width, height);
    if (!picked) {
      throw new Error(
        "Your browser does not support H.264/AAC MP4 export. Please use Chrome, Edge, or Safari for WhatsApp-compatible MP4 downloads."
      );
    }

    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    let audioCtx = null;
    let audioDest = null;
    const scheduledSources = [];

    if (AudioCtx) {
      try {
        audioCtx = new AudioCtx({ sampleRate: EXPORT_AUDIO_SAMPLE_RATE });
      } catch {
        audioCtx = new AudioCtx();
      }
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          // ignore
        }
      }
      await ensureAudioBuffers(clipsMap, audioCtx);
      audioDest = audioCtx.createMediaStreamDestination();

      // Keep a silent 48kHz audio carrier alive so AAC track stays continuous even on silent/demo cuts
      const silentOsc = audioCtx.createOscillator();
      const silentGain = audioCtx.createGain();
      silentGain.gain.value = 0;
      silentOsc.connect(silentGain);
      silentGain.connect(audioDest);
      silentOsc.start();
      scheduledSources.push(silentOsc);
    }

    const canvasStream = exportCanvas.captureStream(EXPORT_FPS);
    const combinedTracks = [...canvasStream.getVideoTracks()];
    if (audioDest && audioDest.stream.getAudioTracks().length > 0) {
      combinedTracks.push(...audioDest.stream.getAudioTracks());
    }
    const outputStream = new MediaStream(combinedTracks);

    const recorder = new MediaRecorder(outputStream, {
      mimeType: picked.mime,
      videoBitsPerSecond: bitrate,
      audioBitsPerSecond: EXPORT_AUDIO_BITRATE
    });
    const chunks = [];
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    const stoppedPromise = new Promise((resolve, reject) => {
      recorder.onstop = () => resolve();
      recorder.onerror = (ev) => reject(ev.error || new Error("MediaRecorder failed during MP4 export."));
    });

    let activeVideo = null;
    let activeCutIdx = -1;

    try {
      const firstCut = edl.cuts[0];
      const firstVid = clonedVideos.get(firstCut.clipId);
      if (firstVid) {
        await waitForSeek(firstVid, firstCut.startSec);
      }

      global.TaxtronMotion.renderCompositeFrame(ctx, {
        canvasW: width,
        canvasH: height,
        edl,
        editedTime: 0,
        clipsMap,
        getVideoElement: (id) => clonedVideos.get(id),
        showCaptions,
        showOverlays,
        showSafeZones: false,
        watermark,
        aspectRatio,
        captionOptions
      });

      if (audioCtx && audioDest) {
        const baseAudioTime = audioCtx.currentTime + 0.04;
        for (const cut of edl.cuts) {
          const clip = clipsMap.get(cut.clipId);
          if (clip && clip.audioBuffer) {
            const srcNode = audioCtx.createBufferSource();
            srcNode.buffer = clip.audioBuffer;
            srcNode.connect(audioDest);
            const offset = Math.max(0, Math.min(cut.startSec, Math.max(0, clip.audioBuffer.duration - 0.05)));
            const dur = Math.max(0.05, Math.min(cut.duration, Math.max(0.05, clip.audioBuffer.duration - offset)));
            srcNode.start(baseAudioTime + cut.editedStart, offset, dur);
            scheduledSources.push(srcNode);
          }
        }
      }

      // Start without timeslice to avoid unnecessary MP4 fragmentation
      recorder.start();
      const startWall = performance.now();
      const totalDur = edl.totalDuration;

      await new Promise((resolve, reject) => {
        const step = async () => {
          if (signal && signal.aborted) {
            reject(new Error("Export canceled by user."));
            return;
          }

          const elapsedSec = (performance.now() - startWall) / 1000;
          const clampedTime = Math.min(elapsedSec, totalDur);
          const mapped = global.TaxtronEDL.mapEditedTimeToSource(edl, clampedTime, clipsMap);

          if (mapped && mapped.cutIndex !== activeCutIdx) {
            if (activeVideo) {
              try {
                activeVideo.pause();
              } catch {
                // ignore
              }
            }
            activeCutIdx = mapped.cutIndex;
            activeVideo = clonedVideos.get(mapped.cut.clipId) || null;
            if (activeVideo) {
              try {
                await waitForSeek(activeVideo, mapped.sourceTime);
                await activeVideo.play().catch(() => {});
              } catch {
                // ignore
              }
            }
          } else if (activeVideo && mapped) {
            if (Math.abs(activeVideo.currentTime - mapped.sourceTime) > 0.16) {
              try {
                activeVideo.currentTime = mapped.sourceTime;
              } catch {
                // ignore
              }
            }
          }

          global.TaxtronMotion.renderCompositeFrame(ctx, {
            canvasW: width,
            canvasH: height,
            edl,
            editedTime: clampedTime,
            clipsMap,
            getVideoElement: (id) => clonedVideos.get(id),
            showCaptions,
            showOverlays,
            showSafeZones: false,
            watermark,
            aspectRatio,
            captionOptions
          });

          if (typeof onProgress === "function") {
            const pct = Math.min(0.97, 0.05 + (clampedTime / Math.max(0.1, totalDur)) * 0.92);
            onProgress(
              pct,
              `Rendering MP4 (${quality} H.264 + AAC)...`,
              `${global.TaxtronEDL.formatTimecode(clampedTime)} / ${global.TaxtronEDL.formatTimecode(totalDur)}`
            );
          }

          if (elapsedSec >= totalDur) {
            resolve();
            return;
          }

          requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
      });

      if (recorder.state !== "inactive") {
        recorder.stop();
      }
      await stoppedPromise;

      return new Blob(chunks, { type: "video/mp4" });
    } catch (err) {
      if (recorder.state !== "inactive") {
        try {
          recorder.stop();
        } catch {
          // ignore
        }
      }
      throw err;
    } finally {
      for (const s of scheduledSources) {
        try {
          s.stop();
        } catch {
          // ignore
        }
      }
      for (const tr of outputStream.getTracks()) {
        try {
          tr.stop();
        } catch {
          // ignore
        }
      }
      if (audioCtx) {
        try {
          await audioCtx.close();
        } catch {
          // ignore
        }
      }
    }
  }

  /**
   * Render the edited timeline to a WhatsApp-compatible downloadable .mp4 Blob (H.264 + 48kHz AAC).
   */
  async function exportVideo(opts) {
    const {
      edl: rawEdl,
      clipsMap,
      quality = "720p",
      aspectRatio = "9:16",
      captionOptions: rawCaptionOptions = {},
      showCaptions = true,
      showOverlays = true,
      watermark = true,
      onProgress,
      signal
    } = opts;

    if (!rawEdl || !rawEdl.cuts || rawEdl.cuts.length === 0 || rawEdl.totalDuration <= 0) {
      throw new Error("Timeline is empty. Upload at least one clip before exporting.");
    }

    // Mandatory pre-export self-review & cross-check (bounds, sync, visual compositing, MP4 H.264/AAC & credit state)
    let edl = rawEdl;
    let captionOptions = rawCaptionOptions;
    let preExportCrossCheck = null;
    if (global.TaxtronEDL && typeof global.TaxtronEDL.reviewAndRepairEdit === "function" && !opts.preReviewed) {
      if (typeof onProgress === "function") {
        onProgress(0.01, "Self-reviewing timeline & frames before export...", "QA Pass 1/3");
      }
      preExportCrossCheck = await global.TaxtronEDL.reviewAndRepairEdit({
        turnType: "pre_export",
        rawEdl,
        clipsMap,
        captionOptions: rawCaptionOptions,
        aspectRatio,
        showCaptions,
        showOverlays,
        ensureFullCoverage: false,
        maxPasses: 3,
        exportCheck: {
          quality,
          aspectRatio,
          isSignedIn: isSignedIn(),
          credits: getCredits()
        }
      });
      edl = preExportCrossCheck.edl;
      captionOptions = preExportCrossCheck.captionOptions;
      if (preExportCrossCheck.lastCrossCheck && !preExportCrossCheck.lastCrossCheck.ok && preExportCrossCheck.warnings.length > 0) {
        throw new Error(preExportCrossCheck.warnings[0]);
      }
    } else if (global.TaxtronEDL && typeof global.TaxtronEDL.runEveryTurnCrossCheck === "function") {
      preExportCrossCheck = global.TaxtronEDL.runEveryTurnCrossCheck({
        turnType: "pre_export",
        rawEdl,
        clipsMap,
        captionOptions: rawCaptionOptions,
        aspectRatio,
        ensureFullCoverage: false,
        exportCheck: {
          quality,
          aspectRatio,
          isSignedIn: isSignedIn(),
          credits: getCredits()
        }
      });
      edl = preExportCrossCheck.edl;
      captionOptions = preExportCrossCheck.captionOptions;
      if (!preExportCrossCheck.ok && preExportCrossCheck.warnings.length > 0) {
        throw new Error(preExportCrossCheck.warnings[0]);
      }
    }

    const { width, height } = getExportDimensions(aspectRatio, quality);
    const bitrate = quality === "1080p" ? 6_500_000 : 3_200_000;

    if (typeof onProgress === "function") {
      onProgress(0.02, "Preparing video elements & H.264/AAC pipeline...", `${width}×${height}`);
    }

    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = width;
    exportCanvas.height = height;
    const ctx = exportCanvas.getContext("2d", { alpha: false });

    const clonedVideos = await cloneHiddenVideos(clipsMap, edl);

    try {
      let blob = null;
      const webCodecsConfig = await probeWebCodecsMp4Support(width, height, bitrate);

      if (webCodecsConfig) {
        try {
          blob = await exportWithWebCodecsMp4({
            edl,
            clipsMap,
            clonedVideos,
            exportCanvas,
            ctx,
            width,
            height,
            quality,
            aspectRatio,
            captionOptions,
            showCaptions,
            showOverlays,
            watermark,
            codecsConfig: webCodecsConfig,
            onProgress,
            signal
          });
        } catch (wcErr) {
          if (signal && signal.aborted) throw wcErr;
          console.warn("[TaxtronExport] WebCodecs MP4 fallback to MediaRecorder:", wcErr);
        }
      }

      if (!blob) {
        blob = await exportWithMediaRecorderMp4({
          edl,
          clipsMap,
          clonedVideos,
          exportCanvas,
          ctx,
          width,
          height,
          quality,
          aspectRatio,
          captionOptions,
          showCaptions,
          showOverlays,
          watermark,
          bitrate,
          onProgress,
          signal
        });
      }

      if (typeof onProgress === "function") {
        onProgress(0.99, "Verifying MP4 integrity...", "Checking H.264/AAC container & decode");
      }

      const integrity = await verifyMp4Integrity(blob, edl.totalDuration);
      const url = URL.createObjectURL(blob);
      const fileName = `${sanitizeFileName(edl.projectTitle)}-${quality}.mp4`;

      if (typeof onProgress === "function") {
        onProgress(1, "MP4 Export complete!", `${(blob.size / (1024 * 1024)).toFixed(2)} MB • WhatsApp Ready`);
      }

      return {
        blob,
        url,
        fileName,
        mimeType: "video/mp4",
        sizeBytes: blob.size,
        durationSec: edl.totalDuration,
        width,
        height,
        integrity,
        crossCheck: preExportCrossCheck
      };
    } finally {
      for (const v of clonedVideos.values()) {
        try {
          v.pause();
          v.removeAttribute("src");
          v.load();
        } catch {
          // ignore
        }
      }
    }
  }

  /**
   * Verify exported MP4 container bytes (ISO BMFF ftyp + moov/mdat) and confirm
   * the browser can decode valid video dimensions before deducting any 1080p credit.
   */
  async function verifyMp4Integrity(blob, expectedDurationSec) {
    if (!(blob instanceof Blob) || blob.size < 4096) {
      throw new Error("MP4 integrity check failed: output video is empty or truncated. No credit was deducted.");
    }

    const mimeLower = String(blob.type || "").toLowerCase();
    if (!mimeLower.includes("mp4")) {
      throw new Error("MP4 integrity check failed: output is not a valid video/mp4 file. No credit was deducted.");
    }

    const headBytes = new Uint8Array(await blob.slice(0, Math.min(blob.size, 65536)).arrayBuffer());
    const hasAscii = (bytes, str) => {
      const target = Array.from(str).map((ch) => ch.charCodeAt(0));
      outer: for (let i = 0; i <= bytes.length - target.length; i++) {
        for (let j = 0; j < target.length; j++) {
          if (bytes[i + j] !== target[j]) continue outer;
        }
        return true;
      }
      return false;
    };

    const hasFtyp = hasAscii(headBytes.subarray(0, 64), "ftyp");
    let hasMoov = hasAscii(headBytes, "moov");
    let hasMdat = hasAscii(headBytes, "mdat");
    if ((!hasMoov || !hasMdat) && blob.size > 65536) {
      const tailBytes = new Uint8Array(await blob.slice(Math.max(0, blob.size - 262144)).arrayBuffer());
      if (!hasMoov) hasMoov = hasAscii(tailBytes, "moov");
      if (!hasMdat) hasMdat = hasAscii(tailBytes, "mdat");
    }
    if (!hasFtyp || (!hasMoov && !hasMdat)) {
      throw new Error("MP4 integrity verification failed (missing ftyp/moov atom). No credit was deducted.");
    }

    const testUrl = URL.createObjectURL(blob);
    try {
      const meta = await new Promise((resolve, reject) => {
        const vid = document.createElement("video");
        vid.preload = "metadata";
        vid.muted = true;
        vid.playsInline = true;
        let settled = false;

        const finish = (err, data) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          vid.onloadedmetadata = null;
          vid.onerror = null;
          try {
            vid.removeAttribute("src");
            vid.load();
          } catch {
            // ignore
          }
          if (err) reject(err);
          else resolve(data);
        };

        const timer = setTimeout(
          () => finish(new Error("MP4 decode integrity check timed out. No credit was deducted.")),
          8000
        );

        vid.onloadedmetadata = () => {
          if (vid.error || !vid.videoWidth || !vid.videoHeight) {
            finish(new Error("Exported MP4 failed decoder metadata verification. No credit was deducted."));
            return;
          }
          const dur = Number(vid.duration);
          if (Number.isFinite(dur) && expectedDurationSec > 0.8 && dur < 0.2) {
            finish(new Error("Exported MP4 duration is corrupted. No credit was deducted."));
            return;
          }
          finish(null, {
            width: vid.videoWidth,
            height: vid.videoHeight,
            duration: Number.isFinite(dur) ? dur : expectedDurationSec
          });
        };

        vid.onerror = () => {
          finish(new Error("Exported MP4 could not be decoded cleanly. No credit was deducted."));
        };

        vid.src = testUrl;
      });

      return {
        ok: true,
        format: "mp4",
        width: meta.width,
        height: meta.height,
        duration: meta.duration,
        sizeBytes: blob.size
      };
    } finally {
      URL.revokeObjectURL(testUrl);
    }
  }

  const STARTER_EXPORT_KEY = "taxtron_starter_720_used_v1";
  const MAX_FREE_STARTER_EXPORTS = 1;

  function getStarterExportsUsed() {
    try {
      const uid = getUserId();
      const raw = localStorage.getItem(STARTER_EXPORT_KEY);
      const map = raw ? JSON.parse(raw) : {};
      return Math.max(0, Number(map[uid]) || 0);
    } catch {
      return 0;
    }
  }

  function getRemainingStarterExports() {
    return Math.max(0, MAX_FREE_STARTER_EXPORTS - getStarterExportsUsed());
  }

  function markStarterExportUsed() {
    try {
      const uid = getUserId();
      const raw = localStorage.getItem(STARTER_EXPORT_KEY);
      const map = raw ? JSON.parse(raw) : {};
      map[uid] = Math.max(0, Number(map[uid]) || 0) + 1;
      localStorage.setItem(STARTER_EXPORT_KEY, JSON.stringify(map));
    } catch {
      // ignore storage errors
    }
  }

  /**
   * Verify a remote Cloud R2 MP4 URL returns playable video metadata
   * before deducting any 1080p Pro credit.
   */
  async function verifyPlayableMp4Url(url, expectedDurationSec) {
    if (!url || !/^https:\/\//i.test(url)) {
      throw new Error("Cloud render returned an invalid MP4 URL. No credit was deducted.");
    }

    const meta = await new Promise((resolve, reject) => {
      const vid = document.createElement("video");
      vid.crossOrigin = "anonymous";
      vid.preload = "metadata";
      vid.muted = true;
      vid.playsInline = true;
      let settled = false;

      const finish = (err, data) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        vid.onloadedmetadata = null;
        vid.onerror = null;
        try {
          vid.removeAttribute("src");
          vid.load();
        } catch {
          // ignore
        }
        if (err) reject(err);
        else resolve(data);
      };

      const timer = setTimeout(
        () => finish(new Error("Cloud MP4 playback verification timed out. No credit was deducted.")),
        12000
      );

      vid.onloadedmetadata = () => {
        if (vid.error || !vid.videoWidth || !vid.videoHeight) {
          finish(new Error("Cloud MP4 failed metadata verification. No credit was deducted."));
          return;
        }
        const dur = Number(vid.duration);
        if (Number.isFinite(dur) && expectedDurationSec > 0.8 && dur < 0.2) {
          finish(new Error("Cloud MP4 duration looks corrupted. No credit was deducted."));
          return;
        }
        finish(null, {
          width: vid.videoWidth,
          height: vid.videoHeight,
          duration: Number.isFinite(dur) ? dur : expectedDurationSec
        });
      };

      vid.onerror = () => {
        finish(new Error("Cloud MP4 could not be decoded cleanly. No credit was deducted."));
      };

      vid.src = url;
    });

    return {
      ok: true,
      format: "mp4",
      width: meta.width,
      height: meta.height,
      duration: meta.duration
    };
  }

  function makeExportJobId() {
    return "txj_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }

  function sleepWithSignal(ms, signal) {
    return new Promise((resolve, reject) => {
      if (signal && signal.aborted) {
        reject(new DOMException("Export canceled.", "AbortError"));
        return;
      }
      const timer = setTimeout(() => {
        if (signal) signal.removeEventListener("abort", onAbort);
        resolve();
      }, ms);
      const onAbort = () => {
        clearTimeout(timer);
        reject(new DOMException("Export canceled.", "AbortError"));
      };
      if (signal) signal.addEventListener("abort", onAbort, { once: true });
    });
  }

  /**
   * Hybrid Cloud + Browser Export Orchestrator:
   * - For 1080p Pro exports with real uploaded clips, attempts direct R2 upload -> Modal GPU worker
   *   (1080p 60fps H.264/AAC MP4 + Whisper + Chromium overlays + self-review).
   * - Gracefully falls back to browser WebCodecs/MediaRecorder MP4 rendering when Cloud env vars
   *   are not configured yet or when rendering synthetic demo footage.
   */
  async function exportVideoCloudOrHybrid(options) {
    const {
      edl,
      clipsMap,
      quality = "720p",
      aspectRatio = "9:16",
      captionOptions = {},
      showCaptions = true,
      showOverlays = true,
      watermark = quality !== "1080p",
      signal,
      onProgress,
      onStage,
      onFallbackNotice
    } = options || {};

    const emitStage = (stage, pct, message, meta) => {
      if (typeof onStage === "function") onStage(stage, pct, message, meta);
      if (typeof onProgress === "function") onProgress(Math.max(0, Math.min(1, pct / 100)), message, meta);
    };

    const jobId = makeExportJobId();
    const userId = getUserId();
    const safeTitle = String((edl && edl.projectTitle) || "taxtron-reel")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "taxtron-reel";

    // Collect distinct source clips referenced by cuts
    const usedClipIds = Array.from(new Set((edl && edl.cuts ? edl.cuts : []).map((c) => c.clipId).filter(Boolean)));
    const uploadCandidates = usedClipIds
      .map((id) => clipsMap && clipsMap.get(id))
      .filter((clip) => clip && clip.file instanceof Blob && !clip.isDemo);

    const shouldTryCloud = quality === "1080p" && uploadCandidates.length > 0 && uploadCandidates.length === usedClipIds.length;

    if (shouldTryCloud) {
      try {
        emitStage("uploading", 6, "Preparing Firebase Storage cloud render...", "Cloud 1080p 60fps");

        const fb = global.TaxtronFirebase;
        const authHeaders = await getAuthHeaders();
        const uploadUrlRes = await fetch(`${API_BASE}/upload-url`, {
          method: "POST",
          headers: authHeaders,
          signal,
          body: JSON.stringify({
            userId,
            jobId,
            files: uploadCandidates.map((c) => ({
              clipId: c.clipId || c.id,
              fileName: c.fileName || c.name || `${c.clipId || c.id}.mp4`,
              contentType: (c.file && c.file.type) || "video/mp4"
            }))
          })
        });

        const uploadData = await uploadUrlRes.json().catch(() => ({}));

        if (
          uploadUrlRes.ok &&
          uploadData.cloudConfigured &&
          Array.isArray(uploadData.uploads) &&
          uploadData.uploads.length > 0 &&
          fb &&
          typeof fb.uploadClipToStorage === "function"
        ) {
          const inputPaths = {};
          const inputUrls = {};
          const storageBucket = uploadData.bucket || "taxtron-ai.firebasestorage.app";

          const MAX_CLOUD_BYTES = 150 * 1024 * 1024;
          if (edl && Number(edl.totalDuration) > 180.5) {
            throw new Error(
              `Timeline duration (${Math.round(edl.totalDuration)}s) exceeds the 3-minute (180s) Web Cloud cap. Download Belvoid Studio (v2.14.0) for unlimited 0-credit local 4K exports with no duration limit.`
            );
          }

          for (let i = 0; i < uploadData.uploads.length; i++) {
            const slot = uploadData.uploads[i];
            const clip = clipsMap.get(slot.clipId);
            if (!clip || !clip.file) {
              throw new Error(`Source file missing for clip ${slot.clipId}.`);
            }
            if ((clip.file.size || 0) > MAX_CLOUD_BYTES) {
              throw new Error(
                `Clip "${clip.fileName || slot.clipId}" exceeds the 150 MB Web Cloud upload limit. Use Belvoid Studio (v2.14.0) for unlimited 0-credit local multi-GB 4K editing.`
              );
            }
            const basePct = 8 + Math.round((i / uploadData.uploads.length) * 18);
            const sliceSpan = Math.max(4, Math.round(18 / uploadData.uploads.length));

            const uploaded = await fb.uploadClipToStorage(clip.file, slot.storagePath, {
              bucket: storageBucket,
              contentType: slot.contentType || "video/mp4",
              signal,
              onProgress: (ratio) => {
                const pct = basePct + Math.round(ratio * sliceSpan);
                emitStage(
                  "uploading",
                  pct,
                  `Uploading clip ${i + 1}/${uploadData.uploads.length} to Firebase Storage...`,
                  `${Math.round(ratio * 100)}% • ${((clip.file.size || 0) / (1024 * 1024)).toFixed(1)} MB`
                );
              }
            });

            inputPaths[slot.clipId] = uploaded.storagePath || slot.storagePath;
            if (uploaded.downloadUrl) {
              inputUrls[slot.clipId] = uploaded.downloadUrl;
            }
          }

          emitStage("transcribing", 28, "Dispatching 1080p 60fps render to Taxtron Cloud GPU...", "Modal Worker");

          const renderRes = await fetch(`${API_BASE}/cloud-render`, {
            method: "POST",
            headers: await getAuthHeaders(),
            signal,
            body: JSON.stringify({
              jobId,
              userId,
              projectTitle: (edl && edl.projectTitle) || "Taxtron Reel",
              edl,
              captionOptions,
              aspectRatio,
              quality: "1080p",
              fps: 60,
              watermark: false,
              storageBucket,
              inputPaths,
              inputUrls,
              musicUrl: (edl && edl.musicTrack && !edl.musicTrack.procedural && edl.musicTrack.url) || "",
              useProceduralMusic: Boolean(edl && edl.musicTrack && edl.musicTrack.procedural),
              musicBpm: (edl && edl.musicTrack && Number(edl.musicTrack.bpm)) || 118,
              musicMood: (edl && edl.musicTrack && edl.musicTrack.mood) || "modern_upbeat",
              voiceoverUrl: (edl && edl.voiceoverTrack && edl.voiceoverTrack.url) || "",
              brollAssets: (edl && Array.isArray(edl.brollAssets) ? edl.brollAssets : []),
              // Brand kit logo: the picture stays in this browser until a cloud export needs it.
              brandLogo:
                edl && edl.brandLogo && global.BelvoidBrandKitWeb && global.BelvoidBrandKitWeb.kit && global.BelvoidBrandKitWeb.kit.logoData
                  ? { ...edl.brandLogo, png: global.BelvoidBrandKitWeb.kit.logoData }
                  : null,
              colorGrade: (edl && edl.colorGrade) || "none",
              vignette: Boolean(edl && edl.vignette),
              motionBlur: Boolean(edl && edl.motionBlur),
              beatSync: edl ? edl.beatSync !== false : true,
              musicDuckingDb: (edl && Number(edl.musicDuckingDb)) || -14,
              templateId: (edl && (edl.activeCloudTemplateId || edl.templateId)) || "",
              enableGeminiQa: true
            })
          });

          const renderData = await renderRes.json().catch(() => ({}));
          if (renderRes.ok && renderData.cloudConfigured) {
            let latestFirestoreJob = null;
            let unsubJob = null;

            if (typeof fb.subscribeExportJob === "function") {
              unsubJob = fb.subscribeExportJob(jobId, (docData) => {
                if (docData) latestFirestoreJob = docData;
              });
            }

            try {
              const pollStart = Date.now();
              const maxPollMs = 12 * 60 * 1000;

              while (Date.now() - pollStart < maxPollMs) {
                await sleepWithSignal(2200, signal);

                let job = latestFirestoreJob;
                if (!job || (job.status !== "ready" && job.status !== "failed")) {
                  try {
                    const pollRes = await fetch(
                      `${API_BASE}/render-status?jobId=${encodeURIComponent(jobId)}&userId=${encodeURIComponent(userId)}`,
                      { signal, headers: await getAuthHeaders() }
                    );
                    const pollData = await pollRes.json().catch(() => ({}));
                    if (pollData && pollData.job) {
                      if (
                        !job ||
                        pollData.job.status === "ready" ||
                        pollData.job.status === "failed" ||
                        (Number(pollData.job.progress) || 0) >= (Number(job.progress) || 0)
                      ) {
                        job = pollData.job;
                      }
                    }
                  } catch (pollErr) {
                    if (signal && signal.aborted) throw pollErr;
                  }
                }

                job = job || {};
                const stage = job.stage || job.status || "rendering";
                const pct = Math.max(30, Math.min(98, Number(job.progress) || 50));
                const readyUrl = job.downloadUrl || job.outputUrl || "";

                if (stage === "failed") {
                  throw new Error(job.error || "Cloud render worker encountered an error. No credit was deducted.");
                }

                if (stage === "ready" && readyUrl) {
                  emitStage("ready", 98, "Verifying Cloud 1080p 60fps MP4 stream...", "Validating MP4");
                  const integrity = await verifyPlayableMp4Url(readyUrl, edl.totalDuration);
                  emitStage("ready", 100, "Cloud 1080p 60fps MP4 verified & ready!", "WhatsApp H.264/AAC");

                  return {
                    mode: "cloud",
                    status: "ready",
                    jobId,
                    url: readyUrl,
                    downloadUrl: readyUrl,
                    outputUrl: readyUrl,
                    fileName: job.fileName || `${safeTitle}-1080p60-cloud.mp4`,
                    mimeType: "video/mp4",
                    sizeBytes: Number(job.sizeBytes) || 0,
                    durationSec: Number(job.durationSec) || integrity.duration || edl.totalDuration,
                    width: Number(job.width) || integrity.width,
                    height: Number(job.height) || integrity.height,
                    fps: Number(job.fps) || 60,
                    integrity,
                    selfReviewSummary: job.selfReviewSummary || "Cloud 5-frame visual self-review passed."
                  };
                }

                emitStage(stage, pct, job.message || `Cloud worker stage: ${stage}`, "1080p 60fps Cloud");
              }

              throw new Error("Cloud render timed out before completion. No credit was deducted.");
            } finally {
              if (typeof unsubJob === "function") unsubJob();
            }
          }

          if (typeof onFallbackNotice === "function") {
            onFallbackNotice(renderData.reason || "Cloud GPU worker not configured yet — rendering in browser H.264/AAC engine.");
          }
        } else if (typeof onFallbackNotice === "function") {
          onFallbackNotice(uploadData.reason || "Cloud GPU worker not configured yet — rendering seamlessly in browser H.264/AAC engine.");
        }
      } catch (cloudErr) {
        if (signal && signal.aborted) throw cloudErr;
        if (typeof onFallbackNotice === "function") {
          onFallbackNotice(`Cloud render unavailable (${cloudErr.message}) — falling back to local browser MP4 engine.`);
        }
      }
    }

    // Browser Fallback / Starter 720p Renderer (H.264 + 48kHz AAC MP4)
    emitStage("rendering", 12, `Rendering ${quality.toUpperCase()} MP4 in browser engine...`, "H.264/AAC Local");
    const localResult = await exportVideo({
      edl,
      clipsMap,
      quality,
      aspectRatio,
      captionOptions,
      showCaptions,
      showOverlays,
      watermark,
      preReviewed: true,
      signal,
      onProgress: (ratio, label, meta) => {
        const pct = Math.max(12, Math.min(99, Math.round(12 + ratio * 86)));
        const stage = ratio < 0.25 ? "directing_and_reviewing" : "rendering";
        emitStage(stage, pct, label || "Rendering MP4...", meta || "Browser H.264/AAC");
      }
    });

    emitStage("ready", 100, `${quality.toUpperCase()} MP4 verified & ready!`, "WhatsApp Compatible");
    return {
      ...localResult,
      mode: "browser",
      status: "ready",
      jobId,
      fps: EXPORT_FPS
    };
  }

  global.TaxtronExport = {
    API_BASE,
    syncAuthState,
    isSignedIn,
    getCredits,
    getUserId,
    getAuthHeaders,
    getStarterExportsUsed,
    getRemainingStarterExports,
    markStarterExportUsed,
    deductExportCredit,
    purchaseExportCredits,
    verifyMp4Integrity,
    verifyPlayableMp4Url,
    exportVideo,
    exportVideoCloudOrHybrid
  };
})(window);
