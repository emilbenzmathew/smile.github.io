document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mainEl = document.getElementById("main");
  const cardContainer = document.getElementById("tilt-card");
  const portalSweep = document.getElementById("portal-sweep");
  const cardBackVeil = document.getElementById("card-back-veil");
  const themeFadeVeil = document.getElementById("theme-fade-veil");

  // Transition Overlays
  const shutterStage = document.getElementById("shutter-transition-stage");
  const journeyStage = document.getElementById("journey-transition-stage");
  const authorDeskStage = document.getElementById("authordesk-unveil-stage");
  const whoamiUnveilStage = document.getElementById("whoami-unveil-stage");
  const flightStage = document.getElementById("flight-transition-stage");
  const flightDestTag = document.getElementById("flight-dest-tag");
  const spotlightCelebStage = document.getElementById("spotlight-celeb-stage");

  // Flat View Registry
  const VIEWS = {
    home: document.getElementById("home-view"),
    explore: document.getElementById("explore-view"),
    whoami: document.getElementById("whoami-view"),
    authordesk: document.getElementById("authordesk-view"),
    achievements: document.getElementById("achievements-view"),
    journey: document.getElementById("journey-view"),
    spotlight: document.getElementById("spotlight-view"),
    retailking: document.getElementById("retail-king-view"),
    countries: document.getElementById("countries-view"),
    thailand: document.getElementById("thailand-view"),
    malaysia: document.getElementById("malaysia-view"),
    connect: document.getElementById("connect-view"),
  };

  const VIEW_TITLES = {
    home: "Home",
    explore: "Explore",
    whoami: "Who am I?",
    authordesk: "The Author Desk",
    achievements: "Achievements",
    journey: "Journey",
    spotlight: "Media Spotlight",
    retailking: "The Retail King",
    countries: "Countries Visit",
    thailand: "Thailand",
    malaysia: "Malaysia",
    connect: "Connect Me",
  };

  // Top Header Active Pill Icons (Matching Menu Drawer)
  const VIEW_ICONS = {
    home: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" /></svg>',
    explore: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>',
    whoami: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" /></svg>',
    authordesk: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>',
    achievements: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8" /><path d="M12 17v4" /><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4v2a3 3 0 0 0 3 3" /><path d="M17 6h3v2a3 0 0 1-3 3" /></svg>',
    journey: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 18v3" /><circle cx="9" cy="10" r="1.5" /><path d="m21 15-5-5-6 6" /></svg>',
    spotlight: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>',
    retailking: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8" /><path d="M12 17v4" /><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4v2a3 0 0 0 3 3" /><path d="M17 6h3v2a3 0 0 1-3 3" /></svg>',
    countries: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8" /><path d="M3.6 15h16.8" /><path d="M12 3a14 14 0 0 0 0 18" /><path d="M12 3a14 14 0 0 1 0 18" /></svg>',
    thailand: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8" /><path d="M3.6 15h16.8" /><path d="M12 3a14 14 0 0 0 0 18" /><path d="M12 3a14 14 0 0 1 0 18" /></svg>',
    malaysia: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8" /><path d="M3.6 15h16.8" /><path d="M12 3a14 14 0 0 0 0 18" /><path d="M12 3a14 14 0 0 1 0 18" /></svg>',
    connect: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4Z" /></svg>',
  };

  // Header & Drawer Controls
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const smartBackBtn = document.getElementById("smart-back-btn");
  const smartBackLabel = document.getElementById("smart-back-label");
  const navDrawer = document.getElementById("nav-drawer");
  const navDrawerBackdrop = document.getElementById("nav-drawer-backdrop");
  const navDrawerClose = document.getElementById("nav-drawer-close");
  const activePageIcon = document.getElementById("active-page-icon");
  const activePageLabel = document.getElementById("active-page-label");
  const navDrawerItems = Array.from(document.querySelectorAll(".nav-drawer-item"));
  const navTriggers = Array.from(document.querySelectorAll("[data-nav-target]"));

  // Page Action Triggers
  const toKnowMoreBtn = document.getElementById("to-know-more-btn");
  const countryTriggers = Array.from(document.querySelectorAll("[data-open-country]"));
  const spotlightTriggers = Array.from(document.querySelectorAll("[data-open-spotlight]"));
  const retailKingTriggers = Array.from(document.querySelectorAll("[data-open-retailking]"));
  const spotlightFeaturePhoto = document.getElementById("spotlight-feature-photo");
  const retailKingFeaturePhoto = document.getElementById("retailking-feature-photo");

  // Profile Upload Preview
  const profileInput = document.getElementById("profile-file-input");
  const profileImg = document.getElementById("profile-photo-img");
  const avatarFallback = document.getElementById("avatar-fallback");

  // Local Canvases
  const whoamiCanvas = document.getElementById("whoami-galaxy-canvas");
  const whoamiCtx = whoamiCanvas ? whoamiCanvas.getContext("2d") : null;
  let whoamiAnimId = null;

  const authorDeskCanvas = document.getElementById("authordesk-fx-canvas");
  const authorDeskCtx = authorDeskCanvas ? authorDeskCanvas.getContext("2d") : null;
  let authorDeskAnimId = null;
  const adProgressFill = document.getElementById("ad-scroll-progress-fill");

  const spotCanvas = document.getElementById("spotlight-fx-canvas");
  const spotCtx = spotCanvas ? spotCanvas.getContext("2d") : null;
  const retailCanvas = document.getElementById("retailking-fx-canvas");
  const retailCtx = retailCanvas ? retailCanvas.getContext("2d") : null;

  const jrnMovieCanvas = document.getElementById("jrn-movie-canvas");
  const jrnMovieCtx = jrnMovieCanvas ? jrnMovieCanvas.getContext("2d") : null;
  let jrnMovieAnimId = null;

  const jrnPopperCanvas = document.getElementById("jrn-popper-canvas");
  const jrnPopperCtx = jrnPopperCanvas ? jrnPopperCanvas.getContext("2d") : null;
  let jrnPopperAnimId = null;

  let spotDots = [];
  let spotAnimId = null;

  // Theme & Lightbox
  const themeToggleBtn = document.getElementById("theme-toggle");
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxX = document.getElementById("lightbox-x");

  // State
  let currentView = "home";
  let navStack = [];
  let transitionTimers = [];
  let exploreRevealUnlockTimer = null;
  let typewriterInterval = null;
  let warpBoost = 1;
  let lastMainTimestamp = 0;

  let isActivelyScrolling = false;
  let scrollIdleTimer = null;

  function markActivelyScrolling() {
    isActivelyScrolling = true;
    if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
      isActivelyScrolling = false;
    }, 140);
  }

  let exploreScrollCards = [];
  let exploreLastScrollY = window.scrollY || 0;
  let exploreScrollDir = "down";
  let exploreScrollTicking = false;
  let explorePulseReady = false;
  let activeBeamSet = new Set();

  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    active: false,
  };

  const cardTilt = {
    currentX: 0,
    currentY: 0,
    targetX: 0,
    targetY: 0,
    specX: 50,
    specY: 18,
  };

  // ========================================================================
  // 0A. DEDICATED JOURNEY AUDIO (Journey.mp3) — AUTO PLAY & FADE OUT
  // ========================================================================
  const journeyAudio = (() => {
    const audioEl = document.getElementById("journey-audio");
    const targetVolume = 0.8;
    const fadeInMs = 1200;
    const fadeOutMs = 750;
    let shouldPlay = false;
    let isFadingOut = false;
    let fadeRafId = null;

    if (audioEl) {
      audioEl.volume = 0;
      audioEl.loop = true;
      audioEl.muted = false;
    }

    function cancelFade() {
      if (fadeRafId) {
        cancelAnimationFrame(fadeRafId);
        fadeRafId = null;
      }
    }

    function animateFade(fromVol, toVol, durationMs, onComplete) {
      cancelFade();
      if (!audioEl) return;
      const startTime = performance.now();
      audioEl.volume = Math.max(0, Math.min(1, fromVol));

      function step(now) {
        if (!audioEl) return;
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        audioEl.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * eased));
        if (progress < 1) {
          fadeRafId = requestAnimationFrame(step);
        } else {
          fadeRafId = null;
          if (typeof onComplete === "function") onComplete();
        }
      }

      fadeRafId = requestAnimationFrame(step);
    }

    function start() {
      if (shouldPlay && !isFadingOut && audioEl && !audioEl.paused) return;
      shouldPlay = true;
      isFadingOut = false;
      if (!audioEl) return;
      audioEl.loop = true;
      audioEl.muted = false;
      audioEl.volume = 0;
      try {
        audioEl.currentTime = 0;
      } catch (e) {}
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (shouldPlay && !isFadingOut) animateFade(0, targetVolume, fadeInMs);
          })
          .catch(() => {});
      } else {
        animateFade(0, targetVolume, fadeInMs);
      }
    }

    function stop() {
      shouldPlay = false;
      isFadingOut = true;
      cancelFade();
      if (!audioEl) return;
      const currentVol = audioEl.volume;
      if (audioEl.paused || currentVol <= 0.01) {
        audioEl.pause();
        audioEl.volume = 0;
        try {
          audioEl.currentTime = 0;
        } catch (e) {}
        isFadingOut = false;
        return;
      }
      animateFade(currentVol, 0, fadeOutMs, () => {
        if (!shouldPlay && audioEl) {
          audioEl.pause();
          audioEl.volume = 0;
          try {
            audioEl.currentTime = 0;
          } catch (e) {}
        }
        isFadingOut = false;
      });
    }

    function unlockIfPending() {
      if (shouldPlay && !isFadingOut && audioEl && audioEl.paused) {
        audioEl
          .play()
          .then(() => {
            if (shouldPlay && !isFadingOut) animateFade(audioEl.volume, targetVolume, fadeInMs);
          })
          .catch(() => {});
      }
    }

    return { start, stop, unlockIfPending };
  })();

  // ========================================================================
  // 0B. WHO AM I? AUDIO + BEAT & VOLUME ANALYSER (Whoami_audio.mp3)
  // ========================================================================
  const whoamiPiano = (() => {
    const audioEl = document.getElementById("whoami-piano-audio");
    const targetVolume = 0.78;
    const fadeDurationMs = 1800;
    let shouldPlay = false;
    let isFadingOut = false;
    let fadeRafId = null;
    let watchdogTimer = null;

    let audioCtx = null;
    let analyser = null;
    let freqData = null;
    let timeDomainData = null;
    let analyserConnected = false;

    let beatEnvelope = 0.25;
    let volumeEnvelope = 0.25;
    let prevVolume = 0.25;

    if (audioEl) {
      audioEl.volume = 0;
      audioEl.loop = true;
      audioEl.muted = false;
    }

    function initBeatAnalyser() {
      if (!audioEl || analyserConnected) return;
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = audioCtx || new AudioContextClass();
        if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
        const source = audioCtx.createMediaElementSource(audioEl);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.68;
        freqData = new Uint8Array(analyser.frequencyBinCount);
        timeDomainData = new Uint8Array(analyser.fftSize);
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        analyserConnected = true;
      } catch (e) {
        analyserConnected = false;
      }
    }

    function cancelFade() {
      if (fadeRafId) {
        cancelAnimationFrame(fadeRafId);
        fadeRafId = null;
      }
    }

    function stopWatchdog() {
      if (watchdogTimer) {
        clearInterval(watchdogTimer);
        watchdogTimer = null;
      }
    }

    function animateFade(fromVol, toVol, durationMs, onComplete) {
      cancelFade();
      if (!audioEl) return;
      const startTime = performance.now();
      audioEl.volume = Math.max(0, Math.min(1, fromVol));

      function step(now) {
        if (!audioEl) return;
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        audioEl.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * eased));
        if (progress < 1) {
          fadeRafId = requestAnimationFrame(step);
        } else {
          fadeRafId = null;
          if (typeof onComplete === "function") onComplete();
        }
      }

      fadeRafId = requestAnimationFrame(step);
    }

    function ensurePlaying() {
      if (!audioEl || !shouldPlay || isFadingOut) return;
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      audioEl.loop = true;
      audioEl.muted = false;
      if (audioEl.volume < 0.08) audioEl.volume = targetVolume;
      if (audioEl.paused || audioEl.ended) {
        if (audioEl.ended) {
          try {
            audioEl.currentTime = 0;
          } catch (e) {}
        }
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }
    }

    function startWatchdog() {
      stopWatchdog();
      watchdogTimer = setInterval(() => {
        if (shouldPlay && !isFadingOut && currentView === "whoami" && audioEl) {
          ensurePlaying();
        }
      }, 900);
    }

    function runFadeInFromZero() {
      if (!audioEl || !shouldPlay || isFadingOut) return;
      initBeatAnalyser();
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      audioEl.loop = true;
      audioEl.muted = false;
      audioEl.volume = 0;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (shouldPlay && !isFadingOut) animateFade(0, targetVolume, fadeDurationMs);
          })
          .catch(() => {});
      } else {
        animateFade(0, targetVolume, fadeDurationMs);
      }
    }

    function start() {
      if (shouldPlay && !isFadingOut && audioEl && !audioEl.paused) return;
      shouldPlay = true;
      isFadingOut = false;
      if (!audioEl) return;
      try {
        audioEl.currentTime = 0;
      } catch (e) {}
      runFadeInFromZero();
      startWatchdog();
    }

    function stop() {
      shouldPlay = false;
      isFadingOut = true;
      stopWatchdog();
      cancelFade();
      if (!audioEl) return;
      const currentVol = audioEl.volume;
      if (audioEl.paused || currentVol <= 0.01) {
        audioEl.pause();
        audioEl.volume = 0;
        try {
          audioEl.currentTime = 0;
        } catch (e) {}
        isFadingOut = false;
        return;
      }
      animateFade(currentVol, 0, 500, () => {
        if (!shouldPlay && audioEl) {
          audioEl.pause();
          audioEl.volume = 0;
          try {
            audioEl.currentTime = 0;
          } catch (e) {}
        }
        isFadingOut = false;
      });
    }

    function unlockIfPending() {
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      if (shouldPlay && !isFadingOut && audioEl) {
        initBeatAnalyser();
        ensurePlaying();
      }
    }

    function getBeatAndVolumeState() {
      const playing = Boolean(audioEl && !audioEl.paused && !audioEl.ended);
      const t = audioEl ? audioEl.currentTime || 0 : 0;
      const volFactor = audioEl ? Math.max(0.15, Math.min(1, audioEl.volume / targetVolume)) : 0.25;

      let instantBeat = 0.2;
      let instantVolume = 0.2;
      let liveSignal = false;

      if (playing && analyserConnected && analyser && freqData) {
        try {
          analyser.getByteFrequencyData(freqData);
          let lowSum = 0;
          let midSum = 0;
          const lowEnd = Math.min(10, freqData.length);
          const midEnd = Math.min(44, freqData.length);

          for (let i = 0; i < lowEnd; i++) lowSum += freqData[i];
          for (let i = lowEnd; i < midEnd; i++) midSum += freqData[i];

          const lowAvg = lowSum / Math.max(1, lowEnd * 255);
          const midAvg = midSum / Math.max(1, (midEnd - lowEnd) * 255);

          let rms = 0;
          if (timeDomainData) {
            analyser.getByteTimeDomainData(timeDomainData);
            let sq = 0;
            for (let j = 0; j < timeDomainData.length; j++) {
              const s = (timeDomainData[j] - 128) / 128;
              sq += s * s;
            }
            rms = Math.sqrt(sq / timeDomainData.length);
          }

          instantVolume = Math.min(1.4, rms * 3.2 + midAvg * 0.85 + lowAvg * 0.55);
          const delta = Math.max(0, instantVolume - prevVolume) * 2.5;
          instantBeat = Math.min(1.55, lowAvg * 1.95 + delta + rms * 1.2);
          prevVolume = instantVolume;
          if (instantVolume > 0.025 || instantBeat > 0.025) liveSignal = true;
        } catch (e) {
          liveSignal = false;
        }
      }

      if (!playing) {
        instantBeat = 0.16;
        instantVolume = 0.16;
      } else if (!liveSignal) {
        const beatHit = Math.pow(Math.max(0, Math.sin(t * 2.5)), 2.4);
        const volSwell = 0.22 + 0.78 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.3), 1.5);
        const quietDip = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.cos(t * 0.75), 2.2);
        instantVolume = Math.min(1.35, volSwell * quietDip * 1.22 * volFactor);
        instantBeat = Math.min(1.5, (instantVolume * 0.65 + beatHit * 0.88) * volFactor);
      }

      const beatLerp = instantBeat > beatEnvelope ? 0.28 : 0.11;
      const volLerp = instantVolume > volumeEnvelope ? 0.24 : 0.1;
      beatEnvelope += (instantBeat - beatEnvelope) * beatLerp;
      volumeEnvelope += (instantVolume - volumeEnvelope) * volLerp;

      const combined = beatEnvelope * 0.56 + volumeEnvelope * 0.44;
      const speed = playing ? Math.max(0.52, Math.min(3.1, 0.52 + combined * 1.92)) : 0.45;

      return { speed, beat: beatEnvelope, volume: volumeEnvelope, combined, isPlaying: playing };
    }

    return { start, stop, unlockIfPending, getBeatAndVolumeState };
  })();

  ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
    window.addEventListener(
      evt,
      () => {
        whoamiPiano.unlockIfPending();
        journeyAudio.unlockIfPending();
      },
      { passive: true }
    );
  });

  // ========================================================================
  // 1. MAIN COSMIC SPACE, AQUATIC OCEAN FISH & CONSTELLATION (#live-bg)
  // ========================================================================
  const canvas = document.getElementById("live-bg");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let deepStars = [];
  let constellationNodes = [];
  let comets = [];
  let aquaticFish = [];
  let acousticWaves = [];
  let tapRipples = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createComet(randomStart) {
    const w = canvas ? canvas.width : window.innerWidth;
    const h = canvas ? canvas.height : window.innerHeight;
    const angle = (Math.PI / 180) * (24 + Math.random() * 14);
    const speed = 4.0 + Math.random() * 4.2;
    return {
      x: randomStart ? Math.random() * w : -120 - Math.random() * 240,
      y: randomStart ? Math.random() * h * 0.85 : Math.random() * h * 0.65 - 80,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      tailLen: 95 + Math.random() * 115,
      size: 1.8 + Math.random() * 1.4,
      alpha: 0.72 + Math.random() * 0.28,
      isSecondary: Math.random() > 0.65,
    };
  }

  function createAquaticFish(randomX) {
    const w = canvas ? canvas.width : window.innerWidth;
    const h = canvas ? canvas.height : window.innerHeight;
    const dir = Math.random() > 0.35 ? 1 : -1;
    const variant = Math.floor(Math.random() * 3);
    const scale = 0.72 + Math.random() * 0.78;
    const baseSpeed = (0.75 + Math.random() * 1.15) * (variant === 0 ? 1.2 : 0.92);

    return {
      x: randomX
        ? Math.random() * w
        : dir === 1
        ? -75 - Math.random() * 140
        : w + 75 + Math.random() * 140,
      y: h * (0.1 + Math.random() * 0.82),
      vx: dir * baseSpeed,
      dir,
      variant,
      scale,
      tailPhase: Math.random() * Math.PI * 2,
      tailSpeed: 0.085 + Math.random() * 0.055,
      wavePhase: Math.random() * Math.PI * 2,
      alpha: 0.36 + Math.random() * 0.34,
      tone: Math.floor(Math.random() * 3),
    };
  }

  function initCosmicScene() {
    if (!canvas) return;
    const area = canvas.width * canvas.height;
    const starCount = Math.min(80, Math.floor(area / 14500));
    deepStars = Array.from({ length: starCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.45 + 0.35,
      baseAlpha: Math.random() * 0.65 + 0.2,
      twinkleSpeed: 0.015 + Math.random() * 0.03,
      twinklePhase: Math.random() * Math.PI * 2,
      driftX: (Math.random() - 0.5) * 0.08,
      driftY: -0.05 - Math.random() * 0.08,
    }));

    const nodeCount = Math.min(28, Math.floor(area / 36000));
    constellationNodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34 - 0.06,
      radius: Math.random() * 1.7 + 0.7,
      alpha: Math.random() * 0.45 + 0.22,
    }));

    comets = Array.from({ length: 5 }, (_, idx) => createComet(idx < 2));

    const fishCount = Math.min(11, Math.max(6, Math.floor(area / 115000)));
    aquaticFish = Array.from({ length: fishCount }, () => createAquaticFish(true));
    acousticWaves = [];
  }

  function drawSingleAquaticFish(f, dt) {
    if (!ctx) return;
    f.tailPhase += f.tailSpeed * dt;
    f.wavePhase += 0.024 * dt;
    const swimOffsetY = Math.sin(f.wavePhase) * 8.5;
    const wag = Math.sin(f.tailPhase) * 0.34;
    const s = f.scale;

    const fillRgb = f.tone === 0 ? "45, 212, 191" : f.tone === 1 ? "56, 189, 248" : "125, 211, 252";

    ctx.save();
    ctx.translate(f.x, f.y + swimOffsetY);
    if (f.dir === -1) ctx.scale(-1, 1);
    ctx.scale(s, s);

    ctx.strokeStyle = `rgba(${fillRgb}, ${(f.alpha * 0.32).toFixed(3)})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(22, 0, 14 + ((f.tailPhase * 2.5) % 8), -0.45, 0.45);
    ctx.stroke();

    ctx.save();
    ctx.translate(-16, 0);
    ctx.rotate(wag);
    ctx.fillStyle = `rgba(${fillRgb}, ${(f.alpha * 0.85).toFixed(3)})`;
    ctx.beginPath();
    if (f.variant === 0) {
      ctx.moveTo(0, 0); ctx.lineTo(-14, -9); ctx.lineTo(-8, 0); ctx.lineTo(-14, 9);
    } else if (f.variant === 1) {
      ctx.moveTo(0, 0); ctx.quadraticCurveTo(-12, -11, -15, -7); ctx.quadraticCurveTo(-11, 0, -15, 7); ctx.quadraticCurveTo(-12, 11, 0, 0);
    } else {
      ctx.moveTo(0, 0); ctx.lineTo(-16, -6); ctx.lineTo(-12, 1); ctx.lineTo(-16, 7);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = `rgba(${fillRgb}, ${f.alpha.toFixed(3)})`;
    ctx.beginPath();
    if (f.variant === 0) {
      ctx.moveTo(20, 0); ctx.quadraticCurveTo(4, -7.5, -16, 0); ctx.quadraticCurveTo(4, 7.5, 20, 0);
    } else if (f.variant === 1) {
      ctx.moveTo(18, 0); ctx.bezierCurveTo(10, -10.5, -6, -9.5, -16, 0); ctx.bezierCurveTo(-6, 9.5, 10, 10.5, 18, 0);
    } else {
      ctx.moveTo(16, 0); ctx.quadraticCurveTo(2, -12, -15, 0); ctx.quadraticCurveTo(2, 12, 16, 0);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = `rgba(${fillRgb}, ${(f.alpha * 0.65).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(2, -6); ctx.lineTo(-5, -13); ctx.lineTo(-9, -5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = `rgba(240, 253, 250, ${(Math.min(1, f.alpha + 0.25)).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(11.5, -2.2, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  if (canvas && ctx) {
    resizeCanvas();
    initCosmicScene();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initCosmicScene();
      if (currentView === "whoami") startWhoamiInspiringBeatFx();
      if (currentView === "authordesk") {
        startAuthorDeskFx();
        updateAuthorDeskScrollBooks();
      }
      if (currentView === "journey") {
        startJourneyMovieFx();
        startJourneyPopperLoop();
      }
      if (currentView === "spotlight" || currentView === "retailking") startSpotlightDotsFx();
      if (currentView === "explore") updateExploreHorizonScroll(false);
    });
  }

  window.addEventListener(
    "pointerdown",
    (e) => {
      if (
        body.classList.contains("no-cosmic-comets") ||
        body.classList.contains("whoami-clean-outer") ||
        body.classList.contains("journey-clean-outer")
      ) return;

      if (body.classList.contains("solaris-theme")) {
        acousticWaves.push({ x: e.clientX, y: e.clientY, radius: 8, alpha: 0.7 });
        const f = createAquaticFish(false);
        f.y = Math.max(40, Math.min((canvas ? canvas.height : 700) - 40, e.clientY));
        aquaticFish.push(f);
        if (aquaticFish.length > 14) aquaticFish.shift();
        return;
      }

      tapRipples.push({ x: e.clientX, y: e.clientY, radius: 6, alpha: 0.72 });
      const c = createComet(false);
      c.y = Math.max(-40, e.clientY - 160);
      comets.push(c);
      if (comets.length > 7) comets.shift();
    },
    { passive: true }
  );

  function renderCosmicBackground(dtScale) {
    if (!canvas || !ctx) return;

    if (
      body.classList.contains("no-cosmic-comets") ||
      body.classList.contains("whoami-clean-outer") ||
      body.classList.contains("journey-clean-outer")
    ) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isAquatic = body.classList.contains("solaris-theme");

    if (isAquatic) {
      for (let i = 0; i < deepStars.length; i++) {
        const s = deepStars[i];
        s.x += s.driftX * 0.7 * dtScale;
        s.y -= (0.14 + s.radius * 0.06) * dtScale;
        s.twinklePhase += s.twinkleSpeed * dtScale;
        if (s.y < -8) { s.y = canvas.height + 8; s.x = Math.random() * canvas.width; }
        if (s.x < 0) s.x = canvas.width;
        if (s.x > canvas.width) s.x = 0;
        const alpha = s.baseAlpha * 0.65 * (0.55 + 0.45 * Math.sin(s.twinklePhase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * 1.15, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(153, 246, 228, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      for (let i = 0; i < aquaticFish.length; i++) {
        const f = aquaticFish[i];
        f.x += f.vx * dtScale;
        drawSingleAquaticFish(f, dtScale);
        if (f.dir === 1 && f.x > canvas.width + 110) aquaticFish[i] = createAquaticFish(false);
        else if (f.dir === -1 && f.x < -110) aquaticFish[i] = createAquaticFish(false);
      }

      for (let i = acousticWaves.length - 1; i >= 0; i--) {
        const wv = acousticWaves[i];
        wv.radius += 2.6 * dtScale;
        wv.alpha *= Math.pow(0.94, dtScale);
        if (wv.alpha < 0.02) { acousticWaves.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(wv.x, wv.y, wv.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(45, 212, 191, ${wv.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
      return;
    }

    const starRgb = "255, 255, 255";
    const primaryRgb = "56, 189, 248";
    const secondaryRgb = "129, 140, 248";

    warpBoost += (1 - warpBoost) * Math.min(1, 0.045 * dtScale);
    const step = warpBoost * dtScale;

    for (let i = 0; i < deepStars.length; i++) {
      const s = deepStars[i];
      s.x += s.driftX * step;
      s.y += s.driftY * step;
      s.twinklePhase += s.twinkleSpeed * dtScale;
      if (s.y < 0) s.y = canvas.height;
      if (s.x < 0) s.x = canvas.width;
      if (s.x > canvas.width) s.x = 0;
      const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(s.twinklePhase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${starRgb}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    for (let i = 0; i < constellationNodes.length; i++) {
      const p = constellationNodes[i];
      p.x += p.vx * step;
      p.y += p.vy * step;
      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${primaryRgb}, ${p.alpha})`;
      ctx.fill();
    }

    for (let i = 0; i < comets.length; i++) {
      const c = comets[i];
      c.x += c.vx * step;
      c.y += c.vy * step;
      const speedMag = Math.hypot(c.vx, c.vy) || 1;
      const tailX = c.x - (c.vx / speedMag) * c.tailLen * (0.85 + warpBoost * 0.22);
      const tailY = c.y - (c.vy / speedMag) * c.tailLen * (0.85 + warpBoost * 0.22);
      const coreRgb = c.isSecondary ? secondaryRgb : primaryRgb;

      const tailGrad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
      tailGrad.addColorStop(0, `rgba(${starRgb}, ${c.alpha})`);
      tailGrad.addColorStop(0.28, `rgba(${coreRgb}, ${(c.alpha * 0.72).toFixed(3)})`);
      tailGrad.addColorStop(1, `rgba(${coreRgb}, 0)`);

      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = tailGrad;
      ctx.lineWidth = c.size * 1.35;
      ctx.lineCap = "round";
      ctx.stroke();

      const headHalo = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.size * 5.2);
      headHalo.addColorStop(0, `rgba(${starRgb}, ${c.alpha})`);
      headHalo.addColorStop(0.45, `rgba(${coreRgb}, ${(c.alpha * 0.45).toFixed(3)})`);
      headHalo.addColorStop(1, `rgba(${coreRgb}, 0)`);

      ctx.beginPath();
      ctx.arc(c.x, c.y, c.size * 5.2, 0, Math.PI * 2);
      ctx.fillStyle = headHalo;
      ctx.fill();

      if (c.x - c.tailLen > canvas.width || c.y - c.tailLen > canvas.height) comets[i] = createComet(false);
    }

    for (let i = tapRipples.length - 1; i >= 0; i--) {
      const r = tapRipples[i];
      r.radius += 4 * dtScale;
      r.alpha *= Math.pow(0.93, dtScale);
      if (r.alpha < 0.02) { tapRipples.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${primaryRgb}, ${r.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  }

  // ========================================================================
  // 2A. WHO AM I? — INSPIRING RISING PARTICLES SYNCED TO BEAT & VOL
  // ========================================================================
  function stopWhoamiInspiringBeatFx() {
    if (whoamiAnimId) {
      cancelAnimationFrame(whoamiAnimId);
      whoamiAnimId = null;
    }
  }

  function startWhoamiInspiringBeatFx() {
    stopWhoamiInspiringBeatFx();
    const whoamiPanel = VIEWS.whoami;
    if (!whoamiCanvas || !whoamiCtx || !whoamiPanel) return;

    const rect = whoamiPanel.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(420, Math.floor(rect.height));
    whoamiCanvas.width = w;
    whoamiCanvas.height = h;

    const motes = Array.from({ length: 32 }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      radius: 0.9 + Math.random() * 1.2,
      baseVy: -(0.34 + Math.random() * 0.42),
      swayAmp: 4 + Math.random() * 9,
      swayFreq: 0.013 + Math.random() * 0.016,
      phase: Math.random() * Math.PI * 2,
      colorIndex: idx % 3,
      sensitivity: 0.55 + (idx % 4) * 0.24,
      baseAlpha: 0.46 + Math.random() * 0.4,
    }));

    function drawInspiringBeatMotion() {
      if (currentView !== "whoami") return;
      whoamiCtx.clearRect(0, 0, whoamiCanvas.width, whoamiCanvas.height);

      const cw = whoamiCanvas.width;
      const ch = whoamiCanvas.height;
      const state = whoamiPiano.getBeatAndVolumeState();
      const spd = state.speed;
      const isAquatic = body.classList.contains("solaris-theme");

      const themeColors = isAquatic
        ? ["45, 212, 191", "56, 189, 248", "204, 251, 241"]
        : ["56, 189, 248", "129, 140, 248", "224, 242, 254"];

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.phase += m.swayFreq * (0.65 + spd * 0.65);
        m.y += m.baseVy * spd * (0.72 + state.beat * 0.42 * m.sensitivity);
        if (m.y < -14) { m.y = ch + 8 + Math.random() * 14; m.x = Math.random() * cw; }

        const drawX = m.x + Math.sin(m.phase) * m.swayAmp * (0.55 + state.combined * 0.72);
        const progressUp = Math.max(0, Math.min(1, 1 - m.y / ch));
        const edgeFade = Math.min(1, progressUp / 0.12) * Math.max(0, Math.min(1, (1 - progressUp) / 0.16));
        const alpha = Math.min(0.95, m.baseAlpha * edgeFade * (0.68 + state.combined * 0.55));
        if (alpha <= 0.02) continue;

        const rgb = themeColors[m.colorIndex];
        const trailLen = (3.5 + state.combined * 8.5) * Math.min(1.85, spd * 0.85);
        const trailGrad = whoamiCtx.createLinearGradient(drawX, m.y + trailLen, drawX, m.y);
        trailGrad.addColorStop(0, `rgba(${rgb}, 0)`);
        trailGrad.addColorStop(1, `rgba(${rgb}, ${(alpha * 0.68).toFixed(3)})`);

        whoamiCtx.beginPath();
        whoamiCtx.moveTo(drawX, m.y + trailLen);
        whoamiCtx.lineTo(drawX, m.y);
        whoamiCtx.strokeStyle = trailGrad;
        whoamiCtx.lineWidth = Math.max(0.75, m.radius * 0.72);
        whoamiCtx.lineCap = "round";
        whoamiCtx.stroke();

        whoamiCtx.beginPath();
        whoamiCtx.arc(drawX, m.y, m.radius * (0.85 + state.volume * 0.25), 0, Math.PI * 2);
        whoamiCtx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        whoamiCtx.fill();
      }
      whoamiAnimId = requestAnimationFrame(drawInspiringBeatMotion);
    }
    whoamiAnimId = requestAnimationFrame(drawInspiringBeatMotion);
  }

  // ========================================================================
  // 2A-2. AUTHOR DESK — THEME DUST FX & CLOSED-FIRST SCROLL 3D BOOKS
  // ========================================================================
  function stopAuthorDeskFx() {
    if (authorDeskAnimId) {
      cancelAnimationFrame(authorDeskAnimId);
      authorDeskAnimId = null;
    }
  }

  function startAuthorDeskFx() {
    stopAuthorDeskFx();
    const panel = VIEWS.authordesk;
    if (!authorDeskCanvas || !authorDeskCtx || !panel) return;

    const rect = panel.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(480, Math.floor(rect.height));
    authorDeskCanvas.width = w;
    authorDeskCanvas.height = h;

    const sparks = Array.from({ length: 36 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 1.9,
      vy: -(0.22 + Math.random() * 0.48),
      vx: (Math.random() - 0.5) * 0.28,
      phase: Math.random() * Math.PI * 2,
      speed: 0.018 + Math.random() * 0.025,
    }));

    function drawAuthorDeskSparks() {
      if (currentView !== "authordesk") return;
      authorDeskCtx.clearRect(0, 0, authorDeskCanvas.width, authorDeskCanvas.height);

      const isAquatic = body.classList.contains("solaris-theme");
      const rgb = isAquatic ? "45, 212, 191" : "56, 189, 248";

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.x += s.vx + Math.sin(s.phase) * 0.16;
        s.y += s.vy;
        s.phase += s.speed;

        if (s.y < -12) {
          s.y = authorDeskCanvas.height + 10;
          s.x = Math.random() * authorDeskCanvas.width;
        }
        if (s.x < -12) s.x = authorDeskCanvas.width + 12;
        if (s.x > authorDeskCanvas.width + 12) s.x = -12;

        const alpha = 0.22 + 0.58 * (0.5 + 0.5 * Math.sin(s.phase));
        authorDeskCtx.beginPath();
        authorDeskCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        authorDeskCtx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        authorDeskCtx.fill();
      }
      authorDeskAnimId = requestAnimationFrame(drawAuthorDeskSparks);
    }
    authorDeskAnimId = requestAnimationFrame(drawAuthorDeskSparks);
  }

  function updateAuthorDeskScrollBooks() {
    if (currentView !== "authordesk" || !VIEWS.authordesk) return;
    const chapters = Array.from(VIEWS.authordesk.querySelectorAll("[data-scroll-book]"));
    const vh = window.innerHeight || 800;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    chapters.forEach((chapter) => {
      if (scrollY < 28) {
        chapter.style.setProperty("--book-progress", "0");
        chapter.classList.remove("is-reading");
        return;
      }

      const rect = chapter.getBoundingClientRect();
      const enterPoint = vh * 0.78;
      const exitPoint = vh * 0.16;
      const total = Math.max(1, enterPoint - exitPoint);
      const raw = (enterPoint - rect.top) / total;
      const clamped = Math.max(0, Math.min(1, raw));

      // Starts closed (0), opens smoothly into center, turns pages, then closes as it exits
      const openCurve = clamped <= 0.56 ? clamped / 0.56 : Math.max(0, (1 - clamped) / 0.44);
      const eased = openCurve * openCurve * (3 - 2 * openCurve);

      chapter.style.setProperty("--book-progress", eased.toFixed(3));
      chapter.classList.toggle("is-reading", eased > 0.26);
    });

    if (adProgressFill) {
      const panelRect = VIEWS.authordesk.getBoundingClientRect();
      const scrollable = Math.max(1, panelRect.height - vh);
      const scrolled = Math.max(0, Math.min(scrollable, -panelRect.top));
      const pct = (scrolled / scrollable) * 100;
      adProgressFill.style.width = `${pct.toFixed(1)}%`;
    }
  }

  // ========================================================================
  // 2B. JOURNEY MOVIE FLOAT STAGE — LIVE CANVAS & CONTINUOUS POPPER LOOP
  // ========================================================================
  function stopJourneyMovieFx() {
    if (jrnMovieAnimId) {
      cancelAnimationFrame(jrnMovieAnimId);
      jrnMovieAnimId = null;
    }
    if (jrnPopperAnimId) {
      cancelAnimationFrame(jrnPopperAnimId);
      jrnPopperAnimId = null;
    }
  }

  function startJourneyMovieFx() {
    if (jrnMovieAnimId) cancelAnimationFrame(jrnMovieAnimId);
    const panel = VIEWS.journey;
    if (!jrnMovieCanvas || !jrnMovieCtx || !panel) return;

    const rect = panel.getBoundingClientRect();
    jrnMovieCanvas.width = Math.max(260, Math.floor(rect.width));
    jrnMovieCanvas.height = Math.max(420, Math.floor(rect.height));

    const orbs = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * jrnMovieCanvas.width,
      y: Math.random() * jrnMovieCanvas.height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.5 + (i % 3) * 0.9,
    }));

    function drawMovieFx() {
      if (currentView !== "journey") return;
      jrnMovieCtx.clearRect(0, 0, jrnMovieCanvas.width, jrnMovieCanvas.height);

      const isAquatic = body.classList.contains("solaris-theme");
      const c1 = isAquatic ? "45, 212, 191" : "56, 189, 248";
      const c2 = isAquatic ? "56, 189, 248" : "129, 140, 248";

      for (let i = 0; i < orbs.length; i++) {
        const a = orbs[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > jrnMovieCanvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > jrnMovieCanvas.height) a.vy *= -1;

        for (let j = i + 1; j < orbs.length; j++) {
          const b = orbs[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            jrnMovieCtx.strokeStyle = `rgba(${c2}, ${(0.16 * (1 - d / 130)).toFixed(3)})`;
            jrnMovieCtx.lineWidth = 0.85;
            jrnMovieCtx.beginPath();
            jrnMovieCtx.moveTo(a.x, a.y);
            jrnMovieCtx.lineTo(b.x, b.y);
            jrnMovieCtx.stroke();
          }
        }
        jrnMovieCtx.fillStyle = `rgba(${c1}, 0.6)`;
        jrnMovieCtx.beginPath();
        jrnMovieCtx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        jrnMovieCtx.fill();
      }
      jrnMovieAnimId = requestAnimationFrame(drawMovieFx);
    }
    jrnMovieAnimId = requestAnimationFrame(drawMovieFx);
  }

  function startJourneyPopperLoop() {
    if (jrnPopperAnimId) cancelAnimationFrame(jrnPopperAnimId);
    const panel = VIEWS.journey;
    if (!jrnPopperCanvas || !jrnPopperCtx || !panel) return;

    const rect = panel.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(420, Math.floor(rect.height));
    jrnPopperCanvas.width = w;
    jrnPopperCanvas.height = h;

    const isAquatic = body.classList.contains("solaris-theme");
    const palette = isAquatic
      ? ["#2dd4bf", "#38bdf8", "#ccfbf1", "#5eead4", "#7dd3fc"]
      : ["#38bdf8", "#818cf8", "#ffffff", "#e0f2fe", "#60a5fa"];

    const pieces = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      w: 5 + Math.random() * 5.5,
      h: 3 + Math.random() * 3.5,
      vy: 0.95 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.75,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.085,
      swayPhase: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 0.65 + Math.random() * 0.25,
    }));

    function drawPoppers() {
      if (currentView !== "journey") return;
      jrnPopperCtx.clearRect(0, 0, jrnPopperCanvas.width, jrnPopperCanvas.height);

      for (let i = 0; i < pieces.length; i++) {
        const p = pieces[i];
        p.swayPhase += 0.04;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.y > jrnPopperCanvas.height + 24) {
          p.y = -20 - Math.random() * 60;
          p.x = Math.random() * jrnPopperCanvas.width;
        }
        if (p.x < -20) p.x = jrnPopperCanvas.width + 16;
        if (p.x > jrnPopperCanvas.width + 20) p.x = -16;

        jrnPopperCtx.save();
        jrnPopperCtx.globalAlpha = p.alpha;
        jrnPopperCtx.translate(p.x, p.y);
        jrnPopperCtx.rotate(p.rot);
        jrnPopperCtx.fillStyle = p.color;
        jrnPopperCtx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
        jrnPopperCtx.restore();
      }

      jrnPopperAnimId = requestAnimationFrame(drawPoppers);
    }
    jrnPopperAnimId = requestAnimationFrame(drawPoppers);
  }

  document.querySelectorAll(".jrn-movie-frame").forEach((frame) => {
    frame.addEventListener("click", () => {
      const img = frame.querySelector("img");
      if (!img || !img.src || img.style.display === "none" || !lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      if (lightboxCaption) lightboxCaption.textContent = frame.dataset.caption || "";
      lightbox.hidden = false;
    });
  });

  // ========================================================================
  // 3. SPOTLIGHT & RETAIL KING LOCAL DOTS CANVAS
  // ========================================================================
  function stopSpotlightDotsFx() {
    if (spotAnimId) {
      cancelAnimationFrame(spotAnimId);
      spotAnimId = null;
    }
  }

  function startSpotlightDotsFx() {
    stopSpotlightDotsFx();
    const activePanel = currentView === "retailking" ? VIEWS.retailking : VIEWS.spotlight;
    const activeCanvas = currentView === "retailking" ? retailCanvas : spotCanvas;
    const activeCtx = currentView === "retailking" ? retailCtx : spotCtx;

    if (!activeCanvas || !activeCtx || !activePanel) return;

    const rect = activePanel.getBoundingClientRect();
    activeCanvas.width = Math.max(260, Math.floor(rect.width));
    activeCanvas.height = Math.max(420, Math.floor(rect.height));

    const isAquatic = body.classList.contains("solaris-theme");
    const dotRgb = isAquatic ? "45, 212, 191" : "56, 189, 248";

    spotDots = Array.from({ length: 28 }, () => ({
      x: Math.random() * activeCanvas.width,
      y: Math.random() * activeCanvas.height,
      r: 1.5 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -0.18 - Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.025,
    }));

    function drawDots() {
      if (currentView !== "spotlight" && currentView !== "retailking") return;
      activeCtx.clearRect(0, 0, activeCanvas.width, activeCanvas.height);
      for (let i = 0; i < spotDots.length; i++) {
        const d = spotDots[i];
        d.x += d.vx;
        d.y += d.vy;
        d.phase += d.speed;
        if (d.y < -10) d.y = activeCanvas.height + 10;
        if (d.x < -10) d.x = activeCanvas.width + 10;
        if (d.x > activeCanvas.width + 10) d.x = -10;
        const glowAlpha = 0.24 + 0.52 * (0.5 + 0.5 * Math.sin(d.phase));
        activeCtx.beginPath();
        activeCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        activeCtx.fillStyle = `rgba(${dotRgb}, ${glowAlpha.toFixed(3)})`;
        activeCtx.fill();
      }
      spotAnimId = requestAnimationFrame(drawDots);
    }
    spotAnimId = requestAnimationFrame(drawDots);
  }

  // ========================================================================
  // 4. EXPLORE-ONLY HORIZON-BEAM & ELASTIC DEPTH SCROLL TRANSITION
  // ========================================================================
  function teardownExploreHorizonScroll() {
    if (exploreRevealUnlockTimer) {
      clearTimeout(exploreRevealUnlockTimer);
      exploreRevealUnlockTimer = null;
    }
    explorePulseReady = false;
    activeBeamSet.clear();
    exploreScrollCards.forEach((el) => {
      el.classList.remove("is-beam-focused", "beam-dir-down", "beam-dir-up", "beam-sweep-down", "beam-sweep-up");
    });
    exploreScrollCards = [];
  }

  function triggerHorizonSweep(el, direction) {
    if (!el.classList.contains("explore-beam-card")) return;
    const sweepClass = direction === "down" ? "beam-sweep-down" : "beam-sweep-up";
    el.classList.remove("beam-sweep-down", "beam-sweep-up");
    void el.offsetWidth;
    el.classList.add(sweepClass);
    clearTimeout(el._horizonSweepTimer);
    el._horizonSweepTimer = setTimeout(() => {
      el.classList.remove("beam-sweep-down", "beam-sweep-up");
    }, 640);
  }

  function updateExploreHorizonScroll(allowPulse) {
    if (currentView !== "explore" || !VIEWS.explore) return;
    const vh = window.innerHeight || 800;
    const bandTop = vh * 0.16;
    const bandBottom = vh * 0.84;
    const dirClass = exploreScrollDir === "down" ? "beam-dir-down" : "beam-dir-up";

    for (let i = 0; i < exploreScrollCards.length; i++) {
      const el = exploreScrollCards[i];
      const rect = el.getBoundingClientRect();
      if (rect.height === 0) continue;

      const elemCenter = rect.top + rect.height * 0.5;
      const inBand = elemCenter >= bandTop && elemCenter <= bandBottom;

      el.classList.remove("beam-dir-down", "beam-dir-up");
      el.classList.add(dirClass);

      if (inBand) {
        if (!activeBeamSet.has(el)) {
          activeBeamSet.add(el);
          el.classList.add("is-beam-focused");
          if (allowPulse && explorePulseReady) triggerHorizonSweep(el, exploreScrollDir);
        }
      } else if (activeBeamSet.has(el)) {
        activeBeamSet.delete(el);
        el.classList.remove("is-beam-focused");
      }
    }
  }

  function initExploreHorizonScroll() {
    teardownExploreHorizonScroll();
    if (currentView !== "explore" || !VIEWS.explore) return;

    exploreScrollCards = Array.from(VIEWS.explore.querySelectorAll("[data-explore-scroll]"));
    exploreLastScrollY = window.scrollY || 0;
    exploreScrollDir = "down";
    explorePulseReady = false;

    updateExploreHorizonScroll(false);

    exploreRevealUnlockTimer = setTimeout(() => {
      if (currentView !== "explore") return;
      exploreScrollCards.forEach((el) => {
        if (el.classList.contains("reveal-item")) {
          el.dataset.wasReveal = "1";
          el.classList.remove("reveal-item");
        }
      });
      explorePulseReady = true;
    }, 1050);
  }

  function updateJourneyReadingRail() {
    if (currentView !== "journey" || !VIEWS.journey) return;
    const rail = VIEWS.journey.querySelector(".jrn-reading-rail");
    const story = VIEWS.journey.querySelector(".jrn-story-stage");
    if (!rail || !story) return;
    const rect = story.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const total = Math.max(1, rect.height - vh * 0.4);
    const done = Math.max(0, Math.min(total, vh * 0.5 - rect.top));
    rail.style.setProperty("--jrn-progress", `${((done / total) * 100).toFixed(1)}%`);
  }

  function handleWindowScroll() {
    markActivelyScrolling();
    if (currentView === "authordesk") {
      updateAuthorDeskScrollBooks();
      return;
    }
    if (currentView === "journey") {
      updateJourneyReadingRail();
      return;
    }
    if (currentView !== "explore") return;

    const currentY = window.scrollY || window.pageYOffset || 0;
    if (Math.abs(currentY - exploreLastScrollY) > 1) {
      exploreScrollDir = currentY > exploreLastScrollY ? "down" : "up";
      exploreLastScrollY = currentY;
    }

    if (!exploreScrollTicking) {
      exploreScrollTicking = true;
      requestAnimationFrame(() => {
        updateExploreHorizonScroll(true);
        exploreScrollTicking = false;
      });
    }
  }

  window.addEventListener("scroll", handleWindowScroll, { passive: true });
  window.addEventListener("touchmove", handleWindowScroll, { passive: true });

  // ========================================================================
  // 5. MENU DRAWER + NAVIGATION
  // ========================================================================
  let drawerCloseTimer = null;

  function openNavDrawer() {
    if (!navDrawer || !navDrawerBackdrop || !hamburgerBtn) return;
    if (drawerCloseTimer) { clearTimeout(drawerCloseTimer); drawerCloseTimer = null; }
    navDrawer.classList.remove("is-menu-backing");
    hamburgerBtn.classList.remove("is-menu-back-focus");

    navDrawerBackdrop.hidden = false;
    void navDrawerBackdrop.offsetWidth;
    navDrawerBackdrop.classList.add("is-open");

    navDrawer.classList.add("is-open");
    navDrawer.setAttribute("aria-hidden", "false");
    hamburgerBtn.setAttribute("aria-expanded", "true");
  }

  function backFromMenuToTrigger() {
    if (!navDrawer || !navDrawerBackdrop || !hamburgerBtn) return;
    if (!navDrawer.classList.contains("is-open") && navDrawerBackdrop.hidden) return;

    navDrawer.classList.add("is-menu-backing");
    navDrawer.classList.remove("is-open");
    navDrawerBackdrop.classList.remove("is-open");
    navDrawer.setAttribute("aria-hidden", "true");
    hamburgerBtn.setAttribute("aria-expanded", "false");

    hamburgerBtn.classList.remove("is-menu-back-focus");
    void hamburgerBtn.offsetWidth;
    hamburgerBtn.classList.add("is-menu-back-focus");

    if (drawerCloseTimer) clearTimeout(drawerCloseTimer);
    drawerCloseTimer = setTimeout(() => {
      navDrawer.classList.remove("is-menu-backing");
      hamburgerBtn.classList.remove("is-menu-back-focus");
      if (navDrawerBackdrop) navDrawerBackdrop.hidden = true;
      drawerCloseTimer = null;
    }, 450);
  }

  function hideMenuForNavigation() {
    if (!navDrawer || !navDrawerBackdrop || !hamburgerBtn) return;
    if (drawerCloseTimer) { clearTimeout(drawerCloseTimer); drawerCloseTimer = null; }
    navDrawer.classList.remove("is-open", "is-menu-backing");
    hamburgerBtn.classList.remove("is-menu-back-focus");
    navDrawerBackdrop.classList.remove("is-open");
    navDrawerBackdrop.hidden = true;
    navDrawer.setAttribute("aria-hidden", "true");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener("click", openNavDrawer);
  if (navDrawerClose) navDrawerClose.addEventListener("click", backFromMenuToTrigger);
  if (navDrawerBackdrop) navDrawerBackdrop.addEventListener("click", backFromMenuToTrigger);

  function clearTransitionTimers() {
    transitionTimers.forEach((id) => clearTimeout(id));
    transitionTimers = [];
  }

  function resetAllOverlays() {
    if (shutterStage) shutterStage.classList.remove("is-shuttering");
    if (journeyStage) journeyStage.classList.remove("is-journeying");
    if (authorDeskStage) authorDeskStage.classList.remove("is-unveiling");
    if (whoamiUnveilStage) whoamiUnveilStage.classList.remove("is-unveiling");
    if (flightStage) flightStage.classList.remove("is-flying");
    if (spotlightCelebStage) spotlightCelebStage.classList.remove("is-celebrating");
    if (cardBackVeil) cardBackVeil.classList.remove("is-back-rewinding");
    if (cardContainer) cardContainer.classList.remove("is-card-rewinding");
    if (mainEl) mainEl.classList.remove("is-card-shuttering");
  }

  function triggerPortalSweep(direction) {
    warpBoost = 3.8;
    if (!portalSweep) return;
    portalSweep.classList.remove("is-sweeping-forward", "is-sweeping-backward");
    void portalSweep.offsetWidth;
    portalSweep.classList.add(direction === "forward" ? "is-sweeping-forward" : "is-sweeping-backward");
  }

  function updateHeaderUI() {
    if (activePageLabel) activePageLabel.textContent = VIEW_TITLES[currentView] || "Home";
    if (activePageIcon) activePageIcon.innerHTML = VIEW_ICONS[currentView] || VIEW_ICONS.home;

    const drawerHighlight =
      currentView === "spotlight" || currentView === "retailking"
        ? "achievements"
        : currentView === "thailand" || currentView === "malaysia"
        ? "countries"
        : currentView;

    navDrawerItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("data-nav-target") === drawerHighlight);
    });

    if (smartBackBtn && smartBackLabel) {
      if (currentView === "home") {
        smartBackBtn.hidden = true;
      } else {
        smartBackBtn.hidden = false;
        const prevId = navStack.length ? navStack[navStack.length - 1] : "home";
        smartBackLabel.textContent = "Back";
        smartBackBtn.title = "Back to " + (VIEW_TITLES[prevId] || "Home");
      }
    }
  }

  function runFastTypewriterForPanel(panelEl) {
    if (typewriterInterval) { clearInterval(typewriterInterval); typewriterInterval = null; }
    if (!panelEl) return;
    const copyEl = panelEl.querySelector(".typewriter-copy");
    if (!copyEl) return;

    const fullText = copyEl.getAttribute("data-full-text") || "";
    copyEl.textContent = "";
    const textSpan = document.createElement("span");
    const cursorSpan = document.createElement("span");
    cursorSpan.className = "typewriter-cursor";
    copyEl.appendChild(textSpan);
    copyEl.appendChild(cursorSpan);

    let index = 0;
    typewriterInterval = setInterval(() => {
      textSpan.textContent += fullText.charAt(index);
      index += 1;
      if (index >= fullText.length) {
        clearInterval(typewriterInterval);
        typewriterInterval = null;
        cursorSpan.style.display = "none";
      }
    }, 13);
  }

  function activateView(targetId, enterClass) {
    if (!VIEWS[targetId]) return;
    stopSpotlightDotsFx();
    stopWhoamiInspiringBeatFx();
    stopAuthorDeskFx();
    stopJourneyMovieFx();
    teardownExploreHorizonScroll();

    // Audio routing: Journey.mp3 on Journey, Whoami_audio.mp3 on Who am I?
    if (targetId === "journey") {
      whoamiPiano.stop();
      journeyAudio.start();
    } else if (targetId === "whoami") {
      journeyAudio.stop();
      whoamiPiano.start();
    } else {
      whoamiPiano.stop();
      journeyAudio.stop();
    }

    if (typewriterInterval) { clearInterval(typewriterInterval); typewriterInterval = null; }

    const isSpotlightLike = targetId === "spotlight" || targetId === "retailking";
    body.classList.toggle("no-cosmic-comets", isSpotlightLike || targetId === "whoami" || targetId === "journey");
    body.classList.toggle("whoami-clean-outer", targetId === "whoami");
    body.classList.toggle("journey-clean-outer", targetId === "journey");

    Object.entries(VIEWS).forEach(([key, panel]) => {
      if (!panel) return;
      const isTarget = key === targetId;
      panel.classList.remove("active", "enter-from-shutter", "enter-from-journey", "enter-from-authordesk", "enter-from-whoami", "enter-from-back");
      panel.setAttribute("aria-hidden", String(!isTarget));

      if (isTarget) {
        panel.querySelectorAll("[data-was-reveal='1']").forEach((el) => el.classList.add("reveal-item"));
        void panel.offsetWidth;
        panel.classList.add("active");
        if (enterClass) panel.classList.add(enterClass);
      }
    });

    currentView = targetId;
    updateHeaderUI();
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (targetId === "explore") {
      requestAnimationFrame(() => initExploreHorizonScroll());
    } else if (targetId === "whoami") {
      setTimeout(startWhoamiInspiringBeatFx, 70);
    } else if (targetId === "authordesk") {
      VIEWS.authordesk.querySelectorAll("[data-scroll-book]").forEach((ch) => {
        ch.style.setProperty("--book-progress", "0");
        ch.classList.remove("is-reading");
      });
      setTimeout(() => {
        startAuthorDeskFx();
        updateAuthorDeskScrollBooks();
      }, 90);
    } else if (targetId === "journey") {
      setTimeout(() => {
        startJourneyMovieFx();
        startJourneyPopperLoop();
        updateJourneyReadingRail();
      }, 70);
    } else if (targetId === "spotlight") {
      const cardOneImg = document.querySelector('.photo-card[data-slot="0"] .achievement-img');
      if (cardOneImg && spotlightFeaturePhoto && cardOneImg.src) {
        spotlightFeaturePhoto.src = cardOneImg.src;
        spotlightFeaturePhoto.style.display = "block";
      }
      setTimeout(startSpotlightDotsFx, 70);
    } else if (targetId === "retailking") {
      const cardTwoImg = document.querySelector('.photo-card[data-slot="1"] .achievement-img');
      if (cardTwoImg && retailKingFeaturePhoto && cardTwoImg.src) {
        retailKingFeaturePhoto.src = cardTwoImg.src;
        retailKingFeaturePhoto.style.display = "block";
      }
      setTimeout(startSpotlightDotsFx, 70);
    } else if (targetId === "thailand" || targetId === "malaysia") {
      runFastTypewriterForPanel(VIEWS[targetId]);
    }
  }

  function navigateTo(targetId, options) {
    const opts = options || {};
    const transition = opts.transition || "standard";
    const pushHistory = opts.pushHistory !== false;
    const flightDest = opts.flightDest || "";

    hideMenuForNavigation();
    if (targetId === currentView) return;

    if (targetId === "journey") journeyAudio.start();
    if (targetId === "whoami") whoamiPiano.unlockIfPending();

    clearTransitionTimers();
    resetAllOverlays();

    if (pushHistory) {
      if (targetId === "home") navStack = [];
      else if (navStack[navStack.length - 1] !== currentView) navStack.push(currentView);
    }

    if (transition === "back") {
      if (cardBackVeil) { void cardBackVeil.offsetWidth; cardBackVeil.classList.add("is-back-rewinding"); }
      if (cardContainer) { void cardContainer.offsetWidth; cardContainer.classList.add("is-card-rewinding"); }
      transitionTimers.push(setTimeout(() => activateView(targetId, "enter-from-back"), 210));
      transitionTimers.push(setTimeout(resetAllOverlays, 760));
      return;
    }

    if (transition === "authordesk") {
      warpBoost = 4.2;
      if (authorDeskStage) { void authorDeskStage.offsetWidth; authorDeskStage.classList.add("is-unveiling"); }
      transitionTimers.push(setTimeout(() => activateView(targetId, "enter-from-authordesk"), 540));
      transitionTimers.push(setTimeout(resetAllOverlays, 1220));
      return;
    }

    if (transition === "journey") {
      warpBoost = 4.5;
      if (journeyStage) { void journeyStage.offsetWidth; journeyStage.classList.add("is-journeying"); }
      transitionTimers.push(setTimeout(() => activateView(targetId, "enter-from-journey"), 540));
      transitionTimers.push(setTimeout(resetAllOverlays, 1220));
      return;
    }

    if (transition === "shutter") {
      warpBoost = 5.2;
      if (mainEl) { void mainEl.offsetWidth; mainEl.classList.add("is-card-shuttering"); }
      if (shutterStage) { void shutterStage.offsetWidth; shutterStage.classList.add("is-shuttering"); }
      transitionTimers.push(setTimeout(() => activateView(targetId, "enter-from-shutter"), 580));
      transitionTimers.push(setTimeout(resetAllOverlays, 1270));
      return;
    }

    if (transition === "whoami") {
      warpBoost = 4.4;
      if (whoamiUnveilStage) { void whoamiUnveilStage.offsetWidth; whoamiUnveilStage.classList.add("is-unveiling"); }
      transitionTimers.push(setTimeout(() => activateView(targetId, "enter-from-whoami"), 560));
      transitionTimers.push(setTimeout(resetAllOverlays, 1270));
      return;
    }

    if (transition === "flight") {
      warpBoost = 4.8;
      if (flightDestTag && flightDest) flightDestTag.textContent = "FLYING → " + flightDest;
      if (flightStage) { void flightStage.offsetWidth; flightStage.classList.add("is-flying"); }
      transitionTimers.push(setTimeout(() => activateView(targetId, ""), 560));
      transitionTimers.push(setTimeout(resetAllOverlays, 1220));
      return;
    }

    if (transition === "spotlight") {
      if (spotlightCelebStage) { void spotlightCelebStage.offsetWidth; spotlightCelebStage.classList.add("is-celebrating"); }
      transitionTimers.push(setTimeout(() => activateView(targetId, ""), 520));
      transitionTimers.push(setTimeout(resetAllOverlays, 1120));
      return;
    }

    triggerPortalSweep(targetId === "home" ? "backward" : "forward");
    activateView(targetId, "");
  }

  function goBack() {
    if (currentView === "home") return;
    const previousView = navStack.length ? navStack.pop() : "home";
    navigateTo(previousView, { transition: "back", pushHistory: false });
  }

  navTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav-target");
      if (!target) return;
      const transition =
        target === "whoami"
          ? "whoami"
          : target === "journey"
          ? "journey"
          : target === "authordesk"
          ? "authordesk"
          : "standard";
      navigateTo(target, { transition, pushHistory: true });
    });
  });

  if (smartBackBtn) smartBackBtn.addEventListener("click", goBack);
  if (toKnowMoreBtn) toKnowMoreBtn.addEventListener("click", () => navigateTo("explore", { transition: "shutter", pushHistory: true }));

  countryTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const country = btn.getAttribute("data-open-country");
      if (!country) return;
      navigateTo(country, { transition: "flight", pushHistory: true, flightDest: country.toUpperCase() });
    });
  });

  spotlightTriggers.forEach((el) => el.addEventListener("click", () => navigateTo("spotlight", { transition: "spotlight", pushHistory: true })));
  retailKingTriggers.forEach((el) => el.addEventListener("click", () => navigateTo("retailking", { transition: "spotlight", pushHistory: true })));

  updateHeaderUI();

  // ========================================================================
  // 6. PROFILE PREVIEW, LIGHTBOX, DESKTOP TILT, THEME TOGGLE & MAIN LOOP
  // ========================================================================
  function bindLightboxToFrame(frameEl, imgEl, titleText) {
    if (!frameEl || !imgEl || !lightbox || !lightboxImg) return;
    frameEl.addEventListener("click", () => {
      if (imgEl.style.display === "none" || !imgEl.src) return;
      lightboxImg.src = imgEl.src;
      if (lightboxCaption) lightboxCaption.textContent = titleText || "";
      lightbox.hidden = false;
    });
  }

  if (profileInput && profileImg) {
    profileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        profileImg.src = ev.target.result;
        profileImg.style.display = "block";
        if (avatarFallback) avatarFallback.style.display = "none";
      };
      reader.readAsDataURL(file);
    });
  }

  document.querySelectorAll(".country-media-item").forEach((card) => {
    const imgEl = card.querySelector(".achievement-img");
    const frameEl = card.querySelector(".country-media-frame");
    const capEl = card.querySelector("figcaption");
    bindLightboxToFrame(frameEl, imgEl, capEl ? capEl.textContent : "");
  });

  function closeLightbox() { if (lightbox) lightbox.hidden = true; }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxX) lightboxX.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      else if (navDrawer && navDrawer.classList.contains("is-open")) backFromMenuToTrigger();
      else if (currentView !== "home") goBack();
    }
  });

  function handlePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;
    if (cardContainer && window.innerWidth > 680) {
      const rect = cardContainer.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      cardTilt.targetY = (relX - 0.5) * 4.2;
      cardTilt.targetX = (0.5 - relY) * 4.2;
      cardTilt.specX = relX * 100;
      cardTilt.specY = relY * 100;
    }
  }

  window.addEventListener("pointermove", (e) => handlePointer(e.clientX, e.clientY), { passive: true });
  document.addEventListener("mouseleave", () => {
    pointer.active = false;
    cardTilt.targetX = 0;
    cardTilt.targetY = 0;
  });

  function animateLoop(timestamp) {
    const dtScale = lastMainTimestamp ? Math.min(2.2, (timestamp - lastMainTimestamp) / 16.67) : 1;
    lastMainTimestamp = timestamp;
    renderCosmicBackground(dtScale);

    if (!isActivelyScrolling && cardContainer && window.innerWidth > 680) {
      const ease = Math.min(1, 0.08 * dtScale);
      cardTilt.currentX += (cardTilt.targetX - cardTilt.currentX) * ease;
      cardTilt.currentY += (cardTilt.targetY - cardTilt.currentY) * ease;
      cardContainer.style.setProperty("--tilt-x", `${cardTilt.currentX.toFixed(2)}deg`);
      cardContainer.style.setProperty("--tilt-y", `${cardTilt.currentY.toFixed(2)}deg`);
      cardContainer.style.setProperty("--spec-x", `${cardTilt.specX.toFixed(1)}%`);
      cardContainer.style.setProperty("--spec-y", `${cardTilt.specY.toFixed(1)}%`);
    }
    requestAnimationFrame(animateLoop);
  }

  requestAnimationFrame(animateLoop);

  try {
    localStorage.removeItem("ebm-theme");
    if (sessionStorage.getItem("ebm-solaris-mode") === "1") body.classList.add("solaris-theme");
  } catch (e) {}

  let themeSwitchTimer = null;

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const switchingToSolaris = !body.classList.contains("solaris-theme");

      if (themeSwitchTimer) clearTimeout(themeSwitchTimer);

      if (themeFadeVeil) {
        themeFadeVeil.classList.remove("is-fading");
        void themeFadeVeil.offsetWidth;
        themeFadeVeil.classList.add("is-fading");
      }

      themeSwitchTimer = setTimeout(() => {
        body.classList.toggle("solaris-theme", switchingToSolaris);
        if (switchingToSolaris && (!aquaticFish || !aquaticFish.length)) initCosmicScene();
        warpBoost = 1.6;

        try {
          sessionStorage.setItem("ebm-solaris-mode", switchingToSolaris ? "1" : "0");
        } catch (e) {}

        if (currentView === "whoami") startWhoamiInspiringBeatFx();
        else if (currentView === "authordesk") {
          startAuthorDeskFx();
          updateAuthorDeskScrollBooks();
        } else if (currentView === "journey") {
          startJourneyMovieFx();
          startJourneyPopperLoop();
        } else if (currentView === "spotlight" || currentView === "retailking") startSpotlightDotsFx();
      }, 190);

      setTimeout(() => {
        if (themeFadeVeil) themeFadeVeil.classList.remove("is-fading");
      }, 560);
    });
  }
});
