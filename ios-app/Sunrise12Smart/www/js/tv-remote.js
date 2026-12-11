/* ==========================================================================
   Sunrise 12 Smart — Smart TV 10-Foot UI & Spatial D-Pad Remote Engine
   Works on: Android TV, Google TV, Xiaomi Mi TV/Box, Fire TV, Smart Boards,
             Samsung Tizen TV Browser & LG webOS TV Browser (?tv=1)
   ========================================================================== */

(function () {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const ua = (typeof navigator !== "undefined" && navigator.userAgent) ? navigator.userAgent : "";
  const isTvQuery = typeof location !== "undefined" && /[?&]tv=1\b/i.test(location.search || "");
  const isTvUa = /Android TV|GoogleTV|BRAVIA|AFT[A-Z0-9]|MiTV|Tizen|Web0S|SMART-TV|SmartTV|CrKey/i.test(ua);
  const isTvApp = !!(window.AndroidBridge && typeof window.AndroidBridge.isTv === "function" && window.AndroidBridge.isTv());

  if (!isTvQuery && !isTvUa && !isTvApp) return;

  // Enable Smart TV 10-Foot Mode
  document.documentElement.classList.add("tv-mode");
  if (document.body) document.body.classList.add("tv-mode");

  let currentFocus = null;
  let tvZoom = 100;

  const FOCUS_SELECTOR = [
    "#mainNav .nav-item",
    ".sidebar-footer button",
    ".tabs .tab-btn",
    ".topic-list-panel .topic-btn",
    "#mainContent button:not([disabled])",
    "#mainContent [data-jump]",
    "#mainContent [data-zoom-src]",
    "#mainContent .cal-day",
    "#mainContent .lie-token",
    "#imgLightbox:not(.hidden) #lightboxClose"
  ].join(", ");

  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    if (el.offsetParent === null && getComputedStyle(el).position !== "fixed") return false;
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4;
  }

  function getFocusableElements() {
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
      try {
        currentFocus.focus({ preventScroll: true });
      } catch (e) {}
      try {
        currentFocus.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
      } catch (e) {}
    }
  }

  function ensureFocus() {
    const list = getFocusableElements();
    if (!list.length) return null;
    if (currentFocus && document.body.contains(currentFocus) && isVisible(currentFocus) && list.includes(currentFocus)) {
      return currentFocus;
    }
    const activeNav = document.querySelector("#mainNav .nav-item.active");
    const firstMain = list.find((el) => el.closest("#mainContent"));
    setFocus(firstMain || activeNav || list[0]);
    return currentFocus;
  }

  // 2D Spatial Navigation — finds closest interactive element in requested TV remote direction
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

      // Strongly prefer aligned elements in the same row/column
      const score = primary + secondary * 2.6;
      if (score < bestScore) {
        bestScore = score;
        best = cand;
      }
    }

    if (best) {
      setFocus(best);
    } else if (dir === "down") {
      window.scrollBy({ top: 260, behavior: "smooth" });
    } else if (dir === "up") {
      window.scrollBy({ top: -260, behavior: "smooth" });
    }
  }

  function toggleSidebarFocus() {
    const inSidebar = currentFocus && currentFocus.closest("#sidebar");
    const list = getFocusableElements();
    if (inSidebar) {
      const target = list.find((el) => el.closest("#mainContent"));
      if (target) setFocus(target);
    } else {
      const activeNav = document.querySelector("#mainNav .nav-item.active") || document.querySelector("#mainNav .nav-item");
      if (activeNav) setFocus(activeNav);
    }
  }

  function adjustTvZoom(delta) {
    tvZoom = Math.max(90, Math.min(135, tvZoom + delta));
    document.documentElement.style.fontSize = tvZoom + "%";
    const toast = document.getElementById("toast");
    if (toast) {
      toast.textContent = "📺 قەبارەی شاشەی تەلەفزیۆن: " + tvZoom + "%";
      toast.classList.remove("hidden");
      clearTimeout(toast._t);
      toast._t = setTimeout(() => toast.classList.add("hidden"), 2000);
    }
  }

  // Public API called directly by Android TV MainActivity.java dispatchKeyEvent()
  window.handleTvKey = function (keyName) {
    switch (keyName) {
      case "up": moveFocus("up"); return "ok";
      case "down": moveFocus("down"); return "ok";
      case "left": moveFocus("left"); return "ok";
      case "right": moveFocus("right"); return "ok";
      case "enter": {
        const cur = ensureFocus();
        if (cur) {
          cur.click();
          setTimeout(() => ensureFocus(), 90);
        }
        return "ok";
      }
      case "menu":
        toggleSidebarFocus();
        return "ok";
      case "zoom_in":
        adjustTvZoom(10);
        return "ok";
      case "zoom_out":
        adjustTvZoom(-10);
        return "ok";
      default:
        return "ignored";
    }
  };

  // Standard keyboard / Samsung Tizen / LG webOS remote keydown support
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
        currentFocus.click();
        setTimeout(() => ensureFocus(), 90);
      }
    } else if (e.key === "m" || e.key === "M" || e.keyCode === 82) {
      e.preventDefault();
      toggleSidebarFocus();
    } else if (e.key === "+" || e.key === "=" || e.keyCode === 427) {
      adjustTvZoom(10);
    } else if (e.key === "-" || e.keyCode === 428) {
      adjustTvZoom(-10);
    }
  });

  // Add sleek Smart TV Remote Help Bar at bottom of screen
  function mountTvHintBar() {
    if (!document.body || document.getElementById("tvHintBar")) return;
    const bar = document.createElement("div");
    bar.id = "tvHintBar";
    bar.className = "tv-hint-bar no-print";
    bar.innerHTML = `
      <span>📺 <b>سەنڕایز ١٢ی زیرەک — مۆدی تەلەفزیۆنی زیرەک</b></span>
      <span class="tv-key-chip">⬆️⬇️⬅️➡️ جووڵە</span>
      <span class="tv-key-chip">OK هەڵبژاردن</span>
      <span class="tv-key-chip">Menu مینیوی لا ↔ ناوەڕۆک</span>
      <span class="tv-key-chip">CH+/− گەورەکردن</span>
      <span class="tv-key-chip">Back گەڕانەوە</span>
    `;
    document.body.appendChild(bar);
  }

  // Re-establish clean TV focus whenever mainContent re-renders
  const mainEl = document.getElementById("mainContent");
  if (mainEl && typeof MutationObserver !== "undefined") {
    const obs = new MutationObserver(() => {
      setTimeout(() => ensureFocus(), 60);
    });
    obs.observe(mainEl, { childList: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      document.body.classList.add("tv-mode");
      mountTvHintBar();
      setTimeout(() => ensureFocus(), 120);
    });
  } else {
    mountTvHintBar();
    setTimeout(() => ensureFocus(), 120);
  }
})();
