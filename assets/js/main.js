/**
 * ==========================================================================
 * 🏆 LRF PLATFORM UNIFIED JAVASCRIPT ENGINE (WCAG 2.2 AA & MOBİL HOVER SÜRÜMÜ)
 * ==========================================================================
 */

const PANEL_TAB_TEXTS = Object.freeze({
  soft: "LRF'nin bel kemiği. Esnek gövdesiyle doğal aksiyon üretir, jig head ile her derinlikte çalışır.",
  jig: "Yoğun metal gövde, maksimum erim. Hızlı batar, güçlü parlamasıyla aktif avcıları anında tetikler.",
  hard: "Sert gövde, keskin aksiyon. Yüzeyden orta suya seçici ve iri avcıları hedeflemek için idealdir.",
  surface: "Su yüzeyi ve sığ katmanların silahı. Sabah-akşam oynaklarında hızlı ve etkili tepki alır.",
});

const JIG_KEYWORDS = Object.freeze(["round", "dart", "standup", "football", "shaky", "swimbait", "cheburashka", "texas"]);

const MOBILE_HOVER_SELECTORS = [".lrf-grid-card", ".lrf-start-card", ".lrf-premium-info-card", ".lrf-zigzag__row", ".lrf-zigzag__list-item--boxed", ".lrf-video-facade", ".lrf-layers-row", ".lrf-strategy-panel", ".lrf-puffer-alert-wrap"].join(", ");

/* Eski Smart TV (Tizen/webOS) ve tarayıcı uyumluluğu için güvenli DOM/Klavye yardımcıları */
const lrfClearNode = (el) => {
  if (!el) return;
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
};

const lrfReplaceChildren = (el, ...nodes) => {
  if (!el) return;
  lrfClearNode(el);
  nodes.forEach((node) => {
    if (node) el.appendChild(node);
  });
};

const lrfIsModalBackKey = (e) => {
  if (!e) return false;
  if (e.key === "Escape" || e.key === "BrowserBack" || e.key === "XF86Back" || e.key === "GoBack" || e.keyCode === 461 || e.keyCode === 10009) {
    return true;
  }
  if (e.key === "Backspace") {
    const active = document.activeElement;
    const tag = active && active.tagName ? active.tagName.toUpperCase() : "";
    if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT" && !(active && active.isContentEditable)) {
      return true;
    }
  }
  return false;
};

/* ==========================================================================
   GOOGLE ANALYTICS 4 (G-GGELV2X6X1) - DOĞRUDAN BAŞLATMA
   ========================================================================== */
(function () {
  const GA_MEASUREMENT_ID = "G-GGELV2X6X1";

  function ensureGtagStub() {
    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function () {
        window.dataLayer.push(arguments);
      };
  }

  function initGoogleAnalytics() {
    if (window.__lrfGaInitialized || window.location.protocol === "file:") return;
    window.__lrfGaInitialized = true;

    ensureGtagStub();

    const isHttps = window.location.protocol === "https:";
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "granted",
    });
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_flags: isHttps ? "SameSite=None;Secure" : "SameSite=Lax",
    });

    if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      const script = document.createElement("script");
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
      script.async = true;
      document.head.appendChild(script);
    }
  }

  initGoogleAnalytics();
})();

document.addEventListener("DOMContentLoaded", () => {

  window.lrfRenderPickerHudHtml = (lat, lon) => {
    const prof = window.lrfLastGeoProfile;
    const cond = window.lrfLiveSpotConditions;
    const nLat = Number(lat);
    const nLon = Number(lon);
    const isNear =
      prof &&
      Number.isFinite(nLat) &&
      Number.isFinite(nLon) &&
      Math.abs(nLat - prof.lat) < 0.004 &&
      Math.abs(nLon - prof.lon) < 0.004;

    if (isNear && prof.terrainLabel && prof.depthLabel) {
      const shortTerrain = String(prof.terrainLabel).split("/")[0].trim();
      const shortDepth = String(prof.depthLabel)
        .replace("Orta Derinlik ", "")
        .replace("Ani Derinleşen / Derin ", "")
        .replace("Sığ & Yavaş Derinleşen ", "")
        .trim();
      const windVal = cond && typeof cond.windSpeed === "number" && !Number.isNaN(cond.windSpeed) ? `${cond.windSpeed.toFixed(1)} km/s` : "--";
      const waveVal = cond && typeof cond.waveHeight === "number" && !Number.isNaN(cond.waveHeight) ? `${cond.waveHeight.toFixed(2)} m` : "--";
      const curVal = cond && typeof cond.currentKmh === "number" && !Number.isNaN(cond.currentKmh) ? `${cond.currentKmh.toFixed(1)} km/s` : "--";
      const presVal =
        cond && typeof cond.currentPressure === "number" && !Number.isNaN(cond.currentPressure)
          ? `${Math.round(cond.currentPressure)} hPa`
          : "--";

      return (
        `<div class="lrf-picker-hud__head"><span class="lrf-picker-hud__dot lrf-picker-hud__dot--live"></span><span>250 m Canlı Telemetri</span></div>` +
        `<div class="lrf-picker-hud__rows">` +
          `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Dip Yapısı</span><span class="lrf-picker-hud__val">${shortTerrain}</span></div>` +
          `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Derinlik</span><span class="lrf-picker-hud__val">${shortDepth}</span></div>` +
          `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Rüzgar</span><span class="lrf-picker-hud__val">${windVal}</span></div>` +
          `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Dalga</span><span class="lrf-picker-hud__val">${waveVal}</span></div>` +
          `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Akıntı</span><span class="lrf-picker-hud__val">${curVal}</span></div>` +
          `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Basınç</span><span class="lrf-picker-hud__val">${presVal}</span></div>` +
        `</div>`
      );
    }

    return (
      `<div class="lrf-picker-hud__head"><span class="lrf-picker-hud__dot"></span><span>250 m Analiz Katmanları</span></div>` +
      `<div class="lrf-picker-hud__rows">` +
        `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Dip Yapısı</span><span class="lrf-picker-hud__val lrf-picker-hud__val--ready">Hazır</span></div>` +
        `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Derinlik</span><span class="lrf-picker-hud__val lrf-picker-hud__val--ready">5 Nokta</span></div>` +
        `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Rüzgar</span><span class="lrf-picker-hud__val lrf-picker-hud__val--ready">Canlı</span></div>` +
        `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Dalga Boyu</span><span class="lrf-picker-hud__val lrf-picker-hud__val--ready">Canlı</span></div>` +
        `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">Akıntı</span><span class="lrf-picker-hud__val lrf-picker-hud__val--ready">Hibrit</span></div>` +
        `<div class="lrf-picker-hud__row"><span class="lrf-picker-hud__key">6s Basınç</span><span class="lrf-picker-hud__val lrf-picker-hud__val--ready">Trend</span></div>` +
      `</div>`
    );
  };

  /* ── 0. LUCIDE İKON MOTORU BAŞLATICI ── */
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  /* ── DOM REFERANS ÖNBELLEĞİ (CACHE) ── */
  const toggleBtn = document.getElementById("lrfMobileToggle");
  const navMenu = document.getElementById("lrfNavbarMenu");
  const lightbox = document.getElementById("lrf-lightbox");
  const lightboxImg = document.getElementById("lrf-lightbox-img");
  const lightboxTitle = document.getElementById("lrf-lightbox-title");
  const descBox = document.getElementById("lrf-tab-system-desc");
  const descText = document.getElementById("lrf-tab-system-desc-text");
  const allTabGroups = document.querySelectorAll(".lrf-tab-system-group");

  /* ── 0B. SAYFA İÇİ ÇAPA HEDEFLERİNE KLAVYE ODAK TRANSFERİ MOTORU ── */
  const focusTargetSection = (targetElement, shouldScroll = true) => {
    if (!targetElement) return;
    if (!targetElement.hasAttribute("tabindex")) {
      targetElement.setAttribute("tabindex", "-1");
    }
    if (shouldScroll) {
      targetElement.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth", block: "start" });
    }
    targetElement.focus({ preventScroll: true });
  };

  /* ── 0C. MOBİL GÖZ HİZASI HOVER CANLANDIRMA (INTERSECTION OBSERVER) ── */
  let mobileHoverObserver = null;
  const touchOrMobileQuery = window.matchMedia("(hover: none), (max-width: 768px)");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const teardownMobileHover = () => {
    if (mobileHoverObserver) {
      mobileHoverObserver.disconnect();
      mobileHoverObserver = null;
    }
    document.querySelectorAll(".in-view").forEach((el) => {
      el.classList.remove("in-view");
    });
  };

  const initMobileHover = () => {
    teardownMobileHover();

    if (!("IntersectionObserver" in window) || !touchOrMobileQuery.matches || reducedMotionQuery.matches) {
      return;
    }

    const targets = document.querySelectorAll(MOBILE_HOVER_SELECTORS);
    if (!targets.length) return;

    mobileHoverObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      {
        root: null,
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0,
      },
    );

    targets.forEach((el) => mobileHoverObserver.observe(el));
  };

  initMobileHover();

  if (document.querySelector(MOBILE_HOVER_SELECTORS)) {
    if (touchOrMobileQuery.addEventListener) {
      touchOrMobileQuery.addEventListener("change", initMobileHover);
    }
    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", initMobileHover);
    }
  }

  /* ── 1. UNIFIED TAB SYSTEM MOTORU (Çizgi ve Panel Varyasyonları Kontrolü) ── */
  let isManualTabScroll = false;
  let manualScrollTimer = null;



  const setActiveTabButton = (targetBtn) => {
    if (!targetBtn) return;
    const container = targetBtn.closest(".lrf-tab-system-container");
    if (container) {
      container.querySelectorAll(".lrf-tab-system-btn").forEach((btn) => {
        btn.classList.remove("lrf-tab-system-btn--active");
        if (btn.hasAttribute("aria-selected")) {
          btn.setAttribute("aria-selected", "false");
          btn.setAttribute("tabindex", "-1");
        }
      });
    }
    targetBtn.classList.add("lrf-tab-system-btn--active");
    if (targetBtn.hasAttribute("aria-selected")) {
      targetBtn.setAttribute("aria-selected", "true");
      targetBtn.setAttribute("tabindex", "0");
    }

    // Yatay taşan sticky çizgi sekme çubuğunda aktif sekmeyi ortala (dikey kaydırmayı etkilemez)
    if (container && container.classList.contains("lrf-tab-system-container--line") && container.scrollWidth > container.clientWidth + 1) {
      const containerRect = container.getBoundingClientRect();
      const btnRect = targetBtn.getBoundingClientRect();
      const targetLeft = container.scrollLeft + (btnRect.left - containerRect.left) - (container.clientWidth - btnRect.width) / 2;
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      const clampedLeft = Math.max(0, Math.min(targetLeft, maxScrollLeft));

      container.scrollTo({
        left: clampedLeft,
        behavior: reducedMotionQuery.matches ? "auto" : "smooth",
      });
    }
  };

  // İlk yüklemede pasif sekme panellerini hayalet odaktan (Ghost Focus) koru
  allTabGroups.forEach((group) => {
    if (group.classList.contains("lrf-tab-system-group--active")) {
      group.removeAttribute("inert");
    } else {
      group.setAttribute("inert", "");
    }
  });

  const handleTabSwitch = (targetBtn, transferFocusToSection = true) => {
    if (!targetBtn) return;

    const tabType = targetBtn.getAttribute("data-tab-type");
    const tabTargetId = targetBtn.getAttribute("data-tab-target");
    if (!tabType || !tabTargetId) return;

    setActiveTabButton(targetBtn);

    if (tabType === "line") {
      const targetSection = document.getElementById(tabTargetId);
      if (targetSection) {
        isManualTabScroll = true;
        if (manualScrollTimer) clearTimeout(manualScrollTimer);
        if (transferFocusToSection) {
          focusTargetSection(targetSection, true);
        }
        if (history.replaceState) {
          history.replaceState(null, "", `#${tabTargetId}`);
        }
        manualScrollTimer = setTimeout(() => {
          isManualTabScroll = false;
        }, 700);
      }
    } else if (tabType === "panel") {
      if (descBox) {
        descBox.className = `lrf-tab-system-desc-box lrf-tab-system-desc-box--${tabTargetId}`;
      }

      if (descText && PANEL_TAB_TEXTS[tabTargetId]) {
        descText.textContent = PANEL_TAB_TEXTS[tabTargetId];
      }

      allTabGroups.forEach((group) => {
        group.classList.remove("lrf-tab-system-group--active");
        group.setAttribute("inert", "");
      });

      const targetGal = document.getElementById(`lrf-tab-system-group-${tabTargetId}`);
      const targetContent = document.getElementById(`lrf-tab-system-group-content-${tabTargetId}`);

      if (targetGal) {
        targetGal.classList.add("lrf-tab-system-group--active");
        targetGal.removeAttribute("inert");
        const targetGalBox = targetGal.querySelector(".lrf-jig-gallery");
        if (targetGalBox) {
          targetGalBox.setAttribute("data-active-color", tabTargetId);
        }
      }

      if (targetContent) {
        targetContent.classList.add("lrf-tab-system-group--active");
        targetContent.removeAttribute("inert");
      }

      // Aktif panel değişiminde yeni görünür olan kartlar için göz hizası observer'ını ve akordiyon yüksekliklerini tazele
      initMobileHover();
      requestAnimationFrame(() => syncAccordionCardHeights());
    }
  };

  /* ── 1B. ÇİZGİ SEKME MENÜSÜ SCROLLSPY & İLK YÜKLEME HASH SENKRONİZASYONU ── */
  const lineTabButtons = Array.from(document.querySelectorAll('[data-tab-type="line"][data-tab-target]'));

  if (lineTabButtons.length > 0) {
    const getTabSectionIds = (btn) => {
      const multi = btn.getAttribute("data-tab-sections");
      if (multi) {
        return multi
          .split(",")
          .map((id) => id.trim())
          .filter(Boolean);
      }
      const single = btn.getAttribute("data-tab-target");
      return single ? [single] : [];
    };

    const syncLineTabFromHash = (shouldFocus = false) => {
      if (!window.location.hash) return;
      const hashId = window.location.hash.slice(1);
      const matchingHashBtn = lineTabButtons.find((btn) => getTabSectionIds(btn).includes(hashId));
      if (matchingHashBtn) {
        setActiveTabButton(matchingHashBtn);
      }
      if (shouldFocus && hashId) {
        const targetEl = document.getElementById(hashId);
        if (targetEl) focusTargetSection(targetEl, true);
      }
    };

    let lastHashSyncKey = "";
    let lastHashSyncAt = 0;
    const syncLineTabFromHashDeduped = () => {
      const key = window.location.hash || "";
      const now = Date.now();
      if (key === lastHashSyncKey && now - lastHashSyncAt < 80) return;
      lastHashSyncKey = key;
      lastHashSyncAt = now;
      syncLineTabFromHash(true);
    };

    syncLineTabFromHash(false);
    window.addEventListener("hashchange", syncLineTabFromHashDeduped);
    window.addEventListener("popstate", syncLineTabFromHashDeduped);

    if ("IntersectionObserver" in window) {
      const sectionMap = new Map();
      lineTabButtons.forEach((btn) => {
        getTabSectionIds(btn).forEach((secId) => {
          const sectionEl = document.getElementById(secId);
          if (sectionEl) {
            sectionMap.set(sectionEl, btn);
          }
        });
      });

      const sectionObserver = new IntersectionObserver(
        (entries) => {
          if (isManualTabScroll) return;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const matchingBtn = sectionMap.get(entry.target);
              if (matchingBtn) {
                setActiveTabButton(matchingBtn);
              }
            }
          });
        },
        {
          rootMargin: "-20% 0px -65% 0px",
          threshold: 0,
        },
      );

      sectionMap.forEach((_, sectionEl) => sectionObserver.observe(sectionEl));
    }
  }

  /* ── 2. ORTAK KART AKORDİYON MOTORU (Jig Head ve Balık Kartları - .is-open & ARIA) ── */
  const toggleCardAccordion = (triggerButton, closeOthers = true) => {
    if (!triggerButton) return;

    const cardBody = triggerButton.closest(".lrf-grid-card");
    if (!cardBody) return;

    const btnText = triggerButton.querySelector("span");
    const isOpen = cardBody.classList.contains("is-open");

    if (!triggerButton.hasAttribute("data-original-text")) {
      triggerButton.setAttribute("data-original-text", btnText ? btnText.textContent : "Detaylar");
    }
    const originalText = triggerButton.getAttribute("data-original-text");

    if (closeOthers) {
      const parentMatrix = cardBody.closest(".lrf-grid-matrix");
      if (parentMatrix) {
        parentMatrix.querySelectorAll(".lrf-grid-card.is-open").forEach((otherCard) => {
          if (otherCard !== cardBody) {
            otherCard.classList.remove("is-open");
            const otherBtn = otherCard.querySelector('[data-action="toggle-jig"], [data-action="toggle-fish"]');
            if (otherBtn) {
              otherBtn.setAttribute("aria-expanded", "false");
              const otherSpan = otherBtn.querySelector("span");
              if (otherSpan && otherBtn.hasAttribute("data-original-text")) {
                otherSpan.textContent = otherBtn.getAttribute("data-original-text");
              }
            }
          }
        });
      }
    }

    if (isOpen) {
      cardBody.classList.remove("is-open");
      triggerButton.setAttribute("aria-expanded", "false");
      if (btnText) btnText.textContent = originalText;
    } else {
      cardBody.classList.add("is-open");
      triggerButton.setAttribute("aria-expanded", "true");
      if (btnText) btnText.textContent = "Gizle";
    }
  };

  /* ── 2B. AKORDİYON KARTLARI İÇİN ESNEK KAPALI YÜKSEKLİK EŞİTLEME MOTORU ── */
  const accordionMatrices = Array.from(document.querySelectorAll(".lrf-grid-matrix")).filter((matrix) => matrix.querySelector(".lrf-jig-card__panel, .lrf-fish-card__panel"));

  const syncAccordionCardHeights = () => {
    if (!accordionMatrices.length) return;
    const isSingleColumn = window.innerWidth <= 600;

    accordionMatrices.forEach((matrix) => {
      if (isSingleColumn) {
        matrix.style.removeProperty("--lrf-acc-card-min-h");
        return;
      }

      const cards = Array.from(matrix.children).filter((el) => el.classList.contains("lrf-grid-card"));
      if (!cards.length) return;

      matrix.style.removeProperty("--lrf-acc-card-min-h");

      let maxClosedHeight = 0;
      cards.forEach((card) => {
        let closedH = card.offsetHeight;
        if (card.classList.contains("is-open")) {
          const openPanel = card.querySelector(".lrf-jig-card__panel, .lrf-fish-card__panel");
          if (openPanel) {
            const panelStyle = window.getComputedStyle(openPanel);
            const panelMarginTop = parseFloat(panelStyle.marginTop) || 0;
            closedH = Math.max(0, closedH - (openPanel.offsetHeight + panelMarginTop));
          }
        }
        if (closedH > maxClosedHeight) {
          maxClosedHeight = closedH;
        }
      });

      if (maxClosedHeight > 0) {
        matrix.style.setProperty("--lrf-acc-card-min-h", `${Math.ceil(maxClosedHeight)}px`);
      }
    });
  };

  if (accordionMatrices.length) {
    syncAccordionCardHeights();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncAccordionCardHeights);
    }

    if ("ResizeObserver" in window) {
      const lastWidths = new WeakMap();
      let rafId = null;
      const matrixResizeObserver = new ResizeObserver((entries) => {
        let widthChanged = false;
        entries.forEach((entry) => {
          const w = Math.round(entry.contentRect.width);
          if (lastWidths.get(entry.target) !== w) {
            lastWidths.set(entry.target, w);
            widthChanged = true;
          }
        });
        if (!widthChanged) return;
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          syncAccordionCardHeights();
        });
      });
      accordionMatrices.forEach((matrix) => {
        lastWidths.set(matrix, Math.round(matrix.getBoundingClientRect().width));
        matrixResizeObserver.observe(matrix);
      });
    } else {
      window.addEventListener("resize", syncAccordionCardHeights);
    }
  }

  /* ── 3. KÜRESEL LIGHTBOX POPUP MOTORU (FOCUS TRAP, ARKA PLAN INERT & FOCUS RETURN) ── */
  let lastLightboxTrigger = null;
  let lightboxInertElements = [];

  const setLightboxBackgroundInert = (shouldInert) => {
    if (shouldInert) {
      lightboxInertElements = [];
      Array.from(document.body.children).forEach((child) => {
        if (child === lightbox || child.tagName === "SCRIPT" || child.hasAttribute("inert")) {
          return;
        }
        child.setAttribute("inert", "");
        lightboxInertElements.push(child);
      });
    } else {
      lightboxInertElements.forEach((el) => {
        el.removeAttribute("inert");
      });
      lightboxInertElements = [];
    }
  };

  const resolveLightboxSrc = (galleryItem) => {
    if (!galleryItem) return "";

    const childImg = galleryItem.querySelector("img");
    if (childImg && childImg.getAttribute("src")) {
      return childImg.getAttribute("src");
    }

    const imgName = galleryItem.getAttribute("data-lightbox-img") || "";
    if (!imgName) return "";
    if (imgName.includes("/")) return imgName;

    const isJig = JIG_KEYWORDS.some((keyword) => imgName.toLowerCase().includes(keyword));
    return (isJig ? "assets/images/jigs/" : "assets/images/sahteler/") + imgName;
  };

  const openLightbox = (galleryItem) => {
    if (!galleryItem || !lightbox || !lightboxImg || !lightboxTitle) return;

    const resolvedSrc = resolveLightboxSrc(galleryItem);
    if (!resolvedSrc) return;

    const title = galleryItem.getAttribute("data-lightbox-title") || "";
    lastLightboxTrigger = galleryItem;

    lightboxImg.onerror = () => {
      lightboxImg.alt = "Görsel yüklenemedi";
      lightboxTitle.textContent = title ? `${title} (Görsel yüklenemedi)` : "Görsel yüklenemedi";
    };
    lightboxImg.src = resolvedSrc;
    lightboxImg.alt = title || "LRF Ekipman Detay Görseli";
    lightboxTitle.textContent = title;

    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.touchAction = "none";

    setLightboxBackgroundInert(true);
    lightbox.removeAttribute("inert");
    lightbox.classList.add("lrf-lightbox-overlay--active");

    const closeBtn = document.getElementById("lrfLightboxClose");
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (lightbox && lightbox.classList.contains("lrf-lightbox-overlay--active")) {
      lightbox.classList.remove("lrf-lightbox-overlay--active");
      lightbox.setAttribute("inert", "");
      setLightboxBackgroundInert(false);

      document.documentElement.style.overflow = "";
      document.documentElement.style.touchAction = "";

      if (lightboxImg) {
        lightboxImg.onerror = null;
        lightboxImg.removeAttribute("src");
        lightboxImg.alt = "";
      }

      if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
        lastLightboxTrigger.focus();
        lastLightboxTrigger = null;
      }
    }
  };

  /* ── 4. BAĞIMSIZ SSS (FAQ) AKORDİYON MOTORU (ARIA + .is-open) ── */
  const toggleFaqEngine = (triggerElement) => {
    if (!triggerElement) return;

    const faqHolder = triggerElement.closest(".lrf-faq__box-holder");
    const currentItem = triggerElement.closest(".lrf-faq__item");
    if (!faqHolder || !currentItem) return;

    const isExpanded = triggerElement.getAttribute("aria-expanded") === "true";

    faqHolder.querySelectorAll(".lrf-faq__item.is-open").forEach((item) => {
      item.classList.remove("is-open");
      const btn = item.querySelector(".lrf-faq__trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });

    if (!isExpanded) {
      triggerElement.setAttribute("aria-expanded", "true");
      currentItem.classList.add("is-open");
    }
  };

  /* ── 4B. 100 PAGESPEED LITE YOUTUBE FACADE MOTORU (YOUTUBE-NOCOOKIE) ── */
  const parseVideoSeconds = (value) => {
    if (value === null) return null;
    const trimmed = value.trim();
    if (!/^\d+$/.test(trimmed)) return null;
    const seconds = Number.parseInt(trimmed, 10);
    return Number.isSafeInteger(seconds) ? seconds : null;
  };

  const liteYoutubeOriginalNodes = new WeakMap();

  const resetActiveLiteYoutubeFacades = (excludeElement = null) => {
    document.querySelectorAll(".lrf-video-facade.lrf-video-facade--loaded").forEach((activeFacade) => {
      if (activeFacade === excludeElement) return;

      const activeIframe = activeFacade.querySelector("iframe");
      if (activeIframe) {
        activeIframe.src = "about:blank";
        activeIframe.remove();
      }

      const originalNodes = liteYoutubeOriginalNodes.get(activeFacade);
      if (originalNodes) {
        lrfReplaceChildren(activeFacade, ...originalNodes.map((node) => node.cloneNode(true)));
      } else {
        lrfClearNode(activeFacade);
      }

      activeFacade.classList.remove("lrf-video-facade--loaded");
    });
  };

  const activateLiteYoutubeFacade = (facadeElement) => {
    if (!facadeElement || facadeElement.classList.contains("lrf-video-facade--loaded")) return;

    const rawVideoId = (facadeElement.getAttribute("data-video-id") || "").trim();
    if (!rawVideoId || !/^[A-Za-z0-9_-]{11}$/.test(rawVideoId)) {
      return;
    }

    resetActiveLiteYoutubeFacades(facadeElement);

    if (!liteYoutubeOriginalNodes.has(facadeElement)) {
      liteYoutubeOriginalNodes.set(
        facadeElement,
        Array.from(facadeElement.childNodes, (node) => node.cloneNode(true)),
      );
    }

    const videoTitle = (facadeElement.getAttribute("data-video-title") || "LRF Akademi Eğitim Videosu").trim();
    const startSec = parseVideoSeconds(facadeElement.getAttribute("data-start"));
    const endSec = parseVideoSeconds(facadeElement.getAttribute("data-end"));

    const params = new URLSearchParams({
      autoplay: "1",
      rel: "0",
    });

    if (startSec !== null && startSec > 0) {
      params.set("start", String(startSec));
    }
    if (endSec !== null && endSec > (startSec !== null && startSec !== undefined ? startSec : 0)) {
      params.set("end", String(endSec));
    }

    const iframe = document.createElement("iframe");
    iframe.className = "lrf-video-facade__iframe";
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(rawVideoId)}?${params.toString()}`;
    iframe.title = videoTitle;
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;

    iframe.setAttribute("tabindex", "-1");
    facadeElement.classList.add("lrf-video-facade--loaded");
    lrfReplaceChildren(facadeElement, iframe);
    iframe.focus({ preventScroll: true });
  };

  /* ── 6. MOBİL HAMBURGER MENÜ KONTROL MOTORU (INERT & FOCUS RETURN DESTEKLİ) ── */
  const mobileMediaQuery = window.matchMedia("(max-width: 900px)");

  const syncMobileMenuAccessibility = (isOpen) => {
    if (!navMenu) return;
    if (mobileMediaQuery.matches) {
      if (isOpen) {
        navMenu.removeAttribute("inert");
      } else {
        navMenu.setAttribute("inert", "");
      }
    } else {
      navMenu.removeAttribute("inert");
    }
  };

  const toggleMobileMenu = (forceClose = false, returnFocusToToggle = false) => {
    if (!toggleBtn || !navMenu) return;

    if (forceClose) {
      const wasOpen = navMenu.classList.contains("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Menüyü Aç");
      navMenu.classList.remove("is-open");
      syncMobileMenuAccessibility(false);
      if (wasOpen && returnFocusToToggle) {
        toggleBtn.focus();
      }
      return;
    }

    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    toggleBtn.setAttribute("aria-expanded", String(nextState));
    toggleBtn.setAttribute("aria-label", nextState ? "Menüyü Kapat" : "Menüyü Aç");
    navMenu.classList.toggle("is-open", nextState);
    syncMobileMenuAccessibility(nextState);
  };

  // İlk yüklemede mobil menü kapalıysa inert kalkanını uygula
  syncMobileMenuAccessibility(false);

  if (mobileMediaQuery.addEventListener) {
    mobileMediaQuery.addEventListener("change", (e) => {
      if (!e.matches) {
        toggleMobileMenu(true, false);
        syncMobileMenuAccessibility(false);
      } else {
        const isCurrentlyOpen = navMenu && navMenu.classList.contains("is-open");
        syncMobileMenuAccessibility(Boolean(isCurrentlyOpen));
      }
    });
  }

  /* ── ⚡ MERKEZİ GLOBAL OLAY DELEGASYON KALKANI ── */
  document.body.addEventListener("click", (event) => {
    const target = event.target;
    if (!target) return;

    // A. Mobil Hamburger Menü Tetikleyicisi, İç Link ve Dış Alan Kapatma
    const mobileToggle = target.closest("#lrfMobileToggle");
    if (mobileToggle) {
      event.stopPropagation();
      toggleMobileMenu();
      return;
    }

    if (navMenu && navMenu.classList.contains("is-open")) {
      if (target.closest(".lrf-navbar__item") || !target.closest("#lrfNavbarMenu")) {
        toggleMobileMenu(true, false);
      }
    }

    // B. Tab Buton Tetikleyicisi
    const tabBtn = target.closest("[data-tab-type]");
    if (tabBtn) {
      event.preventDefault();
      handleTabSwitch(tabBtn, true);
      return;
    }

    // B2. Sayfa İçi (#) Çapa Linkleri ve Skip-Link İçin Garantili Klavye Odağı Transferi
    const hashLink = target.closest('a[href^="#"]');
    if (hashLink && !hashLink.hasAttribute("data-tab-type")) {
      const rawHash = hashLink.getAttribute("href");
      if (rawHash && rawHash.length > 1) {
        const targetId = rawHash.slice(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          event.preventDefault();
          focusTargetSection(targetEl, true);
          if (history.pushState) {
            history.pushState(null, "", rawHash);
          }
          return;
        }
      }
    }

    // B3. 100 PageSpeed Lite YouTube Facade Oynatıcısı
    const videoFacade = target.closest(".lrf-video-facade");
    if (videoFacade && !videoFacade.classList.contains("lrf-video-facade--loaded")) {
      event.preventDefault();
      activateLiteYoutubeFacade(videoFacade);
      return;
    }

    // C. Galeri Lightbox Açıcı Sensörler
    const galleryItem = target.closest("[data-lightbox-img]");
    if (galleryItem) {
      openLightbox(galleryItem);
      return;
    }

    // D. Lightbox Kapatma Butonu veya Dış Alan Kapatıcı Sensör
    if (target.closest("#lrfLightboxClose") || (target.closest("#lrf-lightbox") && !target.closest(".lrf-lightbox-wrapper"))) {
      closeLightbox();
      return;
    }

    // E. Genel Kart Akordiyon Eylemleri
    const actionElement = target.closest("[data-action]");
    if (actionElement) {
      const action = actionElement.getAttribute("data-action");
      if (action === "toggle-jig" || action === "toggle-fish") {
        toggleCardAccordion(actionElement, true);
        return;
      }
    }

    // G. SSS Akordiyon Tetikleyicisi
    const faqTrigger = target.closest(".lrf-faq__trigger");
    if (faqTrigger) {
      toggleFaqEngine(faqTrigger);
    }
  });

  // H. Klavye Erişilebilirliği (ESC + Focus Trap + Enter/Space Lightbox + Tablist Yön/Home/End Tuşları)
  document.addEventListener("keydown", (event) => {
    if (document.querySelector(".lrf-report-backdrop.is-open")) return;
    const isLightboxActive = lightbox && lightbox.classList.contains("lrf-lightbox-overlay--active");
    const isMobileMenuOpen = navMenu && navMenu.classList.contains("is-open");

    if (event.key === "Escape") {
      if (isLightboxActive) {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (isMobileMenuOpen) {
        event.preventDefault();
        toggleMobileMenu(true, true);
        return;
      }
      return;
    }

    // Lightbox Açıkken Klavye Odağını İçeride Hapseden Focus Trap Kalkanı
    if (isLightboxActive && event.key === "Tab") {
      const focusableInLightbox = Array.from(lightbox.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'));
      if (focusableInLightbox.length > 0) {
        const firstEl = focusableInLightbox[0];
        const lastEl = focusableInLightbox[focusableInLightbox.length - 1];
        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        } else if (!lightbox.contains(document.activeElement)) {
          event.preventDefault();
          firstEl.focus();
        }
      }
      return;
    }

    const activeEl = document.activeElement;
    if (!activeEl) return;

    if (event.key === "Enter" || event.key === " ") {
      if (activeEl.hasAttribute("data-lightbox-img")) {
        event.preventDefault();
        openLightbox(activeEl);
        return;
      }
    }

    if ((event.key === "ArrowRight" || event.key === "ArrowLeft" || event.key === "Home" || event.key === "End") && activeEl.getAttribute("role") === "tab") {
      const tabList = activeEl.closest('[role="tablist"]');
      if (!tabList) return;
      const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
      const currentIndex = tabs.indexOf(activeEl);
      if (currentIndex === -1) return;

      event.preventDefault();
      let nextIndex = currentIndex;
      if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      }

      const nextTab = tabs[nextIndex];
      if (nextTab) {
        nextTab.focus();
        handleTabSwitch(nextTab, false);
      }
    }
  });

  /* ==========================================================================
   🧭 SAHA ARAÇLARI: CANLI MERA ANALİZİ, AY EVRESİ VE ÇANTA LİSTESİ MOTORU
   ========================================================================== */
  (() => {
    /* ── 1. ASTRONOMİK AY EVRESİ & UFUK YÜKSEKLİĞİ MOTORU (SAF JS - CANLI MERA TETİKLİ) ── */
    const computeLunarState = (lat, lon, dateObj = new Date()) => {
      const SYNODIC_MONTH = 29.53058867;
      const KNOWN_NEW_MOON = Date.UTC(2026, 10, 9, 7, 2, 0);
      const diffDays = (dateObj.getTime() - KNOWN_NEW_MOON) / 86400000;
      const cyclePos = ((diffDays % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
      const phaseRatio = cyclePos / SYNODIC_MONTH;
      const illumination = Math.round(((1 - Math.cos(2 * Math.PI * phaseRatio)) / 2) * 100);

      let phaseName = "Dolunay";
      let phaseEmoji = "🌕";
      if (phaseRatio < 0.03 || phaseRatio >= 0.97) {
        phaseName = "Yeni Ay";
        phaseEmoji = "🌑";
      } else if (phaseRatio < 0.22) {
        phaseName = "Hilal (Büyüyen)";
        phaseEmoji = "🌒";
      } else if (phaseRatio < 0.28) {
        phaseName = "İlk Dördün";
        phaseEmoji = "🌓";
      } else if (phaseRatio < 0.465) {
        phaseName = "Şişkin Ay (Büyüyen)";
        phaseEmoji = "🌔";
      } else if (phaseRatio <= 0.535) {
        phaseName = "Dolunay";
        phaseEmoji = "🌕";
      } else if (phaseRatio < 0.72) {
        phaseName = "Şişkin Ay (Küçülen)";
        phaseEmoji = "🌖";
      } else if (phaseRatio < 0.78) {
        phaseName = "Son Dördün";
        phaseEmoji = "🌗";
      } else {
        phaseName = "Hilal (Küçülen)";
        phaseEmoji = "🌘";
      }

      // Ay'ın seçilen koordinattaki anlık ufuk yüksekliği (derece) — düşük hassasiyetli J2000 astronomi hesabı
      const rad = Math.PI / 180;
      const d = dateObj.getTime() / 86400000 - 10957.5; // J2000.0 gün farkı
      const L = (218.316 + 13.176396 * d) * rad;
      const M = (134.963 + 13.064993 * d) * rad;
      const F = (93.272 + 13.22935 * d) * rad;
      const lonEcl = L + 6.289 * rad * Math.sin(M);
      const latEcl = 5.128 * rad * Math.sin(F);
      const eps = 23.4397 * rad;
      const ra = Math.atan2(Math.sin(lonEcl) * Math.cos(eps) - Math.tan(latEcl) * Math.sin(eps), Math.cos(lonEcl));
      const dec = Math.asin(Math.sin(latEcl) * Math.cos(eps) + Math.cos(latEcl) * Math.sin(eps) * Math.sin(lonEcl));
      const nLat = Number.isFinite(Number(lat)) ? Number(lat) : 41.0;
      const nLon = Number.isFinite(Number(lon)) ? Number(lon) : 29.0;
      const gmst = (280.16 + 360.9856235 * d) * rad;
      const H = gmst + nLon * rad - ra;
      const phi = nLat * rad;
      const sinAlt = Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H);
      const altitudeDeg = Math.round(Math.asin(Math.max(-1, Math.min(1, sinAlt))) / rad);

      return { phaseName, phaseEmoji, illumination, altitudeDeg, isAboveHorizon: altitudeDeg > 0, phaseRatio };
    };

    const resetMoonLureColorUI = () => {
      const dateEl = document.getElementById("lrfMoonDate");
      const phaseNameEl = document.getElementById("lrfMoonPhaseName");
      const stratBadgeEl = document.getElementById("lrfMoonStrategyBadge");
      const titleEl = document.getElementById("lrfMoonColorTitle");
      const descEl = document.getElementById("lrfMoonColorDesc");
      const tagsEl = document.getElementById("lrfMoonColorTags");
      if (dateEl) dateEl.textContent = "Canlı Mera Bekleniyor";
      if (phaseNameEl) phaseNameEl.textContent = "Mera Seçilmedi";
      if (stratBadgeEl) {
        stratBadgeEl.className = "lrf-badge lrf-badge--purple lrf-badge--sm";
        stratBadgeEl.textContent = "Canlı Veri Bekleniyor";
      }
      if (titleEl) titleEl.textContent = "Efektif Gece Işığı İçin Mera Seçin";
      if (descEl) {
        descEl.innerHTML = `Bu kart yalnızca takvim verisiyle tahmin yürütmez; yukarıdaki <a href="#canli-mera" class="lrf-inline-link">Canlı Mera Analizi</a> bölümünden konum veya kıyı şehri seçildiğinde Ay'ın ufuk açısı ve canlı bulutlulukla birleşerek açılır (gündüz saatlerinde üstteki gündüz kartına yönlendirir).`;
      }
      if (tagsEl) lrfClearNode(tagsEl);
      if (typeof window.lrfDrawMoonPhase === "function") {
        window.lrfDrawMoonPhase(null);
      }
    };

    const updateMoonLureColorUI = (lat, lon, label, cloudCover, isDay, waveHeight = null, extraMurky = false) => {
      const dateEl = document.getElementById("lrfMoonDate");
      const phaseNameEl = document.getElementById("lrfMoonPhaseName");
      const stratBadgeEl = document.getElementById("lrfMoonStrategyBadge");
      const titleEl = document.getElementById("lrfMoonColorTitle");
      const descEl = document.getElementById("lrfMoonColorDesc");
      const tagsEl = document.getElementById("lrfMoonColorTags");
      if (!phaseNameEl) return;

      const lunar = computeLunarState(lat, lon, new Date());
      const hasCloud = typeof cloudCover === "number" && !Number.isNaN(cloudCover);
      const cloud = hasCloud ? Math.max(0, Math.min(100, Math.round(cloudCover))) : 40;
      const isDayNow = isDay === 1;

      // Efektif Gece Işığı: Ay ufuk altındaysa %0; ufuk üstündeyse Doluluk × Bulut Geçirgenliği × Yükseklik Açısı
      let effectiveLight = 0;
      if (lunar.isAboveHorizon) {
        const cloudTransmission = 1 - (cloud / 100) * 0.85;
        const altFactor = Math.min(1, Math.max(0.28, lunar.altitudeDeg / 25));
        effectiveLight = Math.max(0, Math.min(100, Math.round(lunar.illumination * cloudTransmission * altFactor)));
      }

      const horizonText = lunar.isAboveHorizon ? `Ufuk Üstü (${lunar.altitudeDeg}°)` : "Ufuk Altında";
      if (dateEl) dateEl.textContent = label || "Seçili Mera";
      phaseNameEl.textContent = lunar.phaseName;
      if (typeof window.lrfDrawMoonPhase === "function") {
        window.lrfDrawMoonPhase({
          phaseRatio: lunar.phaseRatio,
          illumination: lunar.illumination,
          altitudeDeg: lunar.altitudeDeg,
          isAboveHorizon: lunar.isAboveHorizon,
          cloud,
          effectiveLight,
          isDayNow,
        });
      }

      if (isDayNow) {
        if (stratBadgeEl) {
          stratBadgeEl.className = "lrf-badge lrf-badge--orange lrf-badge--sm";
          stratBadgeEl.textContent = "Şu An Gündüz • Üstteki Gündüz Kartı Aktif";
        }
        if (titleEl) titleEl.textContent = "Merada Şu An Gündüz — Gece Kartı Bekleme Modunda";
        if (descEl) {
          descEl.textContent = `Seçtiğiniz merada şu an gündüz koşulları hakim olduğu için anlık avda üstteki Canlı Gündüz Sahte & Renk kartını kullanın. Hava karardığında Ay evresi (${lunar.phaseName}, %${lunar.illumination}), ufuk açısı ve o anki bulutluluk birleşerek bu kart otomatik açılır.`;
        }
        if (tagsEl) {
          lrfClearNode(tagsEl);
          const span = document.createElement("span");
          span.className = "lrf-badge lrf-badge--xs lrf-badge--orange";
          span.textContent = "↑ Üstteki Gündüz Stratejisi Aktif";
          tagsEl.appendChild(span);
        }
        return;
      }

      let strategyBadge = "Yarı Aydınlık Gece • Hibrit Strateji";
      let colorTitle = "Yüksek Kontrast: Glow Pembe + UV Beyaz";
      let colorDesc = `Meranızda anlık Efektif Gece Işığı %${effectiveLight} (${horizonText}, bulut %${cloud}). Balıklar hem hafif parlamaya hem siluete tepki verir; UV fenerle kısa şarj edilmiş pembe/beyaz silikonlar ve liman gölgelerinde mor tonlar en yüksek verimi sunar.`;
      let tags = [
        { label: "UV Pembe", cls: "lrf-badge--uv-pink" },
        { label: "Glow Beyaz", cls: "lrf-badge--glow" },
        { label: "UV Chartreuse", cls: "lrf-badge--uv-chartreuse" },
      ];

      const isMurkyNight = Boolean(extraMurky) || (typeof waveHeight === "number" && !Number.isNaN(waveHeight) && waveHeight >= 0.65);

      if (isMurkyNight) {
        strategyBadge = "Bulanık / Dalgalı Gece • Yüksek Kontrast & Koku";
        colorTitle = "Solid Beyaz, Glow (Fosforlu) ve Chartreuse + Kokulu Silikon";
        colorDesc = `Dalga veya kıyı kabarması (Lodos/swell) gece su altı görüşünü ciddi düşürür (Efektif Gece Işığı %${effectiveLight}). Şeffaf veya doğal simli yemler bulanık suda kaybolur; Solid Beyaz, UV fenerle şarj edilmiş Glow, Chartreuse ve güçlü koku/titreşim yayan silikonlarla yavaş ve dipte sunum yapın.`;
        tags = [
          { label: "Solid Beyaz / Glow", cls: "lrf-badge--glow" },
          { label: "UV Chartreuse", cls: "lrf-badge--uv-chartreuse" },
          { label: "UV Pembe", cls: "lrf-badge--uv-pink" },
          { label: "Kokulu / Titreşimli", cls: "lrf-badge--orange" },
        ];
      } else if (!lunar.isAboveHorizon || effectiveLight <= 25) {
        strategyBadge = !lunar.isAboveHorizon ? "Ay Ufuk Altında • Glow & UV Öncelikli" : "Düşük Efektif Işık • Glow & UV Öncelikli";
        colorTitle = "Glow (Fosforlu) ve Parlak UV Renkler";
        colorDesc = !lunar.isAboveHorizon
          ? `Gökyüzünde Ay %${lunar.illumination} dolulukta görünse de şu an ufkun altında (batmış) olduğu için su yüzeyine düşen efektif ışık %0'dır. Zifiri karanlıkta balığın yemi fark etmesi için UV fenerle şarj edilmiş Glow (fosforlu) beyaz, pembe veya chartreuse kokulu silikonları kullanın.`
          : `Ay %${lunar.illumination} dolulukta olsa da %${cloud} bulutluluk ışığı kestiği için Efektif Gece Işığı %${effectiveLight} seviyesinde. Su altı karanlık olduğundan Glow (fosforlu) beyaz, UV pembe ve chartreuse kokulu silikonlarla yavaş sunum yapın.`;
        tags = [
          { label: "Glow (Fosforlu)", cls: "lrf-badge--glow" },
          { label: "UV Beyaz", cls: "lrf-badge--uv-white" },
          { label: "UV Pembe", cls: "lrf-badge--uv-pink" },
          { label: "Chartreuse", cls: "lrf-badge--chartreuse" },
        ];
      } else if (effectiveLight >= 60) {
        strategyBadge = "Parlak Efektif Ay Işığı • Koyu Siluet Öncelikli";
        colorTitle = "Koyu Siluet (Siyah / Mor) ve Şeffaf Simli";
        colorDesc = `Ay ufuk üstünde (${lunar.altitudeDeg}°) ve bulutluluk düşük (%${cloud}) olduğu için Efektif Gece Işığı %${effectiveLight} ile çok yüksek. Aşırı parlak glow yemler balığı ürkütebilir; gökyüzüne karşı keskin siluet veren siyah, koyu mor veya doğal şeffaf gümüş simli silikonlara geçin.`;
        tags = [
          { label: "Siyah Siluet", cls: "lrf-badge--black" },
          { label: "Koyu Mor", cls: "lrf-badge--purple" },
          { label: "Siyah/Mavi", cls: "lrf-badge--black-blue" },
          { label: "Şeffaf Simli", cls: "lrf-badge--transparent" },
        ];
      }

      if (stratBadgeEl) {
        stratBadgeEl.className = "lrf-badge lrf-badge--purple lrf-badge--sm";
        stratBadgeEl.textContent = strategyBadge;
      }
      if (titleEl) titleEl.textContent = colorTitle;
      if (descEl) descEl.textContent = colorDesc;
      if (tagsEl) {
        lrfClearNode(tagsEl);
        tags.forEach((tag, idx) => {
          const span = document.createElement("span");
          const isPrimary = idx === 0 && tags.length > 1;
          span.className = `lrf-badge lrf-badge--xs lrf-lure-chip ${tag.cls}${isPrimary ? " lrf-lure-chip--primary" : ""}`;
          const dot = document.createElement("span");
          dot.className = "lrf-lure-chip__dot";
          dot.setAttribute("aria-hidden", "true");
          span.appendChild(dot);
          const lbl = document.createElement("span");
          lbl.textContent = tag.label;
          span.appendChild(lbl);
          if (isPrimary) {
            const star = document.createElement("span");
            star.className = "lrf-lure-chip__rank";
            star.textContent = "★ 1. Tercih";
            span.appendChild(star);
          }
          tagsEl.appendChild(span);
        });
      }
    };

    /* ── 2. CANLI MERA HAVA & DENİZ ANALİZİ (OPEN-METEO - KONUM VEYA ŞEHİR) ── */
    const fetchSpotBtn = document.getElementById("lrfFetchSpotBtn");
    const spotPickMapBtn = document.getElementById("lrfSpotPickMapBtn");
    const citySelectEl = document.getElementById("lrfCitySelect");
    const spotStatusEl = document.getElementById("lrfSpotStatus");
    const windSpeedEl = document.getElementById("lrfMetricWindSpeed");
    const windDirEl = document.getElementById("lrfMetricWindDir");
    const tempEl = document.getElementById("lrfMetricTemp");
    const waveEl = document.getElementById("lrfMetricWave");
    const waveSourceEl = document.getElementById("lrfMetricWaveSource");
    const currentEl = document.getElementById("lrfMetricCurrent");
    const currentSourceEl = document.getElementById("lrfMetricCurrentSource");
    const currentDirEl = document.getElementById("lrfMetricCurrentDir");
    const spotDepthSelectEl = document.getElementById("lrfSpotDepthSelect");
    const adviceBadgeEl = document.getElementById("lrfAdviceBadge");
    const adviceTitleEl = document.getElementById("lrfAdviceTitle");
    const adviceTextEl = document.getElementById("lrfAdviceText");
    const scoreStripEl = document.getElementById("lrfConditionScoreStrip");
    const scoreRingEl = document.getElementById("lrfScoreRing");
    const scoreValueEl = document.getElementById("lrfScoreValue");
    const scoreBadgeEl = document.getElementById("lrfScoreBadge");
    const scoreDescEl = document.getElementById("lrfScoreDesc");

    const hasLiveSpotTool = Boolean(spotStatusEl || fetchSpotBtn || citySelectEl);
    if (hasLiveSpotTool) {
      window.lrfLiveSpotConditions = { windSpeed: null, waveHeight: null, active: false };
    }

    const resolveHybridWaveHeight = (lat, lon, apiWaveM, windSpeed, windDir, windProfile = null) => {
      const nLat = Number(lat);
      const nLon = Number(lon);
      const isIstBogaz = Number.isFinite(nLat) && Number.isFinite(nLon) && nLat >= 41.005 && nLat <= 41.24 && nLon >= 28.975 && nLon <= 29.155;
      const canBogazCenterLon = 26.2 + (nLat - 40.0) * 1.22;
      const isCanBogaz = Number.isFinite(nLat) && Number.isFinite(nLon) && nLat >= 39.98 && nLat <= 40.45 && nLon >= 26.15 && nLon <= 26.76 && Math.abs(nLon - canBogazCenterLon) <= 0.085;
      const isChannel = isIstBogaz || isCanBogaz;

      const hasApi = typeof apiWaveM === "number" && Number.isFinite(apiWaveM) && !Number.isNaN(apiWaveM) && apiWaveM >= 0;
      const hasWind = typeof windSpeed === "number" && Number.isFinite(windSpeed) && !Number.isNaN(windSpeed);
      const hasWindDir = typeof windDir === "number" && Number.isFinite(windDir) && !Number.isNaN(windDir);
      const w = hasWind ? Math.max(0, windSpeed) : 0;

      // Dar kanallarda (Boğazlar) veya API'nin kara maskesi nedeniyle sıfıra yakın artık değer (< 0.04 m) döndürdüğü kıyılarda Hibrit Kıyı Çırpıntısı devreye girer
      const isMaskedLow = !hasApi || apiWaveM < 0.04;
      if (isChannel || isMaskedLow) {
        if (!hasWind && hasApi) {
          return {
            heightM: Number(apiWaveM.toFixed(2)),
            source: "live",
            sourceLabel: "Canlı Model Verisi",
            isEstimated: false,
          };
        }
        if (!hasWind && !hasApi) return null;

        // Fetch (rüzgar yolu) katsayısı: Boğaz kanal ekseni veya bölgesel kıyıya/karadan esiş yönelimi (deterministik fiziksel model)
        let fetchFactor = isChannel ? 1.05 : 0.92;
        if (hasWindDir) {
          const normDir = ((windDir % 360) + 360) % 360;
          if (isIstBogaz) {
            const isAlongAxis = (normDir >= 355 || normDir <= 55) || (normDir >= 175 && normDir <= 235);
            fetchFactor = isAlongAxis ? 1.22 : 0.78;
          } else if (isCanBogaz) {
            const isAlongAxis = (normDir >= 15 && normDir <= 75) || (normDir >= 195 && normDir <= 255);
            fetchFactor = isAlongAxis ? 1.2 : 0.78;
          } else {
            const resolvedProf = windProfile || (typeof getTurkishWindProfile === "function" ? getTurkishWindProfile(normDir, nLat, nLon) : null);
            if (resolvedProf) {
              fetchFactor = resolvedProf.onshoreSwell ? 1.15 : 0.78;
            }
          }
        }

        // Fiziksel kıyı çırpıntısı eğrisi (rüzgar hızı^1.45 * bölgesel fetch katsayısı)
        const rawEst = 0.015 + Math.pow(w / 10, 1.45) * 0.14 * fetchFactor;
        const baseFloor = hasApi && apiWaveM > 0.005 ? apiWaveM : 0.02;
        const estM = Math.max(baseFloor, Math.min(1.45, rawEst));
        return {
          heightM: Number(estM.toFixed(2)),
          source: "estimated",
          sourceLabel: isChannel ? "Kanal Çırpıntısı (Tahmini)" : "Kıyı Çırpıntısı (Tahmini)",
          isEstimated: true,
        };
      }

      // Açık deniz kıyıları: Open-Meteo Marine canlı dalga verisini doğrudan kullan
      const clampedM = Math.max(0, Math.min(8.0, apiWaveM));
      return {
        heightM: Number(clampedM.toFixed(2)),
        source: "live",
        sourceLabel: "Canlı Model Verisi",
        isEstimated: false,
      };
    };

    const resolveHybridMarineCurrent = (lat, lon, apiCurrentMs, apiCurrentDirDeg, windSpeed, windDir, waveHeight, windProfile = null) => {
      const nLat = Number(lat);
      const nLon = Number(lon);
      const isIstBogaz = Number.isFinite(nLat) && Number.isFinite(nLon) && nLat >= 41.005 && nLat <= 41.24 && nLon >= 28.975 && nLon <= 29.155;
      const canBogazCenterLon = 26.2 + (nLat - 40.0) * 1.22;
      const isCanBogaz = Number.isFinite(nLat) && Number.isFinite(nLon) && nLat >= 39.98 && nLat <= 40.45 && nLon >= 26.15 && nLon <= 26.76 && Math.abs(nLon - canBogazCenterLon) <= 0.085;
      const isChannel = isIstBogaz || isCanBogaz;

      const hasWind = typeof windSpeed === "number" && !Number.isNaN(windSpeed);
      const hasWave = typeof waveHeight === "number" && !Number.isNaN(waveHeight);
      const hasWindDir = typeof windDir === "number" && !Number.isNaN(windDir);
      const w = hasWind ? windSpeed : 0;
      const wv = hasWave ? waveHeight : 0;

      // 1. Dar Kanallar (İstanbul & Çanakkale Boğazı): 8–9 km uydu çözünürlüğü kanal içi akıntıyı ölçemediği için Bölgesel Kanal Tahmin Motoru kullanılır
      if (isChannel) {
        let baseMs = isIstBogaz ? 0.68 : 0.56;
        let windFactor = w * 0.013;
        if (hasWindDir) {
          const normDir = ((windDir % 360) + 360) % 360;
          const isNortherly = normDir >= 300 || normDir <= 65;
          const isSoutherly = normDir >= 145 && normDir <= 240;
          if (isNortherly) windFactor *= 1.35; // Poyraz/Yıldız yüzey kanal akıntısını hızlandırır
          else if (isSoutherly && w >= 18) windFactor = -Math.min(0.24, (w - 14) * 0.012); // Sert Lodos yüzey akışını frenler
        }
        const estMs = Math.max(0.35, Math.min(1.85, baseMs + windFactor + wv * 0.22));
        const defaultDir = isIstBogaz ? 200 : 225;
        const normCheckDir = hasWindDir ? ((windDir % 360) + 360) % 360 : null;
        const estDir = normCheckDir !== null && normCheckDir >= 155 && normCheckDir <= 230 && w >= 28 ? 20 : defaultDir;
        return {
          velocityMs: Number(estMs.toFixed(2)),
          velocityKmh: Number((estMs * 3.6).toFixed(1)),
          velocityKnots: Number((estMs / 0.514444).toFixed(2)),
          directionDeg: estDir,
          source: "estimated",
          sourceLabel: "Bölgesel Kanal Tahmini",
          isChannel: true,
        };
      }

      // 2. Açık Deniz Kıyıları: Open-Meteo canlı akıntı verisi varsa doğrudan kullan
      if (typeof apiCurrentMs === "number" && Number.isFinite(apiCurrentMs) && !Number.isNaN(apiCurrentMs)) {
        const clampedMs = Math.max(0, Math.min(3.0, apiCurrentMs));
        return {
          velocityMs: Number(clampedMs.toFixed(2)),
          velocityKmh: Number((clampedMs * 3.6).toFixed(1)),
          velocityKnots: Number((clampedMs / 0.514444).toFixed(2)),
          directionDeg: typeof apiCurrentDirDeg === "number" && !Number.isNaN(apiCurrentDirDeg) ? apiCurrentDirDeg : null,
          source: "live",
          sourceLabel: "Canlı Model Verisi",
          isChannel: false,
        };
      }

      // 3. Kıyıya çok yakın veya grid dışı (null) noktalarda rüzgar + dalga tabanlı kıyı sürüklenme tahmini
      if (hasWind || hasWave) {
        const normCoastalDir = hasWindDir ? ((windDir % 360) + 360) % 360 : null;
        const activeProf =
          windProfile || (normCoastalDir !== null ? getTurkishWindProfile(normCoastalDir, nLat, nLon) : null);
        const shoreFactor = activeProf ? (activeProf.onshoreSwell ? 1.15 : 0.78) : 1.0;
        const estMs = Math.max(0.06, Math.min(0.95, (0.08 + w * 0.0085 + wv * 0.2) * shoreFactor));
        const estDir = normCoastalDir !== null ? (normCoastalDir + 180) % 360 : null;
        return {
          velocityMs: Number(estMs.toFixed(2)),
          velocityKmh: Number((estMs * 3.6).toFixed(1)),
          velocityKnots: Number((estMs / 0.514444).toFixed(2)),
          directionDeg: estDir,
          source: "estimated",
          sourceLabel: "Kıyı Akıntı Tahmini",
          isChannel: false,
        };
      }

      return null;
    };

    const computeLrfConditionScore = (windSpeed, waveHeight, pressureDiff, currentPressure, temp, currentVelocity, extra = {}) => {
      const hasWind = typeof windSpeed === "number" && !Number.isNaN(windSpeed);
      const hasWave = typeof waveHeight === "number" && !Number.isNaN(waveHeight);
      if (!hasWind && !hasWave) return null;

      const effWind = hasWind ? computeEffectiveWind(windSpeed, extra.windGusts) : null;
      const wavePeriod = typeof extra.wavePeriod === "number" && !Number.isNaN(extra.wavePeriod) ? extra.wavePeriod : null;
      const swellHeight = typeof extra.swellHeight === "number" && !Number.isNaN(extra.swellHeight) ? extra.swellHeight : null;
      const windProf = extra.windProfile || null;

      let score = 96;

      // 1. Efektif Rüzgar Hızı (Ortalama + Hamle farkının %45'i; 6–10 km/s altın aralık)
      if (effWind !== null) {
        if (effWind < 6) {
          score -= (6 - effWind) * 0.75;
        } else if (effWind > 10) {
          const excess = effWind - 10;
          score -= excess * 1.45 + Math.pow(Math.max(0, effWind - 18), 1.35) * 0.65;
        }
      }

      // 2. Dalga Yüksekliği + Uzun Periyotlu Kıyı Kabarması / Lodos Etkisi
      if (hasWave) {
        if (waveHeight < 0.08) {
          score -= (0.08 - waveHeight) * 25;
        } else if (waveHeight > 0.25) {
          const waveExcess = waveHeight - 0.25;
          score -= waveExcess * 24 + Math.pow(Math.max(0, waveHeight - 0.7), 1.4) * 14;
        }
        // Uzun dalga periyodu (>=5.2 sn) veya ölü dalga kıyıda patlama & bulanıklık yaratır
        if (wavePeriod !== null && wavePeriod >= 5.2 && waveHeight >= 0.3) {
          score -= Math.min(12, (wavePeriod - 4.8) * 3.8);
        }
      }
      if (swellHeight !== null && swellHeight >= 0.45) {
        score -= Math.min(10, (swellHeight - 0.4) * 12);
      }
      if (windProf && windProf.onshoreSwell && effWind !== null && effWind >= 16) {
        // Kıyıya vuran Lodos / Poyraz / Karayel kabarma & hamle cezası
        const coastalPenalty = windProf.key === "lodos" ? 7 : 4.5;
        score -= Math.min(12, coastalPenalty + Math.max(0, effWind - 18) * 0.45);
      }

      // 3. Deniz Akıntısı Direnci (>0.65 m/s üstünde ultra hafif LRF hassasiyeti düşer)
      if (typeof currentVelocity === "number" && !Number.isNaN(currentVelocity) && currentVelocity > 0.65) {
        score -= Math.min(18, (currentVelocity - 0.65) * 18);
      }

      // 4. 6 Saatlik Barometrik Basınç Trendi (Sürekli ve kesintisiz eğri)
      if (typeof pressureDiff === "number" && !Number.isNaN(pressureDiff)) {
        if (pressureDiff < -0.5 && pressureDiff >= -2.0) {
          // Tatlı basınç düşüşü: balık beslenmesini tetikler (maks +3.0 puan)
          score += Math.abs(pressureDiff + 0.5) * 2.0;
        } else if (pressureDiff < -2.0 && pressureDiff >= -3.5) {
          // Geçiş bandı: +3.0 puandan 0'a yumuşak sönümleme
          score += 3.0 * (1 - (Math.abs(pressureDiff) - 2.0) / 1.5);
        } else if (pressureDiff < -3.5) {
          // Sert fırtına öncesi şok düşüş
          score -= (Math.abs(pressureDiff) - 3.5) * 4.5;
        } else if (pressureDiff > 0.8) {
          // Yükselen basınç: balık daha temkinli ve dipte
          score -= (pressureDiff - 0.8) * 2.8;
        }
      }

      // 5. Mutlak Basınç Dengesi (1010–1020 hPa ideal bant)
      if (typeof currentPressure === "number" && !Number.isNaN(currentPressure)) {
        if (currentPressure < 1006) {
          score -= Math.min(8, (1006 - currentPressure) * 0.7);
        } else if (currentPressure > 1024) {
          score -= Math.min(6, (currentPressure - 1024) * 0.5);
        }
      }

      // 6. Hava Sıcaklığı Konfor & Kıyı Aktivitesi Etkisi (14–26 °C ideal)
      if (typeof temp === "number" && !Number.isNaN(temp)) {
        if (temp < 10) {
          score -= Math.min(7, (10 - temp) * 0.55);
        } else if (temp > 30) {
          score -= Math.min(6, (temp - 30) * 0.7);
        }
      }

      // 7. Yağış / Yıldırım Güvenliği & Altın Av Penceresi
      const wSafety = extra.weatherSafety || null;
      if (wSafety && wSafety.penalty) {
        score -= wSafety.penalty;
      }
      if (wSafety && wSafety.level === "lightning") {
        score = Math.min(score, 22);
      } else if (extra.isGoldenNow && score >= 52) {
        score += 3;
      }

      return Math.max(8, Math.min(99, Math.round(score)));
    };

    const getCompassDirection = (deg) => {
      if (typeof deg !== "number" || Number.isNaN(deg)) return "--";
      const dirs = ["Kuzey (K)", "Kuzeydoğu (KD)", "Doğu (D)", "Güneydoğu (GD)", "Güney (G)", "Güneybatı (GB)", "Batı (B)", "Kuzeybatı (KB)"];
      const normalizedDeg = ((deg % 360) + 360) % 360;
      return dirs[Math.round(normalizedDeg / 45) % 8];
    };

    const getTurkishWindProfile = (deg, lat = null, lon = null) => {
      if (typeof deg !== "number" || Number.isNaN(deg)) return null;
      const profiles = [
        { key: "yildiz", name: "Yıldız", short: "K", gusty: false, murkyRisk: false },
        { key: "poyraz", name: "Poyraz", short: "KD", gusty: true, murkyRisk: false },
        { key: "gundogusu", name: "Gündoğusu", short: "D", gusty: false, murkyRisk: false },
        { key: "kesisleme", name: "Keşişleme", short: "GD", gusty: false, murkyRisk: false },
        { key: "kible", name: "Kıble", short: "G", gusty: true, murkyRisk: true },
        { key: "lodos", name: "Lodos", short: "GB", gusty: true, murkyRisk: true },
        { key: "gunbatisi", name: "Günbatısı", short: "B", gusty: false, murkyRisk: false },
        { key: "karayel", name: "Karayel", short: "KB", gusty: true, murkyRisk: true },
      ];
      const normalizedDeg = ((deg % 360) + 360) % 360;
      const base = profiles[Math.round(normalizedDeg / 45) % 8];
      const nLat = Number(lat);
      const nLon = Number(lon);
      let onshoreSwell = false;
      if (Number.isFinite(nLat) && Number.isFinite(nLon)) {
        if ((nLat >= 41.08 && nLon >= 27.6) || (nLat >= 40.75 && nLon >= 30.5)) {
          // Batı, Orta ve Doğu Karadeniz (Ordu, Giresun, Trabzon, Rize dahil): kuzeyli rüzgarlar açık denizden kıyıya patlar
          onshoreSwell = ["yildiz", "poyraz", "karayel"].includes(base.key);
        } else if (nLat >= 40.0 && nLat < 41.08 && nLon >= 26.2 && nLon < 30.5) {
          // Marmara: Lodos ve Kıble uzun fetch ile kabarma/bulanıklık basar; Poyraz kuzeyden hamleli
          onshoreSwell = ["lodos", "kible", "poyraz"].includes(base.key);
        } else if (nLat >= 40.45 && nLat < 40.85 && nLon >= 25.5 && nLon < 26.2) {
          // Kuzey Ege / Saros Körfezi (Enez): güneybatı ve güneyli rüzgarlar doğrudan körfeze basar
          onshoreSwell = ["lodos", "kible", "gunbatisi"].includes(base.key);
        } else if (nLat >= 36.5 && nLat < 40.45 && nLon >= 25.5 && nLon < 28.5) {
          // Ege: Lodos, Günbatısı ve Karayel açık denizden kıyıya basar
          onshoreSwell = ["lodos", "gunbatisi", "karayel"].includes(base.key);
        } else if (nLat >= 35.8 && nLat < 37.3 && nLon >= 28.5 && nLon <= 36.6) {
          // Akdeniz: Lodos, Kıble ve Keşişleme güneyden açık deniz kabarması getirir
          onshoreSwell = ["lodos", "kible", "kesisleme"].includes(base.key);
        }
      }
      return { ...base, onshoreSwell };
    };

    const computeEffectiveWind = (windSpeed, windGusts) => {
      if (typeof windSpeed !== "number" || Number.isNaN(windSpeed)) return null;
      if (typeof windGusts === "number" && !Number.isNaN(windGusts) && windGusts > windSpeed) {
        return Number((windSpeed + (windGusts - windSpeed) * 0.45).toFixed(1));
      }
      return windSpeed;
    };

    const evaluateWeatherSafety = (weatherCode) => {
      const code = typeof weatherCode === "number" && !Number.isNaN(weatherCode) ? weatherCode : 0;
      if (code >= 95) {
        return {
          level: "lightning",
          label: "Gök Gürültülü Fırtına",
          penalty: 40,
          note: "Yıldırım / gök gürültüsü riski: Karbon LRF kamışı paratoner etkisi yaratır; açık kıyı ve kayalıklardan derhal uzaklaşın!",
        };
      }
      if (code === 65 || code === 67 || code === 81 || code === 82) {
        return {
          level: "heavy-rain",
          label: "Kuvvetli Sağanak",
          penalty: 14,
          note: "Kuvvetli sağanak kıyıda çamurlanma ve bulanıklık yaratır; yüksek kontrastlı (Chartreuse/Glow) sahtelerle korunaklı nokta seçin.",
        };
      }
      if ((code >= 51 && code <= 63) || code === 80) {
        return {
          level: "light-rain",
          label: "Hafif Yağış",
          penalty: 0,
          note: "Hafif yağış su yüzeyini kırarak balığın ürkekliğini azaltır; çoğu zaman LRF için verimli bir beslenme penceresi açar.",
        };
      }
      return { level: "clear", label: "", penalty: 0, note: "" };
    };

    const parseLocalIsoMinutes = (isoStr) => {
      if (!isoStr || typeof isoStr !== "string") return null;
      const m = isoStr.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
      if (!m) return null;
      const utcMs = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]));
      return Math.round(utcMs / 60000);
    };

    const computeGoldenWindow = (daily, currentTimeStr) => {
      if (!daily || !Array.isArray(daily.sunrise) || !Array.isArray(daily.sunset) || !currentTimeStr) return null;
      const nowMin = parseLocalIsoMinutes(currentTimeStr);
      if (nowMin === null) return null;

      const todayPrefix = String(currentTimeStr).slice(0, 10);
      let todayIdx = daily.sunrise.findIndex((s) => String(s).startsWith(todayPrefix));
      if (todayIdx < 0) todayIdx = daily.sunrise.length > 1 ? 1 : 0;

      const todaySr = daily.sunrise[todayIdx] || null;
      const todaySs = daily.sunset[todayIdx] || null;
      const nextSr = daily.sunrise[todayIdx + 1] || null;

      const srHHMM = todaySr ? String(todaySr).slice(11, 16) : "--:--";
      const ssHHMM = todaySs ? String(todaySs).slice(11, 16) : "--:--";

      const events = [];
      if (todaySr) events.push({ kind: "sunrise", label: "Şafak", hhmm: srHHMM, min: parseLocalIsoMinutes(todaySr) });
      if (todaySs) events.push({ kind: "sunset", label: "Günbatımı", hhmm: ssHHMM, min: parseLocalIsoMinutes(todaySs) });
      if (nextSr) events.push({ kind: "sunrise", label: "Yarın Şafak", hhmm: String(nextSr).slice(11, 16), min: parseLocalIsoMinutes(nextSr) });

      for (const ev of events) {
        if (ev.min !== null && Math.abs(nowMin - ev.min) <= 45) {
          return {
            isGoldenNow: true,
            kind: ev.kind,
            activeHHMM: ev.hhmm,
            srHHMM,
            ssHHMM,
            badge: ev.kind === "sunrise" ? "Şafak Altın Pencere" : "Akşam Suyu Aktif",
            badgeCls: "lrf-badge lrf-badge--orange lrf-badge--xs",
            val: `${srHHMM} / ${ssHHMM}`,
            desc: ev.kind === "sunrise"
              ? "Şafak geçişi (±45 dk) aktif: İstavrit, levrek ve kıyı avcıları en yüksek beslenme penceresinde."
              : "Günbatımı geçişi (±45 dk) aktif: Akşam suyunda pembe/glow-şeffaf hibrit silikonlar pik yapar.",
          };
        }
      }

      const upcoming = events.filter((ev) => ev.min !== null && ev.min > nowMin).sort((a, b) => a.min - b.min)[0];
      let desc = `Gündoğumu ${srHHMM} • Günbatımı ${ssHHMM}.`;
      let badge = "Normal Işık Saati";
      let waitTxt = "";
      if (upcoming) {
        const diffMin = upcoming.min - nowMin;
        const hrs = Math.floor(diffMin / 60);
        const mins = diffMin % 60;
        waitTxt = hrs > 0 ? `${hrs} sa ${mins} dk` : `${mins} dk`;
        badge = `${upcoming.label} • ${waitTxt}`;
        desc = `Bir sonraki altın pencere (${upcoming.label} ${upcoming.hhmm}) için ${waitTxt} var (±45 dk geçiş en verimli saattir).`;
      }

      return {
        isGoldenNow: false,
        kind: upcoming ? upcoming.kind : "none",
        upcomingHHMM: upcoming ? upcoming.hhmm : "",
        srHHMM,
        ssHHMM,
        waitTxt,
        badge,
        badgeCls: "lrf-badge lrf-badge--cyan lrf-badge--xs",
        val: `${srHHMM} / ${ssHHMM}`,
        desc,
      };
    };

    const computeWindTrend = (hourly, currentTimeStr, currentRawWind) => {
      if (!hourly || !Array.isArray(hourly.time) || !Array.isArray(hourly.wind_speed_10m) || currentRawWind === null) return null;
      const curPrefix = String(currentTimeStr || "").slice(0, 13);
      const curIdx = curPrefix ? hourly.time.findIndex((t) => String(t).startsWith(curPrefix)) : -1;
      if (curIdx < 0) return null;

      const futureWinds = [];
      const futureGusts = [];
      const series = [];
      const curG = Array.isArray(hourly.wind_gusts_10m) ? Number(hourly.wind_gusts_10m[curIdx]) : NaN;
      series.push({ offset: 0, wind: currentRawWind, gust: !Number.isNaN(curG) ? curG : null });
      for (let k = curIdx + 1; k <= Math.min(hourly.time.length - 1, curIdx + 6); k++) {
        const w = Number(hourly.wind_speed_10m[k]);
        const g = Array.isArray(hourly.wind_gusts_10m) ? Number(hourly.wind_gusts_10m[k]) : NaN;
        if (!Number.isNaN(w)) {
          futureWinds.push(w);
          series.push({ offset: k - curIdx, wind: w, gust: !Number.isNaN(g) ? g : null });
        }
        if (!Number.isNaN(g)) futureGusts.push(g);
      }
      if (futureWinds.length < 2) return null;

      const avgFuture = futureWinds.reduce((a, b) => a + b, 0) / futureWinds.length;
      const peakFuture = Math.max(...futureWinds);
      const peakGust = futureGusts.length ? Math.max(...futureGusts) : null;
      const diff = avgFuture - currentRawWind;
      const gustNote = peakGust !== null && peakGust >= 28 && peakGust >= avgFuture + 8 ? ` (ani esintiler ${Math.round(peakGust)} km/s'i bulabilir)` : "";

      if (diff <= -5 || (currentRawWind >= 18 && avgFuture <= 14)) {
        return {
          dir: "easing",
          badge: "↘ Yatışıyor",
          badgeCls: "lrf-badge lrf-badge--teal lrf-badge--sm",
          val: `${currentRawWind.toFixed(0)} → ~${Math.round(avgFuture)} km/s`,
          desc: `Önümüzdeki 3–6 saatte ortalama rüzgar ~${Math.round(avgFuture)} km/s bandına düşüyor${gustNote}; av koşulları giderek rahatlayacak.`,
          series,
        };
      }
      if (diff >= 5 || (peakFuture >= 22 && peakFuture - currentRawWind >= 4)) {
        return {
          dir: "rising",
          badge: "↗ Sertleşiyor",
          badgeCls: "lrf-badge lrf-badge--red lrf-badge--sm",
          val: `${currentRawWind.toFixed(0)} → ~${Math.round(peakFuture)} km/s`,
          desc: `Önümüzdeki 3–6 saatte ortalama rüzgar ~${Math.round(peakFuture)} km/s seviyesine yükseliyor${gustNote}; açık kıyıda avı kısa tutun.`,
          series,
        };
      }
      return {
        dir: "steady",
        badge: "→ Stabil",
        badgeCls: "lrf-badge lrf-badge--cyan lrf-badge--sm",
        val: `${currentRawWind.toFixed(0)} → ~${Math.round(avgFuture)} km/s`,
        desc: `Önümüzdeki 3–6 saatte ortalama rüzgar ~${Math.round(avgFuture)} km/s civarında seyrediyor${gustNote}; belirgin bir kırılma beklenmiyor.`,
        series,
      };
    };

    const detectTurkishSeaRegion = (lat = null, lon = null) => {
      const nLat = Number(lat);
      const nLon = Number(lon);
      if (Number.isFinite(nLat) && Number.isFinite(nLon)) {
        if ((nLat >= 41.08 && nLon >= 27.6) || (nLat >= 40.75 && nLon >= 30.5)) {
          return { key: "karadeniz", label: "Karadeniz" };
        }
        if (nLat >= 40.0 && nLat < 41.08 && nLon >= 26.2 && nLon < 30.5) {
          return { key: "marmara", label: "Marmara & Boğazlar" };
        }
        if (nLat >= 40.45 && nLat < 40.85 && nLon >= 25.5 && nLon < 26.2) {
          return { key: "saros", label: "Kuzey Ege & Saros" };
        }
        if (nLat >= 36.5 && nLat < 40.45 && nLon >= 25.5 && nLon < 28.5) {
          return { key: "ege", label: "Ege" };
        }
        if (nLat >= 35.8 && nLat < 37.3 && nLon >= 28.5 && nLon <= 36.6) {
          return { key: "akdeniz", label: "Akdeniz" };
        }
      }
      return { key: "genel", label: "Türkiye Kıyıları" };
    };

    const computeTargetSpeciesByTemp = (seaTemp, isDay, isMurky, isGoldenNow, lat = null, lon = null) => {
      const region = detectTurkishSeaRegion(lat, lon);
      const rk = region.key;

      const regionalDefaultTags = {
        karadeniz: ["İstavrit", "İskorpit", "Çinekop", "Mezgit"],
        marmara: ["İstavrit", "İskorpit", "Eşkina", "Çinekop"],
        saros: ["İstavrit", "Karagöz", "Melanur", "Levrek"],
        ege: ["İstavrit", "Çipura", "Melanur", "Karagöz"],
        akdeniz: ["Melanur", "Çipura", "Kupes", "Levrek"],
        genel: ["İstavrit", "İskorpit", "Karagöz", "Mırmır"],
      };

      if (seaTemp === null || Number.isNaN(seaTemp)) {
        return {
          seaTemp: null,
          regionKey: rk,
          regionLabel: region.label,
          thermalState: "neutral",
          badgeCls: "lrf-badge--cyan",
          tempBadge: "Su -- °C",
          tags: regionalDefaultTags[rk] || regionalDefaultTags.genel,
          desc: `${region.label} için anlık deniz suyu sıcaklığı alınamadı; bölgenin öne çıkan kıyı LRF türleri gösteriliyor.`,
          hot: false,
        };
      }

      const tStr = `Su ${seaTemp.toFixed(1)} °C`;

      if (seaTemp < 12) {
        const coldMap = {
          karadeniz: isDay
            ? (isMurky ? ["Levrek (Köpük)", "Çinekop", "İskorpit", "Mezgit"] : ["İskorpit", "Mezgit", "İstavrit (Derin)", "Kaya Balığı"])
            : ["İskorpit (Dip)", "Çinekop", "İstavrit (Yavaş)", "Mezgit"],
          marmara: isDay
            ? (isMurky ? ["Levrek (Köpük)", "Çinekop", "İskorpit", "Kaya Balığı"] : ["İskorpit", "İstavrit (Derin)", "Çinekop", "Kaya Balığı"])
            : ["İskorpit (Dip)", "İstavrit (Yavaş)", "Çinekop", "Mırmır (Derin)"],
          saros: isDay
            ? (isMurky ? ["Levrek (Köpük)", "İskorpit", "Karagöz", "Kaya Balığı"] : ["İskorpit", "İstavrit (Derin)", "Karagöz", "Melanur"])
            : ["İskorpit (Dip)", "İstavrit (Yavaş)", "Levrek", "Mırmır (Derin)"],
          ege: isDay
            ? (isMurky ? ["Levrek (Köpük)", "İskorpit", "Karagöz", "Çipura"] : ["İskorpit", "Karagöz", "İstavrit (Derin)", "Melanur"])
            : ["İskorpit (Dip)", "Levrek", "Mırmır (Derin)", "Karagöz"],
          akdeniz: isDay
            ? (isMurky ? ["Levrek (Köpük)", "Melanur", "Çipura", "İskorpit"] : ["Melanur", "Çipura", "Karagöz", "İskorpit"])
            : ["Levrek", "Mırmır", "İskorpit (Dip)", "Baraküda (Gece)"],
          genel: isDay
            ? (isMurky ? ["Levrek (Köpük)", "İskorpit", "Kaya Balığı"] : ["İskorpit", "İstavrit (Derin)", "Kaya Balığı"])
            : ["İskorpit (Dip)", "İstavrit (Yavaş)", "Mırmır (Derin)"],
        };
        return {
          seaTemp,
          regionKey: rk,
          regionLabel: region.label,
          thermalState: "cold",
          badgeCls: "lrf-badge--blue",
          tempBadge: `${tStr} • Soğuk`,
          tags: coldMap[rk] || coldMap.genel,
          desc: "Soğuk kış suyu: balık metabolizması yavaştır, dip teması ve uzun duraklatmalı ağır çekim şart.",
          hot: false,
        };
      }

      if (seaTemp < 18) {
        const coolMap = {
          karadeniz: isDay
            ? (isMurky ? ["Levrek (Köpük)", "Çinekop", "İstavrit", "Mezgit"] : ["İstavrit", "Çinekop", "İskorpit", "Zargana"])
            : ["Eşkina", "Çinekop", "İstavrit", "İskorpit"],
          marmara: isDay
            ? (isMurky ? ["Levrek (Lodos)", "Çinekop / Sarıkanat", "İstavrit", "Karagöz"] : ["İstavrit", "Çinekop", "Karagöz", "İsparoz"])
            : ["Eşkina", "İstavrit", "Çinekop", "İskorpit"],
          saros: isDay
            ? (isMurky ? ["Levrek (Lodos)", "Karagöz", "Melanur", "İstavrit"] : ["İstavrit", "Karagöz", "Melanur", "Zargana"])
            : ["Eşkina", "Levrek", "İstavrit", "Mırmır"],
          ege: isDay
            ? (isMurky ? ["Levrek (Lodos)", "Çipura", "Karagöz", "Melanur"] : ["İstavrit", "Çipura", "Melanur", "Karagöz"])
            : ["Eşkina", "Mırmır", "Levrek", "İskorpit"],
          akdeniz: isDay
            ? (isMurky ? ["Levrek (Köpük)", "Melanur", "Çipura", "Kupes"] : ["Melanur", "Çipura", "Kupes", "Zargana"])
            : ["Baraküda (Gece)", "Mırmır", "Levrek", "Eşkina"],
          genel: isDay
            ? (isMurky ? ["Levrek (Lodos)", "Karagöz", "İstavrit"] : ["İstavrit", "Karagöz", "İsparoz"])
            : ["Eşkina", "İstavrit", "İskorpit"],
        };
        return {
          seaTemp,
          regionKey: rk,
          regionLabel: region.label,
          thermalState: "cool",
          badgeCls: "lrf-badge--cyan",
          tempBadge: `${tStr} • Serin`,
          tags: coolMap[rk] || coolMap.genel,
          desc: isGoldenNow
            ? "Serin geçiş suyu + altın pencere: kıyı hareketi yüksek, orta su ve kayalık kenarları çok verimli."
            : "Serin geçiş suyu: kayalık kenarlarda ve köpüklü/akıntılı kıyılarda beslenme hareketi güçlüdür.",
          hot: true,
        };
      }

      if (seaTemp <= 24.5) {
        const idealMap = {
          karadeniz: isDay
            ? ["İstavrit", "Zargana", "Mırmır", "İskorpit"]
            : ["Eşkina", "İstavrit", "Mırmır", "İskorpit"],
          marmara: isDay
            ? ["İstavrit", "Karagöz", "Zargana", "Mırmır"]
            : ["Eşkina", "Mırmır", "İstavrit", "Karagöz"],
          saros: isDay
            ? ["İstavrit", "Karagöz", "Melanur", "Zargana", "Mırmır"]
            : ["Eşkina", "Mırmır", "İstavrit", "Karagöz"],
          ege: isDay
            ? ["Çipura", "Melanur", "Karagöz", "İstavrit", "Kupes"]
            : ["Eşkina", "Mırmır", "Çipura", "İstavrit"],
          akdeniz: isDay
            ? ["Melanur", "Çipura", "Kupes", "Zargana", "Levrek"]
            : ["Baraküda (Şafak/Gece)", "Mırmır", "Eşkina", "Kupes"],
          genel: isDay
            ? ["İstavrit", "Karagöz", "Zargana", "Mırmır"]
            : ["Eşkina", "Mırmır", "İstavrit", "Karagöz"],
        };
        return {
          seaTemp,
          regionKey: rk,
          regionLabel: region.label,
          thermalState: "ideal",
          badgeCls: "lrf-badge--teal",
          tempBadge: `${tStr} • Altın`,
          tags: idealMap[rk] || idealMap.genel,
          desc: "Altın sezon su sıcaklığı: kıyı ekosisteminde tüm hedef LRF türleri aktif beslenme bandında.",
          hot: true,
        };
      }

      const warmMap = {
        karadeniz: isDay && !isGoldenNow
          ? ["Derin İstavrit", "Zargana", "Mırmır", "İskorpit"]
          : ["Eşkina", "Mırmır", "Gece İstavrit", "İskorpit"],
        marmara: isDay && !isGoldenNow
          ? ["Derin İstavrit", "Zargana", "Gölge Karagöz", "Mırmır"]
          : ["Mırmır", "Eşkina", "Gece İstavrit", "İskorpit"],
        saros: isDay && !isGoldenNow
          ? ["Derin İstavrit", "Zargana", "Melanur", "Gölge Karagöz"]
          : ["Mırmır", "Eşkina", "Gece İstavrit", "Levrek"],
        ege: isDay && !isGoldenNow
          ? ["Melanur", "Zargana", "Çipura (Derin)", "Kupes"]
          : ["Mırmır", "Eşkina", "Gece İstavrit", "Kupes"],
        akdeniz: isDay && !isGoldenNow
          ? ["Zargana", "Melanur", "Kupes", "Çipura (Derin)"]
          : ["Baraküda (Gece)", "Mırmır", "Kupes", "Levrek"],
        genel: isDay && !isGoldenNow
          ? ["Derin İstavrit", "Zargana", "Gölge Karagöz"]
          : ["Mırmır", "Eşkina", "Gece İstavrit"],
      };
      return {
        seaTemp,
        regionKey: rk,
        regionLabel: region.label,
        thermalState: "warm",
        badgeCls: "lrf-badge--orange",
        tempBadge: `${tStr} • Sıcak`,
        tags: warmMap[rk] || warmMap.genel,
        desc: "Sıcak yaz suyu: gündüz balık derine ve akıntılı gölgelere çekilir; asıl verim gece ve şafaktadır.",
        hot: !isDay || isGoldenNow,
      };
    };

    const buildLrfTackleAdvice = (windSpeed, waveHeight, opts = {}) => {
      const hasWindData = typeof windSpeed === "number" && !Number.isNaN(windSpeed);
      const hasWaveData = typeof waveHeight === "number" && !Number.isNaN(waveHeight);

      if (!hasWindData && !hasWaveData) {
        return {
          badge: "Veri Eksik • Manuel Kontrol Önerilir",
          badgeClass: "lrf-badge lrf-badge--cyan lrf-badge--sm",
          title: "Anlık Rüzgar ve Dalga Verisi Alınamadı",
          desc: "Bu koordinat için anlık rüzgar ve dalga verisi alınamadığından otomatik gramaj tavsiyesi üretilemedi. Kıyıdaki güncel rüzgarı gözlemleyerek alttaki Sahte Ağırlık Hesaplayıcısı üzerinden manuel seçim yapabilirsiniz.",
        };
      }

      const rawWind = hasWindData ? windSpeed : 0;
      const windGusts = typeof opts.windGusts === "number" && !Number.isNaN(opts.windGusts) ? opts.windGusts : null;
      const wind = hasWindData ? computeEffectiveWind(rawWind, windGusts) : 0;
      const wave = hasWaveData ? waveHeight : 0;
      const wavePeriod = typeof opts.wavePeriod === "number" && !Number.isNaN(opts.wavePeriod) ? opts.wavePeriod : null;
      const swellHeight = typeof opts.swellHeight === "number" && !Number.isNaN(opts.swellHeight) ? opts.swellHeight : null;
      const condScore = typeof opts.condScore === "number" && !Number.isNaN(opts.condScore) ? opts.condScore : null;
      const windProf = opts.windProfile || null;
      const curMs = typeof opts.currentVelocity === "number" && !Number.isNaN(opts.currentVelocity) ? opts.currentVelocity : 0;
      const depthKey = opts.depth || "mid";
      const terrainKey = opts.terrain || "balanced";
      const pressureDiff = typeof opts.pressureDiff === "number" && !Number.isNaN(opts.pressureDiff) ? opts.pressureDiff : null;
      const seaTemp = typeof opts.seaTemp === "number" && !Number.isNaN(opts.seaTemp) ? opts.seaTemp : null;
      const wSafety = opts.weatherSafety || null;
      const isGoldenNow = Boolean(opts.isGoldenNow);

      if (wSafety && wSafety.level === "lightning") {
        return {
          badge: "⚡ Gök Gürültülü Fırtına • Karbon Kamış Riski",
          badgeClass: "lrf-badge lrf-badge--red lrf-badge--sm",
          title: "Yıldırım Riski — Açık Kıyıda Avlanmayın!",
          desc: "Bölgede gök gürültülü sağanak / şimşek aktivitesi tespit edildi. Karbon fiber LRF kamışları yüksek iletkendir ve paratoner riski taşır; fırtına tamamen uzaklaşana kadar kıyıdan ve açık kayalıklardan uzak durun.",
        };
      }

      // 4 Boyutlu Fiziksel Direnç Gramajı: Efektif Rüzgar (Hamle Dahil) + Dalga + Akıntı + Mera Derinliği
      const depthBase = depthKey === "shallow" ? 0.9 : depthKey === "deep" ? 2.3 : depthKey === "xdeep" ? 3.3 : 1.5;
      const depthText = depthKey === "shallow" ? "sığ (0–2 m)" : depthKey === "deep" ? "derin (5–10 m)" : depthKey === "xdeep" ? "çok derin (10 m+)" : "orta (2–5 m)";
      const terrainText = terrainKey === "rocky" ? "kayalık/midyeli" : terrainKey === "finesse" ? "kumluk/açık" : "karma kıyı";
      const leaderRec = terrainKey === "rocky" ? "0.18–0.20 mm FC lider (95–120 cm)" : terrainKey === "finesse" ? "0.12–0.14 mm ince FC lider" : "0.16–0.18 mm FC lider";
      const headRec = terrainKey === "rocky" ? "Stand-up / Cheburashka veya ofset jig head" : terrainKey === "finesse" ? "Round Head veya Carolina/sürtme" : "Round veya Dart Head";
      const terrainNote =
        terrainKey === "rocky"
          ? " Kayalık/midyeli zeminde sürtünme ve takılma riskine karşı 0.18–0.20 mm kalın FC lider ve Stand-up/Cheburashka kurulumu seçin."
          : terrainKey === "finesse"
            ? " Kumluk/açık zeminde takılma riski düşüktür; 0.12–0.14 mm ince liderle zemini sürterek tarama yüksek verim verir."
            : "";

      let windTypeNote = "";
      const hasStrongGust = windGusts !== null && windGusts >= 26 && windGusts - rawWind >= 7;
      const hasLongPeriod = wavePeriod !== null && wavePeriod >= 5.2 && wave >= 0.3;
      const hasHeavySwell = swellHeight !== null && swellHeight >= 0.65;
      const isOnshoreImpact = Boolean(windProf && windProf.onshoreSwell && (wind >= 15 || hasStrongGust || hasLongPeriod));
      const isSevereOnshore = Boolean(
        windProf && windProf.onshoreSwell && (wind >= 20 || (wind >= 17 && (hasStrongGust || hasLongPeriod || wave >= 0.5)))
      );
      const windLabel = windProf ? windProf.name : "Rüzgar";
      if (isOnshoreImpact) {
        let windClause = `${windProf.name} (${windProf.short}) rüzgarı`;
        if (hasStrongGust && hasLongPeriod) {
          windClause += `, ${Math.round(windGusts)} km/s'e ulaşan ani esintileri ve ${wavePeriod.toFixed(1)} sn dalga periyoduyla`;
        } else if (hasStrongGust) {
          windClause += `, ${Math.round(windGusts)} km/s'e ulaşan ani esintileriyle`;
        } else if (hasLongPeriod) {
          windClause += `, ${wavePeriod.toFixed(1)} sn dalga periyoduyla`;
        }
        if (windProf.key === "lodos" || windProf.key === "kible") {
          windTypeNote = ` ${windClause} kıyıda kabarma ve bulanıklık yaratır; açık kıyı yerine korunaklı mendirek içi veya fluo/titreşimli sahte seçin.`;
        } else {
          windTypeNote = ` ${windClause} kıyıya dik dalga ve ip karnı basar; düşük kamış açısı ve rüzgar altı noktalar avantaj sağlar.`;
        }
      } else if (hasStrongGust) {
        windTypeNote = ` Rüzgar ani esintili (ortalama ${rawWind.toFixed(0)} km/s, zaman zaman ${Math.round(windGusts)} km/s): ani rüzgar patlamalarında ip karnı oluşmaması için kamış ucunu suya yakın tutun.`;
      }
      const windAdd = Math.min(2.2, wind * 0.075);
      const waveAdd = Math.min(1.4, wave * 1.05);
      const curAdd = Math.min(1.5, curMs * 1.15);

      // Biyolojik Katman (Basınç Trendi + Deniz Suyu Sıcaklığı -> Gramajı değil, aksiyonu ve su katmanını etkiler)
      const bioParts = [];
      if (pressureDiff !== null) {
        if (pressureDiff < -3.5) {
          bioParts.push("Basınç hızla düşüyor: hava bozulmadan korunaklı kıyıda seri orta su aksiyonu (Darting/Twitching) deneyin.");
        } else if (pressureDiff <= -1.5) {
          bioParts.push("Basınç düşüşü balığı hareketlendirir: orta su/yüzeye yakın canlı aksiyonlar (Darting, Twitching) verimlidir.");
        } else if (pressureDiff >= 1.5) {
          bioParts.push("Yükselen basınçta balık dibe basıp nazlanır: ince liderle ağır çekim dip sunumu (Deadstick / Slow Bottom Bouncing) uygulayın.");
        }
      }
      if (seaTemp !== null) {
        if (seaTemp < 13) {
          bioParts.push(`Su soğuk (${seaTemp.toFixed(1)} °C): balık metabolizması yavaştır, çekiş hızını düşürüp uzun duraklatmalar verin.`);
        } else if (seaTemp >= 22) {
          bioParts.push(`Su ılık (${seaTemp.toFixed(1)} °C): balık aktiftir, daha tempolu sarım ve seri bilek vuruşları çalışır.`);
        }
      }
      if (wSafety && wSafety.note) {
        bioParts.push(wSafety.note);
      }
      if (isGoldenNow) {
        bioParts.push("Altın av penceresi (şafak/günbatımı ±45 dk) aktif: geçiş saatinde pembe/glow-şeffaf hibrit silikonlar yüksek verim verir.");
      }
      const bioNote = bioParts.length ? " " + bioParts.join(" ") : "";
      const curNote = curMs >= 0.6 ? ` Akıntı (${(curMs * 3.6).toFixed(1)} km/s${opts.isChannel ? ", boğaz kanalı" : ""}) nedeniyle akıntıya 45° çapraz atış yapın.` : "";
      const waveNote = hasWaveData ? "" : " (Not: Bu noktada açık deniz dalga verisi alınamadığı için hesaplama rüzgar, akıntı ve derinlik üzerinden yapıldı.)";

      if (wind >= 34 || wave >= 1.6 || (isSevereOnshore && wind >= 29 && wave >= 1.1)) {
        const stormBadge =
          windProf && wind >= 28
            ? `Fırtına / Sert ${windLabel} • Açık Kıyıda LRF Önerilmez`
            : "Fırtına / Çok Sert Hava • Açık Kıyıda LRF Önerilmez";
        return {
          badge: stormBadge,
          badgeClass: "lrf-badge lrf-badge--red lrf-badge--sm",
          title: "Açık Kayalıklardan Uzak Durun • Yalnızca Tam Korunaklı Liman İçi",
          desc: "Bu rüzgar ve dalga şiddeti ultra hafif LRF disiplini ve kıyı güvenliği için risklidir. Açık kıyılarda avı erteleyin; yalnızca rüzgarı tamamen kesen sakin liman içlerinde 2.5–3.5 gr jig head veya 5–7 gr mikro jig ile kontrollü deneyin." + bioNote + waveNote,
        };
      }

      const baseJh = depthBase + windAdd + waveAdd + curAdd;
      const jhMin = Math.max(0.6, Math.min(5.5, Number((baseJh - 0.35).toFixed(1))));
      const jhMax = Math.max(Number((jhMin + 0.5).toFixed(1)), Math.min(7.0, Number((baseJh + 0.45).toFixed(1))));
      const mjMin = Math.max(2.5, Math.min(7.0, Math.round((jhMin + 1.6) * 2) / 2));
      const mjMax = Math.max(mjMin + 1.5, Math.min(10.0, Math.round((jhMax + 2.4) * 2) / 2));

      if (wind >= 24 || wave >= 1.0 || curMs >= 1.25 || isSevereOnshore || (condScore !== null && condScore < 52)) {
        let hardBadge = "Sert Koşul • Üst Sınır LRF / İnce İp";
        if (isSevereOnshore) {
          hardBadge = `Sert ${windLabel} / Kıyı Kabarması • Korunaklı Mera`;
        } else if (wave >= 1.0 || hasHeavySwell) {
          hardBadge = "Yüksek Dalga / Kabarma • Korunaklı Mera";
        } else if (curMs >= 1.25) {
          hardBadge = "Çok Güçlü Akıntı • Üst Sınır LRF / İnce İp";
        } else if (hasStrongGust) {
          hardBadge = `Hamleli Sert ${windLabel} • Korunaklı Mera`;
        } else if (windProf && wind >= 20) {
          hardBadge = `Sert ${windLabel} • Üst Sınır LRF / İnce İp`;
        }
        return {
          badge: hardBadge,
          badgeClass: "lrf-badge lrf-badge--red lrf-badge--sm",
          title: `${mjMin.toFixed(1)}–${mjMax.toFixed(1)} gr Mikro Metal Jig veya ${jhMin.toFixed(1)}–${jhMax.toFixed(1)} gr Kompakt Jig Head`,
          desc: `Seçili ${depthText}, ${terrainText} merada sert direnç misina karnı (bowing) yaratır. İnce PE #0.2–#0.3 (0.07–0.09 mm) ip, ${leaderRec}, ${jhMin.toFixed(1)}–${jhMax.toFixed(1)} gr ${headRec} veya ${mjMin.toFixed(1)}–${mjMax.toFixed(1)} gr mikro metal jig ile suya paralel düşük atış yapın.${windTypeNote}${terrainNote}${curNote}${bioNote}${waveNote}`,
        };
      }

      if (wind >= 14 || wave >= 0.5 || curMs >= 0.65 || isOnshoreImpact || hasLongPeriod || hasStrongGust || (condScore !== null && condScore < 70)) {
        let midBadge = "Orta Saha Koşulu • Kontrollü LRF";
        if (isOnshoreImpact) {
          midBadge = `Orta ${windLabel} / Dalgalı • Kontrollü LRF`;
        } else if (hasStrongGust) {
          midBadge = `Hamleli ${windLabel} • Kontrollü LRF`;
        } else if (curMs >= 0.65 && wind < 14 && wave < 0.5) {
          midBadge = "Güçlü Akıntı • Kontrollü LRF";
        } else if ((wave >= 0.5 || hasLongPeriod) && wind < 14) {
          midBadge = "Dalgalı / Kabarmalı Deniz • Kontrollü LRF";
        } else if (wind >= 14 && curMs >= 0.65) {
          midBadge = `Orta ${windLabel} / Akıntı • Kontrollü LRF`;
        } else if (wind >= 14) {
          midBadge = `Orta ${windLabel} • Kontrollü LRF`;
        }
        return {
          badge: midBadge,
          badgeClass: "lrf-badge lrf-badge--orange lrf-badge--sm",
          title: `${jhMin.toFixed(1)}–${jhMax.toFixed(1)} gr Jig Head (+ Silikon) veya ${mjMin.toFixed(1)}–${mjMax.toFixed(1)} gr Mikro Jig`,
          desc: `Seçili ${depthText}, ${terrainText} merada dibi hissetmek ve misina karnını kesmek için ${leaderRec} ile ${jhMin.toFixed(1)}–${jhMax.toFixed(1)} gr ${headRec} veya ${mjMin.toFixed(1)}–${mjMax.toFixed(1)} gr mikro jig kullanın; kamış ucunu suya yakın tutarak boşluğu hızlı alın.${windTypeNote}${terrainNote}${curNote}${bioNote}${waveNote}`,
        };
      }

      if (wind >= 7 || wave >= 0.25 || curMs >= 0.3) {
        return {
          badge: "İdeal LRF Koşulu • Altın Denge",
          badgeClass: "lrf-badge lrf-badge--teal lrf-badge--sm",
          title: `${jhMin.toFixed(1)}–${jhMax.toFixed(1)} gr Jig Head + 4–5 cm Kokulu Silikon`,
          desc: `Hafif meltem ve dengeli akıntı ${depthText}, ${terrainText} mera için en verimli koşuldur. PE #0.2–#0.4 ip, ${leaderRec} ve ${jhMin.toFixed(1)}–${jhMax.toFixed(1)} gr ${headRec} ile yüksek hissiyat yakalarsınız.${windTypeNote}${terrainNote}${curNote}${bioNote}${waveNote}`,
        };
      }

      return {
        badge: "Sakin Deniz • Ultra Hafif Finesse",
        badgeClass: "lrf-badge lrf-badge--cyan lrf-badge--sm",
        title: `${jhMin.toFixed(1)}–${jhMax.toFixed(1)} gr Mikro Jig Head + İnce Silikon`,
        desc: `Deniz çarşaf gibi sakin. Seçili ${depthText}, ${terrainText} merada ${leaderRec}, ${jhMin.toFixed(1)}–${jhMax.toFixed(1)} gr ${headRec} ve sessiz sunumla seçici balıkları kandırabilirsiniz.${windTypeNote}${terrainNote}${bioNote}${waveNote}`,
      };
    };

    let activeSpotController = null;
    let spotRequestSeq = 0;

    const resetDayLureColorUI = () => {
      const spotLabelEl = document.getElementById("lrfDaySpotLabel");
      const skyNameEl = document.getElementById("lrfDaySkyName");
      const stratBadgeEl = document.getElementById("lrfDayStrategyBadge");
      const titleEl = document.getElementById("lrfDayColorTitle");
      const descEl = document.getElementById("lrfDayColorDesc");
      const tagsEl = document.getElementById("lrfDayColorTags");
      if (spotLabelEl) spotLabelEl.textContent = "Canlı Mera Bekleniyor";
      if (skyNameEl) skyNameEl.textContent = "Mera Seçilmedi";
      if (stratBadgeEl) {
        stratBadgeEl.className = "lrf-badge lrf-badge--orange lrf-badge--sm";
        stratBadgeEl.textContent = "Canlı Veri Bekleniyor";
      }
      if (titleEl) titleEl.textContent = "Anlık Gündüz Analizi İçin Mera Seçin";
      if (descEl) {
        descEl.innerHTML = 'Bu kart hazır/statik öneri basmaz; yalnızca yukarıdaki <a href="#canli-mera" class="lrf-inline-link">Canlı Mera Analizi</a> bölümünden konum veya kıyı şehri seçildiğinde o anın UV, bulutluluk ve dalga verisiyle açılır (gece saatlerinde otomatik uyku moduna geçer).';
      }
      if (tagsEl) lrfClearNode(tagsEl);
      if (typeof window.lrfDrawDaySky === "function") {
        window.lrfDrawDaySky(null);
      }
    };

    const updateDayLureColorUI = (label, cloudCover, weatherCode, isDay, waveHeight, uvIndex, extraMurky = false) => {
      const spotLabelEl = document.getElementById("lrfDaySpotLabel");
      const skyNameEl = document.getElementById("lrfDaySkyName");
      const stratBadgeEl = document.getElementById("lrfDayStrategyBadge");
      const titleEl = document.getElementById("lrfDayColorTitle");
      const descEl = document.getElementById("lrfDayColorDesc");
      const tagsEl = document.getElementById("lrfDayColorTags");
      if (!skyNameEl || !titleEl) return;

      const hasCloud = typeof cloudCover === "number" && !Number.isNaN(cloudCover);
      const cloud = hasCloud ? Math.max(0, Math.min(100, Math.round(cloudCover))) : 50;
      const wCode = typeof weatherCode === "number" && !Number.isNaN(weatherCode) ? weatherCode : 0;
      const isRainOrStorm = wCode >= 51;
      const isMurkyWave = Boolean(extraMurky) || (typeof waveHeight === "number" && !Number.isNaN(waveHeight) && waveHeight >= 0.65);
      const isNightNow = isDay === 0;

      const hasUv = typeof uvIndex === "number" && !Number.isNaN(uvIndex);
      const uvTxt = hasUv ? `UV ${uvIndex.toFixed(1)}` : "UV --";
      const waveTxt = typeof waveHeight === "number" && !Number.isNaN(waveHeight) ? ` • Dalga ${waveHeight.toFixed(2)} m` : "";
      if (spotLabelEl) spotLabelEl.textContent = label || "Seçili Mera";
      if (typeof window.lrfDrawDaySky === "function") {
        window.lrfDrawDaySky({
          isNightNow,
          cloud,
          hasCloud,
          uvIndex: hasUv ? uvIndex : null,
          isRainOrStorm,
          isMurkyWave,
        });
      }

      if (isNightNow) {
        skyNameEl.textContent = "Şu An Gece";
        if (stratBadgeEl) {
          stratBadgeEl.className = "lrf-badge lrf-badge--purple lrf-badge--sm";
          stratBadgeEl.textContent = "Gece Koşulu Aktif • Alttaki Modülü Kullanın";
        }
        titleEl.textContent = "Merada Hava Kararmış — Gece Ay Evresi Stratejisi Geçerli";
        if (descEl) {
          descEl.textContent = "Seçtiğiniz merada şu an gece koşulları hakim olduğu için bu kart otomatik bekleme modundadır. Anlık gece avınız için hemen alttaki Canlı Ay Evresi & Efektif Gece Işığı kartını kullanın; gün doğduğunda burası canlı UV ve bulutluluk verisiyle otomatik açılır.";
        }
        if (tagsEl) {
          lrfClearNode(tagsEl);
          const span = document.createElement("span");
          span.className = "lrf-badge lrf-badge--xs lrf-badge--purple";
          span.textContent = "Alttaki Gece Stratejisi Aktif ↓";
          tagsEl.appendChild(span);
        }
        return;
      }

      let emoji = "⛅";
      let skyName = "Parçalı Bulutlu";
      let stratBadge = "Geçiş Işığı • Dengeli Kontrast";
      let badgeCls = "lrf-badge lrf-badge--orange lrf-badge--sm";
      let colorTitle = "Pembe, İnci Beyazı ve UV Şeffaf Tonlar";
      let colorDesc = "Parçalı bulutlu gökyüzünde su içi ışık dengelidir. Hem doğal hem hafif dikkat çekici pembe, inci beyazı, UV şeffaf silikonlar ve gümüş-pembe mikro jigler en yüksek vuruş oranını verir.";
      let tags = [
        { label: "Pembe", cls: "lrf-badge--pink" },
        { label: "İnci Beyazı", cls: "lrf-badge--white" },
        { label: "UV Şeffaf", cls: "lrf-badge--uv-white" },
        { label: "Gümüş-Pembe Jig", cls: "lrf-badge--silver" },
      ];

      if (isRainOrStorm || cloud >= 75 || isMurkyWave) {
        emoji = isRainOrStorm ? "🌧️" : "☁️";
        skyName = isRainOrStorm ? "Yağışlı / Kapalı" : isMurkyWave ? "Bulanık / Dalgalı" : "Kapalı & Bulutlu";
        stratBadge = "Düşük Görüş • Yüksek Kontrast & Fluo";
        badgeCls = "lrf-badge lrf-badge--orange lrf-badge--sm";
        colorTitle = "Fluo Chartreuse, Turuncu, Parlak Pembe ve Koyu Siluet";
        colorDesc = "Kapalı hava veya dalga çalkantısı su altı görüşünü düşürür. Balığın yemi uzaktan fark etmesi için yüksek kontrastlı fluo chartreuse (limon), turuncu, kırmızı veya titreşimi güçlü Shad/Grub silikonlar kullanın.";
        tags = [
          { label: "Chartreuse (Limon)", cls: "lrf-badge--chartreuse" },
          { label: "Fluo Turuncu", cls: "lrf-badge--orange" },
          { label: "Parlak Pembe", cls: "lrf-badge--pink" },
          { label: "Kırmızı / Koyu Siluet", cls: "lrf-badge--red" },
        ];
      } else if (cloud <= 30) {
        emoji = "☀️";
        skyName = "Güneşli & Açık";
        stratBadge = "Berrak & Parlak Işık • Doğal Sunum";
        badgeCls = "lrf-badge lrf-badge--teal lrf-badge--sm";
        colorTitle = "Doğal, Şeffaf Simli ve Parlak Metalik Renkler";
        colorDesc = "Güneşli ve berrak suda balıklar sahteyi yakından inceler; abartılı fluo renkler şüphe uyandırabilir. Şeffaf simli, doğal kum/kahve, watermelon silikonlar ile güneş ışığını kıran gümüş/holografik mikro jiglere yönelin.";
        tags = [
          { label: "Şeffaf Simli", cls: "lrf-badge--transparent" },
          { label: "Doğal Kum / Kahve", cls: "lrf-badge--natural-brown" },
          { label: "Watermelon", cls: "lrf-badge--watermelon" },
          { label: "Gümüş / Holografik", cls: "lrf-badge--silver" },
        ];
      }

      skyNameEl.textContent = skyName;
      if (stratBadgeEl) {
        stratBadgeEl.className = badgeCls;
        stratBadgeEl.textContent = stratBadge;
      }
      titleEl.textContent = colorTitle;
      if (descEl) descEl.textContent = colorDesc;
      if (tagsEl) {
        lrfClearNode(tagsEl);
        tags.forEach((tag, idx) => {
          const span = document.createElement("span");
          const isPrimary = idx === 0 && tags.length > 1;
          span.className = `lrf-badge lrf-badge--xs lrf-lure-chip ${tag.cls}${isPrimary ? " lrf-lure-chip--primary" : ""}`;
          const dot = document.createElement("span");
          dot.className = "lrf-lure-chip__dot";
          dot.setAttribute("aria-hidden", "true");
          span.appendChild(dot);
          const lbl = document.createElement("span");
          lbl.textContent = tag.label;
          span.appendChild(lbl);
          if (isPrimary) {
            const star = document.createElement("span");
            star.className = "lrf-lure-chip__rank";
            star.textContent = "★ 1. Tercih";
            span.appendChild(star);
          }
          tagsEl.appendChild(span);
        });
      }
    };

    const resetFieldIntelUI = () => {
      const trendCell = document.getElementById("lrfWindTrendCell");
      const trendBadge = document.getElementById("lrfWindTrendBadge");
      const trendVal = document.getElementById("lrfWindTrendVal");
      const trendDesc = document.getElementById("lrfWindTrendDesc");

      const dayGoldenEl = document.getElementById("lrfDayGoldenLine");
      const moonGoldenEl = document.getElementById("lrfMoonGoldenLine");
      if (dayGoldenEl) { dayGoldenEl.hidden = true; dayGoldenEl.textContent = ""; dayGoldenEl.classList.remove("lrf-golden-inline--active"); }
      if (moonGoldenEl) { moonGoldenEl.hidden = true; moonGoldenEl.textContent = ""; moonGoldenEl.classList.remove("lrf-golden-inline--active"); }

      if (trendCell) {
        trendCell.classList.remove("lrf-pressure-strip--falling", "lrf-pressure-strip--rising", "lrf-pressure-strip--storm", "lrf-pressure-strip--stable");
        trendCell.classList.add("lrf-pressure-strip--neutral");
      }
      if (trendBadge) { trendBadge.className = "lrf-badge lrf-badge--cyan lrf-badge--sm"; trendBadge.textContent = "Veri Bekleniyor"; }
      if (trendVal) trendVal.textContent = "-- km/s";
      if (trendDesc) trendDesc.textContent = "Konum veya şehir seçildiğinde önümüzdeki 6 saatlik ortalama rüzgar ve ani esinti (hamle) eğrisi burada çizilir.";
      if (typeof window.lrfDrawWindTrendSparkline === "function") {
        window.lrfDrawWindTrendSparkline(null, "neutral");
      }

      const spStripEl = document.getElementById("lrfSpotSpeciesStrip");
      const spBadgeEl = document.getElementById("lrfSpeciesTempBadge");
      const spTagsEl = document.getElementById("lrfSpeciesTags");
      const spDescEl = document.getElementById("lrfSpeciesDesc");
      const spSubEl = document.getElementById("lrfSpeciesSub");
      const spMarkerEl = document.getElementById("lrfSpeciesThermalMarker");
      if (spStripEl) spStripEl.setAttribute("data-thermal", "neutral");
      if (spSubEl) spSubEl.textContent = "Deniz suyu sıcaklığı ve kıyı koşullarına göre LRF aktivitesi";
      if (spBadgeEl) {
        spBadgeEl.className = "lrf-badge lrf-badge--cyan lrf-badge--sm";
        spBadgeEl.textContent = "Su -- °C • Veri Bekleniyor";
      }
      if (spMarkerEl) {
        spMarkerEl.style.left = "50%";
        spMarkerEl.style.opacity = "0";
      }
      if (spTagsEl) lrfClearNode(spTagsEl);
      if (spDescEl) {
        spDescEl.textContent = "Konum veya şehir seçildiğinde seçili kıyı bölgesi, deniz suyu sıcaklığı, gündüz/gece durumu ve bulanıklığa göre merada en aktif olması beklenen LRF türleri burada listelenir.";
      }
    };

    const updateFieldIntelUI = (golden, trend, isDayNow = true, speciesInfo = null) => {
      const dayGoldenEl = document.getElementById("lrfDayGoldenLine");
      const moonGoldenEl = document.getElementById("lrfMoonGoldenLine");
      if (dayGoldenEl) dayGoldenEl.hidden = true;
      if (moonGoldenEl) moonGoldenEl.hidden = true;
      if (golden) {
        const targetEl = isDayNow ? dayGoldenEl : moonGoldenEl;
        if (targetEl) {
          targetEl.hidden = false;
          targetEl.classList.remove("lrf-golden-inline--day", "lrf-golden-inline--night", "lrf-golden-inline--active");
          targetEl.classList.add(isDayNow ? "lrf-golden-inline--day" : "lrf-golden-inline--night");
          if (golden.isGoldenNow) targetEl.classList.add("lrf-golden-inline--active");
          let txt = "";
          if (golden.isGoldenNow) {
            const activeTime = golden.activeHHMM || (golden.kind === "sunrise" ? golden.srHHMM : golden.ssHHMM);
            txt = `★ Altın Saat Aktif • ${activeTime}`;
          } else if (isDayNow) {
            const nextTime = golden.upcomingHHMM || golden.ssHHMM;
            txt = `Günbatımı ${nextTime}${golden.waitTxt ? ` • ${golden.waitTxt}` : ""}`;
          } else {
            const nextTime = golden.upcomingHHMM || golden.srHHMM;
            txt = `Gündoğumu ${nextTime}${golden.waitTxt ? ` • ${golden.waitTxt}` : ""}`;
          }
          targetEl.innerHTML = `<span class="lrf-golden-inline__dot" aria-hidden="true"></span><span>${txt}</span>`;
        }
      }

      const trendCell = document.getElementById("lrfWindTrendCell");
      const trendBadge = document.getElementById("lrfWindTrendBadge");
      const trendVal = document.getElementById("lrfWindTrendVal");
      const trendDesc = document.getElementById("lrfWindTrendDesc");
      if (trend) {
        if (trendCell) {
          trendCell.classList.remove("lrf-pressure-strip--neutral", "lrf-pressure-strip--falling", "lrf-pressure-strip--rising", "lrf-pressure-strip--storm", "lrf-pressure-strip--stable");
          trendCell.classList.add(trend.dir === "easing" ? "lrf-pressure-strip--stable" : trend.dir === "rising" ? "lrf-pressure-strip--storm" : "lrf-pressure-strip--falling");
        }
        if (trendBadge) { trendBadge.className = trend.badgeCls; trendBadge.textContent = trend.badge; }
        if (trendVal) trendVal.textContent = trend.val;
        if (trendDesc) trendDesc.textContent = trend.desc;
        if (typeof window.lrfDrawWindTrendSparkline === "function") {
          window.lrfDrawWindTrendSparkline(trend.series || null, trend.dir || "steady");
        }
      }

      const spStripEl = document.getElementById("lrfSpotSpeciesStrip");
      const spBadgeEl = document.getElementById("lrfSpeciesTempBadge");
      const spTagsEl = document.getElementById("lrfSpeciesTags");
      const spDescEl = document.getElementById("lrfSpeciesDesc");
      const spSubEl = document.getElementById("lrfSpeciesSub");
      const spMarkerEl = document.getElementById("lrfSpeciesThermalMarker");
      if (speciesInfo) {
        if (spStripEl) {
          spStripEl.setAttribute("data-thermal", speciesInfo.thermalState || "neutral");
        }
        if (spSubEl) {
          spSubEl.textContent = speciesInfo.regionLabel
            ? `${speciesInfo.regionLabel} • Deniz suyu sıcaklığı ve kıyı koşullarına göre LRF aktivitesi`
            : "Deniz suyu sıcaklığı ve kıyı koşullarına göre LRF aktivitesi";
        }
        if (spBadgeEl) {
          spBadgeEl.className = `lrf-badge ${speciesInfo.badgeCls || "lrf-badge--cyan"} lrf-badge--sm`;
          spBadgeEl.textContent = speciesInfo.tempBadge;
        }
        if (spMarkerEl) {
          if (typeof speciesInfo.seaTemp === "number" && Number.isFinite(speciesInfo.seaTemp)) {
            const pct = Math.max(4, Math.min(96, ((speciesInfo.seaTemp - 8) / 20) * 100));
            spMarkerEl.style.left = `${pct.toFixed(1)}%`;
            spMarkerEl.style.opacity = "1";
          } else {
            spMarkerEl.style.opacity = "0";
          }
        }
        if (spDescEl) {
          spDescEl.textContent = speciesInfo.desc;
        }
        if (spTagsEl) {
          lrfClearNode(spTagsEl);
          const fishMap = [
            { match: "istavrit", val: "istavrit" },
            { match: "iskorpit", val: "iskorpit" },
            { match: "eşkina", val: "eskina" },
            { match: "mırmır", val: "mirmir" },
            { match: "levrek", val: "levrek" },
            { match: "lüfer", val: "lufer" },
            { match: "çinekop", val: "lufer" },
            { match: "sarıkanat", val: "lufer" },
            { match: "çipura", val: "cipura" },
            { match: "karagöz", val: "karagoz" },
            { match: "sargoz", val: "karagoz" },
            { match: "kaya balığı", val: "kayabaligi" },
            { match: "barbun", val: "barbun" },
            { match: "mercan", val: "mercan" },
            { match: "lahoz", val: "lahoz" },
          ];
          (speciesInfo.tags || []).forEach((tagText, idx) => {
            const lower = String(tagText).toLocaleLowerCase("tr-TR");
            const matched = fishMap.find((f) => lower.includes(f.match));
            const el = document.createElement(matched ? "button" : "span");
            if (matched) {
              el.type = "button";
              el.title = "Sahte Hesaplayıcı'da bu hedef balığı seç";
              el.className = `lrf-species-chip lrf-species-chip--action${idx === 0 ? " is-primary" : ""}`;
              const lbl = document.createElement("span");
              lbl.textContent = tagText;
              const arr = document.createElement("span");
              arr.className = "lrf-species-chip__arrow";
              arr.setAttribute("aria-hidden", "true");
              arr.textContent = "→";
              el.appendChild(lbl);
              el.appendChild(arr);
              el.addEventListener("click", () => {
                const fishSel = document.getElementById("lrfLureFish");
                if (fishSel) {
                  fishSel.value = matched.val;
                  fishSel.dispatchEvent(new Event("change"));
                  fishSel.scrollIntoView({ behavior: "smooth", block: "center" });
                }
              });
            } else {
              el.className = "lrf-species-chip lrf-species-chip--info";
              el.textContent = tagText;
            }
            spTagsEl.appendChild(el);
          });
        }
      }
    };

    const resetSpotMetricsUI = () => {
      resetFieldIntelUI();
      if (windSpeedEl) windSpeedEl.textContent = "-- km/s";
      if (windDirEl) windDirEl.textContent = "--";
      if (tempEl) tempEl.textContent = "-- °C";
      if (waveEl) waveEl.textContent = "-- m";
      if (waveSourceEl) {
        waveSourceEl.textContent = "Veri alınamadı";
        waveSourceEl.className = "lrf-spec-card__source";
      }
      if (currentEl) currentEl.textContent = "-- km/s";
      if (currentSourceEl) {
        currentSourceEl.textContent = "Veri alınamadı";
        currentSourceEl.className = "lrf-spec-card__source";
      }
      if (currentDirEl) currentDirEl.textContent = "--";
      resetDayLureColorUI();
      resetMoonLureColorUI();

      if (typeof window.lrfDrawPressureSparkline === "function") {
        window.lrfDrawPressureSparkline(null, "neutral");
      }
      if (typeof window.lrfDrawVectorCompass === "function") {
        window.lrfDrawVectorCompass(null);
      }
      if (typeof window.lrfDrawMetricMicros === "function") {
        window.lrfDrawMetricMicros(null);
      }
      const pressureStripEl = document.getElementById("lrfPressureStrip");
      const pressureValEl = document.getElementById("lrfMetricPressure");
      const pressureBadgeEl = document.getElementById("lrfPressureBadge");
      const pressureDescEl = document.getElementById("lrfPressureDesc");
      const pressureIconWrap = document.getElementById("lrfPressureIconWrap");
      if (pressureStripEl) {
        pressureStripEl.classList.remove("lrf-pressure-strip--falling", "lrf-pressure-strip--rising", "lrf-pressure-strip--stable", "lrf-pressure-strip--storm");
        pressureStripEl.classList.add("lrf-pressure-strip--neutral");
      }
      if (pressureValEl) pressureValEl.textContent = "-- hPa";
      if (pressureBadgeEl) {
        pressureBadgeEl.className = "lrf-badge lrf-badge--cyan lrf-badge--sm";
        pressureBadgeEl.textContent = "Veri Alınamadı";
      }
      if (pressureDescEl) {
        pressureDescEl.textContent = "Anlık atmosfer basıncı verisi alınamadığı için trend hesaplanamadı.";
      }
      if (pressureIconWrap) {
        pressureIconWrap.innerHTML = '<i data-lucide="gauge"></i>';
        if (window.lucide && typeof window.lucide.createIcons === "function") {
          window.lucide.createIcons({ root: pressureIconWrap });
        }
      }
      const calcSummaryEl = document.getElementById("lrfCalcTerrainSummary");
      if (calcSummaryEl) {
        lrfClearNode(calcSummaryEl);
        calcSummaryEl.hidden = true;
      }
      const calcAlertsEl = document.getElementById("lrfCalcFieldAlerts");
      if (calcAlertsEl) {
        lrfClearNode(calcAlertsEl);
        calcAlertsEl.hidden = true;
      }

      if (scoreStripEl) {
        scoreStripEl.classList.remove("lrf-score-strip--high", "lrf-score-strip--mid", "lrf-score-strip--low");
        scoreStripEl.classList.add("lrf-score-strip--neutral");
      }
      if (scoreValueEl) scoreValueEl.textContent = "%--";
      if (typeof window.lrfDrawScoreGauge === "function") {
        window.lrfDrawScoreGauge(null);
      }
      if (scoreRingEl) scoreRingEl.setAttribute("aria-label", "LRF Saha Koşul Skoru: Veri bekleniyor");
      if (scoreBadgeEl) {
        scoreBadgeEl.className = "lrf-badge lrf-badge--cyan lrf-badge--sm";
        scoreBadgeEl.textContent = "Analiz Bekleniyor";
      }
      if (scoreDescEl) {
        scoreDescEl.textContent = "Veri bağlantısı sağlanamadığından LRF uygunluk skoru güncellenemedi.";
      }

      if (adviceBadgeEl) {
        adviceBadgeEl.className = "lrf-badge lrf-badge--cyan lrf-badge--sm";
        adviceBadgeEl.textContent = "Bağlantı Bekleniyor";
      }
      if (adviceTitleEl) adviceTitleEl.textContent = "Canlı Veri Alınamadı";
      if (adviceTextEl) {
        adviceTextEl.textContent = "Anlık hava ve deniz verilerine ulaşılamadı. Tekrar deneyebilir veya alttaki hesaplayıcıları manuel kullanabilirsiniz.";
      }
    };

    const fetchSpotAnalysis = async (lat, lon, label) => {
      if (!spotStatusEl) return false;

      const reqId = ++spotRequestSeq;
      if (activeSpotController) {
        activeSpotController.abort();
        activeSpotController = null;
      }

      if (fetchSpotBtn) fetchSpotBtn.disabled = true;
      if (spotPickMapBtn) spotPickMapBtn.disabled = true;
      if (citySelectEl) citySelectEl.disabled = true;
      spotStatusEl.classList.remove("lrf-tool-status--error");
      spotStatusEl.textContent = `${label} için Open-Meteo hava ve deniz verileri çekiliyor...`;

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,cloud_cover,weather_code,is_day,uv_index&hourly=pressure_msl,wind_speed_10m,wind_gusts_10m&daily=sunrise,sunset&past_days=1&forecast_days=2&wind_speed_unit=kmh&timezone=auto`;
      const marineUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&current=wave_height,wave_period,swell_wave_height,wave_direction,sea_surface_temperature,ocean_current_velocity,ocean_current_direction&timezone=auto`;

      const fetchController = typeof AbortController !== "undefined" ? new AbortController() : null;
      const marineController = typeof AbortController !== "undefined" ? new AbortController() : null;
      activeSpotController = fetchController;
      let isTimedOut = false;
      const onParentAbort = () => {
        if (marineController && !marineController.signal.aborted) {
          marineController.abort();
        }
      };
      if (fetchController) {
        fetchController.signal.addEventListener("abort", onParentAbort, { once: true });
      }
      const fetchTimeoutId = fetchController
        ? window.setTimeout(() => {
            isTimedOut = true;
            fetchController.abort();
          }, 12000)
        : null;
      const marineTimeoutId = marineController
        ? window.setTimeout(() => {
            if (!marineController.signal.aborted) marineController.abort();
          }, 8000)
        : null;

      try {
        const weatherOpts = fetchController ? { signal: fetchController.signal } : {};
        const marineOpts = marineController ? { signal: marineController.signal } : {};
        const [weatherRes, marineRes] = await Promise.all([
          fetch(weatherUrl, weatherOpts),
          fetch(marineUrl, marineOpts)
            .catch(() => null)
            .finally(() => {
              if (marineTimeoutId) window.clearTimeout(marineTimeoutId);
            }),
        ]);

        if (reqId !== spotRequestSeq) return "aborted";

        if (!weatherRes.ok) {
          throw new Error("Hava durumu servisine ulaşılamadı.");
        }

        const weatherData = await weatherRes.json();
        const marineData = marineRes && marineRes.ok ? await marineRes.json().catch(() => null) : null;

        if (reqId !== spotRequestSeq) return "aborted";

        const currentWeather = weatherData && weatherData.current ? weatherData.current : null;
        if (!currentWeather) {
          throw new Error("Anlık meteoroloji verisi alınamadı.");
        }

        const toFiniteNum = (val) => {
          if (val === null || val === undefined || String(val).trim() === "") return Number.NaN;
          const n = Number(val);
          return Number.isFinite(n) ? n : Number.NaN;
        };
        const windSpeed = toFiniteNum(currentWeather.wind_speed_10m);
        const parsedGusts = toFiniteNum(currentWeather.wind_gusts_10m);
        const windGusts = !Number.isNaN(parsedGusts) ? parsedGusts : null;
        const windDir = toFiniteNum(currentWeather.wind_direction_10m);
        const windProfile = !Number.isNaN(windDir) ? getTurkishWindProfile(windDir, lat, lon) : null;
        const effectiveWind = !Number.isNaN(windSpeed) ? computeEffectiveWind(windSpeed, windGusts) : null;
        const temp = toFiniteNum(currentWeather.temperature_2m);
        const cloudCover = toFiniteNum(currentWeather.cloud_cover);
        const weatherCode = toFiniteNum(currentWeather.weather_code);
        const isDayFlag = toFiniteNum(currentWeather.is_day);
        const uvIndex = toFiniteNum(currentWeather.uv_index);
        const parsedWave = toFiniteNum(marineData && marineData.current ? marineData.current.wave_height : null);
        const parsedWavePeriod = toFiniteNum(marineData && marineData.current ? marineData.current.wave_period : null);
        const parsedSwell = toFiniteNum(marineData && marineData.current ? marineData.current.swell_wave_height : null);
        const wavePeriod = !Number.isNaN(parsedWavePeriod) ? parsedWavePeriod : null;
        const swellHeight = !Number.isNaN(parsedSwell) ? parsedSwell : null;
        const apiWaveHeight = !Number.isNaN(parsedWave) ? parsedWave : null;
        const hybridWave = resolveHybridWaveHeight(lat, lon, apiWaveHeight, effectiveWind !== null ? effectiveWind : windSpeed, windDir, windProfile);
        const waveHeight = hybridWave ? hybridWave.heightM : apiWaveHeight;
        const parsedSeaTemp = toFiniteNum(marineData && marineData.current ? marineData.current.sea_surface_temperature : null);
        const seaTemp = !Number.isNaN(parsedSeaTemp) ? parsedSeaTemp : null;
        const parsedCurrent = toFiniteNum(marineData && marineData.current ? marineData.current.ocean_current_velocity : null);
        const parsedCurrentDir = toFiniteNum(marineData && marineData.current ? marineData.current.ocean_current_direction : null);
        const rawCurUnit = String((marineData && marineData.current_units && marineData.current_units.ocean_current_velocity) || "km/h").toLowerCase();
        const apiCurrentMs = !Number.isNaN(parsedCurrent) ? (rawCurUnit.includes("m/s") ? parsedCurrent : rawCurUnit.includes("kn") ? parsedCurrent * 0.514444 : rawCurUnit.includes("mp") ? parsedCurrent * 0.44704 : parsedCurrent / 3.6) : null;
        const hybridCurrent = resolveHybridMarineCurrent(lat, lon, apiCurrentMs, !Number.isNaN(parsedCurrentDir) ? parsedCurrentDir : null, effectiveWind !== null ? effectiveWind : windSpeed, windDir, waveHeight, windProfile);
        const currentVelocity = hybridCurrent ? hybridCurrent.velocityMs : null;

        if (windSpeedEl) {
          if (!Number.isNaN(windSpeed)) {
            const gustSuffix = windGusts !== null && windGusts >= windSpeed + 3 ? ` (Hamle ${Math.round(windGusts)})` : "";
            windSpeedEl.textContent = `${windSpeed.toFixed(1)} km/s${gustSuffix}`;
          } else {
            windSpeedEl.textContent = "--";
          }
        }
        if (windDirEl) {
          if (!Number.isNaN(windDir)) {
            windDirEl.textContent = windProfile
              ? `${windProfile.name} • ${windProfile.short} (${Math.round(windDir)}°)`
              : `${getCompassDirection(windDir)} (${Math.round(windDir)}°)`;
          } else {
            windDirEl.textContent = "--";
          }
        }
        if (tempEl) {
          const airTxt = !Number.isNaN(temp) ? `${temp.toFixed(1)} °C` : "--";
          const seaTxt = seaTemp !== null && !Number.isNaN(seaTemp) ? ` • Su ${seaTemp.toFixed(1)} °C` : "";
          tempEl.textContent = `${airTxt}${seaTxt}`;
        }
        if (waveEl) {
          if (waveHeight !== null && !Number.isNaN(waveHeight)) {
            const perTxt = wavePeriod !== null && wavePeriod > 0 ? ` (${wavePeriod.toFixed(1)} sn)` : "";
            waveEl.textContent = `${waveHeight.toFixed(2)} m${perTxt}`;
          } else {
            waveEl.textContent = "Kıyı dışı / Veri yok";
          }
        }
        if (waveSourceEl) {
          waveSourceEl.textContent = hybridWave ? hybridWave.sourceLabel : "Veri alınamadı";
          waveSourceEl.className = `lrf-spec-card__source ${hybridWave ? (hybridWave.source === "live" ? "lrf-spec-card__source--live" : "lrf-spec-card__source--estimated") : ""}`.trim();
        }
        if (currentEl) {
          currentEl.textContent = hybridCurrent ? `${hybridCurrent.velocityKmh.toFixed(1)} km/s (${hybridCurrent.velocityKnots.toFixed(1)} kt)` : "Veri yok";
        }
        if (currentSourceEl) {
          currentSourceEl.textContent = hybridCurrent ? hybridCurrent.sourceLabel : "Veri alınamadı";
          currentSourceEl.className = `lrf-spec-card__source ${hybridCurrent ? (hybridCurrent.source === "live" ? "lrf-spec-card__source--live" : "lrf-spec-card__source--estimated") : ""}`.trim();
        }
        if (currentDirEl) {
          currentDirEl.textContent = hybridCurrent && hybridCurrent.directionDeg !== null ? `${getCompassDirection(hybridCurrent.directionDeg)} (${Math.round(hybridCurrent.directionDeg)}°)` : "--";
        }
        const weatherSafety = evaluateWeatherSafety(weatherCode);
        const goldenWindow = computeGoldenWindow(weatherData.daily, currentWeather.time);
        const windTrend = computeWindTrend(weatherData.hourly, currentWeather.time, !Number.isNaN(windSpeed) ? windSpeed : null);
        const isWindSwellMurky = Boolean(
          weatherSafety.level === "heavy-rain" ||
          (windProfile && windProfile.onshoreSwell && windProfile.murkyRisk && effectiveWind !== null && effectiveWind >= 17) ||
          (wavePeriod !== null && wavePeriod >= 5.5 && waveHeight !== null && waveHeight >= 0.35),
        );
        const isMurkyWater = isWindSwellMurky || (waveHeight !== null && !Number.isNaN(waveHeight) && waveHeight >= 0.65);
        const targetSpecies = computeTargetSpeciesByTemp(seaTemp, isDayFlag !== 0, isMurkyWater, Boolean(goldenWindow && goldenWindow.isGoldenNow), lat, lon);
        updateFieldIntelUI(goldenWindow, windTrend, isDayFlag !== 0, targetSpecies);
        updateDayLureColorUI(label, !Number.isNaN(cloudCover) ? cloudCover : null, !Number.isNaN(weatherCode) ? weatherCode : null, !Number.isNaN(isDayFlag) ? isDayFlag : 1, waveHeight, !Number.isNaN(uvIndex) ? uvIndex : null, isWindSwellMurky);
        updateMoonLureColorUI(lat, lon, label, !Number.isNaN(cloudCover) ? cloudCover : null, !Number.isNaN(isDayFlag) ? isDayFlag : 0, waveHeight, isWindSwellMurky);

        const pressureStripEl = document.getElementById("lrfPressureStrip");
        const pressureValEl = document.getElementById("lrfMetricPressure");
        const pressureBadgeEl = document.getElementById("lrfPressureBadge");
        const pressureDescEl = document.getElementById("lrfPressureDesc");
        const pressureIconWrap = document.getElementById("lrfPressureIconWrap");

        const currentPressure = toFiniteNum(currentWeather.pressure_msl);
        let pressureDiff = null;
        let pressureSeries = null;

        if (!Number.isNaN(currentPressure) && weatherData.hourly && Array.isArray(weatherData.hourly.time) && Array.isArray(weatherData.hourly.pressure_msl)) {
          const curHourPrefix = String(currentWeather.time || "").slice(0, 13);
          const curIdx = curHourPrefix ? weatherData.hourly.time.findIndex((t) => String(t).startsWith(curHourPrefix)) : -1;
          if (curIdx >= 6) {
            const prevIdx = curIdx - 6;
            const prevVal = toFiniteNum(weatherData.hourly.pressure_msl[prevIdx]);
            if (!Number.isNaN(prevVal)) {
              pressureDiff = currentPressure - prevVal;
            }
            const pts = [];
            for (let k = curIdx - 6; k <= curIdx; k++) {
              const v = toFiniteNum(weatherData.hourly.pressure_msl[k]);
              if (!Number.isNaN(v)) {
                pts.push({
                  offset: k - curIdx,
                  val: v,
                });
              }
            }
            if (pts.length >= 2) pressureSeries = pts;
          }
        }

        if (typeof window.lrfDrawVectorCompass === "function") {
          window.lrfDrawVectorCompass({
            windSpeed: !Number.isNaN(windSpeed) ? windSpeed : null,
            windDir: !Number.isNaN(windDir) ? windDir : null,
            windLabel: !Number.isNaN(windDir) ? `${getCompassDirection(windDir)} (${Math.round(windDir)}°)` : "--",
            currentKmh: hybridCurrent ? hybridCurrent.velocityKmh : null,
            currentKnots: hybridCurrent ? hybridCurrent.velocityKnots : null,
            currentDir: hybridCurrent && hybridCurrent.directionDeg !== null ? hybridCurrent.directionDeg : null,
            currentLabel: hybridCurrent && hybridCurrent.directionDeg !== null ? `${getCompassDirection(hybridCurrent.directionDeg)} (${Math.round(hybridCurrent.directionDeg)}°)` : "--",
            currentSource: hybridCurrent ? hybridCurrent.sourceLabel : "",
          });
        }

        if (typeof window.lrfDrawMetricMicros === "function") {
          window.lrfDrawMetricMicros({
            windSpeed: !Number.isNaN(windSpeed) ? windSpeed : null,
            windGusts: windGusts !== null && !Number.isNaN(windGusts) ? windGusts : null,
            effectiveWind: effectiveWind !== null && !Number.isNaN(effectiveWind) ? effectiveWind : null,
            windDir: !Number.isNaN(windDir) ? windDir : null,
            airTemp: !Number.isNaN(temp) ? temp : null,
            seaTemp: seaTemp !== null && !Number.isNaN(seaTemp) ? seaTemp : null,
            waveHeight: waveHeight !== null && !Number.isNaN(waveHeight) ? waveHeight : null,
            currentKmh: hybridCurrent ? hybridCurrent.velocityKmh : null,
            currentDir: hybridCurrent && hybridCurrent.directionDeg !== null ? hybridCurrent.directionDeg : null,
          });
        }

        const sparkTrend =
          pressureDiff === null ? "neutral" :
          pressureDiff < -3.5 ? "storm" :
          pressureDiff <= -1.5 ? "falling" :
          pressureDiff >= 1.5 ? "rising" : "stable";
        if (typeof window.lrfDrawPressureSparkline === "function") {
          window.lrfDrawPressureSparkline(pressureSeries, sparkTrend);
        }

        if (pressureStripEl && Number.isNaN(currentPressure)) {
          pressureStripEl.classList.remove("lrf-pressure-strip--falling", "lrf-pressure-strip--rising", "lrf-pressure-strip--stable", "lrf-pressure-strip--storm");
          pressureStripEl.classList.add("lrf-pressure-strip--neutral");
          if (pressureValEl) pressureValEl.textContent = "-- hPa";
          if (pressureBadgeEl) {
            pressureBadgeEl.className = "lrf-badge lrf-badge--cyan lrf-badge--sm";
            pressureBadgeEl.textContent = "Veri Alınamadı";
          }
          if (pressureDescEl) {
            pressureDescEl.textContent = "Bu konum için anlık atmosfer basıncı verisi alınamadı.";
          }
          if (pressureIconWrap) {
            pressureIconWrap.innerHTML = '<i data-lucide="gauge"></i>';
            if (window.lucide && typeof window.lucide.createIcons === "function") {
              window.lucide.createIcons({ root: pressureIconWrap });
            }
          }
        } else if (pressureStripEl && !Number.isNaN(currentPressure)) {
          pressureStripEl.classList.remove("lrf-pressure-strip--neutral", "lrf-pressure-strip--falling", "lrf-pressure-strip--rising", "lrf-pressure-strip--stable", "lrf-pressure-strip--storm");
          const diffSign = pressureDiff !== null && pressureDiff > 0 ? "+" : "";
          const diffText = pressureDiff !== null ? ` (${diffSign}${pressureDiff.toFixed(1)} hPa / 6s)` : "";

          if (pressureValEl) pressureValEl.textContent = `${Math.round(currentPressure)} hPa${diffText}`;

          let iconName = "minus";
          if (pressureDiff !== null && pressureDiff < -3.5) {
            pressureStripEl.classList.add("lrf-pressure-strip--storm");
            iconName = "trending-down";
            if (pressureBadgeEl) {
              pressureBadgeEl.className = "lrf-badge lrf-badge--red lrf-badge--sm";
              pressureBadgeEl.textContent = "Sert Basınç Düşüşü • Hava Bozulabilir";
            }
            if (pressureDescEl) {
              pressureDescEl.textContent = "Atmosfer basıncı hızla düşüyor; sert rüzgar ve dalga yaklaşabilir. Açık kayalıklarda kıyı güvenliğine dikkat edin ve avı korunaklı alanlarda kısa tutun.";
            }
          } else if (pressureDiff !== null && pressureDiff <= -1.5) {
            pressureStripEl.classList.add("lrf-pressure-strip--falling");
            iconName = "trending-down";
            if (pressureBadgeEl) {
              pressureBadgeEl.className = "lrf-badge lrf-badge--cyan lrf-badge--sm";
              pressureBadgeEl.textContent = "Basınç Düşüyor • Aktivite Artabilir";
            }
            if (pressureDescEl) {
              pressureDescEl.textContent = "Hava değişimi yaklaşıyor; balıkların (özellikle levrek ve istavrit) beslenme aktivitesi artabilir. Rüzgar artmadan verimli pencereyi değerlendirin.";
            }
          } else if (pressureDiff !== null && pressureDiff >= 1.5) {
            pressureStripEl.classList.add("lrf-pressure-strip--rising");
            iconName = "trending-up";
            if (pressureBadgeEl) {
              pressureBadgeEl.className = "lrf-badge lrf-badge--orange lrf-badge--sm";
              pressureBadgeEl.textContent = "Basınç Yükseliyor • Seçici Balık";
            }
            if (pressureDescEl) {
              pressureDescEl.textContent = "Hava açıyor ve atmosfer toparlanıyor; balıklar biraz daha dipte ve seçici olabilir. İnce florokarbon lider ve yavaş dip sunumu deneyin.";
            }
          } else {
            pressureStripEl.classList.add("lrf-pressure-strip--stable");
            iconName = "minus";
            if (pressureBadgeEl) {
              pressureBadgeEl.className = "lrf-badge lrf-badge--teal lrf-badge--sm";
              pressureBadgeEl.textContent = "Basınç Dengeli";
            }
            if (pressureDescEl) {
              pressureDescEl.textContent = "Atmosfer stabil seyrediyor; standart LRF aksiyonları, orta su/dip taraması ve doğal silikon tonları verimli çalışır.";
            }
          }

          if (pressureIconWrap) {
            pressureIconWrap.innerHTML = `<i data-lucide="${iconName}"></i>`;
            if (window.lucide && typeof window.lucide.createIcons === "function") {
              window.lucide.createIcons({ root: pressureIconWrap });
            }
          }
        }

        const hasWave = waveHeight !== null && !Number.isNaN(waveHeight);
        window.lrfLiveSpotConditions = {
          lat: Number(lat),
          lon: Number(lon),
          label,
          windSpeed: !Number.isNaN(windSpeed) ? windSpeed : null,
          windGusts,
          effectiveWind,
          windDir: !Number.isNaN(windDir) ? windDir : null,
          windProfile,
          waveHeight: hasWave ? waveHeight : null,
          wavePeriod,
          swellHeight,
          waveSource: hybridWave ? hybridWave.source : null,
          waveSourceLabel: hybridWave ? hybridWave.sourceLabel : null,
          seaTemp: seaTemp !== null && !Number.isNaN(seaTemp) ? seaTemp : null,
          currentVelocity: currentVelocity !== null && !Number.isNaN(currentVelocity) ? currentVelocity : null,
          currentKmh: hybridCurrent ? hybridCurrent.velocityKmh : null,
          currentKnots: hybridCurrent ? hybridCurrent.velocityKnots : null,
          currentDir: hybridCurrent ? hybridCurrent.directionDeg : null,
          currentSource: hybridCurrent ? hybridCurrent.source : null,
          currentSourceLabel: hybridCurrent ? hybridCurrent.sourceLabel : null,
          isChannel: hybridCurrent ? hybridCurrent.isChannel : false,
          pressureDiff: pressureDiff !== null && !Number.isNaN(pressureDiff) ? pressureDiff : null,
          currentPressure: !Number.isNaN(currentPressure) ? currentPressure : null,
          weatherSafety,
          isGoldenNow: Boolean(goldenWindow && goldenWindow.isGoldenNow),
          targetSpeciesTags: targetSpecies && Array.isArray(targetSpecies.tags) ? targetSpecies.tags : [],
          regionKey: targetSpecies ? targetSpecies.regionKey : "genel",
          active: true,
        };

        const condScore = computeLrfConditionScore(windSpeed, hasWave ? waveHeight : null, pressureDiff, currentPressure, temp, currentVelocity, {
          windGusts,
          wavePeriod,
          swellHeight,
          windProfile,
          weatherSafety,
          isGoldenNow: Boolean(goldenWindow && goldenWindow.isGoldenNow),
        });
        window.lrfLiveSpotConditions.condScore = condScore;
        if (typeof window.lrfRefreshChecklistPriorities === "function") window.lrfRefreshChecklistPriorities();
        if (scoreStripEl && scoreValueEl && condScore === null) {
          scoreStripEl.classList.remove("lrf-score-strip--high", "lrf-score-strip--mid", "lrf-score-strip--low");
          scoreStripEl.classList.add("lrf-score-strip--neutral");
          scoreValueEl.textContent = "%--";
          if (typeof window.lrfDrawScoreGauge === "function") {
            window.lrfDrawScoreGauge(null);
          }
          if (scoreRingEl) scoreRingEl.setAttribute("aria-label", "LRF Saha Koşul Skoru: Veri eksik");
          if (scoreBadgeEl) {
            scoreBadgeEl.className = "lrf-badge lrf-badge--cyan lrf-badge--sm";
            scoreBadgeEl.textContent = "Veri Eksik";
          }
          if (scoreDescEl) {
            scoreDescEl.textContent = "Anlık rüzgar ve dalga verisi alınamadığı için LRF uygunluk skoru hesaplanamadı.";
          }
        } else if (scoreStripEl && scoreValueEl) {
          scoreStripEl.classList.remove("lrf-score-strip--neutral", "lrf-score-strip--high", "lrf-score-strip--mid", "lrf-score-strip--low");
          scoreValueEl.textContent = `%${condScore}`;
          if (typeof window.lrfDrawScoreGauge === "function") {
            window.lrfDrawScoreGauge({
              score: condScore,
              windSpeed: !Number.isNaN(windSpeed) ? windSpeed : null,
              effectiveWind: effectiveWind !== null && !Number.isNaN(effectiveWind) ? effectiveWind : null,
              windProfile,
              waveHeight: hasWave ? waveHeight : null,
              wavePeriod,
              swellHeight,
              currentVelocity: currentVelocity !== null && !Number.isNaN(currentVelocity) ? currentVelocity : null,
              pressureDiff: typeof pressureDiff === "number" && !Number.isNaN(pressureDiff) ? pressureDiff : null,
              currentPressure: !Number.isNaN(currentPressure) ? currentPressure : null,
              weatherSafety,
            });
          }
          if (scoreRingEl) scoreRingEl.setAttribute("aria-label", `LRF Saha Koşul Skoru: Yüzde ${condScore}`);

          // Puanı gerçekten düşüren etkenleri dinamik tespit et (çelişkiyi önler)
          const issues = [];
          if (weatherSafety && weatherSafety.level === "lightning") {
            issues.push("gök gürültülü sağanak (karbon kamış yıldırım riski)");
          } else if (weatherSafety && weatherSafety.level === "heavy-rain") {
            issues.push("kuvvetli sağanak yağış");
          }
          if (!Number.isNaN(windSpeed)) {
            const wName = windProfile ? windProfile.name : "rüzgar";
            if (windGusts !== null && windGusts >= 26 && windGusts - windSpeed >= 7) {
              issues.push(`zaman zaman ${Math.round(windGusts)} km/s'e çıkan ${wName} (ort. ${windSpeed.toFixed(0)} km/s)`);
            } else if (windSpeed >= 24) {
              issues.push(`sert ${wName} (${windSpeed.toFixed(1)} km/s)`);
            } else if (windSpeed >= 14) {
              issues.push(`orta-kuvvetli ${wName} (${windSpeed.toFixed(1)} km/s)`);
            }
          }
          if (wavePeriod !== null && wavePeriod >= 5.2 && hasWave && waveHeight >= 0.3) {
            issues.push(`uzun periyotlu kıyı kabarması (${wavePeriod.toFixed(1)} sn)`);
          }
          if (hasWave) {
            if (waveHeight >= 0.9) issues.push(`yüksek dalga (${waveHeight.toFixed(2)} m)`);
            else if (waveHeight >= 0.45) issues.push(`dalgalı deniz (${waveHeight.toFixed(2)} m)`);
          }
          if (currentVelocity !== null && currentVelocity >= 0.7) {
            issues.push(`güçlü akıntı (${(currentVelocity * 3.6).toFixed(1)} km/s)`);
          }
          if (typeof pressureDiff === "number" && !Number.isNaN(pressureDiff)) {
            if (pressureDiff < -3.5) issues.push(`sert basınç düşüşü (${pressureDiff.toFixed(1)} hPa)`);
            else if (pressureDiff >= 2.0) issues.push(`hızlı basınç yükselişi (+${pressureDiff.toFixed(1)} hPa)`);
          }
          if (!Number.isNaN(currentPressure)) {
            if (currentPressure < 1006) issues.push(`düşük atmosfer basıncı (${Math.round(currentPressure)} hPa)`);
            else if (currentPressure > 1024) issues.push(`yüksek atmosfer basıncı (${Math.round(currentPressure)} hPa)`);
          }
          if (!Number.isNaN(temp)) {
            if (temp < 10) issues.push(`soğuk hava (${temp.toFixed(1)} °C)`);
            else if (temp > 30) issues.push(`yüksek hava sıcaklığı (${temp.toFixed(1)} °C)`);
          }

          const formatIssues = (arr) => {
            if (arr.length === 0) return "";
            if (arr.length === 1) return arr[0];
            return `${arr.slice(0, -1).join(", ")} ve ${arr[arr.length - 1]}`;
          };
          const capFirst = (str) => (str ? str.charAt(0).toLocaleUpperCase("tr-TR") + str.slice(1) : "");
          const issueText = formatIssues(issues);

          if (condScore >= 85) {
            scoreStripEl.classList.add("lrf-score-strip--high");
            if (scoreBadgeEl) {
              scoreBadgeEl.className = "lrf-badge lrf-badge--teal lrf-badge--sm";
              scoreBadgeEl.textContent = "Mükemmel LRF Koşulu";
            }
            if (scoreDescEl) {
              scoreDescEl.textContent = "Rüzgar, dalga boyu, sıcaklık ve basınç dengesi ultra hafif LRF takımları için altın dengede; maksimum hissiyatla verimli av yapabilirsiniz.";
            }
          } else if (condScore >= 70) {
            scoreStripEl.classList.add("lrf-score-strip--high");
            if (scoreBadgeEl) {
              scoreBadgeEl.className = "lrf-badge lrf-badge--teal lrf-badge--sm";
              scoreBadgeEl.textContent = "İdeal Av Koşulu";
            }
            if (scoreDescEl) {
              scoreDescEl.textContent = issueText
                ? `Genel denge LRF için oldukça elverişli; yalnızca ${issueText} nedeniyle atışta ip boşluğunu kontrollü almanız yeterli.`
                : "Hava ve deniz dengesi LRF sunumları için oldukça elverişli; standart jig head ve silikon kombinasyonlarıyla yüksek verim alabilirsiniz.";
            }
          } else if (condScore >= 52) {
            scoreStripEl.classList.add("lrf-score-strip--mid");
            if (scoreBadgeEl) {
              scoreBadgeEl.className = "lrf-badge lrf-badge--orange lrf-badge--sm";
              scoreBadgeEl.textContent = "Orta / Kontrollü Koşul";
            }
            if (scoreDescEl) {
              scoreDescEl.textContent = issueText
                ? `${capFirst(issueText)} sebebiyle ip karnı oluşabilir; gramajı bir kademe artırıp kamış ucunu suya yakın tutarak kontrollü av yapın.`
                : "Koşullar orta seviyede; gramajı bir kademe artırıp kamış ucunu suya yakın tutarak kontrollü av yapabilirsiniz.";
            }
          } else if (condScore >= 35) {
            scoreStripEl.classList.add("lrf-score-strip--low");
            if (scoreBadgeEl) {
              scoreBadgeEl.className = "lrf-badge lrf-badge--red lrf-badge--sm";
              scoreBadgeEl.textContent = "Zorlu Saha Koşulu";
            }
            if (scoreDescEl) {
              scoreDescEl.textContent = issueText ? `${capFirst(issueText)} LRF hassasiyetini ciddi düşürür; rüzgarı kesen korunaklı koy veya liman içlerini tercih edin.` : "Mevcut saha koşulları LRF hassasiyetini ciddi düşürür; rüzgarı kesen korunaklı koy veya liman içlerini tercih edin.";
            }
          } else {
            scoreStripEl.classList.add("lrf-score-strip--low");
            if (scoreBadgeEl) {
              scoreBadgeEl.className = "lrf-badge lrf-badge--red lrf-badge--sm";
              scoreBadgeEl.textContent = "Olumsuz / Sert Hava";
            }
            if (scoreDescEl) {
              scoreDescEl.textContent = issueText
                ? `${capFirst(issueText)} nedeniyle açık kıyılarda ultra hafif LRF ve güvenlik için koşullar elverişsiz; hava yatışana kadar avı erteleyin.`
                : "Açık kıyılarda ultra hafif LRF disiplini ve güvenlik için koşullar elverişsiz; hava yatışana kadar avı ertelemek en doğrusudur.";
            }
          }
        }

        window.lrfUseLiveWindForSink = true;
        if (typeof window.lrfRefreshSinkTime === "function") {
          try {
            window.lrfRefreshSinkTime();
          } catch {}
        }

        const refreshSpotAdvice = () => {
          const lc = window.lrfLiveSpotConditions;
          if (!lc || !lc.active) return;
          const activeDepth = spotDepthSelectEl ? spotDepthSelectEl.value : "mid";
          const terrainEl = document.getElementById("lrfCalcTerrain");
          const activeTerrain = terrainEl ? terrainEl.value : "balanced";
          const advice = buildLrfTackleAdvice(lc.windSpeed, lc.waveHeight, {
            currentVelocity: lc.currentVelocity,
            currentSourceLabel: lc.currentSourceLabel,
            isChannel: lc.isChannel,
            depth: activeDepth,
            terrain: activeTerrain,
            windGusts: lc.windGusts,
            wavePeriod: lc.wavePeriod,
            swellHeight: lc.swellHeight,
            condScore: lc.condScore,
            weatherSafety: lc.weatherSafety,
            isGoldenNow: lc.isGoldenNow,
            windProfile: lc.windProfile,
            pressureDiff: lc.pressureDiff,
            seaTemp: lc.seaTemp,
            windDir: lc.windDir,
          });
          if (adviceBadgeEl) {
            adviceBadgeEl.className = advice.badgeClass;
            adviceBadgeEl.textContent = advice.badge;
          }
          if (adviceTitleEl) adviceTitleEl.textContent = advice.title;
          if (adviceTextEl) adviceTextEl.textContent = advice.desc;
        };
        window.lrfRefreshSpotAdvice = refreshSpotAdvice;
        refreshSpotAdvice();

        const updatedTime = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
        spotStatusEl.textContent = `${label} analizi güncellendi (${updatedTime})`;

        if (typeof window.lrfSyncCalculatorsFromSpot === "function") {
          Promise.resolve(window.lrfSyncCalculatorsFromSpot(Number(lat), Number(lon), label, window.lrfLiveSpotConditions)).catch(() => {});
        }
        return "ok";
      } catch {
        if (reqId !== spotRequestSeq) return "aborted";
        window.lrfLiveSpotConditions = { windSpeed: null, waveHeight: null, active: false };
        window.lrfUseLiveWindForSink = false;
        resetSpotMetricsUI();
        if (typeof window.lrfRefreshSinkTime === "function") {
          try {
            window.lrfRefreshSinkTime();
          } catch {}
        }
        spotStatusEl.textContent = isTimedOut ? "Hava ve deniz servisi zaman aşımına uğradı. Lütfen birkaç saniye sonra tekrar deneyin." : "Veriler çekilirken bir bağlantı sorunu oluştu. Lütfen internetinizi kontrol edip tekrar deneyin.";
        spotStatusEl.classList.add("lrf-tool-status--error");
        return "error";
      } finally {
        if (fetchTimeoutId) window.clearTimeout(fetchTimeoutId);
        if (marineTimeoutId) window.clearTimeout(marineTimeoutId);
        if (fetchController) {
          fetchController.signal.removeEventListener("abort", onParentAbort);
        }
        if (activeSpotController === fetchController) {
          activeSpotController = null;
        }
        if (reqId === spotRequestSeq) {
          if (fetchSpotBtn) fetchSpotBtn.disabled = false;
          if (spotPickMapBtn) spotPickMapBtn.disabled = false;
          if (citySelectEl) citySelectEl.disabled = false;
        }
      }
    };

    if (hasLiveSpotTool) {
      window.lrfFetchSpotAnalysis = fetchSpotAnalysis;
    }

    if (spotDepthSelectEl) {
      spotDepthSelectEl.addEventListener("change", () => {
        const calcDepthEl = document.getElementById("lrfLureDepth");
        if (calcDepthEl && calcDepthEl.value !== spotDepthSelectEl.value) {
          calcDepthEl.value = spotDepthSelectEl.value;
          calcDepthEl.dispatchEvent(new Event("change"));
        }
        if (typeof window.lrfRefreshSpotAdvice === "function") {
          window.lrfRefreshSpotAdvice();
        }
      });
    }

    if (fetchSpotBtn && spotStatusEl) {
      fetchSpotBtn.addEventListener("click", () => {
        if (!window.isSecureContext && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
          spotStatusEl.textContent = "Tarayıcı güvenliği gereği GPS konumu yalnızca HTTPS veya localhost üzerinden çalışır. Listeden bir kıyı şehri seçebilirsiniz.";
          spotStatusEl.classList.add("lrf-tool-status--error");
          return;
        }
        if (!("geolocation" in navigator)) {
          spotStatusEl.textContent = "Tarayıcınız konum özelliğini desteklemiyor. Listeden bir kıyı şehri seçebilirsiniz.";
          spotStatusEl.classList.add("lrf-tool-status--error");
          return;
        }

        const geoReqId = ++spotRequestSeq;
        if (activeSpotController) {
          activeSpotController.abort();
          activeSpotController = null;
        }

        if (citySelectEl) {
          citySelectEl.value = "";
          citySelectEl.disabled = true;
        }
        const quickSpotElForGeo = document.getElementById("lrfCalcQuickSpot");
        if (quickSpotElForGeo) quickSpotElForGeo.value = "";
        if (spotPickMapBtn) spotPickMapBtn.disabled = true;
        fetchSpotBtn.disabled = true;
        spotStatusEl.classList.remove("lrf-tool-status--error");
        spotStatusEl.textContent = "Konum izni bekleniyor...";

        const onGeoSuccess = (position) => {
          if (geoReqId !== spotRequestSeq) return;
          const lat = position.coords.latitude.toFixed(4);
          const lon = position.coords.longitude.toFixed(4);
          fetchSpotAnalysis(lat, lon, `Konumunuz (${lat}, ${lon})`);
        };

        const onGeoFail = (error) => {
          if (geoReqId !== spotRequestSeq) return;
          fetchSpotBtn.disabled = false;
          if (spotPickMapBtn) spotPickMapBtn.disabled = false;
          if (citySelectEl) citySelectEl.disabled = false;
          spotStatusEl.classList.add("lrf-tool-status--error");
          if (error && error.code === error.PERMISSION_DENIED) {
            spotStatusEl.textContent = "Konum izni reddedildi. Şehir listesinden bir kıyı şehri seçerek konumsuz analiz alabilirsiniz.";
          } else {
            spotStatusEl.textContent = "Konumunuz alınamadı. Şehir listesinden bir kıyı şehri seçebilirsiniz.";
          }
        };

        navigator.geolocation.getCurrentPosition(
          onGeoSuccess,
          (error) => {
            if (geoReqId !== spotRequestSeq) return;
            if (error && error.code === error.PERMISSION_DENIED) {
              onGeoFail(error);
              return;
            }
            navigator.geolocation.getCurrentPosition(onGeoSuccess, onGeoFail, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
          },
          { enableHighAccuracy: true, timeout: 7000, maximumAge: 60000 },
        );
      });
    }

    if (citySelectEl) {
      citySelectEl.addEventListener("change", () => {
        const val = citySelectEl.value;
        if (!val) return;
        const [latStr, lonStr] = val.split(",");
        const latNum = Number(latStr);
        const lonNum = Number(lonStr);
        const selectedOpt = citySelectEl.options[citySelectEl.selectedIndex];
        const cityLabel = selectedOpt ? selectedOpt.text.replace(/^★\s*/, "") : "Seçili Mera";
        if (Number.isFinite(latNum) && Number.isFinite(lonNum)) {
          const quickSpotEl = document.getElementById("lrfCalcQuickSpot");
          if (quickSpotEl) {
            quickSpotEl.value = val;
            if (quickSpotEl.value !== val) quickSpotEl.value = "";
          }
          fetchSpotAnalysis(latNum.toFixed(5), lonNum.toFixed(5), cityLabel);
        }
      });
    }

    /* ── 3. MERAYA ÇIKMADAN ÖNCE ÇANTA KONTROL LİSTESİ (LOCALSTORAGE + ÖZEL MADDE + ÖNCELİK) ── */
    const checklistEl = document.getElementById("lrfBagChecklist");
    const checklistCountEl = document.getElementById("lrfChecklistCount");
    const checklistResetBtn = document.getElementById("lrfChecklistReset");
    const progressWrapEl = document.getElementById("lrfChecklistProgressWrap");
    const progressLabelEl = document.getElementById("lrfChecklistProgressLabel");
    const progressPctEl = document.getElementById("lrfChecklistProgressPct");
    const progressBarEl = document.getElementById("lrfChecklistProgressBar");
    const addFormEl = document.getElementById("lrfChecklistAddForm");
    const addInputEl = document.getElementById("lrfChecklistAddInput");

    const STORAGE_KEY = "lrf_bag_checklist_v1";
    const CUSTOM_STORAGE_KEY = "lrf_bag_checklist_custom_v1";

    if (checklistEl) {
      const loadSavedChecklist = () => {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : {};
          return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
        } catch {
          return {};
        }
      };

      const saveChecklist = (stateObj) => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(stateObj));
          return true;
        } catch {
          return false;
        }
      };

      const loadCustomItems = () => {
        try {
          const raw = localStorage.getItem(CUSTOM_STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          return Array.isArray(parsed)
            ? parsed.filter((x) => x && typeof x.id === "string" && typeof x.text === "string" && x.text.trim())
            : [];
        } catch {
          return [];
        }
      };

      const saveCustomItems = (items) => {
        try {
          localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(items));
        } catch {
          // Ignore storage quota errors
        }
      };

      let customItems = loadCustomItems();

      const syncChecklistUI = (shouldSave = true) => {
        const allBoxes = Array.from(checklistEl.querySelectorAll(".lrf-checklist__input"));
        let checkedCount = 0;
        const stateObj = {};

        allBoxes.forEach((box) => {
          const key = box.getAttribute("data-check-id");
          const item = box.closest(".lrf-checklist__item");
          if (box.checked) {
            checkedCount += 1;
            if (item) item.classList.add("is-checked");
          } else if (item) {
            item.classList.remove("is-checked");
          }
          if (key) stateObj[key] = box.checked;
        });

        const total = allBoxes.length;
        const pct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
        const savedOk = shouldSave ? saveChecklist(stateObj) : true;

        if (checklistCountEl) {
          checklistCountEl.textContent = savedOk ? `${checkedCount} / ${total} Hazır` : `${checkedCount} / ${total} Hazır (Kayıt yapılamadı)`;
        }
        if (progressBarEl) progressBarEl.style.width = `${pct}%`;
        if (progressPctEl) progressPctEl.textContent = `%${pct}`;
        if (progressWrapEl) progressWrapEl.classList.toggle("is-complete", total > 0 && checkedCount === total);
        if (progressLabelEl) {
          progressLabelEl.textContent = total > 0 && checkedCount === total ? "Çanta Av İçin Hazır ✓" : "Hazırlık Durumu";
        }
      };

      const appendCustomItemNode = (entry, savedState) => {
        const li = document.createElement("li");
        li.className = "lrf-checklist__item lrf-checklist__item--custom";
        li.setAttribute("data-custom-id", entry.id);

        const label = document.createElement("label");
        label.className = "lrf-checklist__label";

        const input = document.createElement("input");
        input.type = "checkbox";
        input.className = "lrf-checklist__input";
        input.setAttribute("data-check-id", entry.id);
        if (savedState && savedState[entry.id]) input.checked = true;
        input.addEventListener("change", () => syncChecklistUI(true));

        const span = document.createElement("span");
        span.className = "lrf-checklist__text";
        const strong = document.createElement("strong");
        strong.textContent = "Özel: ";
        span.appendChild(strong);
        span.appendChild(document.createTextNode(entry.text));

        label.appendChild(input);
        label.appendChild(span);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "lrf-checklist__remove";
        removeBtn.setAttribute("aria-label", `${entry.text} maddesini sil`);
        removeBtn.title = "Maddeyi kaldır";
        removeBtn.textContent = "×";
        removeBtn.addEventListener("click", () => {
          customItems = customItems.filter((x) => x.id !== entry.id);
          saveCustomItems(customItems);
          li.remove();
          syncChecklistUI(true);
        });

        li.appendChild(label);
        li.appendChild(removeBtn);
        checklistEl.appendChild(li);
      };

      const savedState = loadSavedChecklist();
      Array.from(checklistEl.querySelectorAll(".lrf-checklist__input")).forEach((box) => {
        const key = box.getAttribute("data-check-id");
        if (key && savedState[key]) {
          box.checked = true;
        }
        box.addEventListener("change", () => syncChecklistUI(true));
      });

      customItems.forEach((entry) => appendCustomItemNode(entry, savedState));
      syncChecklistUI(false);

      if (addFormEl && addInputEl) {
        addFormEl.addEventListener("submit", (ev) => {
          ev.preventDefault();
          const text = addInputEl.value.trim();
          if (!text) return;
          const entry = { id: `custom_${Date.now()}`, text };
          customItems.push(entry);
          saveCustomItems(customItems);
          appendCustomItemNode(entry, {});
          addInputEl.value = "";
          syncChecklistUI(true);
        });
      }

      if (checklistResetBtn) {
        checklistResetBtn.addEventListener("click", () => {
          Array.from(checklistEl.querySelectorAll(".lrf-checklist__input")).forEach((box) => {
            box.checked = false;
          });
          syncChecklistUI(true);
        });
      }

      // Canlı Mera & Dip Yapısına Göre Akıllı Öncelik Rozetleri
      const refreshChecklistPriorities = () => {
        checklistEl.querySelectorAll(".lrf-checklist__priority-badge").forEach((el) => el.remove());

        const addPriorityBadge = (checkId, text, isNightStyle = false) => {
          const box = checklistEl.querySelector(`.lrf-checklist__input[data-check-id="${checkId}"]`);
          if (!box) return;
          const txtEl = box.closest(".lrf-checklist__label")?.querySelector(".lrf-checklist__text");
          const strongEl = txtEl ? txtEl.querySelector("strong") : null;
          if (!strongEl) return;
          const badge = document.createElement("span");
          badge.className = `lrf-checklist__priority-badge${isNightStyle ? " lrf-checklist__priority-badge--night" : ""}`;
          badge.textContent = text;
          strongEl.insertAdjacentElement("afterend", badge);
        };

        const daySkyNameEl = document.getElementById("lrfDaySkyName");
        const isNightActive = Boolean(daySkyNameEl && daySkyNameEl.textContent && daySkyNameEl.textContent.includes("Gece"));
        if (isNightActive) {
          addPriorityBadge("lamba", "Gece Öncelikli", true);
        }

        const terrainEl = document.getElementById("lrfCalcTerrain");
        if (terrainEl && terrainEl.value === "rocky") {
          addPriorityBadge("lider", "Kayalık Öncelikli", false);
        }

        const cond = window.lrfLiveSpotConditions;
        if (cond && cond.active) {
          const effW =
            typeof cond.effectiveWind === "number" && !Number.isNaN(cond.effectiveWind)
              ? cond.effectiveWind
              : cond.windSpeed;
          const highWind = typeof effW === "number" && effW >= 18;
          const highWave = typeof cond.waveHeight === "number" && cond.waveHeight >= 0.7;
          const highCur = typeof cond.currentVelocity === "number" && cond.currentVelocity >= 0.75;
          if (highWind || highWave || highCur) {
            addPriorityBadge("sahte", "Ağır Gramaj Öncelikli", false);
          }
        }
      };

      window.lrfRefreshChecklistPriorities = refreshChecklistPriorities;
      const terrainWatchEl = document.getElementById("lrfCalcTerrain");
      if (terrainWatchEl) {
        terrainWatchEl.addEventListener("change", refreshChecklistPriorities);
      }
      refreshChecklistPriorities();
    }
  })();


  /* ==========================================================================
   🎬 SAHA ARAÇLARI: 3 AŞAMALI SİNEMATİK FİNAL & SIFIR KB WEB AUDIO AMBİYANSI
   ========================================================================== */
  (() => {
    const closingSection = document.getElementById("lrfClosingStage");
    if (!closingSection) return;

    const ambientBtn = document.getElementById("lrfAmbientToggle");
    const replayBtn = document.getElementById("lrfClosingReplay");

    /* ── 1. 3 AŞAMALI SİNEMATİK ZAMAN ÇİZELGESİ (0s → 10.5s → 11.7s+) ── */
    const STAGE_TIMINGS = Object.freeze({
      letterboxStartMs: 10500,
      finaleStartMs: 11700,
    });

    let sceneTimers = [];
    let sceneRafId = null;
    let hasPlayedOnScroll = false;

    const clearSceneTimers = () => {
      if (sceneRafId !== null) {
        window.cancelAnimationFrame(sceneRafId);
        sceneRafId = null;
      }
      sceneTimers.forEach((timerId) => window.clearTimeout(timerId));
      sceneTimers = [];
    };

    const playCinematicSequence = () => {
      clearSceneTimers();

      if (reducedMotionQuery.matches) {
        closingSection.setAttribute("data-closing-state", "scene-3");
        return;
      }

      // Baştan oynatıldığında CSS geçişlerini temiz şekilde sıfırla
      closingSection.setAttribute("data-closing-state", "idle");
      void closingSection.offsetWidth;

      sceneRafId = window.requestAnimationFrame(() => {
        sceneRafId = null;
        // Sahne 1: Manifesto Akışı (0s – 10.5s)
        closingSection.setAttribute("data-closing-state", "scene-1");

        // Sahne 2: Sinematik Letterbox Perde Kapanışı + Manifesto Bulanıklaşması (10.5s – 11.7s)
        sceneTimers.push(
          window.setTimeout(() => {
            closingSection.setAttribute("data-closing-state", "scene-2");
          }, STAGE_TIMINGS.letterboxStartMs),
        );

        // Sahne 3: Büyük Final İmzası — RASTGELE! (11.7s+ kalıcı)
        sceneTimers.push(
          window.setTimeout(() => {
            closingSection.setAttribute("data-closing-state", "scene-3");
          }, STAGE_TIMINGS.finaleStartMs),
        );
      });
    };

    if (reducedMotionQuery.matches) {
      closingSection.setAttribute("data-closing-state", "scene-3");
    } else if ("IntersectionObserver" in window) {
      const closingObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasPlayedOnScroll) {
              hasPlayedOnScroll = true;
              playCinematicSequence();
              observer.disconnect();
            }
          });
        },
        {
          root: null,
          threshold: 0.15,
        },
      );
      closingObserver.observe(closingSection);
    } else {
      hasPlayedOnScroll = true;
      playCinematicSequence();
    }

    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", (event) => {
        if (event.matches) {
          clearSceneTimers();
          closingSection.setAttribute("data-closing-state", "scene-3");
        }
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        hasPlayedOnScroll = true;
        playCinematicSequence();
      });
    }

    /* ── 2. SIFIR KB WEB AUDIO API KIYI DALGASI / GECE MERASI SENTEZLEYİCİSİ ── */
    const createWaveAmbientEngine = () => {
      let audioCtx = null;
      let masterGain = null;
      let isPlaying = false;
      let isStarting = false;
      let suspendTimer = null;
      let opToken = 0;

      const TARGET_VOLUME = 0.3;
      const FADE_IN_SEC = 1.4;
      const FADE_OUT_SEC = 0.75;

      /**
       * Kesintisiz döngü için uçları crossfade edilmiş stereo pembe veya kahverengi gürültü tamponu üretir.
       */
      const createNoiseBuffer = (ctx, type, durationSec = 6) => {
        const sampleRate = ctx.sampleRate;
        const frameCount = Math.floor(sampleRate * durationSec);
        const buffer = ctx.createBuffer(2, frameCount, sampleRate);
        const fadeSamples = Math.floor(sampleRate * 0.18);

        for (let channel = 0; channel < 2; channel += 1) {
          const data = buffer.getChannelData(channel);

          if (type === "brown") {
            let lastOut = 0;
            for (let i = 0; i < frameCount; i += 1) {
              const white = Math.random() * 2 - 1;
              lastOut = (lastOut + 0.02 * white) / 1.02;
              data[i] = lastOut * 3.2;
            }
          } else {
            // Paul Kellet 7 aşamalı pembe gürültü filtresi
            let b0 = 0;
            let b1 = 0;
            let b2 = 0;
            let b3 = 0;
            let b4 = 0;
            let b5 = 0;
            let b6 = 0;
            for (let i = 0; i < frameCount; i += 1) {
              const white = Math.random() * 2 - 1;
              b0 = 0.99886 * b0 + white * 0.0555179;
              b1 = 0.99332 * b1 + white * 0.0750759;
              b2 = 0.969 * b2 + white * 0.153852;
              b3 = 0.8665 * b3 + white * 0.3104856;
              b4 = 0.55 * b4 + white * 0.5329522;
              b5 = -0.7616 * b5 - white * 0.016898;
              data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
              b6 = white * 0.115926;
            }
          }

          // Döngü sınırında tık sesini önleyen yumuşak crossfade
          for (let i = 0; i < fadeSamples; i += 1) {
            const ratio = i / fadeSamples;
            const tailIndex = frameCount - fadeSamples + i;
            data[i] = data[i] * ratio + data[tailIndex] * (1 - ratio);
          }
        }

        return buffer;
      };

      const ensureGraph = () => {
        if (audioCtx) return true;
        const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextCtor) return false;

        audioCtx = new AudioContextCtor();
        masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        masterGain.connect(audioCtx.destination);

        // Katman 1: Derin Kıyı Dalgası (Kahverengi Gürültü + Alçak Geçiren Filtre + Yavaş LFO)
        const swellSource = audioCtx.createBufferSource();
        swellSource.buffer = createNoiseBuffer(audioCtx, "brown", 7);
        swellSource.loop = true;

        const swellFilter = audioCtx.createBiquadFilter();
        swellFilter.type = "lowpass";
        swellFilter.frequency.setValueAtTime(220, audioCtx.currentTime);
        swellFilter.Q.setValueAtTime(0.7, audioCtx.currentTime);

        const swellGain = audioCtx.createGain();
        swellGain.gain.setValueAtTime(0.52, audioCtx.currentTime);

        const swellLfo = audioCtx.createOscillator();
        swellLfo.type = "sine";
        swellLfo.frequency.setValueAtTime(0.11, audioCtx.currentTime); // ~9.1 sn dalga ritmi

        const swellFilterDepth = audioCtx.createGain();
        swellFilterDepth.gain.setValueAtTime(145, audioCtx.currentTime);

        const swellGainDepth = audioCtx.createGain();
        swellGainDepth.gain.setValueAtTime(0.24, audioCtx.currentTime);

        swellLfo.connect(swellFilterDepth);
        swellFilterDepth.connect(swellFilter.frequency);
        swellLfo.connect(swellGainDepth);
        swellGainDepth.connect(swellGain.gain);

        swellSource.connect(swellFilter);
        swellFilter.connect(swellGain);
        swellGain.connect(masterGain);

        // Katman 2: Kıyı Köpüğü & Çakıl Sürtünmesi (Pembe Gürültü + Bant Geçiren Filtre + İkinci LFO)
        const foamSource = audioCtx.createBufferSource();
        foamSource.buffer = createNoiseBuffer(audioCtx, "pink", 6);
        foamSource.loop = true;

        const foamFilter = audioCtx.createBiquadFilter();
        foamFilter.type = "bandpass";
        foamFilter.frequency.setValueAtTime(560, audioCtx.currentTime);
        foamFilter.Q.setValueAtTime(0.55, audioCtx.currentTime);

        const foamGain = audioCtx.createGain();
        foamGain.gain.setValueAtTime(0.16, audioCtx.currentTime);

        const foamLfo = audioCtx.createOscillator();
        foamLfo.type = "sine";
        foamLfo.frequency.setValueAtTime(0.145, audioCtx.currentTime); // ~6.9 sn organik faz kayması

        const foamFilterDepth = audioCtx.createGain();
        foamFilterDepth.gain.setValueAtTime(240, audioCtx.currentTime);

        const foamGainDepth = audioCtx.createGain();
        foamGainDepth.gain.setValueAtTime(0.11, audioCtx.currentTime);

        foamLfo.connect(foamFilterDepth);
        foamFilterDepth.connect(foamFilter.frequency);
        foamLfo.connect(foamGainDepth);
        foamGainDepth.connect(foamGain.gain);

        foamSource.connect(foamFilter);
        foamFilter.connect(foamGain);
        foamGain.connect(masterGain);

        swellSource.start();
        foamSource.start();
        swellLfo.start();
        foamLfo.start();

        return true;
      };

      const start = async () => {
        const token = ++opToken;
        isStarting = true;
        try {
          if (!ensureGraph()) return false;
          if (suspendTimer) {
            window.clearTimeout(suspendTimer);
            suspendTimer = null;
          }

          if (audioCtx.state === "suspended") {
            await audioCtx.resume();
          }

          if (token !== opToken) return isPlaying;

          const now = audioCtx.currentTime;
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
          masterGain.gain.linearRampToValueAtTime(TARGET_VOLUME, now + FADE_IN_SEC);

          isPlaying = true;
          return true;
        } finally {
          if (token === opToken) {
            isStarting = false;
          }
        }
      };

      const stop = (immediate = false) => {
        opToken += 1;
        isStarting = false;
        if (!audioCtx || !masterGain) {
          isPlaying = false;
          return;
        }

        if (suspendTimer) {
          window.clearTimeout(suspendTimer);
          suspendTimer = null;
        }

        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        if (immediate) {
          masterGain.gain.setValueAtTime(0.0001, now);
          isPlaying = false;
          if (audioCtx.state === "running") {
            audioCtx.suspend().catch(() => {});
          }
          return;
        }

        masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
        masterGain.gain.linearRampToValueAtTime(0.0001, now + FADE_OUT_SEC);

        isPlaying = false;
        suspendTimer = window.setTimeout(
          () => {
            if (!isPlaying && !isStarting && audioCtx && audioCtx.state === "running") {
              audioCtx.suspend().catch(() => {});
            }
          },
          Math.round(FADE_OUT_SEC * 1000) + 80,
        );
      };

      return {
        isSupported: () => Boolean(window.AudioContext || window.webkitAudioContext),
        isPlaying: () => isPlaying || isStarting,
        toggle: async () => {
          if (isPlaying || isStarting) {
            stop(false);
            return false;
          }
          return start();
        },
        stop,
      };
    };

    const waveEngine = createWaveAmbientEngine();

    const syncAmbientButtonUI = (active) => {
      if (!ambientBtn) return;
      ambientBtn.setAttribute("aria-pressed", String(active));
      ambientBtn.setAttribute("aria-label", active ? "Kıyı dalgası mera sesini kapat" : "Kıyı dalgası mera sesini aç");
    };

    if (ambientBtn) {
      if (!waveEngine.isSupported()) {
        ambientBtn.disabled = true;
        ambientBtn.setAttribute("title", "Tarayıcınız Web Audio ses sentezini desteklemiyor");
        ambientBtn.setAttribute("aria-label", "Kıyı dalgası sesi bu tarayıcıda desteklenmiyor");
      } else {
        ambientBtn.addEventListener("click", async () => {
          try {
            const active = await waveEngine.toggle();
            syncAmbientButtonUI(active);
          } catch {
            syncAmbientButtonUI(false);
          }
        });
      }
    }

    const stopAmbientImmediately = () => {
      if (waveEngine.isPlaying()) {
        waveEngine.stop(true);
        syncAmbientButtonUI(false);
      }
    };

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopAmbientImmediately();
      }
    });

    window.addEventListener("pagehide", () => {
      clearSceneTimers();
      stopAmbientImmediately();
    });
  })();

  /* ==========================================================================
   ⬆️ TÜM SAYFALAR: YUKARI ÇIK (BACK-TO-TOP) OK BUTONU MOTORU
   ========================================================================== */
  (() => {
    if (document.querySelector(".lrf-back-to-top")) return;

    const backToTopBtn = document.createElement("button");
    backToTopBtn.type = "button";
    backToTopBtn.className = "lrf-back-to-top";
    backToTopBtn.setAttribute("aria-label", "Sayfanın başına dön");
    backToTopBtn.setAttribute("title", "Yukarı çık");
    backToTopBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>';
    document.body.appendChild(backToTopBtn);

    let scrollTicking = false;
    const updateBackToTop = () => {
      backToTopBtn.classList.toggle("is-visible", window.scrollY > 420);
      scrollTicking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(updateBackToTop);
        }
      },
      { passive: true },
    );

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reducedMotionQuery.matches ? "auto" : "smooth",
      });
    });

    updateBackToTop();
  })();

  /* ==========================================================================
   📍 SAHA ARAÇLARI: GERÇEK HARİTA (ON-DEMAND LEAFLET V3) & HESAPLAYICILAR
   ========================================================================== */
  (() => {
    const STORAGE_KEY = "lrfrehberi_kisisel_meralar_v1";

    const leafletMount = document.getElementById("lrfLeafletMount");
    const mapFacade = document.getElementById("lrfMapFacade");
    const loadMapBtn = document.getElementById("lrfLoadRealMapBtn");
    const layerToggleBtn = document.getElementById("lrfMapLayerToggle");
    const spotCountBadge = document.getElementById("lrfSpotCountBadge");
    const coordsBadge = document.getElementById("lrfSelectedCoords");
    const mapStatus = document.getElementById("lrfMapStatus");
    const regionPreset = document.getElementById("lrfMapRegionPreset");
    const gpsBtn = document.getElementById("lrfPinGpsBtn");
    const spotForm = document.getElementById("lrfSpotForm");
    const editIdInput = document.getElementById("lrfSpotEditId");
    const nameInput = document.getElementById("lrfSpotName");
    const fishInput = document.getElementById("lrfSpotTargetFish");
    const latInput = document.getElementById("lrfSpotLat");
    const lonInput = document.getElementById("lrfSpotLon");
    const noteInput = document.getElementById("lrfSpotNote");
    const saveBtn = document.getElementById("lrfSaveSpotBtn");
    const cancelEditBtn = document.getElementById("lrfCancelEditBtn");
    const exportBtn = document.getElementById("lrfExportSpotsBtn");
    const importInput = document.getElementById("lrfImportSpotsInput");
    const listEl = document.getElementById("lrfSavedSpotsList");

    let mapInstance = null;
    let activeMarker = null;
    let userAccuracyCircle = null;
    let savedLayerGroup = null;
    let satelliteLayer = null;
    let streetLayer = null;
    let isSatellite = true;
    let leafletLoadPromise = null;
    let mapInitPromise = null;
    let pinSelectionSeq = 0;

    const escapeHtml = (str) =>
      String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const setStatus = (msg, isError = false) => {
      if (!mapStatus) return;
      mapStatus.textContent = msg;
      mapStatus.classList.toggle("lrf-tool-status--error", Boolean(isError));
    };

    const loadSpots = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) return [];
        const seenIds = new Set();
        let mutatedIds = false;
        const valid = [];
        parsed.forEach((s, idx) => {
          if (!s || typeof s !== "object") return;
          const cleanName = String(s.name || "").trim();
          const latNum = s.lat !== null && s.lat !== undefined && String(s.lat).trim() !== "" ? Number(s.lat) : Number.NaN;
          const lonNum = s.lon !== null && s.lon !== undefined && String(s.lon).trim() !== "" ? Number(s.lon) : Number.NaN;
          const hasLat = Number.isFinite(latNum) && latNum >= -90 && latNum <= 90;
          const hasLon = Number.isFinite(lonNum) && lonNum >= -180 && lonNum <= 180;
          if (!cleanName || !hasLat || !hasLon) return;
          let cleanId = s.id !== null && s.id !== undefined && String(s.id).trim() !== "" ? String(s.id).trim() : "";
          if (!cleanId || seenIds.has(cleanId)) {
            cleanId = `spot_${idx}_${Number(s.lat).toFixed(4)}_${Number(s.lon).toFixed(4)}`;
            while (seenIds.has(cleanId)) cleanId += "_x";
            mutatedIds = true;
          }
          seenIds.add(cleanId);
          valid.push({
            ...s,
            id: cleanId,
            name: cleanName,
            lat: Number(s.lat),
            lon: Number(s.lon),
          });
        });
        if (mutatedIds) {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(valid));
          } catch {}
        }
        return valid;
      } catch {
        return [];
      }
    };

    const saveSpots = (spots) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(spots));
        return true;
      } catch {
        setStatus("Tarayıcı depolama alanına yazılamadı.", true);
        return false;
      }
    };

    const LEAFLET_CSS_SRI = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    const LEAFLET_JS_SRI = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";

    const loadExternalCss = (href, integrity = "", timeoutMs = 10000) =>
      new Promise((resolve, reject) => {
        const existing = document.querySelector('link[data-lrf-leaflet="css"][data-lrf-leaflet-loaded="true"]');
        if (existing) {
          resolve();
          return;
        }
        document.querySelectorAll('link[data-lrf-leaflet="css"]').forEach((el) => el.remove());

        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        if (integrity) {
          link.integrity = integrity;
          link.crossOrigin = "anonymous";
        }
        link.setAttribute("data-lrf-leaflet", "css");

        let settled = false;
        const tid = window.setTimeout(() => {
          if (settled) return;
          settled = true;
          link.remove();
          reject(new Error("CSS zaman aşımına uğradı: " + href));
        }, timeoutMs);

        link.onload = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(tid);
          link.setAttribute("data-lrf-leaflet-loaded", "true");
          resolve();
        };
        link.onerror = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(tid);
          link.remove();
          reject(new Error("CSS yüklenemedi: " + href));
        };
        document.head.appendChild(link);
      });

    const loadExternalScript = (src, integrity = "", timeoutMs = 10000) =>
      new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        if (integrity) {
          s.integrity = integrity;
          s.crossOrigin = "anonymous";
        }

        let settled = false;
        const tid = window.setTimeout(() => {
          if (settled) return;
          settled = true;
          s.remove();
          reject(new Error("Script zaman aşımına uğradı: " + src));
        }, timeoutMs);

        s.onload = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(tid);
          resolve();
        };
        s.onerror = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(tid);
          s.remove();
          reject(new Error("Script yüklenemedi: " + src));
        };
        document.head.appendChild(s);
      });

    const ensureLeafletLoaded = () => {
      if (window.L && typeof window.L.map === "function" && document.querySelector('link[data-lrf-leaflet="css"][data-lrf-leaflet-loaded="true"]')) {
        return Promise.resolve(window.L);
      }
      if (leafletLoadPromise) return leafletLoadPromise;

      leafletLoadPromise = (async () => {
        try {
          const loadCssWithFallback = () => loadExternalCss("https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", LEAFLET_CSS_SRI).catch(() => loadExternalCss("https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css", LEAFLET_CSS_SRI));
          const loadJsWithFallback = () => loadExternalScript("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js", LEAFLET_JS_SRI).catch(() => loadExternalScript("https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js", LEAFLET_JS_SRI));
          await Promise.all([loadCssWithFallback(), loadJsWithFallback()]);
          if (!window.L) throw new Error("Leaflet başlatılamadı.");
          return window.L;
        } catch (err) {
          leafletLoadPromise = null;
          throw err;
        }
      })();

      return leafletLoadPromise;
    };

    if (leafletMount || document.getElementById("lrfCalcSyncBar")) {
      window.lrfEnsureLeafletLoaded = ensureLeafletLoaded;
    }

    const normalizeCoords = (lat, lon) => {
      if (lat === null || lat === undefined || lon === null || lon === undefined) return null;
      if (String(lat).trim() === "" || String(lon).trim() === "") return null;
      let nLat = Number(lat);
      let nLon = Number(lon);
      if (!Number.isFinite(nLat) || !Number.isFinite(nLon)) return null;
      nLat = Math.max(-85, Math.min(85, nLat));
      nLon = ((((nLon + 180) % 360) + 360) % 360) - 180;
      return { lat: nLat, lon: nLon };
    };

    const updateActiveCoordsUI = (lat, lon, moveMap = false, zoomLevel = null) => {
      const norm = normalizeCoords(lat, lon);
      if (!norm) return;
      if (latInput) latInput.value = norm.lat.toFixed(5);
      if (lonInput) lonInput.value = norm.lon.toFixed(5);
      if (coordsBadge) coordsBadge.textContent = `Seçili Pin: ${norm.lat.toFixed(5)}, ${norm.lon.toFixed(5)}`;

      if (mapInstance && activeMarker) {
        activeMarker.setLatLng([norm.lat, norm.lon]);
        if (moveMap) {
          mapInstance.setView([norm.lat, norm.lon], zoomLevel || Math.max(mapInstance.getZoom(), 14), { animate: true });
        }
      }
    };

    const syncSavedMarkersOnMap = () => {
      if (!mapInstance || !savedLayerGroup || !window.L) return;
      savedLayerGroup.clearLayers();
      const spots = loadSpots();

      spots.forEach((spot, index) => {
        const norm = normalizeCoords(spot.lat, spot.lon);
        if (!norm) return;
        const savedIcon = window.L.divIcon({
          className: "lrf-leaflet-pin-icon lrf-leaflet-pin-icon--saved",
          html: `<span class="lrf-leaflet-saved-badge">${index + 1}</span>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -16],
        });
        const marker = window.L.marker([norm.lat, norm.lon], { icon: savedIcon, zIndexOffset: 600 }).addTo(savedLayerGroup);
        const popupHtml = `<strong>#${index + 1} ${escapeHtml(spot.name)}</strong>${spot.fish ? "<br/><span>" + escapeHtml(spot.fish) + "</span>" : ""}${spot.note ? "<br/><small>" + escapeHtml(spot.note) + "</small>" : ""}`;
        marker.bindPopup(popupHtml, { autoPan: false });
        marker._lrfSpotId = spot.id;
      });
    };

    const initRealMap = async (targetLat = null, targetLon = null, targetZoom = 13, moveActivePin = true) => {
      if (!leafletMount) return null;
      if (mapInstance) {
        mapInstance.invalidateSize({ animate: false });
        if (targetLat !== null && targetLon !== null && moveActivePin) {
          updateActiveCoordsUI(targetLat, targetLon, true, targetZoom);
        }
        return mapInstance;
      }
      if (mapInitPromise) {
        const existingMap = await mapInitPromise;
        if (existingMap && targetLat !== null && targetLon !== null && moveActivePin) {
          updateActiveCoordsUI(targetLat, targetLon, true, targetZoom);
        }
        return existingMap;
      }

      if (loadMapBtn) {
        loadMapBtn.disabled = true;
        const loadMapLabel = loadMapBtn.querySelector("span");
        if (loadMapLabel) loadMapLabel.textContent = "Harita Yükleniyor...";
        else loadMapBtn.textContent = "Harita Yükleniyor...";
      }
      setStatus("Uydu ve kıyı haritası yükleniyor...");

      mapInitPromise = (async () => {
        try {
          const L = await ensureLeafletLoaded();
          const startNorm = normalizeCoords(targetLat !== null ? targetLat : latInput ? latInput.value : 41.0422, targetLon !== null ? targetLon : lonInput ? lonInput.value : 29.0083) || { lat: 41.0422, lon: 29.0083 };

          if (mapFacade) {
            mapFacade.classList.add("is-hidden");
            mapFacade.hidden = true;
          }
          if (layerToggleBtn) layerToggleBtn.hidden = false;

          mapInstance = L.map(leafletMount, {
            center: [startNorm.lat, startNorm.lon],
            zoom: targetZoom,
            zoomControl: true,
            worldCopyJump: true,
            keyboard: false,
          });
          if (leafletMount) leafletMount.setAttribute("tabindex", "-1");

          satelliteLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
            maxZoom: 19,
            noWrap: true,
            attribution: "Uydu: Esri",
          });

          streetLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            noWrap: true,
            attribution: "&copy; OpenStreetMap",
          });

          satelliteLayer.addTo(mapInstance);
          isSatellite = true;

          savedLayerGroup = L.layerGroup().addTo(mapInstance);

          const activeIcon = L.divIcon({
            className: "lrf-leaflet-pin-icon lrf-leaflet-pin-icon--svg",
            html: '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="rgba(0,188,212,0.16)" stroke="#ffffff" stroke-width="2"/><circle cx="16" cy="16" r="11" fill="none" stroke="#00bcd4" stroke-width="1.4"/><line x1="16" y1="1.5" x2="16" y2="6.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><line x1="16" y1="25.5" x2="16" y2="30.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><line x1="1.5" y1="16" x2="6.5" y2="16" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><line x1="25.5" y1="16" x2="30.5" y2="16" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="16" r="4.8" fill="#ea580c" stroke="#ffffff" stroke-width="2"/></svg>',
            iconSize: [32, 32],
            iconAnchor: [16, 16],
          });

          activeMarker = L.marker([startNorm.lat, startNorm.lon], { icon: activeIcon, draggable: true, zIndexOffset: 200 }).addTo(mapInstance);

          activeMarker.on("dragend", () => {
            pinSelectionSeq += 1;
            const pos = activeMarker.getLatLng().wrap();
            updateActiveCoordsUI(pos.lat, pos.lng, false);
            setStatus("Pin yeni konuma taşındı. Mera adını ve notunu yazıp kaydedebilirsin.");
          });

          mapInstance.on("click", (e) => {
            pinSelectionSeq += 1;
            const pos = e.latlng.wrap();
            updateActiveCoordsUI(pos.lat, pos.lng, false);
            setStatus("Tıkladığın nokta tam olarak işaretlendi. İstersen pini sürükleyip kaydedebilirsin.");
            if (leafletMount && typeof leafletMount.blur === "function") leafletMount.blur();
          });

          leafletMount.addEventListener("keydown", (ev) => {
            if (document.activeElement !== leafletMount || !mapInstance) return;
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              pinSelectionSeq += 1;
              const center = mapInstance.getCenter().wrap();
              updateActiveCoordsUI(center.lat, center.lng, false);
              setStatus("Harita merkezi pinlendi. Mera adını ve notunu yazıp kaydedebilirsin.");
            }
          });

          // Konteyner boyutu değiştiğinde (mobil adres çubuğu, yön değişimi, sekme geçişi) haritayı anında yeniden kalibre et
          if ("ResizeObserver" in window) {
            let mapResizeRaf = null;
            const mapResizeObserver = new ResizeObserver(() => {
              if (!mapInstance) return;
              if (mapResizeRaf) window.cancelAnimationFrame(mapResizeRaf);
              mapResizeRaf = window.requestAnimationFrame(() => {
                mapResizeRaf = null;
                if (mapInstance) {
                  const centerBefore = mapInstance.getCenter();
                  mapInstance.invalidateSize({ animate: false });
                  mapInstance.setView(centerBefore, mapInstance.getZoom(), { animate: false });
                }
              });
            });
            mapResizeObserver.observe(leafletMount);
          }

          // CSS yerleşimi tamamlandıktan sonra tıklama koordinatlarını kesin hizala
          window.requestAnimationFrame(() => {
            if (mapInstance) mapInstance.invalidateSize({ animate: false });
          });
          window.setTimeout(() => {
            if (mapInstance) mapInstance.invalidateSize({ animate: false });
          }, 250);

          updateActiveCoordsUI(startNorm.lat, startNorm.lon, false);
          syncSavedMarkersOnMap();
          setStatus("Gerçek uydu haritası aktif! Yakınlaştırıp kıyıya veya denize tıkla, pinini bırak ve notunu kaydet.");
          return mapInstance;
        } catch {
          if (mapInstance) {
            try {
              mapInstance.remove();
            } catch {}
            mapInstance = null;
            activeMarker = null;
            savedLayerGroup = null;
            satelliteLayer = null;
            streetLayer = null;
          }
          if (mapFacade) {
            mapFacade.hidden = false;
            mapFacade.classList.remove("is-hidden");
          }
          if (layerToggleBtn) layerToggleBtn.hidden = true;
          if (loadMapBtn) {
            loadMapBtn.disabled = false;
            const loadMapLabel = loadMapBtn.querySelector("span");
            if (loadMapLabel) loadMapLabel.textContent = "Tekrar Dene";
            else loadMapBtn.textContent = "Tekrar Dene";
          }
          setStatus("Harita kütüphanesi yüklenemedi. İnternet bağlantını kontrol edip tekrar deneyebilirsin.", true);
          return null;
        } finally {
          mapInitPromise = null;
        }
      })();
      return mapInitPromise;
    };

    const updateSpotLimitUI = (count) => {
      if (spotCountBadge) {
        spotCountBadge.textContent = `Kayıtlı: ${count} Mera`;
      }
      const isEditing = Boolean(editIdInput && editIdInput.value);
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = isEditing ? "Değişiklikleri Kaydet" : "Merayı Cihazıma Kaydet";
      }
    };

    const activeDeleteTimers = new Set();
    let activeCenterTimer = null;
    let centerSpotSeq = 0;

    const clearAllDeleteTimers = () => {
      activeDeleteTimers.forEach((tid) => window.clearTimeout(tid));
      activeDeleteTimers.clear();
      if (activeCenterTimer !== null) {
        window.clearTimeout(activeCenterTimer);
        activeCenterTimer = null;
      }
    };

    const renderSpots = () => {
      if (!listEl) return;
      clearAllDeleteTimers();
      const spots = loadSpots();
      lrfClearNode(listEl);
      updateSpotLimitUI(spots.length);

      if (spots.length === 0) {
        const empty = document.createElement("p");
        empty.className = "lrf-tool-status";
        empty.textContent = "Henüz kayıtlı kişisel meran yok. Haritayı açıp dilediğin kıyı noktalarına pin bırakarak özel meralarını kaydedebilirsin.";
        listEl.appendChild(empty);
        syncSavedMarkersOnMap();
        if (typeof window.lrfRefreshSavedSpotSelects === "function") {
          window.lrfRefreshSavedSpotSelects();
        }
        return;
      }

      spots.forEach((spot, index) => {
        const card = document.createElement("article");
        card.className = "lrf-saved-spot-card";

        const top = document.createElement("div");
        top.className = "lrf-saved-spot-card__top";
        const title = document.createElement("h4");
        title.className = "lrf-saved-spot-card__title";
        title.textContent = `#${index + 1} ${spot.name}`;
        top.appendChild(title);

        const meta = document.createElement("p");
        meta.className = "lrf-saved-spot-card__meta";
        meta.textContent = `${Number(spot.lat).toFixed(5)}, ${Number(spot.lon).toFixed(5)}${spot.fish ? " • " + spot.fish : ""}`;

        const note = document.createElement("p");
        note.className = "lrf-saved-spot-card__note";
        note.textContent = spot.note || "Not eklenmedi.";

        const actions = document.createElement("div");
        actions.className = "lrf-saved-spot-card__actions";

        const centerSpotCleanly = async (openSavedPopup = false, focusAfter = null) => {
          pinSelectionSeq += 1;
          const mySeq = ++centerSpotSeq;
          if (activeCenterTimer !== null) {
            window.clearTimeout(activeCenterTimer);
            activeCenterTimer = null;
          }
          const isFirstLoad = !mapInstance;
          const map = await initRealMap(spot.lat, spot.lon, 16, !openSavedPopup);
          if (!map || mySeq !== centerSpotSeq) return;

          if (leafletMount) {
            leafletMount.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth", block: "center" });
          }

          activeCenterTimer = window.setTimeout(
            () => {
              activeCenterTimer = null;
              if (mySeq !== centerSpotSeq) return;
              const norm = normalizeCoords(spot.lat, spot.lon);
              if (!norm) return;
              map.invalidateSize({ animate: false });
              map.setView([norm.lat, norm.lon], 16, { animate: false });

              if (!openSavedPopup) {
                updateActiveCoordsUI(norm.lat, norm.lon, false);
              }

              if (openSavedPopup && savedLayerGroup) {
                savedLayerGroup.eachLayer((layer) => {
                  if (layer._lrfSpotId === spot.id) {
                    layer.openPopup();
                  }
                });
              }

              if (focusAfter && typeof focusAfter.focus === "function") {
                focusAfter.focus({ preventScroll: true });
              }
            },
            isFirstLoad ? 340 : 140,
          );
        };

        const showOnMapBtn = document.createElement("button");
        showOnMapBtn.type = "button";
        showOnMapBtn.className = "lrf-saved-spot-card__btn";
        showOnMapBtn.textContent = "Haritada Göster";
        showOnMapBtn.addEventListener("click", () => {
          centerSpotCleanly(true, null);
        });

        const mapLink = document.createElement("a");
        mapLink.className = "lrf-saved-spot-card__btn";
        mapLink.href = `https://www.google.com/maps?q=${encodeURIComponent(spot.lat + "," + spot.lon)}`;
        mapLink.target = "_blank";
        mapLink.rel = "noopener noreferrer";
        mapLink.textContent = "Google Haritalar";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "lrf-saved-spot-card__btn";
        editBtn.textContent = "Düzenle";
        editBtn.addEventListener("click", () => {
          if (editIdInput) editIdInput.value = spot.id;
          if (nameInput) nameInput.value = spot.name;
          if (fishInput) fishInput.value = spot.fish || "";
          if (noteInput) noteInput.value = spot.note || "";
          updateActiveCoordsUI(spot.lat, spot.lon, false);
          if (cancelEditBtn) cancelEditBtn.hidden = false;
          updateSpotLimitUI(loadSpots().length);
          centerSpotCleanly(false, nameInput);
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "lrf-saved-spot-card__btn lrf-saved-spot-card__btn--danger";
        delBtn.textContent = "Sil";
        let delConfirmTimer = null;
        delBtn.addEventListener("click", () => {
          if (delBtn.getAttribute("data-confirm") !== "true") {
            delBtn.setAttribute("data-confirm", "true");
            delBtn.textContent = "Emin misin?";
            setStatus(`"${spot.name}" kaydını silmek için 3 saniye içinde tekrar "Emin misin?" butonuna dokun.`);
            delConfirmTimer = window.setTimeout(() => {
              activeDeleteTimers.delete(delConfirmTimer);
              delBtn.removeAttribute("data-confirm");
              delBtn.textContent = "Sil";
            }, 3000);
            activeDeleteTimers.add(delConfirmTimer);
            return;
          }
          if (delConfirmTimer) {
            window.clearTimeout(delConfirmTimer);
            activeDeleteTimers.delete(delConfirmTimer);
          }
          const updated = loadSpots().filter((s) => s.id !== spot.id);
          if (!saveSpots(updated)) return;
          const wasEditingDeleted = Boolean(editIdInput && editIdInput.value === spot.id);
          renderSpots();
          if (wasEditingDeleted) {
            resetFormMode();
          }
          setStatus(`"${spot.name}" kaydı silindi.`);
        });

        const analyzeBtn = document.createElement("button");
        analyzeBtn.type = "button";
        analyzeBtn.className = "lrf-saved-spot-card__btn lrf-saved-spot-card__btn--analyze";
        analyzeBtn.textContent = "Hava & Takım Analizi";
        analyzeBtn.addEventListener("click", () => {
          const spotCoordVal = `${Number(spot.lat).toFixed(5)},${Number(spot.lon).toFixed(5)}`;
          const mainCitySel = document.getElementById("lrfCitySelect");
          if (mainCitySel) {
            mainCitySel.value = spotCoordVal;
            if (mainCitySel.value !== spotCoordVal) mainCitySel.value = "";
          }
          const quickSpotSel = document.getElementById("lrfCalcQuickSpot");
          if (quickSpotSel) {
            quickSpotSel.value = spotCoordVal;
            if (quickSpotSel.value !== spotCoordVal) quickSpotSel.value = "";
          }
          if (typeof window.lrfRunFullLocationSync === "function") {
            window.lrfRunFullLocationSync(Number(spot.lat), Number(spot.lon), spot.name);
          } else if (typeof window.lrfFetchSpotAnalysis === "function") {
            window.lrfFetchSpotAnalysis(Number(spot.lat).toFixed(4), Number(spot.lon).toFixed(4), spot.name);
          } else if (typeof window.lrfSyncCalculatorsFromSpot === "function") {
            window.lrfSyncCalculatorsFromSpot(Number(spot.lat), Number(spot.lon), spot.name, null);
          }
          const calcSection = document.getElementById("hizli-hesaplayicilar");
          if (calcSection) calcSection.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth", block: "start" });
        });

        actions.append(analyzeBtn, showOnMapBtn, mapLink, editBtn, delBtn);
        card.append(top, meta, note, actions);
        listEl.appendChild(card);
      });

      syncSavedMarkersOnMap();
      if (typeof window.lrfRefreshSavedSpotSelects === "function") {
        window.lrfRefreshSavedSpotSelects();
      }
    };

    const getBrowserLocationWithFallback = () =>
      new Promise((resolve, reject) => {
        if (!("geolocation" in navigator)) {
          reject({ code: -1, message: "Tarayıcınız konum özelliğini desteklemiyor." });
          return;
        }
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve(pos),
          (err) => {
            if (err && err.code === err.PERMISSION_DENIED) {
              reject(err);
              return;
            }
            // Yüksek hassasiyet zaman aşımına uğrarsa ağ/Wi-Fi konumuna otomatik düş
            navigator.geolocation.getCurrentPosition(
              (fallbackPos) => resolve(fallbackPos),
              (fallbackErr) => reject(fallbackErr),
              { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
            );
          },
          { enableHighAccuracy: true, timeout: 7000, maximumAge: 60000 },
        );
      });

    if (loadMapBtn) {
      loadMapBtn.addEventListener("click", () => {
        initRealMap();
      });
    }

    if (layerToggleBtn) {
      layerToggleBtn.addEventListener("click", () => {
        if (!mapInstance || !satelliteLayer || !streetLayer) return;
        if (isSatellite) {
          mapInstance.removeLayer(satelliteLayer);
          streetLayer.addTo(mapInstance);
          isSatellite = false;
          layerToggleBtn.textContent = "Uydu Görünümüne Geç";
          layerToggleBtn.setAttribute("aria-pressed", "false");
        } else {
          mapInstance.removeLayer(streetLayer);
          satelliteLayer.addTo(mapInstance);
          isSatellite = true;
          layerToggleBtn.textContent = "Harita Görünümüne Geç";
          layerToggleBtn.setAttribute("aria-pressed", "true");
        }
      });
    }

    if (regionPreset) {
      regionPreset.addEventListener("change", async () => {
        if (!regionPreset.value) return;
        const [latStr, lonStr] = regionPreset.value.split(",");
        const lat = Number(latStr);
        const lon = Number(lonStr);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
        const myPinSeq = ++pinSelectionSeq;
        const selectedOption = regionPreset.options[regionPreset.selectedIndex];
        const label = selectedOption ? selectedOption.textContent : "Seçili kıyı";
        const map = await initRealMap(lat, lon, 12);
        if (map && myPinSeq === pinSelectionSeq) {
          setStatus(`${label} bölgesine odaklanıldı.`);
        }
      });
    }

    if (gpsBtn) {
      gpsBtn.addEventListener("click", async () => {
        if (!window.isSecureContext && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
          setStatus("Tarayıcı güvenliği gereği GPS konumu yalnızca HTTPS (canlı site) veya localhost üzerinden çalışır; yerel dosyada (file://) tarayıcı konumu engeller.", true);
          return;
        }

        const myPinSeq = ++pinSelectionSeq;
        gpsBtn.disabled = true;
        setStatus("Tarayıcıdan mevcut konumunuz alınıyor...");

        try {
          const pos = await getBrowserLocationWithFallback();
          if (myPinSeq !== pinSelectionSeq) return;
          const { latitude, longitude, accuracy } = pos.coords;
          const map = await initRealMap(latitude, longitude, 16);
          if (myPinSeq !== pinSelectionSeq) return;
          updateActiveCoordsUI(latitude, longitude, Boolean(map), 16);

          const accText = accuracy ? ` (±${Math.round(accuracy)} m)` : "";
          if (map && window.L) {
            if (userAccuracyCircle) {
              map.removeLayer(userAccuracyCircle);
            }
            userAccuracyCircle = window.L.circle([latitude, longitude], {
              radius: Math.min(Math.max(accuracy || 25, 15), 250),
              color: "#0077b6",
              fillColor: "#00bcd4",
              fillOpacity: 0.18,
              weight: 1.5,
            }).addTo(map);
            setStatus(`Mevcut konumunuz haritaya pinlendi${accText}. Mera adını yazıp hemen kaydedebilirsiniz.`);
          } else {
            setStatus(`Konumunuz alındı${accText} ve form alanlarına dolduruldu ancak harita kütüphanesi yüklenemedi.`, true);
          }
        } catch (err) {
          if (myPinSeq !== pinSelectionSeq) return;
          if (err && err.code === 1) {
            setStatus("Konum izni reddedildi. Tarayıcı adres çubuğundan konum izni verebilir veya haritaya tıklayarak manuel pin bırakabilirsiniz.", true);
          } else {
            setStatus("Mevcut konum alınamadı. Cihaz konum servisinin açık olduğundan emin olun veya haritadan manuel pin seçin.", true);
          }
        } finally {
          gpsBtn.disabled = false;
        }
      });
    }

    if (latInput && lonInput) {
      const syncManualCoords = () => {
        pinSelectionSeq += 1;
        updateActiveCoordsUI(latInput.value, lonInput.value, true);
      };
      latInput.addEventListener("change", syncManualCoords);
      lonInput.addEventListener("change", syncManualCoords);
    }

    const resetFormMode = () => {
      if (spotForm) spotForm.reset();
      if (editIdInput) editIdInput.value = "";
      if (cancelEditBtn) cancelEditBtn.hidden = true;
      if (activeMarker) {
        const pos = activeMarker.getLatLng().wrap();
        updateActiveCoordsUI(pos.lat, pos.lng, false);
      } else {
        updateActiveCoordsUI(41.0422, 29.0083, false);
      }
      updateSpotLimitUI(loadSpots().length);
    };

    if (cancelEditBtn) {
      cancelEditBtn.addEventListener("click", resetFormMode);
    }

    if (spotForm) {
      spotForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = nameInput ? nameInput.value.trim() : "";
        const norm = normalizeCoords(latInput ? latInput.value : NaN, lonInput ? lonInput.value : NaN);
        if (!name || !norm) {
          setStatus("Lütfen geçerli bir mera adı ve koordinat girin.", true);
          return;
        }

        const spots = loadSpots();
        const editId = editIdInput ? editIdInput.value : "";
        const idx = editId ? spots.findIndex((s) => s.id === editId) : -1;

        const entry = {
          id: editId || (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`),
          name,
          fish: fishInput ? fishInput.value.trim() : "",
          lat: Number(norm.lat.toFixed(5)),
          lon: Number(norm.lon.toFixed(5)),
          note: noteInput ? noteInput.value.trim() : "",
        };

        if (idx >= 0) {
          spots[idx] = entry;
        } else {
          spots.unshift(entry);
        }

        if (!saveSpots(spots)) return;
        renderSpots();
        resetFormMode();
        setStatus(`"${entry.name}" yalnızca senin cihazına kaydedildi (Toplam ${spots.length} mera).`);
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const spots = loadSpots();
        if (!spots.length) {
          setStatus("Dışa aktarılacak kayıtlı mera bulunamadı.", true);
          return;
        }
        const data = JSON.stringify(spots, null, 2);
        try {
          const blob = new Blob([data], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "lrfrehberi-meralarim-yedek.json";
          a.style.display = "none";
          document.body.appendChild(a);
          a.click();
          a.remove();
          window.setTimeout(() => URL.revokeObjectURL(url), 4000);
          setStatus(`${spots.length} mera yedeği JSON olarak indirildi.`);
        } catch {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard
              .writeText(data)
              .then(() => setStatus("Tarayıcı dosya indirmeyi desteklemiyor; JSON yedeği panoya kopyalandı."))
              .catch(() => setStatus("Bu tarayıcıda dosya indirme desteklenmiyor.", true));
          } else {
            setStatus("Bu tarayıcıda dosya indirme desteklenmiyor.", true);
          }
        }
      });
    }

    if (importInput) {
      importInput.addEventListener("change", () => {
        const file = importInput.files && importInput.files[0];
        if (!file) return;
        if (file.size > 2 * 1024 * 1024) {
          setStatus("Yedek dosyası çok büyük (maksimum 2 MB desteklenir).", true);
          importInput.value = "";
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (!Array.isArray(parsed)) {
              setStatus("Yedek dosyası geçerli bir mera listesi formatında değil.", true);
              importInput.value = "";
              return;
            }
            const isValidCoordInRange = (v, min, max) => {
              if (v === null || v === undefined || String(v).trim() === "") return false;
              const n = Number(v);
              return Number.isFinite(n) && n >= min && n <= max;
            };
            const valid = parsed.filter((s) => s && String(s.name || "").trim() && isValidCoordInRange(s.lat, -90, 90) && isValidCoordInRange(s.lon, -180, 180));
            if (!valid.length) {
              setStatus("Yedek dosyasında geçerli mera kaydı bulunamadı.", true);
              importInput.value = "";
              return;
            }
            const existing = loadSpots();
            const seenKeys = new Set(existing.map((s) => `${String(s.name).trim().toLowerCase()}|${Number(s.lat).toFixed(4)}|${Number(s.lon).toFixed(4)}`));
            const seenIds = new Set(existing.map((s) => String(s.id)));
            let addedCount = 0;
            let skippedByLimit = 0;
            const merged = [...existing];
            const MAX_IMPORT_SPOTS = 500;
            valid.forEach((s) => {
              const norm = normalizeCoords(s.lat, s.lon);
              if (!norm) return;
              const cleanName = String(s.name).trim().slice(0, 80);
              const key = `${cleanName.toLowerCase()}|${norm.lat.toFixed(4)}|${norm.lon.toFixed(4)}`;
              if (!seenKeys.has(key)) {
                if (merged.length >= MAX_IMPORT_SPOTS) {
                  skippedByLimit += 1;
                  return;
                }
                seenKeys.add(key);
                let nextId = s.id ? String(s.id).slice(0, 64) : `${Date.now()}_${addedCount}`;
                if (seenIds.has(nextId)) {
                  nextId = `${Date.now()}_${addedCount}_${Math.random().toString(36).slice(2, 6)}`;
                }
                seenIds.add(nextId);
                merged.push({
                  id: nextId,
                  name: cleanName,
                  fish: s.fish ? String(s.fish).trim().slice(0, 80) : "",
                  lat: Number(norm.lat.toFixed(5)),
                  lon: Number(norm.lon.toFixed(5)),
                  note: s.note ? String(s.note).trim().slice(0, 300) : "",
                });
                addedCount += 1;
              }
            });
            if (!saveSpots(merged)) {
              importInput.value = "";
              return;
            }
            renderSpots();
            resetFormMode();
            const limitNote = skippedByLimit > 0 ? ` (${MAX_IMPORT_SPOTS} mera sınırı nedeniyle ${skippedByLimit} kayıt atlandı.)` : "";
            setStatus(
              addedCount > 0
                ? `${addedCount} yeni mera mevcut listenle birleştirilerek yüklendi (Toplam ${merged.length} mera).${limitNote}`
                : skippedByLimit > 0
                  ? `${MAX_IMPORT_SPOTS} mera sınırına ulaşıldığı için ${skippedByLimit} yeni kayıt eklenemedi.`
                  : "Yedekteki tüm meralar zaten listende mevcut.",
            );
          } catch {
            setStatus("Geçersiz JSON yedek dosyası.", true);
          }
          importInput.value = "";
        };
        reader.onerror = () => {
          setStatus("Yedek dosyası okunamadı. Lütfen dosyayı kontrol edip tekrar deneyin.", true);
          importInput.value = "";
        };
        reader.readAsText(file);
      });
    }

    if (listEl) renderSpots();

    /* ── HESAPLAYICI 1: MİSİNA + LİDER + KLİPS UYUMU ── */
    const peSelect = document.getElementById("lrfCalcPe");
    const terrainSelect = document.getElementById("lrfCalcTerrain");
    const rigCalcResultBox = document.getElementById("lrfRigCalcResult");
    const resLeader = document.getElementById("lrfResLeader");
    const resClip = document.getElementById("lrfResClip");
    const resKnot = document.getElementById("lrfResKnot");
    const resDrag = document.getElementById("lrfResDrag");

    let resLeaderLen = document.getElementById("lrfResLeaderLen");
    if (!resLeaderLen && rigCalcResultBox) {
      const lenRow = document.createElement("div");
      lenRow.className = "lrf-calc-result__row";
      const lenLabel = document.createElement("span");
      lenLabel.textContent = "Önerilen Lider Boyu:";
      resLeaderLen = document.createElement("strong");
      resLeaderLen.id = "lrfResLeaderLen";
      lenRow.append(lenLabel, resLeaderLen);
      const leaderRow = resLeader ? resLeader.closest(".lrf-calc-result__row") : null;
      if (leaderRow && leaderRow.nextSibling) {
        rigCalcResultBox.insertBefore(lenRow, leaderRow.nextSibling);
      } else {
        rigCalcResultBox.appendChild(lenRow);
      }
    }

    // misina-ve-lider.html (PE_META & FC_KG_TABLE & KNOT_META) ile kalibreli tek fizik tablosu
    const RIG_TABLE = {
      0.2: { baseLeader: 0.14, clip: "#000 (2–3 kg)", clipKg: 2.5, knot: "Albright / Mahin Düğümü", knotEff: 0.78, breakKg: 2.0 },
      0.3: { baseLeader: 0.16, clip: "#00 (3–5 kg)", clipKg: 4.5, knot: "FG veya Mahin Düğümü", knotEff: 0.85, breakKg: 2.8 },
      0.4: { baseLeader: 0.18, clip: "#00 – #0 (4–6 kg)", clipKg: 5.5, knot: "FG Düğümü", knotEff: 0.90, breakKg: 3.8 },
      0.6: { baseLeader: 0.22, clip: "#0 (6–8 kg)", clipKg: 7.0, knot: "FG Düğümü", knotEff: 0.90, breakKg: 5.2 },
      0.8: { baseLeader: 0.25, clip: "#0 – #1 (8–10 kg)", clipKg: 9.0, knot: "FG Düğümü", knotEff: 0.90, breakKg: 6.8 },
    };

    const FC_BREAK_POINTS = [
      [0.12, 1.1],
      [0.14, 1.5],
      [0.16, 1.9],
      [0.18, 2.4],
      [0.20, 3.0],
      [0.22, 3.6],
      [0.24, 4.3],
      [0.26, 5.0],
      [0.28, 5.8],
      [0.30, 6.6],
    ];

    const getFcBreakKg = (mm) => {
      if (mm <= FC_BREAK_POINTS[0][0]) return FC_BREAK_POINTS[0][1];
      for (let i = 1; i < FC_BREAK_POINTS.length; i += 1) {
        const [x0, y0] = FC_BREAK_POINTS[i - 1];
        const [x1, y1] = FC_BREAK_POINTS[i];
        if (mm <= x1) {
          const t = (mm - x0) / (x1 - x0);
          return Number((y0 + (y1 - y0) * t).toFixed(2));
        }
      }
      return FC_BREAK_POINTS[FC_BREAK_POINTS.length - 1][1];
    };

    const DRAG_PROFILES = {
      finesse: { pctMin: 22, pctMax: 28, pinPct: 25, shortLabel: "Hassas (%25)", color: "#0097a7" },
      balanced: { pctMin: 27, pctMax: 33, pinPct: 30, shortLabel: "İdeal (%30)", color: "#0d9488" },
      rocky: { pctMin: 33, pctMax: 40, pinPct: 36, shortLabel: "Sert Mera (%36)", color: "#ea580c" },
    };

    const LEADER_LENGTH_TABLE = {
      finesse: "60 – 80 cm",
      balanced: "75 – 95 cm",
      rocky: "95 – 120 cm",
    };

    const updateRigCalc = () => {
      if (!peSelect || !terrainSelect) return;
      const cfg = RIG_TABLE[peSelect.value] || RIG_TABLE["0.3"];
      const dragCfg = DRAG_PROFILES[terrainSelect.value] || DRAG_PROFILES.balanced;
      const offset = terrainSelect.value === "finesse" ? -0.02 : terrainSelect.value === "rocky" ? 0.02 : 0;
      let rawMin = Math.max(0.12, cfg.baseLeader + offset);
      let rawMax = Math.max(0.14, cfg.baseLeader + offset + 0.02);
      if (peSelect.value === "0.2" && terrainSelect.value === "rocky") {
        // PE #0.2 ana ip çekerini (2.0 kg) aşmamak için lider tavanını 0.15–0.16 mm ile sınırla
        rawMin = 0.15;
        rawMax = 0.16;
      }
      const lMin = rawMin.toFixed(2);
      const lMax = rawMax.toFixed(2);

      // Zayıf Halka (System Limit) = min(PE, FC Lider, Düğüm Verimi × min(PE, FC), Klips)
      const avgLeaderMm = (Number(lMin) + Number(lMax)) / 2;
      const fcBreakKg = getFcBreakKg(avgLeaderMm);
      const knotBreakKg = Number((Math.min(cfg.breakKg, fcBreakKg) * cfg.knotEff).toFixed(2));
      const systemLimitKg = Number(Math.min(cfg.breakKg, fcBreakKg, knotBreakKg, cfg.clipKg).toFixed(2));

      const dragMinRaw = (systemLimitKg * dragCfg.pctMin) / 100;
      const dragMaxRaw = (systemLimitKg * dragCfg.pctMax) / 100;
      const dragMinKg = dragMinRaw.toFixed(2);
      const dragMaxKg = dragMaxRaw.toFixed(2);
      const dragMinGr = Math.round((dragMinRaw * 1000) / 10) * 10;
      const dragMaxGr = Math.round((dragMaxRaw * 1000) / 10) * 10;
      const dragText = `~${dragMinKg} – ${dragMaxKg} kg (${dragMinGr}–${dragMaxGr} gr • zayıf halkanın %${dragCfg.pinPct}'i)`;

      if (resLeader) resLeader.textContent = `${lMin} mm – ${lMax} mm (~${fcBreakKg.toFixed(1)} kg)`;
      if (resLeaderLen) resLeaderLen.textContent = LEADER_LENGTH_TABLE[terrainSelect.value] || LEADER_LENGTH_TABLE.balanced;
      if (resClip) resClip.textContent = cfg.clip;
      if (resKnot) resKnot.textContent = `${cfg.knot} (%${Math.round(cfg.knotEff * 100)} verim)`;
      if (resDrag) resDrag.textContent = dragText;

      drawRigChainCanvas({
        peVal: Number(peSelect.value) || 0.3,
        lMin: Number(lMin),
        lMax: Number(lMax),
        leaderLen: LEADER_LENGTH_TABLE[terrainSelect.value] || LEADER_LENGTH_TABLE.balanced,
        clip: cfg.clip,
        knot: cfg.knot,
        knotEffPct: Math.round(cfg.knotEff * 100),
        dragRange: `~${dragMinKg}–${dragMaxKg} kg`,
        breakKg: systemLimitKg,
        peBreakKg: cfg.breakKg,
        fcBreakKg,
        dragCfg,
        terrain: terrainSelect.value,
      });
    };

    let lrfLastRigState = null;
    let lrfRigRafId = 0;
    let lrfRigLastTs = 0;
    let lrfRigTimeAcc = 0;
    let lrfRigCurrentPinPct = 30;
    let lrfRigPullActive = false;
    let lrfRigPullProgress = 0;
    let lrfRigVisible = true;
    const lrfRigReduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const rigPullBtn = document.getElementById("lrfRigPullBtn");

    const drawRigTelemetryFrame = (dt) => {
      const state = lrfLastRigState;
      const canvas = document.getElementById("lrfRigCanvas");
      if (!state || !canvas) return;

      const stage = canvas.parentElement;
      const cssW = Math.max(240, (stage ? stage.clientWidth : canvas.clientWidth) || 320);
      const cssH = Math.max(170, (stage ? stage.clientHeight : canvas.clientHeight) || 206);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dCfg = state.dragCfg || DRAG_PROFILES.balanced;
      const targetPin = dCfg.pinPct;

      lrfRigTimeAcc += dt;
      lrfRigCurrentPinPct += (targetPin - lrfRigCurrentPinPct) * Math.min(1, dt * 10);

      if (lrfRigPullActive && !lrfRigReduceMotion) {
        lrfRigPullProgress += dt * 0.72;
        if (lrfRigPullProgress >= 1.45) {
          lrfRigPullProgress = 0;
          lrfRigPullActive = false;
        }
      }

      // Canlı gerilim oranı (0..1 sistem limitine göre): normalde kalama bandında nefes alır, testte kalama eşiğini zorlar
      const idleBreath = lrfRigReduceMotion ? 0 : Math.sin(lrfRigTimeAcc * 2.5) * 0.025;
      const dragNorm = lrfRigCurrentPinPct / 100;
      let surgeNorm = dragNorm + idleBreath;
      let dragEngaged = false;
      if (lrfRigPullActive) {
        const ramp = lrfRigPullProgress <= 0.75 ? lrfRigPullProgress / 0.75 : 1 - (lrfRigPullProgress - 0.75) / 0.7;
        const eased = Math.max(0, Math.min(1, Math.sin(ramp * Math.PI * 0.5)));
        surgeNorm = Math.min(0.92, dragNorm * 0.55 + eased * (Math.max(dragNorm + 0.16, 0.52)));
        dragEngaged = surgeNorm >= dragNorm * 0.96;
      }
      const liveKg = state.breakKg * surgeNorm;
      const isBalanced = state.fcBreakKg < state.peBreakKg;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      const isCompact = cssW < 360;
      const padL = isCompact ? 12 : 16;
      const padR = isCompact ? 12 : 16;
      const usableW = cssW - padL - padR;

      // 1. Koyu okyanus telemetri arka planı
      const bg = ctx.createLinearGradient(0, 0, 0, cssH);
      bg.addColorStop(0, "#071824");
      bg.addColorStop(0.55, "#0b2436");
      bg.addColorStop(1, "#071724");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssW, cssH);

      // İnce telemetri grid çizgileri
      ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
      ctx.lineWidth = 1;
      for (let g = 1; g <= 3; g += 1) {
        const gx = padL + usableW * (g / 4);
        ctx.beginPath();
        ctx.setLineDash([3, 5]);
        ctx.moveTo(gx, 34);
        ctx.lineTo(gx, cssH - 54);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // 2. Üst HUD rozetleri (Sol: Sistem Limiti / Canlı Yük, Sağ: Denge Durumu)
      const hudText = lrfRigPullActive
        ? `CANLI YÜK: ${liveKg.toFixed(2)} kg${dragEngaged ? " • KALAMA AKTİF" : ""}`
        : `LİMİT: ${state.breakKg.toFixed(2)} kg • KALAMA: ${state.dragRange}`;
      ctx.font = isCompact ? "700 8.5px Inter, system-ui, sans-serif" : "700 9.5px Inter, system-ui, sans-serif";
      const hudW = Math.min(usableW * (isCompact ? 0.64 : 0.62), ctx.measureText(hudText).width + 16);
      ctx.fillStyle = lrfRigPullActive && dragEngaged ? "rgba(13, 148, 136, 0.28)" : "rgba(7, 24, 36, 0.82)";
      ctx.strokeStyle = lrfRigPullActive && dragEngaged ? "rgba(45, 212, 191, 0.65)" : "rgba(56, 189, 248, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") (typeof ctx.roundRect==="function"?ctx.roundRect(padL,8,hudW,20,6):ctx.rect(padL,8,hudW,20));
      else ctx.rect(padL, 8, hudW, 20);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = lrfRigPullActive && dragEngaged ? "#5eead4" : "#e0f2fe";
      ctx.textAlign = "left";
      ctx.fillText(hudText, padL + 8, 21, hudW - 14);

      const balText = isBalanced ? "✓ İP KORUMALI" : "⚠ LİDER GÜÇLÜ";
      const balW = ctx.measureText(balText).width + 14;
      const balX = cssW - padR - balW;
      ctx.fillStyle = isBalanced ? "rgba(16, 185, 129, 0.16)" : "rgba(245, 158, 11, 0.18)";
      ctx.strokeStyle = isBalanced ? "rgba(52, 211, 153, 0.45)" : "rgba(251, 191, 36, 0.5)";
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") (typeof ctx.roundRect==="function"?ctx.roundRect(balX,8,balW,20,6):ctx.rect(balX,8,balW,20));
      else ctx.rect(balX, 8, balW, 20);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isBalanced ? "#6ee7b7" : "#fcd34d";
      ctx.textAlign = "center";
      ctx.fillText(balText, balX + balW / 2, 21);

      // 3. Takım Zinciri: PE Örgü -> Düğüm -> FC Lider -> Mikro Klips
      const chainY = isCompact ? 82 : 88;
      const vibY = lrfRigPullActive && !lrfRigReduceMotion ? Math.sin(lrfRigTimeAcc * 42) * 1.4 : 0;
      const leaderRatio = state.terrain === "rocky" ? 0.43 : state.terrain === "finesse" ? 0.34 : 0.39;
      const xStart = padL;
      const xKnot = xStart + usableW * (isCompact ? 0.33 : 0.36);
      const xClip = Math.min(cssW - padR - (isCompact ? 30 : 28), xKnot + usableW * leaderRatio);

      // Üst segment etiketleri
      ctx.font = isCompact ? "700 8.5px Inter, system-ui, sans-serif" : "700 9.5px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#22d3ee";
      const peLabel = isCompact ? `PE #${state.peVal} (${state.peBreakKg.toFixed(1)}kg)` : `PE #${state.peVal} Örgü (${state.peBreakKg.toFixed(1)} kg)`;
      ctx.fillText(peLabel, (xStart + xKnot) / 2, chainY - 19, Math.max(46, xKnot - xStart - 8));

      ctx.fillStyle = "#38bdf8";
      const fcLabel = isCompact
        ? `FC ${state.lMin.toFixed(2)}–${state.lMax.toFixed(2)}`
        : `FC Lider ${state.lMin.toFixed(2)}–${state.lMax.toFixed(2)} mm (${state.fcBreakKg.toFixed(1)} kg)`;
      ctx.fillText(fcLabel, (xKnot + xClip) / 2, chainY - 19, Math.max(66, xClip - xKnot - 8));

      // 3a. PE Örgü ip (glow + akan örgü dokusu)
      const peThick = Math.max(2.0, Math.min(4.8, 1.6 + state.peVal * 3.8));
      ctx.save();
      ctx.shadowColor = "rgba(34, 211, 238, 0.55)";
      ctx.shadowBlur = lrfRigPullActive ? 10 : 5;
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = peThick;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(xStart, chainY);
      ctx.quadraticCurveTo((xStart + xKnot) / 2, chainY + vibY, xKnot - 8, chainY);
      ctx.stroke();
      ctx.restore();

      // Akan örgü çizgileri
      ctx.strokeStyle = "rgba(7, 24, 36, 0.45)";
      ctx.lineWidth = 1.1;
      ctx.setLineDash([3, 4]);
      ctx.lineDashOffset = lrfRigReduceMotion ? 0 : -(lrfRigTimeAcc * (lrfRigPullActive ? 36 : 10));
      ctx.beginPath();
      ctx.moveTo(xStart + 2, chainY);
      ctx.lineTo(xKnot - 9, chainY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineDashOffset = 0;

      // 3b. Düğüm kapsülü (FG / Mahin / Albright) + gerilim nabzı
      const pulseR = lrfRigPullActive && !lrfRigReduceMotion ? 9 + Math.sin(lrfRigTimeAcc * 18) * 3.5 : 0;
      if (pulseR > 0) {
        ctx.beginPath();
        ctx.arc(xKnot, chainY, pulseR + 4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(251, 146, 60, 0.24)";
        ctx.fill();
      }
      ctx.save();
      ctx.shadowColor = "rgba(251, 146, 60, 0.65)";
      ctx.shadowBlur = lrfRigPullActive ? 12 : 6;
      ctx.fillStyle = "#fb923c";
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") (typeof ctx.roundRect==="function"?ctx.roundRect(xKnot - 9,chainY - 5,18,10,5):ctx.rect(xKnot - 9,chainY - 5,18,10));
      else ctx.rect(xKnot - 9, chainY - 5, 18, 10);
      ctx.fill();
      ctx.strokeStyle = "#fef3c7";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#fdba74";
      ctx.font = isCompact ? "700 8.2px Inter, system-ui, sans-serif" : "700 9px Inter, system-ui, sans-serif";
      ctx.textAlign = isCompact ? "left" : "center";
      const knotShort = `${state.knot.replace(" Düğümü", "").replace(" veya ", "/")} (%${state.knotEffPct || 85})`;
      ctx.fillText(knotShort, isCompact ? padL : xKnot, chainY + 19, isCompact ? Math.max(72, xKnot - padL + 30) : undefined);

      // 3c. Florokarbon Lider (parlak buz mavisi + iç cam parıltısı)
      const avgLeader = (state.lMin + state.lMax) / 2;
      const fcThick = Math.max(2.0, Math.min(5.0, 1.3 + avgLeader * 13));
      ctx.save();
      ctx.shadowColor = "rgba(56, 189, 248, 0.45)";
      ctx.shadowBlur = lrfRigPullActive ? 9 : 4;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = fcThick;
      ctx.beginPath();
      ctx.moveTo(xKnot + 9, chainY);
      ctx.quadraticCurveTo((xKnot + xClip) / 2, chainY - vibY, xClip - 2, chainY);
      ctx.stroke();
      ctx.restore();

      // Lider boyu etiketi
      ctx.fillStyle = "#94a3b8";
      ctx.font = isCompact ? "600 8.2px Inter, system-ui, sans-serif" : "600 9px Inter, system-ui, sans-serif";
      ctx.textAlign = isCompact ? "right" : "center";
      const leaderLenX = isCompact ? xClip + 8 : (xKnot + xClip) / 2;
      ctx.fillText(state.leaderLen, leaderLenX, chainY + 19, isCompact ? Math.max(64, xClip - xKnot + 12) : undefined);

      // Gerilim testi enerji akış noktası (PE -> Klips)
      if (lrfRigPullActive && !lrfRigReduceMotion) {
        const waveT = (lrfRigTimeAcc * 1.8) % 1;
        const wx = xStart + (xClip - xStart) * waveT;
        const wg = ctx.createRadialGradient(wx, chainY, 1, wx, chainY, 10);
        wg.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        wg.addColorStop(0.5, "rgba(34, 211, 238, 0.55)");
        wg.addColorStop(1, "rgba(34, 211, 238, 0)");
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.arc(wx, chainY, 10, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3d. Mikro Klips (metalik gümüş)
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(xClip - 2, chainY);
      ctx.lineTo(xClip + 8, chainY - 5);
      ctx.arc(xClip + 14, chainY, 5.5, -Math.PI * 0.65, Math.PI * 0.65, false);
      ctx.lineTo(xClip + 4, chainY + 4);
      ctx.stroke();

      const clipShort = (state.clip || "#00").split(" ")[0];
      ctx.fillStyle = "#e2e8f0";
      ctx.font = isCompact ? "700 8.5px Inter, system-ui, sans-serif" : "700 9.5px Inter, system-ui, sans-serif";
      ctx.textAlign = isCompact ? "right" : "center";
      ctx.fillText(`Klips ${clipShort}`, isCompact ? cssW - padR : xClip + 10, chainY - 19);

      // 4. Alt Bölüm: Dinamik Kalama Güvenlik Bandı (Telemetri Barı)
      const barY = cssH - 42;
      const barW = usableW;
      const barH = 11;

      ctx.fillStyle = "#cbd5e1";
      ctx.font = isCompact ? "700 8.5px Inter, system-ui, sans-serif" : "700 9.5px Inter, system-ui, sans-serif";
      ctx.textAlign = "left";
      const dragTitle = isCompact ? `Kalama (%${dCfg.pinPct})` : `Kalama Bandı (%${dCfg.pinPct} Zayıf Halka)`;
      ctx.fillText(dragTitle, padL, barY - 8, usableW * 0.48);

      ctx.fillStyle = "#5eead4";
      ctx.textAlign = "right";
      const dragValText = isCompact
        ? `${state.dragRange} (Limit ${state.breakKg.toFixed(2)})`
        : `${state.dragRange} / Limit ~${state.breakKg.toFixed(2)} kg`;
      ctx.fillText(dragValText, cssW - padR, barY - 8, usableW * 0.52);

      // Güvenlik bölgeleri: Güvenli (%0-44), Dikkat (%44-72), Kopma Riski (%72-100)
      const r = 5.5;
      ctx.save();
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") (typeof ctx.roundRect==="function"?ctx.roundRect(padL,barY,barW,barH,r):ctx.rect(padL,barY,barW,barH));
      else ctx.rect(padL, barY, barW, barH);
      ctx.clip();

      ctx.fillStyle = "rgba(45, 212, 191, 0.22)";
      ctx.fillRect(padL, barY, barW * 0.44, barH);
      ctx.fillStyle = "rgba(251, 191, 36, 0.24)";
      ctx.fillRect(padL + barW * 0.44, barY, barW * 0.28, barH);
      ctx.fillStyle = "rgba(248, 113, 113, 0.28)";
      ctx.fillRect(padL + barW * 0.72, barY, barW * 0.28, barH);

      // Aktif önerilen kalama penceresi
      const bandHalf = (dCfg.pctMax - dCfg.pctMin) / 2;
      const bandStart = Math.max(0, (lrfRigCurrentPinPct - bandHalf) / 100);
      const bandLen = Math.min(1 - bandStart, (bandHalf * 2) / 100);
      ctx.fillStyle = "#14b8a6";
      ctx.fillRect(padL + barW * bandStart, barY, barW * bandLen, barH);

      // Gerilim testinde canlı yük dolum barı
      if (lrfRigPullActive) {
        const loadFillW = barW * Math.min(1, surgeNorm);
        ctx.fillStyle = dragEngaged ? "rgba(94, 234, 212, 0.78)" : "rgba(56, 189, 248, 0.65)";
        ctx.fillRect(padL, barY, loadFillW, barH);
      }
      ctx.restore();

      // Bar kenarlığı
      ctx.strokeStyle = "rgba(148, 163, 184, 0.26)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") (typeof ctx.roundRect==="function"?ctx.roundRect(padL,barY,barW,barH,r):ctx.rect(padL,barY,barW,barH));
      else ctx.rect(padL, barY, barW, barH);
      ctx.stroke();

      // Dinamik işaretçi pini
      const activePct = lrfRigPullActive ? surgeNorm * 100 : lrfRigCurrentPinPct;
      const pinX = padL + barW * Math.min(0.98, Math.max(0.02, activePct / 100));
      ctx.save();
      ctx.shadowColor = lrfRigPullActive ? "rgba(94, 234, 212, 0.85)" : "rgba(34, 211, 238, 0.65)";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(pinX, barY + barH / 2, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#071824";
      ctx.fill();
      ctx.strokeStyle = lrfRigPullActive && dragEngaged ? "#5eead4" : "#22d3ee";
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();

      // Alt skala etiketleri
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 8.5px Inter, system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("0 kg", padL, barY + barH + 14);

      const clampedLabelX = Math.max(padL + 48, Math.min(cssW - padR - 74, pinX));
      ctx.textAlign = "center";
      ctx.fillStyle = lrfRigPullActive && dragEngaged ? "#5eead4" : "#38bdf8";
      ctx.font = "700 8.5px Inter, system-ui, sans-serif";
      ctx.fillText(lrfRigPullActive ? `${liveKg.toFixed(2)} kg` : dCfg.shortLabel, clampedLabelX, barY + barH + 14);

      ctx.textAlign = "right";
      ctx.fillStyle = "#fca5a5";
      ctx.font = "600 8.5px Inter, system-ui, sans-serif";
      ctx.fillText(`~${state.breakKg.toFixed(2)} kg Zayıf Halka`, cssW - padR, barY + barH + 14);
    };

    const tickRigLoop = (ts) => {
      if (!lrfRigVisible || lrfRigReduceMotion) {
        lrfRigRafId = 0;
        return;
      }
      const dt = lrfRigLastTs ? Math.min(0.05, (ts - lrfRigLastTs) / 1000) : 0.016;
      lrfRigLastTs = ts;
      drawRigTelemetryFrame(dt);
      lrfRigRafId = requestAnimationFrame(tickRigLoop);
    };

    const startRigLoop = () => {
      if (lrfRigReduceMotion) {
        drawRigTelemetryFrame(0.016);
        return;
      }
      if (!lrfRigRafId && lrfRigVisible) {
        lrfRigLastTs = 0;
        lrfRigRafId = requestAnimationFrame(tickRigLoop);
      }
    };

    const stopRigLoop = () => {
      if (lrfRigRafId) {
        cancelAnimationFrame(lrfRigRafId);
        lrfRigRafId = 0;
      }
    };

    const drawRigChainCanvas = (state, immediate = false) => {
      const canvas = document.getElementById("lrfRigCanvas");
      if (!canvas) return;
      lrfLastRigState = state;

      const badgeEl = document.getElementById("lrfRigVizBadge");
      if (badgeEl) {
        badgeEl.textContent = state.terrain === "rocky" ? "Yüksek Sürtünme" : state.terrain === "finesse" ? "Ultra Hassas" : "Dengeli Takım";
      }

      const legendEl = document.getElementById("lrfRigVizLegend");
      if (legendEl) {
        const abrasion = state.terrain === "rocky" ? "Yüksek Aşınma Koruması" : state.terrain === "finesse" ? "Maks. Aksiyon Hassasiyeti" : "Karma Kıyı Dengesi";
        legendEl.innerHTML =
          `<span class="lrf-sink-viz__pill"><span class="lrf-sink-viz__dot" style="background:#22d3ee"></span>Lider: ${state.leaderLen}</span>` +
          `<span class="lrf-sink-viz__pill"><span class="lrf-sink-viz__dot" style="background:#fb923c"></span>${state.knot}</span>` +
          `<span class="lrf-sink-viz__pill"><span class="lrf-sink-viz__dot" style="background:#38bdf8"></span>${abrasion}</span>`;
      }

      if (immediate && state.dragCfg) {
        lrfRigCurrentPinPct = state.dragCfg.pinPct;
      }
      drawRigTelemetryFrame(0.016);
      startRigLoop();
    };

    if (rigPullBtn) {
      rigPullBtn.addEventListener("click", () => {
        lrfRigPullActive = true;
        lrfRigPullProgress = 0;
        if (lrfRigReduceMotion) {
          drawRigTelemetryFrame(0.016);
        } else {
          startRigLoop();
        }
      });
    }

    const rigCanvasEl = document.getElementById("lrfRigCanvas");
    if (rigCanvasEl && "IntersectionObserver" in window) {
      const rigObs = new IntersectionObserver(
        (entries) => {
          lrfRigVisible = Boolean(entries[0] && entries[0].isIntersecting);
          if (lrfRigVisible) startRigLoop();
          else stopRigLoop();
        },
        { threshold: 0.08 },
      );
      rigObs.observe(rigCanvasEl);
    }

    let lrfRigResizeTimer = 0;
    window.addEventListener("resize", () => {
      if (!lrfLastRigState) return;
      clearTimeout(lrfRigResizeTimer);
      lrfRigResizeTimer = setTimeout(() => {
        drawRigChainCanvas(lrfLastRigState, true);
      }, 120);
    });

    if (peSelect && terrainSelect) {
      peSelect.addEventListener("change", updateRigCalc);
      terrainSelect.addEventListener("change", updateRigCalc);
      updateRigCalc();
    }

    /* ── HESAPLAYICI 2: SAHTE AĞIRLIK & AKSİYON (LRF DİSİPLİNİNE ÖZEL) ── */
    const rodSelect = document.getElementById("lrfLureRod");
    const fishSelect = document.getElementById("lrfLureFish");
    const depthSelect = document.getElementById("lrfLureDepth");
    const windSelect = document.getElementById("lrfLureWind");
    const resWeight = document.getElementById("lrfResWeight");
    const resLureType = document.getElementById("lrfResLureType");
    const resAction = document.getElementById("lrfResAction");
    const resZone = document.getElementById("lrfResZone");

    const ROD_RANGES = {
      5: { min: 0.5, max: 5 },
      8: { min: 0.6, max: 8 },
      10: { min: 1.0, max: 10 },
      12: { min: 2.0, max: 12 },
    };

    const FISH_PROFILES = {
      istavrit: {
        siliconeWeight: 0.4,
        minTotal: 1.0,
        maxTotal: 3.8,
        lure: "Round / Dart Jig Head + 4–5 cm Kokulu Silikon",
        action: "Düz Sarım + Kısa Duraklatma (Stop & Go)",
        zone: "Orta Su – Yüzey Altı (2–5 sn sayarak tara)",
      },
      iskorpit: {
        siliconeWeight: 0.7,
        minTotal: 1.8,
        maxTotal: 5.0,
        lure: "Stand-up / Round Jig Head + 5–7 cm Kerevit/Kurt",
        action: "Dip Zıplatma (Bottom Bouncing) & Bekleme",
        zone: "Tam Dip (Kaya araları & zemin teması şart)",
      },
      eskina: {
        siliconeWeight: 0.6,
        minTotal: 1.6,
        maxTotal: 4.6,
        lure: "Round / Cheburashka + 5–6 cm Kokulu Kurt/Karides",
        action: "Çok Yavaş Dip Sürtme & Deadstick",
        zone: "Dip – Kaya Önü (Zeminin 10–30 cm üstü)",
      },
      mirmir: {
        siliconeWeight: 0.4,
        minTotal: 1.4,
        maxTotal: 4.0,
        lure: "Round / Carolina Rig + 4–5 cm İnce Kurt Silikon",
        action: "Kum Zeminde Yavaş Sürtme & Kısa Titretme",
        zone: "Tam Dip (Kum zemin üstü kesintisiz temas)",
      },
      levrek: {
        siliconeWeight: 0,
        sinkType: "hard",
        minTotal: 2.5,
        maxTotal: 8.0,
        lure: "Sinking Minnow (5–7 cm) veya Dart Jig Head + Shad",
        action: "Twitching / Darting veya Su Üstü WTD",
        zone: "Yüzey Altı – Orta Su (0.5–2 m kıyı bandı)",
      },
      lufer: {
        siliconeWeight: 0,
        sinkType: "metal",
        minTotal: 4.0,
        maxTotal: 9.0,
        lure: "Mikro Metal Jig veya Hızlı Batan Minnow",
        action: "Hızlı Sarım + Sert Jerking (Micro Jigging)",
        zone: "Orta Su – Üst Katman (hızlı geçiş bandı)",
      },
      cipura: {
        siliconeWeight: 0.5,
        minTotal: 1.5,
        maxTotal: 4.5,
        lure: "Stand-Up / Football Jig Head + Kokulu Worm veya Craw",
        action: "Dip Zıplatma (Bottom Bouncing), Lift & Fall & Deadstick",
        zone: "Dip – Kumluk/Kayalık Geçişi (doğal sunum)",
      },
      karagoz: {
        siliconeWeight: 0.5,
        minTotal: 1.5,
        maxTotal: 4.2,
        lure: "Dart / Cheburashka Jig Head (1.5–3 gr) + Kokulu Worm / Craw",
        action: "Darting, Yerinde Titretme (Shaking) & Stop & Go",
        zone: "Orta – Dip (dalgalı ve köpüklü kayalık önü)",
      },
      kayabaligi: {
        siliconeWeight: 0.5,
        minTotal: 1.0,
        maxTotal: 3.5,
        lure: "Round / Stand-Up Jig Head (1–3 gr) + Grub, Craw veya Worm",
        action: "Dip Zıplatma (Bottom Bouncing), Shaking & Deadstick",
        zone: "Tam Dip (kayalık ve taş araları)",
      },
      barbun: {
        siliconeWeight: 0.35,
        minTotal: 1.0,
        maxTotal: 3.2,
        lure: "Stand-Up / Hafif Round Jig Head (1–3 gr) + Mikro Kokulu Worm",
        action: "Kumu Eşeleterek Yavaş Dip Zıplatma & Shaking",
        zone: "Tam Dip (kumlu–çakıllı taban teması şart)",
      },
      mercan: {
        siliconeWeight: 0.5,
        minTotal: 2.0,
        maxTotal: 6.5,
        lure: "Round/Football Jig Head (2–4 gr) + Karides/Worm veya Micro Jig (3–7 gr)",
        action: "Dip Zıplatma (Bottom Bouncing), Lift & Fall & Micro Jigging",
        zone: "Derin Dip (iskele önü ve taşlık–kumluk geçişi)",
      },
      lahoz: {
        siliconeWeight: 0.8,
        minTotal: 2.5,
        maxTotal: 7.5,
        lure: "Stand-Up / Football / Cheburashka + Craw, Tube Bait veya Micro Jig",
        action: "Dip Zıplatma (Bottom Bouncing), Lift & Fall (vuruşta hızlı kaldır)",
        zone: "Tam Dip (kayalık/mağara ağızları • yasal min. 50 cm)",
      },
    };

    const updateLureCalc = () => {
      if (!rodSelect || !fishSelect || !depthSelect || !windSelect) return;
      const rodRange = ROD_RANGES[rodSelect.value] || { min: 0.6, max: Number(rodSelect.value) || 8 };
      const profile = FISH_PROFILES[fishSelect.value] || FISH_PROFILES.istavrit;
      const liveCond = window.lrfLiveSpotConditions;
      const hasLiveEnv = Boolean(window.lrfUseLiveWindForSink && liveCond && liveCond.active);

      // 4 Boyutlu Fiziksel Gramaj: Canlı Mera Üst Kartı (buildLrfTackleAdvice) ile birebir senkronize çekirdek
      const depthBase = depthSelect.value === "shallow" ? 0.9 : depthSelect.value === "mid" ? 1.5 : depthSelect.value === "deep" ? 2.3 : 3.3;
      let windAdd = windSelect.value === "calm" ? 0.2 : windSelect.value === "strong" ? 1.8 : 0.8;
      let waveAdd = 0;
      let curAdd = windSelect.value === "calm" ? 0.15 : windSelect.value === "strong" ? 0.85 : 0.45;
      if (hasLiveEnv) {
        const calcWind =
          typeof liveCond.effectiveWind === "number" && !Number.isNaN(liveCond.effectiveWind)
            ? liveCond.effectiveWind
            : liveCond.windSpeed;
        if (typeof calcWind === "number" && !Number.isNaN(calcWind)) {
          windAdd = Math.min(2.2, calcWind * 0.075);
        }
        if (typeof liveCond.waveHeight === "number" && !Number.isNaN(liveCond.waveHeight)) {
          waveAdd = Math.min(1.4, liveCond.waveHeight * 1.05);
        }
        if (typeof liveCond.currentVelocity === "number" && !Number.isNaN(liveCond.currentVelocity)) {
          curAdd = Math.min(1.5, liveCond.currentVelocity * 1.15);
        }
      }
      // Temel Jig Head + Hedef balığın silikon ağırlığı veya maket/jig ofseti
      let baseW = depthBase + windAdd + waveAdd + curAdd + (profile.siliconeWeight || 0);
      if (fishSelect.value === "levrek") baseW += 1.1;
      if (fishSelect.value === "lufer") baseW += 2.2;

      const capMax = Math.min(rodRange.max, profile.maxTotal);
      const effectiveMin = Math.max(rodRange.min, profile.minTotal);
      const capMin = Math.min(capMax - 0.5, effectiveMin);

      const totalMin = Math.max(capMin, Math.min(capMax - 0.6, baseW - 0.35));
      const totalMax = Math.max(totalMin + 0.5, Math.min(capMax, baseW + 0.45));

      if (resWeight) {
        if (profile.siliconeWeight > 0) {
          const jhMin = Math.max(0.5, totalMin - profile.siliconeWeight);
          const jhMax = Math.max(jhMin + 0.4, totalMax - profile.siliconeWeight);
          resWeight.textContent = `${totalMin.toFixed(1)} – ${totalMax.toFixed(1)} gr (Jig Head: ~${jhMin.toFixed(1)} – ${jhMax.toFixed(1)} gr)`;
        } else {
          resWeight.textContent = `${totalMin.toFixed(1)} – ${totalMax.toFixed(1)} gr`;
        }
      }

      let lureText = profile.lure;
      if (fishSelect.value === "lufer") {
        if (rodSelect.value === "5") {
          lureText = `Mikro Metal Jig (${totalMin.toFixed(1)}–${totalMax.toFixed(1)} gr) • Not: 0.5–5 gr XUL kamış lüfer için zayıf kalabilir`;
        } else {
          lureText = `Mikro Metal Jig (${totalMin.toFixed(1)}–${totalMax.toFixed(1)} gr) veya Hızlı Batan Minnow`;
        }
      } else if (rodSelect.value === "5" && fishSelect.value === "levrek") {
        lureText = "Hafif Dart Jig Head + Shad veya 3–5 gr Mikro Minnow";
      }
      if (resLureType) resLureType.textContent = lureText;

      // Biyolojik Aksiyon Katmanı: Basınç trendi & deniz suyu sıcaklığı aksiyon temposunu günceller
      let actionText = profile.action;
      if (liveCond && liveCond.active) {
        const bioTags = [];
        if (typeof liveCond.pressureDiff === "number" && !Number.isNaN(liveCond.pressureDiff)) {
          if (liveCond.pressureDiff <= -1.5) bioTags.push("Basınç düşüyor: aktif/agresif tempo");
          else if (liveCond.pressureDiff >= 1.5) bioTags.push("Basınç yükseliyor: yavaş dip & Deadstick");
        }
        if (typeof liveCond.seaTemp === "number" && !Number.isNaN(liveCond.seaTemp)) {
          if (liveCond.seaTemp < 13) bioTags.push("Soğuk su: ağır çekim");
          else if (liveCond.seaTemp >= 22) bioTags.push("Ilık su: canlı aksiyon");
        }
        if (bioTags.length > 0) {
          actionText = `${profile.action} • ${bioTags.join(" / ")}`;
        }
      }
      if (resAction) resAction.textContent = actionText;
      let zoneText = profile.zone;
      const pDiff = liveCond && liveCond.active && typeof liveCond.pressureDiff === "number" && !Number.isNaN(liveCond.pressureDiff) ? liveCond.pressureDiff : null;
      const sTemp = liveCond && liveCond.active && typeof liveCond.seaTemp === "number" && !Number.isNaN(liveCond.seaTemp) ? liveCond.seaTemp : null;
      const fishKey = fishSelect.value;

      if (fishKey === "istavrit") {
        if ((pDiff !== null && pDiff >= 1.5) || (sTemp !== null && sTemp < 13)) {
          zoneText = "Alt Orta Su – Dibe Yakın (baskı/soğuk su: sürü dibe çöker)";
        } else if (pDiff !== null && pDiff <= -1.5) {
          zoneText = "Üst Orta Su – Yüzey Altı (aktif beslenme, 1–3 sn say)";
        }
      } else if (fishKey === "eskina") {
        if (pDiff !== null && pDiff >= 1.5) {
          zoneText = "Tam Dip & Kovuk Önü (basınç yüksek: yemi zeminde beklet)";
        }
      } else if (fishKey === "levrek") {
        if ((pDiff !== null && pDiff >= 1.5) || (sTemp !== null && sTemp < 13)) {
          zoneText = "Orta Alt Su – Kıyı Çukurları (yavaş dip tarama)";
        } else if (pDiff !== null && pDiff <= -1.5) {
          zoneText = "Su Üstü & Yüzey Altı (aktif avlanma, WTD / sığ dalar)";
        } else if (depthSelect.value === "shallow") {
          zoneText = "Su Üstü & Sığ Kıyı Bandı (0.3–1 m)";
        }
      } else if (fishKey === "lufer") {
        if (pDiff !== null && pDiff >= 1.5) {
          zoneText = "Orta – Alt Su (dibe yakın hızlı çıkış)";
        } else if (pDiff !== null && pDiff <= -1.5) {
          zoneText = "Üst Orta Su – Yüzey Altı (agresif sürü takibi)";
        }
      }
      if (resZone) resZone.textContent = zoneText;

      const resSinkTime = document.getElementById("lrfResSinkTime");
      if (resSinkTime) {
        const avgWeight = (totalMin + totalMax) / 2;
        const depthMeters = depthSelect.value === "shallow" ? 1.8 : depthSelect.value === "mid" ? 3.8 : depthSelect.value === "deep" ? 7.0 : 11.5;

        // Hidrodinamik batış hızı (m/sn): sahte-secimi.html ile kalibreli non-lineer terminal hız modeli
        const sinkType = profile.sinkType || "soft";
        const clampedW = Math.max(0.5, Math.min(12, avgWeight));
        const baseSpeed =
          sinkType === "metal"
            ? 0.28 + Math.pow(clampedW, 0.72) * 0.135
            : sinkType === "hard"
              ? 0.13 + Math.pow(Math.max(1, clampedW), 0.65) * 0.065
              : 0.14 + Math.pow(clampedW, 0.78) * 0.125;

        // İp kalınlığı (Kart 1'deki PE seçimiyle senkronize paraşüt direnci)
        const peVal = peSelect ? Number(peSelect.value) : 0.3;
        const peDragFactor = peVal >= 0.8 ? 1.20 : peVal >= 0.6 ? 1.13 : peVal >= 0.4 ? 1.06 : peVal <= 0.2 ? 0.95 : 1.0;

        const depthTag = depthSelect.value === "shallow" ? "~1.8m sığ" : depthSelect.value === "mid" ? "~3.8m orta" : depthSelect.value === "deep" ? "~7m derin" : "~11.5m çok derin";

        // Canlı/hibrit rüzgar, dalga ve akıntı direnci + sahte tipine göre sürüklenme katsayısı
        let envDragFactor = 1.0;
        let effectiveCurrentMs = windSelect.value === "calm" ? 0.14 : windSelect.value === "strong" ? 0.90 : 0.45;
        let sourceTag = depthTag;
        if (hasLiveEnv && (liveCond.effectiveWind !== null || liveCond.windSpeed !== null)) {
          const wSpd =
            typeof liveCond.effectiveWind === "number" && !Number.isNaN(liveCond.effectiveWind)
              ? liveCond.effectiveWind
              : liveCond.windSpeed;
          const hasLiveWave = liveCond.waveHeight !== null && !Number.isNaN(liveCond.waveHeight);
          const wHgt = hasLiveWave ? liveCond.waveHeight : 0;
          const hasLiveCur = liveCond.currentVelocity !== null && !Number.isNaN(liveCond.currentVelocity);
          if (hasLiveCur) effectiveCurrentMs = liveCond.currentVelocity;
          envDragFactor = 1 + Math.min(0.45, wSpd * 0.007 + wHgt * 0.12 + effectiveCurrentMs * 0.22);
          sourceTag = `${depthTag} • ${hasLiveCur ? (liveCond.isChannel ? "kanal akıntısı" : "canlı akıntı") : hasLiveWave ? "canlı rüzgar/dalga" : "canlı rüzgar"}`;
        } else {
          envDragFactor = windSelect.value === "calm" ? 1.0 : windSelect.value === "strong" ? 1.36 : 1.14;
        }

        const driftCoeff =
          sinkType === "metal"
            ? 0.36
            : sinkType === "hard"
              ? 0.48
              : clampedW <= 1.5
                ? 0.65
                : clampedW <= 3.5
                  ? 0.48
                  : 0.40;

        const rawSec = (depthMeters / baseSpeed) * peDragFactor * envDragFactor;
        const minSec = Math.max(2, Math.round(rawSec * 0.88));
        const maxSec = Math.max(minSec + 1, Math.round(rawSec * 1.14));
        const driftMeters = Math.max(0.2, effectiveCurrentMs * rawSec * driftCoeff);
        resSinkTime.textContent = `~${minSec} – ${maxSec} sn • ~${driftMeters.toFixed(1)} m sürüklenme (${sourceTag})`;

        drawSinkProfileCanvas({
          depthMeters,
          minSec,
          maxSec,
          rawSec,
          driftMeters,
          effectiveCurrentMs,
          sinkType,
          avgWeight,
          peVal,
          zoneText,
          hasLiveEnv,
          isChannel: Boolean(hasLiveEnv && liveCond && liveCond.isChannel),
          terrain: terrainSelect ? terrainSelect.value : "balanced",
        });
      }
    };

    let lrfSinkRafId = 0;
    let lrfSinkLastTs = 0;
    let lrfSinkTimeAcc = 0;
    let lrfSinkProgress = 0.65;
    let lrfSinkHoldTimer = 0;
    let lrfSinkVisible = true;
    let lrfLastSinkState = null;
    const lrfSinkReduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const sinkDropBtn = document.getElementById("lrfSinkDropBtn");

    const drawSinkMiniFish = (ctx, x, y, size, dir, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir, 1);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, size, size * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-size * 0.82, 0);
      ctx.lineTo(-size * 1.4, -size * 0.44);
      ctx.lineTo(-size * 1.4, size * 0.44);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawSinkTelemetryFrame = (dt) => {
      const state = lrfLastSinkState;
      const canvas = document.getElementById("lrfSinkCanvas");
      if (!state || !canvas) return;

      const stage = canvas.parentElement;
      const cssW = Math.max(240, (stage ? stage.clientWidth : canvas.clientWidth) || 320);
      const cssH = Math.max(170, (stage ? stage.clientHeight : canvas.clientHeight) || 206);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      lrfSinkTimeAcc += dt;

      if (lrfSinkReduceMotion) {
        lrfSinkProgress = 1;
      } else {
        const visualDuration = Math.max(1.9, Math.min(5.0, (state.rawSec || 8) * 0.34));
        if (lrfSinkProgress < 1) {
          lrfSinkProgress = Math.min(1, lrfSinkProgress + dt / visualDuration);
        }
      }

      const p = Math.max(0.02, Math.min(1, lrfSinkProgress));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      const isCompact = cssW < 360;
      const padL = isCompact ? 38 : 44;
      const padR = 14;
      const surfaceY = 36;
      const bedY = cssH - 26;
      const waterH = bedY - surfaceY;
      const plotW = cssW - padL - padR;

      // 1. Koyu okyanus su kolonu gradyanı
      const bg = ctx.createLinearGradient(0, 0, 0, cssH);
      bg.addColorStop(0, "#071824");
      bg.addColorStop(0.18, "#0c2d45");
      bg.addColorStop(0.68, "#092134");
      bg.addColorStop(1, "#061420");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssW, cssH);

      // Üstten süzülen hafif su altı ışık huzmeleri
      ctx.save();
      for (let i = 0; i < 3; i += 1) {
        const rx = padL + plotW * (0.2 + i * 0.32) + Math.sin(lrfSinkTimeAcc * 0.5 + i) * 6;
        const rayGrad = ctx.createLinearGradient(rx, surfaceY, rx + 18, bedY);
        rayGrad.addColorStop(0, "rgba(56, 189, 248, 0.08)");
        rayGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(rx - 12, surfaceY);
        ctx.lineTo(rx + 14, surfaceY);
        ctx.lineTo(rx + 38, bedY);
        ctx.lineTo(rx - 2, bedY);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 2. Hedef su katmanı bandı + gezinen mini balık siluetleri
      const zLower = (state.zoneText || "").toLowerCase();
      let zoneTopRatio = 0.32;
      let zoneBotRatio = 0.66;
      if (zLower.includes("tam dip") || zLower.includes("zeminde") || zLower.includes("dibe yakın")) {
        zoneTopRatio = 0.66;
        zoneBotRatio = 0.96;
      } else if (zLower.includes("su üstü") || zLower.includes("yüzey") || zLower.includes("üst orta")) {
        zoneTopRatio = 0.06;
        zoneBotRatio = 0.38;
      } else if (zLower.includes("alt orta") || zLower.includes("orta alt")) {
        zoneTopRatio = 0.50;
        zoneBotRatio = 0.84;
      }
      const zY1 = surfaceY + waterH * zoneTopRatio;
      const zH = waterH * (zoneBotRatio - zoneTopRatio);
      ctx.fillStyle = "rgba(45, 212, 191, 0.13)";
      ctx.fillRect(padL, zY1, plotW, zH);
      ctx.strokeStyle = "rgba(45, 212, 191, 0.25)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(padL, zY1);
      ctx.lineTo(cssW - padR, zY1);
      ctx.moveTo(padL, zY1 + zH);
      ctx.lineTo(cssW - padR, zY1 + zH);
      ctx.stroke();
      ctx.setLineDash([]);

      // Hedef katmanda süzülen mini balık siluetleri
      const fishCount = isCompact ? 2 : 3;
      for (let f = 0; f < fishCount; f += 1) {
        const span = plotW - 36;
        const fx = padL + 18 + (((lrfSinkTimeAcc * (12 + f * 4) + f * 97) % span) + span) % span;
        const fy = zY1 + zH * (0.32 + (f % 2) * 0.36) + Math.sin(lrfSinkTimeAcc * 2 + f) * 2.5;
        drawSinkMiniFish(ctx, fx, fy, 6.5 + (f % 2) * 1.5, 1, "#5eead4", 0.38);
      }

      ctx.fillStyle = "rgba(94, 234, 212, 0.88)";
      ctx.font = "600 9px Inter, system-ui, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("Hedef Katman", cssW - padR - 4, zY1 + 11);

      // 3. Canlı akıntı partikülleri / akış çizgileri
      const flowSpeedPx = 18 + Math.min(95, (state.effectiveCurrentMs || 0.3) * 85);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.24)";
      ctx.lineWidth = 1.2;
      ctx.lineCap = "round";
      for (let i = 0; i < 6; i += 1) {
        const py = surfaceY + 14 + ((waterH - 26) * (i + 0.5)) / 6;
        const px = padL + (((lrfSinkTimeAcc * flowSpeedPx + i * 71) % plotW) + plotW) % plotW;
        const segLen = Math.min(26, 10 + (state.effectiveCurrentMs || 0.3) * 18);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(Math.min(cssW - padR, px + segLen), py);
        ctx.stroke();
      }

      // 4. Derinlik cetveli ve ızgara
      ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      [0, 0.5, 1].forEach((ratio) => {
        const y = surfaceY + waterH * ratio;
        if (ratio > 0 && ratio < 1) {
          ctx.beginPath();
          ctx.moveTo(padL, y);
          ctx.lineTo(cssW - padR, y);
          ctx.stroke();
        }
        const mVal = (state.depthMeters * ratio).toFixed(ratio === 0 ? 0 : 1);
        const ly = ratio === 0 ? y + 10 : ratio === 1 ? y - 5 : y + 3.5;
        ctx.fillStyle = "#94a3b8";
        ctx.font = "600 9px Inter, system-ui, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(`${mVal}m`, padL - 6, ly);
      });
      ctx.setLineDash([]);

      ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
      ctx.beginPath();
      ctx.moveTo(padL, surfaceY);
      ctx.lineTo(padL, bedY);
      ctx.stroke();

      // 5. Hareketli su yüzeyi dalgası
      ctx.beginPath();
      ctx.moveTo(0, surfaceY);
      const wavePhase = lrfSinkReduceMotion ? 0 : lrfSinkTimeAcc * 2.8;
      for (let x = 0; x <= cssW; x += 10) {
        const wy = surfaceY + Math.sin(x * 0.075 + wavePhase) * 2.0;
        ctx.lineTo(x, wy);
      }
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // 6. Dip profili (Kayalık / Karma / Kumluk)
      ctx.beginPath();
      ctx.moveTo(0, cssH);
      ctx.lineTo(0, bedY);
      const steps = 16;
      for (let i = 0; i <= steps; i += 1) {
        const rx = (cssW / steps) * i;
        let bump = 0;
        if (state.terrain === "rocky") {
          bump = (i % 2 === 0 ? -5.5 : 1.5) - (i % 3 === 0 ? 3 : 0);
        } else if (state.terrain === "balanced") {
          bump = Math.sin(i * 1.1) * 2.4;
        } else {
          bump = Math.sin(i * 0.5) * 1.0;
        }
        ctx.lineTo(rx, bedY + bump);
      }
      ctx.lineTo(cssW, cssH);
      ctx.closePath();
      ctx.fillStyle = state.terrain === "rocky" ? "rgba(51, 65, 85, 0.82)" : state.terrain === "finesse" ? "rgba(120, 82, 42, 0.55)" : "rgba(30, 41, 59, 0.78)";
      ctx.fill();
      ctx.strokeStyle = state.terrain === "rocky" ? "#64748b" : state.terrain === "finesse" ? "#d97706" : "#475569";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // 7. Üst HUD (Sol: Canlı Countdown Sayacı, Sağ: Akıntı Hızı)
      const liveSec = (state.rawSec || 8) * p;
      const hudText = `COUNTDOWN: ${liveSec.toFixed(1)} / ${(state.rawSec || 8).toFixed(1)} sn`;
      ctx.font = isCompact ? "700 8.5px Inter, system-ui, sans-serif" : "700 9.5px Inter, system-ui, sans-serif";
      const hudW = ctx.measureText(hudText).width + 16;
      ctx.fillStyle = "rgba(7, 24, 36, 0.84)";
      ctx.strokeStyle = "rgba(34, 211, 238, 0.32)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") (typeof ctx.roundRect==="function"?ctx.roundRect(padL,7,hudW,20,6):ctx.rect(padL,7,hudW,20));
      else ctx.rect(padL, 7, hudW, 20);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#e0f2fe";
      ctx.textAlign = "left";
      ctx.fillText(hudText, padL + 8, 20);

      // Sağ üst akıntı vektör oku
      const arrowLen = Math.min(54, Math.max(22, state.effectiveCurrentMs * 56));
      const ax2 = cssW - padR - 2;
      const ax1 = ax2 - arrowLen;
      const ay = 17;
      ctx.strokeStyle = "#38bdf8";
      ctx.fillStyle = "#38bdf8";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(ax1, ay);
      ctx.lineTo(ax2, ay);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ax2, ay);
      ctx.lineTo(ax2 - 5, ay - 3);
      ctx.lineTo(ax2 - 5, ay + 3);
      ctx.closePath();
      ctx.fill();
      ctx.font = "600 9px Inter, system-ui, sans-serif";
      ctx.textAlign = "right";
      ctx.fillStyle = "#7dd3fc";
      ctx.fillText(`${state.effectiveCurrentMs.toFixed(2)} m/sn`, ax1 - 5, ay + 3);

      // 8. Parabolik dibe iniş ve sürüklenme eğrisi
      const x0 = padL + 14;
      const y0 = surfaceY + 2;
      const driftScale = Math.min(1, state.driftMeters / Math.max(4.0, state.depthMeters * 1.2));
      const maxReachX = padL + plotW * (0.26 + driftScale * 0.64);
      const xEnd = Math.min(cssW - padR - 20, maxReachX);
      const yEnd = bedY - 7;

      const ctrlX = x0 + (xEnd - x0) * (0.56 + (state.peVal >= 0.6 ? 0.14 : 0.04));
      const ctrlY = y0 + (yEnd - y0) * 0.24;

      // Tam rota hayalet izi
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(ctrlX, ctrlY, xEnd, yEnd);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Aktif iniş izi (tam sürekli p parametresiyle sıfır titreşimli 60/120 FPS süzülüş)
      const evalBezier = (t) => {
        const inv = 1 - t;
        return {
          x: inv * inv * x0 + 2 * inv * t * ctrlX + t * t * xEnd,
          y: inv * inv * y0 + 2 * inv * t * ctrlY + t * t * yEnd,
        };
      };
      const tipPt = evalBezier(p);
      const curX = tipPt.x;
      const curY = tipPt.y;
      const traceSteps = 32;

      ctx.save();
      ctx.shadowColor = "rgba(251, 146, 60, 0.55)";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      for (let s = 1; s <= traceSteps; s += 1) {
        const pt = evalBezier((s / traceSteps) * p);
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = "#fb923c";
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();

      // Su giriş noktası
      ctx.beginPath();
      ctx.arc(x0, y0, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#22d3ee";
      ctx.fill();

      // 9. Sahte ikonu (analitik Bezier teğet açısıyla pürüzsüz dönüş)
      const tangentX = 2 * (1 - p) * (ctrlX - x0) + 2 * p * (xEnd - ctrlX);
      const tangentY = 2 * (1 - p) * (ctrlY - y0) + 2 * p * (yEnd - ctrlY);
      const angle = Math.atan2(tangentY, tangentX);
      ctx.save();
      ctx.translate(curX, curY);
      ctx.rotate(angle);
      ctx.shadowColor = state.sinkType === "metal" ? "rgba(56, 189, 248, 0.8)" : state.sinkType === "hard" ? "rgba(45, 212, 191, 0.8)" : "rgba(244, 114, 182, 0.85)";
      ctx.shadowBlur = 8;
      if (state.sinkType === "metal") {
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.ellipse(0, 0, 8.5, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#e0f2fe";
        ctx.fillRect(-3.5, -1, 7, 1.3);
      } else if (state.sinkType === "hard") {
        ctx.fillStyle = "#2dd4bf";
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fbbf24";
        ctx.beginPath();
        ctx.arc(4.2, -0.5, 1.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "#f472b6";
        ctx.beginPath();
        ctx.moveTo(2, 0);
        ctx.quadraticCurveTo(-5, -2.6, -12.5, 0.5);
        ctx.quadraticCurveTo(-5, 2.6, 2, 0);
        ctx.fill();
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.arc(3.5, 0, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Dibe temas anında halka efekti
      if (p >= 0.98 && !lrfSinkReduceMotion) {
        const ringR = 5 + ((lrfSinkTimeAcc * 14) % 14);
        const ringAlpha = Math.max(0, 1 - (ringR - 5) / 14);
        ctx.beginPath();
        ctx.arc(xEnd, yEnd + 2, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(45, 212, 191, ${ringAlpha * 0.65})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 10. Alt sürüklenme ölçü çizgisi + anlık süre rozeti
      const dimY = cssH - 10;
      ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0, dimY);
      ctx.lineTo(xEnd, dimY);
      ctx.moveTo(x0, dimY - 3);
      ctx.lineTo(x0, dimY + 3);
      ctx.moveTo(xEnd, dimY - 3);
      ctx.lineTo(xEnd, dimY + 3);
      ctx.stroke();

      const driftLabel = `~${state.driftMeters.toFixed(1)} m sürüklenme`;
      const midX = (x0 + xEnd) / 2;
      ctx.font = "700 9.5px Inter, system-ui, sans-serif";
      const tw = ctx.measureText(driftLabel).width;
      ctx.fillStyle = "rgba(6, 20, 32, 0.9)";
      ctx.fillRect(midX - tw / 2 - 5, dimY - 7, tw + 10, 13);
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "center";
      ctx.fillText(driftLabel, midX, dimY + 3);

      // Sahtenin yanında canlı süre etiketi (sabit minimum genişlik ile yatay titreşimsiz)
      const timeText = p >= 0.95 ? `~${state.minSec}–${state.maxSec} sn` : `${liveSec.toFixed(1)} sn`;
      const minPillW = ctx.measureText("00.0 sn").width + 14;
      const bW = Math.max(minPillW, ctx.measureText(timeText).width + 14);
      const bH = 19;
      const bX = Math.min(cssW - padR - bW - 2, Math.max(padL + 4, curX - bW / 2));
      const bY = Math.max(surfaceY + 6, curY - 28);
      ctx.fillStyle = "rgba(7, 24, 36, 0.88)";
      ctx.strokeStyle = "rgba(251, 146, 60, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") (typeof ctx.roundRect==="function"?ctx.roundRect(bX,bY,bW,bH,6):ctx.rect(bX,bY,bW,bH));
      else ctx.rect(bX, bY, bW, bH);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fed7aa";
      ctx.textAlign = "center";
      ctx.fillText(timeText, bX + bW / 2, bY + 13);
    };

    const tickSinkLoop = (ts) => {
      if (!lrfSinkVisible || lrfSinkReduceMotion) {
        lrfSinkRafId = 0;
        return;
      }
      const dt = lrfSinkLastTs ? Math.min(0.05, (ts - lrfSinkLastTs) / 1000) : 0.016;
      lrfSinkLastTs = ts;
      drawSinkTelemetryFrame(dt);
      lrfSinkRafId = requestAnimationFrame(tickSinkLoop);
    };

    const startSinkLoop = () => {
      if (lrfSinkReduceMotion) {
        drawSinkTelemetryFrame(0.016);
        return;
      }
      if (!lrfSinkRafId && lrfSinkVisible) {
        lrfSinkLastTs = 0;
        lrfSinkRafId = requestAnimationFrame(tickSinkLoop);
      }
    };

    const stopSinkLoop = () => {
      if (lrfSinkRafId) {
        cancelAnimationFrame(lrfSinkRafId);
        lrfSinkRafId = 0;
      }
    };

    const drawSinkProfileCanvas = (state, immediate = false) => {
      const canvas = document.getElementById("lrfSinkCanvas");
      if (!canvas) return;
      lrfLastSinkState = state;

      const badgeEl = document.getElementById("lrfSinkVizBadge");
      if (badgeEl) {
        badgeEl.textContent = state.hasLiveEnv
          ? (state.isChannel ? "Canlı Kanal Fiziği" : "Canlı Mera Fiziği")
          : "Saha Fizik Modeli";
        badgeEl.classList.toggle("lrf-sink-viz__badge--live", Boolean(state.hasLiveEnv));
      }

      const legendEl = document.getElementById("lrfSinkVizLegend");
      if (legendEl) {
        const typeLabel = state.sinkType === "metal" ? "Metal Jig" : state.sinkType === "hard" ? "Sinking Maket" : "Jig Head + Silikon";
        const terrainLabel = state.terrain === "rocky" ? "Kayalık Dip" : state.terrain === "finesse" ? "Kumluk / Açık" : "Karma Dip";
        legendEl.innerHTML =
          `<span class="lrf-sink-viz__pill"><span class="lrf-sink-viz__dot" style="background:#fb923c"></span>${typeLabel} (~${state.avgWeight.toFixed(1)} gr)</span>` +
          `<span class="lrf-sink-viz__pill"><span class="lrf-sink-viz__dot" style="background:#38bdf8"></span>PE ${state.peVal} • Akıntı ${state.effectiveCurrentMs.toFixed(2)} m/sn</span>` +
          `<span class="lrf-sink-viz__pill"><span class="lrf-sink-viz__dot" style="background:#2dd4bf"></span>${terrainLabel}</span>`;
      }

      if (!immediate) {
        lrfSinkProgress = 0;
        lrfSinkHoldTimer = 0;
      }
      drawSinkTelemetryFrame(0.016);
      startSinkLoop();
    };

    if (sinkDropBtn) {
      sinkDropBtn.addEventListener("click", () => {
        lrfSinkProgress = 0;
        lrfSinkHoldTimer = 0;
        if (lrfSinkReduceMotion) {
          drawSinkTelemetryFrame(0.016);
        } else {
          startSinkLoop();
        }
      });
    }

    const sinkCanvasEl = document.getElementById("lrfSinkCanvas");
    if (sinkCanvasEl && "IntersectionObserver" in window) {
      const sinkObs = new IntersectionObserver(
        (entries) => {
          lrfSinkVisible = Boolean(entries[0] && entries[0].isIntersecting);
          if (lrfSinkVisible) startSinkLoop();
          else stopSinkLoop();
        },
        { threshold: 0.08 },
      );
      sinkObs.observe(sinkCanvasEl);
    }

    let lrfSinkResizeTimer = 0;
    window.addEventListener("resize", () => {
      if (!lrfLastSinkState) return;
      clearTimeout(lrfSinkResizeTimer);
      lrfSinkResizeTimer = setTimeout(() => {
        drawSinkProfileCanvas(lrfLastSinkState, true);
      }, 120);
    });

    if (rodSelect && fishSelect && depthSelect && windSelect) {
      window.lrfRefreshSinkTime = updateLureCalc;
      [rodSelect, fishSelect].forEach((el) => el.addEventListener("change", updateLureCalc));
      depthSelect.addEventListener("change", () => {
        const spotDepthEl = document.getElementById("lrfSpotDepthSelect");
        if (spotDepthEl && spotDepthEl.value !== depthSelect.value) {
          spotDepthEl.value = depthSelect.value;
          if (typeof window.lrfRefreshSpotAdvice === "function") {
            window.lrfRefreshSpotAdvice();
          }
        }
        updateLureCalc();
      });
      windSelect.addEventListener("change", (ev) => {
        if (ev && ev.isTrusted) {
          window.lrfUseLiveWindForSink = false;
        }
        updateLureCalc();
      });
      if (peSelect) peSelect.addEventListener("change", updateLureCalc);
      if (terrainSelect) {
        terrainSelect.addEventListener("change", () => {
          updateLureCalc();
          if (typeof window.lrfRefreshSpotAdvice === "function") {
            window.lrfRefreshSpotAdvice();
          }
        });
      }
      updateLureCalc();
    }
  })();

  /* ==========================================================================
   🚩 TÜM SAYFALAR: MİNİ HATA BİLDİR MODALI (SAF JS + OTOMATİK SAYFA URL'Sİ)
   ========================================================================== */
  (() => {
    const triggers = document.querySelectorAll('[data-action="report-error"]');
    if (triggers.length === 0) return;

    const REPORT_EMAIL = "info@lrfrehberi.com";
    let backdropEl = null;
    let lastTriggerEl = null;
    let reportInertElements = [];

    const setReportBackgroundInert = (shouldInert) => {
      if (shouldInert) {
        reportInertElements = [];
        Array.from(document.body.children).forEach((child) => {
          if (child === backdropEl || child.tagName === "SCRIPT" || child.hasAttribute("inert")) return;
          child.setAttribute("inert", "");
          reportInertElements.push(child);
        });
      } else {
        reportInertElements.forEach((el) => el.removeAttribute("inert"));
        reportInertElements = [];
      }
    };

    const buildModal = () => {
      if (backdropEl) return backdropEl;

      backdropEl = document.createElement("div");
      backdropEl.className = "lrf-report-backdrop";
      backdropEl.id = "lrfReportBackdrop";
      backdropEl.setAttribute("role", "dialog");
      backdropEl.setAttribute("aria-modal", "true");
      backdropEl.setAttribute("aria-labelledby", "lrfReportModalTitle");

      backdropEl.innerHTML = `
        <div class="lrf-report-modal">
          <div class="lrf-report-modal__head">
            <h3 id="lrfReportModalTitle" class="lrf-report-modal__title">Hata Bildir</h3>
            <button type="button" class="lrf-report-modal__close" id="lrfReportCloseBtn" aria-label="Pencereyi kapat">&times;</button>
          </div>
          <p class="lrf-report-modal__desc">Gramaj, sahte, yasal limit veya harita/araçlarda gördüğün bir hatayı kısaca yaz; sayfa adresi rapora otomatik eklenir.</p>
          <div id="lrfReportPageUrl" class="lrf-report-modal__url"></div>
          <form id="lrfReportForm" class="lrf-calc-form lrf-report-modal__form">
            <div class="lrf-calc-field">
              <label for="lrfReportCategory">Hata Kategorisi</label>
              <select id="lrfReportCategory">
                <option value="Gramaj / Sahte Bilgisi">Gramaj / Sahte Bilgisi</option>
                <option value="Yasal Boy Limiti">Yasal Boy Limiti</option>
                <option value="Harita / Hesaplayıcı Aracı">Harita / Hesaplayıcı Aracı</option>
                <option value="Yazım / Görsel / Bağlantı">Yazım / Görsel / Bağlantı</option>
                <option value="Diğer">Diğer</option>
              </select>
            </div>
            <div class="lrf-calc-field">
              <label for="lrfReportMessage">Kısa Açıklama *</label>
              <textarea id="lrfReportMessage" rows="3" maxlength="500" required placeholder="Örn: İstavrit için önerilen ağırlık / yasal boy değerinde şu detayı fark ettim..."></textarea>
            </div>
            <div class="lrf-report-modal__actions">
              <button type="submit" class="lrf-tool-btn">E-Posta ile Gönder</button>
              <button type="button" id="lrfReportCopyBtn" class="lrf-report-modal__copy-btn">Metni Kopyala (IG / WP)</button>
            </div>
            <p id="lrfReportStatus" class="lrf-report-modal__status" role="status" aria-live="polite"></p>
          </form>
        </div>
      `;

      document.body.appendChild(backdropEl);

      const closeBtn = backdropEl.querySelector("#lrfReportCloseBtn");
      const formEl = backdropEl.querySelector("#lrfReportForm");
      const catEl = backdropEl.querySelector("#lrfReportCategory");
      const msgEl = backdropEl.querySelector("#lrfReportMessage");
      const copyBtn = backdropEl.querySelector("#lrfReportCopyBtn");
      const statusEl = backdropEl.querySelector("#lrfReportStatus");

      const handleReportKeydown = (e) => {
        if (!backdropEl || !backdropEl.classList.contains("is-open")) return;
        if (lrfIsModalBackKey(e)) {
          e.preventDefault();
          e.stopImmediatePropagation();
          closeModal();
          return;
        }
        if (e.key === "Tab") {
          const focusables = Array.from(backdropEl.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
          if (focusables.length > 0) {
            const firstEl = focusables[0];
            const lastEl = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === firstEl) {
              e.preventDefault();
              lastEl.focus();
            } else if (!e.shiftKey && document.activeElement === lastEl) {
              e.preventDefault();
              firstEl.focus();
            } else if (!backdropEl.contains(document.activeElement)) {
              e.preventDefault();
              firstEl.focus();
            }
          }
        }
      };

      const closeModal = () => {
        backdropEl.classList.remove("is-open");
        backdropEl.setAttribute("inert", "");
        document.removeEventListener("keydown", handleReportKeydown, true);
        setReportBackgroundInert(false);
        document.documentElement.style.overflow = "";
        if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
          lastTriggerEl.focus();
          lastTriggerEl = null;
        }
      };

      backdropEl._lrfAttachKeydown = () => {
        document.removeEventListener("keydown", handleReportKeydown, true);
        document.addEventListener("keydown", handleReportKeydown, true);
      };

      const buildReportPayload = () => {
        const category = catEl ? catEl.value : "Diğer";
        const message = msgEl ? msgEl.value.trim() : "";
        const pageUrl = window.location.href;
        const pageTitle = document.title;
        const subject = `LRF Rehberi Hata Bildirimi: ${category}`;
        const body = ["LRF Rehberi - Hata Bildirimi", `Kategori: ${category}`, `Sayfa: ${pageTitle}`, `Adres: ${pageUrl}`, "", "Açıklama:", message || "(Açıklama girilmedi)"].join("\n");
        return { subject, body, message };
      };

      closeBtn.addEventListener("click", closeModal);
      backdropEl.addEventListener("click", (e) => {
        if (e.target === backdropEl) closeModal();
      });

      const setReportStatus = (msg, isError = false) => {
        if (!statusEl) return;
        statusEl.textContent = msg;
        statusEl.classList.toggle("lrf-tool-status--error", Boolean(isError));
      };

      formEl.addEventListener("submit", (e) => {
        e.preventDefault();
        const { subject, body, message } = buildReportPayload();
        if (!message) {
          setReportStatus("Lütfen kısa bir açıklama yazın.", true);
          if (msgEl) msgEl.focus();
          return;
        }
        const prefix = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=`;
        const suffix = "... (Kısaltıldı)";
        const suffixEncodedLen = encodeURIComponent(suffix).length;
        const bodyChars = Array.from(body);
        let safeBody = body;
        let wasTruncated = false;
        const safeEncode = (str) => {
          try {
            return encodeURIComponent(str);
          } catch {
            return encodeURIComponent(str.replace(/[\uD800-\uDFFF]/g, ""));
          }
        };
        while (prefix.length + safeEncode(safeBody).length + (wasTruncated ? suffixEncodedLen : 0) > 1900 && bodyChars.length > 60) {
          bodyChars.splice(-Math.min(40, bodyChars.length - 60));
          safeBody = bodyChars.join("").trimEnd();
          wasTruncated = true;
        }
        if (wasTruncated) {
          safeBody = `${safeBody}${suffix}`;
        }
        const mailtoUrl = `${prefix}${safeEncode(safeBody)}`;
        setReportStatus(wasTruncated ? "Mesaj e-posta sınırı için kısaltılarak taslağa aktarıldı; tam metin için 'Metni Kopyala' kullanabilirsin." : "E-posta taslağı hazırlanıyor...", false);
        window.location.href = mailtoUrl;
      });

      copyBtn.addEventListener("click", async () => {
        const { body, message } = buildReportPayload();
        if (!message) {
          setReportStatus("Kopyalamak için önce kısa bir açıklama yazın.", true);
          if (msgEl) msgEl.focus();
          return;
        }
        try {
          let copied = false;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
              await navigator.clipboard.writeText(body);
              copied = true;
            } catch {
              copied = false;
            }
          }
          if (!copied) {
            const ta = document.createElement("textarea");
            ta.value = body;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            ta.setSelectionRange(0, ta.value.length);
            try {
              copied = document.execCommand("copy");
            } finally {
              ta.remove();
              copyBtn.focus();
            }
          }
          if (!copied) throw new Error("Copy failed");
          setReportStatus("Rapor metni kopyalandı! Instagram veya WhatsApp'tan yapıştırıp gönderebilirsin.", false);
        } catch {
          setReportStatus("Kopyalama engellendi; E-Posta ile Gönder seçeneğini kullanabilirsin.", true);
        }
      });

      return backdropEl;
    };

    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        lastTriggerEl = btn;
        const modal = buildModal();
        const urlBox = modal.querySelector("#lrfReportPageUrl");
        const statusEl = modal.querySelector("#lrfReportStatus");
        const msgEl = modal.querySelector("#lrfReportMessage");
        if (urlBox) urlBox.textContent = `Sayfa: ${window.location.href}`;
        if (statusEl) {
          statusEl.textContent = "";
          statusEl.classList.remove("lrf-tool-status--error");
        }
        if (msgEl) msgEl.value = "";
        setReportBackgroundInert(true);
        modal.removeAttribute("inert");
        document.documentElement.style.overflow = "hidden";
        modal.classList.add("is-open");
        if (typeof modal._lrfAttachKeydown === "function") modal._lrfAttachKeydown();
        if (msgEl) msgEl.focus();
      });
    });
  })();

  /* ==========================================================================
   🌊 SAHA ARAÇLARI: TÜRKİYE GENELİ KIYI/DİP MOTORU & AKILLI HESAPLAYICI SENKRONU (V5)
   ========================================================================== */
  (() => {
    const syncBar = document.getElementById("lrfCalcSyncBar");
    if (!syncBar) return;

    const SPOTS_KEY = "lrfrehberi_kisisel_meralar_v1";
    const gpsBtn = document.getElementById("lrfCalcGpsBtn");
    const pickMapBtn = document.getElementById("lrfCalcPickMapBtn");
    const quickSpotSelect = document.getElementById("lrfCalcQuickSpot");
    const statusEl = document.getElementById("lrfCalcSyncStatus");
    const summaryEl = document.getElementById("lrfCalcTerrainSummary");
    const alertsEl = document.getElementById("lrfCalcFieldAlerts");
    const rigTipEl = document.getElementById("lrfRigFieldTip");
    const lureTipEl = document.getElementById("lrfLureFieldTip");

    const peSelect = document.getElementById("lrfCalcPe");
    const terrainSelect = document.getElementById("lrfCalcTerrain");
    const rodSelect = document.getElementById("lrfLureRod");
    const fishSelect = document.getElementById("lrfLureFish");
    const depthSelect = document.getElementById("lrfLureDepth");
    const windSelect = document.getElementById("lrfLureWind");
    const mainCitySelect = document.getElementById("lrfCitySelect");

    const geoCache = new Map();
    let pickerBackdrop = null;
    let pickerMap = null;
    let pickerMarker = null;
    let pickerRadiusCircle = null;
    let pickerSavedLayer = null;
    let pickerSatLayer = null;
    let pickerOsmLayer = null;
    let pickerIsSat = true;
    let pickerInertEls = [];
    let pickerLastTrigger = null;
    let pickerSelected = { lat: 41.0422, lon: 29.0083, name: "" };

    const setSyncStatus = (msg, isErr = false) => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.classList.toggle("is-error", Boolean(isErr));
    };

    const loadSavedSpots = () => {
      try {
        const raw = localStorage.getItem(SPOTS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) return [];
        return parsed.filter((s) => {
          if (!s || typeof s !== "object" || !String(s.name || "").trim()) return false;
          if (s.lat === null || s.lat === undefined || String(s.lat).trim() === "") return false;
          if (s.lon === null || s.lon === undefined || String(s.lon).trim() === "") return false;
          const latNum = Number(s.lat);
          const lonNum = Number(s.lon);
          return Number.isFinite(latNum) && latNum >= -90 && latNum <= 90 && Number.isFinite(lonNum) && lonNum >= -180 && lonNum <= 180;
        });
      } catch {
        return [];
      }
    };

    /* ── 1. KAYITLI MERALARI ARAÇ 1 VE ARAÇ 4 SEÇİCİLERİNE SENKRONLA ── */
    const populateQuickSelects = () => {
      const spots = loadSavedSpots();

      // Araç 1 şehir listesine "Kayıtlı Meralarım" grubu ekle/güncelle
      if (mainCitySelect) {
        const prevMain = mainCitySelect.value;
        const oldGroup = mainCitySelect.querySelector('optgroup[data-lrf-saved-group="true"]');
        if (oldGroup) oldGroup.remove();
        if (spots.length > 0) {
          const grp = document.createElement("optgroup");
          grp.label = "★ Kayıtlı Meralarım";
          grp.setAttribute("data-lrf-saved-group", "true");
          spots.forEach((s) => {
            const opt = document.createElement("option");
            opt.value = `${Number(s.lat).toFixed(5)},${Number(s.lon).toFixed(5)}`;
            opt.textContent = `★ ${s.name}`;
            grp.appendChild(opt);
          });
          mainCitySelect.insertBefore(grp, mainCitySelect.children[1] || null);
        }
        if (prevMain) {
          mainCitySelect.value = prevMain;
          if (mainCitySelect.value !== prevMain) mainCitySelect.value = "";
        }
      }

      // Araç 4 hızlı seçicisini Araç 1 şehirleri + Kayıtlı Meralarım ile doldur
      if (quickSpotSelect && mainCitySelect) {
        const currentVal = quickSpotSelect.value;
        lrfClearNode(quickSpotSelect);
        const defOpt = document.createElement("option");
        defOpt.value = "";
        defOpt.textContent = spots.length > 0 ? "Kayıtlı Mera / Şehir Seç" : "Kıyı Şehri Seç";
        quickSpotSelect.appendChild(defOpt);

        Array.from(mainCitySelect.querySelectorAll("optgroup")).forEach((srcGrp) => {
          quickSpotSelect.appendChild(srcGrp.cloneNode(true));
        });
        if (currentVal) {
          quickSpotSelect.value = currentVal;
          if (quickSpotSelect.value !== currentVal) quickSpotSelect.value = "";
        }
      }

      // Picker modal açıksa veya oluşturulmuşsa şehir seçicisi ve kayıtlı pinleri güncelle
      if (pickerBackdrop) {
        syncPickerCitySelect();
        syncPickerSavedMarkers();
      }
    };

    /* ── 2. KART İÇİ AKILLI MANUEL + KONUMLU SAHA NOTLARI ── */
    let suppressInlineTips = false;
    const updateInlineCardTips = () => {
      if (suppressInlineTips) return;
      if (rigTipEl && peSelect && terrainSelect) {
        const pe = Number(peSelect.value);
        const terr = terrainSelect.value;
        if (terr === "rocky" && pe <= 0.2) {
          rigTipEl.innerHTML = "<strong>Saha Notu:</strong> PE #0.2 çok incedir; sert midyeli/kayalık merada lideri 100+ cm tutup kalama ayarını yumuşak bırak, her 5–10 atışta lider ucunu parmakla kontrol et.";
        } else if (terr === "rocky") {
          rigTipEl.innerHTML = "<strong>Saha Notu:</strong> Sert kayalık ve taş dolguda takılmayı azaltmak için Cheburashka + offset (gizli uçlu) iğne tercih edebilir, düğüm olarak FG kullanabilirsin.";
        } else if (terr === "finesse") {
          rigTipEl.innerHTML = "<strong>Saha Notu:</strong> Açık ve sakin kumluk suda ince florokarbon lider (60–80 cm) hem atış erimini artırır hem berrak suda yemi doğal gösterir.";
        } else {
          rigTipEl.innerHTML = "<strong>Saha Notu:</strong> Karma kıyı ve mendirek uçlarında 75–95 cm lider hem sürtünme koruması hem de rahat atış dengesi sunar.";
        }
      }

      if (lureTipEl && rodSelect && fishSelect && depthSelect && windSelect) {
        const rod = Number(rodSelect.value);
        const fish = fishSelect.value;
        const depth = depthSelect.value;
        const wind = windSelect.value;

        if (depth === "shallow" && wind === "strong") {
          lureTipEl.innerHTML = "<strong>Takılma Uyarısı:</strong> Sığ suda rüzgar yüzünden gramajı artırmak sahteyi dibe erken oturtur; Dart jig head ile hızlı topla veya yüzen (floating) maket/su üstü dene.";
        } else if (depth === "shallow" && fish === "mirmir") {
          lureTipEl.innerHTML = '<strong>Zemin Güvenliği:</strong> Sığ kumlukta dip tararken trakonya/varsam ihtimaline karşı balığı asla çıplak elle tutma (<a href="zehirli-baliklar.html">İlk Yardım</a>).';
        } else if (rod === 5 && wind === "strong" && (depth === "deep" || depth === "xdeep")) {
          lureTipEl.innerHTML = "<strong>Kamış Limiti:</strong> 0.5–5 gr XUL kamış sert rüzgarlı derin merada üst sınırına yaklaşır; 3–4 gr mikro metal jig ile daha temiz erim alırsın.";
        } else if ((depth === "deep" || depth === "xdeep") && (fish === "istavrit" || fish === "levrek")) {
          lureTipEl.innerHTML = "<strong>Derinlik İpucu:</strong> Derin kıyılarda balık her zaman dipte olmaz; önce 3–5 saniye sayarak orta suyu (pelajik) tara, vuruş yoksa kademeli dibe in.";
        } else if (fish === "iskorpit" || fish === "eskina") {
          lureTipEl.innerHTML = '<strong>Dip Stratejisi:</strong> Taş arası vuruşlarda tasmayı geciktirme; iskorpit dikenlerine karşı maşa kullan (<a href="zehirli-baliklar.html">Zehirli Balıklar</a>).';
        } else {
          lureTipEl.innerHTML = "<strong>Aksiyon İpucu:</strong> Atış sonrası sahte dibe inerken ipi gergin tut; LRF vuruşlarının büyük bölümü serbest düşüş (fall) anında gelir.";
        }
      }
    };

    [peSelect, terrainSelect, rodSelect, fishSelect, depthSelect, windSelect].forEach((el) => {
      if (el) el.addEventListener("change", updateInlineCardTips);
    });
    updateInlineCardTips();

    /* ── 3. TÜRKİYE GENELİ 4 KATMANLI KIYI, EĞİM & DİP PROFİLİ ANALİZİ ── */
    const analyzeCoastalProfile = async (lat, lon) => {
      const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)}`;
      const cachedEntry = geoCache.get(cacheKey);
      if (cachedEntry && (!cachedEntry.expiresAt || cachedEntry.expiresAt > Date.now())) {
        return cachedEntry.data;
      }

      const isIstBogaz = lat >= 41.005 && lat <= 41.24 && lon >= 28.975 && lon <= 29.155;
      const canBogazCenterLon = 26.2 + (lat - 40.0) * 1.22;
      const isCanBogaz = lat >= 39.98 && lat <= 40.45 && lon >= 26.15 && lon <= 26.76 && Math.abs(lon - canBogazCenterLon) <= 0.085;
      const isAntalyaCliff = lat >= 36.84 && lat <= 36.9 && lon >= 30.67 && lon <= 30.78;

      // 5 Noktalı ~150m Kıyı Eğimi Sorgusu (Open-Meteo Elevation — ücretsiz & hızlı)
      const dLat = 0.00135;
      const dLon = 0.00135 / Math.max(0.2, Math.cos((lat * Math.PI) / 180));
      const elevLats = [lat, lat + dLat, lat - dLat, lat, lat].map((v) => v.toFixed(5)).join(",");
      const elevLons = [lon, lon, lon, lon + dLon, lon - dLon].map((v) => v.toFixed(5)).join(",");
      const elevUrl = `https://api.open-meteo.com/v1/elevation?latitude=${elevLats}&longitude=${elevLons}`;

      // OpenStreetMap Overpass 250m Kıyı Yapısı Taraması (node + way + relation)
      const overpassQuery = `[out:json][timeout:3];(nwr(around:250,${lat.toFixed(5)},${lon.toFixed(5)})["natural"~"beach|cliff|bare_rock|rock|reef|shingle|sand|coastline"];nwr(around:250,${lat.toFixed(5)},${lon.toFixed(5)})["man_made"~"breakwater|pier|groyne|jetty"];nwr(around:250,${lat.toFixed(5)},${lon.toFixed(5)})["leisure"~"marina|slipway"];);out tags;`;

      const fetchWithTimeout = (url, opts = {}, ms = 3200) => {
        const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        const tid = ctrl ? window.setTimeout(() => ctrl.abort(), ms) : null;
        return fetch(url, ctrl ? { ...opts, signal: ctrl.signal } : opts)
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null)
          .finally(() => {
            if (tid) window.clearTimeout(tid);
          });
      };

      const fetchOverpassWithFallback = async (query) => {
        const endpoints = [
          "https://overpass-api.de/api/interpreter",
          "https://overpass.kumi.systems/api/interpreter",
        ];
        const opts = {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: `data=${encodeURIComponent(query)}`,
        };
        for (const endpoint of endpoints) {
          const res = await fetchWithTimeout(endpoint, opts, 3500);
          if (res && Array.isArray(res.elements)) return res;
        }
        return null;
      };

      const [elevData, osmData] = await Promise.all([
        fetchWithTimeout(elevUrl, {}, 3000),
        fetchOverpassWithFallback(overpassQuery),
      ]);

      // Eğim hesapla
      let minElev = null;
      let maxElev = null;
      let relief = null;
      let isAllZeroSea = false;
      if (elevData && Array.isArray(elevData.elevation) && elevData.elevation.length >= 5) {
        const vals = elevData.elevation
          .filter((v) => v !== null && v !== undefined && String(v).trim() !== "")
          .map(Number)
          .filter((n) => Number.isFinite(n));
        if (vals.length) {
          minElev = Math.min(...vals);
          maxElev = Math.max(...vals);
          relief = maxElev - minElev;
          isAllZeroSea = vals.length >= 5 && minElev === 0 && maxElev === 0;
        }
      }

      // OSM kıyı etiketlerini sınıflandır
      const hasOsmData = Boolean(osmData && Array.isArray(osmData.elements));
      const tags = hasOsmData ? osmData.elements.map((e) => e.tags || {}) : [];
      const hasBreakwater = tags.some((t) => ["breakwater", "groyne"].includes(t.man_made));
      const hasPier = tags.some((t) => ["pier", "jetty"].includes(t.man_made) || ["marina", "slipway"].includes(t.leisure));
      const hasRock = tags.some((t) => ["cliff", "bare_rock", "rock", "reef"].includes(t.natural));
      const hasBeach = tags.some((t) => ["beach", "sand", "shingle"].includes(t.natural) || t.surface === "sand");
      const hasCoastline = tags.some((t) => t.natural === "coastline");
      const hasAnyCoastalTag = hasBreakwater || hasPier || hasRock || hasBeach || hasCoastline;

      // Kara içi (şehir/ev/ofis) koruması:
      // Gerçek kıyı ve falez noktalarında 150m çevredeki 5 noktadan en az biri deniz seviyesine temas eder (minElev <= 3) veya 250m içinde OSM kıyı etiketi bulunur.
      // Şehir içi yokuş/mahallelerde (OSM yanıt verdiyse kıyı etiketi yok + minElev > 1; Overpass düşerse tüm 5 nokta > 15m) kara içi sayılır.
      const touchesSeaLevel = minElev !== null && minElev <= 3;
      const isCoastalPoint = hasAnyCoastalTag || isAllZeroSea || touchesSeaLevel;
      const isInland = minElev !== null && !hasAnyCoastalTag && !isAllZeroSea && (hasOsmData ? minElev > 3 : minElev > 15);
      // API yanıt verdiyse gerçek kıyı verisi önceliklidir; Overpass/eğim servisi yoğun veya kısmi kaldığında bölgesel Boğaz/falez profili yedek olarak devreye girer.
      const canUseRegionalFallback = !isInland && (isCoastalPoint || !hasOsmData);
      const isActiveIstBogaz = canUseRegionalFallback && isIstBogaz;
      const isActiveCanBogaz = canUseRegionalFallback && isCanBogaz;
      const hasApiBeachOnly = hasOsmData && hasBeach && !hasRock && !hasBreakwater;
      const hasApiFlatShallow = relief !== null && !isAllZeroSea && relief < 5 && maxElev <= 4 && !hasBreakwater && !hasPier && !isActiveIstBogaz && !isActiveCanBogaz;
      const isActiveAntalyaCliff = canUseRegionalFallback && isAntalyaCliff && !hasApiFlatShallow;
      const hasApiShallowProfile = hasApiFlatShallow || (hasApiBeachOnly && (relief === null || relief < 10));

      // Zemin & Derinlik Karar Ağacı
      let terrain = "balanced";
      let terrainLabel = "Karma Kıyı Yapısı";
      let depth = "mid";
      let depthLabel = "Orta Derinlik (2–5 m)";
      const alerts = [];

      if (isInland) {
        terrainLabel = "Kara İçi Konum";
        depthLabel = "Kıyı Dışı / Manuel Seçim";
        alerts.push({
          tone: "info",
          title: "📍 Kıyıdan İçeride Görünüyorsun (Kara İçi Konum)",
          desc: "Hava ve rüzgar verileri çekildi ancak bulunduğun nokta sahil çizgisinden içeride. Kesin zemin ve derinlik analizi için 'Haritadan Kıyı Seç' ile avlanacağın sahile dokunabilirsin.",
        });
      } else {
        if ((isActiveIstBogaz || isActiveCanBogaz) && hasApiBeachOnly) {
          terrain = "finesse";
          terrainLabel = isActiveIstBogaz ? (hasApiShallowProfile ? "İstanbul Boğazı • Kumluk / Sığ Kıyı" : "İstanbul Boğazı • Kumluk Kıyı") : hasApiShallowProfile ? "Çanakkale Boğazı • Kumluk / Sığ Kıyı" : "Çanakkale Boğazı • Kumluk Kıyı";
          alerts.push({
            tone: "warn",
            title: "🌊 Boğaz Kıyısı • Akıntılı Kumsal",
            desc: "Bu nokta harita verisinde kumluk/plaj görünüyor ancak boğaz akıntısı hafif silikonları erken sürükleyebilir. Akıntıya çapraz atış yapıp dibe takılmadan tara.",
          });
        } else if (isActiveIstBogaz || isActiveCanBogaz) {
          terrain = "rocky";
          terrainLabel = isActiveIstBogaz ? "İstanbul Boğazı • Akıntılı & Midyeli" : "Çanakkale Boğazı • Akıntılı & Taşlık";
          alerts.push({
            tone: "warn",
            title: "🌊 Boğaz Akıntısı & Midyeli Zemin",
            desc: "Yanal akıntı sahteyi erken sürükler ve midyeli taşlar ince lideri aşındırır. Gramajı bir kademe artırıp akıntıya 45° açıyla atış yap, liderini sık kontrol et.",
          });
        } else if ((hasRock || hasBreakwater) && hasBeach) {
          terrain = "balanced";
          terrainLabel = "Kumluk–Kayalık Geçiş Hattı";
          alerts.push({
            tone: "gold",
            title: "✨ Kumluk–Kayalık Altın Geçiş Sınırı",
            desc: "Bu noktada kumsal ile kayalık/mendirek yan yana. Tam geçiş sınırına atış yapmak mırmır, levrek ve eşkina için en yüksek vuruş şansını verir.",
          });
        } else if ((isActiveAntalyaCliff && !hasApiBeachOnly) || hasRock || hasBreakwater) {
          terrain = "rocky";
          terrainLabel = hasBreakwater ? "Mendirek / Taş Dolgu Hattı" : "Sert Kayalık / Falez Kıyısı";
        } else if (hasBeach) {
          terrain = "finesse";
          terrainLabel = "Kumluk / Açık Kumsal";
        } else if (hasPier) {
          terrain = "balanced";
          terrainLabel = "İskele / Liman Çevresi";
          alerts.push({
            tone: "gold",
            title: "⚓ İskele & Gölge Sınırı Avantajı",
            desc: "İskele ayakları ve gece lamba gölgeleri istavrit, eşkina ve levrek için doğal pusu hattıdır. Önce 3–5 sn sayarak orta suyu tara.",
          });
        } else if (isCoastalPoint && relief !== null && relief >= 16) {
          terrain = "rocky";
          terrainLabel = "Dik Kıyı / Kayalık Uzantı";
        } else if (relief !== null && !isAllZeroSea && relief < 5 && maxElev <= 4) {
          terrain = "finesse";
          terrainLabel = "Düz Kıyı / Kumluk Eğilim";
        }

        if (hasBreakwater) {
          alerts.push({
            tone: "warn",
            title: "🪨 Mendirek / Su Altı Taş Bloğu Sınırı",
            desc: "Kıyıya 3–4 metre kala su altı taş blokları başlar. Sahteyi kıyıya tam yaklaştırmadan kamış ucunu dikleştirip erken sudan kes.",
          });
        }

        if (hasApiShallowProfile) {
          depth = "shallow";
          depthLabel = "Sığ & Yavaş Derinleşen (0–2 m)";
          alerts.push({
            tone: "warn",
            title: "🏖️ Sığ Zemin & Erken Takılma Riski",
            desc: "Kıyı eğimi oldukça düz ve sığ görünüyor. 2 gr üzeri jig head dibe hemen oturup takılabilir; 0.8–1.5 gr hafif gramaj veya yüzen (floating) maket tercih et.",
          });
        } else if (hasApiBeachOnly) {
          depth = "mid";
          depthLabel = "Orta Derinlik (2–5 m)";
          alerts.push({
            tone: "info",
            title: "🌊 Orta Derinlik (2–5 m) • Katman & Süzülüş Notu",
            desc: "Kumsal kıyı önünde eğim kademeli ilerliyor. Sahteyi 3–6 saniye sayarak orta suya indir, dur-kalk ve süzülüş anındaki vuruşlara odaklan.",
          });
        } else if ((isActiveAntalyaCliff && !hasApiBeachOnly) || isActiveIstBogaz || (isCoastalPoint && relief !== null && relief >= 18 && !hasBeach)) {
          depth = "deep";
          depthLabel = "Ani Derinleşen / Derin (5 m+)";
          alerts.push({
            tone: "danger",
            title: "📉 Ani Derinleşme Uyarısı (Dik Kıyı Profili)",
            desc: "Kıyı önü hızla derinleşebilir. Sahteyi tamamen dibe oturtmak için uzun süre bekleme; önce orta suyu (pelajik) tara ve düşüş (fall) anındaki vuruşlara odaklan.",
          });
        } else if (isActiveCanBogaz) {
          depth = "deep";
          depthLabel = "Derin Boğaz Hattı (5 m+)";
          alerts.push({
            tone: "info",
            title: "🌊 Derin Boğaz Hattı (5 m+) • Katman & Akıntı Notu",
            desc: "Boğaz kıyısı hızla derinleşir; güçlü yanal akıntıda sahteyi dibe oturtmak için gereksiz beklemeden 4–6 sn sayarak orta suyu ve düşüş anını tara.",
          });
        } else {
          alerts.push({
            tone: "info",
            title: "🌊 Orta Derinlik (2–5 m) • Katman & Süzülüş Notu",
            desc: "Kıyı profili dengeli ve orta derinlik (2–5 m) bandında seyrediyor. Sahteyi 3–6 saniye sayarak orta suya indir, dur-kalk ve süzülüş anındaki vuruşlara odaklan.",
          });
        }

        if (terrain === "finesse" && depth === "shallow") {
          alerts.push({
            tone: "danger",
            title: "⚠️ Kumlu Sığ Kıyı: Trakonya / Varsam Uyarısı",
            desc: "Sığ kumluk tabanda dipte sürünen silikonlara trakonya gelebilir; balığı asla çıplak elle tutma, maşa kullan.",
            linkHref: "zehirli-baliklar.html",
            linkLabel: "İlk Yardım Rehberi →",
          });
        } else if (terrain === "rocky") {
          alerts.push({
            tone: "warn",
            title: "⚠️ Kayalık Zemin: İskorpit / Zehirli Dip Balığı Uyarısı",
            desc: "Kayalık ve mendirek taşlarında iskorpit (Ege/Akdeniz'de sokar ve aslan balığı) sık gelir; özellikle gece avında balığa çıplak elle dokunma, maşa kullan.",
            linkHref: "zehirli-baliklar.html",
            linkLabel: "İlk Yardım Rehberi →",
          });
        }
      }

      const hasGeoData = Boolean(elevData || osmData);
      const hasCompleteGeoData = Boolean(elevData && osmData);
      const result = { terrain, terrainLabel, depth, depthLabel, relief, isInland, isBogaz: isActiveIstBogaz || isActiveCanBogaz, hasGeoData, hasRegionalOverride: isActiveIstBogaz || isActiveCanBogaz || isActiveAntalyaCliff, alerts };
      if (hasCompleteGeoData) {
        geoCache.set(cacheKey, { data: result, expiresAt: 0 });
      } else if (hasGeoData) {
        geoCache.set(cacheKey, { data: result, expiresAt: Date.now() + 60000 });
      }
      return result;
    };

    /* ── 4. ARAÇ 4'Ü KONUM + CANLI HAVA VERİSİYLE GÜNCELLE ── */
    let calcAnalysisSeq = 0;
    let calcBusyCount = 0;

    const updateCalcControlsDisabled = () => {
      const busy = calcBusyCount > 0;
      if (gpsBtn) gpsBtn.disabled = busy;
      if (pickMapBtn) pickMapBtn.disabled = busy;
      if (quickSpotSelect) quickSpotSelect.disabled = busy;
    };

    const beginCalcBusy = () => {
      calcBusyCount += 1;
      updateCalcControlsDisabled();
    };

    const endCalcBusy = () => {
      calcBusyCount = Math.max(0, calcBusyCount - 1);
      updateCalcControlsDisabled();
    };

    const applyAnalysisToCalculators = async (lat, lon, label, liveWeather = undefined) => {
      const reqId = ++calcAnalysisSeq;
      beginCalcBusy();
      try {
        setSyncStatus(`${label} için kıyı yapısı, eğim ve hava dengesi analiz ediliyor...`);
        const profile = await analyzeCoastalProfile(lat, lon);
        if (reqId !== calcAnalysisSeq) return;

        let windLevel = null;
        const cond = liveWeather === undefined ? window.lrfLiveSpotConditions : liveWeather;
        if (cond && cond.active && (cond.effectiveWind !== null || cond.windSpeed !== null)) {
          const w =
            typeof cond.effectiveWind === "number" && !Number.isNaN(cond.effectiveWind)
              ? cond.effectiveWind
              : cond.windSpeed;
          const wv = cond.waveHeight || 0;
          const cur = cond.currentVelocity || 0;
          if (w >= 18 || wv >= 0.65 || cur >= 0.75 || profile.isBogaz) {
            windLevel = "strong";
          } else if (w < 8 && wv < 0.25 && cur < 0.35) {
            windLevel = "calm";
          } else {
            windLevel = "light";
          }
        } else if (profile.isBogaz) {
          windLevel = "strong";
        }

        const pickSmartTargetFish = (terrainKey, liveCond) => {
          const tagMatchers = [
            { match: "istavrit", val: "istavrit" },
            { match: "iskorpit", val: "iskorpit" },
            { match: "eşkina", val: "eskina" },
            { match: "mırmır", val: "mirmir" },
            { match: "levrek", val: "levrek" },
            { match: "lüfer", val: "lufer" },
            { match: "çinekop", val: "lufer" },
            { match: "sarıkanat", val: "lufer" },
            { match: "çipura", val: "cipura" },
            { match: "karagöz", val: "karagoz" },
            { match: "sargoz", val: "karagoz" },
            { match: "kaya balığı", val: "kayabaligi" },
            { match: "barbun", val: "barbun" },
            { match: "mercan", val: "mercan" },
            { match: "lahoz", val: "lahoz" },
          ];
          const activeVals = [];
          const rawTags = liveCond && Array.isArray(liveCond.targetSpeciesTags) ? liveCond.targetSpeciesTags : [];
          rawTags.forEach((t) => {
            const lower = String(t).toLocaleLowerCase("tr-TR");
            const hit = tagMatchers.find((m) => lower.includes(m.match));
            if (hit && !activeVals.includes(hit.val)) activeVals.push(hit.val);
          });
          if (terrainKey === "rocky") {
            const rockyPref = ["eskina", "karagoz", "iskorpit", "lahoz", "levrek", "kayabaligi", "cipura", "mercan", "lufer", "istavrit"];
            const hit = rockyPref.find((v) => activeVals.includes(v));
            return hit || activeVals[0] || "iskorpit";
          }
          if (terrainKey === "finesse") {
            const sandyPref = ["mirmir", "cipura", "barbun", "levrek", "istavrit", "lufer", "karagoz"];
            const hit = sandyPref.find((v) => activeVals.includes(v));
            return hit || activeVals[0] || "mirmir";
          }
          return activeVals[0] || "istavrit";
        };

        if (!profile.isInland) {
          if (terrainSelect) terrainSelect.value = profile.terrain;
          if (depthSelect) depthSelect.value = profile.depth;
          if (fishSelect) {
            const smartFish = pickSmartTargetFish(profile.terrain, cond);
            if (smartFish && fishSelect.querySelector(`option[value="${smartFish}"]`)) {
              fishSelect.value = smartFish;
            }
          }
          const spotDepthEl = document.getElementById("lrfSpotDepthSelect");
          if (spotDepthEl && spotDepthEl.value !== profile.depth) {
            spotDepthEl.value = profile.depth;
          }
          if (typeof window.lrfRefreshSpotAdvice === "function") {
            window.lrfRefreshSpotAdvice();
          }
        }
        if (windSelect && windLevel) {
          windSelect.value = windLevel;
        }

        suppressInlineTips = true;
        try {
          if (terrainSelect) terrainSelect.dispatchEvent(new Event("change"));
          if (fishSelect) fishSelect.dispatchEvent(new Event("change"));
          if (windSelect) {
            windSelect.dispatchEvent(new Event("change"));
          } else if (depthSelect) {
            depthSelect.dispatchEvent(new Event("change"));
          }
        } finally {
          suppressInlineTips = false;
        }
        updateInlineCardTips();

        window.lrfLastGeoProfile = {
          lat: Number(lat),
          lon: Number(lon),
          terrainLabel: profile.terrainLabel,
          depthLabel: profile.depthLabel,
        };
        if (typeof window.lrfSyncPickerRadiusHud === "function") window.lrfSyncPickerRadiusHud();

        if (summaryEl) {
          lrfClearNode(summaryEl);
          const pills = [
            { txt: `📍 ${label}`, cls: "lrf-calc-terrain-pill--cyan" },
            { txt: `Zemin: ${profile.terrainLabel}`, cls: "" },
            { txt: `Derinlik: ${profile.depthLabel}`, cls: "lrf-calc-terrain-pill--teal" },
          ];
          if (cond && cond.active && cond.windSpeed !== null) {
            const gustTxt =
              typeof cond.windGusts === "number" && !Number.isNaN(cond.windGusts) && cond.windGusts >= cond.windSpeed + 3
                ? ` (Hamle ${Math.round(cond.windGusts)})`
                : "";
            pills.push({ txt: `Rüzgar: ${cond.windSpeed.toFixed(1)} km/s${gustTxt}`, cls: "" });
          }
          if (cond && cond.active && cond.currentKmh !== null && cond.currentKmh !== undefined) {
            const curTag = cond.currentSource === "live" ? "Canlı" : cond.isChannel ? "Kanal Tahmini" : "Tahmini";
            pills.push({ txt: `Akıntı: ${cond.currentKmh.toFixed(1)} km/s (${curTag})`, cls: "lrf-calc-terrain-pill--teal" });
          }
          if (cond && cond.active && cond.seaTemp !== null) {
            pills.push({ txt: `Su: ${cond.seaTemp.toFixed(1)} °C`, cls: "lrf-calc-terrain-pill--cyan" });
          }
          pills.forEach((p) => {
            const sp = document.createElement("span");
            sp.className = `lrf-calc-terrain-pill ${p.cls}`.trim();
            sp.textContent = p.txt;
            summaryEl.appendChild(sp);
          });
          summaryEl.hidden = false;
        }

        if (alertsEl) {
          lrfClearNode(alertsEl);
          const alertList = [...profile.alerts];
          if (cond && cond.active && cond.windSpeed !== null && cond.windSpeed >= 22 && !profile.isBogaz) {
            alertList.push({
              tone: "warn",
              title: `💨 Kuvvetli Rüzgar (${cond.windSpeed.toFixed(1)} km/s)`,
              desc: "İnce örgü ipte ip karnı oluşur; kamış ucunu suya yakın tutup atış sonrası boşluğu hızlıca al.",
            });
          }
          if (alertList.length > 0) {
            const alertPriority = { danger: 0, warn: 1, gold: 2, info: 3 };
            alertList.sort((a, b) => (alertPriority[a.tone] ?? 4) - (alertPriority[b.tone] ?? 4));
            alertList.slice(0, 3).forEach((item) => {
              const box = document.createElement("div");
              const toneCls = item.tone === "warn" ? "lrf-field-alert--warn" : item.tone === "danger" ? "lrf-field-alert--danger" : item.tone === "gold" ? "lrf-field-alert--gold" : "";
              box.className = `lrf-field-alert ${toneCls}`.trim();
              const t = document.createElement("strong");
              t.className = "lrf-field-alert__title";
              t.textContent = item.title;
              const d = document.createElement("p");
              d.className = "lrf-field-alert__desc";
              d.textContent = item.desc;
              if (item.linkHref && item.linkLabel) {
                d.appendChild(document.createTextNode(" "));
                const a = document.createElement("a");
                a.href = item.linkHref;
                a.textContent = item.linkLabel;
                d.appendChild(a);
              }
              box.append(t, d);
              alertsEl.appendChild(box);
            });
            alertsEl.hidden = false;
          } else {
            alertsEl.hidden = true;
          }
        }

        if (!profile.hasGeoData && profile.hasRegionalOverride) {
          setSyncStatus(`${label} için harita/eğim servisi şu an yoğun; bölgesel kıyı profili uygulandı. Birkaç saniye sonra tekrar deneyebilir veya alttan ince ayar yapabilirsin.`);
        } else if (!profile.hasGeoData) {
          setSyncStatus(`${label} için harita/eğim servisi şu an yoğun; canlı hava verisiyle varsayılan orta profil uygulandı. Birkaç saniye sonra tekrar deneyebilir veya alttan ince ayar yapabilirsin.`);
        } else {
          setSyncStatus(`${label} için hesaplayıcılar güncellendi — istersen alttaki kutucuklardan ince ayar yapabilirsin.`);
        }
      } finally {
        endCalcBusy();
      }
    };

    window.lrfSyncCalculatorsFromSpot = applyAnalysisToCalculators;

    let fullSyncSeq = 0;

    const runFullLocationSync = async (lat, lon, label) => {
      const nLat = Number(lat);
      const nLon = Number(lon);
      if (!Number.isFinite(nLat) || !Number.isFinite(nLon)) return;
      const syncId = ++fullSyncSeq;
      beginCalcBusy();
      try {
        setSyncStatus(`${label} için canlı hava, deniz ve kıyı yapısı çekiliyor...`);
        if (typeof window.lrfFetchSpotAnalysis === "function") {
          const status = await window.lrfFetchSpotAnalysis(nLat.toFixed(4), nLon.toFixed(4), label);
          if (syncId !== fullSyncSeq || status === "aborted") return;
          if (status !== "ok") {
            await applyAnalysisToCalculators(nLat, nLon, label, null);
          }
        } else {
          await applyAnalysisToCalculators(nLat, nLon, label, null);
        }
      } finally {
        endCalcBusy();
      }
    };

    /* ── 5. GPS BUTONU & HIZLI SEÇİCİ ── */
    if (gpsBtn) {
      gpsBtn.addEventListener("click", () => {
        if (!window.isSecureContext && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
          setSyncStatus("GPS konumu tarayıcı güvenliği gereği yalnızca HTTPS (canlı site) veya localhost üzerinden çalışır; 'Haritadan Kıyı Seç'i kullanabilirsin.", true);
          return;
        }
        if (!("geolocation" in navigator)) {
          setSyncStatus("Tarayıcın konum özelliğini desteklemiyor; 'Haritadan Kıyı Seç' veya şehir listesini kullanabilirsin.", true);
          return;
        }
        const geoSyncSeq = ++fullSyncSeq;
        const startAnalysisSeq = calcAnalysisSeq;
        if (quickSpotSelect) quickSpotSelect.value = "";
        if (mainCitySelect) mainCitySelect.value = "";
        beginCalcBusy();
        setSyncStatus("Konum izni bekleniyor...");

        const isStaleGeo = () => geoSyncSeq !== fullSyncSeq || startAnalysisSeq !== calcAnalysisSeq;

        const onOk = async (pos) => {
          try {
            if (isStaleGeo()) return;
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            await runFullLocationSync(lat, lon, `Konumun (${lat.toFixed(4)}, ${lon.toFixed(4)})`);
          } catch {
            if (!isStaleGeo()) {
              setSyncStatus("Konum analizi sırasında beklenmeyen bir hata oluştu.", true);
            }
          } finally {
            endCalcBusy();
          }
        };

        navigator.geolocation.getCurrentPosition(
          onOk,
          (err) => {
            if (isStaleGeo()) {
              endCalcBusy();
              return;
            }
            if (err && err.code === 1) {
              setSyncStatus("Konum izni reddedildi; 'Haritadan Kıyı Seç' veya listeden şehir seçebilirsin.", true);
              endCalcBusy();
              return;
            }
            navigator.geolocation.getCurrentPosition(
              onOk,
              () => {
                if (!isStaleGeo()) {
                  setSyncStatus("Konum alınamadı; 'Haritadan Kıyı Seç' ile kıyı noktanı işaretleyebilirsin.", true);
                }
                endCalcBusy();
              },
              { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
            );
          },
          { enableHighAccuracy: true, timeout: 7000, maximumAge: 60000 },
        );
      });
    }

    const parseLatLonPair = (rawVal) => {
      if (!rawVal || typeof rawVal !== "string") return null;
      const parts = rawVal.split(",");
      if (parts.length !== 2) return null;
      const latStr = parts[0].trim();
      const lonStr = parts[1].trim();
      if (!latStr || !lonStr) return null;
      const lat = Number(latStr);
      const lon = Number(lonStr);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      return { lat, lon };
    };

    const findMatchingCoordOptionValue = (selectEl, targetLat, targetLon) => {
      if (!selectEl || !Number.isFinite(targetLat) || !Number.isFinite(targetLon)) return "";
      let bestVal = "";
      let bestDist = 0.00015;
      Array.from(selectEl.options).forEach((opt) => {
        const parsed = parseLatLonPair(opt.value);
        if (!parsed) return;
        const dist = Math.max(Math.abs(parsed.lat - targetLat), Math.abs(parsed.lon - targetLon));
        if (dist < bestDist) {
          bestDist = dist;
          bestVal = opt.value;
        }
      });
      return bestVal;
    };

    if (quickSpotSelect) {
      quickSpotSelect.addEventListener("change", () => {
        const parsed = parseLatLonPair(quickSpotSelect.value);
        if (!parsed) return;
        if (mainCitySelect) {
          const nextMainVal = quickSpotSelect.value;
          mainCitySelect.value = nextMainVal;
          if (mainCitySelect.value !== nextMainVal) mainCitySelect.value = "";
        }
        const opt = quickSpotSelect.options[quickSpotSelect.selectedIndex];
        const label = opt ? opt.textContent.replace(/^★\s*/, "") : "Seçili Mera";
        runFullLocationSync(parsed.lat, parsed.lon, label);
      });
    }

    /* ── 6. ON-DEMAND HARİTADAN KIYI SEÇİCİ MODALI (0 KB AÇILIŞ YÜKÜ, WCAG 2.2 AA) ── */
    const setPickerBackgroundInert = (shouldInert) => {
      if (shouldInert) {
        pickerInertEls = [];
        Array.from(document.body.children).forEach((child) => {
          if (child === pickerBackdrop || child.tagName === "SCRIPT" || child.hasAttribute("inert")) return;
          child.setAttribute("inert", "");
          pickerInertEls.push(child);
        });
      } else {
        pickerInertEls.forEach((el) => el.removeAttribute("inert"));
        pickerInertEls = [];
      }
    };

    const updatePickerPin = (la, lo, customName = "", panMap = false, zoom = null) => {
      pickerSelected = { lat: la, lon: lo, name: customName };
      if (pickerMarker) pickerMarker.setLatLng([la, lo]);
      if (pickerRadiusCircle) {
        pickerRadiusCircle.setLatLng([la, lo]);
        if (typeof window.lrfSyncPickerRadiusHud === "function") window.lrfSyncPickerRadiusHud();
      }
      if (pickerMap && panMap) {
        pickerMap.setView([la, lo], zoom || Math.max(pickerMap.getZoom(), 13), { animate: true });
      }
      const badge = pickerBackdrop ? pickerBackdrop.querySelector("#lrfPickerCoordBadge") : null;
      if (badge) {
        badge.textContent = customName ? `Seçili Mera: ${customName} (${la.toFixed(4)}, ${lo.toFixed(4)})` : `Seçili Nokta: ${la.toFixed(5)}, ${lo.toFixed(5)}`;
      }
    };

    const syncPickerCitySelect = () => {
      const citySel = pickerBackdrop ? pickerBackdrop.querySelector("#lrfPickerCitySelect") : null;
      if (!citySel || !mainCitySelect) return;
      const prevVal = citySel.value;
      lrfClearNode(citySel);
      const defOpt = document.createElement("option");
      defOpt.value = "";
      defOpt.textContent = "Şehre / Meraya Git...";
      citySel.appendChild(defOpt);
      Array.from(mainCitySelect.querySelectorAll("optgroup")).forEach((g) => {
        citySel.appendChild(g.cloneNode(true));
      });
      if (prevVal) {
        citySel.value = prevVal;
        if (citySel.value !== prevVal) citySel.value = "";
      }
    };

    const syncPickerSavedMarkers = () => {
      if (!pickerMap || !pickerSavedLayer || !window.L) return;
      pickerSavedLayer.clearLayers();
      loadSavedSpots().forEach((s, i) => {
        const rawLa = Number(s.lat);
        const rawLo = Number(s.lon);
        if (!Number.isFinite(rawLa) || !Number.isFinite(rawLo) || rawLa < -90 || rawLa > 90 || rawLo < -180 || rawLo > 180) return;
        const la = Math.max(-85, Math.min(85, rawLa));
        const lo = ((((rawLo + 180) % 360) + 360) % 360) - 180;
        const sIcon = window.L.divIcon({
          className: "lrf-leaflet-pin-icon lrf-leaflet-pin-icon--saved",
          html: `<span class="lrf-leaflet-saved-badge">${i + 1}</span>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });
        window.L.marker([la, lo], { icon: sIcon })
          .addTo(pickerSavedLayer)
          .on("click", () => {
            updatePickerPin(la, lo, s.name, false);
            const citySel = pickerBackdrop ? pickerBackdrop.querySelector("#lrfPickerCitySelect") : null;
            if (citySel) {
              const spotVal = `${la.toFixed(5)},${lo.toFixed(5)}`;
              citySel.value = spotVal;
              if (citySel.value !== spotVal) citySel.value = "";
            }
          });
      });
    };

    const handlePickerKeydown = (e) => {
      if (!pickerBackdrop || !pickerBackdrop.classList.contains("is-open")) return;
      if (lrfIsModalBackKey(e)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeCoastPickerModal();
        return;
      }
      if (e.key === "Tab") {
        const focusables = Array.from(pickerBackdrop.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'));
        if (focusables.length > 0) {
          const firstEl = focusables[0];
          const lastEl = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          } else if (!e.shiftKey && document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          } else if (!pickerBackdrop.contains(document.activeElement)) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      }
    };

    const closeCoastPickerModal = () => {
      if (!pickerBackdrop) return;
      pickerBackdrop.classList.remove("is-open");
      pickerBackdrop.setAttribute("inert", "");
      document.removeEventListener("keydown", handlePickerKeydown, true);
      setPickerBackgroundInert(false);
      document.documentElement.style.overflow = "";
      if (pickerLastTrigger && typeof pickerLastTrigger.focus === "function") {
        pickerLastTrigger.focus();
        pickerLastTrigger = null;
      }
    };

    const openCoastPickerModal = async (triggerEl) => {
      pickerLastTrigger = triggerEl || pickMapBtn;

      if (!pickerBackdrop) {
        pickerBackdrop = document.createElement("div");
        pickerBackdrop.className = "lrf-report-backdrop";
        pickerBackdrop.id = "lrfCoastPickerBackdrop";
        pickerBackdrop.setAttribute("role", "dialog");
        pickerBackdrop.setAttribute("aria-modal", "true");
        pickerBackdrop.setAttribute("aria-labelledby", "lrfCoastPickerTitle");

        pickerBackdrop.innerHTML = `
          <div class="lrf-report-modal lrf-picker-modal">
            <div class="lrf-report-modal__head">
              <h3 id="lrfCoastPickerTitle" class="lrf-report-modal__title">Haritadan Kıyı Noktası Seç</h3>
              <button type="button" class="lrf-report-modal__close" id="lrfPickerCloseBtn" aria-label="Pencereyi kapat">&times;</button>
            </div>
            <p class="lrf-report-modal__desc">Avlanacağın mendirek, kayalık veya kumsal çizgisine dokun; dip yapısı, derinlik eğimi ve canlı rüzgar iki hesaplayıcıya otomatik aktarılsın.</p>
            <div class="lrf-picker-toolbar">
              <span id="lrfPickerCoordBadge" class="lrf-badge lrf-badge--blue lrf-badge--sm">Seçili Nokta: 41.04220, 29.00830</span>
              <div class="lrf-picker-toolbar__right">
                <label for="lrfPickerCitySelect" class="lrf-sr-only">Şehir veya kayıtlı meraya odaklan</label>
                <select id="lrfPickerCitySelect" class="lrf-tool-select lrf-picker-city-select"></select>
                <button type="button" id="lrfPickerLayerBtn" class="lrf-checklist-reset" aria-pressed="true">Harita Görünümüne Geç</button>
              </div>
            </div>
            <p id="lrfPickerStatus" class="lrf-report-modal__status" role="status" aria-live="polite"></p>
            <div class="lrf-picker-map-stage">
              <div id="lrfPickerMapMount" class="lrf-picker-map-box"></div>
              <aside id="lrfPickerHud" class="lrf-picker-hud" aria-hidden="true"></aside>
            </div>
            <div class="lrf-report-modal__actions">
              <button type="button" id="lrfPickerApplyBtn" class="lrf-tool-btn" disabled>Bu Noktayı Analiz Et</button>
            </div>
          </div>
        `;
        document.body.appendChild(pickerBackdrop);

        pickerBackdrop.querySelector("#lrfPickerCloseBtn").addEventListener("click", closeCoastPickerModal);
        pickerBackdrop.addEventListener("click", (e) => {
          if (e.target === pickerBackdrop) closeCoastPickerModal();
        });

        /* keydown dinleyicisi modal açılırken eklenip kapanırken kaldırılır */

        pickerBackdrop.querySelector("#lrfPickerCitySelect").addEventListener("change", (e) => {
          const parsed = parseLatLonPair(e.currentTarget.value);
          if (!parsed) return;
          const opt = e.currentTarget.options[e.currentTarget.selectedIndex];
          const nm = opt ? opt.textContent.replace(/^★\s*/, "") : "";
          updatePickerPin(parsed.lat, parsed.lon, nm, true, 13);
        });

        pickerBackdrop.querySelector("#lrfPickerLayerBtn").addEventListener("click", (e) => {
          if (!pickerMap || !pickerSatLayer || !pickerOsmLayer) return;
          if (pickerIsSat) {
            pickerMap.removeLayer(pickerSatLayer);
            pickerOsmLayer.addTo(pickerMap);
            pickerIsSat = false;
            e.currentTarget.textContent = "Uydu Görünümüne Geç";
            e.currentTarget.setAttribute("aria-pressed", "false");
          } else {
            pickerMap.removeLayer(pickerOsmLayer);
            pickerSatLayer.addTo(pickerMap);
            pickerIsSat = true;
            e.currentTarget.textContent = "Harita Görünümüne Geç";
            e.currentTarget.setAttribute("aria-pressed", "true");
          }
        });

        pickerBackdrop.querySelector("#lrfPickerApplyBtn").addEventListener("click", () => {
          const targetLabel = pickerSelected.name ? pickerSelected.name : `Seçili Kıyı (${pickerSelected.lat.toFixed(4)}, ${pickerSelected.lon.toFixed(4)})`;
          const pickerCitySel = pickerBackdrop.querySelector("#lrfPickerCitySelect");
          const explicitVal = pickerSelected.name && pickerCitySel && pickerCitySel.value ? pickerCitySel.value : "";
          if (mainCitySelect) {
            const nextMainVal = pickerSelected.name ? explicitVal || findMatchingCoordOptionValue(mainCitySelect, pickerSelected.lat, pickerSelected.lon) : "";
            mainCitySelect.value = nextMainVal;
            if (mainCitySelect.value !== nextMainVal) mainCitySelect.value = "";
          }
          if (quickSpotSelect) {
            const nextQuickVal = pickerSelected.name ? explicitVal || findMatchingCoordOptionValue(quickSpotSelect, pickerSelected.lat, pickerSelected.lon) : "";
            quickSpotSelect.value = nextQuickVal;
            if (quickSpotSelect.value !== nextQuickVal) quickSpotSelect.value = "";
          }
          closeCoastPickerModal();
          runFullLocationSync(pickerSelected.lat, pickerSelected.lon, targetLabel);
        });
      }

      syncPickerCitySelect();
      setPickerBackgroundInert(true);
      pickerBackdrop.removeAttribute("inert");
      document.documentElement.style.overflow = "hidden";
      pickerBackdrop.classList.add("is-open");
      document.removeEventListener("keydown", handlePickerKeydown, true);
      document.addEventListener("keydown", handlePickerKeydown, true);

      const closeBtn = pickerBackdrop.querySelector("#lrfPickerCloseBtn");
      const pickerStatusEl = pickerBackdrop.querySelector("#lrfPickerStatus");
      const applyBtn = pickerBackdrop.querySelector("#lrfPickerApplyBtn");
      if (closeBtn) closeBtn.focus();

      if (!pickerMap && typeof window.lrfEnsureLeafletLoaded !== "function") {
        const errMsg = "Harita yükleme modülü bulunamadı. Sayfayı yenileyip tekrar deneyebilirsin.";
        if (pickerStatusEl) {
          pickerStatusEl.textContent = errMsg;
          pickerStatusEl.classList.add("lrf-tool-status--error");
        }
        if (applyBtn) applyBtn.disabled = true;
        setSyncStatus(errMsg, true);
      } else if (!pickerMap && typeof window.lrfEnsureLeafletLoaded === "function") {
        if (applyBtn) applyBtn.disabled = true;
        if (pickerStatusEl) {
          pickerStatusEl.textContent = "Harita yükleniyor...";
          pickerStatusEl.classList.remove("lrf-tool-status--error");
        }
        try {
          const L = await window.lrfEnsureLeafletLoaded();
          if (!pickerBackdrop.classList.contains("is-open") || pickerMap) return;
          const mount = pickerBackdrop.querySelector("#lrfPickerMapMount");

          if (window.lrfLiveSpotConditions && Number.isFinite(window.lrfLiveSpotConditions.lat) && Number.isFinite(window.lrfLiveSpotConditions.lon)) {
            pickerSelected = {
              lat: window.lrfLiveSpotConditions.lat,
              lon: window.lrfLiveSpotConditions.lon,
              name: window.lrfLiveSpotConditions.label || "",
            };
          }

          pickerMap = L.map(mount, { center: [pickerSelected.lat, pickerSelected.lon], zoom: 14, worldCopyJump: true, keyboard: false });
          if (mount) mount.setAttribute("tabindex", "-1");
          pickerSatLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, noWrap: true, attribution: "Uydu: Esri" }).addTo(pickerMap);
          pickerOsmLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, noWrap: true, attribution: "&copy; OpenStreetMap" });
          pickerSavedLayer = L.layerGroup().addTo(pickerMap);

          const icon = L.divIcon({
            className: "lrf-leaflet-pin-icon lrf-leaflet-pin-icon--svg",
            html: '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="rgba(0,188,212,0.16)" stroke="#ffffff" stroke-width="2"/><circle cx="16" cy="16" r="11" fill="none" stroke="#00bcd4" stroke-width="1.4"/><line x1="16" y1="1.5" x2="16" y2="6.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><line x1="16" y1="25.5" x2="16" y2="30.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><line x1="1.5" y1="16" x2="6.5" y2="16" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><line x1="25.5" y1="16" x2="30.5" y2="16" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="16" r="4.8" fill="#ea580c" stroke="#ffffff" stroke-width="2"/></svg>',
            iconSize: [32, 32],
            iconAnchor: [16, 16],
          });
          pickerMarker = L.marker([pickerSelected.lat, pickerSelected.lon], { icon, draggable: true, zIndexOffset: 300 }).addTo(pickerMap);
          pickerRadiusCircle = L.circle([pickerSelected.lat, pickerSelected.lon], {
            radius: 250,
            color: "#00bcd4",
            weight: 1.8,
            dashArray: "6 5",
            fillColor: "#00bcd4",
            fillOpacity: 0.08,
            interactive: false,
          }).addTo(pickerMap);
          window.lrfSyncPickerRadiusHud = () => {
            const hudEl = pickerBackdrop ? pickerBackdrop.querySelector("#lrfPickerHud") : document.getElementById("lrfPickerHud");
            if (!hudEl || typeof window.lrfRenderPickerHudHtml !== "function") return;
            const c = pickerRadiusCircle ? pickerRadiusCircle.getLatLng() : { lat: pickerSelected.lat, lng: pickerSelected.lon };
            hudEl.innerHTML = window.lrfRenderPickerHudHtml(c.lat, c.lng);
          };
          window.lrfSyncPickerRadiusHud();

          pickerMarker.on("drag", () => {
            const p = pickerMarker.getLatLng().wrap();
            if (pickerRadiusCircle) {
              pickerRadiusCircle.setLatLng([p.lat, p.lng]);
              if (typeof window.lrfSyncPickerRadiusHud === "function") window.lrfSyncPickerRadiusHud();
            }
          });

          pickerMap.on("click", (ev) => {
            const p = ev.latlng.wrap();
            updatePickerPin(p.lat, p.lng, "", false);
            const citySel = pickerBackdrop ? pickerBackdrop.querySelector("#lrfPickerCitySelect") : null;
            if (citySel) citySel.value = "";
            if (mount && typeof mount.blur === "function") mount.blur();
          });
          if (mount) {
            mount.addEventListener("keydown", (ev) => {
              if (document.activeElement !== mount || !pickerMap) return;
              if (ev.key === "Enter" || ev.key === " ") {
                ev.preventDefault();
                const center = pickerMap.getCenter().wrap();
                updatePickerPin(center.lat, center.lng, "", false);
                const citySel = pickerBackdrop ? pickerBackdrop.querySelector("#lrfPickerCitySelect") : null;
                if (citySel) citySel.value = "";
              }
            });
          }
          pickerMarker.on("dragend", () => {
            const p = pickerMarker.getLatLng().wrap();
            updatePickerPin(p.lat, p.lng, "", false);
            const citySel = pickerBackdrop ? pickerBackdrop.querySelector("#lrfPickerCitySelect") : null;
            if (citySel) citySel.value = "";
          });

          updatePickerPin(pickerSelected.lat, pickerSelected.lon, pickerSelected.name, false);
          const initCitySel = pickerBackdrop.querySelector("#lrfPickerCitySelect");
          if (initCitySel) {
            initCitySel.value = findMatchingCoordOptionValue(initCitySel, pickerSelected.lat, pickerSelected.lon);
          }
          syncPickerSavedMarkers();
          if (pickerStatusEl) pickerStatusEl.textContent = "";
          if (applyBtn) applyBtn.disabled = false;

          if ("ResizeObserver" in window && mount) {
            let pickerResizeRaf = null;
            const pickerResizeObserver = new ResizeObserver(() => {
              if (!pickerMap || !pickerBackdrop || !pickerBackdrop.classList.contains("is-open")) return;
              if (pickerResizeRaf) window.cancelAnimationFrame(pickerResizeRaf);
              pickerResizeRaf = window.requestAnimationFrame(() => {
                pickerResizeRaf = null;
                if (pickerMap) {
                  const centerBefore = pickerMap.getCenter();
                  pickerMap.invalidateSize({ animate: false });
                  pickerMap.setView(centerBefore, pickerMap.getZoom(), { animate: false });
                }
              });
            });
            pickerResizeObserver.observe(mount);
          }

          window.setTimeout(() => {
            if (pickerMap) pickerMap.invalidateSize({ animate: false });
          }, 220);
        } catch {
          const errMsg = "Harita kütüphanesi yüklenemedi; internet bağlantını kontrol edip pencereyi yeniden açabilirsin.";
          if (pickerStatusEl) {
            pickerStatusEl.textContent = errMsg;
            pickerStatusEl.classList.add("lrf-tool-status--error");
          }
          if (applyBtn) applyBtn.disabled = true;
          setSyncStatus(errMsg, true);
        }
      } else if (pickerMap) {
        if (pickerStatusEl) {
          pickerStatusEl.textContent = "";
          pickerStatusEl.classList.remove("lrf-tool-status--error");
        }
        if (applyBtn) applyBtn.disabled = false;
        if (window.lrfLiveSpotConditions && window.lrfLiveSpotConditions.active && Number.isFinite(window.lrfLiveSpotConditions.lat) && Number.isFinite(window.lrfLiveSpotConditions.lon)) {
          updatePickerPin(window.lrfLiveSpotConditions.lat, window.lrfLiveSpotConditions.lon, window.lrfLiveSpotConditions.label || "", true, 14);
          const reopenCitySel = pickerBackdrop.querySelector("#lrfPickerCitySelect");
          if (reopenCitySel) {
            reopenCitySel.value = findMatchingCoordOptionValue(reopenCitySel, window.lrfLiveSpotConditions.lat, window.lrfLiveSpotConditions.lon);
          }
        }
        syncPickerSavedMarkers();
        window.setTimeout(() => {
          if (pickerMap) pickerMap.invalidateSize({ animate: false });
        }, 180);
      }
    };

    const spotPickMapBtnRef = document.getElementById("lrfSpotPickMapBtn");
    if (pickMapBtn) {
      pickMapBtn.addEventListener("click", () => openCoastPickerModal(pickMapBtn));
    }
    if (spotPickMapBtnRef) {
      spotPickMapBtnRef.addEventListener("click", () => openCoastPickerModal(spotPickMapBtnRef));
    }

    window.lrfRunFullLocationSync = runFullLocationSync;
    window.lrfRefreshSavedSpotSelects = populateQuickSelects;
    populateQuickSelects();
  })();

  /* ==========================================================================
   🧭 MODÜL 2 & 3: 6S BASINÇ SPARKLINE + RÜZGAR & AKINTI VEKTÖR PUSULASI
   ========================================================================== */
  (() => {
    let lastSparkArgs = { series: null, trend: "neutral" };
    let lastCompassData = null;

    const drawPressureSparkline = (series, trend = "neutral") => {
      const canvas = document.getElementById("lrfPressureSparkCanvas");
      if (!canvas) return;
      lastSparkArgs = { series, trend };

      const wrap = canvas.parentElement;
      const cssW = Math.max(220, (wrap ? wrap.clientWidth : canvas.clientWidth) || 320);
      const cssH = Math.max(68, (wrap ? wrap.clientHeight : canvas.clientHeight) || 82);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      // Koyu okyanus telemetri arka planı
      const bg = ctx.createLinearGradient(0, 0, 0, cssH);
      bg.addColorStop(0, "#071824");
      bg.addColorStop(0.55, "#0b2436");
      bg.addColorStop(1, "#071724");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssW, cssH);

      if (!Array.isArray(series) || series.length < 2) {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(18, cssH / 2);
        ctx.lineTo(cssW - 18, cssH / 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#94a3b8";
        ctx.font = cssW < 340 ? "600 10.5px Inter, system-ui, sans-serif" : "600 11px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        if (cssW < 340) {
          ctx.fillText("Konum seçildiğinde 6 saatlik", cssW / 2, cssH / 2 - 11, cssW - 24);
          ctx.fillText("basınç eğrisi burada çizilir", cssW / 2, cssH / 2 + 16, cssW - 24);
        } else {
          ctx.fillText("Konum seçildiğinde 6 saatlik basınç eğrisi burada çizilir", cssW / 2, cssH / 2 - 7, cssW - 28);
        }
        return;
      }

      const palette = {
        falling: { stroke: "#22d3ee", glow: "rgba(34, 211, 238, 0.65)", fillTop: "rgba(34, 211, 238, 0.26)", fillBot: "rgba(34, 211, 238, 0.01)" },
        rising: { stroke: "#fb923c", glow: "rgba(251, 146, 60, 0.65)", fillTop: "rgba(251, 146, 60, 0.24)", fillBot: "rgba(251, 146, 60, 0.01)" },
        storm: { stroke: "#f87171", glow: "rgba(248, 113, 113, 0.65)", fillTop: "rgba(248, 113, 113, 0.26)", fillBot: "rgba(248, 113, 113, 0.01)" },
        stable: { stroke: "#38bdf8", glow: "rgba(56, 189, 248, 0.65)", fillTop: "rgba(56, 189, 248, 0.22)", fillBot: "rgba(56, 189, 248, 0.01)" },
        neutral: { stroke: "#2dd4bf", glow: "rgba(45, 212, 191, 0.65)", fillTop: "rgba(45, 212, 191, 0.22)", fillBot: "rgba(45, 212, 191, 0.01)" },
      };
      const colors = palette[trend] || palette.neutral;

      const padL = 44;
      const padR = 46;
      const padT = 14;
      const padB = 18;
      const plotW = cssW - padL - padR;
      const plotH = cssH - padT - padB;

      const vals = series.map((p) => p.val);
      const minV = Math.min(...vals);
      const maxV = Math.max(...vals);
      const span = Math.max(1.2, maxV - minV);
      const lo = minV - span * 0.18;
      const hi = maxV + span * 0.18;

      const coords = series.map((p, idx) => {
        const x = padL + (plotW * idx) / (series.length - 1);
        const y = padT + plotH * (1 - (p.val - lo) / (hi - lo));
        return { x, y, val: p.val, offset: p.offset };
      });

      // Subtle reference line at start value
      ctx.strokeStyle = "rgba(100, 116, 139, 0.18)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(padL, coords[0].y);
      ctx.lineTo(cssW - padR, coords[0].y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Area fill
      const grad = ctx.createLinearGradient(0, padT, 0, cssH - padB);
      grad.addColorStop(0, colors.fillTop);
      grad.addColorStop(1, colors.fillBot);
      ctx.beginPath();
      ctx.moveTo(coords[0].x, cssH - padB);
      coords.forEach((pt) => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(coords[coords.length - 1].x, cssH - padB);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Main trend line with telemetry glow
      ctx.save();
      ctx.shadowColor = colors.glow || colors.stroke;
      ctx.shadowBlur = 7;
      ctx.beginPath();
      coords.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 2.3;
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.restore();

      // Points
      coords.forEach((pt, idx) => {
        const isLast = idx === coords.length - 1;
        ctx.save();
        if (isLast) {
          ctx.shadowColor = colors.glow || colors.stroke;
          ctx.shadowBlur = 8;
        }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isLast ? 4.2 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = isLast ? colors.stroke : "#071824";
        ctx.fill();
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = 1.7;
        ctx.stroke();
        ctx.restore();
      });

      // Left (-6s) & Right (Şimdi) labels
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 9.5px Inter, system-ui, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(`${coords[0].val.toFixed(0)}`, padL - 6, coords[0].y + 3);
      ctx.textAlign = "left";
      ctx.fillStyle = colors.stroke;
      ctx.font = "700 10px Inter, system-ui, sans-serif";
      ctx.fillText(`${coords[coords.length - 1].val.toFixed(0)}`, cssW - padR + 6, coords[coords.length - 1].y + 3);

      // Bottom time ticks
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 9px Inter, system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("-6s", padL, cssH - 4);
      ctx.textAlign = "center";
      ctx.fillText("-3s", padL + plotW / 2, cssH - 4);
      ctx.textAlign = "right";
      ctx.fillText("Şimdi", cssW - padR, cssH - 4);
    };

    let liveCompassActive = false;
    let liveCompassHeading = null;
    let liveCompassTarget = null;
    let liveCompassRafId = 0;
    let liveCompassBoundHandler = null;
    let liveCompassEventName = null;

    const getRelDirectionText = (targetDeg, headingDeg) => {
      if (targetDeg === null || headingDeg === null) return "";
      const rel = ((targetDeg - headingDeg) % 360 + 360) % 360;
      if (rel <= 22.5 || rel > 337.5) return "Karşıdan";
      if (rel <= 67.5) return "Ön Sağdan";
      if (rel <= 112.5) return "Sağdan";
      if (rel <= 157.5) return "Arka Sağdan";
      if (rel <= 202.5) return "Arkadan";
      if (rel <= 247.5) return "Arka Soldan";
      if (rel <= 292.5) return "Soldan";
      return "Ön Soldan";
    };

    const getRelFlowText = (flowDeg, headingDeg) => {
      if (flowDeg === null || headingDeg === null) return "";
      const rel = ((flowDeg - headingDeg) % 360 + 360) % 360;
      if (rel <= 22.5 || rel > 337.5) return "İleriye (Denize)";
      if (rel <= 67.5) return "Sağ İleriye";
      if (rel <= 112.5) return "Sağa Doğru";
      if (rel <= 157.5) return "Sağ Geriye";
      if (rel <= 202.5) return "Kıyıya (Sana)";
      if (rel <= 247.5) return "Sol Geriye";
      if (rel <= 292.5) return "Sola Doğru";
      return "Sol İleriye";
    };

    const getCardinalShort = (deg) => {
      const dirs = ["K", "KD", "D", "GD", "G", "GB", "B", "KB"];
      const idx = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
      return dirs[idx];
    };

    const drawVectorCompass = (data) => {
      const canvas = document.getElementById("lrfVectorCompassCanvas");
      if (!canvas) return;
      lastCompassData = data;

      const dial = canvas.parentElement;
      const size = Math.max(120, (dial ? dial.clientWidth : canvas.clientWidth) || 144);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(size * dpr) || canvas.height !== Math.round(size * dpr)) {
        canvas.width = Math.round(size * dpr);
        canvas.height = Math.round(size * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const r = size / 2 - 14;

      const isRotated = liveCompassActive && liveCompassHeading !== null;
      const rotRad = isRotated ? (-liveCompassHeading * Math.PI) / 180 : 0;

      // Koyu okyanus telemetri radar zemini
      const dialBg = ctx.createRadialGradient(cx, cy, 4, cx, cy, size / 2);
      dialBg.addColorStop(0, "#0d2b40");
      dialBg.addColorStop(0.72, "#071824");
      dialBg.addColorStop(1, "#05111a");
      ctx.fillStyle = dialBg;
      ctx.fillRect(0, 0, size, size);

      // Concentric rings
      [1, 0.65, 0.32].forEach((scale, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r * scale, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 0 ? (isRotated ? "rgba(34, 211, 238, 0.58)" : "rgba(56, 189, 248, 0.32)") : "rgba(148, 163, 184, 0.16)";
        ctx.lineWidth = idx === 0 ? (isRotated ? 1.5 : 1.2) : 1;
        ctx.stroke();
      });

      // Fixed top heading pointer when live compass is active
      if (isRotated) {
        ctx.fillStyle = "#f87171";
        ctx.beginPath();
        ctx.moveTo(cx, 1);
        ctx.lineTo(cx - 4.5, 8);
        ctx.lineTo(cx + 4.5, 8);
        ctx.closePath();
        ctx.fill();
      }

      ctx.save();
      if (isRotated) {
        ctx.translate(cx, cy);
        ctx.rotate(rotRad);
        ctx.translate(-cx, -cy);
      }

      // 30° telemetri derece çentikleri
      for (let d = 0; d < 360; d += 30) {
        if (d % 90 === 0) continue;
        const tRad = ((d - 90) * Math.PI) / 180;
        ctx.strokeStyle = "rgba(148, 163, 184, 0.24)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(tRad) * (r - 3.5), cy + Math.sin(tRad) * (r - 3.5));
        ctx.lineTo(cx + Math.cos(tRad) * r, cy + Math.sin(tRad) * r);
        ctx.stroke();
      }

      // Crosshairs
      ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - r, cy);
      ctx.lineTo(cx + r, cy);
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx, cy + r);
      ctx.stroke();

      // Cardinal letters (stay upright even when dial rotates)
      const cardinals = [
        { txt: "K", x: cx, y: 10, col: isRotated ? "#f87171" : "#38bdf8" },
        { txt: "G", x: cx, y: size - 10, col: "#cbd5e1" },
        { txt: "D", x: size - 10, y: cy, col: "#cbd5e1" },
        { txt: "B", x: 10, y: cy, col: "#cbd5e1" },
      ];
      ctx.font = "700 10px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      cardinals.forEach((c) => {
        ctx.save();
        ctx.translate(c.x, c.y);
        if (isRotated) ctx.rotate(-rotRad);
        ctx.fillStyle = c.col;
        ctx.fillText(c.txt, 0, 0);
        ctx.restore();
      });

      const badgeEl = document.getElementById("lrfCompassBadge");
      const windTextEl = document.getElementById("lrfCompassWindText");
      const curTextEl = document.getElementById("lrfCompassCurrentText");
      const insightEl = document.getElementById("lrfCompassInsight");

      // Akıntı oku: merkezden akış yönüne (TO) dışa doğru çizilir
      const drawOutgoingArrow = (deg, lengthRatio, color) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const len = r * lengthRatio;
        const x2 = cx + Math.cos(rad) * len;
        const y2 = cy + Math.sin(rad) * len;
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        const head = 7;
        const a1 = rad + Math.PI * 0.82;
        const a2 = rad - Math.PI * 0.82;
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 + Math.cos(a1) * head, y2 + Math.sin(a1) * head);
        ctx.lineTo(x2 + Math.cos(a2) * head, y2 + Math.sin(a2) * head);
        ctx.closePath();
        ctx.fill();
      };

      // Rüzgar oku: meteorolojik geliş yönünden (FROM) merkeze doğru eserek itme yönünü gösterir
      const drawIncomingArrow = (fromDeg, lengthRatio, color) => {
        const fromRad = ((fromDeg - 90) * Math.PI) / 180;
        const len = r * lengthRatio;
        const xStart = cx + Math.cos(fromRad) * len;
        const yStart = cy + Math.sin(fromRad) * len;
        const tipOffset = 6;
        const xTip = cx + Math.cos(fromRad) * tipOffset;
        const yTip = cy + Math.sin(fromRad) * tipOffset;
        const pushRad = fromRad + Math.PI;

        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(xStart, yStart);
        ctx.lineTo(xTip, yTip);
        ctx.stroke();

        // Kuyruk noktası (rüzgarın geldiği kenar)
        ctx.beginPath();
        ctx.arc(xStart, yStart, 2.4, 0, Math.PI * 2);
        ctx.fill();

        const head = 7;
        const a1 = pushRad + Math.PI * 0.82;
        const a2 = pushRad - Math.PI * 0.82;
        ctx.beginPath();
        ctx.moveTo(xTip, yTip);
        ctx.lineTo(xTip + Math.cos(a1) * head, yTip + Math.sin(a1) * head);
        ctx.lineTo(xTip + Math.cos(a2) * head, yTip + Math.sin(a2) * head);
        ctx.closePath();
        ctx.fill();
      };

      if (!data || (data.windDir === null && data.currentDir === null)) {
        ctx.restore();
        ctx.beginPath();
        ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "#94a3b8";
        ctx.fill();
        if (badgeEl) badgeEl.textContent = "Veri Bekleniyor";
        if (windTextEl) windTextEl.textContent = "--";
        if (curTextEl) curTextEl.textContent = "--";
        if (insightEl) insightEl.textContent = "Konum veya kıyı şehri seçildiğinde rüzgar ve akıntı açıları tek pusulada çizilir.";
        return;
      }

      if (data.windDir !== null) {
        const wRatio = Math.min(0.92, Math.max(0.45, (data.windSpeed || 8) / 30));
        ctx.save();
        ctx.shadowColor = "rgba(251, 146, 60, 0.7)";
        ctx.shadowBlur = 7;
        drawIncomingArrow(data.windDir, wRatio, "#fb923c");
        ctx.restore();
      }
      if (data.currentDir !== null) {
        const cRatio = Math.min(0.92, Math.max(0.42, (data.currentKmh || 0.8) / 3.2));
        ctx.save();
        ctx.shadowColor = "rgba(56, 189, 248, 0.7)";
        ctx.shadowBlur = 7;
        drawOutgoingArrow(data.currentDir, cRatio, "#38bdf8");
        ctx.restore();
      }
      ctx.restore();

      // Center pivot
      ctx.beginPath();
      ctx.arc(cx, cy, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = "#e0f2fe";
      ctx.fill();
      ctx.strokeStyle = "#071824";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      if (windTextEl) {
        const wRel = isRotated && data.windDir !== null ? ` • ${getRelDirectionText(data.windDir, liveCompassHeading)}` : "";
        windTextEl.textContent = data.windSpeed !== null ? `${data.windSpeed.toFixed(1)} km/s • ${data.windLabel} (geliş)${wRel}` : "--";
      }
      if (curTextEl) {
        const cRel = isRotated && data.currentDir !== null ? ` • ${getRelFlowText(data.currentDir, liveCompassHeading)}` : "";
        curTextEl.textContent = data.currentKmh !== null ? `${data.currentKmh.toFixed(1)} km/s • ${data.currentLabel} (akış)${cRel}` : "Veri yok";
      }

      if (data.windDir !== null && data.currentDir !== null) {
        // Fiziksel itme açısı farkı: windDir geliş yönü olduğundan rüzgarın ittiği yön (windDir + 180)° ile akıntının aktığı yön karşılaştırılır
        const windPushDir = ((data.windDir + 180) % 360 + 360) % 360;
        let diff = Math.abs(windPushDir - data.currentDir) % 360;
        if (diff > 180) diff = 360 - diff;
        if (diff <= 45) {
          if (badgeEl) badgeEl.textContent = "Aynı Yön Vektörü";
          if (insightEl) insightEl.textContent = "Rüzgar ve akıntı aynı yöne itiyor; silikon hızlı sürüklenir, jig head gramajını +0.5 gr artırıp açıyı kontrol et.";
        } else if (diff >= 135) {
          if (badgeEl) badgeEl.textContent = "Zıt Yön / Çırpıntı";
          if (insightEl) insightEl.textContent = "Rüzgar akıntıya karşı esiyor; yüzey çırpıntısı artabilir ancak sahte su içinde daha kontrollü asılı kalır.";
        } else {
          if (badgeEl) badgeEl.textContent = "Çapraz Vektör";
          if (insightEl) insightEl.textContent = "Rüzgar ve akıntı çapraz açıda; ip boşluğu (karın) oluşmaması için kamış ucunu suya yakın tut.";
        }
      } else {
        if (badgeEl) badgeEl.textContent = "Canlı Vektör";
        if (insightEl) insightEl.textContent = "Rüzgar yönü aktif olarak çizildi; kıyı akıntısı bu noktada mevcut değil.";
      }
    };

    let lastMicroData = null;

    const setupMicroCanvas = (id) => {
      const canvas = document.getElementById(id);
      if (!canvas) return null;
      const box = canvas.parentElement;
      const cssW = Math.max(100, (box ? box.clientWidth : canvas.clientWidth) || 150);
      const cssH = Math.max(30, (box ? box.clientHeight : canvas.clientHeight) || 38);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      return { ctx, w: cssW, h: cssH };
    };

    const drawMiniDial = (id, deg, color, mode = "to") => {
      const m = setupMicroCanvas(id);
      if (!m) return;
      const { ctx, w, h } = m;
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) / 2 - 2.5;

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = "#f8fafc";
      ctx.fill();
      ctx.strokeStyle = "rgba(100, 116, 139, 0.28)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // North tick
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx, cy - r + 3.5);
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      if (deg === null || Number.isNaN(deg)) {
        ctx.beginPath();
        ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#cbd5e1";
        ctx.fill();
        return;
      }

      // mode="from" (rüzgar): geliş yönünden (deg) itiş yönüne (deg + 180) doğru bakan ok
      const arrowDeg = mode === "from" ? (deg + 180) % 360 : deg;
      const rad = ((arrowDeg - 90) * Math.PI) / 180;
      const tipX = cx + Math.cos(rad) * (r - 3.5);
      const tipY = cy + Math.sin(rad) * (r - 3.5);
      const tailX = cx - Math.cos(rad) * (r * 0.42);
      const tailY = cy - Math.sin(rad) * (r * 0.42);

      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();

      const head = 5.5;
      const a1 = rad + Math.PI * 0.8;
      const a2 = rad - Math.PI * 0.8;
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX + Math.cos(a1) * head, tipY + Math.sin(a1) * head);
      ctx.lineTo(tipX + Math.cos(a2) * head, tipY + Math.sin(a2) * head);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "#0f172a";
      ctx.fill();
    };

    const drawMetricMicros = (data) => {
      lastMicroData = data;

      // 1. Rüzgar Hızı: Mini 180° takometre yayı (0–35 km/s)
      const mw = setupMicroCanvas("lrfMicroWindSpeed");
      if (mw) {
        const { ctx, w, h } = mw;
        const cx = w / 2;
        const cy = h - 5;
        const r = Math.min(w * 0.36, h - 9);

        // Background track
        ctx.beginPath();
        ctx.arc(cx, cy, r, Math.PI, 0, false);
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.stroke();

        const spd = data && data.windSpeed !== null ? data.windSpeed : null;
        if (spd !== null) {
          const eff = data && typeof data.effectiveWind === "number" && !Number.isNaN(data.effectiveWind) ? data.effectiveWind : spd;
          const gust = data && typeof data.windGusts === "number" && !Number.isNaN(data.windGusts) ? data.windGusts : null;
          const ratio = Math.min(1, Math.max(0.04, spd / 35));
          const col = eff <= 12 ? "#0d9488" : eff <= 22 ? "#f59e0b" : "#dc2626";
          const endAngle = Math.PI + Math.PI * ratio;

          if (gust !== null && gust >= spd + 3) {
            const gustRatio = Math.min(1, Math.max(ratio, gust / 35));
            const gustAngle = Math.PI + Math.PI * gustRatio;
            ctx.beginPath();
            ctx.arc(cx, cy, r, endAngle, gustAngle, false);
            ctx.strokeStyle = gust >= 28 ? "rgba(220, 38, 38, 0.42)" : "rgba(245, 158, 11, 0.45)";
            ctx.lineWidth = 5;
            ctx.lineCap = "round";
            ctx.stroke();

            const gx = cx + Math.cos(gustAngle) * r;
            const gy = cy + Math.sin(gustAngle) * r;
            ctx.beginPath();
            ctx.arc(gx, gy, 2.3, 0, Math.PI * 2);
            ctx.fillStyle = gust >= 28 ? "#dc2626" : "#d97706";
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(cx, cy, r, Math.PI, endAngle, false);
          ctx.strokeStyle = col;
          ctx.lineWidth = 5;
          ctx.lineCap = "round";
          ctx.stroke();

          // Needle
          const nx = cx + Math.cos(endAngle) * (r - 1);
          const ny = cy + Math.sin(endAngle) * (r - 1);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(nx, ny);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 1.8;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx, cy, 3, 0, Math.PI * 2);
          ctx.fillStyle = "#0f172a";
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = "#cbd5e1";
          ctx.fill();
        }
      }

      // 2. Rüzgar Yönü: Turuncu mini yön kadranı
      drawMiniDial("lrfMicroWindDir", data ? data.windDir : null, "#ea580c", "from");

      // 3. Hava & Su Sıcaklığı: Yatay ısı skalası (0°C – 35°C)
      const mt = setupMicroCanvas("lrfMicroTemp");
      if (mt) {
        const { ctx, w, h } = mt;
        const padX = 14;
        const barW = w - padX * 2;
        const barY = h / 2 + 2;
        const barH = 6;

        const grad = ctx.createLinearGradient(padX, 0, padX + barW, 0);
        grad.addColorStop(0, "#0284c7");
        grad.addColorStop(0.42, "#00bcd4");
        grad.addColorStop(0.72, "#f59e0b");
        grad.addColorStop(1, "#ea580c");

        ctx.fillStyle = grad;
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
          (typeof ctx.roundRect==="function"?ctx.roundRect(padX,barY - barH / 2,barW,barH,3):ctx.rect(padX,barY - barH / 2,barW,barH));
        } else {
          ctx.rect(padX, barY - barH / 2, barW, barH);
        }
        ctx.fill();

        const mapTempX = (val) => padX + barW * Math.min(1, Math.max(0, val / 35));

        if (data && data.airTemp !== null) {
          const ax = mapTempX(data.airTemp);
          ctx.beginPath();
          ctx.arc(ax, barY, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.strokeStyle = "#ea580c";
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = "#475569";
          ctx.font = "700 8.5px Inter, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("H", ax, barY - 7.5);
        }
        if (data && data.seaTemp !== null) {
          const sx = mapTempX(data.seaTemp);
          ctx.beginPath();
          ctx.arc(sx, barY, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = "#0077b6";
          ctx.fill();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.fillStyle = "#0077b6";
          ctx.font = "700 8.5px Inter, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("S", sx, barY + 14);
        }
      }

      // 4. Dalga Yüksekliği: Canlı sinüs dalga profili
      const mv = setupMicroCanvas("lrfMicroWave");
      if (mv) {
        const { ctx, w, h } = mv;
        const padX = 10;
        const baseY = h * 0.56;
        const wh = data && data.waveHeight !== null ? data.waveHeight : null;
        const amp = wh === null ? 1.5 : Math.min(h * 0.34, Math.max(1.8, wh * 11.5));
        const freq = wh === null ? 0.06 : 0.065 + Math.min(0.06, wh * 0.035);
        const col = wh === null ? "#94a3b8" : wh <= 0.4 ? "#00bcd4" : wh <= 0.9 ? "#0077b6" : "#ea580c";

        ctx.beginPath();
        ctx.moveTo(padX, h - 3);
        for (let x = padX; x <= w - padX; x += 2) {
          const y = baseY + Math.sin((x - padX) * freq) * amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w - padX, h - 3);
        ctx.closePath();
        const wGrad = ctx.createLinearGradient(0, baseY - amp, 0, h);
        wGrad.addColorStop(0, wh === null ? "rgba(148,163,184,0.16)" : wh > 0.9 ? "rgba(234,88,12,0.22)" : "rgba(0,188,212,0.24)");
        wGrad.addColorStop(1, "rgba(0,188,212,0.02)");
        ctx.fillStyle = wGrad;
        ctx.fill();

        ctx.beginPath();
        for (let x = padX; x <= w - padX; x += 2) {
          const y = baseY + Math.sin((x - padX) * freq) * amp;
          if (x === padX) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = col;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // 5. Deniz Akıntısı: Akış şiddeti barı + yönlü akış okları
      const mc = setupMicroCanvas("lrfMicroCurrent");
      if (mc) {
        const { ctx, w, h } = mc;
        const padX = 14;
        const barW = w - padX * 2;
        const barY = h * 0.62;
        const cur = data && data.currentKmh !== null ? data.currentKmh : null;

        // Track
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
          (typeof ctx.roundRect==="function"?ctx.roundRect(padX,barY - 3,barW,6,3):ctx.rect(padX,barY - 3,barW,6));
        } else {
          ctx.rect(padX, barY - 3, barW, 6);
        }
        ctx.fill();

        const ratio = cur === null ? 0 : Math.min(1, Math.max(0.08, cur / 3.5));
        const col = cur === null ? "#94a3b8" : cur <= 0.9 ? "#00bcd4" : cur <= 2.0 ? "#0077b6" : "#ea580c";

        if (cur !== null) {
          ctx.fillStyle = col;
          ctx.beginPath();
          if (typeof ctx.roundRect === "function") {
            (typeof ctx.roundRect==="function"?ctx.roundRect(padX,barY - 3,barW * ratio,6,3):ctx.rect(padX,barY - 3,barW * ratio,6));
          } else {
            ctx.rect(padX, barY - 3, barW * ratio, 6);
          }
          ctx.fill();
        }

        // Stream chevrons above bar (1 to 4 chevrons by current intensity)
        const chevCount = cur === null ? 2 : cur >= 2.2 ? 4 : cur >= 1.1 ? 3 : cur >= 0.4 ? 2 : 1;
        const spacing = 12;
        const startX = w / 2 - ((chevCount - 1) * spacing) / 2;
        const cy = h * 0.28;
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 0; i < chevCount; i++) {
          const x = startX + i * spacing;
          ctx.beginPath();
          ctx.moveTo(x - 3.5, cy - 3.5);
          ctx.lineTo(x + 1.5, cy);
          ctx.lineTo(x - 3.5, cy + 3.5);
          ctx.stroke();
        }
      }

      // 6. Akıntı Yönü: Mavi mini yön kadranı
      drawMiniDial("lrfMicroCurrentDir", data ? data.currentDir : null, "#0077b6", "to");
    };

    window.lrfDrawMetricMicros = drawMetricMicros;

    const initLiveCompassButton = () => {
      const btn = document.getElementById("lrfLiveCompassBtn");
      const btnText = document.getElementById("lrfLiveCompassBtnText");
      const noteEl = document.getElementById("lrfLiveCompassNote");
      if (!btn || !btnText || !noteEl) return;

      const isTouchCapable =
        (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches) ||
        "ontouchstart" in window ||
        (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0);
      const hasOrientation = typeof window !== "undefined" && "DeviceOrientationEvent" in window;

      if (!isTouchCapable || !hasOrientation) {
        btn.disabled = true;
        btn.setAttribute("aria-pressed", "false");
        btnText.textContent = "Canlı Pusula";
        noteEl.textContent = "Dokunmatik cihazda aktif";
        noteEl.classList.remove("lrf-compass-live-note--active");
        return;
      }

      btn.disabled = false;
      noteEl.textContent = "Gerçek yön için dokun";

      const stopLiveCompass = () => {
        liveCompassActive = false;
        if (liveCompassBoundHandler && liveCompassEventName) {
          window.removeEventListener(liveCompassEventName, liveCompassBoundHandler, true);
        }
        liveCompassBoundHandler = null;
        liveCompassEventName = null;
        if (liveCompassRafId) {
          cancelAnimationFrame(liveCompassRafId);
          liveCompassRafId = 0;
        }
        btn.classList.remove("lrf-compass-live-btn--active");
        btn.setAttribute("aria-pressed", "false");
        btnText.textContent = "Canlı Pusula";
        noteEl.textContent = "Sabit mod (Kuzey yukarı)";
        noteEl.classList.remove("lrf-compass-live-note--active");
        drawVectorCompass(lastCompassData);
      };

      const startSmoothLoop = () => {
        if (liveCompassRafId) return;
        const step = () => {
          if (!liveCompassActive) {
            liveCompassRafId = 0;
            return;
          }
          if (liveCompassTarget !== null) {
            if (liveCompassHeading === null) {
              liveCompassHeading = liveCompassTarget;
            } else {
              const delta = ((liveCompassTarget - liveCompassHeading + 540) % 360) - 180;
              liveCompassHeading = ((liveCompassHeading + delta * 0.2) % 360 + 360) % 360;
            }
            const rounded = Math.round(liveCompassHeading);
            noteEl.textContent = `Bakış: ${rounded}° ${getCardinalShort(rounded)}`;
            drawVectorCompass(lastCompassData);
          }
          liveCompassRafId = requestAnimationFrame(step);
        };
        liveCompassRafId = requestAnimationFrame(step);
      };

      const handleOrientation = (ev) => {
        let heading = null;
        if (typeof ev.webkitCompassHeading === "number" && !Number.isNaN(ev.webkitCompassHeading)) {
          heading = ev.webkitCompassHeading;
        } else if (ev.absolute && typeof ev.alpha === "number" && !Number.isNaN(ev.alpha)) {
          heading = (360 - ev.alpha) % 360;
        } else if (typeof ev.alpha === "number" && !Number.isNaN(ev.alpha)) {
          heading = (360 - ev.alpha) % 360;
        }
        if (heading !== null) {
          liveCompassTarget = ((heading % 360) + 360) % 360;
        }
      };

      btn.addEventListener("click", async () => {
        if (liveCompassActive) {
          stopLiveCompass();
          return;
        }

        try {
          if (
            typeof DeviceOrientationEvent !== "undefined" &&
            typeof DeviceOrientationEvent.requestPermission === "function"
          ) {
            const perm = await DeviceOrientationEvent.requestPermission();
            if (perm !== "granted") {
              noteEl.textContent = "Pusula izni reddedildi";
              return;
            }
          }
        } catch (_err) {
          noteEl.textContent = "Pusula sensörü açılamadı";
          return;
        }

        liveCompassActive = true;
        liveCompassHeading = null;
        liveCompassTarget = null;
        liveCompassBoundHandler = handleOrientation;
        liveCompassEventName = "ondeviceorientationabsolute" in window ? "deviceorientationabsolute" : "deviceorientation";
        window.addEventListener(liveCompassEventName, liveCompassBoundHandler, true);

        btn.classList.add("lrf-compass-live-btn--active");
        btn.setAttribute("aria-pressed", "true");
        btnText.textContent = "Sabitle";
        noteEl.textContent = "Sensör okunuyor...";
        noteEl.classList.add("lrf-compass-live-note--active");
        startSmoothLoop();
      });
    };

    initLiveCompassButton();


    let lastScoreData = null;
    let scoreGaugeAnimId = 0;

    const drawScoreGauge = (payload, immediate = false) => {
      const canvas = document.getElementById("lrfScoreGaugeCanvas");
      if (!canvas) return;
      lastScoreData = payload;

      const box = canvas.parentElement;
      const size = Math.max(96, (box ? box.clientWidth : canvas.clientWidth) || 118);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(size * dpr) || canvas.height !== Math.round(size * dpr)) {
        canvas.width = Math.round(size * dpr);
        canvas.height = Math.round(size * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const breakdownEl = document.getElementById("lrfScoreBreakdown");
      if (breakdownEl) {
        if (!payload || typeof payload.score !== "number" || Number.isNaN(payload.score)) {
          breakdownEl.innerHTML = "";
        } else {
          const effW =
            typeof payload.effectiveWind === "number" && !Number.isNaN(payload.effectiveWind)
              ? payload.effectiveWind
              : payload.windSpeed;
          const windProf = payload.windProfile || null;
          let wPct = 75;
          if (typeof effW === "number" && !Number.isNaN(effW)) {
            let wScore = 100;
            if (effW < 6) {
              wScore -= (6 - effW) * 1.2;
            } else if (effW > 10) {
              wScore -= (effW - 10) * 2.5 + Math.pow(Math.max(0, effW - 18), 1.35) * 1.1;
            }
            if (windProf && windProf.onshoreSwell && effW >= 16) {
              const coastalPen = windProf.key === "lodos" ? 12 : 8;
              wScore -= Math.min(20, coastalPen + Math.max(0, effW - 18) * 0.75);
            }
            wPct = Math.max(10, Math.min(100, Math.round(wScore)));
          }

          let wavePct = 75;
          if (typeof payload.waveHeight === "number" && !Number.isNaN(payload.waveHeight)) {
            const wh = payload.waveHeight;
            let wvScore = 100;
            if (wh < 0.08) {
              wvScore -= (0.08 - wh) * 35;
            } else if (wh > 0.25) {
              wvScore -= (wh - 0.25) * 48 + Math.pow(Math.max(0, wh - 0.7), 1.4) * 26;
            }
            if (typeof payload.wavePeriod === "number" && !Number.isNaN(payload.wavePeriod) && payload.wavePeriod >= 5.2 && wh >= 0.3) {
              wvScore -= Math.min(22, (payload.wavePeriod - 4.8) * 7.0);
            }
            if (typeof payload.swellHeight === "number" && !Number.isNaN(payload.swellHeight) && payload.swellHeight >= 0.45) {
              wvScore -= Math.min(18, (payload.swellHeight - 0.4) * 22);
            }
            wavePct = Math.max(10, Math.min(100, Math.round(wvScore)));
          }

          let curPct = 80;
          if (typeof payload.currentVelocity === "number" && !Number.isNaN(payload.currentVelocity)) {
            const cv = payload.currentVelocity;
            const curScore = cv <= 0.65 ? 100 - Math.max(0, cv - 0.25) * 25 : 90 - (cv - 0.65) * 72;
            curPct = Math.max(12, Math.min(100, Math.round(curScore)));
          }

          const pDiff = payload.pressureDiff;
          const curPres = payload.currentPressure;
          const wSafety = payload.weatherSafety || null;
          let presLabel = "Basınç";
          let presPct = 75;
          if (wSafety && wSafety.level === "lightning") {
            presLabel = "⚡ Fırtına";
            presPct = 12;
          } else {
            let pScore =
              pDiff === null || Number.isNaN(pDiff) ? 78 :
              pDiff < -3.5 ? 35 :
              pDiff <= -0.5 ? 95 :
              pDiff <= 0.8 ? 86 :
              pDiff < 2.2 ? 64 : 44;
            if (typeof curPres === "number" && !Number.isNaN(curPres)) {
              if (curPres < 1006) pScore -= Math.min(18, (1006 - curPres) * 1.5);
              else if (curPres > 1024) pScore -= Math.min(14, (curPres - 1024) * 1.1);
            }
            if (wSafety && wSafety.level === "heavy-rain") {
              presLabel = "Basınç/Yağış";
              pScore = Math.min(52, pScore - 22);
            }
            presPct = Math.max(12, Math.min(100, Math.round(pScore)));
          }

          const factors = [
            { label: "Rüzgar", pct: wPct },
            { label: "Dalga", pct: wavePct },
            { label: "Akıntı", pct: curPct },
            { label: presLabel, pct: presPct },
          ];
          const colorFor = (v) => (v >= 72 ? "#0d9488" : v >= 48 ? "#f59e0b" : "#dc2626");

          breakdownEl.innerHTML = factors
            .map((f) => {
              const col = colorFor(f.pct);
              return (
                `<div class="lrf-score-factor">` +
                `<div class="lrf-score-factor__top"><span>${f.label}</span><span class="lrf-score-factor__pct" style="color:${col}">%${f.pct}</span></div>` +
                `<div class="lrf-score-factor__track"><div class="lrf-score-factor__fill" style="width:${f.pct}%;background:${col}"></div></div>` +
                `</div>`
              );
            })
            .join("");
        }
      }

      if (scoreGaugeAnimId) {
        cancelAnimationFrame(scoreGaugeAnimId);
        scoreGaugeAnimId = 0;
      }

      const targetScore = payload && typeof payload.score === "number" && !Number.isNaN(payload.score)
        ? Math.max(0, Math.min(100, payload.score))
        : null;

      const startAngle = (135 * Math.PI) / 180;
      const totalSweep = (270 * Math.PI) / 180;
      const cx = size / 2;
      const cy = size / 2;
      const radius = size / 2 - 12;

      const renderGauge = (ratio) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, size, size);

        // Koyu okyanus dairesel kokpit kadranı
        const dialBg = ctx.createRadialGradient(cx, cy, 6, cx, cy, size / 2 - 1);
        dialBg.addColorStop(0, "#0d2b40");
        dialBg.addColorStop(0.75, "#071824");
        dialBg.addColorStop(1, "#05111a");
        ctx.beginPath();
        ctx.arc(cx, cy, size / 2 - 1.5, 0, Math.PI * 2);
        ctx.fillStyle = dialBg;
        ctx.fill();
        ctx.strokeStyle = "rgba(34, 211, 238, 0.34)";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Outer subtle tick ring (20 ticks along 270 deg)
        const tickCount = 20;
        for (let i = 0; i <= tickCount; i++) {
          const ang = startAngle + (totalSweep * i) / tickCount;
          const isMajor = i % 5 === 0;
          const r1 = radius + 5.5;
          const r2 = radius + (isMajor ? 9.2 : 7.5);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
          ctx.strokeStyle = isMajor ? "rgba(148, 163, 184, 0.55)" : "rgba(148, 163, 184, 0.25)";
          ctx.lineWidth = isMajor ? 1.4 : 1;
          ctx.stroke();
        }

        // Background track arc
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startAngle, startAngle + totalSweep, false);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
        ctx.lineWidth = 8.2;
        ctx.lineCap = "round";
        ctx.stroke();

        if (targetScore === null) return;

        const currentSweep = totalSweep * Math.max(0.02, ratio);
        const endAngle = startAngle + currentSweep;
        const glowColor = targetScore >= 70 ? "rgba(45, 212, 191, 0.72)" : targetScore >= 52 ? "rgba(251, 146, 60, 0.72)" : "rgba(248, 113, 113, 0.72)";
        const tipAccent = targetScore >= 70 ? "#2dd4bf" : targetScore >= 52 ? "#fb923c" : "#f87171";

        const grad = ctx.createLinearGradient(0, size, size, 0);
        if (targetScore >= 70) {
          grad.addColorStop(0, "#22d3ee");
          grad.addColorStop(1, "#2dd4bf");
        } else if (targetScore >= 52) {
          grad.addColorStop(0, "#fbbf24");
          grad.addColorStop(1, "#fb923c");
        } else {
          grad.addColorStop(0, "#fb923c");
          grad.addColorStop(1, "#f87171");
        }

        // Progress arc with neon glow
        ctx.save();
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startAngle, endAngle, false);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 8.2;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.restore();

        // Glowing tip indicator dot
        const tipX = cx + Math.cos(endAngle) * radius;
        const tipY = cy + Math.sin(endAngle) * radius;
        ctx.save();
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(tipX, tipY, 4.8, 0, Math.PI * 2);
        ctx.fillStyle = "#071824";
        ctx.fill();
        ctx.strokeStyle = tipAccent;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();
      };

      const reduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      if (targetScore === null || immediate || reduceMotion) {
        renderGauge(targetScore === null ? 0 : targetScore / 100);
        return;
      }

      const startTs = performance.now();
      const duration = 520;
      const targetRatio = targetScore / 100;
      const step = (now) => {
        const t = Math.min(1, (now - startTs) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        renderGauge(targetRatio * eased);
        if (t < 1) {
          scoreGaugeAnimId = requestAnimationFrame(step);
        } else {
          scoreGaugeAnimId = 0;
        }
      };
      scoreGaugeAnimId = requestAnimationFrame(step);
    };

    window.lrfDrawScoreGauge = drawScoreGauge;

    let lastDaySkyData = null;
    let lastMoonPhaseData = null;

    const drawCloudPuff = (ctx, x, y, scale, fillStyle) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.arc(-12, 3, 8.5, 0, Math.PI * 2);
      ctx.arc(-2, -2, 11, 0, Math.PI * 2);
      ctx.arc(10, 2, 9, 0, Math.PI * 2);
      ctx.arc(1, 5, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawDaySkyCanvas = (data) => {
      const canvas = document.getElementById("lrfDaySkyCanvas");
      if (!canvas) return;
      lastDaySkyData = data;

      const box = canvas.parentElement;
      const size = Math.max(80, (box ? box.clientWidth : canvas.clientWidth) || 98);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(size * dpr) || canvas.height !== Math.round(size * dpr)) {
        canvas.width = Math.round(size * dpr);
        canvas.height = Math.round(size * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const meterEl = document.getElementById("lrfDayLightMeter");
      const cx = size / 2;
      const cy = size / 2;

      if (data && data.isNightNow) {
        // Night sleep mode
        const ng = ctx.createLinearGradient(0, 0, 0, size);
        ng.addColorStop(0, "#1e1b4b");
        ng.addColorStop(1, "#0f172a");
        ctx.fillStyle = ng;
        ctx.fillRect(0, 0, size, size);

        // Subtle stars
        const stars = [[22, 24, 1.1], [72, 20, 1.3], [78, 42, 0.9], [28, 52, 1.0], [64, 62, 1.1]];
        ctx.fillStyle = "rgba(226, 232, 240, 0.75)";
        stars.forEach(([sx, sy, sr]) => {
          ctx.beginPath();
          ctx.arc((sx / 100) * size, (sy / 100) * size, sr, 0, Math.PI * 2);
          ctx.fill();
        });

        // Dim crescent silhouette
        ctx.beginPath();
        ctx.arc(cx, cy - 2, size * 0.17, 0, Math.PI * 2);
        ctx.fillStyle = "#c4b5fd";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + size * 0.08, cy - 5, size * 0.15, 0, Math.PI * 2);
        ctx.fillStyle = "#191940";
        ctx.fill();

        // Bottom sleep label
        ctx.fillStyle = "rgba(196, 181, 253, 0.85)";
        ctx.font = "700 8.5px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("UYKU MODU", cx, size - 13);

        if (meterEl) meterEl.innerHTML = "";
        return;
      }

      const cloud = data ? data.cloud : 22;
      const uv = data && data.uvIndex !== null ? data.uvIndex : 4;
      const isRain = Boolean(data && data.isRainOrStorm);
      const isMurky = Boolean(data && data.isMurkyWave);

      // Sky gradient shifts with cloudiness & rain
      const skyGrad = ctx.createLinearGradient(0, 0, 0, size);
      if (isRain) {
        skyGrad.addColorStop(0, "#475569");
        skyGrad.addColorStop(0.75, "#94a3b8");
        skyGrad.addColorStop(1, "#cbd5e1");
      } else if (cloud >= 70) {
        skyGrad.addColorStop(0, "#64748b");
        skyGrad.addColorStop(0.75, "#cbd5e1");
        skyGrad.addColorStop(1, "#e2e8f0");
      } else if (cloud >= 35) {
        skyGrad.addColorStop(0, "#0284c7");
        skyGrad.addColorStop(0.75, "#7dd3fc");
        skyGrad.addColorStop(1, "#e0f2fe");
      } else {
        skyGrad.addColorStop(0, "#0284c7");
        skyGrad.addColorStop(0.68, "#38bdf8");
        skyGrad.addColorStop(1, "#bae6fd");
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, size, size);

      // Sun position & UV-driven halo
      const sunX = cloud > 40 ? size * 0.38 : cx;
      const sunY = size * 0.38;
      const uvNorm = Math.min(1, Math.max(0.15, uv / 9));
      const sunR = size * (0.14 + uvNorm * 0.045);

      const halo = ctx.createRadialGradient(sunX, sunY, sunR * 0.5, sunX, sunY, sunR * (2.1 + uvNorm * 0.7));
      halo.addColorStop(0, `rgba(253, 224, 71, ${isRain ? 0.25 : 0.72})`);
      halo.addColorStop(0.55, `rgba(245, 158, 11, ${isRain ? 0.08 : 0.24})`);
      halo.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR * 2.8, 0, Math.PI * 2);
      ctx.fill();

      // Sun disc
      const discGrad = ctx.createRadialGradient(sunX - 2, sunY - 2, 1, sunX, sunY, sunR);
      discGrad.addColorStop(0, "#fef08a");
      discGrad.addColorStop(0.7, "#f59e0b");
      discGrad.addColorStop(1, "#ea580c");
      ctx.fillStyle = discGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.fill();

      // Cloud layers based on cloud %
      if (cloud >= 18) {
        const alpha1 = Math.min(0.95, 0.45 + (cloud / 100) * 0.5);
        drawCloudPuff(ctx, size * 0.62, size * 0.48, 0.85, isRain ? `rgba(203, 213, 225, ${alpha1})` : `rgba(255, 255, 255, ${alpha1})`);
      }
      if (cloud >= 50) {
        drawCloudPuff(ctx, size * 0.36, size * 0.54, 0.78, isRain ? "rgba(148, 163, 184, 0.88)" : "rgba(241, 245, 249, 0.9)");
      }
      if (cloud >= 80) {
        drawCloudPuff(ctx, size * 0.52, size * 0.40, 0.88, isRain ? "rgba(100, 116, 139, 0.82)" : "rgba(226, 232, 240, 0.88)");
      }

      // Rain streaks
      if (isRain) {
        ctx.strokeStyle = "rgba(224, 242, 254, 0.75)";
        ctx.lineWidth = 1.2;
        ctx.lineCap = "round";
        for (let i = 0; i < 6; i++) {
          const rx = size * (0.24 + i * 0.11);
          const ry = size * (0.62 + (i % 2) * 0.06);
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 3, ry + 7);
          ctx.stroke();
        }
      }

      // Sea surface strip at bottom
      const seaY = size * 0.77;
      ctx.fillStyle = isMurky ? "rgba(13, 148, 136, 0.42)" : "rgba(0, 119, 182, 0.38)";
      ctx.fillRect(0, seaY, size, size - seaY);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, seaY);
      ctx.lineTo(size, seaY);
      ctx.stroke();

      // 3-bar Day telemetry stack (UV, Bulutluluk, Su İçi Işık)
      if (meterEl) {
        if (!data) {
          meterEl.innerHTML = "";
        } else {
          const uvVal = data.uvIndex !== null ? data.uvIndex : 0;
          const uvPct = Math.max(4, Math.min(100, Math.round((uvVal / 10) * 100)));
          const uvCol = uvVal >= 6 ? "#ea580c" : uvVal >= 3 ? "#f59e0b" : "#0d9488";
          const cloudPct = Math.max(0, Math.min(100, cloud));
          const cloudCol = cloudPct >= 70 ? "#64748b" : "#0284c7";

          const clearFactor = 1 - (cloudPct / 100) * 0.65;
          const uvBoost = Math.min(1, Math.max(0.35, (uvVal + 1.5) / 8));
          const wavePenalty = isMurky ? 0.78 : 1.0;
          const rainPenalty = isRain ? 0.75 : 1.0;
          const lightPct = Math.max(12, Math.min(100, Math.round(clearFactor * uvBoost * wavePenalty * rainPenalty * 100)));
          const lightCol = lightPct >= 70 ? "#ea580c" : lightPct >= 42 ? "#f59e0b" : "#0284c7";

          meterEl.innerHTML =
            `<div class="lrf-light-meter__item">` +
              `<div class="lrf-light-meter__head"><span>UV İndeksi</span><span style="color:${uvCol}">${data.uvIndex !== null ? uvVal.toFixed(1) : "--"}</span></div>` +
              `<div class="lrf-light-meter__track"><div class="lrf-light-meter__fill" style="width:${data.uvIndex !== null ? uvPct : 0}%;background:${uvCol}"></div></div>` +
            `</div>` +
            `<div class="lrf-light-meter__item">` +
              `<div class="lrf-light-meter__head"><span>Bulutluluk</span><span style="color:${cloudCol}">%${cloudPct}</span></div>` +
              `<div class="lrf-light-meter__track"><div class="lrf-light-meter__fill" style="width:${Math.max(cloudPct, 3)}%;background:${cloudCol}"></div></div>` +
            `</div>` +
            `<div class="lrf-light-meter__item lrf-light-meter__item--main">` +
              `<div class="lrf-light-meter__head"><span>Su İçi Işık</span><span style="color:${lightCol}">%${lightPct}</span></div>` +
              `<div class="lrf-light-meter__track"><div class="lrf-light-meter__fill" style="width:${lightPct}%;background:${lightCol}"></div></div>` +
            `</div>`;
        }
      }
    };

    const drawMoonPhaseCanvas = (data) => {
      const canvas = document.getElementById("lrfMoonPhaseCanvas");
      if (!canvas) return;
      lastMoonPhaseData = data;

      const box = canvas.parentElement;
      const size = Math.max(80, (box ? box.clientWidth : canvas.clientWidth) || 98);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(size * dpr) || canvas.height !== Math.round(size * dpr)) {
        canvas.width = Math.round(size * dpr);
        canvas.height = Math.round(size * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const meterEl = document.getElementById("lrfMoonLightMeter");
      const cx = size / 2;

      const isDay = Boolean(data && data.isDayNow);
      const above = data ? Boolean(data.isAboveHorizon) : true;
      const phaseRatio = data && typeof data.phaseRatio === "number" ? data.phaseRatio : 0.25;
      const illum = data ? data.illumination : 48;
      const cloud = data ? data.cloud : 15;
      const altDeg = data && typeof data.altitudeDeg === "number" ? data.altitudeDeg : 32;
      const effLight = data ? data.effectiveLight : 0;

      // Night sky background
      const bg = ctx.createLinearGradient(0, 0, 0, size);
      if (isDay) {
        bg.addColorStop(0, "#312e81");
        bg.addColorStop(1, "#1e293b");
      } else {
        bg.addColorStop(0, "#0f172a");
        bg.addColorStop(0.7, "#1e1b4b");
        bg.addColorStop(1, "#0f172a");
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, size, size);

      // Stars
      const stars = [[18, 22, 1.0], [78, 18, 1.2], [84, 44, 0.85], [20, 48, 0.95], [34, 16, 0.8], [66, 26, 0.9]];
      ctx.fillStyle = `rgba(226, 232, 240, ${isDay ? 0.35 : 0.75})`;
      stars.forEach(([sx, sy, sr]) => {
        ctx.beginPath();
        ctx.arc((sx / 100) * size, (sy / 100) * size, sr, 0, Math.PI * 2);
        ctx.fill();
      });

      const horizonY = above ? size * 0.78 : size * 0.56;
      const moonR = size * 0.21;
      const altLift = above ? Math.min(1, Math.max(0, altDeg / 65)) : 0;
      const moonY = above ? size * (0.48 - altLift * 0.14) : horizonY + moonR * 0.38;

      // Moonlight halo (only when above horizon)
      if (above && illum > 8) {
        const glowAlpha = Math.min(0.45, (illum / 100) * 0.38 * (1 - (cloud / 100) * 0.6));
        const halo = ctx.createRadialGradient(cx, moonY, moonR * 0.6, cx, moonY, moonR * 2.2);
        halo.addColorStop(0, `rgba(224, 231, 255, ${glowAlpha})`);
        halo.addColorStop(1, "rgba(124, 58, 237, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, moonY, moonR * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw astronomically accurate moon disc
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, moonY, moonR, 0, Math.PI * 2);
      ctx.clip();

      // Dark side of moon
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(cx - moonR, moonY - moonR, moonR * 2, moonR * 2);

      // Lit portion via phaseRatio (0=New, 0.25=FirstQ right-lit, 0.5=Full, 0.75=LastQ left-lit)
      const p = ((phaseRatio % 1) + 1) % 1;
      const waxing = p <= 0.5;
      const termScale = Math.cos(2 * Math.PI * p); // 1 at new, 0 at quarter, -1 at full

      ctx.fillStyle = above ? "#f8fafc" : "#94a3b8";
      ctx.beginPath();
      if (waxing) {
        // Right semicircle lit
        ctx.arc(cx, moonY, moonR, -Math.PI / 2, Math.PI / 2, false);
        // Terminator ellipse
        ctx.ellipse(cx, moonY, Math.abs(termScale) * moonR, moonR, 0, Math.PI / 2, -Math.PI / 2, termScale < 0);
      } else {
        // Left semicircle lit
        ctx.arc(cx, moonY, moonR, Math.PI / 2, -Math.PI / 2, false);
        ctx.ellipse(cx, moonY, Math.abs(termScale) * moonR, moonR, 0, -Math.PI / 2, Math.PI / 2, termScale < 0);
      }
      ctx.closePath();
      ctx.fill();

      // Subtle craters
      ctx.fillStyle = "rgba(100, 116, 139, 0.16)";
      ctx.beginPath();
      ctx.arc(cx - moonR * 0.26, moonY - moonR * 0.18, moonR * 0.22, 0, Math.PI * 2);
      ctx.arc(cx + moonR * 0.24, moonY + moonR * 0.12, moonR * 0.18, 0, Math.PI * 2);
      ctx.arc(cx + moonR * 0.05, moonY - moonR * 0.34, moonR * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Thin outline around moon disc
      ctx.beginPath();
      ctx.arc(cx, moonY, moonR, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(226, 232, 240, 0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Cloud veil over moon
      if (cloud >= 25) {
        const cAlpha = Math.min(0.86, 0.28 + (cloud / 100) * 0.55);
        drawCloudPuff(ctx, size * 0.58, moonY + moonR * 0.35, 0.72, `rgba(51, 65, 85, ${cAlpha})`);
      }
      if (cloud >= 65) {
        drawCloudPuff(ctx, size * 0.36, moonY + moonR * 0.1, 0.68, "rgba(30, 41, 59, 0.78)");
      }

      // Horizon & Sea surface
      ctx.fillStyle = above ? "rgba(15, 23, 42, 0.65)" : "rgba(15, 23, 42, 0.86)";
      ctx.fillRect(0, horizonY, size, size - horizonY);

      ctx.strokeStyle = above ? "rgba(167, 139, 250, 0.55)" : "rgba(248, 113, 113, 0.65)";
      ctx.lineWidth = 1.2;
      if (!above) ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(size, horizonY);
      ctx.stroke();
      ctx.setLineDash([]);

      if (above && effLight >= 15) {
        // Silver water reflection shimmer
        ctx.strokeStyle = `rgba(224, 231, 255, ${Math.min(0.7, effLight / 120)})`;
        ctx.lineWidth = 1.4;
        for (let r = 0; r < 3; r++) {
          const rw = (14 - r * 3.5) * (0.7 + effLight / 200);
          const ry = horizonY + 5 + r * 4;
          ctx.beginPath();
          ctx.moveTo(cx - rw, ry);
          ctx.lineTo(cx + rw, ry);
          ctx.stroke();
        }
      } else if (!above) {
        ctx.fillStyle = "rgba(248, 250, 252, 0.82)";
        ctx.font = "700 8px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("UFUK ALTI", cx, size - 11);
      }

      // 3-bar Night telemetry stack (Ay Doluluğu, Bulut Örtüsü, Efektif Gece Işığı)
      if (meterEl) {
        if (!data) {
          meterEl.innerHTML = "";
        } else {
          const illumPct = Math.max(0, Math.min(100, illum));
          const cloudPct = Math.max(0, Math.min(100, cloud));
          const effPct = Math.max(0, Math.min(100, effLight));
          const effCol = effPct >= 45 ? "#7c3aed" : effPct >= 15 ? "#0077b6" : "#475569";

          meterEl.innerHTML =
            `<div class="lrf-light-meter__item">` +
              `<div class="lrf-light-meter__head"><span>Ay Doluluğu</span><span style="color:#7c3aed">%${illumPct}</span></div>` +
              `<div class="lrf-light-meter__track"><div class="lrf-light-meter__fill" style="width:${Math.max(illumPct, 3)}%;background:#7c3aed"></div></div>` +
            `</div>` +
            `<div class="lrf-light-meter__item">` +
              `<div class="lrf-light-meter__head"><span>Bulut Örtüsü</span><span style="color:#64748b">%${cloudPct}</span></div>` +
              `<div class="lrf-light-meter__track"><div class="lrf-light-meter__fill" style="width:${Math.max(cloudPct, 3)}%;background:#64748b"></div></div>` +
            `</div>` +
            `<div class="lrf-light-meter__item lrf-light-meter__item--main">` +
              `<div class="lrf-light-meter__head"><span>Efektif Gece Işığı</span><span style="color:${effCol}">%${effPct}</span></div>` +
              `<div class="lrf-light-meter__track"><div class="lrf-light-meter__fill" style="width:${Math.max(effPct, 3)}%;background:${effCol}"></div></div>` +
            `</div>`;
        }
      }
    };

    window.lrfDrawDaySky = drawDaySkyCanvas;
    window.lrfDrawMoonPhase = drawMoonPhaseCanvas;

    let lastWindTrendSparkArgs = { series: null, dir: "neutral" };

    const drawWindTrendSparkline = (series, dir = "neutral") => {
      const canvas = document.getElementById("lrfWindTrendSparkCanvas");
      if (!canvas) return;
      lastWindTrendSparkArgs = { series, dir };

      const wrap = canvas.parentElement;
      const cssW = Math.max(220, (wrap ? wrap.clientWidth : canvas.clientWidth) || 320);
      const cssH = Math.max(68, (wrap ? wrap.clientHeight : canvas.clientHeight) || 86);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      const bg = ctx.createLinearGradient(0, 0, 0, cssH);
      bg.addColorStop(0, "#071824");
      bg.addColorStop(0.55, "#0b2436");
      bg.addColorStop(1, "#071724");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssW, cssH);

      if (!Array.isArray(series) || series.length < 2) {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(18, cssH / 2);
        ctx.lineTo(cssW - 18, cssH / 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#94a3b8";
        ctx.font = cssW < 340 ? "600 10.5px Inter, system-ui, sans-serif" : "600 11px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Konum seçildiğinde 6 saatlik rüzgar eğrisi burada çizilir", cssW / 2, cssH / 2 - 7, cssW - 28);
        return;
      }

      const palette = {
        easing: { stroke: "#2dd4bf", glow: "rgba(45, 212, 191, 0.65)", fillTop: "rgba(45, 212, 191, 0.26)", fillBot: "rgba(45, 212, 191, 0.01)" },
        rising: { stroke: "#f87171", glow: "rgba(248, 113, 113, 0.65)", fillTop: "rgba(248, 113, 113, 0.26)", fillBot: "rgba(248, 113, 113, 0.01)" },
        steady: { stroke: "#38bdf8", glow: "rgba(56, 189, 248, 0.65)", fillTop: "rgba(56, 189, 248, 0.24)", fillBot: "rgba(56, 189, 248, 0.01)" },
        neutral: { stroke: "#38bdf8", glow: "rgba(56, 189, 248, 0.65)", fillTop: "rgba(56, 189, 248, 0.22)", fillBot: "rgba(56, 189, 248, 0.01)" },
      };
      const colors = palette[dir] || palette.neutral;

      const padL = 44;
      const padR = 48;
      const padT = 15;
      const padB = 18;
      const plotW = cssW - padL - padR;
      const plotH = cssH - padT - padB;

      const allVals = [];
      series.forEach((pt) => {
        allVals.push(pt.wind);
        if (typeof pt.gust === "number" && !Number.isNaN(pt.gust)) allVals.push(pt.gust);
      });
      const minV = Math.max(0, Math.min(...allVals) - 2);
      const maxV = Math.max(minV + 6, Math.max(...allVals) + 2);

      const mapY = (v) => padT + plotH * (1 - (v - minV) / (maxV - minV));
      const coords = series.map((pt, idx) => ({
        x: padL + (plotW * idx) / (series.length - 1),
        y: mapY(pt.wind),
        gy: typeof pt.gust === "number" && !Number.isNaN(pt.gust) ? mapY(pt.gust) : null,
        wind: pt.wind,
        gust: pt.gust,
        offset: pt.offset,
      }));

      // Dashed upper gust line if gust data exists
      const gustPts = coords.filter((c) => c.gy !== null);
      if (gustPts.length >= 2) {
        ctx.save();
        ctx.strokeStyle = "rgba(251, 146, 60, 0.55)";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        gustPts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.gy) : ctx.lineTo(pt.x, pt.gy)));
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Area fill under average wind
      const grad = ctx.createLinearGradient(0, padT, 0, cssH - padB);
      grad.addColorStop(0, colors.fillTop);
      grad.addColorStop(1, colors.fillBot);
      ctx.beginPath();
      ctx.moveTo(coords[0].x, cssH - padB);
      coords.forEach((pt) => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(coords[coords.length - 1].x, cssH - padB);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Main glowing average wind curve
      ctx.save();
      ctx.shadowColor = colors.glow;
      ctx.shadowBlur = 7;
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 2.2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();
      coords.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.stroke();
      ctx.restore();

      // Nodes
      coords.forEach((pt, idx) => {
        const isEnd = idx === 0 || idx === coords.length - 1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isEnd ? 3.5 : 2.1, 0, Math.PI * 2);
        ctx.fillStyle = isEnd ? "#071824" : colors.stroke;
        ctx.fill();
        if (isEnd) {
          ctx.strokeStyle = colors.stroke;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });

      // Labels (start & end values + time axis)
      ctx.font = "700 10px Inter, system-ui, sans-serif";
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "right";
      ctx.fillText(`${Math.round(coords[0].wind)}`, padL - 7, coords[0].y + 3);
      ctx.textAlign = "left";
      ctx.fillText(`${Math.round(coords[coords.length - 1].wind)} km`, cssW - padR + 6, coords[coords.length - 1].y + 3);

      ctx.font = "600 9.5px Inter, system-ui, sans-serif";
      ctx.fillStyle = "#94a3b8";
      ctx.textAlign = "left";
      ctx.fillText("Şimdi", padL, cssH - 4);
      ctx.textAlign = "center";
      ctx.fillText("+3s", padL + plotW / 2, cssH - 4);
      ctx.textAlign = "right";
      ctx.fillText("+6s", cssW - padR, cssH - 4);
    };

    window.lrfDrawPressureSparkline = drawPressureSparkline;
    window.lrfDrawWindTrendSparkline = drawWindTrendSparkline;
    window.lrfDrawVectorCompass = drawVectorCompass;

    // Initial standby render so layout is crisp before spot fetch
    drawPressureSparkline(null, "neutral");
    drawWindTrendSparkline(null, "neutral");
    drawVectorCompass(null);
    drawMetricMicros(null);
    drawScoreGauge(null, true);
    drawDaySkyCanvas(null);
    drawMoonPhaseCanvas(null);

    let cockpitResizeTimer = 0;
    window.addEventListener("resize", () => {
      clearTimeout(cockpitResizeTimer);
      cockpitResizeTimer = setTimeout(() => {
        drawPressureSparkline(lastSparkArgs.series, lastSparkArgs.trend);
        drawWindTrendSparkline(lastWindTrendSparkArgs.series, lastWindTrendSparkArgs.dir);
        drawVectorCompass(lastCompassData);
        drawMetricMicros(lastMicroData);
        drawScoreGauge(lastScoreData, true);
        drawDaySkyCanvas(lastDaySkyData);
        drawMoonPhaseCanvas(lastMoonPhaseData);
      }, 140);
    });
  })();


  /* ==========================================================================
   📡 KİŞİSEL MERA HARİTASI: CANLI RADAR KAPAĞI & ANLIK HAVA DAMGASI
   ========================================================================== */
  (() => {
    const radarCanvas = document.getElementById("lrfMapRadarCanvas");
    const latInput = document.getElementById("lrfSpotLat");
    const lonInput = document.getElementById("lrfSpotLon");
    const presetSelect = document.getElementById("lrfMapRegionPreset");
    const stampBtn = document.getElementById("lrfStampWeatherBtn");
    const noteInput = document.getElementById("lrfSpotNote");
    const mapStatus = document.getElementById("lrfMapStatus");

    let radarSweepAngle = -Math.PI * 0.35;
    let radarRafId = 0;
    let radarLastTs = 0;
    let radarVisible = false;
    const radarReduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const drawMapRadar = (dt = 0) => {
      if (!radarCanvas) return;
      const facade = radarCanvas.parentElement;
      if (!facade || facade.classList.contains("is-hidden")) return;

      const cssW = Math.max(260, facade.clientWidth || 640);
      const cssH = Math.max(240, facade.clientHeight || 420);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (radarCanvas.width !== Math.round(cssW * dpr) || radarCanvas.height !== Math.round(cssH * dpr)) {
        radarCanvas.width = Math.round(cssW * dpr);
        radarCanvas.height = Math.round(cssH * dpr);
      }

      const ctx = radarCanvas.getContext("2d");
      if (!ctx) return;

      if (!radarReduceMotion && dt > 0) {
        radarSweepAngle = (radarSweepAngle + dt * 0.55) % (Math.PI * 2);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      const cx = cssW / 2;
      const cy = cssH / 2;
      const maxR = Math.min(cssW, cssH) * 0.44;

      // Koyu okyanus sonar arka planı
      const bg = ctx.createRadialGradient(cx, cy, 12, cx, cy, Math.max(cssW, cssH) * 0.65);
      bg.addColorStop(0, "#0c2b40");
      bg.addColorStop(0.55, "#071824");
      bg.addColorStop(1, "#040f17");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssW, cssH);

      // Nautical coordinate grid
      const gridStep = 36;
      ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
      ctx.lineWidth = 1;
      for (let x = cx % gridStep; x < cssW; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, cssH);
        ctx.stroke();
      }
      for (let y = cy % gridStep; y < cssH; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(cssW, y);
        ctx.stroke();
      }

      // Concentric radar rings
      [0.35, 0.68, 1.0].forEach((scale, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * scale, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 2 ? "rgba(34, 211, 238, 0.38)" : "rgba(56, 189, 248, 0.2)";
        ctx.lineWidth = idx === 2 ? 1.4 : 1;
        if (idx === 1) ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Live rotating sonar sweep wedge
      const sweepSpan = Math.PI * 0.34;
      const sweepGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxR);
      sweepGrad.addColorStop(0, "rgba(34, 211, 238, 0.28)");
      sweepGrad.addColorStop(0.7, "rgba(34, 211, 238, 0.10)");
      sweepGrad.addColorStop(1, "rgba(34, 211, 238, 0.01)");
      ctx.fillStyle = sweepGrad;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, maxR, radarSweepAngle - sweepSpan, radarSweepAngle, false);
      ctx.closePath();
      ctx.fill();

      // Leading edge laser beam
      ctx.save();
      ctx.shadowColor = "rgba(34, 211, 238, 0.85)";
      ctx.shadowBlur = 8;
      ctx.strokeStyle = "rgba(34, 211, 238, 0.75)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(radarSweepAngle) * maxR, cy + Math.sin(radarSweepAngle) * maxR);
      ctx.stroke();
      ctx.restore();

      // Center crosshairs
      ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - maxR - 12, cy);
      ctx.lineTo(cx + maxR + 12, cy);
      ctx.moveTo(cx, cy - maxR - 12);
      ctx.lineTo(cx, cy + maxR + 12);
      ctx.stroke();

      // Plot saved spots from localStorage relative to selected pin
      const centerLat = latInput ? Number(latInput.value) || 41.0422 : 41.0422;
      const centerLon = lonInput ? Number(lonInput.value) || 29.0083 : 29.0083;

      try {
        const raw = localStorage.getItem("lrfrehberi_kisisel_meralar_v1");
        const spots = raw ? JSON.parse(raw) : [];
        if (Array.isArray(spots)) {
          spots.forEach((sp) => {
            const sLat = Number(sp.lat);
            const sLon = Number(sp.lon);
            if (!Number.isFinite(sLat) || !Number.isFinite(sLon)) return;
            const dLon = (sLon - centerLon) * 180;
            const dLat = (sLat - centerLat) * 180;
            const px = Math.max(20, Math.min(cssW - 20, cx + Math.max(-maxR * 0.92, Math.min(maxR * 0.92, dLon))));
            const py = Math.max(20, Math.min(cssH - 20, cy - Math.max(-maxR * 0.92, Math.min(maxR * 0.92, dLat))));

            ctx.beginPath();
            ctx.arc(px, py, 8, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(45, 212, 191, 0.24)";
            ctx.fill();

            ctx.save();
            ctx.shadowColor = "rgba(45, 212, 191, 0.9)";
            ctx.shadowBlur = 7;
            ctx.beginPath();
            ctx.arc(px, py, 3.6, 0, Math.PI * 2);
            ctx.fillStyle = "#2dd4bf";
            ctx.fill();
            ctx.strokeStyle = "#e0f2fe";
            ctx.lineWidth = 1.2;
            ctx.stroke();
            ctx.restore();
          });
        }
      } catch (_err) {
        // Ignore storage errors
      }

      // Corner coordinate telemetry tags
      ctx.fillStyle = "rgba(125, 211, 252, 0.8)";
      ctx.font = "700 10px Inter, system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`LAT ${centerLat.toFixed(4)}°`, 14, 22);
      ctx.textAlign = "right";
      ctx.fillText(`LON ${centerLon.toFixed(4)}°`, cssW - 14, 22);
    };

    const tickMapRadar = (ts) => {
      const facade = radarCanvas ? radarCanvas.parentElement : null;
      if (!radarVisible || radarReduceMotion || !facade || facade.classList.contains("is-hidden")) {
        radarRafId = 0;
        return;
      }
      const dt = radarLastTs ? Math.min(0.05, (ts - radarLastTs) / 1000) : 0.016;
      radarLastTs = ts;
      drawMapRadar(dt);
      radarRafId = requestAnimationFrame(tickMapRadar);
    };

    const startMapRadar = () => {
      if (radarReduceMotion) {
        drawMapRadar(0);
        return;
      }
      const facade = radarCanvas ? radarCanvas.parentElement : null;
      if (!radarRafId && radarVisible && facade && !facade.classList.contains("is-hidden")) {
        radarLastTs = 0;
        radarRafId = requestAnimationFrame(tickMapRadar);
      }
    };

    const stopMapRadar = () => {
      if (radarRafId) {
        cancelAnimationFrame(radarRafId);
        radarRafId = 0;
      }
    };

    if (radarCanvas && "IntersectionObserver" in window) {
      const radarObs = new IntersectionObserver(
        (entries) => {
          radarVisible = Boolean(entries[0] && entries[0].isIntersecting);
          if (radarVisible) startMapRadar();
          else stopMapRadar();
        },
        { threshold: 0.08 },
      );
      radarObs.observe(radarCanvas);
    }

    if (radarCanvas) {
      drawMapRadar();
      if (latInput) latInput.addEventListener("change", drawMapRadar);
      if (lonInput) lonInput.addEventListener("change", drawMapRadar);
      if (presetSelect) presetSelect.addEventListener("change", () => setTimeout(drawMapRadar, 60));
      let radarResizeTimer = 0;
      window.addEventListener("resize", () => {
        clearTimeout(radarResizeTimer);
        radarResizeTimer = setTimeout(drawMapRadar, 140);
      });
      window.lrfDrawMapRadar = drawMapRadar;
    }

    if (stampBtn && noteInput) {
      stampBtn.addEventListener("click", () => {
        const cond = window.lrfLiveSpotConditions;
        if (!cond || !cond.active) {
          if (mapStatus) {
            mapStatus.textContent = "Anlık hava damgası için önce yukarıdaki Canlı Mera Analizi bölümünden bir konum veya şehir seçin.";
            mapStatus.classList.add("lrf-tool-status--error");
          }
          return;
        }

        const parts = [];
        if (typeof cond.windSpeed === "number" && !Number.isNaN(cond.windSpeed)) {
          parts.push(`Rüzgar ${cond.windSpeed.toFixed(0)} km/s`);
        }
        if (typeof cond.waveHeight === "number" && !Number.isNaN(cond.waveHeight)) {
          parts.push(`Dalga ${cond.waveHeight.toFixed(2)}m`);
        }
        if (typeof cond.currentPressure === "number" && !Number.isNaN(cond.currentPressure)) {
          const pSign = typeof cond.pressureDiff === "number" && cond.pressureDiff > 0 ? "+" : "";
          const pDelta = typeof cond.pressureDiff === "number" && !Number.isNaN(cond.pressureDiff) ? ` (${pSign}${cond.pressureDiff.toFixed(1)})` : "";
          parts.push(`${Math.round(cond.currentPressure)} hPa${pDelta}`);
        }
        const moonNameEl = document.getElementById("lrfMoonPhaseName");
        if (moonNameEl && moonNameEl.textContent && moonNameEl.textContent !== "Mera Seçilmedi") {
          parts.push(moonNameEl.textContent.trim());
        }

        if (parts.length === 0) return;
        const stamp = `[${parts.join(" • ")}]`;
        const cur = noteInput.value.trim();
        const combined = cur ? `${cur} ${stamp}` : stamp;
        noteInput.value = combined.slice(0, 300);
        noteInput.focus();

        if (mapStatus) {
          mapStatus.textContent = "Anlık hava, dalga ve basınç verisi mera notuna eklendi.";
          mapStatus.classList.remove("lrf-tool-status--error");
        }
      });
    }
  })();


  /* ==========================================================================
     🌊 UZMANLIK: İNTERAKTİF SU KOLONU & DERİNLİK KESİTİ CANVAS MOTORU
     ========================================================================== */
  (() => {
    const canvas = document.getElementById("lrfWaterColumnCanvas");
    const box = document.getElementById("lrfWaterColumnBox");
    if (!canvas || !box) return;

    const statusEl = document.getElementById("lrfWaterColumnStatus");
    const legendEl = document.getElementById("lrfWaterColumnLegend");
    const tabs = Array.from(box.querySelectorAll(".lrf-water-column__tab"));
    const rows = Array.from(document.querySelectorAll(".lrf-layers-row[data-layer-key]"));

    const LAYER_META = {
      surface: {
        title: "Yüzey (0 – 50 cm) • Su Üstü WTD & Popper Hattı",
        accent: "#00bcd4",
        label: "Yüzey (0–50 cm)",
        action: "WTD / Popping / Floating Minnow",
        fish: "Levrek, Lüfer, Zargana",
        bandStart: 0.12,
        bandEnd: 0.34,
      },
      midwater: {
        title: "Orta Su (50 cm – 3 m) • Dur-Kalk & Düz Sarım Hattı",
        accent: "#38bdf8",
        label: "Orta Su (0.5–3 m)",
        action: "Steady Retrieve / Stop & Go / Darting",
        fish: "İstavrit, Levrek, Tral, Çinekop",
        bandStart: 0.34,
        bandEnd: 0.68,
      },
      bottom: {
        title: "Dip Katman (3 m+) • Taban Zıplatma & Deadstick Hattı",
        accent: "#a855f7",
        label: "Dip (3 m+)",
        action: "Bottom Bouncing / Deadstick / Shaking",
        fish: "Kaya Balığı, Eşkina, Mırmır, İskorpit",
        bandStart: 0.68,
        bandEnd: 0.92,
      },
    };

    let activeLayer = "midwater";
    let phase = 0;
    let lureProgress = 0.62;
    let lastSpanW = 320;
    let lastFrameTs = 0;
    let rafId = 0;
    let isVisible = false;
    const reduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const drawFishSilhouette = (ctx, x, y, size, dir, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir, 1);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.65, size * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-size * 0.55, 0);
      ctx.lineTo(-size * 0.98, -size * 0.3);
      ctx.lineTo(-size * 0.88, 0);
      ctx.lineTo(-size * 0.98, size * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const renderWaterColumn = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.save();
      ctx.scale(dpr, dpr);

      const meta = LAYER_META[activeLayer] || LAYER_META.midwater;
      const isCompact = w < 520;
      const surfaceY = h * 0.12;
      const midSplitY = h * 0.34;
      const botSplitY = h * 0.68;
      const floorY = h * 0.91;

      // 1. Sky strip + Deep ocean water column gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, surfaceY);
      skyGrad.addColorStop(0, "#102a43");
      skyGrad.addColorStop(1, "#1e3a5f");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, surfaceY);

      const waterGrad = ctx.createLinearGradient(0, surfaceY, 0, h);
      waterGrad.addColorStop(0, "#0c4a6e");
      waterGrad.addColorStop(0.32, "#0a3656");
      waterGrad.addColorStop(0.72, "#0b2447");
      waterGrad.addColorStop(1, "#09152b");
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, surfaceY, w, h - surfaceY);

      // 2. Highlight active layer band
      const activeTop = h * meta.bandStart;
      const activeBot = h * meta.bandEnd;
      const bandGrad = ctx.createLinearGradient(0, activeTop, 0, activeBot);
      if (activeLayer === "surface") {
        bandGrad.addColorStop(0, "rgba(0, 188, 212, 0.30)");
        bandGrad.addColorStop(1, "rgba(0, 188, 212, 0.10)");
      } else if (activeLayer === "midwater") {
        bandGrad.addColorStop(0, "rgba(56, 189, 248, 0.24)");
        bandGrad.addColorStop(1, "rgba(14, 165, 233, 0.12)");
      } else {
        bandGrad.addColorStop(0, "rgba(168, 85, 247, 0.26)");
        bandGrad.addColorStop(1, "rgba(124, 58, 237, 0.14)");
      }
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, activeTop, w, activeBot - activeTop);

      // 3. Subtle horizontal depth divider lines & right-side depth scale
      ctx.save();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.26)";
      ctx.setLineDash([4, 5]);
      ctx.lineWidth = 1;
      [midSplitY, botSplitY].forEach((yy) => {
        ctx.beginPath();
        ctx.moveTo(0, yy);
        ctx.lineTo(w, yy);
        ctx.stroke();
      });
      ctx.restore();

      // Animated wave crest at surface
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, surfaceY);
      for (let x = 0; x <= w; x += 14) {
        const wy = surfaceY + Math.sin(x * 0.025 + phase * 1.6) * 2.4;
        ctx.lineTo(x, wy);
      }
      ctx.strokeStyle = "rgba(125, 211, 252, 0.72)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // 4. Rocky seabed contour at bottom
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, floorY - 4);
      const steps = 16;
      for (let i = 1; i <= steps; i++) {
        const px = (w / steps) * i;
        const bump = Math.sin(i * 1.9) * 5 + Math.cos(i * 3.1) * 3;
        ctx.lineTo(px, floorY + bump);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      const bedGrad = ctx.createLinearGradient(0, floorY - 8, 0, h);
      bedGrad.addColorStop(0, "#334155");
      bedGrad.addColorStop(1, "#1e293b");
      ctx.fillStyle = bedGrad;
      ctx.fill();
      ctx.restore();

      // 5. Left shoreline / angler rod tip hint
      const startX = isCompact ? 26 : 44;
      const endX = w - (isCompact ? 54 : 84);
      lastSpanW = Math.max(160, endX - startX);

      // 6. Draw Lure Trajectory for active layer
      ctx.save();
      ctx.beginPath();
      const getLurePoint = (u) => {
        const px = startX + (endX - startX) * u;
        let py;
        if (activeLayer === "surface") {
          py = surfaceY + 10 + Math.sin(u * Math.PI * 10 + phase * 2) * 5;
        } else if (activeLayer === "midwater") {
          py = (midSplitY + botSplitY) * 0.5 + Math.sin(u * Math.PI * 4.5) * 14;
        } else {
          // Bottom bouncing hops
          const hop = Math.abs(Math.sin(u * Math.PI * 5));
          py = floorY - 7 - hop * 24;
        }
        return { x: px, y: py };
      };

      const pts = 80;
      const tNorm = reduceMotion ? 0.62 : lureProgress;
      const lurePt = getLurePoint(tNorm);
      const lureX = lurePt.x;
      const lureY = lurePt.y;

      for (let i = 0; i <= pts; i++) {
        const pt = getLurePoint(i / pts);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = "rgba(251, 146, 60, 0.85)";
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.restore();

      // Moving lure glow dot
      ctx.save();
      ctx.beginPath();
      ctx.arc(lureX, lureY, 8, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(251, 146, 60, 0.28)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(lureX, lureY, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = "#fb923c";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.6;
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // 7. Fish silhouettes in each layer (active layer brighter)
      const drift = reduceMotion ? 0 : Math.sin(phase * 0.9) * 8;
      drawFishSilhouette(ctx, w * 0.72 + drift, (surfaceY + midSplitY) * 0.52, 16, -1, "#67e8f9", activeLayer === "surface" ? 0.92 : 0.28);
      drawFishSilhouette(ctx, w * 0.36 - drift * 0.6, (surfaceY + midSplitY) * 0.56, 13, 1, "#a5f3fc", activeLayer === "surface" ? 0.82 : 0.22);

      drawFishSilhouette(ctx, w * 0.66 - drift, (midSplitY + botSplitY) * 0.45, 17, -1, "#7dd3fc", activeLayer === "midwater" ? 0.95 : 0.28);
      drawFishSilhouette(ctx, w * 0.76 - drift * 0.8, (midSplitY + botSplitY) * 0.57, 13, -1, "#bae6fd", activeLayer === "midwater" ? 0.85 : 0.22);
      drawFishSilhouette(ctx, w * 0.28 + drift * 0.7, (midSplitY + botSplitY) * 0.52, 14, 1, "#38bdf8", activeLayer === "midwater" ? 0.85 : 0.22);

      drawFishSilhouette(ctx, w * 0.62 + drift * 0.5, floorY - 18, 17, -1, "#d8b4fe", activeLayer === "bottom" ? 0.95 : 0.3);
      drawFishSilhouette(ctx, w * 0.32 - drift * 0.4, floorY - 14, 15, 1, "#c084fc", activeLayer === "bottom" ? 0.85 : 0.25);

      // 8. Layer labels on left & depth ticks on right
      ctx.save();
      ctx.font = `700 ${isCompact ? 10 : 11}px Inter, system-ui, sans-serif`;
      const labels = [
        { key: "surface", y: (surfaceY + midSplitY) * 0.5 + 3, left: "YÜZEY", depth: "0–0.5 m" },
        { key: "midwater", y: (midSplitY + botSplitY) * 0.5 + 3, left: "ORTA SU", depth: "0.5–3 m" },
        { key: "bottom", y: (botSplitY + floorY) * 0.5 + 3, left: "DİP KATMAN", depth: "3 m+" },
      ];
      labels.forEach((item) => {
        const isAct = item.key === activeLayer;
        ctx.textAlign = "left";
        ctx.fillStyle = isAct ? "#ffffff" : "rgba(203, 213, 225, 0.55)";
        ctx.fillText(item.left, 12, item.y);

        ctx.textAlign = "right";
        ctx.fillStyle = isAct ? meta.accent : "rgba(148, 163, 184, 0.55)";
        ctx.fillText(item.depth, w - 12, item.y);
      });
      ctx.restore();

      ctx.restore();
    };

    const setActiveLayer = (key) => {
      if (!LAYER_META[key]) return;
      activeLayer = key;
      const meta = LAYER_META[key];

      tabs.forEach((btn) => {
        const on = btn.getAttribute("data-layer-target") === key;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-selected", on ? "true" : "false");
      });

      rows.forEach((row) => {
        row.classList.toggle("is-layer-active", row.getAttribute("data-layer-key") === key);
      });

      if (statusEl) statusEl.textContent = meta.title;
      if (legendEl) {
        legendEl.innerHTML =
          `<span class="lrf-water-column__pill"><span class="lrf-water-column__dot" style="background:${meta.accent}"></span>Aktif Katman: ${meta.label}</span>` +
          `<span class="lrf-water-column__pill"><span class="lrf-water-column__dot" style="background:#ea580c"></span>Aksiyon: ${meta.action}</span>` +
          `<span class="lrf-water-column__pill"><span class="lrf-water-column__dot" style="background:#0d9488"></span>Hedefler: ${meta.fish}</span>`;
      }
      renderWaterColumn();
    };

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => setActiveLayer(btn.getAttribute("data-layer-target")));
    });

    rows.forEach((row) => {
      const key = row.getAttribute("data-layer-key");
      row.addEventListener("click", () => setActiveLayer(key));
      row.addEventListener("mouseenter", () => setActiveLayer(key));
    });

    canvas.addEventListener("click", (ev) => {
      const rect = canvas.getBoundingClientRect();
      const ratio = (ev.clientY - rect.top) / rect.height;
      if (ratio < 0.34) setActiveLayer("surface");
      else if (ratio < 0.68) setActiveLayer("midwater");
      else setActiveLayer("bottom");
    });

    const tick = (now) => {
      if (!isVisible || reduceMotion) {
        rafId = 0;
        lastFrameTs = 0;
        return;
      }
      const ts = typeof now === "number" ? now : performance.now();
      const dt = lastFrameTs ? Math.min(0.05, Math.max(0.001, (ts - lastFrameTs) / 1000)) : 1 / 60;
      lastFrameTs = ts;
      phase += dt * 2.4;
      // Sabit piksel/saniye hızı: hem 60Hz mobilde hem 144Hz geniş ekranda dengeli ve canlı akış
      lureProgress = (lureProgress + (155 * dt) / lastSpanW) % 1;
      renderWaterColumn();
      rafId = requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0] && entries[0].isIntersecting);
          if (isVisible) {
            renderWaterColumn();
            if (!reduceMotion && !rafId) { lastFrameTs = 0; rafId = requestAnimationFrame(tick); }
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.1 }
      );
      io.observe(canvas);
    } else {
      isVisible = true;
      renderWaterColumn();
    }

    window.addEventListener("resize", renderWaterColumn, { passive: true });
    setActiveLayer("midwater");
  })();


  /* ==========================================================================
     🐟 UZMANLIK: HEDEF BALIKLAR HIZLI FİLTRE MOTORU
     ========================================================================== */
  (() => {
    const filterBar = document.getElementById("lrfFishFilterBar");
    const grid = document.getElementById("lrfFishGrid");
    if (!filterBar || !grid) return;

    const buttons = Array.from(filterBar.querySelectorAll(".lrf-fish-filter__btn[data-fish-filter]"));
    const cards = Array.from(grid.querySelectorAll(".lrf-grid-card[data-fish-tags]"));
    const countEl = document.getElementById("lrfFishFilterCount");

    if (!buttons.length || !cards.length) return;

    const applyFishFilter = (filterKey) => {
      let visibleCount = 0;

      cards.forEach((card) => {
        const tags = (card.getAttribute("data-fish-tags") || "").split(/\s+/).filter(Boolean);
        const show = filterKey === "all" || tags.includes(filterKey);
        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      buttons.forEach((btn) => {
        const active = btn.getAttribute("data-fish-filter") === filterKey;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      if (countEl) {
        countEl.textContent = `${visibleCount} / ${cards.length} tür gösteriliyor`;
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFishFilter(btn.getAttribute("data-fish-filter") || "all");
      });
    });

    applyFishFilter("all");
  })();


  /* ==========================================================================
     🎣 KAMIŞ SEÇİMİ: İNTERAKTİF KAMIŞ AKSİYON & UÇ ESNEME CANVAS MOTORU
     ========================================================================== */
  (() => {
    const canvas = document.getElementById("lrfRodFlexCanvas");
    const box = document.getElementById("lrfRodFlexBox");
    if (!canvas || !box) return;

    const statusEl = document.getElementById("lrfRodFlexStatus");
    const sliderEl = document.getElementById("lrfRodLoadSlider");
    const loadValEl = document.getElementById("lrfRodLoadValue");
    const strikeBtn = document.getElementById("lrfRodStrikeBtn");
    const tabs = Array.from(box.querySelectorAll(".lrf-rod-sim__tab"));
    const zoneMetaEl = box.querySelector('[data-rod-meta="zone"]');
    const lureMetaEl = box.querySelector('[data-rod-meta="lure"]');
    const feelMetaEl = box.querySelector('[data-rod-meta="feel"]');

    const ROD_MODES = {
      "extra-fast": {
        title: "Extra Fast • İlk %20 Uç Aksiyonu (Ajing & Keskin Tasma)",
        zoneLabel: "İLK %20 • UÇ AKSİYON",
        zonePill: "Esneme Bölgesi: İlk %20 (Sıklıkla Solid Uçlu)",
        lurePill: "İdeal Sahte: 0.5–3 gr Mikro Silikon & Jig Head",
        feelPill: "Karakter: En Yüksek Vuruş Hissi & Hızlı Tasma",
        hookset: "ÇOK HIZLI",
        accent: "#22d3ee",
        accentSoft: "rgba(34, 211, 238, 0.14)",
        accentGlow: "rgba(34, 211, 238, 0.55)",
        power: 4.5,
        maxCurv: 4.1,
        bendStart: 0.78,
        solidTip: true,
      },
      fast: {
        title: "Fast • Üst %30 Esneme (LRF Altın Standart)",
        zoneLabel: "ÜST %30 • DENGELİ",
        zonePill: "Esneme Bölgesi: Üst %30 (Sıklıkla Tubular Uçlu)",
        lurePill: "İdeal Sahte: 2–7 gr Metal Jig, Maket & Sert Yem",
        feelPill: "Karakter: Keskin Aksiyon & Yüksek Erim Dengesi",
        hookset: "HIZLI",
        accent: "#38bdf8",
        accentSoft: "rgba(56, 189, 248, 0.14)",
        accentGlow: "rgba(56, 189, 248, 0.55)",
        power: 2.35,
        maxCurv: 2.35,
        bendStart: 0.62,
        solidTip: false,
      },
      regular: {
        title: "Regular-Fast • Orta-Üst %45 Esneme (Kafa Darbesi Emici)",
        zoneLabel: "ORTA-ÜST %45 • ESNEK",
        zonePill: "Esneme Bölgesi: Orta-Üst %45 (Mebaring & Maket)",
        lurePill: "İdeal Sahte: 1–5 gr Maket, Crank, Kaşık & Silikon",
        feelPill: "Karakter: Kafa Darbesi Sönümleme & Balık Kaçırmama",
        hookset: "YUMUŞAK / ESNEK",
        accent: "#a855f7",
        accentSoft: "rgba(168, 85, 247, 0.16)",
        accentGlow: "rgba(168, 85, 247, 0.55)",
        power: 1.15,
        maxCurv: 1.28,
        bendStart: 0.36,
        solidTip: false,
      },
    };

    let activeMode = "extra-fast";
    let targetLoad = (sliderEl ? Number(sliderEl.value) : 58) / 100;
    let currentLoad = targetLoad;
    let strikeEnergy = 0;
    let strikePhase = 0;
    let idleTime = 0;
    let lastTs = 0;
    let rafId = 0;
    let isVisible = false;
    const reduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const formatLoadText = (val01) => {
      const grams = Math.round(val01 * 500);
      if (grams < 20) return "Boşta • 0 gr";
      if (grams < 120) return `Mikro Vuruş • ${grams} gr`;
      if (grams < 320) return `Orta Balık • ${grams} gr`;
      return `Trofe Yük • ${grams} gr`;
    };

    const syncUI = () => {
      const m = ROD_MODES[activeMode];
      if (statusEl) statusEl.textContent = m.title;
      if (zoneMetaEl) zoneMetaEl.textContent = m.zonePill;
      if (lureMetaEl) lureMetaEl.textContent = m.lurePill;
      if (feelMetaEl) feelMetaEl.textContent = m.feelPill;
      if (loadValEl) loadValEl.textContent = formatLoadText(targetLoad);
      tabs.forEach((btn) => {
        const isActive = btn.getAttribute("data-rod-action") === activeMode;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");
      });
    };

    const drawFrame = (dt) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr);
      const ch = Math.round(rect.height * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.save();
      ctx.scale(dpr, dpr);

      const W = rect.width;
      const H = rect.height;
      const m = ROD_MODES[activeMode];

      // Smooth load + damped spring oscillation
      currentLoad += (targetLoad - currentLoad) * Math.min(1, dt * 10);
      if (strikeEnergy > 0.002) {
        strikePhase += dt * 18;
        strikeEnergy *= Math.exp(-dt * 2.8);
      } else {
        strikeEnergy = 0;
      }
      idleTime += dt;

      const microBreath = reduceMotion ? 0 : Math.sin(idleTime * 2.4) * 0.014 * Math.max(0.15, currentLoad);
      const strikeOsc = reduceMotion ? 0 : Math.sin(strikePhase) * strikeEnergy * 0.34;
      const effLoad = Math.max(0, Math.min(1.22, currentLoad + microBreath + strikeOsc));

      // 1. Deep ocean telemetry background
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#071824");
      bg.addColorStop(0.55, "#0b2436");
      bg.addColorStop(1, "#081a28");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Geometry anchors (adaptive launch angle so rod NEVER clips top on wide screens)
      const padL = Math.max(24, Math.min(54, W * 0.055));
      const padR = Math.max(26, Math.min(72, W * 0.08));
      const handleX = padL + 20;
      const handleY = H * 0.56;
      const rodLen = Math.max(180, W - padL - padR - 48);
      const targetRise = Math.min(H * 0.24, rodLen * 0.20);
      const baseAngle = -Math.atan2(targetRise, rodLen);

      // 2. Subtle blueprint grid + active bend zone highlight
      const zoneStartX = handleX + rodLen * m.bendStart * Math.cos(baseAngle);
      const zoneEndX = handleX + rodLen * Math.cos(baseAngle);

      const zoneGrad = ctx.createLinearGradient(zoneStartX, 0, zoneEndX + 20, 0);
      zoneGrad.addColorStop(0, "rgba(255,255,255,0)");
      zoneGrad.addColorStop(0.15, m.accentSoft);
      zoneGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = zoneGrad;
      ctx.fillRect(zoneStartX, 0, Math.max(24, zoneEndX - zoneStartX + 24), H);

      ctx.strokeStyle = "rgba(148, 163, 184, 0.1)";
      ctx.lineWidth = 1;
      for (let g = 1; g <= 4; g += 1) {
        const gx = handleX + (rodLen * (g / 4)) * Math.cos(baseAngle);
        ctx.beginPath();
        ctx.setLineDash([3, 5]);
        ctx.moveTo(gx, 28);
        ctx.lineTo(gx, H - 22);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Vertical bend-start marker line
      ctx.strokeStyle = m.accentGlow;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(zoneStartX, 34);
      ctx.lineTo(zoneStartX, H - 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // Zone label positioned safely below top HUD bar on narrow screens
      ctx.font = "700 10.5px Inter, system-ui, sans-serif";
      ctx.fillStyle = m.accent;
      const isNarrow = W < 540;
      if (isNarrow) {
        ctx.textAlign = "right";
        ctx.fillText(m.zoneLabel, W - 14, 52);
      } else {
        ctx.textAlign = "left";
        const labelX = Math.min(W - 155, zoneStartX + 10);
        ctx.fillText(m.zoneLabel, labelX, 26);
      }

      // Bottom axis labels
      ctx.font = "600 10px Inter, system-ui, sans-serif";
      ctx.fillStyle = "rgba(148, 163, 184, 0.65)";
      ctx.textAlign = "left";
      ctx.fillText("SAP / OMURGA", handleX, H - 9);
      ctx.textAlign = "right";
      ctx.fillText("UÇ (TİP)", Math.min(W - 14, zoneEndX + 10), H - 9);

      // 3. Ghost unloaded reference rod (dashed straight line)
      const ghostTipX = handleX + rodLen * Math.cos(baseAngle);
      const ghostTipY = handleY + rodLen * Math.sin(baseAngle);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.24)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      ctx.moveTo(handleX, handleY);
      ctx.lineTo(ghostTipX, ghostTipY);
      ctx.stroke();
      ctx.setLineDash([]);

      // 4. Integrate inextensible Euler-Bernoulli-like rod curve
      const N = 90;
      const ds = rodLen / N;
      const pts = [];
      let cx = handleX;
      let cy = handleY;
      let theta = baseAngle;
      pts.push({ x: cx, y: cy, t: 0, theta });

      for (let i = 1; i <= N; i += 1) {
        const t = i / N;
        const kappa = Math.pow(t, m.power) * m.maxCurv * effLoad;
        theta += (kappa / N);
        cx += ds * Math.cos(theta);
        cy += ds * Math.sin(theta);
        pts.push({ x: cx, y: cy, t, theta });
      }

      const tip = pts[pts.length - 1];
      const tipDeflectDeg = Math.max(0, Math.round(((tip.theta - baseAngle) * 180) / Math.PI));

      // 5. Subtle water surface band + tensioned PE fishing line to mini fish silhouette
      const waterLineY = H - 40;
      const waterGrad = ctx.createLinearGradient(0, waterLineY, 0, H);
      waterGrad.addColorStop(0, "rgba(14, 116, 144, 0.18)");
      waterGrad.addColorStop(1, "rgba(7, 24, 36, 0.45)");
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, waterLineY, W, H - waterLineY);

      ctx.beginPath();
      for (let wx = 0; wx <= W; wx += 14) {
        const wy = waterLineY + Math.sin(wx * 0.025 + idleTime * 2.2) * 1.6;
        if (wx === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.strokeStyle = "rgba(103, 232, 249, 0.32)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      const pullX = Math.min(W - 30, tip.x + Math.min(22, 8 + effLoad * 14));
      const pullY = Math.min(H - 18, Math.max(waterLineY + 14, tip.y + 24));

      ctx.strokeStyle = "rgba(251, 146, 60, 0.85)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.setLineDash([4, 3]);
      ctx.moveTo(tip.x, tip.y);
      ctx.lineTo(pullX - 9, pullY - 1);
      ctx.stroke();
      ctx.setLineDash([]);

      // Shockwave ripple rings on strike test
      if (strikeEnergy > 0.04) {
        const ring1 = 10 + (1 - strikeEnergy) * 28;
        const ring2 = 6 + (1 - strikeEnergy) * 18;
        ctx.save();
        ctx.strokeStyle = `rgba(251, 146, 60, ${Math.min(0.75, strikeEnergy * 0.85).toFixed(2)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(pullX, pullY, ring1, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = `rgba(103, 232, 249, ${Math.min(0.65, strikeEnergy * 0.7).toFixed(2)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(pullX, pullY, ring2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Mini fish silhouette (scaled gently by load, wags tail on pull/strike)
      const fishScale = 0.82 + Math.min(0.45, effLoad * 0.42);
      const tailWag = reduceMotion ? 0 : Math.sin(idleTime * 6 + strikePhase * 1.4) * (2.2 + strikeEnergy * 3.5);
      ctx.save();
      ctx.translate(pullX, pullY);
      ctx.rotate(-0.18 + (strikeEnergy > 0.05 ? Math.sin(strikePhase) * 0.14 : 0));
      ctx.scale(fishScale, fishScale);

      // Soft glow behind fish
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fillStyle = strikeEnergy > 0.05 ? "rgba(251, 146, 60, 0.28)" : "rgba(56, 189, 248, 0.16)";
      ctx.fill();

      // Fish body (facing left-upward pulling against the line)
      ctx.fillStyle = strikeEnergy > 0.05 ? "#fb923c" : "#38bdf8";
      ctx.beginPath();
      ctx.ellipse(0, 0, 10.5, 4.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Forked tail
      ctx.beginPath();
      ctx.moveTo(8.5, 0);
      ctx.lineTo(15.5, -4.8 + tailWag * 0.45);
      ctx.lineTo(13.2, 0 + tailWag * 0.25);
      ctx.lineTo(15.5, 4.8 + tailWag * 0.45);
      ctx.closePath();
      ctx.fill();

      // Subtle dorsal fin
      ctx.beginPath();
      ctx.moveTo(-2, -4.2);
      ctx.quadraticCurveTo(2, -7.8, 5.5, -3.6);
      ctx.closePath();
      ctx.fill();

      // Crisp eye
      ctx.fillStyle = "#071824";
      ctx.beginPath();
      ctx.arc(-6, -1.1, 1.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (strikeEnergy > 0.22) {
        ctx.save();
        ctx.font = "800 10px Inter, system-ui, sans-serif";
        ctx.fillStyle = `rgba(253, 186, 116, ${Math.min(1, strikeEnergy * 1.2).toFixed(2)})`;
        ctx.textAlign = "right";
        ctx.fillText("VURUŞ!", pullX - 18, pullY - 8);
        ctx.restore();
      }

      // 6. Render tapered carbon blank (base + glowing active flex segment)
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Soft glow behind active bend segment
      ctx.beginPath();
      let startedGlow = false;
      for (let i = 0; i < pts.length; i += 1) {
        if (pts[i].t >= m.bendStart) {
          if (!startedGlow) {
            ctx.moveTo(pts[i].x, pts[i].y);
            startedGlow = true;
          } else {
            ctx.lineTo(pts[i].x, pts[i].y);
          }
        }
      }
      ctx.strokeStyle = m.accentGlow;
      ctx.lineWidth = 9;
      ctx.stroke();

      // Tapered blank segments
      for (let i = 1; i < pts.length; i += 1) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        const t = p1.t;
        const wSeg = 5.4 * (1 - t) + 1.8 * t;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineWidth = wSeg;
        if (m.solidTip && t >= 0.80) {
          ctx.strokeStyle = "#e0f2fe";
        } else if (t >= m.bendStart) {
          ctx.strokeStyle = m.accent;
        } else {
          ctx.strokeStyle = "#cbd5e1";
        }
        ctx.stroke();
      }

      // 7. Fuji K-series guide rings along the blank
      const guideFracs = [0.24, 0.38, 0.52, 0.64, 0.76, 0.88, 0.99];
      guideFracs.forEach((gf, idx) => {
        const p = pts[Math.min(pts.length - 1, Math.round(gf * N))];
        const nx = -Math.sin(p.theta);
        const ny = Math.cos(p.theta);
        const stand = Math.max(3, 7 - idx * 0.65);
        const gx = p.x + nx * stand;
        const gy = p.y + ny * stand;
        ctx.strokeStyle = "rgba(226, 232, 240, 0.72)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(gx, gy);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(gx, gy, Math.max(1.8, 3.1 - idx * 0.2), 0, Math.PI * 2);
        ctx.stroke();
      });

      // 8. Split-EVA handle + mini spinning reel on left
      ctx.save();
      ctx.translate(handleX, handleY);
      ctx.rotate(baseAngle);
      // Butt grip
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      (typeof ctx.roundRect==="function"?ctx.roundRect(-24,-4.5,42,9,4):ctx.rect(-24,-4.5,42,9));
      ctx.fill();
      ctx.stroke();
      // Metallic reel seat ring
      ctx.fillStyle = m.accent;
      ctx.fillRect(14, -4.5, 6, 9);
      // Mini spinning reel stem + spool underneath
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(10, 4.5);
      ctx.lineTo(13, 18);
      ctx.stroke();
      ctx.fillStyle = "#334155";
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(15, 22, 9, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // 9. Top-left crisp telemetry HUD pill
      const hudText = `UÇ SAPMASI: ${tipDeflectDeg}°  •  TASMA: ${m.hookset}`;
      ctx.font = "700 10.5px Inter, system-ui, sans-serif";
      const tw = ctx.measureText(hudText).width;
      const hudX = 14;
      const hudY = 12;
      ctx.fillStyle = "rgba(7, 24, 36, 0.78)";
      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      (typeof ctx.roundRect==="function"?ctx.roundRect(hudX,hudY,tw + 20,24,999):ctx.rect(hudX,hudY,tw + 20,24));
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "left";
      ctx.fillText(hudText, hudX + 10, hudY + 15.5);

      ctx.restore();
    };

    const tick = (ts) => {
      if (!isVisible) return;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      drawFrame(dt);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (isVisible) return;
      isVisible = true;
      lastTs = 0;
      if (reduceMotion) {
        drawFrame(0.016);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      isVisible = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-rod-action");
        if (!mode || !ROD_MODES[mode]) return;
        activeMode = mode;
        strikeEnergy = Math.max(strikeEnergy, 0.45);
        strikePhase = 0;
        syncUI();
        drawFrame(0.016);
      });
    });

    if (sliderEl) {
      sliderEl.addEventListener("input", () => {
        targetLoad = Number(sliderEl.value) / 100;
        if (loadValEl) loadValEl.textContent = formatLoadText(targetLoad);
        if (reduceMotion) drawFrame(0.016);
      });
    }

    if (strikeBtn) {
      strikeBtn.addEventListener("click", () => {
        strikeEnergy = 1.0;
        strikePhase = 0;
        if (targetLoad < 0.25 && sliderEl) {
          sliderEl.value = "48";
          targetLoad = 0.48;
          if (loadValEl) loadValEl.textContent = formatLoadText(targetLoad);
        }
        if (reduceMotion) drawFrame(0.016);
      });
    }

    syncUI();
    drawFrame(0.016);

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) startLoop();
          else stopLoop();
        },
        { rootMargin: "120px" }
      );
      obs.observe(box);
    } else {
      startLoop();
    }

    window.addEventListener("resize", () => drawFrame(0.016));
  })();


  /* ==========================================================================
     ⏱️ SAHTE SEÇİMİ: İNTERAKTİF BATIŞ HIZI (COUNTDOWN) & AKINTI CANVAS MOTORU
     ========================================================================== */
  (() => {
    const canvas = document.getElementById("lrfSinkSimCanvas");
    const box = document.getElementById("lrfSinkSimBox");
    if (!canvas || !box) return;

    const statusEl = document.getElementById("lrfSinkSimStatus");
    const depthSlider = document.getElementById("lrfSinkDepthSlider");
    const depthValEl = document.getElementById("lrfSinkDepthValue");
    const castBtn = document.getElementById("lrfSinkCastBtn");
    const weightTabs = Array.from(box.querySelectorAll(".lrf-sink-sim__tab"));
    const currentBtns = Array.from(box.querySelectorAll(".lrf-sink-sim__current-btn"));
    const cdMetaEl = box.querySelector('[data-sink-meta="countdown"]');
    const driftMetaEl = box.querySelector('[data-sink-meta="drift"]');
    const tipMetaEl = box.querySelector('[data-sink-meta="tip"]');

    const WEIGHT_META = {
      light: {
        title: "Mikro Gramaj (0.8–1.5 gr) • Yavaş Süzülüş & Sığ Su Hattı",
        sinkCmPerSec: 26,
        driftFactor: 1.45,
        accent: "#22d3ee",
        accentGlow: "rgba(34, 211, 238, 0.35)",
        lureType: "silicone",
      },
      mid: {
        title: "Çok Yönlü Gramaj (2–4 gr) • Dengeli İniş & Orta Su / Dip",
        sinkCmPerSec: 46,
        driftFactor: 0.85,
        accent: "#38bdf8",
        accentGlow: "rgba(56, 189, 248, 0.35)",
        lureType: "jighead",
      },
      heavy: {
        title: "Ağır / Micro Jig (5–10 gr) • Hızlı Dalış & Akıntı Delici",
        sinkCmPerSec: 82,
        driftFactor: 0.42,
        accent: "#a855f7",
        accentGlow: "rgba(168, 85, 247, 0.38)",
        lureType: "metaljig",
      },
    };

    const CURRENT_META = {
      calm: { label: "Durgun", speed: 0.14, flowPx: 14, dragSlow: 1.0 },
      moderate: { label: "Orta", speed: 0.48, flowPx: 42, dragSlow: 0.88 },
      strong: { label: "Sert", speed: 0.92, flowPx: 86, dragSlow: 0.72 },
    };

    let activeWeight = "mid";
    let activeCurrent = "moderate";
    let depthM = depthSlider ? Number(depthSlider.value) : 5;
    let simProgress = 0.62; // 0..1 descent, pauses briefly at bottom then loops cleanly
    let holdTimer = 0;
    let timeAcc = 0;
    let lastTs = 0;
    let rafId = 0;
    let isVisible = false;
    const reduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const computeMetrics = () => {
      const w = WEIGHT_META[activeWeight];
      const c = CURRENT_META[activeCurrent];
      const effSink = Math.max(14, Math.round(w.sinkCmPerSec * c.dragSlow));
      const countdownSec = (depthM * 100) / effSink;
      const driftMeters = Math.max(0.2, countdownSec * c.speed * 0.45 * w.driftFactor);
      let driftText = "Düşük";
      if (driftMeters >= 3.2) driftText = "Yüksek";
      else if (driftMeters >= 1.4) driftText = "Orta";

      let tip = "Orta akıntıda dibi net hissetmek için ideal denge";
      if (activeWeight === "light" && activeCurrent === "strong") {
        tip = "Sert akıntıda 1 gr dip tutmaz; 3–5 gr'a çıkmak şart";
      } else if (activeWeight === "light" && activeCurrent === "calm") {
        tip = "Durgun sığ suda yavaş süzülüş seçici balığı tetikler";
      } else if (activeWeight === "light") {
        tip = "Akıntıya karşı 45° yukarı atıp sürüklenerek indir";
      } else if (activeWeight === "heavy" && depthM <= 3.5 && activeCurrent === "calm") {
        tip = "Sığ ve durgun suda 5+ gr dibe çok hızlı vurur, takılma riski artar";
      } else if (activeWeight === "heavy") {
        tip = "Sert akıntı ve derin merada dibi saniyeler içinde bulur";
      } else if (activeCurrent === "calm") {
        tip = "Gergin hat (tight-line) inişle düşüş anındaki vuruşları yakala";
      }
      return { effSink, countdownSec, driftMeters, driftText, tip };
    };

    const syncUI = () => {
      const w = WEIGHT_META[activeWeight];
      const met = computeMetrics();
      if (statusEl) statusEl.textContent = w.title;
      if (depthValEl) depthValEl.textContent = `${depthM.toFixed(1)} metre`;
      if (cdMetaEl) cdMetaEl.textContent = `Dibe İniş (Countdown): ~${met.countdownSec.toFixed(1)} sn (${depthM.toFixed(1)} m)`;
      if (driftMetaEl) driftMetaEl.textContent = `Akıntı Sürüklenmesi: ${met.driftText} (~${met.driftMeters.toFixed(1)} m)`;
      if (tipMetaEl) tipMetaEl.textContent = `Saha Notu: ${met.tip}`;

      weightTabs.forEach((btn) => {
        const active = btn.getAttribute("data-sink-weight") === activeWeight;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      currentBtns.forEach((btn) => {
        const active = btn.getAttribute("data-sink-current") === activeCurrent;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    };

    const drawMiniFish = (ctx, x, y, size, dir, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir, 1);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, size, size * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-size * 0.85, 0);
      ctx.lineTo(-size * 1.45, -size * 0.45);
      ctx.lineTo(-size * 1.45, size * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = (dt) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr);
      const ch = Math.round(rect.height * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.save();
      ctx.scale(dpr, dpr);

      const W = rect.width;
      const H = rect.height;
      const wMeta = WEIGHT_META[activeWeight];
      const cMeta = CURRENT_META[activeCurrent];
      const met = computeMetrics();

      timeAcc += dt;

      // Advance descent animation (compressed visually to 2.2s..5.5s loop so it feels snappy & clear)
      if (!reduceMotion) {
        const visualDuration = Math.max(1.8, Math.min(5.2, met.countdownSec * 0.36));
        if (simProgress < 1) {
          simProgress = Math.min(1, simProgress + dt / visualDuration);
          if (simProgress >= 1) holdTimer = 1.65;
        } else {
          holdTimer -= dt;
          if (holdTimer <= 0) simProgress = 0;
        }
      }

      const surfaceY = 44;
      const bottomY = H - 28;
      const waterH = bottomY - surfaceY;

      // 1. Deep ocean water gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#071824");
      bg.addColorStop(0.18, "#0c2d45");
      bg.addColorStop(0.65, "#092134");
      bg.addColorStop(1, "#061421");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // 2. Mid-depth dashed grid line
      ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
      ctx.lineWidth = 1;
      const midY = surfaceY + 0.5 * waterH;
      ctx.beginPath();
      ctx.setLineDash([4, 5]);
      ctx.moveTo(14, midY);
      ctx.lineTo(W - 50, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // 3. Animated underwater current streaks
      const streakCount = activeCurrent === "calm" ? 4 : activeCurrent === "moderate" ? 8 : 13;
      ctx.strokeStyle = activeCurrent === "strong" ? "rgba(103, 232, 249, 0.24)" : "rgba(103, 232, 249, 0.14)";
      ctx.lineWidth = 1.25;
      for (let i = 0; i < streakCount; i += 1) {
        const rowY = surfaceY + 20 + ((i + 0.5) / streakCount) * (waterH - 34);
        const len = 26 + (i % 3) * 18;
        const speed = cMeta.flowPx * (0.75 + (i % 4) * 0.15);
        const sx = ((timeAcc * speed + i * 147) % (W + 80)) - 40;
        ctx.beginPath();
        ctx.moveTo(sx, rowY);
        ctx.lineTo(sx + len, rowY);
        ctx.stroke();
      }

      // 4. Shimmering surface wave at surfaceY
      ctx.beginPath();
      for (let x = 0; x <= W; x += 12) {
        const y = surfaceY + Math.sin(x * 0.02 + timeAcc * 2.4) * 2.1;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(103, 232, 249, 0.65)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // 5. Rocky seabed silhouette at bottom
      ctx.fillStyle = "#162436";
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, bottomY + 3);
      const ridgePts = [0.12, 0.24, 0.37, 0.52, 0.66, 0.79, 0.91, 1.0];
      const ridgeOff = [-4, 2, -6, 3, -5, 1, -4, 2];
      ridgePts.forEach((rp, idx) => {
        ctx.lineTo(W * rp, bottomY + ridgeOff[idx]);
      });
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      // Crisp depth ruler labels above seabed
      ctx.font = "600 10px Inter, system-ui, sans-serif";
      ctx.fillStyle = "rgba(203, 213, 225, 0.78)";
      ctx.textAlign = "right";
      ctx.fillText("0 m", W - 12, surfaceY - 6);
      ctx.fillText(`${(depthM * 0.5).toFixed(1)} m`, W - 12, surfaceY + 0.5 * waterH + 3);
      ctx.fillText(`${depthM.toFixed(1)} m`, W - 12, bottomY - 7);

      // Ambient bottom/mid fish silhouettes
      drawMiniFish(ctx, W * 0.74 + Math.sin(timeAcc * 0.7) * 16, surfaceY + waterH * 0.56, 8, -1, "#38bdf8", 0.45);
      drawMiniFish(ctx, W * 0.28 + Math.cos(timeAcc * 0.6) * 14, bottomY - 16, 8.5, 1, "#818cf8", 0.42);

      // 6. Trajectory curve (splashdown left-center -> drifted bottom touchdown)
      const startX = Math.max(48, W * 0.20);
      const maxDriftPx = Math.min(W * 0.54, Math.max(24, met.driftMeters * (W * 0.085)));
      const getPos = (p) => {
        const x = startX + maxDriftPx * Math.pow(p, 1.25);
        const y = surfaceY + waterH * p;
        return { x, y };
      };

      // Full dotted descent path preview
      ctx.strokeStyle = "rgba(251, 146, 60, 0.48)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      for (let i = 0; i <= 32; i += 1) {
        const pt = getPos(i / 32);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Active traced portion in theme accent glow
      const cur = getPos(simProgress);
      ctx.strokeStyle = wMeta.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      const steps = Math.max(2, Math.round(simProgress * 32));
      for (let i = 0; i <= steps; i += 1) {
        const pt = getPos((i / steps) * simProgress);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Splashdown marker on surface
      ctx.beginPath();
      ctx.arc(startX, surfaceY, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#e0f2fe";
      ctx.fill();

      // 7. Animated descending lure (jig head / silicone / metal jig)
      ctx.save();
      ctx.translate(cur.x, cur.y);
      const tilt = Math.atan2(waterH, maxDriftPx * 1.25) * 0.45;
      ctx.rotate(tilt);
      // Glow halo
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fillStyle = wMeta.accentGlow;
      ctx.fill();

      if (wMeta.lureType === "metaljig") {
        // Sleek metal micro jig body
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.ellipse(0, 0, 10, 3.3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = wMeta.accent;
        ctx.beginPath();
        ctx.ellipse(1, -1, 7, 1.5, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Round jig head + wiggling silicone tail
        ctx.fillStyle = "#fb923c";
        ctx.beginPath();
        ctx.arc(4, 0, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        const wag = Math.sin(timeAcc * 10) * 2.5;
        ctx.strokeStyle = wMeta.accent;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-6, wag, -13, -wag * 0.7);
        ctx.stroke();
      }
      ctx.restore();

      // Live tracking depth/timer pill beside lure
      const curDepth = (depthM * simProgress).toFixed(1);
      const curSec = (met.countdownSec * simProgress).toFixed(1);
      const tagText = simProgress >= 0.99 ? `DİP TEMASI! • ${met.countdownSec.toFixed(1)} sn` : `${curDepth} m • ${curSec} sn`;
      ctx.font = "700 10.5px Inter, system-ui, sans-serif";
      const tagW = ctx.measureText(tagText).width + 16;
      const tagX = Math.min(W - tagW - 46, Math.max(12, cur.x + 16));
      const tagY = Math.min(bottomY - 26, Math.max(surfaceY + 8, cur.y - 11));
      ctx.fillStyle = simProgress >= 0.99 ? "rgba(234, 88, 12, 0.88)" : "rgba(7, 24, 36, 0.84)";
      ctx.strokeStyle = simProgress >= 0.99 ? "rgba(255, 237, 213, 0.65)" : "rgba(148, 163, 184, 0.3)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      (typeof ctx.roundRect==="function"?ctx.roundRect(tagX,tagY,tagW,22,999):ctx.rect(tagX,tagY,tagW,22));
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "left";
      ctx.fillText(tagText, tagX + 8, tagY + 14.5);

      // Bottom touchdown ripple ring
      if (simProgress >= 0.98) {
        const rp = (1.65 - Math.max(0, holdTimer)) / 1.65;
        ctx.strokeStyle = `rgba(251, 146, 60, ${Math.max(0, 0.75 - rp * 0.75).toFixed(2)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(cur.x, bottomY, 10 + rp * 26, 4 + rp * 6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 8. Top-left crisp telemetry HUD pill
      const hudText = `BATIŞ HIZI: ${met.effSink} cm/sn  •  COUNTDOWN: ${met.countdownSec.toFixed(1)} sn`;
      ctx.font = "700 10.5px Inter, system-ui, sans-serif";
      const hudW = ctx.measureText(hudText).width + 20;
      ctx.fillStyle = "rgba(7, 24, 36, 0.80)";
      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      (typeof ctx.roundRect==="function"?ctx.roundRect(14,10,hudW,24,999):ctx.rect(14,10,hudW,24));
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "left";
      ctx.fillText(hudText, 24, 25.5);

      ctx.restore();
    };

    const tick = (ts) => {
      if (!isVisible) return;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      drawFrame(dt);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (isVisible) return;
      isVisible = true;
      lastTs = 0;
      if (reduceMotion) drawFrame(0.016);
      else rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      isVisible = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    weightTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const w = btn.getAttribute("data-sink-weight");
        if (!w || !WEIGHT_META[w]) return;
        activeWeight = w;
        simProgress = 0;
        syncUI();
        drawFrame(0.016);
      });
    });

    currentBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = btn.getAttribute("data-sink-current");
        if (!c || !CURRENT_META[c]) return;
        activeCurrent = c;
        simProgress = 0;
        syncUI();
        drawFrame(0.016);
      });
    });

    if (depthSlider) {
      depthSlider.addEventListener("input", () => {
        depthM = Number(depthSlider.value);
        syncUI();
        if (reduceMotion) drawFrame(0.016);
      });
    }

    if (castBtn) {
      castBtn.addEventListener("click", () => {
        simProgress = 0;
        holdTimer = 0;
        drawFrame(0.016);
      });
    }

    syncUI();
    drawFrame(0.016);

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) startLoop();
          else stopLoop();
        },
        { rootMargin: "120px" }
      );
      obs.observe(box);
    } else {
      startLoop();
    }

    window.addEventListener("resize", () => drawFrame(0.016));
  })();


  /* ==========================================================================
     ⚙️ MAKİNE SEÇİMİ: İNTERAKTİF DEVİR ORANI (PG / STANDART / HG-XG) CANVAS MOTORU
     ========================================================================== */
  (() => {
    const canvas = document.getElementById("lrfReelSimCanvas");
    const box = document.getElementById("lrfReelSimBox");
    if (!canvas || !box) return;

    const statusEl = document.getElementById("lrfReelSimStatus");
    const rpmSlider = document.getElementById("lrfReelRpmSlider");
    const rpmValEl = document.getElementById("lrfReelRpmValue");
    const turnBtn = document.getElementById("lrfReelTurnBtn");
    const tabs = Array.from(box.querySelectorAll(".lrf-reel-sim__tab"));
    const turnMetaEl = box.querySelector('[data-reel-meta="turn"]');
    const speedMetaEl = box.querySelector('[data-reel-meta="speed"]');
    const useMetaEl = box.querySelector('[data-reel-meta="use"]');

    const GEARS = [
      {
        key: "pg",
        shortLabel: "PG • 4.6:1",
        title: "PG (Düşük Devir • 4.6:1) • Yavaş Dip Tarama & Yüksek Tork",
        ratio: 4.6,
        cmPerTurn: 56,
        accent: "#22d3ee",
        bgTint: "rgba(34, 211, 238, 0.14)",
        useText: "Dip silikon, gece eşkina, mırmır & ağır yavaş tarama",
      },
      {
        key: "std",
        shortLabel: "STANDART • 5.2:1",
        title: "Standart Devir (5.2:1) • Hem Silikon Hem Jig İçin Altın Denge",
        ratio: 5.2,
        cmPerTurn: 68,
        accent: "#38bdf8",
        bgTint: "rgba(56, 189, 248, 0.14)",
        useText: "Tek makineyle silikon + micro jig + istavrit/levrek dengesi",
      },
      {
        key: "hg",
        shortLabel: "HG / XG • 6.2:1",
        title: "HG / XG (Yüksek Devir • 6.2:1) • Hızlı İp Toplama & Akıntı",
        ratio: 6.2,
        cmPerTurn: 81,
        accent: "#a855f7",
        bgTint: "rgba(168, 85, 247, 0.16)",
        useText: "WTD su üstü, maket balık, hızlı micro jig & boğaz akıntısı",
      },
    ];

    const GEAR_MAP = Object.fromEntries(GEARS.map((g) => [g.key, g]));

    let activeGear = "std";
    let turnsPerSec = rpmSlider ? Number(rpmSlider.value) : 1.0;
    let crankAngle = 0;
    let raceTime = 1.1; // seconds since synchronized race start
    let lastTs = 0;
    let rafId = 0;
    let isVisible = false;
    const reduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const formatTempo = (tps) => {
      if (tps <= 0.7) return `Yavaş Dip • ${tps.toFixed(1)} tur/sn`;
      if (tps <= 1.2) return `Normal • ${tps.toFixed(1)} tur/sn`;
      return `Hızlı Kaçış • ${tps.toFixed(1)} tur/sn`;
    };

    const syncUI = () => {
      const g = GEAR_MAP[activeGear];
      const cmSec = Math.round(g.cmPerTurn * turnsPerSec);
      const turnsFor20m = Math.round(2000 / g.cmPerTurn);
      if (statusEl) statusEl.textContent = g.title;
      if (rpmValEl) rpmValEl.textContent = formatTempo(turnsPerSec);
      if (turnMetaEl) turnMetaEl.textContent = `1 Tur Sarım: ${g.cmPerTurn} cm (${g.ratio}:1)`;
      if (speedMetaEl) speedMetaEl.textContent = `Anlık Sahte Hızı: ${cmSec} cm/sn • 20 m = ${turnsFor20m} tur`;
      if (useMetaEl) useMetaEl.textContent = `En İyi Kullanım: ${g.useText}`;

      tabs.forEach((btn) => {
        const isActive = btn.getAttribute("data-reel-gear") === activeGear;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");
      });
    };

    const drawFrame = (dt) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr);
      const ch = Math.round(rect.height * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.save();
      ctx.scale(dpr, dpr);

      const W = rect.width;
      const H = rect.height;
      const sel = GEAR_MAP[activeGear];
      const isNarrow = W < 540;

      if (!reduceMotion) {
        crankAngle += dt * turnsPerSec * Math.PI * 2;
        raceTime += dt;
        // Loop race smoothly when fastest gear (81 cm/tur) crosses 280 cm virtual track
        const maxTrackCm = 260;
        if (raceTime * 81 * turnsPerSec > maxTrackCm + 55) {
          raceTime = 0;
        }
      }

      // 1. Deep ocean background
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#071824");
      bg.addColorStop(0.55, "#0b2436");
      bg.addColorStop(1, "#071724");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Layout split: left rotor dial (desktop/tablet) + right 3-lane speed tracks
      const dialW = isNarrow ? 0 : Math.min(230, Math.max(175, W * 0.22));
      const trackLeft = isNarrow ? 14 : dialW + 16;
      const trackRight = W - 16;
      const trackW = Math.max(120, trackRight - trackLeft);

      // 2. Left side: Animated Crank & Rotor Dial (desktop/tablet)
      if (!isNarrow) {
        const cx = dialW * 0.5 + 4;
        const cy = H * 0.54;
        const outerR = Math.min(64, dialW * 0.31);
        const innerR = outerR * 0.62;

        // Subtle panel divider
        ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(dialW, 18);
        ctx.lineTo(dialW, H - 18);
        ctx.stroke();

        // Outer crank orbit ring
        ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
        ctx.stroke();

        // Rotor ring (spins sel.ratio times faster than crank!)
        const rotorAngle = crankAngle * sel.ratio;
        ctx.strokeStyle = sel.accent;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(cx, cy, innerR, rotorAngle, rotorAngle + Math.PI * 1.15);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, innerR, rotorAngle + Math.PI, rotorAngle + Math.PI * 1.45);
        ctx.stroke();

        // Inner spool core
        ctx.fillStyle = "rgba(7, 24, 36, 0.9)";
        ctx.strokeStyle = "rgba(226, 232, 240, 0.25)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, innerR * 0.72, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crank handle arm & knob orbiting outerR
        const kx = cx + Math.cos(crankAngle) * outerR;
        const ky = cy + Math.sin(crankAngle) * outerR;
        ctx.strokeStyle = "rgba(226, 232, 240, 0.55)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(crankAngle) * (innerR * 0.72), cy + Math.sin(crankAngle) * (innerR * 0.72));
        ctx.lineTo(kx, ky);
        ctx.stroke();

        ctx.fillStyle = "#fb923c";
        ctx.beginPath();
        ctx.arc(kx, ky, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Center ratio text
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 13px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${sel.ratio}:1`, cx, cy + 4);

        // Label below dial
        ctx.fillStyle = "rgba(148, 163, 184, 0.78)";
        ctx.font = "700 10px Inter, system-ui, sans-serif";
        ctx.fillText("KOL → ROTOR HIZI", cx, H - 14);
      }

      // 3. Right side: 3-Lane Simultaneous Speed Comparison Track
      const topPad = 44;
      const botPad = 14;
      const lanesH = H - topPad - botPad;
      const laneH = lanesH / 3;
      const maxTrackCm = 260;

      // Top-left HUD pill (aligned over tracks on desktop, or top-left on mobile)
      const cmSec = Math.round(sel.cmPerTurn * turnsPerSec);
      const hudText = `1 TUR: ${sel.cmPerTurn} cm  •  HIZ: ${cmSec} cm/sn`;
      ctx.font = "700 10.5px Inter, system-ui, sans-serif";
      const hudW = ctx.measureText(hudText).width + 20;
      const hudX = isNarrow ? 12 : trackLeft;
      ctx.fillStyle = "rgba(7, 24, 36, 0.82)";
      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      (typeof ctx.roundRect==="function"?ctx.roundRect(hudX,10,hudW,24,999):ctx.rect(hudX,10,hudW,24));
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "left";
      ctx.fillText(hudText, hudX + 10, 25.5);

      // Distance scale hint on top-right
      if (!isNarrow) {
        ctx.fillStyle = "rgba(148, 163, 184, 0.65)";
        ctx.font = "600 10px Inter, system-ui, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText("EŞİT KOL TEMPOSUNDA SAHTE HIZI KIYASLAMASI →", trackRight - 4, 25);
      }

      GEARS.forEach((g, idx) => {
        const y0 = topPad + idx * laneH;
        const yc = y0 + laneH * 0.5;
        const isSel = g.key === activeGear;

        // Highlight active lane band
        ctx.fillStyle = isSel ? g.bgTint : "rgba(15, 23, 42, 0.22)";
        ctx.strokeStyle = isSel ? g.accent : "rgba(148, 163, 184, 0.12)";
        ctx.lineWidth = isSel ? 1.2 : 1;
        ctx.beginPath();
        (typeof ctx.roundRect==="function"?ctx.roundRect(trackLeft,y0 + 3,trackW,laneH - 6,10):ctx.rect(trackLeft,y0 + 3,trackW,laneH - 6));
        ctx.fill();
        ctx.stroke();

        // Lane label on left
        ctx.font = isSel ? "800 10.5px Inter, system-ui, sans-serif" : "600 10px Inter, system-ui, sans-serif";
        ctx.fillStyle = isSel ? "#ffffff" : "rgba(148, 163, 184, 0.68)";
        ctx.textAlign = "left";
        ctx.fillText(g.shortLabel, trackLeft + 10, y0 + 18);

        // Right-side cm/turn readout
        ctx.textAlign = "right";
        ctx.fillStyle = isSel ? g.accent : "rgba(148, 163, 184, 0.58)";
        ctx.font = isSel ? "800 10.5px Inter, system-ui, sans-serif" : "600 10px Inter, system-ui, sans-serif";
        ctx.fillText(`${g.cmPerTurn} cm/tur`, trackRight - 10, y0 + 18);

        // Swimming path line
        const pathStart = trackLeft + 14;
        const pathEnd = trackRight - 18;
        const pathLen = Math.max(60, pathEnd - pathStart);
        const swimY = y0 + laneH * 0.66;

        ctx.strokeStyle = isSel ? "rgba(255, 255, 255, 0.22)" : "rgba(148, 163, 184, 0.12)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.setLineDash([4, 4]);
        ctx.moveTo(pathStart, swimY);
        ctx.lineTo(pathEnd, swimY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Lure position along track (moves right-to-left OR left-to-right; left-to-right reads like a race!)
        const distCm = Math.min(maxTrackCm, raceTime * g.cmPerTurn * turnsPerSec);
        const frac = distCm / maxTrackCm;
        const lx = pathStart + frac * pathLen;
        const wobble = reduceMotion ? 0 : Math.sin(raceTime * (g.ratio * 2.2)) * (isSel ? 3.2 : 1.8);
        const ly = swimY + wobble;

        // Traced wake behind lure
        ctx.strokeStyle = isSel ? g.accent : "rgba(148, 163, 184, 0.35)";
        ctx.lineWidth = isSel ? 2.6 : 1.5;
        ctx.beginPath();
        ctx.moveTo(pathStart, swimY);
        ctx.lineTo(lx, ly);
        ctx.stroke();

        // Lure silhouette
        ctx.save();
        ctx.translate(lx, ly);
        if (isSel) {
          ctx.beginPath();
          ctx.arc(0, 0, 11, 0, Math.PI * 2);
          ctx.fillStyle = g.bgTint;
          ctx.fill();
        }
        ctx.fillStyle = isSel ? "#fb923c" : "rgba(148, 163, 184, 0.65)";
        ctx.beginPath();
        ctx.ellipse(0, 0, isSel ? 7.5 : 5.5, isSel ? 3.4 : 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.lineTo(-11, -3.2);
        ctx.lineTo(-11, 3.2);
        ctx.closePath();
        ctx.fill();
        if (isSel) {
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(3.5, -0.8, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      ctx.restore();
    };

    const tick = (ts) => {
      if (!isVisible) return;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      drawFrame(dt);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (isVisible) return;
      isVisible = true;
      lastTs = 0;
      if (reduceMotion) drawFrame(0.016);
      else rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      isVisible = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-reel-gear");
        if (!key || !GEAR_MAP[key]) return;
        activeGear = key;
        raceTime = 0;
        syncUI();
        drawFrame(0.016);
      });
    });

    if (rpmSlider) {
      rpmSlider.addEventListener("input", () => {
        turnsPerSec = Number(rpmSlider.value);
        syncUI();
        if (reduceMotion) drawFrame(0.016);
      });
    }

    if (turnBtn) {
      turnBtn.addEventListener("click", () => {
        raceTime = 0;
        drawFrame(0.016);
      });
    }

    syncUI();
    drawFrame(0.016);

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) startLoop();
          else stopLoop();
        },
        { rootMargin: "120px" }
      );
      obs.observe(box);
    } else {
      startLoop();
    }

    window.addEventListener("resize", () => drawFrame(0.016));
  })();


  /* ==========================================================================
     🔗 MİSİNA & LİDER: İNTERAKTİF PE × LİDER × DÜĞÜM ZAYIF HALKA CANVAS MOTORU
     ========================================================================== */
  (() => {
    const canvas = document.getElementById("lrfLineSimCanvas");
    const box = document.getElementById("lrfLineSimBox");
    if (!canvas || !box) return;

    const statusEl = document.getElementById("lrfLineSimStatus");
    const fcSlider = document.getElementById("lrfLineFcSlider");
    const fcValEl = document.getElementById("lrfLineFcValue");
    const pullBtn = document.getElementById("lrfLinePullBtn");
    const peTabs = Array.from(box.querySelectorAll(".lrf-line-sim__tab"));
    const knotBtns = Array.from(box.querySelectorAll(".lrf-line-sim__knot-btn"));
    const weakMetaEl = box.querySelector('[data-line-meta="weak"]');
    const dragMetaEl = box.querySelector('[data-line-meta="drag"]');
    const balMetaEl = box.querySelector('[data-line-meta="balance"]');

    const PE_META = {
      pe02: {
        label: "PE #0.2",
        mm: "0.07 mm",
        kg: 2.0,
        title: "PE #0.2 (0.07 mm • ~2.0 kg) • Mikro Silikon & Maksimum Erim",
        accent: "#22d3ee",
        bgTint: "rgba(34, 211, 238, 0.16)",
      },
      pe03: {
        label: "PE #0.3",
        mm: "0.09 mm",
        kg: 2.8,
        title: "PE #0.3 (0.09 mm • ~2.8 kg) • Türkiye LRF Altın Standardı",
        accent: "#38bdf8",
        bgTint: "rgba(56, 189, 248, 0.16)",
      },
      pe04: {
        label: "PE #0.4",
        mm: "0.10 mm",
        kg: 3.8,
        title: "PE #0.4 (0.10 mm • ~3.8 kg) • Kayalık Mera & Micro Jig Güvencesi",
        accent: "#a855f7",
        bgTint: "rgba(168, 85, 247, 0.18)",
      },
      pe06: {
        label: "PE #0.6",
        mm: "0.13 mm",
        kg: 5.2,
        title: "PE #0.6 (0.13 mm • ~5.2 kg) • Power LRF, Light Game & Büyük Av",
        accent: "#fb923c",
        bgTint: "rgba(251, 146, 60, 0.18)",
      },
    };

    const FC_KG_TABLE = {
      "0.12": 1.1,
      "0.14": 1.5,
      "0.16": 1.9,
      "0.18": 2.4,
      "0.20": 3.0,
      "0.22": 3.6,
      "0.24": 4.3,
      "0.26": 5.0,
    };

    const KNOT_META = {
      fg: { label: "FG Knot", eff: 0.90, pct: "%90" },
      mahin: { label: "Mahin", eff: 0.80, pct: "%80" },
      albright: { label: "Albright", eff: 0.72, pct: "%72" },
    };

    let activePe = "pe03";
    let activeKnot = "fg";
    let fcMm = fcSlider ? Number(fcSlider.value) : 0.18;
    let pullProgress = 0; // 0 = idle, >0 = animating tension surge
    let pullActive = false;
    let timeAcc = 0;
    let lastTs = 0;
    let rafId = 0;
    let isVisible = false;
    const reduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const computeRig = () => {
      const pe = PE_META[activePe];
      const knot = KNOT_META[activeKnot];
      const fcKey = fcMm.toFixed(2);
      const fcKg = FC_KG_TABLE[fcKey] || 2.4;
      const knotKg = Number((Math.min(pe.kg, fcKg) * knot.eff).toFixed(2));
      const snapKg = 4.5; // #00/#0 micro snap typical rating
      const systemLimitKg = Math.min(pe.kg, fcKg, knotKg, snapKg);
      const idealDragKg = Number((systemLimitKg * 0.30).toFixed(2));
      const idealDragGr = Math.round(idealDragKg * 1000);
      const isBalanced = fcKg < pe.kg; // Leader weaker than PE so snag breaks leader/knot, saving PE!
      return { pe, knot, fcKey, fcKg, knotKg, snapKg, systemLimitKg, idealDragKg, idealDragGr, isBalanced };
    };

    const syncUI = () => {
      const r = computeRig();
      if (statusEl) statusEl.textContent = r.pe.title;
      if (fcValEl) fcValEl.textContent = `${r.fcKey} mm • ${r.fcKg.toFixed(1)} kg`;
      if (weakMetaEl) {
        weakMetaEl.textContent = r.isBalanced
          ? `Zayıf Halka: ${r.knot.label} / Lider (${r.systemLimitKg.toFixed(2)} kg)`
          : `Zayıf Halka: ${r.pe.label} Ana İp Riski (${r.systemLimitKg.toFixed(2)} kg)`;
      }
      if (dragMetaEl) dragMetaEl.textContent = `İdeal Kalama (%30): ~${r.idealDragKg.toFixed(2)} kg (${r.idealDragGr} gr)`;
      if (balMetaEl) {
        balMetaEl.textContent = r.isBalanced
          ? "Denge: İdeal! Takılma anında ana PE ipin korunur"
          : "Uyarı: Lider ipten güçlü! Takılırsa ana PE ip kopabilir";
      }

      peTabs.forEach((btn) => {
        const active = btn.getAttribute("data-line-pe") === activePe;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      knotBtns.forEach((btn) => {
        const active = btn.getAttribute("data-line-knot") === activeKnot;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    };

    const drawFrame = (dt) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr);
      const ch = Math.round(rect.height * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.save();
      ctx.scale(dpr, dpr);

      const W = rect.width;
      const H = rect.height;
      const r = computeRig();
      const isNarrow = W < 560;

      timeAcc += dt;
      if (pullActive && !reduceMotion) {
        pullProgress += dt * 0.62;
        if (pullProgress >= 1.35) {
          pullProgress = 0;
          pullActive = false;
        }
      }

      const surge01 = pullActive ? Math.min(1, pullProgress) : 0.30 + (reduceMotion ? 0 : Math.sin(timeAcc * 2.2) * 0.03);
      const liveKg = r.systemLimitKg * surge01;

      // 1. Deep ocean background
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#071824");
      bg.addColorStop(0.55, "#0b2436");
      bg.addColorStop(1, "#071724");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // 2. Top-left HUD pill + Top-right balance status badge
      const hudText = `SİSTEM LİMİTİ: ${r.systemLimitKg.toFixed(2)} kg  •  KALAMA: ${r.idealDragKg.toFixed(2)} kg`;
      ctx.font = "700 10.5px Inter, system-ui, sans-serif";
      const hudW = ctx.measureText(hudText).width + 20;
      ctx.fillStyle = "rgba(7, 24, 36, 0.84)";
      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      (typeof ctx.roundRect==="function"?ctx.roundRect(14,10,hudW,24,999):ctx.rect(14,10,hudW,24));
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "left";
      ctx.fillText(hudText, 24, 25.5);

      const statusText = r.isBalanced
        ? (isNarrow ? "DOĞRU DENGE • PE KORUNUR" : "DOĞRU DENGE • TAKILIRSA LİDER KOPAR, PE İP KORUNUR")
        : (isNarrow ? "DİKKAT • LİDER İPTEN GÜÇLÜ" : "DİKKAT • LİDER İPTEN GÜÇLÜ! ANA PE İP RİSK ALTINDA");
      ctx.font = "800 10px Inter, system-ui, sans-serif";
      const stW = ctx.measureText(statusText).width + 18;
      const stX = isNarrow ? 14 : W - stW - 14;
      const stY = isNarrow ? 40 : 10;
      ctx.fillStyle = r.isBalanced ? "rgba(15, 118, 110, 0.28)" : "rgba(220, 38, 38, 0.28)";
      ctx.strokeStyle = r.isBalanced ? "rgba(45, 212, 191, 0.55)" : "rgba(248, 113, 113, 0.65)";
      ctx.beginPath();
      (typeof ctx.roundRect==="function"?ctx.roundRect(stX,stY,stW,24,999):ctx.rect(stX,stY,stW,24));
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = r.isBalanced ? "#5eead4" : "#fca5a5";
      ctx.fillText(statusText, stX + 9, stY + 15.5);

      // 3. 4-Link Rig Chain (PE -> Knot -> FC Leader -> Snap)
      const chainY = isNarrow ? H * 0.48 : H * 0.46;
      const padX = isNarrow ? 16 : 42;
      const cardGap = isNarrow ? 8 : 26;
      const cardW = Math.max(70, (W - padX * 2 - cardGap * 3) / 4);
      const cardH = isNarrow ? 70 : 76;

      const nodes = [
        {
          id: "pe",
          title: r.pe.label,
          sub: r.pe.mm,
          kg: r.pe.kg,
          isWeak: !r.isBalanced,
          color: r.pe.accent,
        },
        {
          id: "knot",
          title: r.knot.label,
          sub: `Verim ${r.knot.pct}`,
          kg: r.knotKg,
          isWeak: r.isBalanced,
          color: "#fb923c",
        },
        {
          id: "fc",
          title: `FC ${r.fcKey}`,
          sub: "Lider",
          kg: r.fcKg,
          isWeak: false,
          color: "#e2e8f0",
        },
        {
          id: "snap",
          title: "Klips #00",
          sub: "Sahte",
          kg: r.snapKg,
          isWeak: false,
          color: "#94a3b8",
        },
      ];

      // Connecting tension lines between cards
      for (let i = 0; i < 3; i += 1) {
        const x1 = padX + i * (cardW + cardGap) + cardW;
        const x2 = x1 + cardGap;
        ctx.strokeStyle = i === 0 ? r.pe.accent : i === 1 ? "rgba(226, 232, 240, 0.65)" : "rgba(148, 163, 184, 0.45)";
        ctx.lineWidth = i === 0 ? 2.6 : 2;
        ctx.beginPath();
        ctx.moveTo(x1, chainY);
        ctx.lineTo(x2, chainY);
        ctx.stroke();
      }

      nodes.forEach((n, idx) => {
        const x = padX + idx * (cardW + cardGap);
        const y = chainY - cardH / 2;
        const stress = Math.min(1, liveKg / n.kg);
        const danger = n.isWeak && (!r.isBalanced || (pullActive && surge01 > 0.72));

        // Card container
        ctx.fillStyle = danger
          ? "rgba(220, 38, 38, 0.20)"
          : n.isWeak
          ? "rgba(251, 146, 60, 0.14)"
          : "rgba(15, 23, 42, 0.56)";
        ctx.strokeStyle = danger
          ? "#f87171"
          : n.isWeak
          ? "#fb923c"
          : "rgba(148, 163, 184, 0.26)";
        ctx.lineWidth = n.isWeak ? 1.6 : 1;
        ctx.beginPath();
        (typeof ctx.roundRect==="function"?ctx.roundRect(x,y,cardW,cardH,12):ctx.rect(x,y,cardW,cardH));
        ctx.fill();
        ctx.stroke();

        // Title & sub
        ctx.textAlign = "center";
        ctx.font = isNarrow ? "800 10.5px Inter, system-ui, sans-serif" : "800 12px Inter, system-ui, sans-serif";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(n.title, x + cardW / 2, y + 20);

        ctx.font = "600 9.5px Inter, system-ui, sans-serif";
        ctx.fillStyle = "rgba(148, 163, 184, 0.82)";
        ctx.fillText(n.sub, x + cardW / 2, y + 34);

        // Strength figure
        ctx.font = isNarrow ? "800 11px Inter, system-ui, sans-serif" : "800 13px Inter, system-ui, sans-serif";
        ctx.fillStyle = danger ? "#fca5a5" : n.isWeak ? "#fdba74" : n.color;
        ctx.fillText(`${n.kg.toFixed(2)} kg`, x + cardW / 2, y + 51);

        // Mini stress bar inside node
        const bw = cardW - 18;
        const bx = x + 9;
        const by = y + cardH - 12;
        ctx.fillStyle = "rgba(148, 163, 184, 0.18)";
        ctx.beginPath();
        (typeof ctx.roundRect==="function"?ctx.roundRect(bx,by,bw,4,999):ctx.rect(bx,by,bw,4));
        ctx.fill();
        ctx.fillStyle = danger ? "#ef4444" : n.isWeak ? "#fb923c" : n.color;
        ctx.beginPath();
        (typeof ctx.roundRect==="function"?ctx.roundRect(bx,by,Math.max(4, bw * stress),4,999):ctx.rect(bx,by,Math.max(4, bw * stress),4));
        ctx.fill();

        // Small tag above weak link
        if (n.isWeak) {
          const wLbl = r.isBalanced ? "ZAYIF HALKA" : "KOPMA RİSKİ!";
          ctx.font = "800 9px Inter, system-ui, sans-serif";
          ctx.fillStyle = danger ? "#fca5a5" : "#fdba74";
          ctx.fillText(wLbl, x + cardW / 2, y - 6);
        }
      });

      // 4. Bottom Live Drag & Tension Scale Bar
      const barX = padX;
      const barW = W - padX * 2;
      const barY = H - 38;
      const barH = 10;

      ctx.fillStyle = "rgba(148, 163, 184, 0.18)";
      ctx.beginPath();
      (typeof ctx.roundRect==="function"?ctx.roundRect(barX,barY,barW,barH,999):ctx.rect(barX,barY,barW,barH));
      ctx.fill();

      // Safe 30% Drag zone highlight (0 -> 0.30)
      ctx.fillStyle = "rgba(45, 212, 191, 0.42)";
      ctx.beginPath();
      (typeof ctx.roundRect==="function"?ctx.roundRect(barX,barY,barW * 0.30,barH,999):ctx.rect(barX,barY,barW * 0.30,barH));
      ctx.fill();

      // Live tension fill
      const fillGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      fillGrad.addColorStop(0, "#2dd4bf");
      fillGrad.addColorStop(0.55, "#fb923c");
      fillGrad.addColorStop(1, "#ef4444");
      ctx.fillStyle = fillGrad;
      ctx.beginPath();
      (typeof ctx.roundRect==="function"?ctx.roundRect(barX,barY,Math.max(6, barW * surge01),barH,999):ctx.rect(barX,barY,Math.max(6, barW * surge01),barH));
      ctx.fill();

      // 30% Ideal Drag marker tick
      const dragX = barX + barW * 0.30;
      ctx.strokeStyle = "#5eead4";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dragX, barY - 4);
      ctx.lineTo(dragX, barY + barH + 4);
      ctx.stroke();

      // Labels below tension bar
      ctx.font = "700 10px Inter, system-ui, sans-serif";
      ctx.fillStyle = "rgba(148, 163, 184, 0.78)";
      ctx.textAlign = "left";
      ctx.fillText("0 kg", barX, H - 10);

      ctx.fillStyle = "#5eead4";
      ctx.textAlign = "center";
      ctx.fillText(`İdeal Kalama (%30): ${r.idealDragKg.toFixed(2)} kg`, Math.max(barX + 82, dragX), H - 10);

      ctx.fillStyle = "#fca5a5";
      ctx.textAlign = "right";
      ctx.fillText(`Kopma: ${r.systemLimitKg.toFixed(2)} kg`, barX + barW, H - 10);

      ctx.restore();
    };

    const tick = (ts) => {
      if (!isVisible) return;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      drawFrame(dt);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (isVisible) return;
      isVisible = true;
      lastTs = 0;
      if (reduceMotion) drawFrame(0.016);
      else rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      isVisible = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    peTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-line-pe");
        if (!key || !PE_META[key]) return;
        activePe = key;
        syncUI();
        drawFrame(0.016);
      });
    });

    knotBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-line-knot");
        if (!key || !KNOT_META[key]) return;
        activeKnot = key;
        syncUI();
        drawFrame(0.016);
      });
    });

    if (fcSlider) {
      fcSlider.addEventListener("input", () => {
        fcMm = Number(fcSlider.value);
        syncUI();
        if (reduceMotion) drawFrame(0.016);
      });
    }

    if (pullBtn) {
      pullBtn.addEventListener("click", () => {
        pullActive = true;
        pullProgress = 0.08;
        drawFrame(0.016);
      });
    }

    syncUI();
    drawFrame(0.016);

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) startLoop();
          else stopLoop();
        },
        { rootMargin: "120px" }
      );
      obs.observe(box);
    } else {
      startLoop();
    }

    window.addEventListener("resize", () => drawFrame(0.016));
  })();


  /* ==========================================================================
     🎬 AKADEMİ: İNTERAKTİF KAMIŞ UCU × SAHTE AKSİYON RİTİM MOTORU (12 AKSİYON)
     ========================================================================== */
  (function initLrfActionSim12() {
    const box = document.getElementById("lrfActionSimBox");
    const canvas = document.getElementById("lrfActionSimCanvas");
    if (!box || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tabs = Array.from(box.querySelectorAll(".lrf-action-sim__tab"));
    const statusEl = document.getElementById("lrfActionSimStatus");
    const speedSlider = document.getElementById("lrfActionSpeedSlider");
    const speedValEl = document.getElementById("lrfActionSpeedValue");
    const toggleBtn = document.getElementById("lrfActionToggleBtn");
    const metaRhythm = box.querySelector('[data-action-meta="rhythm"]');
    const metaZone = box.querySelector('[data-action-meta="zone"]');
    const metaFish = box.querySelector('[data-action-meta="fish"]');

    const THEME_COLORS = {
      cyan: { accent: "#097386", bright: "#22d3ee", glow: "rgba(34, 211, 238, 0.32)" },
      blue: { accent: "#00669c", bright: "#38bdf8", glow: "rgba(56, 189, 248, 0.32)" },
      purple: { accent: "#7c3aed", bright: "#a78bfa", glow: "rgba(167, 139, 250, 0.34)" },
      orange: { accent: "#c2410c", bright: "#fb923c", glow: "rgba(251, 146, 60, 0.34)" }
    };

    const MODES = {
      steady: {
        theme: "cyan",
        title: "Düz Sarım (Steady Retrieve) • Sabit Derinlikte Akıcı Sarım",
        hud: "RİTİM: SABİT SARIM • KAMIŞ SABİT • AKICI YÜZÜŞ",
        beats: ["SAR", "SAR", "SABİT"],
        rhythm: "Bilek Ritmi: Sabit Hızda Kesintisiz Makine Sarımı",
        zone: "Katman: Sığ / Orta Su (Sabit Hat)",
        fish: "Hedef: İstavrit, Çinekop, Levrek, Zargana",
        cycleSec: 2.8,
        sample(u) {
          // u in [0,1] from right to left along one cycle
          return { y: 0.48 + Math.sin(u * Math.PI * 4) * 0.025, rod: 0.08 + Math.sin(u * Math.PI * 2) * 0.03, beat: u < 0.33 ? 0 : u < 0.66 ? 1 : 2, cue: "→ SABİT SARIM" };
        }
      },
      stopgo: {
        theme: "orange",
        title: "Dur-Kalk (Stop & Go) • 3 Tur Düz Sarım + 2 sn Süzülüş",
        hud: "RİTİM: SAR • SAR • DUR (FALL) • DÜZ SARIM",
        beats: ["SAR", "SAR", "SÜZÜL"],
        rhythm: "Bilek Ritmi: 3 Tur Sar → 2 sn Dur (Fall Vuruşu)",
        zone: "Katman: Orta Su (0.5–3 m)",
        fish: "Hedef: İstavrit, Çinekop, Pasif Levrek",
        cycleSec: 3.0,
        sample(u) {
          // 0..0.55 steady horizontal-upward retrieve, 0.55..1.0 diagonal fall
          if (u < 0.55) {
            const p = u / 0.55;
            return { y: 0.68 - p * 0.28, rod: 0.14, beat: p < 0.5 ? 0 : 1, cue: "→ DÜZ SARIM" };
          }
          const p = (u - 0.55) / 0.45;
          return { y: 0.40 + p * 0.28, rod: -0.05, beat: 2, cue: "↓ SÜZÜLÜŞ (FALL)" };
        }
      },
      liftfall: {
        theme: "blue",
        title: "Kaldır & Bırak (Lift & Fall) • 10→12 Yönüne Kaldır + Gergin Düşüş",
        hud: "RİTİM: KALDIR (10→12) • SÜZÜL (GERGİN İP) • DİP",
        beats: ["KALDIR", "SÜZÜL", "DİP"],
        rhythm: "Bilek Ritmi: Kamışı 10→12 Kaldır → Gergin İple Süz",
        zone: "Katman: Orta-Alt Su / Dip Üstü",
        fish: "Hedef: İstavrit, Eşkina, Karagöz, Mırmır",
        cycleSec: 3.1,
        sample(u) {
          if (u < 0.30) {
            const p = u / 0.30;
            return { y: 0.84 - Math.sin(p * Math.PI * 0.5) * 0.48, rod: 0.72 * p, beat: 0, cue: "↑ 10→12 KALDIR" };
          }
          if (u < 0.85) {
            const p = (u - 0.30) / 0.55;
            return { y: 0.36 + p * 0.48, rod: 0.72 * (1 - p), beat: 1, cue: "↘ GERGİN SÜZÜLÜŞ" };
          }
          return { y: 0.84, rod: 0.0, beat: 2, cue: "• DİP TEMASI" };
        }
      },
      twitching: {
        theme: "orange",
        title: "Twitching • Kısa Bilek Tıklarıyla Yaralı Balık Parlaması",
        hud: "RİTİM: TIK • TIK • DUR • TIK — DÜZENSİZ KAÇIŞ",
        beats: ["TIK 1", "TIK 2", "DUR"],
        rhythm: "Bilek Ritmi: Kısa Düzensiz Tıklar + 0.5 sn Duraklama",
        zone: "Katman: Sığ / Orta Su (Maket & Silikon)",
        fish: "Hedef: Levrek, Çinekop, Melanur, Sarıkanat",
        cycleSec: 2.5,
        sample(u) {
          if (u < 0.20) {
            const p = u / 0.20;
            return { y: 0.54 - Math.sin(p * Math.PI) * 0.22, rod: 0.45 * Math.sin(p * Math.PI), beat: 0, cue: "⚡ KISA TIK" };
          }
          if (u < 0.36) {
            return { y: 0.52, rod: 0.04, beat: 2, cue: "• ANLIK DURUŞ" };
          }
          if (u < 0.54) {
            const p = (u - 0.36) / 0.18;
            return { y: 0.52 - Math.sin(p * Math.PI) * 0.18, rod: 0.40 * Math.sin(p * Math.PI), beat: 1, cue: "⚡ YAN PARLAMA" };
          }
          if (u < 0.72) {
            const p = (u - 0.54) / 0.18;
            return { y: 0.50 + Math.sin(p * Math.PI) * 0.12, rod: -0.22 * Math.sin(p * Math.PI), beat: 1, cue: "⚡ YÖN DEĞİŞTİR" };
          }
          return { y: 0.54, rod: 0.0, beat: 2, cue: "• BEKLE" };
        }
      },
      darting: {
        theme: "cyan",
        title: "Darting • Çift Bilek Vuruşu + Kısa Bekleme",
        hud: "RİTİM: VUR • VUR • BEKLE • BEKLE / SÜZÜL",
        beats: ["VUR 1", "VUR 2", "BEKLE"],
        rhythm: "Bilek Ritmi: 2 Keskin Vuruş → 1 sn Bekle",
        zone: "Katman: Orta Su / Sığ Kıyı",
        fish: "Hedef: İstavrit, Levrek, Tral, Çinekop",
        cycleSec: 2.6,
        sample(u) {
          if (u < 0.22) {
            const p = u / 0.22;
            return { y: 0.66 - Math.sin(p * Math.PI) * 0.34, rod: 0.58 * Math.sin(p * Math.PI), beat: 0, cue: "↑ VUR 1" };
          }
          if (u < 0.44) {
            const p = (u - 0.22) / 0.22;
            return { y: 0.56 - Math.sin(p * Math.PI) * 0.32, rod: 0.54 * Math.sin(p * Math.PI), beat: 1, cue: "↑ VUR 2" };
          }
          const p = (u - 0.44) / 0.56;
          return { y: 0.48 + p * 0.18, rod: 0.02, beat: 2, cue: "• BEKLE / SÜZÜL" };
        }
      },
      wtd: {
        theme: "purple",
        title: "Walk The Dog (WTD) • Ritmik Bilek Sallama & Su Üstü",
        hud: "RİTİM: SAĞ • SOL • SAĞ • SOL • SU ÜSTÜ ZİKZAK",
        beats: ["SAĞ", "SOL", "SAĞ"],
        rhythm: "Bilek Ritmi: Kesintisiz 2 Vuruş/sn (Uç Aşağı)",
        zone: "Katman: Yüzey (0–20 cm)",
        fish: "Hedef: Levrek, Lüfer, Zargana",
        cycleSec: 2.2,
        sample(u) {
          const wave = Math.sin(u * Math.PI * 6);
          return {
            y: 0.10 + wave * 0.045,
            rod: -0.22 + wave * 0.22,
            beat: wave > 0.25 ? 0 : wave < -0.25 ? 1 : 2,
            cue: "↓ UÇ AŞAĞI"
          };
        }
      },
      popping: {
        theme: "purple",
        title: "Popping • Su Üstü Patlatma, Köpük Sıçraması + Bekleme",
        hud: "RİTİM: PATLAT (SPLASH) • DUR • PATLAT • DUR",
        beats: ["PATLAT", "BEKLE", "PATLAT"],
        rhythm: "Bilek Ritmi: Sert Çekiş (Su Sıçrat) → 1–2 sn Bekle",
        zone: "Katman: Su Yüzeyi (Popper)",
        fish: "Hedef: Levrek, Lüfer, Akya Yavrusu, Tral",
        cycleSec: 2.8,
        sample(u) {
          const isPop1 = u < 0.16;
          const isPop2 = u >= 0.50 && u < 0.66;
          if (isPop1 || isPop2) {
            const p = isPop1 ? u / 0.16 : (u - 0.50) / 0.16;
            return { y: 0.08 + Math.sin(p * Math.PI) * 0.07, rod: -0.42 * Math.sin(p * Math.PI), beat: isPop1 ? 0 : 2, cue: "💥 SU PATLAT!", splash: Math.sin(p * Math.PI) };
          }
          return { y: 0.09, rod: -0.04, beat: 1, cue: "• KÖPÜKTE BEKLE", splash: 0 };
        }
      },
      countdown: {
        theme: "cyan",
        title: "Count-Down • Saniye Sayarak Hedef Katmana İn & Tara",
        hud: "RİTİM: 1.. 2.. 3 SN BATIŞ → HEDEF KATMANI TARA",
        beats: ["1-2-3 SN", "KATMAN", "SAR"],
        rhythm: "Bilek Ritmi: Atış Sonrası Say (3–5 sn) → Sabit Sarım",
        zone: "Katman: Ayarlanabilir (1–5 m)",
        fish: "Hedef: İstavrit, Çinekop, Orta Su Levreği",
        cycleSec: 3.4,
        sample(u) {
          // 0..0.40 sinking diagonally down, 0.40..1.0 steady cruise at target layer
          if (u < 0.40) {
            const p = u / 0.40;
            return { y: 0.14 + p * 0.50, rod: -0.08, beat: 0, cue: "↓ SANİYE SAY (BATIŞ)" };
          }
          const p = (u - 0.40) / 0.60;
          return { y: 0.64 + Math.sin(p * Math.PI * 3) * 0.03, rod: 0.10, beat: p < 0.35 ? 1 : 2, cue: "→ HEDEF KATMAN" };
        }
      },
      microjig: {
        theme: "orange",
        title: "Micro Jigging • 3 Seri Jerk + Yaprak Gibi Süzülüş",
        hud: "RİTİM: JERK • JERK • JERK → YAPRAK SÜZÜLÜŞÜ (FLUTTER)",
        beats: ["JERK ×3", "TEPE", "FLUTTER"],
        rhythm: "Bilek Ritmi: 3 Seri Yukarı Vuruş → Boşluksuz Süzülüş",
        zone: "Katman: Orta-Derin Su (3–15 m)",
        fish: "Hedef: Palamut, Kolyoz, İstavrit, Sinarit Palazı",
        cycleSec: 3.2,
        sample(u) {
          if (u < 0.42) {
            const step = (u / 0.42) * 3;
            const local = step - Math.floor(step);
            const y = 0.84 - (Math.floor(step) * 0.20 + Math.sin(local * Math.PI * 0.5) * 0.20);
            return { y, rod: 0.35 + Math.sin(local * Math.PI) * 0.42, beat: 0, cue: "↑ SERİ JERK!", flutter: 0 };
          }
          const p = (u - 0.42) / 0.58;
          return {
            y: 0.24 + p * 0.60 + Math.sin(p * Math.PI * 7) * 0.03,
            rod: 0.35 * (1 - p),
            beat: p < 0.2 ? 1 : 2,
            cue: "✨ YAPRAK SÜZÜLÜŞÜ",
            flutter: 1
          };
        }
      },
      bouncing: {
        theme: "blue",
        title: "Bottom Bouncing • Taban Zıplatma & Kontrollü Düşüş",
        hud: "RİTİM: KALDIR • DÜŞÜR • DİP • KAMIŞ KALDIR",
        beats: ["KALDIR", "SÜZÜL", "DİP"],
        rhythm: "Bilek Ritmi: Kaldır (30 cm) → Dibe İndir (2–3 sn)",
        zone: "Katman: Dip (3 m+)",
        fish: "Hedef: Kaya Balığı, Eşkina, Mırmır, İskorpit",
        cycleSec: 3.0,
        sample(u) {
          if (u < 0.35) {
            const p = u / 0.35;
            return { y: 0.88 - Math.sin(p * Math.PI * 0.5) * 0.38, rod: 0.62 * p, beat: 0, cue: "↑ VUR / KALDIR" };
          }
          if (u < 0.82) {
            const p = (u - 0.35) / 0.47;
            return { y: 0.50 + p * 0.38, rod: 0.62 * (1 - p), beat: 1, cue: "↓ DİBE SÜZÜL" };
          }
          return { y: 0.88, rod: 0.0, beat: 2, cue: "• DİPTE BEKLE" };
        }
      },
      deadstick: {
        theme: "blue",
        title: "Deadstick • Sıfır Sarım, Akıntıda Ölü Balık Bekleyişi",
        hud: "RİTİM: SIFIR SARIM • AKINTI SÜZÜLÜŞÜ • SABIRLI BEKLEYİŞ",
        beats: ["BEKLE", "SÜZÜL", "BEKLE"],
        rhythm: "Bilek Ritmi: Hareket Yok — 5–10 sn Akıntıya Bırak",
        zone: "Katman: Dip / Askıda (Kış & Soğuk Su)",
        fish: "Hedef: Mırmır, Karagöz, Pasif Eşkina, İskorpit",
        cycleSec: 3.8,
        sample(u) {
          return {
            y: 0.80 + Math.sin(u * Math.PI * 2) * 0.025,
            rod: Math.sin(u * Math.PI * 2) * 0.03,
            beat: u < 0.33 ? 0 : u < 0.66 ? 1 : 2,
            cue: "≈ SIFIR HAREKET"
          };
        }
      },
      shaking: {
        theme: "blue",
        title: "Shaking • Sahteyi Oynatmadan Yerinde Mikro Titreşim",
        hud: "RİTİM: MİKRO TİTREŞİM • YERİNDE KAL • SABIRLA BEKLE",
        beats: ["TİTRET", "TİTRET", "DUR"],
        rhythm: "Bilek Ritmi: Gevşek İple Hızlı Mikro Uç Titretme",
        zone: "Katman: Dip / Kayalık Çatlak Önü",
        fish: "Hedef: İskorpit, Eşkina, Karagöz, Kaya Balığı",
        cycleSec: 2.4,
        sample(u) {
          const isShake = u < 0.72;
          const vib = isShake ? Math.sin(u * Math.PI * 22) * 0.045 : 0;
          return {
            y: 0.76 + vib,
            rod: isShake ? 0.14 + Math.sin(u * Math.PI * 22) * 0.11 : 0.05,
            beat: u < 0.36 ? 0 : u < 0.72 ? 1 : 2,
            cue: isShake ? "〰 MİKRO TİTREŞİM" : "• KISA DURUŞ",
            shake: isShake ? 1 : 0
          };
        }
      }
    };

    let currentMode = "darting";
    let speedMult = 1.0;
    let isPaused = false;
    let rafId = null;
    let lastTs = 0;
    let simTime = 1.25;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function syncUI() {
      const cfg = MODES[currentMode];
      const pal = THEME_COLORS[cfg.theme];
      box.style.setProperty("--lrf-action-accent", pal.accent);
      if (statusEl) statusEl.textContent = cfg.title;
      if (metaRhythm) metaRhythm.textContent = cfg.rhythm;
      if (metaZone) metaZone.textContent = cfg.zone;
      if (metaFish) metaFish.textContent = cfg.fish;

      if (speedValEl) {
        const lbl = speedMult < 0.85 ? "Yavaş" : speedMult <= 1.15 ? "Normal" : "Seri";
        speedValEl.textContent = `${lbl} • ${speedMult.toFixed(1)}x`;
      }
      if (speedSlider) {
        const pct = ((speedMult - 0.5) / 1.1) * 100;
        speedSlider.style.background = `linear-gradient(90deg, ${pal.accent} 0%, ${pal.accent} ${pct}%, #dbe6ee ${pct}%, #dbe6ee 100%)`;
      }
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", isPaused ? "true" : "false");
        const span = toggleBtn.querySelector("span");
        if (span) span.textContent = isPaused ? "Devam Et" : "Duraklat";
      }

      tabs.forEach((btn) => {
        const active = btn.dataset.actionMode === currentMode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    function drawRoundedRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    function drawFrame(dt) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 720;
      const h = canvas.clientHeight || 255;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      if (!isPaused && !prefersReduced) {
        simTime += dt * speedMult;
      }

      const cfg = MODES[currentMode];
      const pal = THEME_COLORS[cfg.theme];
      const cycleU = (simTime / cfg.cycleSec) % 1;
      const cur = cfg.sample(cycleU);

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const showLeftPanel = w >= 720;
      const panelW = showLeftPanel ? Math.round(Math.min(250, w * 0.23)) : 0;
      const sceneX = panelW;
      const sceneW = w - panelW;

      // Deep ocean backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#061526");
      bg.addColorStop(0.55, "#092136");
      bg.addColorStop(1, "#051220");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Left Rod Tip & Rhythm Panel (Desktop)
      if (showLeftPanel) {
        ctx.fillStyle = "rgba(7, 23, 39, 0.85)";
        ctx.fillRect(0, 0, panelW, h);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(panelW, 0);
        ctx.lineTo(panelW, h);
        ctx.stroke();

        ctx.fillStyle = "rgba(203, 213, 225, 0.78)";
        ctx.font = "800 10px Inter, system-ui, sans-serif";
        ctx.fillText("KAMIŞ UCU & BİLEK RİTMİ", 14, 24);

        // Rod visual
        const buttX = 20;
        const buttY = h * 0.56;
        const tipX = panelW - 28;
        const tipY = buttY - cur.rod * 76;

        // Handle grip
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(buttX - 6, buttY + 2);
        ctx.lineTo(buttX + 14, buttY);
        ctx.stroke();

        // Blank curve
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(buttX + 12, buttY);
        ctx.quadraticCurveTo(
          buttX + (tipX - buttX) * 0.55,
          buttY - cur.rod * 26,
          tipX,
          tipY
        );
        ctx.stroke();

        // Glowing tip dot
        ctx.fillStyle = pal.glow;
        ctx.beginPath();
        ctx.arc(tipX, tipY, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.bright;
        ctx.beginPath();
        ctx.arc(tipX, tipY, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Cue text near tip
        if (cur.cue) {
          ctx.fillStyle = pal.bright;
          ctx.font = "800 9.5px Inter, system-ui, sans-serif";
          ctx.textAlign = "right";
          ctx.fillText(cur.cue, panelW - 14, Math.max(44, tipY - 14));
          ctx.textAlign = "left";
        }

        // 3 beat pills at bottom
        const pillGap = 6;
        const pillW = (panelW - 28 - pillGap * 2) / 3;
        cfg.beats.forEach((bText, idx) => {
          const bx = 14 + idx * (pillW + pillGap);
          const by = h - 38;
          const active = cur.beat === idx;
          drawRoundedRect(bx, by, pillW, 24, 12);
          ctx.fillStyle = active ? pal.accent : "rgba(30, 41, 59, 0.72)";
          ctx.fill();
          ctx.strokeStyle = active ? pal.bright : "rgba(148, 163, 184, 0.22)";
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = active ? "#ffffff" : "#94a3b8";
          ctx.font = "800 9px Inter, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(bText, bx + pillW / 2, by + 15.5);
        });
        ctx.textAlign = "left";
      }

      // Right Underwater Trajectory Scene
      const waterY = 50;
      const bedY = h - 22;
      const playH = bedY - waterY - 8;

      // Water surface wave
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const px = sceneX + (i / 40) * sceneW;
        const py = waterY + Math.sin(i * 0.55 + simTime * 2.2) * 2.2;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Seabed silhouette
      ctx.fillStyle = "#0a192a";
      ctx.fillRect(sceneX, bedY, sceneW, h - bedY);

      // Dashed full guide trajectory (3 cycles across width, right to left)
      const padX = 24;
      const usableW = sceneW - padX * 2;
      const numCycles = currentMode === "deadstick" || currentMode === "shaking" ? 2 : 3;
      const steps = 160;

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const frac = i / steps; // 0 = right, 1 = left
        const u = (frac * numCycles) % 1;
        const pt = cfg.sample(u);
        const px = sceneX + sceneW - padX - frac * usableW;
        const py = waterY + 6 + pt.y * playH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(251, 146, 60, 0.34)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      // Active lure position (sweeps smoothly right -> left over numCycles)
      const sweepFrac = ((simTime / (cfg.cycleSec * numCycles)) % 1);
      const lureX = sceneX + sceneW - padX - sweepFrac * usableW;
      const lureU = (sweepFrac * numCycles) % 1;
      const lurePt = cfg.sample(lureU);
      const lureY = waterY + 6 + lurePt.y * playH;

      // Soft fading wake behind lure (unmistakably a swimming trail, never a stiff line)
      const trailSpan = 0.16;
      const trailStart = Math.max(0, sweepFrac - trailSpan);
      const trailSteps = 32;
      let prevX = null, prevY = null;
      for (let i = 0; i <= trailSteps; i++) {
        const ratio = i / trailSteps; // 0 = oldest tail, 1 = right behind lure
        const f = trailStart + ratio * (sweepFrac - trailStart);
        const u = (f * numCycles) % 1;
        const pt = cfg.sample(u);
        const px = sceneX + sceneW - padX - f * usableW;
        const py = waterY + 6 + pt.y * playH;
        if (prevX !== null) {
          ctx.save();
          ctx.globalAlpha = ratio * ratio * 0.42;
          ctx.strokeStyle = pal.bright;
          ctx.lineWidth = 1.2 + ratio * 2.4;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(px, py);
          ctx.stroke();
          ctx.restore();
        }
        prevX = px;
        prevY = py;
      }

      // Subtle leader line from lure's NOSE up-left toward the angler's rod
      const rodSurfaceX = Math.max(sceneX + 8, lureX - 115);
      ctx.save();
      ctx.strokeStyle = "rgba(226, 232, 240, 0.26)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lureX - 8, lureY);
      ctx.quadraticCurveTo(
        (lureX - 8 + rodSurfaceX) * 0.5,
        Math.min(lureY, waterY + (lureY - waterY) * 0.58),
        rodSurfaceX,
        waterY
      );
      ctx.stroke();
      ctx.restore();

      // Special effects per mode
      if (currentMode === "popping" && lurePt.splash > 0.2) {
        // White surface foam droplets
        for (let k = -2; k <= 2; k++) {
          const dx = k * 7;
          const dy = -10 - Math.abs(k) * 3 - lurePt.splash * 12;
          ctx.fillStyle = `rgba(241, 245, 249, ${(0.85 * lurePt.splash).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(lureX + dx, waterY + dy * 0.5, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (currentMode === "microjig" && lurePt.flutter) {
        // Shimmer sparkles on flutter fall
        ctx.fillStyle = "rgba(253, 224, 71, 0.78)";
        ctx.beginPath();
        ctx.arc(lureX + 10, lureY - 8, 2.2, 0, Math.PI * 2);
        ctx.arc(lureX - 10, lureY + 6, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      if (currentMode === "shaking" && lurePt.shake) {
        // Micro-vibration rings
        ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(lureX, lureY, 16 + Math.sin(simTime * 20) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Lure halo + mini orange fish/lure icon
      ctx.fillStyle = pal.glow;
      ctx.beginPath();
      ctx.arc(lureX, lureY, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#fb923c";
      ctx.beginPath();
      ctx.ellipse(lureX, lureY, 8.5, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(lureX + 7, lureY);
      ctx.lineTo(lureX + 13, lureY - 3.6);
      ctx.lineTo(lureX + 13, lureY + 3.6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#061526";
      ctx.beginPath();
      ctx.arc(lureX - 4.5, lureY - 0.8, 1.1, 0, Math.PI * 2);
      ctx.fill();

      // Top-left HUD pill
      let hudText = cfg.hud;
      ctx.font = "800 10px Inter, system-ui, sans-serif";
      const maxHudW = sceneW - 24;
      if (ctx.measureText(hudText).width + 20 > maxHudW) {
        hudText = `${cfg.beats.join(" • ")} • ${cur.cue || ""}`.trim();
      }
      const hudW = Math.min(maxHudW, ctx.measureText(hudText).width + 20);
      drawRoundedRect(sceneX + 12, 12, hudW, 24, 12);
      ctx.fillStyle = "rgba(5, 18, 32, 0.84)";
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#e2e8f0";
      ctx.fillText(hudText, sceneX + 22, 27.5);

      ctx.restore();
    }

    function loop(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (prefersReduced || rafId !== null) return;
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = btn.dataset.actionMode;
        if (!MODES[m]) return;
        currentMode = m;
        simTime = 0.85;
        syncUI();
        drawFrame(0.016);
      });
    });

    if (speedSlider) {
      speedSlider.addEventListener("input", () => {
        speedMult = Number(speedSlider.value);
        syncUI();
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        isPaused = !isPaused;
        syncUI();
        if (!isPaused) drawFrame(0.016);
      });
    }

    syncUI();
    drawFrame(0.016);

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) startLoop();
          else stopLoop();
        },
        { rootMargin: "120px" }
      );
      obs.observe(box);
    } else {
      startLoop();
    }

    window.addEventListener("resize", () => drawFrame(0.016));
  })();

  /* ==========================================================================
     🔦 İNTERAKTİF KAFA LAMBASI & UV GLOW ŞARJ SİMÜLATÖRÜ (aksesuarlar.html)
     ========================================================================== */
  (function initLrfLightSim() {
    const box = document.getElementById("lrfLightSimBox");
    const canvas = document.getElementById("lrfLightSimCanvas");
    if (!box || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tabs = Array.from(box.querySelectorAll(".lrf-light-sim__tab"));
    const statusEl = document.getElementById("lrfLightSimStatus");
    const slider = document.getElementById("lrfLightPowerSlider");
    const sliderTitleEl = document.getElementById("lrfLightSliderTitle");
    const sliderValueEl = document.getElementById("lrfLightSliderValue");
    const triggerBtn = document.getElementById("lrfLightTriggerBtn");
    const triggerLabel = document.getElementById("lrfLightTriggerLabel");
    const meta1 = document.getElementById("lrfLightMeta1");
    const meta2 = document.getElementById("lrfLightMeta2");
    const meta3 = document.getElementById("lrfLightMeta3");

    const MODES = {
      uv: {
        title: "UV 365 nm • Glow Silikon & Jig Şarjı",
        accent: "#7c3aed",
        accentBright: "#c084fc",
        sliderTitle: "UV Şarj Süresi",
        min: 2,
        max: 15,
        step: 1,
        defaultVal: 6,
        btnLabel: "UV Şarj Et",
        meta1: "Şarj Süresi: 5–8 sn (Yakın Mesafe 10–15 cm)",
        meta2: "Su Tepkisi: Avcı Balığı Çeker • Ürkütmez",
        meta3: "İpucu: Suya Değil Kıyıya Dönüp Şarj Et"
      },
      red: {
        title: "Kırmızı LED • Gece Gizliliği & Düğüm",
        accent: "#b91c1c",
        accentBright: "#f87171",
        sliderTitle: "Kırmızı LED Gücü",
        min: 20,
        max: 150,
        step: 10,
        defaultVal: 50,
        btnLabel: "Işığı Test Et",
        meta1: "Kullanım: Klips Değişimi, Silikon Takma, Düğüm",
        meta2: "Su Tepkisi: Kırmızı Dalga Boyu Suda Hızla Emilir",
        meta3: "Avantaj: Göz Bebeğin Karanlığa Alışık Kalır"
      },
      white: {
        title: "Beyaz LED • Kayalık Yürüyüş & Acil Durum",
        accent: "#086778",
        accentBright: "#38bdf8",
        sliderTitle: "Beyaz LED Gücü",
        min: 50,
        max: 400,
        step: 25,
        defaultVal: 225,
        btnLabel: "Işığı Suya Tut (Test)",
        meta1: "Kullanım: Sadece Kayalık Yürüyüşü & Kıyı Güvenliği",
        meta2: "Su Tepkisi: Direkt Suya Tutulursa Balık Anında Dağılır",
        meta3: "Kural: Suya Sırtını Dönerek Aç, İşi Bitince Kapat"
      }
    };

    let currentMode = "uv";
    let sliderVal = MODES.uv.defaultVal;
    let rafId = null;
    let lastTs = 0;
    let t = 0;
    let actionAge = 0.65; // seconds since trigger/mode switch

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function getUvEffectiveMins(sec) {
      // Diminishing return saturation curve: 2s -> 2.8m, 6s -> 6.0m, 15s -> 8.6m
      return +(1.5 + 7.5 * (1 - Math.exp(-sec / 6.2))).toFixed(1);
    }

    function getSpookRisk(mode, val) {
      if (mode === "uv") return 12;
      if (mode === "red") return Math.round(6 + ((val - 20) / 130) * 14); // 6% - 20%
      return Math.round(58 + ((val - 50) / 350) * 38); // 58% - 96%
    }

    function formatSliderText() {
      if (currentMode === "uv") {
        const mins = getUvEffectiveMins(sliderVal);
        const tag = sliderVal < 4 ? "Hızlı" : sliderVal <= 9 ? "İdeal Şarj" : "Tam Doyum";
        return `${sliderVal} sn • ${tag} (~${mins} dk)`;
      }
      if (currentMode === "red") {
        const tag = sliderVal <= 60 ? "Maks. Gizlilik" : "Geniş Düğüm Işığı";
        return `${sliderVal} lm • ${tag}`;
      }
      const tag = sliderVal < 150 ? "Yürüyüş" : sliderVal <= 275 ? "Sert Yansıma" : "Projektör • Yüksek Risk";
      return `${sliderVal} lm • ${tag}`;
    }

    function syncUI() {
      const cfg = MODES[currentMode];
      box.style.setProperty("--lrf-light-accent", cfg.accent);
      if (statusEl) statusEl.textContent = cfg.title;
      if (sliderTitleEl) sliderTitleEl.textContent = cfg.sliderTitle;
      if (sliderValueEl) sliderValueEl.textContent = formatSliderText();
      if (triggerLabel) triggerLabel.textContent = cfg.btnLabel;
      if (meta1) meta1.textContent = cfg.meta1;
      if (meta2) meta2.textContent = cfg.meta2;
      if (meta3) meta3.textContent = cfg.meta3;

      if (slider) {
        const pct = ((sliderVal - cfg.min) / (cfg.max - cfg.min)) * 100;
        slider.style.background = `linear-gradient(90deg, ${cfg.accent} 0%, ${cfg.accent} ${pct}%, #dbe6ee ${pct}%, #dbe6ee 100%)`;
      }

      tabs.forEach((btn) => {
        const active = btn.dataset.lightMode === currentMode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    function switchMode(mode) {
      if (!MODES[mode]) return;
      currentMode = mode;
      const cfg = MODES[mode];
      sliderVal = cfg.defaultVal;
      actionAge = mode === "uv" ? 0.55 : 0.9;
      if (slider) {
        slider.min = String(cfg.min);
        slider.max = String(cfg.max);
        slider.step = String(cfg.step);
        slider.value = String(cfg.defaultVal);
      }
      syncUI();
      drawFrame(0.016);
    }

    function drawRoundedRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    function drawFish(x, y, scale, facingLeft, color, alpha, tailPhase) {
      ctx.save();
      ctx.translate(x, y);
      if (!facingLeft) ctx.scale(-1, 1);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      // Body
      ctx.beginPath();
      ctx.ellipse(0, 0, 14 * scale, 5.4 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      // Tail
      const wag = Math.sin(tailPhase) * 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(12 * scale, 0);
      ctx.lineTo(21 * scale, -5.5 * scale + wag);
      ctx.lineTo(19.5 * scale, wag * 0.4);
      ctx.lineTo(21 * scale, 5.5 * scale + wag);
      ctx.closePath();
      ctx.fill();
      // Eye
      ctx.fillStyle = "#041220";
      ctx.beginPath();
      ctx.arc(-8 * scale, -1 * scale, 1.4 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawFrame(dt) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 720;
      const h = canvas.clientHeight || 255;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      if (!prefersReduced) {
        t += dt;
        actionAge += dt;
      }

      const showLeftPanel = w >= 720;
      const panelW = showLeftPanel ? Math.round(Math.min(250, w * 0.23)) : 0;
      const sceneX = panelW;
      const sceneW = w - panelW;

      // Background midnight ocean
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#040c18");
      bg.addColorStop(0.32, "#061829");
      bg.addColorStop(1, "#030c17");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Left telemetry panel (Desktop)
      if (showLeftPanel) {
        ctx.fillStyle = "rgba(7, 22, 38, 0.85)";
        ctx.fillRect(0, 0, panelW, h);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(panelW, 0);
        ctx.lineTo(panelW, h);
        ctx.stroke();

        ctx.fillStyle = "rgba(203, 213, 225, 0.78)";
        ctx.font = "800 10px Inter, system-ui, sans-serif";
        ctx.textAlign = "left";
        const leftTitle = currentMode === "uv" ? "GLOW PARLAKLIK EĞRİSİ" : "SU ALTI GİZLİLİK METRESİ";
        ctx.fillText(leftTitle, 16, 24);

        if (currentMode === "uv") {
          const effMins = getUvEffectiveMins(sliderVal);
          const chargeNorm = Math.min(1, 0.35 + (sliderVal / 15) * 0.65);
          // Simulated live glow level after 1.6s charge pulse
          const decayElapsed = Math.max(0, actionAge - 1.6);
          const liveGlow =
            actionAge < 1.6
              ? Math.min(1, 0.25 + (actionAge / 1.6) * 0.75) * chargeNorm
              : Math.max(0.28, chargeNorm * Math.exp(-decayElapsed / 14));
          const livePct = Math.round(liveGlow * 100);

          // Decay curve chart
          const gx = 18;
          const gy = 48;
          const gw = panelW - 36;
          const gh = 112;

          // Subtle grid
          ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
          ctx.lineWidth = 1;
          for (let i = 0; i <= 3; i++) {
            const yy = gy + (gh / 3) * i;
            ctx.beginPath();
            ctx.moveTo(gx, yy);
            ctx.lineTo(gx + gw, yy);
            ctx.stroke();
          }

          // Curve fill + stroke
          ctx.beginPath();
          for (let i = 0; i <= 32; i++) {
            const u = i / 32;
            const mins = u * 10;
            const val = chargeNorm * Math.exp(-mins / (effMins * 0.85));
            const px = gx + u * gw;
            const py = gy + gh - val * (gh - 8) - 4;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = "#4ade80";
          ctx.lineWidth = 2.4;
          ctx.stroke();

          ctx.lineTo(gx + gw, gy + gh);
          ctx.lineTo(gx, gy + gh);
          ctx.closePath();
          const areaGrad = ctx.createLinearGradient(0, gy, 0, gy + gh);
          areaGrad.addColorStop(0, "rgba(74, 222, 128, 0.32)");
          areaGrad.addColorStop(1, "rgba(74, 222, 128, 0.02)");
          ctx.fillStyle = areaGrad;
          ctx.fill();

          // Effective threshold marker
          const effX = gx + Math.min(0.95, effMins / 10) * gw;
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = "rgba(192, 132, 252, 0.7)";
          ctx.beginPath();
          ctx.moveTo(effX, gy);
          ctx.lineTo(effX, gy + gh);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = "#94a3b8";
          ctx.font = "600 9.5px Inter, system-ui, sans-serif";
          ctx.fillText("0 dk", gx, gy + gh + 14);
          ctx.textAlign = "right";
          ctx.fillText("10 dk", gx + gw, gy + gh + 14);
          ctx.textAlign = "left";

          // Bottom KPI chips inside left panel
          drawRoundedRect(14, h - 62, panelW - 28, 46, 10);
          ctx.fillStyle = "rgba(15, 36, 56, 0.9)";
          ctx.fill();
          ctx.strokeStyle = "rgba(168, 85, 247, 0.35)";
          ctx.stroke();

          ctx.fillStyle = "#4ade80";
          ctx.font = "800 16px Inter, system-ui, sans-serif";
          ctx.fillText(`%${livePct}`, 24, h - 34);
          ctx.fillStyle = "#cbd5e1";
          ctx.font = "700 10.5px Inter, system-ui, sans-serif";
          ctx.fillText(`Etkin: ~${effMins} dk`, 82, h - 41);
          ctx.fillStyle = "#c084fc";
          ctx.font = "700 9.5px Inter, system-ui, sans-serif";
          ctx.fillText(actionAge < 1.6 ? "UV ŞARJ AKTİF" : "GLOW PARLIYOR", 82, h - 26);
        } else {
          // Red or White stealth gauge
          const risk = getSpookRisk(currentMode, sliderVal);
          const isRed = currentMode === "red";
          const riskColor = isRed ? "#4ade80" : "#f87171";

          // Risk bar
          ctx.fillStyle = "#cbd5e1";
          ctx.font = "700 11px Inter, system-ui, sans-serif";
          ctx.fillText("Balık Ürkme Riski", 16, 58);
          ctx.textAlign = "right";
          ctx.fillStyle = riskColor;
          ctx.font = "800 13px Inter, system-ui, sans-serif";
          ctx.fillText(`%${risk}`, panelW - 16, 58);
          ctx.textAlign = "left";

          drawRoundedRect(16, 68, panelW - 32, 12, 6);
          ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
          ctx.fill();
          drawRoundedRect(16, 68, Math.max(12, ((panelW - 32) * risk) / 100), 12, 6);
          ctx.fillStyle = riskColor;
          ctx.fill();

          // Night vision preservation bar
          const nvKeep = isRed ? Math.round(98 - ((sliderVal - 20) / 130) * 12) : Math.round(28 - ((sliderVal - 50) / 350) * 20);
          const nvColor = isRed ? "#38bdf8" : "#fbbf24";
          ctx.fillStyle = "#cbd5e1";
          ctx.font = "700 11px Inter, system-ui, sans-serif";
          ctx.fillText("Gece Görüşü Koruma", 16, 112);
          ctx.textAlign = "right";
          ctx.fillStyle = nvColor;
          ctx.font = "800 13px Inter, system-ui, sans-serif";
          ctx.fillText(`%${nvKeep}`, panelW - 16, 112);
          ctx.textAlign = "left";

          drawRoundedRect(16, 122, panelW - 32, 12, 6);
          ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
          ctx.fill();
          drawRoundedRect(16, 122, Math.max(12, ((panelW - 32) * nvKeep) / 100), 12, 6);
          ctx.fillStyle = nvColor;
          ctx.fill();

          // Verdict pill
          drawRoundedRect(14, h - 66, panelW - 28, 50, 10);
          ctx.fillStyle = isRed ? "rgba(20, 83, 45, 0.35)" : "rgba(127, 29, 29, 0.42)";
          ctx.fill();
          ctx.strokeStyle = isRed ? "rgba(74, 222, 128, 0.4)" : "rgba(248, 113, 113, 0.45)";
          ctx.stroke();

          ctx.fillStyle = isRed ? "#86efac" : "#fca5a5";
          ctx.font = "800 11px Inter, system-ui, sans-serif";
          ctx.fillText(isRed ? "GÜVENLİ GİZLİLİK" : "MERAYI ÜRKÜTÜR!", 24, h - 44);
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "600 10px Inter, system-ui, sans-serif";
          ctx.fillText(isRed ? "Kıyı düğüm & silikon için ideal" : "Sadece kayalık yürüyüşünde aç", 24, h - 27);
        }
      }

      // ------------------------------------------------------------------
      // Main Night Ocean Scene (sceneX .. sceneX + sceneW)
      // ------------------------------------------------------------------
      const waterY = Math.round(h * 0.34);

      // Subtle stars in night sky
      const stars = [
        [0.14, 0.10], [0.28, 0.18], [0.46, 0.08], [0.62, 0.15],
        [0.78, 0.11], [0.89, 0.21], [0.36, 0.23], [0.71, 0.24]
      ];
      stars.forEach(([sx, sy], idx) => {
        const twinkle = 0.28 + 0.3 * Math.sin(t * 1.8 + idx * 1.3);
        ctx.fillStyle = `rgba(226, 232, 240, ${twinkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sceneX + sx * sceneW, sy * h, 1.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Water column fill
      const seaGrad = ctx.createLinearGradient(0, waterY, 0, h);
      seaGrad.addColorStop(0, "rgba(10, 42, 68, 0.65)");
      seaGrad.addColorStop(1, "rgba(3, 14, 26, 0.96)");
      ctx.fillStyle = seaGrad;
      ctx.fillRect(sceneX, waterY, sceneW, h - waterY);

      // Wavy water surface line
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const px = sceneX + (i / 40) * sceneW;
        const py = waterY + Math.sin(i * 0.55 + t * 2.1) * 2.2;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Rocky seabed silhouette
      ctx.beginPath();
      ctx.moveTo(sceneX, h);
      const rockPts = [0, 0.12, 0.26, 0.42, 0.58, 0.74, 0.88, 1];
      const rockH = [20, 28, 18, 26, 22, 30, 19, 24];
      rockPts.forEach((rx, i) => {
        ctx.lineTo(sceneX + rx * sceneW, h - rockH[i]);
      });
      ctx.lineTo(sceneX + sceneW, h);
      ctx.closePath();
      ctx.fillStyle = "#081423";
      ctx.fill();

      // Headlamp / Torch emitter at top-left of scene (below HUD pill)
      const lampX = sceneX + Math.max(36, sceneW * 0.08);
      const lampY = Math.round(waterY - 18);

      // Draw torch housing
      ctx.save();
      ctx.translate(lampX, lampY);
      ctx.rotate(currentMode === "uv" ? 0.36 : currentMode === "red" ? 0.42 : 0.32);
      drawRoundedRect(-14, -7, 24, 14, 4);
      ctx.fillStyle = "#334155";
      ctx.fill();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle =
        currentMode === "uv" ? "#c084fc" : currentMode === "red" ? "#ef4444" : "#f8fafc";
      ctx.fillRect(9, -5.5, 4, 11);
      ctx.restore();

      if (currentMode === "uv") {
        // UV Mode: Beam charges glow silicone suspended in mid-water
        const lureX = sceneX + sceneW * 0.44;
        const lureY = waterY + (h - waterY) * 0.44;
        const chargeNorm = Math.min(1, 0.35 + (sliderVal / 15) * 0.65);
        const isCharging = actionAge < 1.8;
        const beamAlpha = isCharging ? 0.52 + 0.14 * Math.sin(t * 14) : 0.16;

        // UV Beam cone
        const coneGrad = ctx.createLinearGradient(lampX, lampY, lureX, lureY);
        coneGrad.addColorStop(0, `rgba(168, 85, 247, ${(beamAlpha * 1.1).toFixed(2)})`);
        coneGrad.addColorStop(0.75, `rgba(139, 92, 246, ${(beamAlpha * 0.55).toFixed(2)})`);
        coneGrad.addColorStop(1, "rgba(139, 92, 246, 0.02)");
        ctx.beginPath();
        ctx.moveTo(lampX + 10, lampY + 2);
        ctx.lineTo(lureX + 36, lureY - 22);
        ctx.lineTo(lureX - 18, lureY + 34);
        ctx.closePath();
        ctx.fillStyle = coneGrad;
        ctx.fill();

        // Phosphorescent glow aura around lure
        const decayElapsed = Math.max(0, actionAge - 1.8);
        const glowStrength =
          isCharging
            ? Math.min(1, 0.3 + (actionAge / 1.8) * 0.7) * chargeNorm
            : Math.max(0.32, chargeNorm * Math.exp(-decayElapsed / 14));
        const haloR = 26 + glowStrength * 44;
        const halo = ctx.createRadialGradient(lureX, lureY, 4, lureX, lureY, haloR);
        halo.addColorStop(0, `rgba(74, 222, 128, ${(0.72 * glowStrength).toFixed(2)})`);
        halo.addColorStop(0.45, `rgba(34, 211, 238, ${(0.32 * glowStrength).toFixed(2)})`);
        halo.addColorStop(1, "rgba(34, 211, 238, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(lureX, lureY, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Leader line down to lure
        ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(lureX - 16, waterY);
        ctx.lineTo(lureX - 12, lureY);
        ctx.stroke();

        // Glow silicone worm + jighead
        const bobY = lureY + Math.sin(t * 2.6) * 3;
        // Jighead
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.arc(lureX - 12, bobY, 4.5, 0, Math.PI * 2);
        ctx.fill();
        // Glowing silicone tail
        ctx.strokeStyle = "#86efac";
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(lureX - 8, bobY);
        ctx.quadraticCurveTo(
          lureX + 8,
          bobY + Math.sin(t * 5) * 6,
          lureX + 26,
          bobY - Math.sin(t * 5) * 4
        );
        ctx.stroke();
        ctx.strokeStyle = "#ecfdf5";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Label near lure
        ctx.fillStyle = "#86efac";
        ctx.font = "800 10.5px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(isCharging ? "GLOW ŞARJ OLUYOR..." : "GLOW AKTİF", lureX + 6, bobY + 34);
        ctx.textAlign = "left";

        // 2 curious fish approaching from right
        const approach = Math.min(1, actionAge / 2.2);
        const f1x = sceneX + sceneW * (0.86 - approach * 0.16) + Math.sin(t * 1.4) * 5;
        const f1y = bobY - 12 + Math.cos(t * 1.6) * 4;
        const f2x = sceneX + sceneW * (0.91 - approach * 0.14) + Math.cos(t * 1.2) * 5;
        const f2y = bobY + 18 + Math.sin(t * 1.5) * 4;
        drawFish(f1x, f1y, 1.0, true, "#38bdf8", 0.85, t * 7);
        drawFish(f2x, f2y, 0.85, true, "#22d3ee", 0.72, t * 7.5 + 1);
      } else if (currentMode === "red") {
        // Red LED: soft red cone mostly above/at surface, minimal water penetration
        const pwrNorm = (sliderVal - 20) / 130;
        const reachY = waterY + 34 + pwrNorm * 32;
        const coneGrad = ctx.createLinearGradient(lampX, lampY, lampX + sceneW * 0.35, reachY);
        coneGrad.addColorStop(0, `rgba(239, 68, 68, ${(0.42 + pwrNorm * 0.18).toFixed(2)})`);
        coneGrad.addColorStop(0.55, `rgba(220, 38, 38, ${(0.22 + pwrNorm * 0.1).toFixed(2)})`);
        coneGrad.addColorStop(1, "rgba(220, 38, 38, 0)");

        ctx.beginPath();
        ctx.moveTo(lampX + 10, lampY + 2);
        ctx.lineTo(lampX + sceneW * 0.38, reachY - 12);
        ctx.lineTo(lampX + sceneW * 0.08, reachY + 16);
        ctx.closePath();
        ctx.fillStyle = coneGrad;
        ctx.fill();

        // Calm swimming fish in mid-water & bottom
        const fishList = [
          { bx: 0.42, by: 0.62, sc: 1.05, ph: 0 },
          { bx: 0.62, by: 0.54, sc: 0.92, ph: 1.4 },
          { bx: 0.76, by: 0.72, sc: 0.88, ph: 2.8 }
        ];
        fishList.forEach((f) => {
          const fx = sceneX + sceneW * f.bx + Math.sin(t * 1.1 + f.ph) * 10;
          const fy = waterY + (h - waterY) * (f.by - 0.15) + Math.cos(t * 1.3 + f.ph) * 3;
          drawFish(fx, fy, f.sc, true, "#38bdf8", 0.85, t * 5 + f.ph);
        });

        // Calm status badge bottom-right
        const badgeText = "BALIKLAR SAKİN • ÜRKME YOK";
        ctx.font = "800 10.5px Inter, system-ui, sans-serif";
        const bw = ctx.measureText(badgeText).width + 22;
        drawRoundedRect(sceneX + sceneW - bw - 14, h - 38, bw, 24, 12);
        ctx.fillStyle = "rgba(20, 83, 45, 0.75)";
        ctx.fill();
        ctx.strokeStyle = "rgba(74, 222, 128, 0.5)";
        ctx.stroke();
        ctx.fillStyle = "#86efac";
        ctx.fillText(badgeText, sceneX + sceneW - bw - 3, h - 22.5);
      } else {
        // White LED: intense beam penetrates to seabed -> fish bolt away!
        const pwrNorm = (sliderVal - 50) / 350;
        const coneGrad = ctx.createLinearGradient(lampX, lampY, sceneX + sceneW * 0.68, h);
        coneGrad.addColorStop(0, `rgba(248, 250, 252, ${(0.56 + pwrNorm * 0.24).toFixed(2)})`);
        coneGrad.addColorStop(0.5, `rgba(186, 230, 253, ${(0.28 + pwrNorm * 0.18).toFixed(2)})`);
        coneGrad.addColorStop(1, "rgba(186, 230, 253, 0.04)");

        ctx.beginPath();
        ctx.moveTo(lampX + 10, lampY + 2);
        ctx.lineTo(sceneX + sceneW * 0.86, h - 10);
        ctx.lineTo(sceneX + sceneW * 0.14, h - 10);
        ctx.closePath();
        ctx.fillStyle = coneGrad;
        ctx.fill();

        // Glare reflection on surface
        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(sceneX + sceneW * 0.14, waterY);
        ctx.lineTo(sceneX + sceneW * 0.44, waterY);
        ctx.stroke();

        // Fish darting away to the right with panic ripples
        const fleeProgress = Math.min(1, actionAge / 1.4);
        const fleeFish = [
          { sx: 0.36, sy: 0.50, sc: 1.0, ph: 0 },
          { sx: 0.48, sy: 0.68, sc: 0.9, ph: 1.1 },
          { sx: 0.55, sy: 0.42, sc: 0.84, ph: 2.3 }
        ];
        fleeFish.forEach((f) => {
          const fx = sceneX + sceneW * (f.sx + fleeProgress * 0.34);
          const fy = waterY + (h - waterY) * (f.sy - 0.12) + Math.sin(t * 14 + f.ph) * 2.5;
          // Panic motion lines behind fish
          ctx.strokeStyle = "rgba(248, 113, 113, 0.55)";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(fx - 20, fy - 2);
          ctx.lineTo(fx - 38, fy - 2);
          ctx.moveTo(fx - 18, fy + 3);
          ctx.lineTo(fx - 32, fy + 3);
          ctx.stroke();
          // Fish facing right (fleeing away)
          drawFish(fx, fy, f.sc, false, "#fca5a5", 0.92, t * 18 + f.ph);
        });

        // Warning pill bottom-right
        const warnText = "SUYA TUTMA • BALIK ÜRKTÜ!";
        ctx.font = "800 10.5px Inter, system-ui, sans-serif";
        const ww = ctx.measureText(warnText).width + 22;
        drawRoundedRect(sceneX + sceneW - ww - 14, h - 38, ww, 24, 12);
        ctx.fillStyle = "rgba(127, 29, 29, 0.84)";
        ctx.fill();
        ctx.strokeStyle = "rgba(248, 113, 113, 0.65)";
        ctx.stroke();
        ctx.fillStyle = "#fecaca";
        ctx.fillText(warnText, sceneX + sceneW - ww - 3, h - 22.5);
      }

      // Top-left HUD pill inside scene
      let hudText = "";
      if (currentMode === "uv") {
        hudText = `UV 365 NM • ${sliderVal} SN ŞARJ → ~${getUvEffectiveMins(sliderVal)} DK GLOW`;
      } else if (currentMode === "red") {
        hudText = `KIRMIZI LED • ${sliderVal} LM • GECE GÖRÜŞÜ KORUNUR`;
      } else {
        hudText = `BEYAZ LED • ${sliderVal} LM • SUYA TUTMA — MERAYI BOŞALTIR`;
      }
      ctx.font = "800 10.5px Inter, system-ui, sans-serif";
      const maxHudW = sceneW - 24;
      if (ctx.measureText(hudText).width + 22 > maxHudW) {
        if (currentMode === "uv") hudText = `UV 365 NM • ${sliderVal} SN → ~${getUvEffectiveMins(sliderVal)} DK`;
        else if (currentMode === "red") hudText = `KIRMIZI LED • ${sliderVal} LM • GİZLİ`;
        else hudText = `BEYAZ LED • ${sliderVal} LM • ÜRKME RİSKİ`;
      }
      const hudW = Math.min(maxHudW, ctx.measureText(hudText).width + 20);
      drawRoundedRect(sceneX + 12, 12, hudW, 24, 12);
      ctx.fillStyle = "rgba(4, 15, 28, 0.82)";
      ctx.fill();
      ctx.strokeStyle =
        currentMode === "uv"
          ? "rgba(192, 132, 252, 0.45)"
          : currentMode === "red"
          ? "rgba(248, 113, 113, 0.45)"
          : "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#f1f5f9";
      ctx.fillText(hudText, sceneX + 22, 27.5);

      ctx.restore();
    }

    function loop(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (prefersReduced || rafId !== null) return;
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => switchMode(btn.dataset.lightMode));
    });

    if (slider) {
      slider.addEventListener("input", () => {
        sliderVal = Number(slider.value);
        if (currentMode === "uv") actionAge = 0.35;
        syncUI();
        drawFrame(0.016);
      });
    }

    if (triggerBtn) {
      triggerBtn.addEventListener("click", () => {
        actionAge = 0;
        drawFrame(0.016);
      });
    }

    switchMode("uv");

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) startLoop();
          else stopLoop();
        },
        { rootMargin: "120px" }
      );
      obs.observe(box);
    } else {
      startLoop();
    }

    window.addEventListener("resize", () => drawFrame(0.016));
  })();

  /* ==========================================================================
     🎯 İNTERAKTİF ATIŞ YÖRÜNGESİ & RÜZGAR / FEATHERING SİMÜLATÖRÜ (akademi.html)
     ========================================================================== */
  (function initLrfCastSim() {
    const box = document.getElementById("lrfCastSimBox");
    const canvas = document.getElementById("lrfCastSimCanvas");
    if (!box || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tabs = Array.from(box.querySelectorAll(".lrf-cast-sim__tab"));
    const statusEl = document.getElementById("lrfCastSimStatus");
    const windSlider = document.getElementById("lrfCastWindSlider");
    const windValEl = document.getElementById("lrfCastWindValue");
    const triggerBtn = document.getElementById("lrfCastTriggerBtn");
    const meta1 = document.getElementById("lrfCastMeta1");
    const meta2 = document.getElementById("lrfCastMeta2");
    const meta3 = document.getElementById("lrfCastMeta3");

    const MODES = {
      pendulum: {
        title: "Sarkaç (Pendulum) • Dar Alan & Nokta Atışı",
        accent: "#097386",
        bright: "#22d3ee",
        angleDeg: 14,
        baseDist: 15.5,
        windPenalty: 0.14,
        arcHeight: 0.16,
        bellyFactor: 0.12,
        feathering: false,
        use: "Kullanım: İskele Altı, Ağaç Altı, Mikro Silikon (0.5–2 gr)"
      },
      sidearm: {
        title: "Yandan (Sidearm) • Rüzgar Altından Düz Uçuş",
        accent: "#00669c",
        bright: "#38bdf8",
        angleDeg: 20,
        baseDist: 28.5,
        windPenalty: 0.28,
        arcHeight: 0.25,
        bellyFactor: 0.30,
        feathering: false,
        use: "Kullanım: Yan & Karşı Rüzgarlı Kıyı, Maket & 2–4 gr"
      },
      overhead: {
        title: "Tepeden (Overhead) • Maksimum Mesafe Atışı",
        accent: "#7c3aed",
        bright: "#a78bfa",
        angleDeg: 38,
        baseDist: 40.5,
        windPenalty: 0.56,
        arcHeight: 0.54,
        bellyFactor: 0.92,
        feathering: false,
        use: "Kullanım: Durgun Açık Kıyı & Maksimum Erişim (3–10 gr)"
      },
      feathering: {
        title: "Düşük Açı + Feathering • Parmak Freni & Sıfır Balon",
        accent: "#c2410c",
        bright: "#fb923c",
        angleDeg: 18,
        baseDist: 33.0,
        windPenalty: 0.24,
        arcHeight: 0.24,
        bellyFactor: 0.08,
        feathering: true,
        use: "Kullanım: Rüzgarlı Açık Kıyı & 2–8 gr Mikro Metal Jig"
      }
    };

    let currentMode = "feathering";
    let windKmh = 12;
    let rafId = null;
    let lastTs = 0;
    let t = 0;
    let castTime = 1.65; // seconds since cast launch
    const FLIGHT_DUR = 1.45;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function getMetrics() {
      const cfg = MODES[currentMode];
      const dist = Math.max(6.5, +(cfg.baseDist - windKmh * cfg.windPenalty).toFixed(1));
      const rawBelly = Math.round(cfg.bellyFactor * (windKmh / 25) * 100);
      return { cfg, dist, rawBelly };
    }

    function syncUI() {
      const { cfg, dist, rawBelly } = getMetrics();
      box.style.setProperty("--lrf-cast-accent", cfg.accent);
      if (statusEl) statusEl.textContent = cfg.title;

      if (windValEl) {
        const wLbl = windKmh <= 5 ? "Durgun" : windKmh <= 14 ? "Orta Rüzgar" : "Sert Karşı Rüzgar";
        windValEl.textContent = `${windKmh} km/s • ${wLbl}`;
      }
      if (windSlider) {
        const pct = (windKmh / 25) * 100;
        windSlider.style.background = `linear-gradient(90deg, ${cfg.accent} 0%, ${cfg.accent} ${pct}%, #dbe6ee ${pct}%, #dbe6ee 100%)`;
      }

      if (meta1) meta1.textContent = `Çıkış Açısı: ~${cfg.angleDeg}° • Mesafe: ~${dist} m`;
      if (meta2) {
        if (cfg.feathering) {
          meta2.textContent = "İp Balonu: Parmak Freniyle Sıfırlanır";
        } else if (rawBelly >= 40) {
          meta2.textContent = `İp Balonu: Yüksek (%${rawBelly}) — Düşüşte İpi Topla`;
        } else if (rawBelly >= 18) {
          meta2.textContent = `İp Balonu: Orta (%${rawBelly}) — Kontrollü`;
        } else {
          meta2.textContent = "İp Balonu: Çok Düşük — Temiz Düşüş";
        }
      }
      if (meta3) meta3.textContent = cfg.use;

      tabs.forEach((btn) => {
        const active = btn.dataset.castMode === currentMode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    function drawRoundedRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    function drawFrame(dt) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 720;
      const h = canvas.clientHeight || 255;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      if (!prefersReduced) {
        t += dt;
        castTime += dt;
      }

      const { cfg, dist, rawBelly } = getMetrics();
      const prog = Math.min(1, castTime / FLIGHT_DUR);
      const postAge = Math.max(0, castTime - FLIGHT_DUR);

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Sky gradient
      const waterY = Math.round(h * 0.72);
      const skyGrad = ctx.createLinearGradient(0, 0, 0, waterY);
      skyGrad.addColorStop(0, "#051222");
      skyGrad.addColorStop(1, "#0a253d");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, waterY);

      // Sea fill
      const seaGrad = ctx.createLinearGradient(0, waterY, 0, h);
      seaGrad.addColorStop(0, "#0a3452");
      seaGrad.addColorStop(1, "#041322");
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, waterY, w, h - waterY);

      // Headwind streaks in sky (right -> left)
      if (windKmh > 0) {
        const streakCount = Math.max(3, Math.round(windKmh / 2.6));
        const speedPx = 38 + windKmh * 6.5;
        ctx.strokeStyle = `rgba(186, 230, 253, ${(0.08 + (windKmh / 25) * 0.22).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        for (let i = 0; i < streakCount; i++) {
          const sy = 44 + ((i * 29) % Math.max(40, waterY - 56));
          const len = 24 + (i % 3) * 18 + windKmh * 1.1;
          const sx = w - (((t * speedPx + i * 137) % (w + len + 40)) - 20);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx - len, sy);
          ctx.stroke();
        }
      }

      // Pier / rock ledge on far left
      const pierW = Math.min(58, Math.round(w * 0.08));
      ctx.fillStyle = "#162638";
      ctx.beginPath();
      ctx.moveTo(0, waterY - 14);
      ctx.lineTo(pierW, waterY - 14);
      ctx.lineTo(pierW + 10, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.24)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, waterY - 14);
      ctx.lineTo(pierW, waterY - 14);
      ctx.stroke();

      // Low obstacle overhang visual in Pendulum mode
      if (currentMode === "pendulum") {
        ctx.fillStyle = "rgba(30, 41, 59, 0.72)";
        ctx.fillRect(0, 40, pierW + 52, 16);
        ctx.strokeStyle = "rgba(34, 211, 238, 0.45)";
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(0, 56);
        ctx.lineTo(pierW + 52, 56);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#67e8f9";
        ctx.font = "800 9px Inter, system-ui, sans-serif";
        ctx.fillText("ALÇAK TAVAN / AĞAÇ", 8, 51);
      }

      // Angler rod on pier
      const rodButtX = pierW - 14;
      const rodButtY = waterY - 26;
      const rodAngle = currentMode === "pendulum" ? -0.15 : currentMode === "overhead" ? -0.82 : -0.35;
      const rodLen = 40;
      const tipX = rodButtX + Math.cos(rodAngle) * rodLen;
      const tipY = rodButtY + Math.sin(rodAngle) * rodLen;

      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(rodButtX, rodButtY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();
      ctx.fillStyle = cfg.bright;
      ctx.beginPath();
      ctx.arc(tipX, tipY, 3, 0, Math.PI * 2);
      ctx.fill();

      // Water surface wave
      ctx.beginPath();
      for (let i = 0; i <= 44; i++) {
        const px = pierW + (i / 44) * (w - pierW);
        const py = waterY + Math.sin(i * 0.55 + t * 2.2) * 2.0;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Distance scale ticks along water (10m .. 40m) — drawn AFTER sea fill!
      const castOriginX = tipX;
      const maxMeters = 44;
      const usableW = w - castOriginX - 28;
      function meterToX(m) {
        return castOriginX + (m / maxMeters) * usableW;
      }

      ctx.font = "700 10px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      [10, 20, 30, 40].forEach((m) => {
        const mx = meterToX(m);
        if (mx > w - 16) return;
        ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(mx, waterY + 2);
        ctx.lineTo(mx, waterY + 10);
        ctx.stroke();
        ctx.fillStyle = "rgba(203, 213, 225, 0.72)";
        ctx.fillText(`${m} m`, mx, waterY + 24);
      });
      ctx.textAlign = "left";

      // Trajectory parabola calculation
      const landX = meterToX(dist);
      const peakH = Math.min(waterY - 46, (waterY - 38) * cfg.arcHeight + 18);

      function getArcPoint(u) {
        const px = tipX + (landX - tipX) * u;
        const baseLineY = tipY + (waterY - tipY) * u;
        const lift = Math.sin(u * Math.PI) * peakH;
        return { x: px, y: baseLineY - lift };
      }

      // Dashed full trajectory preview
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const pt = getArcPoint(i / 48);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(226, 232, 240, 0.25)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.setLineDash([]);

      // Active flight trail up to prog
      ctx.beginPath();
      for (let i = 0; i <= 36; i++) {
        const pt = getArcPoint((i / 36) * prog);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = cfg.bright;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Current lure position
      const curPt = getArcPoint(prog);

      // PE Line from rod tip to lure (showing wind belly vs. Feathering taut snap!)
      const isFeatherSnap = cfg.feathering && prog >= 0.76;
      const bellyLift = isFeatherSnap
        ? 4
        : Math.max(4, (rawBelly / 100) * 62 * Math.sin(Math.min(1, prog) * Math.PI * 0.5 + 0.35));
      const midX = (tipX + curPt.x) * 0.5 - (isFeatherSnap ? 0 : (rawBelly / 100) * 18);
      const midY = (tipY + curPt.y) * 0.5 - bellyLift;

      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.quadraticCurveTo(midX, midY, curPt.x, curPt.y);
      ctx.strokeStyle =
        !isFeatherSnap && rawBelly >= 40
          ? "rgba(248, 113, 113, 0.82)"
          : isFeatherSnap
          ? "rgba(74, 222, 128, 0.85)"
          : "rgba(226, 232, 240, 0.6)";
      ctx.lineWidth = !isFeatherSnap && rawBelly >= 40 ? 1.8 : 1.3;
      ctx.stroke();

      // Label wind belly or feathering on the line
      if (prog >= 0.55) {
        ctx.font = "800 9.5px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        if (isFeatherSnap) {
          ctx.fillStyle = "#86efac";
          const lbl = w < 520 ? "✓ GERGİN İP" : "✓ PARMAK FRENİ • GERGİN İP";
          ctx.fillText(lbl, midX - (w < 520 ? 12 : 0), Math.max(48, midY + (w < 520 ? 16 : -8)));
        } else if (rawBelly >= 40) {
          ctx.fillStyle = "#fca5a5";
          const lbl = w < 520 ? "⚠ İP BALONU!" : "⚠ RÜZGARDA İP BALONU!";
          ctx.fillText(lbl, midX, Math.max(48, midY - 8));
        }
        ctx.textAlign = "left";
      }

      // Lure dot / splashdown ripple
      if (prog < 1) {
        ctx.fillStyle = "#fb923c";
        ctx.beginPath();
        ctx.arc(curPt.x, curPt.y, 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else {
        // Splashdown rings
        const ringR = 6 + (postAge % 1.4) * 22;
        const ringA = Math.max(0, 1 - (postAge % 1.4) / 1.4);
        ctx.strokeStyle = `rgba(186, 230, 253, ${(ringA * 0.75).toFixed(2)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(landX, waterY, ringR, ringR * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Lure sitting at splashdown
        ctx.fillStyle = "#fb923c";
        ctx.beginPath();
        ctx.arc(landX, waterY + 3, 4.2, 0, Math.PI * 2);
        ctx.fill();

        // Distance callout pill above splashdown
        const tag = `${dist} m`;
        ctx.font = "800 10.5px Inter, system-ui, sans-serif";
        const tw = ctx.measureText(tag).width + 16;
        const tx = Math.min(w - tw - 8, Math.max(pierW + 8, landX - tw / 2));
        const ty = waterY - 30;
        drawRoundedRect(tx, ty, tw, 20, 10);
        ctx.fillStyle = "rgba(5, 18, 32, 0.86)";
        ctx.fill();
        ctx.strokeStyle = cfg.bright;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "#f8fafc";
        ctx.textAlign = "center";
        ctx.fillText(tag, tx + tw / 2, ty + 13.5);
        ctx.textAlign = "left";
      }

      // Top-left HUD pill
      let hudText = cfg.feathering
        ? `AÇI: ${cfg.angleDeg}° • MESAFE: ${dist} M • FEATHERING: SIFIR BALON`
        : `AÇI: ${cfg.angleDeg}° • MESAFE: ${dist} M • İP BALONU: %${rawBelly}`;
      ctx.font = "800 10px Inter, system-ui, sans-serif";
      const maxHudW = w - 24;
      if (ctx.measureText(hudText).width + 20 > maxHudW) {
        hudText = cfg.feathering
          ? `${cfg.angleDeg}° • ${dist} M • SIFIR BALON`
          : `${cfg.angleDeg}° • ${dist} M • BALON %${rawBelly}`;
      }
      const hudW = Math.min(maxHudW, ctx.measureText(hudText).width + 20);
      drawRoundedRect(12, 12, hudW, 24, 12);
      ctx.fillStyle = "rgba(5, 18, 32, 0.84)";
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#f1f5f9";
      ctx.fillText(hudText, 22, 27.5);

      ctx.restore();
    }

    function loop(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (prefersReduced || rafId !== null) return;
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = btn.dataset.castMode;
        if (!MODES[m]) return;
        currentMode = m;
        castTime = 0;
        syncUI();
        drawFrame(0.016);
      });
    });

    if (windSlider) {
      windSlider.addEventListener("input", () => {
        windKmh = Number(windSlider.value);
        syncUI();
        drawFrame(0.016);
      });
    }

    if (triggerBtn) {
      triggerBtn.addEventListener("click", () => {
        castTime = 0;
        drawFrame(0.016);
      });
    }

    syncUI();
    drawFrame(0.016);

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) startLoop();
          else stopLoop();
        },
        { rootMargin: "120px" }
      );
      obs.observe(box);
    } else {
      startLoop();
    }

    window.addEventListener("resize", () => drawFrame(0.016));
  })();


  /* ==========================================================================
     📘 SAHA ARAÇLARI YARDIM MODALI (#lrfHelpModal — 4 SEKME, WCAG 2.2 AA)
     ========================================================================== */
  (() => {
    const openBtn = document.getElementById("lrfHelpOpenBtn");
    const modal = document.getElementById("lrfHelpModal");
    if (!openBtn || !modal) return;

    const closeBtn = document.getElementById("lrfHelpCloseBtn");
    const tabs = Array.from(modal.querySelectorAll('[role="tab"]'));
    const panels = Array.from(modal.querySelectorAll('[role="tabpanel"]'));
    let lastTrigger = null;

    const activateTab = (tab, moveFocus = false) => {
      if (!tab) return;
      const targetId = tab.getAttribute("aria-controls");
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
        t.setAttribute("tabindex", active ? "0" : "-1");
      });
      panels.forEach((p) => {
        p.hidden = p.id !== targetId;
      });
      if (moveFocus) tab.focus();
    };

    const getFocusable = () =>
      Array.from(
        modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null);

    const onKeydown = (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (lrfIsModalBackKey(e)) {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === "Tab") {
        const focusables = getFocusable();
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const openModal = (triggerEl) => {
      lastTrigger = triggerEl || openBtn;
      modal.removeAttribute("inert");
      modal.setAttribute("aria-hidden", "false");
      modal.classList.add("is-open");
      openBtn.setAttribute("aria-expanded", "true");
      document.documentElement.style.overflow = "hidden";
      document.addEventListener("keydown", onKeydown);
      const activeTab = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
      window.requestAnimationFrame(() => {
        if (closeBtn) closeBtn.focus();
        else if (activeTab) activeTab.focus();
      });
    };

    const closeModal = () => {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      modal.setAttribute("inert", "");
      openBtn.setAttribute("aria-expanded", "false");
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKeydown);
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    };

    openBtn.addEventListener("click", () => openModal(openBtn));
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab, false));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          activateTab(tabs[(idx + 1) % tabs.length], true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          activateTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
        } else if (e.key === "Home") {
          e.preventDefault();
          activateTab(tabs[0], true);
        } else if (e.key === "End") {
          e.preventDefault();
          activateTab(tabs[tabs.length - 1], true);
        }
      });
    });
  })();

});

  // Sticky sekme barı 2px okuma ilerleme çizgisi (GPU scaleX, passive rAF)
  (() => {
    const stickyNav = document.querySelector(".lrf-tab-system-wrapper--sticky");
    if (!stickyNav) return;
    let bar = stickyNav.querySelector(".lrf-sticky-progress");
    if (!bar) {
      bar = document.createElement("span");
      bar.className = "lrf-sticky-progress";
      bar.setAttribute("aria-hidden", "true");
      stickyNav.appendChild(bar);
    }
    let ticking = false;
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.max(0, Math.min(1, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)}) translateZ(0)`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateProgress();
  })();
