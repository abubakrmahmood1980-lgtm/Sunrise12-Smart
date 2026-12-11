/* ==========================================================================
   Sunrise 12 Smart — Unified Interactive Engine (All 7 Innovations)
   100% Offline • LocalStorage Progress & Spaced Repetition • Web Speech RP Audio
   ========================================================================== */

(function () {
  const STORAGE_KEY = "sunrise12_smart_state_v1";

  const defaultState = {
    theme: "light",
    view: "home",
    grammarId: "g1",
    grammarUnitFilter: "all",
    unitTab: "worlds",
    activeUnitNum: 1,
    factsTab: "matrix",
    activeCalDay: 4,
    charTeamFilter: "all",
    treasureTab: "episodes",
    activeEpisode: 1,
    soundsTab: "silent",
    trapsTab: "academy",
    activePassageId: "p1",
    simTab: "exam",
    // Progress & Spaced Repetition
    masteredTopics: [],
    answeredCorrect: {},   // id -> { cat }
    mistakes: {},          // id -> { id, stem, correctText, why, cat, source, addedAt, reviews }
    examHistory: []        // { date, score, breakdown }
  };

  let state = loadState();

  // Live exam session state (in memory)
  let examSession = {
    started: false,
    submitted: false,
    secondsLeft: 120 * 60,
    timerHandle: null,
    answers: {},   // no -> idx
    flagged: {}    // no -> bool
  };

  // Live quiz mini-states
  let whoSaidAnswers = {};
  let fourRsAnswers = {};
  let lieFound = {}; // lieId -> Set of token indices
  let activePassageProof = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return Object.assign({}, defaultState, JSON.parse(raw));
    } catch (e) {}
    return Object.assign({}, defaultState);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    updateSidebarStats();
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function toKuNum(n) {
    return String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("imgLightbox");
    const img = document.getElementById("lightboxImg");
    const cap = document.getElementById("lightboxCaption");
    if (!lb || !img) return;
    img.src = src;
    img.alt = caption || "";
    if (cap) cap.textContent = caption || "";
    lb.classList.remove("hidden");
  }

  function closeLightbox() {
    const lb = document.getElementById("imgLightbox");
    if (lb) lb.classList.add("hidden");
  }

  // British English Pronunciation via Native Android TTS, Native iOS AVSpeechSynthesizer, or Web Speech API
  function speakWord(rawWord) {
    const clean = rawWord
      .replace(/\[|\]|\*/g, "")
      .replace(/\(.*?\)/g, "")
      .trim();
    if (!clean) return;
    if (window.AndroidBridge && typeof window.AndroidBridge.speak === "function") {
      window.AndroidBridge.speak(clean);
      showToast(`🔊 خوێندنەوەی دەنگی: ${clean}`);
      return;
    }
    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosSpeak) {
      window.webkit.messageHandlers.iosSpeak.postMessage(clean);
      showToast(`🔊 خوێندنەوەی دەنگی: ${clean}`);
      return;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "en-GB";
      u.rate = 0.88;
      const voices = window.speechSynthesis.getVoices();
      const gb = voices.find((v) => /en[-_]GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
      if (gb) u.voice = gb;
      window.speechSynthesis.speak(u);
      try { window.speechSynthesis.resume(); } catch (e) {}
      showToast(`🔊 خوێندنەوەی دەنگی: ${clean}`);
    } else {
      showToast(`وشە: ${clean} (دەنگ لەم بڕاوزەرەدا بەردەست نییە)`);
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Format word chips with [silent] or *highlighted* letters
  function formatPhonicsWord(w) {
    return escapeHtml(w)
      .replace(/\[([^\]]+)\]/g, '<span class="silent-letter">$1</span>')
      .replace(/\*([^*]+)\*/g, '<span class="hl-letter">$1</span>');
  }

  function recordPracticeResult(id, ok, meta) {
    if (ok) {
      state.answeredCorrect[id] = { cat: meta.cat || "grammar" };
      if (state.mistakes[id]) {
        state.mistakes[id].reviews = (state.mistakes[id].reviews || 0) + 1;
        if (state.mistakes[id].reviews >= 1) delete state.mistakes[id];
      }
    } else {
      state.mistakes[id] = {
        id,
        stem: meta.stem,
        correctText: meta.correctText,
        why: meta.why,
        cat: meta.cat || "grammar",
        source: meta.source || "",
        addedAt: new Date().toLocaleDateString("ckb-IQ"),
        reviews: 0
      };
    }
    saveState();
  }

  function computeReadiness() {
    const masteredCount = state.masteredTopics.length; // out of 21
    const correctCount = Object.keys(state.answeredCorrect).length;
    const latestExam = state.examHistory.length ? state.examHistory[state.examHistory.length - 1].score : null;
    const basePct = Math.min(100, Math.round((masteredCount / 21) * 45 + Math.min(correctCount, 40) * 1.1));
    return latestExam !== null ? Math.round((basePct * 0.4) + (latestExam * 0.6)) : basePct;
  }

  function updateSidebarStats() {
    const pct = computeReadiness();
    const mistCount = Object.keys(state.mistakes).length;
    const sScore = document.getElementById("sidebarScore");
    const sBar = document.getElementById("sidebarBar");
    const sMist = document.getElementById("sidebarMistakes");
    if (sScore) sScore.textContent = pct + "%";
    if (sBar) sBar.style.width = pct + "%";
    if (sMist) sMist.textContent = `${mistCount} هەڵە لە دەفتەری دووبارەکردنەوە`;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀ دۆخی ڕۆژانە" : "🌙 دۆخی شەوانە";
  }

  function setView(viewName) {
    state.view = viewName;
    saveState();
    document.querySelectorAll("#mainNav .nav-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.remove("open");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // REUSABLE INTERACTIVE X-RAY MCQ COMPONENT
  // =========================================================================
  function renderMcqCard(q, cat, sourceLabel) {
    return `
      <div class="mcq-card" data-mcq-id="${escapeHtml(q.id)}">
        <div class="mcq-meta">
          <span class="badge badge-trap">📌 ${escapeHtml(q.year || sourceLabel)}</span>
          <button class="btn-soft xray-toggle-btn" data-qid="${escapeHtml(q.id)}">🩻 پیشاندانی تیشکی ئێکس (لابردنی هەڵەکان)</button>
        </div>
        <div class="mcq-stem">${escapeHtml(q.stem)}</div>
        <div class="mcq-options">
          ${q.options
            .map(
              (o, i) => `
            <button class="mcq-opt" data-qid="${escapeHtml(q.id)}" data-idx="${i}" data-ok="${o.ok ? "1" : "0"}" data-cat="${escapeHtml(cat)}" data-source="${escapeHtml(sourceLabel)}">
              <span><strong>${escapeHtml(o.k)}.</strong> ${escapeHtml(o.text)}</span>
              <span class="opt-reason hidden">${o.ok ? "✅ " : "❌ "}${escapeHtml(o.why)}</span>
            </button>`
            )
            .join("")}
        </div>
        <div class="xray-explain hidden">
          <strong>🩻 شیکاریی ٣ چرکەیی:</strong> ${escapeHtml(q.xray || "")}
        </div>
      </div>
    `;
  }

  function bindMcqHandlers(container, questionMap) {
    container.querySelectorAll(".mcq-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.qid;
        const card = container.querySelector(`.mcq-card[data-mcq-id="${qid}"]`);
        if (!card) return;
        const q = questionMap[qid];
        const idx = Number(btn.dataset.idx);
        const picked = q.options[idx];
        const correctOpt = q.options.find((o) => o.ok);

        card.querySelectorAll(".mcq-opt").forEach((b) => {
          b.classList.remove("selected", "correct", "wrong", "xray-dead");
          const isOk = b.dataset.ok === "1";
          const reason = b.querySelector(".opt-reason");
          if (reason) reason.classList.remove("hidden");
          if (isOk) b.classList.add("correct");
          else if (b === btn) b.classList.add("wrong");
          else b.classList.add("xray-dead");
        });
        const exp = card.querySelector(".xray-explain");
        if (exp) exp.classList.remove("hidden");

        recordPracticeResult(qid, picked.ok, {
          cat: btn.dataset.cat,
          source: btn.dataset.source,
          stem: q.stem,
          correctText: `${correctOpt.k}. ${correctOpt.text}`,
          why: q.xray || correctOpt.why
        });

        showToast(picked.ok ? "✅ بژیت! وەڵامەکەت ١٠٠٪ ڕاستە!" : "❌ تەڵە گرتی! خراوەتە دەفتەری هەڵە زیرەکەکانەوە.");
      });
    });

    container.querySelectorAll(".xray-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.qid;
        const card = container.querySelector(`.mcq-card[data-mcq-id="${qid}"]`);
        if (!card) return;
        const revealed = card.dataset.xray === "1";
        card.dataset.xray = revealed ? "0" : "1";
        card.querySelectorAll(".mcq-opt").forEach((b) => {
          const isOk = b.dataset.ok === "1";
          const reason = b.querySelector(".opt-reason");
          if (!revealed) {
            if (reason) reason.classList.remove("hidden");
            b.classList.toggle("correct", isOk);
            b.classList.toggle("xray-dead", !isOk);
          } else {
            if (reason) reason.classList.add("hidden");
            b.classList.remove("correct", "wrong", "xray-dead");
          }
        });
        const exp = card.querySelector(".xray-explain");
        if (exp) exp.classList.toggle("hidden", revealed);
      });
    });
  }

  // =========================================================================
  // VIEW 0: HOME DASHBOARD
  // =========================================================================
  function renderHome(root) {
    const pct = computeReadiness();
    const mastered = state.masteredTopics.length;
    const mistCount = Object.keys(state.mistakes).length;
    const lastExam = state.examHistory.length ? state.examHistory[state.examHistory.length - 1].score + " / 100" : "هێشتا نەکراوە";

    const innovations = [
      { id: "grammar", num: "١", badge: "٣٦–٤٤ نمرە", title: "٢١ ئینفۆگرافیکی ڕێزمان + تیشکی ئێکس", desc: "هەموو ٢١ یاسای ڕێزمانی سەنڕایز ١٢ بە دیزاینی پۆستەری ئینفۆگرافیکی ڕەنگاوڕەنگ (هەرەم، پێوەر، هێڵی کات، پلیکانە) + پرسیاری ٢٠٢٥–٢٠٢٦." },
      { id: "units", num: "٢", badge: "SB + AB + CD", title: "یونتێک = جیهانێک + وێنەی کتێب + فلتەر", desc: "یەکخستنی هەر ٣ کتێبەکە بە وێنە باشترکراوەکانی کتێب، دەقی تراکە دەنگییە ونبووەکان، فەرهەنگی کۆتایی کتێب و یاسای ناو/کار/هاوەڵناو." },
      { id: "facts", num: "٣", badge: "١٦–٢٠ نمرە", title: "بزوێنەری زانیاری و وێنە HDیەکانی کتێب", desc: "گەلەریی ١٢ شوێنی کتێب بە کوالیتی بەرز، بەراوردی ٤ شوێنەوارەکە، ڕۆژژمێری ئازاد، وێنەی هەموو ٢٠ کەسایەتییەکە و یاریی «کێ وتی؟»." },
      { id: "treasure", num: "٤", badge: "١٤–١٦ نمرە", title: "ستۆریبۆردی دوورگەی گەنجینە + ١٦ تابلۆی HD", desc: "هەر ٧ ئەڵقەکە بە وێنە ڕەسەنە باشترکراوەکانی کتێب و نەخشەی دوورگە، نەخشەی بەرەی چاکە و چەتەکان و یاریی «درۆکە بدۆزەرەوە»!" },
      { id: "sounds", num: "٥", badge: "١٠ نمرە", title: "تاقیگەی دەنگسازیی کارلێککار (Phonics Lab)", desc: "کلیک بکە و بە دەنگی بەریتانی بیبیستە! پۆستەری هەموو پیتە بێدەنگەکان، پردی کوردی ↔ IPA و شەڕی دەنگەکان." },
      { id: "traps", num: "٦", badge: "٨–١٠ نمرە + تەڵە", title: "ئەکادیمیای ٦ تەڵەکەی ٢٠٢٦ + تاقیگەی پاسج", desc: "پرسیارە تێکەڵەکانی Boss Mode و ٣ پاسجی وزاری بە هایلایتەری راستەوخۆی بەڵگە و هاوواتاکان لەناو دەقەکەدا." },
      { id: "simulator", num: "٧", badge: "١٠٠ نمرە (٥٠ پرسیار)", title: "سیمولەیتەری وزاری + ڕادار + دەفتەری هەڵە", desc: "تاقیکردنەوەی تەواوی ٢ کاتژمێری بە مەنهەجی پاکی ٢٠٢٧ (بێ هەڵەی یونت ٧)، ڕاداری خاڵە لاوازەکان و چاپی PDF." }
    ];

    root.innerHTML = `
      <section class="hero-banner hero-banner-featured">
        <div class="hero-text-col">
          <div class="hero-gift-ribbon">🎁 دیاری مامۆستا عبدالقادر ابراهیم كاملا</div>
          <h2>☀ سەنڕایز ١٢ی زیرەک</h2>
          <p>بەتەواوی ئۆفلاین و ئامادە بۆ هێنانی ١٠٠ لە تاقیکردنەوەی وزاری!</p>
          <div class="hero-badges">
            <span class="hero-pill">🎯 ٥٠ پرسیار × ٢ نمرە = ١٠٠ نمرە</span>
            <span class="hero-pill">🔥 مەنهەجی پاکی ٢٠٢٧ (Units 1,2,3,5,6 + Ep 1–7)</span>
            <span class="hero-pill">🔊 خوێندنەوەی دەنگیی بەریتانی</span>
            <span class="hero-pill">🖨 ئامادە بۆ چاپکردن وەک کتێبی PDF</span>
          </div>
        </div>
        <div class="hero-author-col">
          <img src="assets/mamosta-abdulqadir.png" alt="مامۆستا عبدالقادر ابراهیم كاملا" class="hero-author-img" />
          <div class="hero-author-card">
            <div class="hero-author-name">مامۆستا عبدالقادر ابراهیم كاملا</div>
            <a href="tel:07503199157" class="hero-author-phone en">📞 07503199157</a>
          </div>
        </div>
      </section>

      <div class="grid-4" style="margin-bottom: 20px;">
        <div class="stat-card">
          <div class="stat-big">${pct}%</div>
          <div class="stat-label">ئامادەیی گشتیی وزاری</div>
        </div>
        <div class="stat-card">
          <div class="stat-big">${mastered} / 21</div>
          <div class="stat-label">نەخشەی ڕێزمانی تەواوکراو</div>
        </div>
        <div class="stat-card">
          <div class="stat-big">${mistCount}</div>
          <div class="stat-label">هەڵە لە دەفتەری دووبارەکردنەوە</div>
        </div>
        <div class="stat-card">
          <div class="stat-big" style="font-size:1.35rem">${lastExam}</div>
          <div class="stat-label">دوا نمرەی سیمولەیتەری وزاری</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">📊 دابەشبوونی ١٠٠ نمرەی تاقیکردنەوەی وزاریی پۆلی ١٢</h3>
          <button class="btn-accent" id="goSimBtn">🚀 دەستپێکردنی سیمولەیتەری ٥٠ پرسیار</button>
        </div>
        <div class="grid-3">
          <div class="lock-card gold"><strong>١. ڕێزمان (Grammar):</strong> ٣٦–٤٤ نمرە (١٨–٢٢ پرسیار)</div>
          <div class="lock-card" style="background:var(--primary-soft)"><strong>٢. خوێندنەوە و گوێگرتن:</strong> ١٦–٢٠ نمرە (٨–١٠ پرسیار)</div>
          <div class="lock-card" style="background:var(--purple-soft)"><strong>٣. دوورگەی گەنجینە (Ep 1–7):</strong> ١٤–١٦ نمرە (٧–٨ پرسیار)</div>
          <div class="lock-card" style="background:var(--teal-soft)"><strong>٤. دەنگەکان (Sounds):</strong> ١٠ نمرە (٥ پرسیار)</div>
          <div class="lock-card" style="background:var(--success-soft)"><strong>٥. وشەسازی و AB:</strong> ٨–١٠ نمرە (٤–٥ پرسیار)</div>
          <div class="lock-card trap"><strong>٦. پاسجی دەرەکی:</strong> ٨–١٠ نمرە (٤–٥ پرسیار)</div>
        </div>
      </div>

      <h3 style="margin: 18px 0 12px; color: var(--primary); font-size: 1.2rem;">✨ هەر ٧ داهێنانەکە — کلیک بکە بۆ کردنەوە:</h3>
      <div class="grid-2">
        ${innovations
          .map(
            (inv) => `
          <div class="card" style="cursor:pointer; margin-bottom:0;" data-jump="${inv.id}">
            <div class="card-header" style="margin-bottom:8px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="nav-num" style="background:var(--primary);color:#fff;">${inv.num}</span>
                <strong style="font-size:1.02rem;color:var(--primary);">${inv.title}</strong>
              </div>
              <span class="badge badge-trap">${inv.badge}</span>
            </div>
            <p style="font-size:0.89rem;color:var(--text-muted);margin-bottom:10px;">${inv.desc}</p>
            <span class="btn-outline" style="padding:5px 12px;font-size:0.8rem;">کردنەوەی داهێنانی ${inv.num} ←</span>
          </div>`
          )
          .join("")}
      </div>
    `;

    root.querySelectorAll("[data-jump]").forEach((el) => {
      el.addEventListener("click", () => setView(el.dataset.jump));
    });
    const simBtn = root.querySelector("#goSimBtn");
    if (simBtn) simBtn.addEventListener("click", () => setView("simulator"));
  }

  // =========================================================================
  // INNOVATION 1: 21 GRAMMAR DECISION TREES + X-RAY ELIMINATOR
  // =========================================================================
  function renderGrammar(root) {
    const allTopics = window.SUNRISE_GRAMMAR || [];
    const filtered = state.grammarUnitFilter === "all"
      ? allTopics
      : allTopics.filter((t) => String(t.unit) === String(state.grammarUnitFilter));

    let active = allTopics.find((t) => t.id === state.grammarId) || filtered[0] || allTopics[0];
    if (!filtered.some((t) => t.id === active.id) && filtered.length) {
      active = filtered[0];
      state.grammarId = active.id;
    }

    const isMastered = state.masteredTopics.includes(active.id);
    const topicIdx = allTopics.findIndex((t) => t.id === active.id) + 1;
    const visualHtml = typeof window.renderGrammarInfographicVisual === "function"
      ? window.renderGrammarInfographicVisual(active.id)
      : "";
    const qMap = {};
    (active.questions || []).forEach((q) => (qMap[q.id] = q));

    root.innerHTML = `
      <section class="hero-banner">
        <h2>١. ئینفۆگرافیکە دیزاینکراوەکانی ڕێزمان (٢١ پۆستەری بینراو + تیشکی ئێکس)</h2>
        <p>لەجیاتی ١٣٣ لاپەڕە یاسای وشک: هەر ٢١ یاسای ڕێزمانی سەنڕایز ١٢ کراونەتە پۆستەری ئینفۆگرافیکی ڕەنگاوڕەنگ و بینراو (هەرەم، پێوەر، هێڵی کات، پلیکانە و لێگۆی ڕستە) + پرسیارەکانی ٢٠٢٥–٢٠٢٦.</p>
        <div class="banner-signature"><span>🎁 دیاری مامۆستا عبدالقادر ابراهیم كاملا</span> • <a href="tel:07503199157" class="en">📞 07503199157</a></div>
      </section>

      <div class="tabs no-print">
        ${[
          ["all", "هەموو ٢١ ئینفۆگرافیکەکە"],
          ["1", "Unit 1 (٦ پۆستەر)"],
          ["2", "Unit 2 (٤ پۆستەر)"],
          ["3", "Unit 3 (٣ پۆستەر)"],
          ["5", "Unit 5 (٤ پۆستەر)"],
          ["6", "Unit 6 (٤ پۆستەر)"]
        ]
          .map(
            ([val, lbl]) =>
              `<button class="tab-btn ${String(state.grammarUnitFilter) === val ? "active" : ""}" data-ufilter="${val}">${lbl}</button>`
          )
          .join("")}
      </div>

      <div class="grammar-layout">
        <aside class="topic-list-panel no-print">
          ${filtered
            .map((t) => {
              const done = state.masteredTopics.includes(t.id);
              return `
              <button class="topic-btn ${t.id === active.id ? "active" : ""}" data-tid="${t.id}">
                <div class="topic-btn-top">
                  <span>${done ? "✅ " : ""}${escapeHtml(t.titleKu)}</span>
                  <span class="badge ${t.heat === "hot" ? "badge-hot" : "badge-cool"}">🔥 ${t.wzariCount}</span>
                </div>
                <small class="en">${escapeHtml(t.lesson)} • ${escapeHtml(t.titleEn)}</small>
              </button>`;
            })
            .join("")}
        </aside>

        <div>
          <article class="infographic-poster poster-u${active.unit}">
            <div class="poster-head">
              <div class="poster-head-top">
                <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                  <span class="poster-num-pill">🎨 ئینفۆگرافیکی ${toKuNum(topicIdx)} لە ٢١</span>
                  <span class="poster-num-pill en">${escapeHtml(active.lesson)}</span>
                  <span class="poster-heat-pill">🔥 ${active.wzariCount} پرسیاری وزاری (٢٠١٤–٢٠٢٦)</span>
                </div>
                <div class="poster-head-actions no-print">
                  <button id="toggleMasterBtn" class="poster-action-btn ${isMastered ? "mastered-on" : ""}">
                    ${isMastered ? "✅ تەواوکراوە (Mastered)" : "☐ نیشانەکردن وەک تەواوکراو"}
                  </button>
                  <button id="printPosterBtn" class="poster-action-btn">🖨 چاپی ئەم پۆستەرە</button>
                </div>
              </div>
              <h3 class="poster-title-ku">${escapeHtml(active.titleKu)}</h3>
              <div class="poster-title-en en">${escapeHtml(active.titleEn)}</div>
              <div class="poster-summary-pill">💡 ${escapeHtml(active.summaryKu)}</div>
            </div>

            <div class="poster-body">
              ${visualHtml}

              <div class="info-steps-heading">🧭 هەنگاوەکانی بڕیاردانی ١٠ چرکەیی لەناو هۆڵی تاقیکردنەوەدا:</div>
              <div class="info-steps-track">
                ${active.steps
                  .map(
                    (st, i) => `
                  <div class="info-step-card ${st.style === "gold" ? "step-gold" : st.style === "red" ? "step-red" : st.style === "green" ? "step-green" : ""}">
                    <div class="info-step-head">
                      <span class="step-circle">${toKuNum(i + 1)}</span>
                      <div>
                        <span class="badge badge-cool" style="margin-bottom:2px;">${escapeHtml(st.badge)}</span>
                        <div style="font-weight:800;font-size:0.93rem;color:var(--primary);">${escapeHtml(st.title)}</div>
                      </div>
                    </div>
                    <div style="white-space:pre-line;font-size:0.87rem;line-height:1.58;">${escapeHtml(st.desc)}</div>
                    ${st.formula ? `<div class="formula-box" style="white-space:pre-wrap;">${escapeHtml(st.formula)}</div>` : ""}
                  </div>`
                  )
                  .join("")}
              </div>

              <div class="lock-grid">
                <div class="lock-card gold">
                  <strong>🔑 قوفڵە زێڕینەکان (Golden Locks):</strong>
                  <ul style="margin:6px 18px 0 0;">
                    ${active.locks.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}
                  </ul>
                </div>
                <div class="lock-card trap">
                  <strong>⚠️ تەڵەکانی وزاری (٢٠٢٥–٢٠٢٦):</strong>
                  <ul style="margin:6px 18px 0 0;">
                    ${active.traps.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}
                  </ul>
                </div>
              </div>
            </div>

            <footer class="poster-footer">
              <span>✨ پۆستەری ئینفۆگرافیکی ڕێزمان — سەنڕایز ١٢ی زیرەک</span>
              <span>🎁 دیاری مامۆستا عبدالقادر ابراهیم كاملا • <a href="tel:07503199157" class="en">📞 07503199157</a></span>
            </footer>
          </article>

          <div class="card">
            <div class="card-header">
              <h4 class="card-title">🩻 تاقیگەی تیشکی ئێکس — پرسیارە ڕاستەقینەکانی وزاری بۆ ئەم بابەتە</h4>
            </div>
            ${active.questions.map((q) => renderMcqCard(q, "grammar", active.lesson)).join("")}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-ufilter]").forEach((b) => {
      b.addEventListener("click", () => {
        state.grammarUnitFilter = b.dataset.ufilter;
        saveState();
        render();
      });
    });
    root.querySelectorAll("[data-tid]").forEach((b) => {
      b.addEventListener("click", () => {
        state.grammarId = b.dataset.tid;
        saveState();
        render();
      });
    });
    const mBtn = root.querySelector("#toggleMasterBtn");
    if (mBtn) {
      mBtn.addEventListener("click", () => {
        const idx = state.masteredTopics.indexOf(active.id);
        if (idx >= 0) state.masteredTopics.splice(idx, 1);
        else state.masteredTopics.push(active.id);
        saveState();
        showToast(idx >= 0 ? "نیشانەی تەواوبوون لابرا." : "✅ بژیت! ئەم ئینفۆگرافیکەت تەواو کرد!");
        render();
      });
    }
    const pBtn = root.querySelector("#printPosterBtn");
    if (pBtn) {
      pBtn.addEventListener("click", () => {
        showToast("🖨 پۆستەری ئینفۆگرافیکەکە ئامادەیە بۆ چاپکردن وەک PDF!");
        if (window.AndroidBridge && typeof window.AndroidBridge.printPage === "function") {
          window.AndroidBridge.printPage();
        } else if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosPrint) {
          window.webkit.messageHandlers.iosPrint.postMessage("poster");
        } else {
          window.print();
        }
      });
    }
    bindMcqHandlers(root, qMap);
  }

  // =========================================================================
  // INNOVATION 2: UNIFIED UNIT WORLDS + MISSING AUDIO + WORD FAMILIES + FILTER
  // =========================================================================
  function renderUnits(root) {
    const meta = window.SUNRISE_UNITS_META;
    const activeUnit = meta.units.find((u) => u.num === state.activeUnitNum) || meta.units[0];

    let bodyHtml = "";
    if (state.unitTab === "filter") {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🎯 فلتەری گرنگیی وزاری ٢٠٢٧ (جیاکردنەوەی زێڕ لە تەڵەزگە)</h3>
          </div>
          <p style="margin-bottom:14px;color:var(--text-muted);">نزیکەی ٤٠٪ی کتێبە فەرمییەکان (SB & AB) لە وزاریی ئێستادا نایەنەوە! ئەم خشتەیە ڕێگری دەکات لە بەفیڕۆدانی کاتەکەت:</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>بەشەکانی کتێبی فەرمی</th><th>دۆخی وزاری ٢٠٢٧</th><th>تێبینیی ورد</th></tr></thead>
              <tbody>
                ${meta.syllabusFilter
                  .map(
                    (row) => `
                  <tr>
                    <td class="en" style="font-weight:700;">${escapeHtml(row.item)}</td>
                    <td><span class="badge ${row.status === "hot" ? "badge-hot" : row.status === "trap" ? "badge-trap" : "badge-skip"}">${escapeHtml(row.label)}</span></td>
                    <td>${escapeHtml(row.note)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (state.unitTab === "pos") {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🔎 ئامێری ناسینەوەی بەشەکانی ئاخاوتن (پێش بۆشایی و دوای بۆشایی!)</h3>
          </div>
          <p style="margin-bottom:14px;color:var(--text-muted);">تەنانەت ئەگەر مانای ڕستەکەش بە تەواوی نەزانیت، بەم ٦ یاسایە لە ٢ چرکەدا دەزانیت بۆشاییەکە (ناو، کار، هاوەڵناو یان هاوەڵکار)ی دەوێت:</p>
          <div class="grid-2">
            ${meta.posDetector
              .map(
                (p) => `
              <div class="lock-card" style="background:var(--surface-alt);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                  <strong>${escapeHtml(p.slot)}</strong>
                  <span class="badge badge-ok">← ${escapeHtml(p.pick)}</span>
                </div>
                <div class="formula-box" style="margin-top:4px;font-size:0.83rem;">${escapeHtml(p.trigger)}</div>
                <div class="en" style="margin-top:6px;font-size:0.88rem;color:var(--primary);font-weight:700;">e.g. ${escapeHtml(p.example)}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else {
      const grammarLinks = (window.SUNRISE_GRAMMAR || []).filter((g) => activeUnit.grammarIds.includes(g.id));
      bodyHtml = `
        <div class="tabs no-print">
          ${meta.units
            .map(
              (u) =>
                `<button class="tab-btn ${u.num === activeUnit.num ? "active" : ""}" data-unum="${u.num}">Unit ${u.num} — ${escapeHtml(u.titleKu.split(":")[1] || u.titleKu)}</button>`
            )
            .join("")}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title" style="font-size:1.3rem;">${escapeHtml(activeUnit.titleKu)}</h3>
              <div class="en" style="color:var(--text-muted);font-weight:700;">${escapeHtml(activeUnit.titleEn)}</div>
            </div>
            <span class="badge badge-hot">🎯 ${escapeHtml(activeUnit.examWeight)}</span>
          </div>

          <div style="margin-bottom:16px;">
            <strong style="display:block;margin-bottom:8px;">⚡ لینکە خێراکانی ئینفۆگرافیکی ڕێزمانی ئەم یونتە:</strong>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${grammarLinks
                .map(
                  (g) =>
                    `<button class="btn-soft jump-grammar" data-gid="${g.id}">🎨 ${escapeHtml(g.titleKu)} (🔥 ${g.wzariCount})</button>`
                )
                .join("")}
            </div>
          </div>

          ${
            activeUnit.visuals && activeUnit.visuals.length
              ? `
          <h4 style="margin:14px 0 8px;color:var(--primary);">🖼️ وێنە ڕەسەنە کوالیتی-بەرزەکانی کتێب بۆ کەسایەتی و شوێنەکانی ئەم یونتە (کلیک بکە بۆ گەورەکردن):</h4>
          <div class="visual-gallery">
            ${activeUnit.visuals
              .map(
                (v) => `
              <div class="visual-tile" data-zoom-src="${escapeHtml(v.img)}" data-zoom-cap="${escapeHtml(v.cap)}">
                <div class="visual-thumb-wrap">
                  <img class="visual-thumb" src="${escapeHtml(v.img)}" alt="${escapeHtml(v.cap)}" loading="lazy" />
                  <span class="zoom-pill">🔍 گەورەکردن</span>
                </div>
                <div class="visual-cap">${escapeHtml(v.cap)}</div>
              </div>`
              )
              .join("")}
          </div>`
              : ""
          }

          <h4 style="margin:16px 0 10px;color:var(--primary);">🎧 دەقی تراکە دەنگییە ونبووەکانی کتێبی قوتابی (Audio Scripts — دووزمانە):</h4>
          ${activeUnit.missingAudio
            .map(
              (tr) => `
            <div class="lock-card" style="background:var(--surface-alt);margin-bottom:12px;">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                <strong>${escapeHtml(tr.titleKu)}</strong>
                <span class="badge badge-purple en">${escapeHtml(tr.track)}</span>
              </div>
              ${tr.lines
                .map(
                  (ln) => `
                <div style="padding:8px 10px;background:var(--surface);border-radius:8px;margin-bottom:6px;border-right:3px solid var(--accent);">
                  <div class="en-block" style="font-weight:700;font-size:0.9rem;color:var(--primary);">${escapeHtml(ln.sp)}: <span style="font-weight:500;color:var(--text);">${escapeHtml(ln.en)}</span></div>
                  <div style="font-size:0.86rem;color:var(--text-muted);margin-top:3px;">${escapeHtml(ln.ku)}</div>
                </div>`
                )
                .join("")}
            </div>`
            )
            .join("")}

          <h4 style="margin:18px 0 10px;color:var(--primary);">📚 کارتی خێزانی وشەکانی ئەم یونتە (SB Reference + Activity Book):</h4>
          <div class="table-wrap" style="margin-bottom:16px;">
            <table class="data-table">
              <thead><tr><th>کار (Verb)</th><th>ناوی شت (Noun Thing)</th><th>ناوی کەسی (Person)</th><th>هاوەڵناو (Adj)</th><th>مانا و تەڵە</th></tr></thead>
              <tbody>
                ${activeUnit.wordFamilies
                  .map(
                    (w) => `
                  <tr>
                    <td class="en" style="font-weight:700;">${escapeHtml(w.verb)}</td>
                    <td class="en">${escapeHtml(w.thing)}</td>
                    <td class="en" style="color:var(--primary);font-weight:700;">${escapeHtml(w.person)}</td>
                    <td class="en">${escapeHtml(w.adj)}</td>
                    <td>${escapeHtml(w.ku)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <h4 style="margin:18px 0 10px;color:var(--danger);">⚔️ وشە نزیک و تەڵەدارەکانی ئەم یونتە (Confusing Pairs & Definitions):</h4>
          <div class="grid-2" style="margin-bottom:14px;">
            ${activeUnit.confusingPairs
              .map(
                (cp) => `
              <div class="lock-card trap">
                <div class="en" style="font-weight:800;font-size:0.93rem;color:var(--danger);margin-bottom:4px;">${escapeHtml(cp.pair)}</div>
                <div style="font-size:0.86rem;">${escapeHtml(cp.rule)}</div>
              </div>`
              )
              .join("")}
          </div>

          <div class="lock-card gold">
            <strong>🔗 گرنگترین جووتەوشە و دەستەواژەکانی ئەم یونتە (Collocations):</strong>
            <div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:6px;">
              ${activeUnit.collocations.map((c) => `<span class="badge badge-cool en">${escapeHtml(c)}</span>`).join("")}
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <section class="hero-banner">
        <h2>٢. سیستەمی «یونتێک = جیهانێک» + فلتەری وزاری ٢٠٢٧</h2>
        <p>چیتر پێویستت بە گەڕان نییە لە نێوان SB12 و AB12 و ٤ شوێنی جیاوازی مەلزەمەدا — هەموو تراکە دەنگییە ونبووەکان، فەرهەنگی کۆتایی کتێب و وشەسازی لەناو یونتەکەی خۆیدا کۆکراوەتەوە!</p>
        <div class="banner-signature"><span>🎁 دیاری مامۆستا عبدالقادر ابراهیم كاملا</span> • <a href="tel:07503199157" class="en">📞 07503199157</a></div>
      </section>
      <div class="tabs no-print">
        <button class="tab-btn ${state.unitTab === "worlds" ? "active" : ""}" data-utab="worlds">🌍 ٥ جیهانی یونتەکان</button>
        <button class="tab-btn ${state.unitTab === "filter" ? "active" : ""}" data-utab="filter">🎯 فلتەری وزاری ٢٠٢٧</button>
        <button class="tab-btn ${state.unitTab === "pos" ? "active" : ""}" data-utab="pos">🔎 ئامێری پێش/دوای بۆشایی</button>
      </div>
      ${bodyHtml}
    `;

    root.querySelectorAll("[data-utab]").forEach((b) => {
      b.addEventListener("click", () => { state.unitTab = b.dataset.utab; saveState(); render(); });
    });
    root.querySelectorAll("[data-unum]").forEach((b) => {
      b.addEventListener("click", () => { state.activeUnitNum = Number(b.dataset.unum); saveState(); render(); });
    });
    root.querySelectorAll(".jump-grammar").forEach((b) => {
      b.addEventListener("click", () => {
        state.grammarId = b.dataset.gid;
        state.grammarUnitFilter = "all";
        setView("grammar");
      });
    });
  }

  // =========================================================================
  // INNOVATION 3: VISUAL FACT ENGINE (MATRIX, AZAD CALENDAR, 20 CHARACTERS, 4Rs)
  // =========================================================================
  function renderFacts(root) {
    const F = window.SUNRISE_FACTS;
    let bodyHtml = "";

    if (state.factsTab === "matrix") {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🖼️ ئەلبوومی کوالیتی-بەرزی هەموو ١٢ شوێن و دیمەنەکەی Reading & Listening</h3>
            <span class="badge badge-cool">🔍 کلیک لە هەر وێنەیەک بکە بۆ گەورەکردن</span>
          </div>
          <div class="places-gallery-grid">
            ${(F.placesGallery || [])
              .map(
                (pl) => `
              <div class="visual-tile" data-zoom-src="${escapeHtml(pl.img)}" data-zoom-cap="${escapeHtml(pl.name + " — " + pl.caption)}">
                <div class="visual-thumb-wrap">
                  <img class="visual-thumb" src="${escapeHtml(pl.img)}" alt="${escapeHtml(pl.name)}" loading="lazy" />
                  <span class="visual-unit-tag en">${escapeHtml(pl.unit)}</span>
                  <span class="zoom-pill">🔍 HD</span>
                </div>
                <div class="visual-cap">
                  <strong>${escapeHtml(pl.name)}</strong>
                  <span>${escapeHtml(pl.caption)}</span>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🏛 پۆستەری بەراوردیی ٤ شوێنەوارە سەرەکییەکە لە یەک تەماشاکردندا!</h3>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>زانیاری</th>
                  <th>Stonehenge (ستۆنهێنج)</th>
                  <th>Pyramid of Khufu (هەرەمی خۆفۆ)</th>
                  <th>Erbil Citadel (قەڵای هەولێر)</th>
                  <th>New York & ESB</th>
                </tr>
              </thead>
              <tbody>
                ${F.landmarksMatrix
                  .map(
                    (r) => `
                  <tr>
                    <td style="font-weight:800;color:var(--primary);">${escapeHtml(r.field)}</td>
                    <td>${escapeHtml(r.stonehenge)}</td>
                    <td>${escapeHtml(r.khufu)}</td>
                    <td>${escapeHtml(r.citadel)}</td>
                    <td>${escapeHtml(r.ny)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">🔢 تەڵەی ژمارە لێکچووەکان (قەت تێکەڵیان مەکە!)</h3>
          <div class="grid-2">
            ${F.numberTraps
              .map(
                (n) => `
              <div class="lock-card gold">
                <div class="en" style="font-size:1.05rem;font-weight:900;color:var(--danger);margin-bottom:3px;">${escapeHtml(n.num)}</div>
                <div style="font-size:0.87rem;">${escapeHtml(n.meaning)}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (state.factsTab === "calendar") {
      const sel = F.azadCalendar[state.activeCalDay] || F.azadCalendar[0];
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">📅 ڕۆژژمێری کارلێککاری هەفتەکەی ئازاد لە نیویۆرک (شەممە ← پێنجشەممە)</h3>
          </div>
          <p style="margin-bottom:14px;color:var(--text-muted);">کلیک لەسەر هەر ڕۆژێک بکە بۆ بینینی تەڵە وزارییەکەی (بەتایبەت چوارشەممە کە پرسیاری ٢٠٢٥ بوو!):</p>
          <div class="calendar-grid" style="margin-bottom:16px;">
            ${F.azadCalendar
              .map(
                (d, idx) => `
              <div class="cal-day ${idx === state.activeCalDay ? "active" : ""}" data-cal="${idx}">
                <div class="cal-day-head">
                  <span>${escapeHtml(d.day)}</span>
                  <span class="en" style="font-size:0.75rem;color:var(--accent);">${escapeHtml(d.enDay.split(" ")[0])}</span>
                </div>
                <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(d.events[0].slice(0, 72))}...</div>
              </div>`
              )
              .join("")}
          </div>

          <div class="lock-card" style="background:var(--primary-soft);border-color:var(--primary);">
            <div class="cal-detail-flex">
              ${
                sel.img
                  ? `
              <div class="cal-photo-wrap" data-zoom-src="${escapeHtml(sel.img)}" data-zoom-cap="${escapeHtml(sel.day + " (" + sel.enDay + ")")}">
                <img class="cal-photo" src="${escapeHtml(sel.img)}" alt="${escapeHtml(sel.day)}" />
                <span class="zoom-pill">🔍 گەورەکردن</span>
              </div>`
                  : ""
              }
              <div class="cal-detail-body">
                <h4 style="color:var(--primary);margin-bottom:8px;">📌 ${escapeHtml(sel.day)} (<span class="en">${escapeHtml(sel.enDay)}</span>)</h4>
                <ul style="margin:0 20px 10px 0;">
                  ${sel.events.map((e) => `<li style="margin-bottom:4px;">${escapeHtml(e)}</li>`).join("")}
                </ul>
                <div class="lock-card trap" style="margin-top:8px;"><strong>⚠️ تەڵەی وزاری:</strong> ${escapeHtml(sel.trap)}</div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (state.factsTab === "chars") {
      const chars = state.charTeamFilter === "all"
        ? F.characters
        : F.characters.filter((c) => c.team === state.charTeamFilter);
      bodyHtml = `
        <div class="tabs no-print">
          ${[
            ["all", "هەموو ٢٠ کەسایەتییەکە"],
            ["ny", "تیمی نیویۆرک و کوردستان"],
            ["school", "تیمی قوتابخانەی دەیڵ"],
            ["food", "تیمی قەیرانی خۆراک (U5)"],
            ["it", "تیمی تەکنەلۆژیا و زاناکان (U6)"]
          ]
            .map(([k, lbl]) => `<button class="tab-btn ${state.charTeamFilter === k ? "active" : ""}" data-ct="${k}">${lbl}</button>`)
            .join("")}
        </div>
        <div class="grid-2">
          ${chars
            .map(
              (c) => `
            <div class="char-card team-${c.team}">
              <div class="char-card-top">
                ${
                  c.img
                    ? `<img class="char-avatar-lg" src="${escapeHtml(c.img)}" alt="${escapeHtml(c.name)}" loading="lazy" data-zoom-src="${escapeHtml(c.img)}" data-zoom-cap="${escapeHtml(c.name + " — " + c.role)}" />`
                    : ""
                }
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                    <strong class="en" style="font-size:1.05rem;color:var(--primary);">${escapeHtml(c.name)}</strong>
                    <span class="badge badge-cool">${escapeHtml(c.teamLabel)}</span>
                  </div>
                  <div style="font-size:0.85rem;font-weight:700;line-height:1.45;">${escapeHtml(c.role)}</div>
                </div>
              </div>
              <div class="speech-bubble en-block">“${escapeHtml(c.quote)}”</div>
              <div style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(c.fact)}</div>
            </div>`
            )
            .join("")}
        </div>
      `;
    } else if (state.factsTab === "whosaid") {
      const score = F.whoSaidQuiz.filter((q, i) => whoSaidAnswers[i] === q.answer).length;
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🎤 یاریی خێرای «کێ ئەمەی وتووە؟» (Who Said This?)</h3>
            <span class="badge badge-ok">نمرەکەت: ${score} / ${F.whoSaidQuiz.length}</span>
          </div>
          ${F.whoSaidQuiz
            .map((q, i) => {
              const picked = whoSaidAnswers[i];
              const speakerObj = F.characters.find((c) => c.name === q.answer || c.name.includes(q.answer));
              return `
              <div class="mcq-card">
                <div class="mcq-meta"><span class="badge badge-trap">${escapeHtml(q.year)}</span></div>
                <div class="mcq-stem">${escapeHtml(q.quote)}</div>
                <div class="mcq-options">
                  ${q.options
                    .map((op) => {
                      let cls = "";
                      if (picked) {
                        if (op === q.answer) cls = "correct";
                        else if (op === picked) cls = "wrong";
                      }
                      return `<button class="mcq-opt ${cls}" data-ws-idx="${i}" data-ws-val="${escapeHtml(op)}">${escapeHtml(op)}</button>`;
                    })
                    .join("")}
                </div>
                ${
                  picked && speakerObj && speakerObj.img
                    ? `
                <div class="whosaid-reveal">
                  <img src="${escapeHtml(speakerObj.img)}" alt="${escapeHtml(q.answer)}" data-zoom-src="${escapeHtml(speakerObj.img)}" data-zoom-cap="${escapeHtml(speakerObj.name + " — " + speakerObj.role)}" />
                  <span>✅ خاوەنی ڕاستەقینەی وتەکە: <strong class="en">${escapeHtml(q.answer)}</strong> — ${escapeHtml(speakerObj.role)}</span>
                </div>`
                    : ""
                }
              </div>`;
            })
            .join("")}
        </div>
      `;
    } else {
      // 4Rs + Dr. Sally Dale
      const rScore = F.fourRsItems.filter((it, i) => fourRsAnswers[i] === it.cat).length;
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">♻️ پۆلێنکەری کارلێککاری 4Rs (Reduce / Repair / Reuse / Recycle)</h3>
            <span class="badge badge-ok">ڕاستەکان: ${rScore} / ${F.fourRsItems.length}</span>
          </div>
          <p style="margin-bottom:12px;color:var(--text-muted);">بۆ هەر نموونەیەکی وزاری دیاری بکە هی کام لە چوار (R)ـەکانە:</p>
          ${F.fourRsItems
            .map((it, i) => {
              const picked = fourRsAnswers[i];
              return `
              <div style="padding:11px 13px;background:var(--surface-alt);border-radius:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div>
                  <div class="en-block" style="font-weight:700;font-size:0.9rem;">${escapeHtml(it.text)}</div>
                  ${picked ? `<div style="font-size:0.82rem;margin-top:3px;color:${picked === it.cat ? "var(--success)" : "var(--danger)"};font-weight:700;">${picked === it.cat ? "✅ " : "❌ "}${escapeHtml(it.ku)}</div>` : ""}
                </div>
                <div style="display:flex;gap:5px;flex-wrap:wrap;">
                  ${["Reduce", "Repair", "Reuse", "Recycle"]
                    .map(
                      (c) =>
                        `<button class="btn-soft ${picked === c ? (c === it.cat ? "btn-success" : "btn-danger") : ""}" data-r-idx="${i}" data-r-cat="${c}">${c}</button>`
                    )
                    .join("")}
                </div>
              </div>`;
            })
            .join("")}
        </div>

        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">🧠 ئامۆژگارییە وزارییەکانی د. سالی دەیڵ (Unit 2 Reading)</h3>
          <div class="grid-2">
            ${F.sallyDaleTips
              .map(
                (t) => `
              <div class="lock-card" style="background:var(--surface-alt);">
                <div class="en" style="font-weight:800;color:var(--primary);margin-bottom:4px;">✓ ${escapeHtml(t.tip)}</div>
                <div style="font-size:0.86rem;">${escapeHtml(t.ku)}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <section class="hero-banner">
        <h2>٣. بزوێنەری زانیارییە بینراوەکان (Reading & Listening • ١٦–٢٠ نمرە)</h2>
        <p>لەجیاتی ٧٠ لاپەڕە دەقی پەرتەوازە: بەراوردی وێنەیی ٤ شوێنەوارەکە، ڕۆژژمێری ئازاد، کارتی ٢٠ کەسایەتییەکە و یاریی خێرای وتەکان و 4Rs!</p>
        <div class="banner-signature"><span>🎁 دیاری مامۆستا عبدالقادر ابراهیم كاملا</span> • <a href="tel:07503199157" class="en">📞 07503199157</a></div>
      </section>
      <div class="tabs no-print">
        <button class="tab-btn ${state.factsTab === "matrix" ? "active" : ""}" data-ftab="matrix">🏛 بەراوردی ٤ شوێنەوار و ژمارەکان</button>
        <button class="tab-btn ${state.factsTab === "calendar" ? "active" : ""}" data-ftab="calendar">📅 ڕۆژژمێری ئازاد</button>
        <button class="tab-btn ${state.factsTab === "chars" ? "active" : ""}" data-ftab="chars">👥 ٢٠ کەسایەتییەکە</button>
        <button class="tab-btn ${state.factsTab === "whosaid" ? "active" : ""}" data-ftab="whosaid">🎤 یاریی «کێ وتی؟»</button>
        <button class="tab-btn ${state.factsTab === "fourrs" ? "active" : ""}" data-ftab="fourrs">♻️ پۆلێنی 4Rs + د. سالی</button>
      </div>
      ${bodyHtml}
    `;

    root.querySelectorAll("[data-ftab]").forEach((b) => {
      b.addEventListener("click", () => { state.factsTab = b.dataset.ftab; saveState(); render(); });
    });
    root.querySelectorAll("[data-cal]").forEach((el) => {
      el.addEventListener("click", () => { state.activeCalDay = Number(el.dataset.cal); saveState(); render(); });
    });
    root.querySelectorAll("[data-ct]").forEach((b) => {
      b.addEventListener("click", () => { state.charTeamFilter = b.dataset.ct; saveState(); render(); });
    });
    root.querySelectorAll("[data-ws-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.wsIdx);
        const val = b.dataset.wsVal;
        whoSaidAnswers[idx] = val;
        const q = F.whoSaidQuiz[idx];
        recordPracticeResult("ws-" + idx, val === q.answer, {
          cat: "reading", source: "Who Said This?", stem: q.quote, correctText: q.answer, why: `خاوەنی ئەم وتەیە: ${q.answer}`
        });
        render();
      });
    });
    root.querySelectorAll("[data-r-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.rIdx);
        const cat = b.dataset.rCat;
        fourRsAnswers[idx] = cat;
        const it = F.fourRsItems[idx];
        recordPracticeResult("4r-" + idx, cat === it.cat, {
          cat: "reading", source: "4Rs", stem: it.text, correctText: it.cat, why: it.ku
        });
        render();
      });
    });
  }

  // =========================================================================
  // INNOVATION 4: TREASURE ISLAND STORYBOARD + ALLIANCE MAP + SPOT-THE-LIE
  // =========================================================================
  function renderTreasure(root) {
    const T = window.SUNRISE_TREASURE;
    let bodyHtml = "";

    if (state.treasureTab === "alliances") {
      bodyHtml = `
        <div class="grid-3">
          ${[
            ["good", "🛡️ بەرەی چاکە (هەقیقەتخوازەکان)", "badge-ok"],
            ["neutral", "🧀 بەرەی بێلایەن / کلیلی گەنجینە", "badge-trap"],
            ["pirate", "🏴‍☠️ بەرەی چەتە دەریاییەکان", "badge-hot"]
          ]
            .map(([side, label, badgeCls]) => {
              const list = T.alliances.filter((a) => a.side === side);
              return `
              <div class="card" style="margin-bottom:0;">
                <div style="margin-bottom:12px;"><span class="badge ${badgeCls}" style="font-size:0.86rem;">${label}</span></div>
                ${list
                  .map(
                    (a) => `
                  <div style="padding:11px;background:var(--surface-alt);border-radius:10px;margin-bottom:10px;">
                    ${
                      a.img
                        ? `<img class="alliance-photo" src="${escapeHtml(a.img)}" alt="${escapeHtml(a.name)}" loading="lazy" data-zoom-src="${escapeHtml(a.img)}" data-zoom-cap="${escapeHtml(a.name + " — " + a.role)}" />`
                        : ""
                    }
                    <div style="font-weight:800;font-size:0.98rem;color:var(--primary);">${a.icon} <span class="en">${escapeHtml(a.name)}</span></div>
                    <div style="font-size:0.82rem;font-weight:700;color:var(--accent);margin:2px 0 5px;">${escapeHtml(a.role)}</div>
                    <div style="font-size:0.84rem;white-space:pre-line;">${escapeHtml(a.traits)}</div>
                  </div>`
                  )
                  .join("")}
              </div>`;
            })
            .join("")}
        </div>
      `;
    } else if (state.treasureTab === "lies") {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🕵️ یاریی «درۆکە بدۆزەرەوە!» (بۆ تێکشکاندنی پرسیارەکانی ژماردنی هەڵە!)</h3>
          </div>
          <p style="margin-bottom:16px;color:var(--text-muted);">لە وزاری و کتێبی چالاکیدا (AB p.70–71) ڕستەیەک دەهێننەوە و دەپرسن «چەند هەڵە لەم ڕستەیەدایە؟». لێرە کلیک لەسەر وشە هەڵەکان بکە تا ڕاستییەکە دەربکەوێت:</p>
          ${T.spotTheLie
            .map((item) => {
              const totalLies = item.tokens.filter((tk) => tk.lie).length;
              const foundSet = lieFound[item.id] || new Set();
              const foundCount = [...foundSet].filter((idx) => item.tokens[idx] && item.tokens[idx].lie).length;
              return `
              <div class="mcq-card">
                <div class="mcq-meta">
                  <span class="badge badge-purple">${escapeHtml(item.episode)}</span>
                  <span class="badge ${foundCount === totalLies ? "badge-ok" : "badge-trap"}">دۆزراوە: ${foundCount} / ${totalLies} هەڵە</span>
                </div>
                <p style="font-size:0.87rem;margin-bottom:8px;font-weight:700;">${escapeHtml(item.noteKu)}</p>
                <div class="lie-sentence">
                  ${item.tokens
                    .map((tk, idx) => {
                      const clicked = foundSet.has(idx);
                      const cls = clicked ? (tk.lie ? "found-lie" : "false-alarm") : "";
                      return `<span class="lie-token ${cls}" data-lid="${item.id}" data-tidx="${idx}">${escapeHtml(tk.t)}${clicked && tk.lie ? ` <small style="color:var(--success);direction:rtl;">[✓ ${escapeHtml(tk.fix)}]</small>` : ""}</span>`;
                    })
                    .join(" ")}
                </div>
                <button class="btn-soft reveal-lies-btn" data-lid="${item.id}">💡 پیشاندانی هەموو هەڵەکان (${totalLies} هەڵە)</button>
              </div>`;
            })
            .join("")}
        </div>
      `;
    } else if (state.treasureTab === "author") {
      bodyHtml = `
        <div class="card">
          <div class="author-flex">
            ${
              T.author.img
                ? `<img class="author-photo" src="${escapeHtml(T.author.img)}" alt="${escapeHtml(T.author.name)}" data-zoom-src="${escapeHtml(T.author.img)}" data-zoom-cap="${escapeHtml(T.author.name)}" />`
                : ""
            }
            <div style="flex:1;min-width:240px;">
              <h3 class="card-title" style="margin-bottom:10px;">✍️ نووسەری چیرۆکەکە: <span class="en">${escapeHtml(T.author.name)}</span></h3>
              <ul style="margin:0 22px 0 0;">
                ${T.author.facts.map((f) => `<li style="margin-bottom:8px;">${escapeHtml(f)}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      `;
    } else {
      const ep = T.episodes.find((e) => e.num === state.activeEpisode) || T.episodes[0];
      bodyHtml = `
        <div class="tabs no-print">
          ${T.episodes
            .map((e) => `<button class="tab-btn ${e.num === ep.num ? "active" : ""}" data-ep="${e.num}">Episode ${e.num}</button>`)
            .join("")}
          <span class="badge badge-skip" style="align-self:center;">🧊 Episode 8 لابراوە لە ٢٠٢٧</span>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title" style="font-size:1.3rem;">${escapeHtml(ep.titleKu)}</h3>
              <div class="en" style="color:var(--text-muted);font-weight:700;">${escapeHtml(ep.titleEn)}</div>
            </div>
            <span class="badge badge-purple">🎬 ${ep.scenes.length} دیمەنی سەرەکی</span>
          </div>
          ${
            ep.gallery && ep.gallery.length
              ? `
          <div class="ep-gallery">
            ${ep.gallery
              .map(
                (g) => `
              <div class="ep-art-card" data-zoom-src="${escapeHtml(g.img)}" data-zoom-cap="${escapeHtml(ep.titleKu + " — " + g.cap)}">
                <div class="ep-art-img-wrap">
                  <img class="ep-art-img" src="${escapeHtml(g.img)}" alt="${escapeHtml(g.cap)}" loading="lazy" />
                  <span class="zoom-pill">🔍 بینینی تابلۆ بە HD</span>
                </div>
                <div class="ep-art-cap">🎨 ${escapeHtml(g.cap)}</div>
              </div>`
              )
              .join("")}
          </div>`
              : ""
          }
          <div class="storyboard-grid">
            ${ep.scenes
              .map(
                (sc) => `
              <div class="scene-panel">
                <div class="scene-banner">
                  <strong>${escapeHtml(sc.title)}</strong>
                  <span class="scene-icon">${sc.icon}</span>
                </div>
                <div class="scene-body">
                  <div class="en-block" style="font-size:0.88rem;font-weight:600;color:var(--primary);">${escapeHtml(sc.en)}</div>
                  <div style="font-size:0.88rem;white-space:pre-line;">${escapeHtml(sc.ku)}</div>
                  <div class="cause-effect">⚡ ${escapeHtml(sc.link)}</div>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <section class="hero-banner">
        <h2>٤. ستۆریبۆردی «دوورگەی گەنجینە» (Episodes 1–7 • ١٤–١٦ نمرە)</h2>
        <p>٦٧ لاپەڕە دەقی چیرۆک کورتکراوەتەوە بۆ ٢٥ دیمەنی وێنەیی + نەخشەی بەرەی چاکە و چەتەکان + یاریی «درۆکە بدۆزەرەوە!».</p>
        <div class="banner-signature"><span>🎁 دیاری مامۆستا عبدالقادر ابراهیم كاملا</span> • <a href="tel:07503199157" class="en">📞 07503199157</a></div>
      </section>
      <div class="tabs no-print">
        <button class="tab-btn ${state.treasureTab === "episodes" ? "active" : ""}" data-ttab="episodes">🎬 ستۆریبۆردی ئەڵقەکانی ١–٧</button>
        <button class="tab-btn ${state.treasureTab === "alliances" ? "active" : ""}" data-ttab="alliances">⚔️ نەخشەی بەرەکان و کەسایەتییەکان</button>
        <button class="tab-btn ${state.treasureTab === "lies" ? "active" : ""}" data-ttab="lies">🕵️ یاریی «درۆکە بدۆزەرەوە!»</button>
        <button class="tab-btn ${state.treasureTab === "author" ? "active" : ""}" data-ttab="author">✍️ ژیاننامەی نووسەر</button>
      </div>
      ${bodyHtml}
    `;

    root.querySelectorAll("[data-ttab]").forEach((b) => {
      b.addEventListener("click", () => { state.treasureTab = b.dataset.ttab; saveState(); render(); });
    });
    root.querySelectorAll("[data-ep]").forEach((b) => {
      b.addEventListener("click", () => { state.activeEpisode = Number(b.dataset.ep); saveState(); render(); });
    });
    root.querySelectorAll(".lie-token").forEach((el) => {
      el.addEventListener("click", () => {
        const lid = el.dataset.lid;
        const tidx = Number(el.dataset.tidx);
        if (!lieFound[lid]) lieFound[lid] = new Set();
        lieFound[lid].add(tidx);
        const item = T.spotTheLie.find((x) => x.id === lid);
        const tk = item.tokens[tidx];
        showToast(tk.lie ? `🎯 درۆکەت گرت! ڕاستەکەی: ${tk.fix}` : "ئەم بەشە هەڵە نییە — بەدوای وشە گۆڕاوەکەدا بگەڕێ!");
        render();
      });
    });
    root.querySelectorAll(".reveal-lies-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const lid = b.dataset.lid;
        const item = T.spotTheLie.find((x) => x.id === lid);
        lieFound[lid] = new Set(item.tokens.map((tk, i) => (tk.lie ? i : -1)).filter((i) => i >= 0));
        render();
      });
    });
  }

  // =========================================================================
  // INNOVATION 5: CLOSED-UNIVERSE TAP-TO-HEAR PHONICS LAB
  // =========================================================================
  function renderSounds(root) {
    const S = window.SUNRISE_SOUNDS;
    let bodyHtml = "";
    const duelMap = {};
    S.duels.forEach((d) => (duelMap[d.id] = d));

    if (state.soundsTab === "silent") {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🔇 پۆستەری یەک لاپەڕەیی هەموو پیتە بێدەنگەکانی سەنڕایز ١٢</h3>
            <span class="badge badge-ok">🔊 کلیک لەسەر هەر وشەیەک بکە بۆ بیستنی!</span>
          </div>
          <div class="grid-2">
            ${S.silentMatrix
              .map(
                (item) => `
              <div class="lock-card" style="background:var(--surface-alt);">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <strong class="en" style="font-size:1.05rem;color:var(--danger);">${escapeHtml(item.letter)}</strong>
                </div>
                <div style="font-size:0.85rem;white-space:pre-line;margin-bottom:8px;">${escapeHtml(item.ruleKu)}</div>
                <div style="margin-bottom:8px;">
                  ${item.words.map((w) => `<button class="sound-word-chip" data-speak="${escapeHtml(w)}">🔊 ${formatPhonicsWord(w)}</button>`).join("")}
                </div>
                <div style="font-size:0.8rem;color:var(--danger);font-weight:700;background:var(--danger-soft);padding:6px 9px;border-radius:7px;">⚠️ ${escapeHtml(item.exceptions)}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (state.soundsTab === "consonants") {
      bodyHtml = S.consonantBridges
        .map(
          (grp) => `
        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">🔤 ${escapeHtml(grp.group)}</h3>
          ${grp.items
            .map(
              (it) => `
            <div class="lock-card" style="background:var(--surface-alt);margin-bottom:10px;">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
                <span class="ipa">${escapeHtml(it.ipa)}</span>
                <span class="badge badge-trap">دەنگی کوردی: ${escapeHtml(it.kuSound)}</span>
              </div>
              <div style="font-size:0.86rem;white-space:pre-line;margin-bottom:8px;">${escapeHtml(it.rule)}</div>
              <div>
                ${it.words.map((w) => `<button class="sound-word-chip" data-speak="${escapeHtml(w)}">🔊 ${formatPhonicsWord(w)}</button>`).join("")}
              </div>
            </div>`
            )
            .join("")}
        </div>`
        )
        .join("");
    } else if (state.soundsTab === "vowels") {
      bodyHtml = S.vowelContrasts
        .map(
          (vc) => `
        <div class="card">
          <h3 class="card-title" style="margin-bottom:6px;">🎵 ${escapeHtml(vc.pair)}</h3>
          <p style="font-size:0.87rem;white-space:pre-line;color:var(--text-muted);margin-bottom:12px;">${escapeHtml(vc.ruleKu)}</p>
          <div class="grid-2">
            <div class="lock-card" style="background:var(--primary-soft);">
              <div style="margin-bottom:8px;"><span class="ipa">${escapeHtml(vc.left.ipa)}</span></div>
              ${vc.left.words.map((w) => `<button class="sound-word-chip" data-speak="${escapeHtml(w)}">🔊 ${formatPhonicsWord(w)}</button>`).join("")}
            </div>
            <div class="lock-card" style="background:var(--accent-soft);">
              <div style="margin-bottom:8px;"><span class="ipa">${escapeHtml(vc.right.ipa)}</span></div>
              ${vc.right.words.map((w) => `<button class="sound-word-chip" data-speak="${escapeHtml(w)}">🔊 ${formatPhonicsWord(w)}</button>`).join("")}
            </div>
          </div>
        </div>`
        )
        .join("");
    } else {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🎯 شەڕی ڕاداری دەنگ — پرسیارە ڕاستەقینەکانی وزاریی ٢٠٢٠–٢٠٢٦</h3>
          </div>
          ${S.duels.map((d) => renderMcqCard(d, "sounds", "Sounds Radar")).join("")}
        </div>
      `;
    }

    root.innerHTML = `
      <section class="hero-banner">
        <h2>٥. ڕاداری دەنگەکان — Tap-to-Hear Phonics Lab (١٠ نمرەی مسۆگەر!)</h2>
        <p>لەجیاتی ٣٣ لاپەڕەی بێدەنگ: کلیک لەسەر هەر وشەیەکی سەنڕایز ١٢ بکە و بە دەنگی بەریتانی بیبیستە لەگەڵ پۆستەری پیتە بێدەنگەکان و پردی کوردی ↔ IPA!</p>
        <div class="banner-signature"><span>🎁 دیاری مامۆستا عبدالقادر ابراهیم كاملا</span> • <a href="tel:07503199157" class="en">📞 07503199157</a></div>
      </section>
      <div class="tabs no-print">
        <button class="tab-btn ${state.soundsTab === "silent" ? "active" : ""}" data-stab="silent">🔇 پۆستەری پیتە بێدەنگەکان</button>
        <button class="tab-btn ${state.soundsTab === "consonants" ? "active" : ""}" data-stab="consonants">🔤 نەبزوێنەکان و -ed/-s</button>
        <button class="tab-btn ${state.soundsTab === "vowels" ? "active" : ""}" data-stab="vowels">🎵 بزوێنەکان و جووتەبزوێنەکان</button>
        <button class="tab-btn ${state.soundsTab === "duels" ? "active" : ""}" data-stab="duels">🎯 شەڕی ڕاداری دەنگ (٢٠٢٥–٢٠٢٦)</button>
      </div>
      ${bodyHtml}
    `;

    root.querySelectorAll("[data-stab]").forEach((b) => {
      b.addEventListener("click", () => { state.soundsTab = b.dataset.stab; saveState(); render(); });
    });
    root.querySelectorAll("[data-speak]").forEach((b) => {
      b.addEventListener("click", () => speakWord(b.dataset.speak));
    });
    if (state.soundsTab === "duels") bindMcqHandlers(root, duelMap);
  }

  // =========================================================================
  // INNOVATION 6: 2025-2026 ANTI-TRAP ACADEMY + BOSS MODE + UNSEEN PASSAGES
  // =========================================================================
  function renderTraps(root) {
    const TR = window.SUNRISE_TRAPS;
    let bodyHtml = "";
    const bossMap = {};
    TR.bossDrills.forEach((b) => (bossMap[b.id] = b));

    if (state.trapsTab === "academy") {
      bodyHtml = `
        <div class="grid-2">
          ${TR.sixTraps
            .map(
              (t) => `
            <div class="card" style="margin-bottom:0;border-top:4px solid var(--danger);">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <strong style="color:var(--primary);font-size:1.02rem;">تەڵەی ${t.num}: ${escapeHtml(t.title)}</strong>
                <span class="badge badge-hot">${escapeHtml(t.freq)}</span>
              </div>
              <p style="font-size:0.88rem;margin-bottom:10px;">${escapeHtml(t.desc)}</p>
              <div class="formula-box" style="font-size:0.82rem;">${escapeHtml(t.example)}</div>
            </div>`
            )
            .join("")}
        </div>
      `;
    } else if (state.trapsTab === "boss") {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🔥 مۆدی Boss — قورسترین پرسیارە تێکەڵەکانی ٢٠٢٥–٢٠٢٦</h3>
          </div>
          <p style="margin-bottom:14px;color:var(--text-muted);">ئەم پرسیارانە چەند یونتێک لە یەک پرسیاردا کۆ دەکەنەوە — پێش هەڵبژاردن، هەر چوار بژاردەکە بپشکنە!</p>
          ${TR.bossDrills.map((b) => renderMcqCard(b, "grammar", "Boss Mode 2026")).join("")}
        </div>
      `;
    } else {
      const p = TR.passages.find((x) => x.id === state.activePassageId) || TR.passages[0];
      const pQMap = {};
      p.questions.forEach((q) => (pQMap[q.id] = Object.assign({}, q, { xray: `بەڵگەی دەق: ${q.paraphrase}` })));

      // Render passage text with live highlighted proof tag
      let renderedPassage = escapeHtml(p.text);
      ["p1", "p2", "p3", "p4", "p5"].forEach((tag) => {
        const re = new RegExp(`\\[${tag}\\]([\\s\\S]*?)\\[\\/${tag}\\]`, "g");
        renderedPassage = renderedPassage.replace(re, (_, inner) =>
          activePassageProof === tag ? `<mark class="passage-proof">${inner}</mark>` : inner
        );
      });

      bodyHtml = `
        <div class="card">
          <h3 class="card-title" style="margin-bottom:10px;">🕵️ پرۆتۆکۆڵی ٤ هەنگاو بۆ مسۆگەرکردنی ٨–١٠ نمرەی پاسجی دەرەکی</h3>
          <div class="grid-4">
            ${TR.passageProtocol
              .map(
                (st) => `
              <div class="lock-card" style="background:var(--surface-alt);">
                <strong>هەنگاوی ${st.step}: ${escapeHtml(st.title)}</strong>
                <p style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">${escapeHtml(st.desc)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="tabs no-print">
          ${TR.passages
            .map(
              (ps) =>
                `<button class="tab-btn ${ps.id === p.id ? "active" : ""}" data-pid="${ps.id}">${escapeHtml(ps.title.split(":")[1] || ps.title)}</button>`
            )
            .join("")}
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${escapeHtml(p.title)}</h3>
            ${activePassageProof ? `<button class="btn-soft" id="clearProofBtn">لابردنی هایلایت</button>` : ""}
          </div>
          <div class="passage-box">${renderedPassage}</div>
          ${p.questions
            .map(
              (q) => `
            <div style="margin-bottom:8px;">
              <button class="btn-soft show-proof-btn" data-proof="${q.proofTag}" data-para="${escapeHtml(q.paraphrase)}" style="margin-bottom:6px;">
                🔍 پیشاندانی بەڵگە و هاوواتای پرسیار لە دەقەکەدا
              </button>
              ${renderMcqCard(pQMap[q.id], "passage", "Unseen Passage")}
            </div>`
            )
            .join("")}
        </div>
      `;

      root.innerHTML = `
        <section class="hero-banner">
          <h2>٦. بزوێنەری دژە-تەڵەکانی ٢٠٢٥–٢٠٢٦ + تاقیگەی پاسجی دەرەکی</h2>
          <p>بەبێ شۆکبوون لە تاقیکردنەوە: فێربوونی ٦ تەڵە گەورەکە + پرسیارە تێکەڵەکانی Boss Mode + هایلایتەری ڕاستەوخۆی هاوواتای پاسجەکان!</p>
          <div class="banner-signature"><span>🎁 دیاری مامۆستا عبدالقادر ابراهیم كاملا</span> • <a href="tel:07503199157" class="en">📞 07503199157</a></div>
        </section>
        <div class="tabs no-print">
          <button class="tab-btn ${state.trapsTab === "academy" ? "active" : ""}" data-trtab="academy">🛡️ ٦ تەڵەکەی ٢٠٢٥–٢٠٢٦</button>
          <button class="tab-btn ${state.trapsTab === "boss" ? "active" : ""}" data-trtab="boss">🔥 مۆدی Boss (پرسیاری تێکەڵ)</button>
          <button class="tab-btn ${state.trapsTab === "passages" ? "active" : ""}" data-trtab="passages">📖 تاقیگەی پاسجی دەرەکی</button>
        </div>
        ${bodyHtml}
      `;

      root.querySelectorAll("[data-trtab]").forEach((b) => {
        b.addEventListener("click", () => { state.trapsTab = b.dataset.trtab; saveState(); render(); });
      });
      root.querySelectorAll("[data-pid]").forEach((b) => {
        b.addEventListener("click", () => { state.activePassageId = b.dataset.pid; activePassageProof = null; saveState(); render(); });
      });
      root.querySelectorAll(".show-proof-btn").forEach((b) => {
        b.addEventListener("click", () => {
          activePassageProof = b.dataset.proof;
          showToast(`🔍 هاوواتا: ${b.dataset.para}`);
          render();
        });
      });
      const clr = root.querySelector("#clearProofBtn");
      if (clr) clr.addEventListener("click", () => { activePassageProof = null; render(); });
      bindMcqHandlers(root, pQMap);
      return;
    }

    root.innerHTML = `
      <section class="hero-banner">
        <h2>٦. بزوێنەری دژە-تەڵەکانی ٢٠٢٥–٢٠٢٦ + تاقیگەی پاسجی دەرەکی</h2>
        <p>بەبێ شۆکبوون لە تاقیکردنەوە: فێربوونی ٦ تەڵە گەورەکە + پرسیارە تێکەڵەکانی Boss Mode + هایلایتەری ڕاستەوخۆی هاوواتای پاسجەکان!</p>
        <div class="banner-signature"><span>🎁 دیاری مامۆستا عبدالقادر ابراهیم كاملا</span> • <a href="tel:07503199157" class="en">📞 07503199157</a></div>
      </section>
      <div class="tabs no-print">
        <button class="tab-btn ${state.trapsTab === "academy" ? "active" : ""}" data-trtab="academy">🛡️ ٦ تەڵەکەی ٢٠٢٥–٢٠٢٦</button>
        <button class="tab-btn ${state.trapsTab === "boss" ? "active" : ""}" data-trtab="boss">🔥 مۆدی Boss (پرسیاری تێکەڵ)</button>
        <button class="tab-btn ${state.trapsTab === "passages" ? "active" : ""}" data-trtab="passages">📖 تاقیگەی پاسجی دەرەکی</button>
      </div>
      ${bodyHtml}
    `;

    root.querySelectorAll("[data-trtab]").forEach((b) => {
      b.addEventListener("click", () => { state.trapsTab = b.dataset.trtab; saveState(); render(); });
    });
    if (state.trapsTab === "boss") bindMcqHandlers(root, bossMap);
  }

  // =========================================================================
  // INNOVATION 7: FULL 50-Q WZARI SIMULATOR + WEAK-SPOT RADAR + MISTAKE NOTEBOOK
  // =========================================================================
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function startExamTimer() {
    clearInterval(examSession.timerHandle);
    examSession.timerHandle = setInterval(() => {
      if (!examSession.started || examSession.submitted) {
        clearInterval(examSession.timerHandle);
        return;
      }
      examSession.secondsLeft = Math.max(0, examSession.secondsLeft - 1);
      const tEl = document.getElementById("examTimerDisplay");
      if (tEl) tEl.textContent = "⏱ " + formatTime(examSession.secondsLeft);
      if (examSession.secondsLeft === 0) gradeExam();
    }, 1000);
  }

  function gradeExam() {
    const EX = window.SUNRISE_EXAM_2027;
    clearInterval(examSession.timerHandle);
    examSession.submitted = true;
    const catStats = {
      passage: { ok: 0, total: 0, label: "پاسجی دەرەکی" },
      grammar: { ok: 0, total: 0, label: "ڕێزمان (Grammar)" },
      reading: { ok: 0, total: 0, label: "خوێندنەوە و گوێگرتن" },
      sounds: { ok: 0, total: 0, label: "دەنگەکان (Sounds)" },
      vocab: { ok: 0, total: 0, label: "وشەسازی و AB" },
      treasure: { ok: 0, total: 0, label: "دوورگەی گەنجینە (Ep 1–7)" }
    };
    let totalCorrect = 0;
    EX.questions.forEach((q) => {
      catStats[q.cat].total++;
      const picked = examSession.answers[q.no];
      const ok = picked === q.ans;
      if (ok) {
        totalCorrect++;
        catStats[q.cat].ok++;
        recordPracticeResult("ex27-" + q.no, true, { cat: q.cat });
      } else {
        const letters = ["A", "B", "C", "D"];
        recordPracticeResult("ex27-" + q.no, false, {
          cat: q.cat,
          source: `سیمولەیتەری وزاری • پرسیاری ${q.no}`,
          stem: q.stem,
          correctText: `${letters[q.ans]}. ${q.options[q.ans]}`,
          why: q.why
        });
      }
    });
    const score = totalCorrect * 2;
    state.examHistory.push({
      date: new Date().toLocaleDateString("ckb-IQ"),
      score,
      breakdown: catStats
    });
    saveState();
    showToast(`🏁 تاقیکردنەوە تەواو بوو! نمرەکەت: ${score} لە ١٠٠`);
    render();
  }

  function renderSimulator(root) {
    const EX = window.SUNRISE_EXAM_2027;
    const letters = ["A", "B", "C", "D"];
    let bodyHtml = "";

    if (state.simTab === "radar") {
      const latest = state.examHistory[state.examHistory.length - 1];
      if (!latest) {
        bodyHtml = `
          <div class="card" style="text-align:center;padding:34px;">
            <h3 class="card-title" style="margin-bottom:8px;">📡 ڕاداری خاڵە لاوازەکان چاوەڕێی یەکەم تاقیکردنەوەتە!</h3>
            <p style="color:var(--text-muted);margin-bottom:16px;">سەرەتا سیمولەیتەری ٥٠ پرسیاریی وزاری ئەنجام بدە تا ڕادارەکە بە وردی پێت بڵێت لە کام بەشدا نمرەت دەڕوات!</p>
            <button class="btn-primary" id="startFromRadar">🚀 دەستپێکردنی سیمولەیتەری وزاری</button>
          </div>
        `;
      } else {
        const entries = Object.entries(latest.breakdown);
        const weakest = [...entries].sort((a, b) => a[1].ok / a[1].total - b[1].ok / b[1].total).slice(0, 2);
        bodyHtml = `
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">📡 ڕاداری خاڵە لاوازەکانت (دوا نمرە: ${latest.score} / ١٠٠)</h3>
              <span class="badge badge-cool">بەروار: ${escapeHtml(latest.date)}</span>
            </div>
            ${entries
              .map(([k, v]) => {
                const p = Math.round((v.ok / v.total) * 100);
                const color = p >= 85 ? "var(--success)" : p >= 65 ? "var(--accent)" : "var(--danger)";
                return `
                <div class="radar-bar-row">
                  <div class="radar-bar-head">
                    <span>${escapeHtml(v.label)} (${v.ok} / ${v.total} پرسیار = ${v.ok * 2} لە ${v.total * 2} نمرە)</span>
                    <span style="color:${color}">${p}%</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${p}%;background:${color};"></div>
                  </div>
                </div>`;
              })
              .join("")}
            <div class="lock-card gold" style="margin-top:16px;">
              <strong>🎯 پلانی زیرەکی هەفتانەت بۆ گەیشتن بە ١٠٠:</strong>
              <p style="margin-top:5px;">
                بەرزترین دەرفەتی زیادکردنی نمرەکەت لەم دوو بەشەدایە:
                <strong>${weakest.map((w) => w[1].label).join(" و ")}</strong>.
                بڕۆ سەر داهێنانە تایبەتەکانیان و دەفتەری هەڵە زیرەکەکان دووبارە بکەرەوە!
              </p>
            </div>
          </div>
        `;
      }
    } else if (state.simTab === "mistakes") {
      const mList = Object.values(state.mistakes);
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">📓 دەفتەری هەڵە زیرەکەکان (Spaced Repetition • ${mList.length} هەڵە)</h3>
            ${mList.length ? `<button class="btn-soft" id="clearMistakesBtn">سڕینەوەی هەموو دەفتەرەکە</button>` : ""}
          </div>
          ${
            !mList.length
              ? `<p style="color:var(--success);font-weight:700;padding:18px 0;">✨ نایابە! هیچ هەڵەیەکی چارەسەرنەکراوت نییە. هەر پرسیارێک لە هەر بەشێکی پلاتفۆرمەکەدا هەڵەت کرد، خۆکارانە لێرە کۆدەبێتەوە بۆ پێداچوونەوەی ڕۆژی ١، ٣ و ٧!</p>`
              : mList
                  .map(
                    (m) => `
                <div class="mcq-card">
                  <div class="mcq-meta">
                    <span class="badge badge-hot">${escapeHtml(m.source || m.cat)}</span>
                    <button class="btn-success mark-fixed-btn" data-mid="${escapeHtml(m.id)}" style="padding:5px 11px;font-size:0.78rem;">✅ تێگەیشتم — لە دەفتەر لایببە</button>
                  </div>
                  <div class="mcq-stem">${escapeHtml(m.stem)}</div>
                  <div class="lock-card" style="background:var(--success-soft);margin-bottom:6px;">
                    <strong>وەڵامی ڕاست:</strong> <span class="en" style="font-weight:700;">${escapeHtml(m.correctText)}</span>
                  </div>
                  <div style="font-size:0.86rem;"><strong>🩻 هۆکار:</strong> ${escapeHtml(m.why)}</div>
                </div>`
                  )
                  .join("")
          }
        </div>
      `;
    } else {
      // Full 50-Question Wzari Exam Simulator
      const answeredCount = Object.keys(examSession.answers).length;
      const score = examSession.submitted
        ? EX.questions.filter((q) => examSession.answers[q.no] === q.ans).length * 2
        : null;

      bodyHtml = `
        <div class="exam-topbar no-print">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span id="examTimerDisplay" class="timer-pill">⏱ ${formatTime(examSession.secondsLeft)}</span>
            <span class="badge badge-cool">وەڵامدراو: ${answeredCount} / 50</span>
            ${examSession.submitted ? `<span class="badge ${score >= 90 ? "badge-ok" : "badge-hot"}" style="font-size:0.95rem;">🏆 نمرەکەت: ${score} / 100</span>` : ""}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${!examSession.started ? `<button class="btn-primary" id="startExamBtn">▶ دەستپێکردنی تاقیکردنەوە (٢ کاتژمێر)</button>` : ""}
            ${examSession.started && !examSession.submitted ? `<button class="btn-accent" id="submitExamBtn">✅ کۆتاییپێهێنان و نمرەدانان</button>` : ""}
            ${examSession.submitted ? `<button class="btn-primary" id="viewRadarAfterBtn">📡 بینینی ڕاداری خاڵە لاوازەکان</button><button class="btn-outline" id="resetExamBtn">🔄 تاقیکردنەوەی نوێ</button>` : ""}
          </div>
        </div>

        <div class="card no-print">
          <strong style="display:block;margin-bottom:8px;font-size:0.86rem;">پەڕەی بابل شێت (Bubble Sheet Q1–Q50 — کلیک بکە بۆ بازدان):</strong>
          <div class="bubble-grid">
            ${EX.questions
              .map((q) => {
                let cls = "";
                if (examSession.submitted) cls = examSession.answers[q.no] === q.ans ? "grade-ok" : "grade-bad";
                else if (examSession.flagged[q.no]) cls = "flagged";
                else if (examSession.answers[q.no] !== undefined) cls = "answered";
                return `<button class="bubble-num ${cls}" data-jumpq="${q.no}">${q.no}</button>`;
              })
              .join("")}
          </div>
        </div>

        <div class="card">
          <h4 class="card-title" style="margin-bottom:8px;">📖 ${escapeHtml(EX.passageTitle)}</h4>
          <div class="passage-box">${escapeHtml(EX.passageText).replace(/\[u\](.*?)\[\/u\]/g, "<u><strong>$1</strong></u>")}</div>
        </div>

        ${EX.questions
          .map((q) => {
            const picked = examSession.answers[q.no];
            return `
            <div class="mcq-card" id="exam-q-${q.no}">
              <div class="mcq-meta">
                <span class="badge badge-cool">پرسیاری ${q.no} • ${escapeHtml(q.catLabel)} (٢ نمرە)</span>
                ${
                  !examSession.submitted
                    ? `<button class="btn-soft flag-q-btn" data-fq="${q.no}">${examSession.flagged[q.no] ? "🚩 نیشانەکراوە" : "🏳 نیشانەکردن بۆ پێداچوونەوە"}</button>`
                    : `<span class="badge ${picked === q.ans ? "badge-ok" : "badge-hot"}">${picked === q.ans ? "✅ +2 نمرە" : "❌ 0 نمرە"}</span>`
                }
              </div>
              <div class="mcq-stem">${q.no}. ${escapeHtml(q.stem)}</div>
              <div class="mcq-options">
                ${q.options
                  .map((op, oi) => {
                    let cls = "";
                    if (examSession.submitted) {
                      if (oi === q.ans) cls = "correct";
                      else if (oi === picked) cls = "wrong";
                    } else if (oi === picked) {
                      cls = "selected";
                    }
                    return `<button class="mcq-opt ${cls}" data-eq="${q.no}" data-eoi="${oi}" ${examSession.submitted ? "disabled" : ""}><strong>${letters[oi]}.</strong> ${escapeHtml(op)}</button>`;
                  })
                  .join("")}
              </div>
              ${
                examSession.submitted
                  ? `<div class="xray-explain"><strong>🩻 شیکاریی وزاری:</strong> ${escapeHtml(q.why)}</div>`
                  : ""
              }
            </div>`;
          })
          .join("")}
      `;
    }

    root.innerHTML = `
      <section class="hero-banner">
        <h2>٧. سیمولەیتەری وزاریی ٥٠ پرسیار + ڕاداری لاوازی + دەفتەری هەڵە</h2>
        <p>تاقیکردنەوەی ڕاستەقینەی ١٠٠ نمرە بە مەنهەجی پاکی ٢٠٢٧ (بێ پرسیاری کۆنی یونت ٧ و ئەڵقەی ٨!) + ڕاداری خاڵە لاوازەکان + سیستەمی دووبارەکردنەوەی زیرەک و مۆدی چاپی PDF.</p>
        <div class="banner-signature"><span>🎁 دیاری مامۆستا عبدالقادر ابراهیم كاملا</span> • <a href="tel:07503199157" class="en">📞 07503199157</a></div>
      </section>
      <div class="tabs no-print">
        <button class="tab-btn ${state.simTab === "exam" ? "active" : ""}" data-simtab="exam">📝 سیمولەیتەری ٥٠ پرسیار (١٠٠ نمرە)</button>
        <button class="tab-btn ${state.simTab === "radar" ? "active" : ""}" data-simtab="radar">📡 ڕاداری خاڵە لاوازەکان</button>
        <button class="tab-btn ${state.simTab === "mistakes" ? "active" : ""}" data-simtab="mistakes">📓 دەفتەری هەڵە زیرەکەکان (${Object.keys(state.mistakes).length})</button>
      </div>
      ${bodyHtml}
    `;

    root.querySelectorAll("[data-simtab]").forEach((b) => {
      b.addEventListener("click", () => { state.simTab = b.dataset.simtab; saveState(); render(); });
    });
    const startBtn = root.querySelector("#startExamBtn");
    if (startBtn) startBtn.addEventListener("click", () => { examSession.started = true; startExamTimer(); render(); });
    const subBtn = root.querySelector("#submitExamBtn");
    if (subBtn) subBtn.addEventListener("click", () => gradeExam());
    const resetBtn = root.querySelector("#resetExamBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        clearInterval(examSession.timerHandle);
        examSession = { started: true, submitted: false, secondsLeft: 120 * 60, timerHandle: null, answers: {}, flagged: {} };
        startExamTimer();
        render();
      });
    }
    const vrBtn = root.querySelector("#viewRadarAfterBtn");
    if (vrBtn) vrBtn.addEventListener("click", () => { state.simTab = "radar"; saveState(); render(); });
    const sfr = root.querySelector("#startFromRadar");
    if (sfr) sfr.addEventListener("click", () => { state.simTab = "exam"; saveState(); render(); });

    root.querySelectorAll("[data-eq]").forEach((b) => {
      b.addEventListener("click", () => {
        if (!examSession.started) {
          examSession.started = true;
          startExamTimer();
        }
        examSession.answers[Number(b.dataset.eq)] = Number(b.dataset.eoi);
        render();
      });
    });
    root.querySelectorAll(".flag-q-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const qn = Number(b.dataset.fq);
        examSession.flagged[qn] = !examSession.flagged[qn];
        render();
      });
    });
    root.querySelectorAll("[data-jumpq]").forEach((b) => {
      b.addEventListener("click", () => {
        const target = document.getElementById("exam-q-" + b.dataset.jumpq);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    root.querySelectorAll(".mark-fixed-btn").forEach((b) => {
      b.addEventListener("click", () => {
        delete state.mistakes[b.dataset.mid];
        saveState();
        showToast("✅ بژیت! هەڵەکە لە دەفتەر لابرا.");
        render();
      });
    });
    const clrMist = root.querySelector("#clearMistakesBtn");
    if (clrMist) {
      clrMist.addEventListener("click", () => {
        state.mistakes = {};
        saveState();
        render();
      });
    }
  }

  // =========================================================================
  // GLOBAL INSTANT SEARCH ACROSS ALL 7 INNOVATIONS
  // =========================================================================
  function buildSearchIndex() {
    const idx = [];
    (window.SUNRISE_GRAMMAR || []).forEach((g) => {
      idx.push({ tag: "ڕێزمان", label: `${g.titleKu} (${g.titleEn})`, q: `${g.titleKu} ${g.titleEn} ${g.lesson}`.toLowerCase(), go: () => { state.grammarId = g.id; state.grammarUnitFilter = "all"; setView("grammar"); } });
    });
    (window.SUNRISE_FACTS?.characters || []).forEach((c) => {
      idx.push({ tag: "کەسایەتی", label: `${c.name} — ${c.role}`, q: `${c.name} ${c.role} ${c.quote} ${c.fact}`.toLowerCase(), go: () => { state.factsTab = "chars"; state.charTeamFilter = "all"; setView("facts"); } });
    });
    (window.SUNRISE_TREASURE?.episodes || []).forEach((e) => {
      idx.push({ tag: "چیرۆک", label: `${e.titleKu} (${e.titleEn})`, q: `${e.titleKu} ${e.titleEn} ${e.scenes.map((s) => s.en + " " + s.ku).join(" ")}`.toLowerCase(), go: () => { state.treasureTab = "episodes"; state.activeEpisode = e.num; setView("treasure"); } });
    });
    (window.SUNRISE_SOUNDS?.silentMatrix || []).forEach((s) => {
      idx.push({ tag: "دەنگ", label: `${s.letter}: ${s.words.slice(0, 4).join(", ").replace(/\[|\]/g, "")}`, q: `${s.letter} ${s.words.join(" ")} ${s.exceptions}`.replace(/\[|\]/g, "").toLowerCase(), go: () => { state.soundsTab = "silent"; setView("sounds"); } });
    });
    (window.SUNRISE_UNITS_META?.units || []).forEach((u) => {
      u.confusingPairs.forEach((cp) => {
        idx.push({ tag: `Unit ${u.num}`, label: cp.pair, q: `${cp.pair} ${cp.rule}`.toLowerCase(), go: () => { state.unitTab = "worlds"; state.activeUnitNum = u.num; setView("units"); } });
      });
    });
    return idx;
  }

  function setupGlobalEvents() {
    const searchIndex = buildSearchIndex();
    const input = document.getElementById("globalSearch");
    const dd = document.getElementById("searchResults");

    if (input && dd) {
      input.addEventListener("input", () => {
        const term = input.value.trim().toLowerCase();
        if (!term) { dd.classList.add("hidden"); return; }
        const hits = searchIndex.filter((x) => x.q.includes(term)).slice(0, 10);
        if (!hits.length) {
          dd.innerHTML = `<div class="search-hit" style="color:var(--text-muted)">هیچ ئەنجامێک نەدۆزرایەوە...</div>`;
        } else {
          dd.innerHTML = hits
            .map((h, i) => `<div class="search-hit" data-hit="${i}"><span class="search-hit-tag">${escapeHtml(h.tag)}</span>${escapeHtml(h.label)}</div>`)
            .join("");
          dd.querySelectorAll("[data-hit]").forEach((el) => {
            el.addEventListener("click", () => {
              hits[Number(el.dataset.hit)].go();
              dd.classList.add("hidden");
              input.value = "";
            });
          });
        }
        dd.classList.remove("hidden");
      });
      document.addEventListener("click", (e) => {
        if (!e.target.closest(".global-search-box")) dd.classList.add("hidden");
      });
    }

    document.querySelectorAll("#mainNav .nav-item").forEach((b) => {
      b.addEventListener("click", () => setView(b.dataset.view));
    });

    const toggleTheme = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    };
    const triggerPrint = () => {
      showToast("🖨 پەنجەرەی چاپکردن وەک کتێبی PDF دەکرێتەوە...");
      if (window.AndroidBridge && typeof window.AndroidBridge.printPage === "function") {
        window.AndroidBridge.printPage();
      } else if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosPrint) {
        window.webkit.messageHandlers.iosPrint.postMessage("page");
      } else {
        window.print();
      }
    };

    document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);
    document.getElementById("themeToggleMobile")?.addEventListener("click", toggleTheme);
    document.getElementById("printBtn")?.addEventListener("click", triggerPrint);
    document.getElementById("printBtnMobile")?.addEventListener("click", triggerPrint);
    document.getElementById("menuToggle")?.addEventListener("click", () => {
      document.getElementById("sidebar")?.classList.toggle("open");
    });

    // Native Android hardware/gesture Back button integration
    window.handleAndroidBack = function () {
      const lb = document.getElementById("imgLightbox");
      if (lb && !lb.classList.contains("hidden")) {
        closeLightbox();
        return "handled";
      }
      const sb = document.getElementById("sidebar");
      if (sb && sb.classList.contains("open")) {
        sb.classList.remove("open");
        return "handled";
      }
      if (state.view !== "home") {
        setView("home");
        return "handled";
      }
      return "exit";
    };

    // Global HD Image Lightbox delegation + tap-outside-drawer close on iPhone/iPad
    document.addEventListener("click", (e) => {
      const sb = document.getElementById("sidebar");
      if (sb && sb.classList.contains("open") && e.target && typeof e.target.closest === "function") {
        if (!e.target.closest("#sidebar") && !e.target.closest("#menuToggle")) {
          sb.classList.remove("open");
        }
      }
      const target = e.target && typeof e.target.closest === "function" ? e.target.closest("[data-zoom-src]") : null;
      if (target) {
        openLightbox(target.dataset.zoomSrc, target.dataset.zoomCap || "");
        return;
      }
      if (e.target && e.target.id === "imgLightbox") closeLightbox();
    });
    document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  function render() {
    const root = document.getElementById("mainContent");
    if (!root) return;
    switch (state.view) {
      case "grammar": renderGrammar(root); break;
      case "units": renderUnits(root); break;
      case "facts": renderFacts(root); break;
      case "treasure": renderTreasure(root); break;
      case "sounds": renderSounds(root); break;
      case "traps": renderTraps(root); break;
      case "simulator": renderSimulator(root); break;
      default: renderHome(root); break;
    }
    updateSidebarStats();
  }

  // Boot (supports optional #view hash like #grammar, #sounds, #simulator)
  const validViews = ["home", "grammar", "units", "facts", "treasure", "sounds", "traps", "simulator"];
  const hashView = (location.hash || "").replace(/^#/, "").trim();
  if (validViews.includes(hashView)) state.view = hashView;
  applyTheme();
  setupGlobalEvents();
  document.querySelectorAll("#mainNav .nav-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === state.view);
  });
  render();

  // Register Offline Service Worker for iPhone & iPad PWA (Add to Home Screen -> 100% Offline)
  if (typeof navigator !== "undefined" && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  // Show automatic Kurdish "Add to Home Screen" guide ONLY on iPhone/iPad Safari when not yet installed
  if (typeof navigator !== "undefined" && typeof document !== "undefined" && document.body) {
    const ua = navigator.userAgent || "";
    const isIOS = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isStandalone = window.navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
    const isNativeIOS = !!(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosSpeak);
    const dismissed = (() => { try { return localStorage.getItem("sunrise12_ios_bar_hide") === "1"; } catch (e) { return false; } })();

    if (isIOS && !isStandalone && !isNativeIOS && !dismissed) {
      const bar = document.createElement("div");
      bar.className = "ios-install-bar no-print";
      bar.innerHTML = `
        <img class="ios-ico" src="assets/ios/apple-touch-icon-180.png" alt="Sunrise 12" />
        <div class="ios-msg">
          <strong>📲 بیکە بە ئەپڵیکەیشنی ئۆفلاین لەسەر ئایفۆن و ئایپاد!</strong>
          پەنجە بنێ بە دوگمەی <b>Share (⬆)</b> لە خوارەوەی Safari ← پاشان <b>Add to Home Screen</b> هەڵبژێرە (دواتر ١٠٠٪ بێ ئینتەرنێت کار دەکات!).
        </div>
        <button class="ios-install-close" aria-label="داخستن">✕</button>
      `;
      bar.querySelector(".ios-install-close")?.addEventListener("click", () => {
        bar.remove();
        try { localStorage.setItem("sunrise12_ios_bar_hide", "1"); } catch (e) {}
      });
      document.body.appendChild(bar);
    }
  }
})();
