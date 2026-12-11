/* ==========================================================================
   Sunrise 12 Smart TV — Cinema & Classroom Edition v3.0
   Full 10-Foot UI, 4 Screen Display Themes, Smooth Zoom, Brightness Dimmer,
   Visual TV Remote Control Guide, Number/Color/Media Keys, Pomodoro Timer,
   Cinema Focus Mode, Teacher Spotlight Mode & Tactile TV Sound Feedback!
   Works on: Android TV, Google TV, Mi TV/Box, Fire TV, Smart Boards,
             Samsung Tizen TV Browser & LG webOS TV Browser (?tv=1)
   ========================================================================== */

(function () {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const ua = (typeof navigator !== "undefined" && navigator.userAgent) ? navigator.userAgent : "";
  const isTvQuery = typeof location !== "undefined" && /[?&]tv=1\b/i.test(location.search || "");
  const isTvUa = /Android TV|GoogleTV|BRAVIA|AFT[A-Z0-9]|MiTV|Tizen|Web0S|SMART-TV|SmartTV|CrKey/i.test(ua);
  const isTvApp = !!(window.AndroidBridge && typeof window.AndroidBridge.isTv === "function" && window.AndroidBridge.isTv());

  if (!isTvQuery && !isTvUa && !isTvApp) return;

  const TV_PREFS_KEY = "sunrise12_tv_prefs_v3";
  const THEMES = [
    { id: "cinema", cls: "tv-theme-cinema", label: "🌙 سینەمایی", full: "🌙 دۆخی سینەمایی تاریک (ئارام بۆ چاو لەسەر تەلەفزیۆن)" },
    { id: "day", cls: "tv-theme-day", label: "☀️ ڕۆژانە", full: "☀️ دۆخی ڕۆژانەی کلاسیک" },
    { id: "eyecare", cls: "tv-theme-eyecare", label: "👁️ پاراستنی چاو", full: "👁️ دۆخی پاراستنی چاو (گەرم و بێ تیشکی شین)" },
    { id: "classroom", cls: "tv-theme-classroom", label: "🏫 پۆل و داتاشۆ", full: "🏫 دۆخی پۆل و داتاشۆ (ڕوونترین خوێندنەوە لە دوورەوە)" }
  ];
  const BRIGHTNESS_LEVELS = [100, 85, 70, 55];

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(TV_PREFS_KEY);
      if (raw) return Object.assign({ themeIdx: 0, zoom: 115, brightIdx: 0, cinema: false, spotlight: false, sidebarHidden: false, uiSound: true, seenWelcome: false }, JSON.parse(raw));
    } catch (e) {}
    return { themeIdx: 0, zoom: 115, brightIdx: 0, cinema: false, spotlight: false, sidebarHidden: false, uiSound: true, seenWelcome: false };
  }

  let prefs = loadPrefs();
  function savePrefs() {
    try { localStorage.setItem(TV_PREFS_KEY, JSON.stringify(prefs)); } catch (e) {}
  }

  let currentFocus = null;
  let audioCtx = null;

  // Pomodoro 25-min Study Timer state
  let pomoSeconds = 25 * 60;
  let pomoRunning = false;
  let pomoHandle = null;

  function toKuDigits(s) {
    return String(s).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
  }

  function tvToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  // Subtle Apple-TV-style offline tactile sound click via Web Audio API
  function playTvClick(freq = 540, dur = 0.032, vol = 0.05) {
    if (!prefs.uiSound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }

  function applyTvDisplay() {
    const html = document.documentElement;
    html.classList.add("tv-mode");
    THEMES.forEach((t) => html.classList.remove(t.cls));
    const th = THEMES[prefs.themeIdx % THEMES.length];
    html.classList.add(th.cls);
    html.style.fontSize = prefs.zoom + "%";

    if (document.body) {
      document.body.classList.add("tv-mode");
      document.body.classList.toggle("tv-cinema-focus", !!prefs.cinema);
      document.body.classList.toggle("tv-spotlight", !!prefs.spotlight);
      document.body.classList.toggle("tv-sidebar-collapsed", !!prefs.sidebarHidden);
    }

    // Dimmer overlay
    const dimmer = document.getElementById("tvDimmer");
    if (dimmer) {
      const b = BRIGHTNESS_LEVELS[prefs.brightIdx % BRIGHTNESS_LEVELS.length];
      dimmer.style.opacity = ((100 - b) / 100).toFixed(2);
    }

    // Update top dock button states
    const zEl = document.getElementById("tvZoomReadout");
    if (zEl) zEl.textContent = toKuDigits(prefs.zoom) + "٪";
    const thBtn = document.getElementById("tvThemeBtn");
    if (thBtn) thBtn.textContent = th.label;
    const brBtn = document.getElementById("tvBrightBtn");
    if (brBtn) brBtn.textContent = "💡 " + toKuDigits(BRIGHTNESS_LEVELS[prefs.brightIdx % BRIGHTNESS_LEVELS.length]) + "٪";
    const cinBtn = document.getElementById("tvCinemaBtn");
    if (cinBtn) cinBtn.classList.toggle("active-on", !!prefs.cinema);
    const spBtn = document.getElementById("tvSpotBtn");
    if (spBtn) spBtn.classList.toggle("active-on", !!prefs.spotlight);
    const sndBtn = document.getElementById("tvSoundBtn");
    if (sndBtn) sndBtn.textContent = prefs.uiSound ? "🔊 کلیک" : "🔇 بێدەنگ";
    const sbBtn = document.getElementById("tvSidebarBtn");
    if (sbBtn) sbBtn.textContent = prefs.sidebarHidden || prefs.cinema ? "☰ پیشاندانی مینیو" : "☰ شاردنەوەی مینیو";
  }

  function setZoom(newZoom) {
    prefs.zoom = Math.max(85, Math.min(165, newZoom));
    savePrefs();
    applyTvDisplay();
    playTvClick(660, 0.04);
    tvToast("🔍 قەبارەی شاشە: " + toKuDigits(prefs.zoom) + "٪");
  }

  function cycleTheme() {
    prefs.themeIdx = (prefs.themeIdx + 1) % THEMES.length;
    savePrefs();
    applyTvDisplay();
    playTvClick(720, 0.045);
    tvToast("🎨 " + THEMES[prefs.themeIdx].full);
  }

  function cycleBrightness() {
    prefs.brightIdx = (prefs.brightIdx + 1) % BRIGHTNESS_LEVELS.length;
    savePrefs();
    applyTvDisplay();
    playTvClick(580, 0.04);
    tvToast("💡 ڕووناکیی شاشە: " + toKuDigits(BRIGHTNESS_LEVELS[prefs.brightIdx]) + "٪");
  }

  function toggleCinemaFocus() {
    prefs.cinema = !prefs.cinema;
    savePrefs();
    applyTvDisplay();
    playTvClick(620, 0.045);
    tvToast(prefs.cinema ? "🎬 مۆدی سینەمایی پڕ-شاشە چالاک کرا!" : "📺 گەڕانەوە بۆ دۆخی ئاسایی");
    setTimeout(() => ensureFocus(), 100);
  }

  function toggleSpotlight() {
    prefs.spotlight = !prefs.spotlight;
    savePrefs();
    applyTvDisplay();
    playTvClick(620, 0.045);
    tvToast(prefs.spotlight ? "🔦 مۆدی سەرنج (Spotlight) چالاک کرا!" : "🔦 مۆدی سەرنج کوژێنرایەوە");
  }

  function toggleSidebar() {
    if (prefs.cinema) {
      prefs.cinema = false;
      prefs.sidebarHidden = false;
    } else {
      prefs.sidebarHidden = !prefs.sidebarHidden;
    }
    savePrefs();
    applyTvDisplay();
    playTvClick(520, 0.04);
    if (!prefs.sidebarHidden) {
      const nav = document.querySelector("#mainNav .nav-item.active") || document.querySelector("#mainNav .nav-item");
      if (nav) setFocus(nav);
    } else {
      ensureFocus();
    }
  }

  function formatPomo(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return toKuDigits(String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0"));
  }

  function updatePomoBtn() {
    const btn = document.getElementById("tvPomoBtn");
    if (!btn) return;
    btn.textContent = (pomoRunning ? "⏸ " : "⏱️ ") + formatPomo(pomoSeconds);
    btn.classList.toggle("active-on", pomoRunning);
  }

  function togglePomodoro() {
    if (pomoRunning) {
      clearInterval(pomoHandle);
      pomoRunning = false;
      tvToast("⏸ تایمەری خوێندن وەستێنرا (" + formatPomo(pomoSeconds) + ")");
    } else {
      if (pomoSeconds <= 0) pomoSeconds = 25 * 60;
      pomoRunning = true;
      tvToast("⏱️ تایمەری خوێندنی ٢٥ خولەکی دەستی پێ کرد — سەرکەوتوو بیت!");
      pomoHandle = setInterval(() => {
        pomoSeconds--;
        if (pomoSeconds <= 0) {
          clearInterval(pomoHandle);
          pomoRunning = false;
          pomoSeconds = 25 * 60;
          playTvClick(880, 0.25, 0.12);
          tvToast("🎉 بژیت! ٢٥ خولەک خوێندنت تەواو کرد — ٥ خولەک پشوو بدە!");
        }
        updatePomoBtn();
      }, 1000);
    }
    playTvClick(600, 0.04);
    updatePomoBtn();
  }

  // Visual Interactive TV Remote Guide & First-Launch Welcome Modal
  function openRemoteGuide(isWelcome = false) {
    closeRemoteGuide();
    const overlay = document.createElement("div");
    overlay.id = "tvGuideModal";
    overlay.className = "tv-modal-overlay no-print";
    overlay.innerHTML = `
      <div class="tv-modal-card">
        <div class="tv-modal-head">
          <h3>${isWelcome ? "📺 بەخێربێیت بۆ سەنڕایز ١٢ی زیرەک — وەشانی تەلەفزیۆنی زیرەک!" : "🎮 ڕێنمایی تەواوی کۆنتڕۆڵی تەلەفزیۆن (Smart TV Remote)"}</h3>
          <button id="tvGuideCloseBtn" class="tv-modal-cta">✅ ${isWelcome ? "دەستپێکردن (OK)" : "داخستن (OK / Back)"}</button>
        </div>
        <div class="tv-guide-grid">
          <div class="tv-remote-body">
            <div style="font-size:0.74rem;color:#94a3b8;font-weight:800;">SMART TV REMOTE</div>
            <div class="remote-dpad">
              <span class="remote-arr u">▲</span>
              <span class="remote-arr d">▼</span>
              <span class="remote-arr l">◀</span>
              <span class="remote-arr r">▶</span>
              <div class="remote-ok">OK</div>
            </div>
            <div class="remote-pill-row">
              <span class="remote-btn-vis">↩ Back</span>
              <span class="remote-btn-vis">☰ Menu</span>
              <span class="remote-btn-vis">CH ±</span>
            </div>
            <div class="remote-colors">
              <span class="remote-color-btn" style="background:#ef4444;" title="ڕوونما"></span>
              <span class="remote-color-btn" style="background:#22c55e;" title="گەورەکردن"></span>
              <span class="remote-color-btn" style="background:#eab308;" title="بچووککردنەوە"></span>
              <span class="remote-color-btn" style="background:#3b82f6;" title="ڕێنمایی"></span>
            </div>
            <div class="remote-nums">
              <span>1</span><span>2</span><span>3</span>
              <span>4</span><span>5</span><span>6</span>
              <span>7</span><span>0</span><span>⏯</span>
            </div>
          </div>

          <div class="tv-legend-list">
            <div class="tv-legend-item">
              <strong>⬆️ ⬇️ ⬅️ ➡️ جووڵە بە چوارچێوەی زێڕین</strong>
              <span>بە ئاراستەکانی کۆنتڕۆڵ بڕۆ سەر هەر بەش، وێنە، پۆستەر، یان بژاردەیەک — بە ڕوونی دەدرەوشێتەوە.</span>
            </div>
            <div class="tv-legend-item">
              <strong>⭕ OK / Enter (هەڵبژاردن)</strong>
              <span>بۆ کردنەوەی بەشەکان، وەڵامدانەوەی پرسیار، گەورەکردنی وێنەی HD، و بیستنی دەنگی وشەکان.</span>
            </div>
            <div class="tv-legend-item">
              <strong>🔍 CH+ / CH− یان 🟢 سەوز / 🟡 زەرد</strong>
              <span>گەورەکردن و بچووککردنەوەی نووسین و ئینفۆگرافیکەکان (٨٥٪ تا ١٦٥٪) بۆ خوێندنەوە لە دوورەوە!</span>
            </div>
            <div class="tv-legend-item">
              <strong>🔴 دوگمەی سوور (گۆڕینی ڕوونمای شاشە)</strong>
              <span>گۆڕینی ڕەنگی شاشە لە نێوان ٤ مۆد: 🌙 سینەمایی تاریک، ☀️ ڕۆژانە، 👁️ پاراستنی چاو، 🏫 پۆل و داتاشۆ!</span>
            </div>
            <div class="tv-legend-item">
              <strong>🔢 ژمارەکانی 0 تا 7 (بازدانی خێرا!)</strong>
              <span><b>0</b> سەرەکی • <b>1</b> ئینفۆگرافیک • <b>2</b> یونتەکان • <b>3</b> وێنە و ٢٠ کەسایەتی • <b>4</b> دوورگەی گەنجینە • <b>5</b> دەنگسازی • <b>6</b> تەڵە و پاسج • <b>7</b> سیمولەیتەری وزاری!</span>
            </div>
            <div class="tv-legend-item">
              <strong>⏩ / ⏪ (گۆڕینی پۆستەر و ئەڵقە) + ⏯️ دەنگ</strong>
              <span>وەک گۆڕینی کەناڵ لە نێوان ٢١ پۆستەرەکەی ڕێزمان و ٧ ئەڵقەی گەنجینەدا بڕۆ! ⏯️ دەقە ئینگلیزییەکە دەخوێنێتەوە.</span>
            </div>
            <div class="tv-legend-item">
              <strong>☰ Menu / 🔵 شین + ↩ Back</strong>
              <span><b>Menu</b> دەتگوازێتەوە بۆ مینیوی لا ↔ شریتی سەرەوە • <b>🔵 شین</b> ئەم ڕێنماییە دەکاتەوە • <b>Back</b> دەگەڕێتەوە.</span>
            </div>
            <div class="tv-legend-item">
              <strong>🎬 مۆدی سینەما + 🔦 سەرنج + ⏱️ تایمەر</strong>
              <span>لە شریتی سەرەوە دەتوانیت مینیو بشاریتەوە بۆ پڕشاشەی سینەمایی، ڕووناکی کەم بکەیتەوە، و تایمەری ٢٥ خولەکی کارپێبکەیت!</span>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    const closeBtn = overlay.querySelector("#tvGuideCloseBtn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        prefs.seenWelcome = true;
        savePrefs();
        closeRemoteGuide();
      });
      setFocus(closeBtn);
    }
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        prefs.seenWelcome = true;
        savePrefs();
        closeRemoteGuide();
      }
    });
  }

  function closeRemoteGuide() {
    const m = document.getElementById("tvGuideModal");
    if (m) {
      m.remove();
      playTvClick(460, 0.035);
      setTimeout(() => ensureFocus(), 60);
      return true;
    }
    return false;
  }

  function mountTvChrome() {
    if (!document.body) return;

    // 1. Brightness Dimmer Layer
    if (!document.getElementById("tvDimmer")) {
      const dim = document.createElement("div");
      dim.id = "tvDimmer";
      dim.className = "tv-dimmer no-print";
      document.body.appendChild(dim);
    }

    // 2. Smart TV Top Command Dock
    if (!document.getElementById("tvTopDock")) {
      const dock = document.createElement("header");
      dock.id = "tvTopDock";
      dock.className = "tv-top-dock no-print";
      dock.innerHTML = `
        <div class="tv-dock-brand">
          <span class="tv-dock-badge">TV</span>
          <span>☀ سەنڕایز ١٢ی زیرەک</span>
        </div>
        <div class="tv-dock-controls">
          <button id="tvHomeBtn" class="tv-dock-btn" title="داشبۆردی سەرەکی (0)">🏠 سەرەکی</button>
          <button id="tvSidebarBtn" class="tv-dock-btn" title="مینیوی لا (Menu)">☰ شاردنەوەی مینیو</button>
          <button id="tvZoomOutBtn" class="tv-dock-btn" title="بچووککردنەوە (CH-)">🔍−</button>
          <button id="tvZoomReadout" class="tv-dock-btn tv-zoom-readout" title="گەڕاندنەوە بۆ قەبارەی ئاسایی">١١٥٪</button>
          <button id="tvZoomInBtn" class="tv-dock-btn" title="گەورەکردن (CH+)">🔍+</button>
          <button id="tvThemeBtn" class="tv-dock-btn" title="گۆڕینی ڕوونمای شاشە (سوور)">🌙 سینەمایی</button>
          <button id="tvBrightBtn" class="tv-dock-btn" title="ڕووناکیی شاشە">💡 ١٠٠٪</button>
          <button id="tvCinemaBtn" class="tv-dock-btn" title="پڕکردنی شاشە">🎬 سینەما</button>
          <button id="tvSpotBtn" class="tv-dock-btn" title="سەرنجدان لە بابەتی سەرەکی">🔦 سەرنج</button>
          <button id="tvPomoBtn" class="tv-dock-btn" title="تایمەری خوێندن (٢٥ خولەک)">⏱️ ٢٥:٠٠</button>
          <button id="tvSoundBtn" class="tv-dock-btn" title="دەنگی کلیک">🔊 کلیک</button>
          <button id="tvGuideBtn" class="tv-dock-btn guide-pill" title="ڕێنمایی کۆنتڕۆڵ (شین)">🎮 کۆنتڕۆڵ</button>
        </div>
      `;
      document.body.appendChild(dock);

      document.getElementById("tvHomeBtn")?.addEventListener("click", () => jumpSection(0));
      document.getElementById("tvSidebarBtn")?.addEventListener("click", toggleSidebar);
      document.getElementById("tvZoomOutBtn")?.addEventListener("click", () => setZoom(prefs.zoom - 10));
      document.getElementById("tvZoomReadout")?.addEventListener("click", () => setZoom(115));
      document.getElementById("tvZoomInBtn")?.addEventListener("click", () => setZoom(prefs.zoom + 10));
      document.getElementById("tvThemeBtn")?.addEventListener("click", cycleTheme);
      document.getElementById("tvBrightBtn")?.addEventListener("click", cycleBrightness);
      document.getElementById("tvCinemaBtn")?.addEventListener("click", toggleCinemaFocus);
      document.getElementById("tvSpotBtn")?.addEventListener("click", toggleSpotlight);
      document.getElementById("tvPomoBtn")?.addEventListener("click", togglePomodoro);
      document.getElementById("tvSoundBtn")?.addEventListener("click", () => {
        prefs.uiSound = !prefs.uiSound;
        savePrefs();
        applyTvDisplay();
        if (prefs.uiSound) playTvClick(700, 0.05);
        tvToast(prefs.uiSound ? "🔊 دەنگی جووڵەی کۆنتڕۆڵ چالاک کرا" : "🔇 دەنگی جووڵەی کۆنتڕۆڵ بێدەنگ کرا");
      });
      document.getElementById("tvGuideBtn")?.addEventListener("click", () => openRemoteGuide(false));
    }

    // 3. Bottom Color-Coded Smart TV Remote Legend Bar
    if (!document.getElementById("tvHintBar")) {
      const bar = document.createElement("div");
      bar.id = "tvHintBar";
      bar.className = "tv-hint-bar no-print";
      bar.innerHTML = `
        <span class="tv-key-chip">⬆️⬇️⬅️➡️ جووڵە</span>
        <span class="tv-key-chip">OK هەڵبژاردن</span>
        <span class="tv-key-chip"><i class="tv-dot red"></i> ڕوونمای شاشە</span>
        <span class="tv-key-chip"><i class="tv-dot green"></i> / <i class="tv-dot yellow"></i> زووم (CH±)</span>
        <span class="tv-key-chip"><i class="tv-dot blue"></i> ڕێنمایی کۆنتڕۆڵ</span>
        <span class="tv-key-chip">0–7 بازدانی خێرا</span>
        <span class="tv-key-chip">⏪⏩ گۆڕینی پۆستەر</span>
        <span class="tv-key-chip">↩ Back گەڕانەوە</span>
      `;
      document.body.appendChild(bar);
    }

    applyTvDisplay();
    updatePomoBtn();
  }

  // Inject TV Slideshow Flip Controls (◀ پێشوو | دواتر ▶) inside Grammar Infographics & Episodes
  function injectSlideControls() {
    const main = document.getElementById("mainContent");
    if (!main || document.getElementById("tvSlideBar")) return;

    const poster = main.querySelector(".infographic-poster");
    if (poster) {
      const topics = Array.from(main.querySelectorAll(".topic-list-panel .topic-btn"));
      const curIdx = topics.findIndex((b) => b.classList.contains("active"));
      if (topics.length > 1 && curIdx >= 0) {
        const bar = document.createElement("div");
        bar.id = "tvSlideBar";
        bar.className = "tv-slide-bar no-print";
        bar.innerHTML = `
          <button class="tv-slide-btn" id="tvSlidePrev">▶ پۆستەری پێشوو (⏪)</button>
          <strong style="color:var(--primary);font-size:0.95rem;">📺 سلایدی ئینفۆگرافیک: ${toKuDigits(curIdx + 1)} لە ${toKuDigits(topics.length)}</strong>
          <button class="tv-slide-btn" id="tvSlideNext">پۆستەری دواتر (⏩) ◀</button>
        `;
        poster.parentNode.insertBefore(bar, poster);
        bar.querySelector("#tvSlidePrev")?.addEventListener("click", () => flipSlide(-1));
        bar.querySelector("#tvSlideNext")?.addEventListener("click", () => flipSlide(1));
      }
    }
  }

  function flipSlide(delta) {
    const main = document.getElementById("mainContent");
    if (!main) return;
    // Try Grammar topics first
    const topics = Array.from(main.querySelectorAll(".topic-list-panel .topic-btn"));
    if (topics.length > 1) {
      const idx = topics.findIndex((b) => b.classList.contains("active"));
      const next = (idx + delta + topics.length) % topics.length;
      playTvClick(delta > 0 ? 700 : 480, 0.045);
      topics[next].click();
      return;
    }
    // Try Treasure Island episodes
    const eps = Array.from(main.querySelectorAll("[data-ep]"));
    if (eps.length > 1) {
      const idx = eps.findIndex((b) => b.classList.contains("active"));
      const next = (idx + delta + eps.length) % eps.length;
      playTvClick(delta > 0 ? 700 : 480, 0.045);
      eps[next].click();
      return;
    }
    // Try Unit Worlds
    const units = Array.from(main.querySelectorAll("[data-unum]"));
    if (units.length > 1) {
      const idx = units.findIndex((b) => b.classList.contains("active"));
      const next = (idx + delta + units.length) % units.length;
      playTvClick(delta > 0 ? 700 : 480, 0.045);
      units[next].click();
    }
  }

  function jumpSection(num) {
    const map = ["home", "grammar", "units", "facts", "treasure", "sounds", "traps", "simulator"];
    const view = map[num];
    if (!view) return;
    const btn = document.querySelector(`#mainNav .nav-item[data-view="${view}"]`);
    if (btn) {
      playTvClick(640, 0.045);
      btn.click();
    }
  }

  function speakFocusedText() {
    const cur = currentFocus;
    if (!cur) return;
    const speakAttr = cur.dataset && cur.dataset.speak;
    const enNode = cur.querySelector ? cur.querySelector(".en, .mcq-stem, .en-block") : null;
    const raw = speakAttr || (enNode ? enNode.textContent : cur.textContent) || "";
    const clean = raw.replace(/[^\x20-\x7E]/g, " ").replace(/\s+/g, " ").trim().slice(0, 140);
    if (!clean) {
      tvToast("🔊 هیچ دەقێکی ئینگلیزی لەسەر ئەم دوگمەیە نییە");
      return;
    }
    if (window.AndroidBridge && typeof window.AndroidBridge.speak === "function") {
      window.AndroidBridge.speak(clean);
      tvToast("🔊 خوێندنەوەی دەنگی: " + clean.slice(0, 40));
    } else if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "en-GB";
      u.rate = 0.88;
      window.speechSynthesis.speak(u);
      tvToast("🔊 خوێندنەوەی دەنگی: " + clean.slice(0, 40));
    }
  }

  // Spatial Focus Engine across Top Dock, Sidebar, Main Content, Lightbox & Guide Modal
  const FOCUS_SELECTOR = [
    "#tvTopDock .tv-dock-btn",
    "#mainNav .nav-item",
    ".sidebar-footer button",
    "#mainContent button:not([disabled])",
    "#mainContent [data-jump]",
    "#mainContent [data-zoom-src]",
    "#mainContent .cal-day",
    "#mainContent .lie-token",
    "#imgLightbox:not(.hidden) #lightboxClose",
    "#tvGuideModal #tvGuideCloseBtn"
  ].join(", ");

  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    const st = getComputedStyle(el);
    if (st.display === "none" || st.visibility === "hidden") return false;
    if (el.offsetParent === null && st.position !== "fixed") return false;
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4;
  }

  function getFocusableElements() {
    const guide = document.getElementById("tvGuideModal");
    if (guide) {
      const btn = guide.querySelector("#tvGuideCloseBtn");
      return btn ? [btn] : [];
    }
    const lb = document.getElementById("imgLightbox");
    if (lb && !lb.classList.contains("hidden")) {
      const closeBtn = document.getElementById("lightboxClose");
      return closeBtn ? [closeBtn] : [];
    }
    const all = Array.from(document.querySelectorAll(FOCUS_SELECTOR));
    const unique = [];
    const seen = new Set();
    for (const el of all) {
      if (!seen.has(el) && isVisible(el)) {
        seen.add(el);
        unique.push(el);
      }
    }
    return unique;
  }

  function setFocus(el) {
    if (currentFocus && currentFocus.classList) {
      currentFocus.classList.remove("tv-focus");
    }
    currentFocus = el || null;
    if (currentFocus) {
      currentFocus.classList.add("tv-focus");
      try { currentFocus.focus({ preventScroll: true }); } catch (e) {}
      if (!currentFocus.closest("#tvTopDock") && !currentFocus.closest("#tvGuideModal")) {
        try { currentFocus.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }); } catch (e) {}
      }
    }
  }

  function ensureFocus() {
    const list = getFocusableElements();
    if (!list.length) return null;
    if (currentFocus && document.body.contains(currentFocus) && isVisible(currentFocus) && list.includes(currentFocus)) {
      return currentFocus;
    }
    const firstMain = list.find((el) => el.closest("#mainContent"));
    const activeNav = document.querySelector("#mainNav .nav-item.active");
    setFocus(firstMain || activeNav || list[0]);
    return currentFocus;
  }

  function moveFocus(dir) {
    const cur = ensureFocus();
    const list = getFocusableElements();
    if (!cur || !list.length) return;

    const r0 = cur.getBoundingClientRect();
    const cx0 = r0.left + r0.width / 2;
    const cy0 = r0.top + r0.height / 2;

    let best = null;
    let bestScore = Infinity;

    for (const cand of list) {
      if (cand === cur) continue;
      const r1 = cand.getBoundingClientRect();
      const cx1 = r1.left + r1.width / 2;
      const cy1 = r1.top + r1.height / 2;
      const dx = cx1 - cx0;
      const dy = cy1 - cy0;

      if (dir === "up" && dy >= -8) continue;
      if (dir === "down" && dy <= 8) continue;
      if (dir === "left" && dx >= -8) continue;
      if (dir === "right" && dx <= 8) continue;

      const primary = (dir === "up" || dir === "down") ? Math.abs(dy) : Math.abs(dx);
      const secondary = (dir === "up" || dir === "down") ? Math.abs(dx) : Math.abs(dy);
      const score = primary + secondary * 2.5;
      if (score < bestScore) {
        bestScore = score;
        best = cand;
      }
    }

    if (best) {
      playTvClick(500, 0.025, 0.035);
      setFocus(best);
    } else if (dir === "down") {
      window.scrollBy({ top: 280, behavior: "smooth" });
    } else if (dir === "up") {
      if (window.scrollY > 40) {
        window.scrollBy({ top: -280, behavior: "smooth" });
      } else {
        const dockBtn = document.getElementById("tvHomeBtn");
        if (dockBtn && isVisible(dockBtn)) {
          playTvClick(540, 0.03);
          setFocus(dockBtn);
        }
      }
    }
  }

  function cycleFocusZone() {
    playTvClick(580, 0.04);
    if (currentFocus && currentFocus.closest("#tvTopDock")) {
      const firstMain = getFocusableElements().find((el) => el.closest("#mainContent"));
      if (firstMain) { setFocus(firstMain); return; }
    }
    if (currentFocus && currentFocus.closest("#sidebar")) {
      const dockBtn = document.getElementById("tvThemeBtn");
      if (dockBtn) { setFocus(dockBtn); return; }
    }
    if (!prefs.sidebarHidden && !prefs.cinema) {
      const activeNav = document.querySelector("#mainNav .nav-item.active") || document.querySelector("#mainNav .nav-item");
      if (activeNav) { setFocus(activeNav); return; }
    }
    const dockBtn = document.getElementById("tvHomeBtn");
    if (dockBtn) setFocus(dockBtn);
  }

  // Wrap Back button handler so TV Guide Modal closes first
  const origBack = window.handleAndroidBack;
  window.handleAndroidBack = function () {
    if (closeRemoteGuide()) return "handled";
    if (typeof origBack === "function") return origBack();
    return "exit";
  };

  // Native Android TV MainActivity.java remote dispatcher
  window.handleTvKey = function (keyName) {
    if (keyName && keyName.startsWith("num_")) {
      const n = Number(keyName.slice(4));
      if (n >= 0 && n <= 7) { jumpSection(n); return "ok"; }
    }
    switch (keyName) {
      case "up": moveFocus("up"); return "ok";
      case "down": moveFocus("down"); return "ok";
      case "left": moveFocus("left"); return "ok";
      case "right": moveFocus("right"); return "ok";
      case "enter": {
        const cur = ensureFocus();
        if (cur) {
          playTvClick(680, 0.04, 0.055);
          cur.click();
          setTimeout(() => ensureFocus(), 100);
        }
        return "ok";
      }
      case "menu": cycleFocusZone(); return "ok";
      case "zoom_in": setZoom(prefs.zoom + 10); return "ok";
      case "zoom_out": setZoom(prefs.zoom - 10); return "ok";
      case "theme": cycleTheme(); return "ok";
      case "guide":
        if (!closeRemoteGuide()) openRemoteGuide(false);
        return "ok";
      case "next": flipSlide(1); return "ok";
      case "prev": flipSlide(-1); return "ok";
      case "play_pause": speakFocusedText(); return "ok";
      default: return "ignored";
    }
  };

  // Keyboard + Samsung Tizen / LG webOS TV Browser Remote Listener
  document.addEventListener("keydown", (e) => {
    const activeTag = document.activeElement ? document.activeElement.tagName : "";
    if (activeTag === "INPUT" && e.key !== "Escape" && e.key !== "ArrowDown") return;

    if (e.key === "ArrowUp") { e.preventDefault(); moveFocus("up"); }
    else if (e.key === "ArrowDown") { e.preventDefault(); moveFocus("down"); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); moveFocus("left"); }
    else if (e.key === "ArrowRight") { e.preventDefault(); moveFocus("right"); }
    else if (e.key === "Enter" || e.key === " ") {
      if (currentFocus && document.body.contains(currentFocus)) {
        e.preventDefault();
        playTvClick(680, 0.04, 0.055);
        currentFocus.click();
        setTimeout(() => ensureFocus(), 100);
      }
    } else if (e.key === "Escape") {
      closeRemoteGuide();
    } else if (e.key >= "0" && e.key <= "7" && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      jumpSection(Number(e.key));
    } else if (e.key === "m" || e.key === "M" || e.keyCode === 82) {
      e.preventDefault();
      cycleFocusZone();
    } else if (e.key === "+" || e.key === "=" || e.keyCode === 427 || e.keyCode === 404) {
      e.preventDefault();
      setZoom(prefs.zoom + 10);
    } else if (e.key === "-" || e.keyCode === 428 || e.keyCode === 405) {
      e.preventDefault();
      setZoom(prefs.zoom - 10);
    } else if (e.key === "t" || e.key === "T" || e.keyCode === 403) {
      e.preventDefault();
      cycleTheme();
    } else if (e.key === "g" || e.key === "G" || e.key === "h" || e.key === "H" || e.keyCode === 406) {
      e.preventDefault();
      if (!closeRemoteGuide()) openRemoteGuide(false);
    } else if (e.key === "PageDown" || e.key === "]") {
      e.preventDefault();
      flipSlide(1);
    } else if (e.key === "PageUp" || e.key === "[") {
      e.preventDefault();
      flipSlide(-1);
    }
  });

  // Auto-rebind TV slideshow bar & focus after every SPA view re-render
  function bootTv() {
    mountTvChrome();
    injectSlideControls();

    const mainEl = document.getElementById("mainContent");
    if (mainEl && typeof MutationObserver !== "undefined") {
      const obs = new MutationObserver(() => {
        setTimeout(() => {
          injectSlideControls();
          ensureFocus();
        }, 70);
      });
      obs.observe(mainEl, { childList: true });
    }

    if (!prefs.seenWelcome) {
      setTimeout(() => openRemoteGuide(true), 260);
    } else {
      setTimeout(() => ensureFocus(), 140);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootTv);
  } else {
    bootTv();
  }
})();
