document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mainEl = document.getElementById("main");
  const cardContainer = document.getElementById("tilt-card");
  const portalSweep = document.getElementById("portal-sweep");
  const cardBackVeil = document.getElementById("card-back-veil");
  const themeFadeVeil = document.getElementById("theme-fade-veil");
  const xmasWishStage = document.getElementById("xmas-wish-stage");
  const xmasFireworksCanvas = document.getElementById("xmas-fireworks-canvas");
  const xmasFireworksCtx = xmasFireworksCanvas ? xmasFireworksCanvas.getContext("2d") : null;

  // Transition Overlays
  const shutterStage = document.getElementById("shutter-transition-stage");
  const journeyStage = document.getElementById("journey-transition-stage");
  const whoamiUnveilStage = document.getElementById("whoami-unveil-stage");
  const flightStage = document.getElementById("flight-transition-stage");
  const flightDestTag = document.getElementById("flight-dest-tag");
  const spotlightCelebStage = document.getElementById("spotlight-celeb-stage");

  // Flat View Registry
  const VIEWS = {
    home: document.getElementById("home-view"),
    explore: document.getElementById("explore-view"),
    whoami: document.getElementById("whoami-view"),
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
    achievements: "Achievements",
    journey: "Journey",
    spotlight: "Media Spotlight",
    retailking: "The Retail King",
    countries: "Countries Visit",
    thailand: "Thailand",
    malaysia: "Malaysia",
    connect: "Connect Me",
  };

  const VIEW_ICONS = {
    home: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" /></svg>',
    explore: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>',
    whoami: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" /></svg>',
    achievements: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8" /><path d="M12 17v4" /><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4v2a3 3 0 0 0 3 3" /><path d="M17 6h3v2a3 3 0 0 1-3 3" /></svg>',
    journey: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 18v3" /><circle cx="9" cy="10" r="1.5" /><path d="m21 15-5-5-6 6" /></svg>',
    spotlight: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>',
    retailking: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8" /><path d="M12 17v4" /><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4v2a3 3 0 0 0 3 3" /><path d="M17 6h3v2a3 3 0 0 1-3 3" /></svg>',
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
  // 00. CHRISTMAS SKY CRACKERS (8 PATTERNS) + SANTA SLEIGH (AUTO-EXPIRE)
  //     Expires Dec 26, 2026 00:00:00 IST (Tonight 12:00 AM IST)
  // ========================================================================
  const XMAS_EXPIRY_MS = Date.parse("2026-12-26T00:00:00+05:30");
  let xmasExpiryTimer = null;
  let xmasLaunchTimer = null;
  let xmasAnimId = null;
  let xmasRockets = [];
  let xmasSparks = [];

  const XMAS_PALETTES = [
    ["#ff4d6d", "#ffb703", "#ffffff"],
    ["#38bdf8", "#818cf8", "#e0f2fe"],
    ["#2dd4bf", "#facc15", "#ffffff"],
    ["#f97316", "#f43f5e", "#fde047"],
    ["#a855f7", "#38bdf8", "#ffffff"],
    ["#22c55e", "#ef4444", "#fef08a"],
  ];

  const XMAS_PATTERNS = [
    "chrysanthemum",
    "peony",
    "willow",
    "doubleRing",
    "crossette",
    "palmTree",
    "strobeCrackle",
    "spiralComet",
  ];

  function stopXmasFireworks() {
    if (xmasLaunchTimer) {
      clearInterval(xmasLaunchTimer);
      xmasLaunchTimer = null;
    }
    if (xmasAnimId) {
      cancelAnimationFrame(xmasAnimId);
      xmasAnimId = null;
    }
    xmasRockets = [];
    xmasSparks = [];
    if (xmasFireworksCanvas) {
      xmasFireworksCanvas.hidden = true;
      xmasFireworksCanvas.setAttribute("aria-hidden", "true");
    }
    if (xmasFireworksCtx && xmasFireworksCanvas) {
      xmasFireworksCtx.clearRect(0, 0, xmasFireworksCanvas.width, xmasFireworksCanvas.height);
    }
  }

  function hideXmasWish() {
    if (xmasWishStage) {
      xmasWishStage.hidden = true;
      xmasWishStage.setAttribute("aria-hidden", "true");
    }
    stopXmasFireworks();
  }

  function spawnSpark(x, y, vx, vy, color, opts = {}) {
    xmasSparks.push({
      x,
      y,
      vx,
      vy,
      color,
      alpha: 1,
      decay: opts.decay || 0.014 + Math.random() * 0.01,
      gravity: opts.gravity ?? 0.055,
      drag: opts.drag ?? 0.985,
      size: opts.size || 2.1,
      strobe: Boolean(opts.strobe),
      splitOnHalf: Boolean(opts.splitOnHalf),
      splitDone: false,
      trail: [],
    });
  }

  function explodeCracker(rocket) {
    const palette = XMAS_PALETTES[Math.floor(Math.random() * XMAS_PALETTES.length)];
    const color = palette[0];
    const altColor = palette[1];
    const accent = palette[2];
    const pattern = rocket.pattern;

    if (pattern === "chrysanthemum") {
      const count = 46;
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count;
        const spd = 2.6 + Math.random() * 2.4;
        spawnSpark(rocket.x, rocket.y, Math.cos(a) * spd, Math.sin(a) * spd, i % 2 ? color : accent, { decay: 0.013, gravity: 0.045 });
      }
    } else if (pattern === "peony") {
      const count = 58;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 1.2 + Math.random() * 3.8;
        spawnSpark(rocket.x, rocket.y, Math.cos(a) * spd, Math.sin(a) * spd, color, { size: 2.8, decay: 0.015, gravity: 0.035 });
      }
    } else if (pattern === "willow") {
      const count = 52;
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count;
        const spd = 1.8 + Math.random() * 2.2;
        spawnSpark(rocket.x, rocket.y, Math.cos(a) * spd, Math.sin(a) * spd - 0.8, "#fde047", { decay: 0.0085, gravity: 0.095, drag: 0.965, size: 1.9 });
      }
    } else if (pattern === "doubleRing") {
      for (let ring = 0; ring < 2; ring++) {
        const count = ring === 0 ? 36 : 22;
        const spd = ring === 0 ? 4.2 : 2.1;
        const c = ring === 0 ? color : altColor;
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count;
          spawnSpark(rocket.x, rocket.y, Math.cos(a) * spd, Math.sin(a) * spd, c, { decay: 0.014, gravity: 0.03 });
        }
      }
    } else if (pattern === "crossette") {
      const arms = 12;
      for (let i = 0; i < arms; i++) {
        const a = (Math.PI * 2 * i) / arms;
        const spd = 3.5;
        spawnSpark(rocket.x, rocket.y, Math.cos(a) * spd, Math.sin(a) * spd, altColor, { size: 2.7, decay: 0.011, splitOnHalf: true });
      }
    } else if (pattern === "palmTree") {
      const fronds = 24;
      for (let i = 0; i < fronds; i++) {
        const a = -Math.PI * 0.92 + (Math.PI * 0.84 * i) / fronds;
        const spd = 3.6 + Math.random() * 1.9;
        spawnSpark(rocket.x, rocket.y, Math.cos(a) * spd, Math.sin(a) * spd, i % 3 === 0 ? "#fde047" : "#22c55e", { size: 2.5, decay: 0.012, gravity: 0.08 });
      }
    } else if (pattern === "strobeCrackle") {
      const count = 48;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 1.6 + Math.random() * 3.4;
        spawnSpark(rocket.x, rocket.y, Math.cos(a) * spd, Math.sin(a) * spd, accent, { strobe: true, decay: 0.016, size: 2.2 });
      }
    } else {
      const count = 44;
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count;
        const spd = 2.4 + (i % 5) * 0.55;
        spawnSpark(rocket.x, rocket.y, Math.cos(a) * spd, Math.sin(a) * spd, i % 2 ? "#38bdf8" : "#f43f5e", { drag: 0.992, decay: 0.012, gravity: 0.04 });
      }
    }
  }

  function launchCrackerRocket() {
    if (!xmasFireworksCanvas) return;
    const w = xmasFireworksCanvas.width;
    const h = xmasFireworksCanvas.height;
    const pattern = XMAS_PATTERNS[Math.floor(Math.random() * XMAS_PATTERNS.length)];
    const palette = XMAS_PALETTES[Math.floor(Math.random() * XMAS_PALETTES.length)];
    xmasRockets.push({
      x: w * (0.14 + Math.random() * 0.72),
      y: h + 12,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -(6.8 + Math.random() * 3.1),
      targetY: h * (0.16 + Math.random() * 0.32),
      color: palette[0],
      pattern,
    });
  }

  function startXmasFireworks() {
    stopXmasFireworks();
    if (!xmasFireworksCanvas || !xmasFireworksCtx) return;
    const resize = () => {
      xmasFireworksCanvas.width = window.innerWidth;
      xmasFireworksCanvas.height = window.innerHeight;
    };
    resize();
    xmasFireworksCanvas.hidden = false;
    xmasFireworksCanvas.setAttribute("aria-hidden", "false");
    window.addEventListener("resize", resize);

    for (let i = 0; i < 4; i++) setTimeout(launchCrackerRocket, i * 240);
    xmasLaunchTimer = setInterval(() => {
      if (Date.now() >= XMAS_EXPIRY_MS) {
        hideXmasWish();
        return;
      }
      launchCrackerRocket();
    }, 680);

    function drawFireworks() {
      if (Date.now() >= XMAS_EXPIRY_MS) {
        hideXmasWish();
        return;
      }
      xmasFireworksCtx.fillStyle = "rgba(3, 5, 12, 0.22)";
      xmasFireworksCtx.fillRect(0, 0, xmasFireworksCanvas.width, xmasFireworksCanvas.height);

      for (let i = xmasRockets.length - 1; i >= 0; i--) {
        const r = xmasRockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.08;
        xmasFireworksCtx.beginPath();
        xmasFireworksCtx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        xmasFireworksCtx.fillStyle = r.color;
        xmasFireworksCtx.fill();

        if (r.y <= r.targetY || r.vy >= 0) {
          explodeCracker(r);
          xmasRockets.splice(i, 1);
        }
      }

      for (let i = xmasSparks.length - 1; i >= 0; i--) {
        const s = xmasSparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 5) s.trail.shift();

        s.vx *= s.drag;
        s.vy = s.vy * s.drag + s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.splitOnHalf && !s.splitDone && s.alpha < 0.62) {
          s.splitDone = true;
          for (let k = 0; k < 5; k++) {
            const ang = (Math.PI * 2 * k) / 5;
            spawnSpark(s.x, s.y, Math.cos(ang) * 1.6, Math.sin(ang) * 1.6, "#ffffff", { decay: 0.03, size: 1.5, gravity: 0.03 });
          }
        }

        if (s.alpha <= 0) {
          xmasSparks.splice(i, 1);
          continue;
        }

        const flicker = s.strobe ? (Math.sin(performance.now() * 0.045 + i) > 0 ? 1 : 0.2) : 1;
        xmasFireworksCtx.save();
        xmasFireworksCtx.globalAlpha = Math.max(0, s.alpha * flicker);

        if (s.trail.length > 1) {
          xmasFireworksCtx.beginPath();
          xmasFireworksCtx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let t = 1; t < s.trail.length; t++) xmasFireworksCtx.lineTo(s.trail[t].x, s.trail[t].y);
          xmasFireworksCtx.strokeStyle = s.color;
          xmasFireworksCtx.lineWidth = s.size * 0.7;
          xmasFireworksCtx.stroke();
        }

        xmasFireworksCtx.beginPath();
        xmasFireworksCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        xmasFireworksCtx.fillStyle = s.color;
        xmasFireworksCtx.fill();
        xmasFireworksCtx.restore();
      }

      xmasAnimId = requestAnimationFrame(drawFireworks);
    }
    xmasAnimId = requestAnimationFrame(drawFireworks);
  }

  function initAutoExpiringXmasWish() {
    if (!xmasWishStage) return;
    const now = Date.now();
    if (Number.isNaN(XMAS_EXPIRY_MS) || now >= XMAS_EXPIRY_MS) {
      hideXmasWish();
      return;
    }

    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem("ebm-xmas-shown-v115") === "1";
    } catch (e) {}

    if (alreadyShown) {
      hideXmasWish();
    } else {
      xmasWishStage.hidden = false;
      xmasWishStage.setAttribute("aria-hidden", "false");
      try {
        sessionStorage.setItem("ebm-xmas-shown-v115", "1");
      } catch (e) {}
      startXmasFireworks();
      setTimeout(hideXmasWish, 4900);
    }

    const remaining = XMAS_EXPIRY_MS - now;
    if (remaining > 0 && remaining <= 2147483647) {
      xmasExpiryTimer = setTimeout(hideXmasWish, remaining);
    }
  }

  initAutoExpiringXmasWish();

  // ========================================================================
  // 00B. AUTH0 SPA SDK INTEGRATION (SAFE FALLBACK)
  // ========================================================================
  const AUTH0_CONFIG = {
    domain: "YOUR_AUTH0_DOMAIN.auth0.com",
    clientId: "YOUR_AUTH0_CLIENT_ID",
  };
  const auth0LoginBtn = document.getElementById("auth0-login-btn");
  const auth0LogoutBtn = document.getElementById("auth0-logout-btn");
  const auth0UserLabel = document.getElementById("auth0-user-label");
  let auth0Client = null;

  async function initAuth0() {
    if (!window.auth0 || !AUTH0_CONFIG.domain || AUTH0_CONFIG.domain.startsWith("YOUR_")) {
      return;
    }
    try {
      auth0Client = await window.auth0.createAuth0Client({
        domain: AUTH0_CONFIG.domain,
        clientId: AUTH0_CONFIG.clientId,
        authorizationParams: { redirect_uri: window.location.origin + window.location.pathname },
      });

      if (window.location.search.includes("code=") && window.location.search.includes("state=")) {
        await auth0Client.handleRedirectCallback();
        window.history.replaceState({}, document.title, window.location.pathname);
      }

      const isAuthenticated = await auth0Client.isAuthenticated();
      if (isAuthenticated) {
        const user = await auth0Client.getUser();
        if (auth0UserLabel) {
          auth0UserLabel.textContent = user?.email || user?.name || "Authenticated";
          auth0UserLabel.hidden = false;
        }
        if (auth0LoginBtn) auth0LoginBtn.hidden = true;
        if (auth0LogoutBtn) auth0LogoutBtn.hidden = false;
      }
    } catch (e) {}
  }

  initAuth0();

  if (auth0LoginBtn) {
    auth0LoginBtn.addEventListener("click", async () => {
      if (!auth0Client) return;
      await auth0Client.loginWithRedirect();
    });
  }

  if (auth0LogoutBtn) {
    auth0LogoutBtn.addEventListener("click", async () => {
      if (!auth0Client) return;
      await auth0Client.logout({
        logoutParams: { returnTo: window.location.origin + window.location.pathname },
      });
    });
  }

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
        const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        audioEl.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * eased));
        if (progress < 1) fadeRafId = requestAnimationFrame(step);
        else {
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
      try { audioEl.currentTime = 0; } catch (e) {}
      const p = audioEl.play();
      if (p && typeof p.then === "function") p.then(() => { if (shouldPlay && !isFadingOut) animateFade(0, targetVolume, fadeInMs); }).catch(() => {});
      else animateFade(0, targetVolume, fadeInMs);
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
        try { audioEl.currentTime = 0; } catch (e) {}
        isFadingOut = false;
        return;
      }
      animateFade(currentVol, 0, fadeOutMs, () => {
        if (!shouldPlay && audioEl) {
          audioEl.pause();
          audioEl.volume = 0;
          try { audioEl.currentTime = 0; } catch (e) {}
        }
        isFadingOut = false;
      });
    }

    function unlockIfPending() {
      if (shouldPlay && !isFadingOut && audioEl && audioEl.paused) {
        audioEl.play().then(() => { if (shouldPlay && !isFadingOut) animateFade(audioEl.volume, targetVolume, fadeInMs); }).catch(() => {});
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
      } catch (e) { analyserConnected = false; }
    }

    function cancelFade() { if (fadeRafId) { cancelAnimationFrame(fadeRafId); fadeRafId = null; } }
    function stopWatchdog() { if (watchdogTimer) { clearInterval(watchdogTimer); watchdogTimer = null; } }

    function animateFade(fromVol, toVol, durationMs, onComplete) {
      cancelFade();
      if (!audioEl) return;
      const startTime = performance.now();
      audioEl.volume = Math.max(0, Math.min(1, fromVol));
      function step(now) {
        if (!audioEl) return;
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        audioEl.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * eased));
        if (progress < 1) fadeRafId = requestAnimationFrame(step);
        else { fadeRafId = null; if (typeof onComplete === "function") onComplete(); }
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
        if (audioEl.ended) { try { audioEl.currentTime = 0; } catch (e) {} }
        audioEl.play().catch(() => {});
      }
    }

    function startWatchdog() {
      stopWatchdog();
      watchdogTimer = setInterval(() => { if (shouldPlay && !isFadingOut && currentView === "whoami" && audioEl) ensurePlaying(); }, 900);
    }

    function runFadeInFromZero() {
      if (!audioEl || !shouldPlay || isFadingOut) return;
      initBeatAnalyser();
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      audioEl.loop = true;
      audioEl.muted = false;
      audioEl.volume = 0;
      const p = audioEl.play();
      if (p && typeof p.then === "function") p.then(() => { if (shouldPlay && !isFadingOut) animateFade(0, targetVolume, fadeDurationMs); }).catch(() => {});
      else animateFade(0, targetVolume, fadeDurationMs);
    }

    function start() {
      if (shouldPlay && !isFadingOut && audioEl && !audioEl.paused) return;
      shouldPlay = true;
      isFadingOut = false;
      if (!audioEl) return;
      try { audioEl.currentTime = 0; } catch (e) {}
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
        audioEl.pause(); audioEl.volume = 0; try { audioEl.currentTime = 0; } catch (e) {} isFadingOut = false; return;
      }
      animateFade(currentVol, 0, 500, () => {
        if (!shouldPlay && audioEl) { audioEl.pause(); audioEl.volume = 0; try { audioEl.currentTime = 0; } catch (e) {} }
        isFadingOut = false;
      });
    }

    function unlockIfPending() {
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      if (shouldPlay && !isFadingOut && audioEl) { initBeatAnalyser(); ensurePlaying(); }
    }

    function getBeatAndVolumeState() {
      const playing = Boolean(audioEl && !audioEl.paused && !audioEl.ended);
      const t = audioEl ? audioEl.currentTime || 0 : 0;
      const volFactor = audioEl ? Math.max(0.15, Math.min(1, audioEl.volume / targetVolume)) : 0.25;
      let instantBeat = 0.2, instantVolume = 0.2, liveSignal = false;
      if (playing && analyserConnected && analyser && freqData) {
        try {
          analyser.getByteFrequencyData(freqData);
          let lowSum = 0, midSum = 0;
          for (let i = 0; i < Math.min(10, freqData.length); i++) lowSum += freqData[i];
          for (let i = 10; i < Math.min(44, freqData.length); i++) midSum += freqData[i];
          const lowAvg = lowSum / Math.max(1, 10 * 255);
          const midAvg = midSum / Math.max(1, 34 * 255);
          let rms = 0;
          if (timeDomainData) {
            analyser.getByteTimeDomainData(timeDomainData);
            let sq = 0;
            for (let j = 0; j < timeDomainData.length; j++) { const s = (timeDomainData[j] - 128) / 128; sq += s * s; }
            rms = Math.sqrt(sq / timeDomainData.length);
          }
          instantVolume = Math.min(1.4, rms * 3.2 + midAvg * 0.85 + lowAvg * 0.55);
          instantBeat = Math.min(1.55, lowAvg * 1.95 + Math.max(0, instantVolume - prevVolume) * 2.5 + rms * 1.2);
          prevVolume = instantVolume;
          if (instantVolume > 0.025 || instantBeat > 0.025) liveSignal = true;
        } catch (e) { liveSignal = false; }
      }
      if (!playing) { instantBeat = 0.16; instantVolume = 0.16; }
      else if (!liveSignal) {
        const beatHit = Math.pow(Math.max(0, Math.sin(t * 2.5)), 2.4);
        const volSwell = 0.22 + 0.78 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.3), 1.5);
        instantVolume = Math.min(1.35, volSwell * 1.22 * volFactor);
        instantBeat = Math.min(1.5, (instantVolume * 0.65 + beatHit * 0.88) * volFactor);
      }
      beatEnvelope += (instantBeat - beatEnvelope) * (instantBeat > beatEnvelope ? 0.28 : 0.11);
      volumeEnvelope += (instantVolume - volumeEnvelope) * (instantVolume > volumeEnvelope ? 0.24 : 0.1);
      const combined = beatEnvelope * 0.56 + volumeEnvelope * 0.44;
      return { speed: playing ? Math.max(0.52, Math.min(3.1, 0.52 + combined * 1.92)) : 0.45, beat: beatEnvelope, volume: volumeEnvelope, combined, isPlaying: playing };
    }

    return { start, stop, unlockIfPending, getBeatAndVolumeState };
  })();

  ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
    window.addEventListener(evt, () => { whoamiPiano.unlockIfPending(); journeyAudio.unlockIfPending(); }, { passive: true });
  });

  // ========================================================================
  // 1. MAIN COSMIC SPACE & AQUATIC FISH (#live-bg)
  // ========================================================================
  const canvas = document.getElementById("live-bg");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let deepStars = [], constellationNodes = [], comets = [], aquaticFish = [], acousticWaves = [], tapRipples = [];

  function resizeCanvas() { if (!canvas) return; canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  function createComet(randomStart) {
    const w = canvas ? canvas.width : window.innerWidth, h = canvas ? canvas.height : window.innerHeight;
    const angle = (Math.PI / 180) * (24 + Math.random() * 14), speed = 4.0 + Math.random() * 4.2;
    return { x: randomStart ? Math.random() * w : -120 - Math.random() * 240, y: randomStart ? Math.random() * h * 0.85 : Math.random() * h * 0.65 - 80, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, tailLen: 95 + Math.random() * 115, size: 1.8 + Math.random() * 1.4, alpha: 0.72 + Math.random() * 0.28, isSecondary: Math.random() > 0.65 };
  }
  function createAquaticFish(randomX) {
    const w = canvas ? canvas.width : window.innerWidth, h = canvas ? canvas.height : window.innerHeight;
    const dir = Math.random() > 0.35 ? 1 : -1, variant = Math.floor(Math.random() * 3), scale = 0.72 + Math.random() * 0.78;
    return { x: randomX ? Math.random() * w : dir === 1 ? -75 - Math.random() * 140 : w + 75 + Math.random() * 140, y: h * (0.1 + Math.random() * 0.82), vx: dir * (0.75 + Math.random() * 1.15), dir, variant, scale, tailPhase: Math.random() * Math.PI * 2, tailSpeed: 0.085 + Math.random() * 0.055, wavePhase: Math.random() * Math.PI * 2, alpha: 0.36 + Math.random() * 0.34, tone: Math.floor(Math.random() * 3) };
  }
  function initCosmicScene() {
    if (!canvas) return;
    const area = canvas.width * canvas.height;
    deepStars = Array.from({ length: Math.min(80, Math.floor(area / 14500)) }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, radius: Math.random() * 1.45 + 0.35, baseAlpha: Math.random() * 0.65 + 0.2, twinkleSpeed: 0.015 + Math.random() * 0.03, twinklePhase: Math.random() * Math.PI * 2, driftX: (Math.random() - 0.5) * 0.08, driftY: -0.05 - Math.random() * 0.08 }));
    constellationNodes = Array.from({ length: Math.min(28, Math.floor(area / 36000)) }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 0.34, vy: (Math.random() - 0.5) * 0.34 - 0.06, radius: Math.random() * 1.7 + 0.7, alpha: Math.random() * 0.45 + 0.22 }));
    comets = Array.from({ length: 5 }, (_, idx) => createComet(idx < 2));
    aquaticFish = Array.from({ length: Math.min(11, Math.max(6, Math.floor(area / 115000))) }, () => createAquaticFish(true));
    acousticWaves = [];
  }
  function drawSingleAquaticFish(f, dt) {
    if (!ctx) return;
    f.tailPhase += f.tailSpeed * dt; f.wavePhase += 0.024 * dt;
    const fillRgb = f.tone === 0 ? "45, 212, 191" : f.tone === 1 ? "56, 189, 248" : "125, 211, 252";
    ctx.save(); ctx.translate(f.x, f.y + Math.sin(f.wavePhase) * 8.5); if (f.dir === -1) ctx.scale(-1, 1); ctx.scale(f.scale, f.scale);
    ctx.fillStyle = `rgba(${fillRgb}, ${f.alpha.toFixed(3)})`;
    ctx.beginPath(); ctx.moveTo(20, 0); ctx.quadraticCurveTo(4, -7.5, -16, 0); ctx.quadraticCurveTo(4, 7.5, 20, 0); ctx.fill();
    ctx.restore();
  }

  if (canvas && ctx) {
    resizeCanvas(); initCosmicScene();
    window.addEventListener("resize", () => {
      resizeCanvas(); initCosmicScene();
      if (currentView === "whoami") startWhoamiInspiringBeatFx();
      if (currentView === "journey") { startJourneyMovieFx(); startJourneyPopperLoop(); }
      if (currentView === "spotlight" || currentView === "retailking") startSpotlightDotsFx();
      if (currentView === "explore") updateExploreHorizonScroll(false);
    });
  }

  function renderCosmicBackground(dtScale) {
    if (!canvas || !ctx) return;
    if (body.classList.contains("no-cosmic-comets") || body.classList.contains("whoami-clean-outer") || body.classList.contains("journey-clean-outer")) { ctx.clearRect(0, 0, canvas.width, canvas.height); return; }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isAquatic = body.classList.contains("solaris-theme");
    if (isAquatic) {
      for (const f of aquaticFish) { f.x += f.vx * dtScale; drawSingleAquaticFish(f, dtScale); if (f.dir === 1 && f.x > canvas.width + 110) f.x = -80; else if (f.dir === -1 && f.x < -110) f.x = canvas.width + 80; }
      return;
    }
    warpBoost += (1 - warpBoost) * Math.min(1, 0.045 * dtScale);
    for (const s of deepStars) { s.x += s.driftX * warpBoost * dtScale; s.y += s.driftY * warpBoost * dtScale; if (s.y < 0) s.y = canvas.height; ctx.beginPath(); ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,0.65)"; ctx.fill(); }
    for (const c of comets) { c.x += c.vx * warpBoost * dtScale; c.y += c.vy * warpBoost * dtScale; if (c.x > canvas.width + 120 || c.y > canvas.height + 120) Object.assign(c, createComet(false)); ctx.beginPath(); ctx.arc(c.x, c.y, c.size * 2, 0, Math.PI * 2); ctx.fillStyle = "rgba(56,189,248,0.85)"; ctx.fill(); }
  }

  // ========================================================================
  // 2. WHO AM I, JOURNEY, SPOTLIGHT & EXPLORE FX
  // ========================================================================
  function stopWhoamiInspiringBeatFx() { if (whoamiAnimId) { cancelAnimationFrame(whoamiAnimId); whoamiAnimId = null; } }
  function startWhoamiInspiringBeatFx() {
    stopWhoamiInspiringBeatFx();
    const panel = VIEWS.whoami;
    if (!whoamiCanvas || !whoamiCtx || !panel) return;
    const rect = panel.getBoundingClientRect();
    whoamiCanvas.width = Math.max(260, Math.floor(rect.width));
    whoamiCanvas.height = Math.max(420, Math.floor(rect.height));
    const motes = Array.from({ length: 28 }, () => ({ x: Math.random() * whoamiCanvas.width, y: Math.random() * whoamiCanvas.height, vy: -(0.35 + Math.random() * 0.45), r: 1 + Math.random() * 1.2 }));
    const draw = () => {
      if (currentView !== "whoami") return;
      whoamiCtx.clearRect(0, 0, whoamiCanvas.width, whoamiCanvas.height);
      const st = whoamiPiano.getBeatAndVolumeState();
      for (const m of motes) { m.y += m.vy * st.speed; if (m.y < -10) { m.y = whoamiCanvas.height + 10; m.x = Math.random() * whoamiCanvas.width; } whoamiCtx.beginPath(); whoamiCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2); whoamiCtx.fillStyle = "rgba(56,189,248,0.7)"; whoamiCtx.fill(); }
      whoamiAnimId = requestAnimationFrame(draw);
    };
    whoamiAnimId = requestAnimationFrame(draw);
  }

  function stopJourneyMovieFx() { if (jrnMovieAnimId) { cancelAnimationFrame(jrnMovieAnimId); jrnMovieAnimId = null; } if (jrnPopperAnimId) { cancelAnimationFrame(jrnPopperAnimId); jrnPopperAnimId = null; } }
  function startJourneyMovieFx() {
    if (jrnMovieAnimId) cancelAnimationFrame(jrnMovieAnimId);
    const panel = VIEWS.journey;
    if (!jrnMovieCanvas || !jrnMovieCtx || !panel) return;
    const rect = panel.getBoundingClientRect();
    jrnMovieCanvas.width = Math.max(260, Math.floor(rect.width));
    jrnMovieCanvas.height = Math.max(420, Math.floor(rect.height));
    const orbs = Array.from({ length: 16 }, () => ({ x: Math.random() * jrnMovieCanvas.width, y: Math.random() * jrnMovieCanvas.height, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 }));
    const draw = () => {
      if (currentView !== "journey") return;
      jrnMovieCtx.clearRect(0, 0, jrnMovieCanvas.width, jrnMovieCanvas.height);
      for (const o of orbs) { o.x += o.vx; o.y += o.vy; if (o.x < 0 || o.x > jrnMovieCanvas.width) o.vx *= -1; if (o.y < 0 || o.y > jrnMovieCanvas.height) o.vy *= -1; jrnMovieCtx.beginPath(); jrnMovieCtx.arc(o.x, o.y, 2, 0, Math.PI * 2); jrnMovieCtx.fillStyle = "rgba(56,189,248,0.55)"; jrnMovieCtx.fill(); }
      jrnMovieAnimId = requestAnimationFrame(draw);
    };
    jrnMovieAnimId = requestAnimationFrame(draw);
  }
  function startJourneyPopperLoop() {
    if (jrnPopperAnimId) cancelAnimationFrame(jrnPopperAnimId);
    const panel = VIEWS.journey;
    if (!jrnPopperCanvas || !jrnPopperCtx || !panel) return;
    const rect = panel.getBoundingClientRect();
    jrnPopperCanvas.width = Math.max(260, Math.floor(rect.width));
    jrnPopperCanvas.height = Math.max(420, Math.floor(rect.height));
    const colors = ["#38bdf8", "#818cf8", "#ffffff", "#e0f2fe"];
    const pieces = Array.from({ length: 36 }, () => ({ x: Math.random() * jrnPopperCanvas.width, y: Math.random() * jrnPopperCanvas.height, w: 5 + Math.random() * 5, h: 3 + Math.random() * 3, vy: 0.9 + Math.random() * 1.1, rot: Math.random() * Math.PI * 2, color: colors[Math.floor(Math.random() * colors.length)] }));
    const draw = () => {
      if (currentView !== "journey") return;
      jrnPopperCtx.clearRect(0, 0, jrnPopperCanvas.width, jrnPopperCanvas.height);
      for (const p of pieces) { p.y += p.vy; p.rot += 0.04; if (p.y > jrnPopperCanvas.height + 20) { p.y = -20; p.x = Math.random() * jrnPopperCanvas.width; } jrnPopperCtx.save(); jrnPopperCtx.translate(p.x, p.y); jrnPopperCtx.rotate(p.rot); jrnPopperCtx.fillStyle = p.color; jrnPopperCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); jrnPopperCtx.restore(); }
      jrnPopperAnimId = requestAnimationFrame(draw);
    };
    jrnPopperAnimId = requestAnimationFrame(draw);
  }

  function stopSpotlightDotsFx() { if (spotAnimId) { cancelAnimationFrame(spotAnimId); spotAnimId = null; } }
  function startSpotlightDotsFx() {
    stopSpotlightDotsFx();
    const activePanel = currentView === "retailking" ? VIEWS.retailking : VIEWS.spotlight;
    const activeCanvas = currentView === "retailking" ? retailCanvas : spotCanvas;
    const activeCtx = currentView === "retailking" ? retailCtx : spotCtx;
    if (!activeCanvas || !activeCtx || !activePanel) return;
    const rect = activePanel.getBoundingClientRect();
    activeCanvas.width = Math.max(260, Math.floor(rect.width));
    activeCanvas.height = Math.max(420, Math.floor(rect.height));
    spotDots = Array.from({ length: 24 }, () => ({ x: Math.random() * activeCanvas.width, y: Math.random() * activeCanvas.height, vy: -0.25 - Math.random() * 0.3, r: 1.8 + Math.random() * 1.8 }));
    const draw = () => {
      if (currentView !== "spotlight" && currentView !== "retailking") return;
      activeCtx.clearRect(0, 0, activeCanvas.width, activeCanvas.height);
      for (const d of spotDots) { d.y += d.vy; if (d.y < -10) { d.y = activeCanvas.height + 10; d.x = Math.random() * activeCanvas.width; } activeCtx.beginPath(); activeCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2); activeCtx.fillStyle = "rgba(56,189,248,0.5)"; activeCtx.fill(); }
      spotAnimId = requestAnimationFrame(draw);
    };
    spotAnimId = requestAnimationFrame(draw);
  }

  function teardownExploreHorizonScroll() {
    if (exploreRevealUnlockTimer) { clearTimeout(exploreRevealUnlockTimer); exploreRevealUnlockTimer = null; }
    explorePulseReady = false; activeBeamSet.clear(); exploreScrollCards = [];
  }
  function updateExploreHorizonScroll() {
    if (currentView !== "explore" || !VIEWS.explore) return;
    const vh = window.innerHeight || 800;
    for (const el of exploreScrollCards) {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height * 0.5;
      el.classList.toggle("is-beam-focused", center >= vh * 0.16 && center <= vh * 0.84);
    }
  }
  function initExploreHorizonScroll() {
    teardownExploreHorizonScroll();
    if (currentView !== "explore" || !VIEWS.explore) return;
    exploreScrollCards = Array.from(VIEWS.explore.querySelectorAll("[data-explore-scroll]"));
    updateExploreHorizonScroll();
    exploreRevealUnlockTimer = setTimeout(() => { explorePulseReady = true; }, 1050);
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

  window.addEventListener("scroll", () => {
    markActivelyScrolling();
    if (currentView === "journey") updateJourneyReadingRail();
    else if (currentView === "explore" && !exploreScrollTicking) {
      exploreScrollTicking = true;
      requestAnimationFrame(() => { updateExploreHorizonScroll(); exploreScrollTicking = false; });
    }
  }, { passive: true });

  // ========================================================================
  // 3. DRAWER & NAVIGATION
  // ========================================================================
  function openNavDrawer() {
    if (!navDrawer || !navDrawerBackdrop || !hamburgerBtn) return;
    navDrawerBackdrop.hidden = false;
    requestAnimationFrame(() => { navDrawerBackdrop.classList.add("is-open"); navDrawer.classList.add("is-open"); });
    navDrawer.setAttribute("aria-hidden", "false"); hamburgerBtn.setAttribute("aria-expanded", "true");
  }
  function hideMenuForNavigation() {
    if (!navDrawer || !navDrawerBackdrop || !hamburgerBtn) return;
    navDrawer.classList.remove("is-open"); navDrawerBackdrop.classList.remove("is-open");
    navDrawer.setAttribute("aria-hidden", "true"); hamburgerBtn.setAttribute("aria-expanded", "false");
    setTimeout(() => { if (navDrawerBackdrop) navDrawerBackdrop.hidden = true; }, 320);
  }
  if (hamburgerBtn) hamburgerBtn.addEventListener("click", openNavDrawer);
  if (navDrawerClose) navDrawerClose.addEventListener("click", hideMenuForNavigation);
  if (navDrawerBackdrop) navDrawerBackdrop.addEventListener("click", hideMenuForNavigation);

  function updateHeaderUI() {
    if (activePageLabel) activePageLabel.textContent = VIEW_TITLES[currentView] || "Home";
    if (activePageIcon) activePageIcon.innerHTML = VIEW_ICONS[currentView] || VIEW_ICONS.home;
    navDrawerItems.forEach((item) => item.classList.toggle("active", item.getAttribute("data-nav-target") === currentView));
    if (smartBackBtn) smartBackBtn.hidden = currentView === "home";
  }

  function runFastTypewriterForPanel(panelEl) {
    if (typewriterInterval) { clearInterval(typewriterInterval); typewriterInterval = null; }
    const copyEl = panelEl?.querySelector(".typewriter-copy");
    if (!copyEl) return;
    const fullText = copyEl.getAttribute("data-full-text") || "";
    copyEl.textContent = "";
    let i = 0;
    typewriterInterval = setInterval(() => {
      copyEl.textContent += fullText.charAt(i++);
      if (i >= fullText.length) { clearInterval(typewriterInterval); typewriterInterval = null; }
    }, 13);
  }

  function activateView(targetId) {
    if (!VIEWS[targetId]) return;
    stopSpotlightDotsFx(); stopWhoamiInspiringBeatFx(); stopJourneyMovieFx(); teardownExploreHorizonScroll();
    if (targetId === "journey") { whoamiPiano.stop(); journeyAudio.start(); }
    else if (targetId === "whoami") { journeyAudio.stop(); whoamiPiano.start(); }
    else { whoamiPiano.stop(); journeyAudio.stop(); }

    const isSpotlightLike = targetId === "spotlight" || targetId === "retailking";
    body.classList.toggle("no-cosmic-comets", isSpotlightLike || targetId === "whoami" || targetId === "journey");
    body.classList.toggle("whoami-clean-outer", targetId === "whoami");
    body.classList.toggle("journey-clean-outer", targetId === "journey");

    Object.entries(VIEWS).forEach(([key, panel]) => {
      if (!panel) return;
      const isTarget = key === targetId;
      panel.classList.toggle("active", isTarget);
      panel.setAttribute("aria-hidden", String(!isTarget));
    });

    currentView = targetId;
    updateHeaderUI();
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (targetId === "explore") requestAnimationFrame(() => initExploreHorizonScroll());
    else if (targetId === "whoami") setTimeout(startWhoamiInspiringBeatFx, 70);
    else if (targetId === "journey") setTimeout(() => { startJourneyMovieFx(); startJourneyPopperLoop(); updateJourneyReadingRail(); }, 70);
    else if (targetId === "spotlight" || targetId === "retailking") setTimeout(startSpotlightDotsFx, 70);
    else if (targetId === "thailand" || targetId === "malaysia") runFastTypewriterForPanel(VIEWS[targetId]);
  }

  function navigateTo(targetId, options = {}) {
    hideMenuForNavigation();
    if (targetId === currentView) return;
    if (options.pushHistory !== false) {
      if (targetId === "home") navStack = [];
      else if (navStack[navStack.length - 1] !== currentView) navStack.push(currentView);
    }
    warpBoost = 3.8;
    if (portalSweep) { portalSweep.classList.remove("is-sweeping-forward"); void portalSweep.offsetWidth; portalSweep.classList.add("is-sweeping-forward"); }
    transitionTimers.push(setTimeout(() => activateView(targetId), 160));
  }

  function goBack() {
    if (currentView === "home") return;
    const prev = navStack.length ? navStack.pop() : "home";
    navigateTo(prev, { pushHistory: false });
  }

  navTriggers.forEach((btn) => btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-nav-target"))));
  if (smartBackBtn) smartBackBtn.addEventListener("click", goBack);
  if (toKnowMoreBtn) toKnowMoreBtn.addEventListener("click", () => navigateTo("explore"));
  countryTriggers.forEach((btn) => btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-open-country"))));
  spotlightTriggers.forEach((el) => el.addEventListener("click", () => navigateTo("spotlight")));
  retailKingTriggers.forEach((el) => el.addEventListener("click", () => navigateTo("retailking")));
  updateHeaderUI();

  // ========================================================================
  // 4. LIGHTBOX, PROFILE UPLOAD, TILT & THEME TOGGLE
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
  document.querySelectorAll(".photo-frame, .country-media-frame, .jrn-movie-frame").forEach((frame) => {
    const img = frame.querySelector("img");
    const cap = frame.closest("figure")?.querySelector("figcaption")?.textContent || frame.dataset.caption || "";
    if (img) bindLightboxToFrame(frame, img, cap);
  });

  if (profileInput && profileImg) {
    profileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => { profileImg.src = ev.target.result; profileImg.style.display = "block"; if (avatarFallback) avatarFallback.style.display = "none"; };
      reader.readAsDataURL(file);
    });
  }

  const closeLightbox = () => { if (lightbox) lightbox.hidden = true; };
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxX) lightboxX.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (lightbox && !lightbox.hidden) closeLightbox(); else if (currentView !== "home") goBack(); } });

  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
    if (cardContainer && window.innerWidth > 680) {
      const rect = cardContainer.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      cardTilt.targetY = (relX - 0.5) * 4.2;
      cardTilt.targetX = (0.5 - relY) * 4.2;
      cardTilt.specX = relX * 100;
      cardTilt.specY = relY * 100;
    }
  }, { passive: true });

  function animateLoop(timestamp) {
    const dtScale = lastMainTimestamp ? Math.min(2.2, (timestamp - lastMainTimestamp) / 16.67) : 1;
    lastMainTimestamp = timestamp;
    renderCosmicBackground(dtScale);
    if (!isActivelyScrolling && cardContainer && window.innerWidth > 680) {
      cardTilt.currentX += (cardTilt.targetX - cardTilt.currentX) * 0.08;
      cardTilt.currentY += (cardTilt.targetY - cardTilt.currentY) * 0.08;
      cardContainer.style.setProperty("--tilt-x", `${cardTilt.currentX.toFixed(2)}deg`);
      cardContainer.style.setProperty("--tilt-y", `${cardTilt.currentY.toFixed(2)}deg`);
      cardContainer.style.setProperty("--spec-x", `${cardTilt.specX.toFixed(1)}%`);
      cardContainer.style.setProperty("--spec-y", `${cardTilt.specY.toFixed(1)}%`);
    }
    requestAnimationFrame(animateLoop);
  }
  requestAnimationFrame(animateLoop);

  try { if (sessionStorage.getItem("ebm-solaris-mode") === "1") body.classList.add("solaris-theme"); } catch (e) {}
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const switchingToSolaris = !body.classList.contains("solaris-theme");
      if (themeFadeVeil) { themeFadeVeil.classList.remove("is-fading"); void themeFadeVeil.offsetWidth; themeFadeVeil.classList.add("is-fading"); }
      setTimeout(() => {
        body.classList.toggle("solaris-theme", switchingToSolaris);
        try { sessionStorage.setItem("ebm-solaris-mode", switchingToSolaris ? "1" : "0"); } catch (e) {}
        if (currentView === "whoami") startWhoamiInspiringBeatFx();
        else if (currentView === "journey") { startJourneyMovieFx(); startJourneyPopperLoop(); }
        else if (currentView === "spotlight" || currentView === "retailking") startSpotlightDotsFx();
      }, 190);
      setTimeout(() => { if (themeFadeVeil) themeFadeVeil.classList.remove("is-fading"); }, 560);
    });
  }
});
