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

const JIG_KEYWORDS = Object.freeze(["round", "dart", "standup", "football", "shaky", "swimbait", "cheburashka", "hirsiz"]);

const MOBILE_HOVER_SELECTORS = [".lrf-grid-card", ".lrf-start-card", ".lrf-premium-info-card", ".lrf-zigzag__row", ".lrf-zigzag__list-item--boxed", ".lrf-video-facade", ".lrf-layers-row", ".lrf-strategy-panel", ".lrf-puffer-alert-wrap"].join(", ");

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
    if (window.__lrfGaInitialized) return;
    window.__lrfGaInitialized = true;

    ensureGtagStub();

    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, {
      anonymize_ip: true,
      cookie_flags: "SameSite=None;Secure",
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
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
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

  if (touchOrMobileQuery.addEventListener) {
    touchOrMobileQuery.addEventListener("change", initMobileHover);
  }
  if (reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener("change", initMobileHover);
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

      // Aktif panel değişiminde yeni görünür olan kartlar için göz hizası observer'ını tazele
      initMobileHover();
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

    if (window.location.hash) {
      const initialHashId = window.location.hash.slice(1);
      const matchingHashBtn = lineTabButtons.find((btn) => getTabSectionIds(btn).includes(initialHashId));
      if (matchingHashBtn) {
        setActiveTabButton(matchingHashBtn);
      }
    }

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
            const otherBtn = otherCard.querySelector("[data-action]");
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
        activeFacade.replaceChildren(...originalNodes.map((node) => node.cloneNode(true)));
      } else {
        activeFacade.replaceChildren();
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
    if (endSec !== null && endSec > (startSec ?? 0)) {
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
    facadeElement.replaceChildren(iframe);
    iframe.focus({ preventScroll: true });
  };

  /* ── 6. MOBİL HAMBURGER MENÜ KONTROL MOTORU (INERT & FOCUS RETURN DESTEKLİ) ── */
  const mobileMediaQuery = window.matchMedia("(max-width: 768px)");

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
      }
      return;
    }

    // G. SSS Akordiyon Tetikleyicisi
    const faqTrigger = target.closest(".lrf-faq__trigger");
    if (faqTrigger) {
      toggleFaqEngine(faqTrigger);
    }
  });

  // H. Klavye Erişilebilirliği (ESC + Focus Trap + Enter/Space Lightbox + Tablist Yön/Home/End Tuşları)
  document.addEventListener("keydown", (event) => {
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
   🧭 PRATİK BİLGİLER: CANLI MERA ANALİZİ, AY EVRESİ VE ÇANTA LİSTESİ MOTORU
   ========================================================================== */
  (() => {
    /* ── 1. AY EVRESİ & GECE RENGİ HESAPLAYICISI (SAF JS - SIFIR AĞ İSTEĞİ) ── */
    const moonEmojiEl = document.getElementById("lrfMoonEmoji");
    const moonDateEl = document.getElementById("lrfMoonDate");
    const moonPhaseNameEl = document.getElementById("lrfMoonPhaseName");
    const moonIllumEl = document.getElementById("lrfMoonIllum");
    const moonStrategyBadgeEl = document.getElementById("lrfMoonStrategyBadge");
    const moonColorTitleEl = document.getElementById("lrfMoonColorTitle");
    const moonColorDescEl = document.getElementById("lrfMoonColorDesc");
    const moonColorTagsEl = document.getElementById("lrfMoonColorTags");

    if (moonPhaseNameEl && moonIllumEl) {
      const now = new Date();
      const SYNODIC_MONTH = 29.53058867;
      // Referans Yeni Ay: 9 Kasım 2026 07:02 UTC (Yüksek hassasiyetli güncel referans)
      const KNOWN_NEW_MOON = Date.UTC(2026, 10, 9, 7, 2, 0);
      const diffDays = (now.getTime() - KNOWN_NEW_MOON) / 86400000;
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

      let strategyBadge = "Hibrit Gece Stratejisi";
      let colorTitle = "Yüksek Kontrast: Glow Pembe + UV Beyaz";
      let colorDesc = "Yarı aydınlık gecede balıklar hem hafif ışığa hem siluete tepki verir. UV fenerle kısa şarj edilmiş pembe/beyaz silikonlar ve liman gölgelerinde mor tonlar en yüksek verimi sunar.";
      let tags = [
        { label: "UV Pembe", cls: "lrf-badge--uv-pink" },
        { label: "Glow Beyaz", cls: "lrf-badge--glow" },
        { label: "UV Chartreuse", cls: "lrf-badge--uv-chartreuse" },
      ];

      if (illumination <= 30) {
        strategyBadge = "Karanlık Gece • Glow & UV Öncelikli";
        colorTitle = "Glow (Fosforlu) ve Parlak UV Renkler";
        colorDesc = "Ay ışığı çok düşük olduğu için su altı karanlıktır. Balığın yemi fark etmesi için UV fenerle şarj edilmiş Glow (fosforlu) beyaz, pembe veya chartreuse kokulu silikonları 1–2 gr jig head ile yavaşça sunun.";
        tags = [
          { label: "Glow (Fosforlu)", cls: "lrf-badge--glow" },
          { label: "UV Beyaz", cls: "lrf-badge--uv-white" },
          { label: "UV Pembe", cls: "lrf-badge--uv-pink" },
          { label: "Chartreuse", cls: "lrf-badge--chartreuse" },
        ];
      } else if (illumination >= 70) {
        strategyBadge = "Parlak Ay Işığı • Koyu Siluet Öncelikli";
        colorTitle = "Koyu Siluet (Siyah / Mor) ve Şeffaf Simli";
        colorDesc = "Güçlü ay ışığı su yüzeyini aydınlatır; aşırı parlak glow yemler balığı ürkütebilir. Gökyüzüne karşı keskin siluet veren siyah, koyu mor veya doğal şeffaf gümüş simli silikonlara geçin.";
        tags = [
          { label: "Siyah Siluet", cls: "lrf-badge--black" },
          { label: "Koyu Mor", cls: "lrf-badge--purple" },
          { label: "Siyah/Mavi", cls: "lrf-badge--black-blue" },
          { label: "Şeffaf Simli", cls: "lrf-badge--transparent" },
        ];
      }

      if (moonDateEl) {
        moonDateEl.textContent = now.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
      }
      if (moonEmojiEl) moonEmojiEl.textContent = phaseEmoji;
      moonPhaseNameEl.textContent = phaseName;
      moonIllumEl.textContent = `Doluluk: %${illumination}`;
      if (moonStrategyBadgeEl) moonStrategyBadgeEl.textContent = strategyBadge;
      if (moonColorTitleEl) moonColorTitleEl.textContent = colorTitle;
      if (moonColorDescEl) moonColorDescEl.textContent = colorDesc;

      if (moonColorTagsEl) {
        moonColorTagsEl.replaceChildren();
        tags.forEach((tag) => {
          const span = document.createElement("span");
          span.className = `lrf-badge lrf-badge--xs ${tag.cls}`;
          span.textContent = tag.label;
          moonColorTagsEl.appendChild(span);
        });
      }
    }

    /* ── 2. CANLI MERA HAVA & DENİZ ANALİZİ (OPEN-METEO - KONUM VEYA ŞEHİR) ── */
    const fetchSpotBtn = document.getElementById("lrfFetchSpotBtn");
    const spotPickMapBtn = document.getElementById("lrfSpotPickMapBtn");
    const citySelectEl = document.getElementById("lrfCitySelect");
    const spotStatusEl = document.getElementById("lrfSpotStatus");
    const windSpeedEl = document.getElementById("lrfMetricWindSpeed");
    const windDirEl = document.getElementById("lrfMetricWindDir");
    const tempEl = document.getElementById("lrfMetricTemp");
    const waveEl = document.getElementById("lrfMetricWave");
    const adviceBadgeEl = document.getElementById("lrfAdviceBadge");
    const adviceTitleEl = document.getElementById("lrfAdviceTitle");
    const adviceTextEl = document.getElementById("lrfAdviceText");
    const scoreStripEl = document.getElementById("lrfConditionScoreStrip");
    const scoreValueEl = document.getElementById("lrfScoreValue");
    const scoreBadgeEl = document.getElementById("lrfScoreBadge");
    const scoreDescEl = document.getElementById("lrfScoreDesc");

    window.lrfLiveSpotConditions = { windSpeed: null, waveHeight: null, active: false };

    const computeLrfConditionScore = (windSpeed, waveHeight, pressureDiff, currentPressure, temp) => {
      let score = 96;

      // 1. Rüzgar Hızı (Sürekli eğri: 6–10 km/s LRF için altın aralık)
      if (typeof windSpeed === "number" && !Number.isNaN(windSpeed)) {
        if (windSpeed < 6) {
          // Aşırı çarşaf su: balık daha seçici olabilir (maks ~4.5 puan kırar)
          score -= (6 - windSpeed) * 0.75;
        } else if (windSpeed > 10) {
          // 10 km/s üstünde kademeli ve artan direnç (ip karnı & hissiyat kaybı)
          const excess = windSpeed - 10;
          score -= excess * 1.45 + Math.pow(Math.max(0, windSpeed - 18), 1.35) * 0.65;
        }
      }

      // 2. Dalga Yüksekliği (Sürekli eğri: 0.15–0.25 m ideal çırpıntı)
      if (typeof waveHeight === "number" && !Number.isNaN(waveHeight)) {
        if (waveHeight < 0.08) {
          score -= (0.08 - waveHeight) * 25;
        } else if (waveHeight > 0.25) {
          const waveExcess = waveHeight - 0.25;
          score -= waveExcess * 24 + Math.pow(Math.max(0, waveHeight - 0.7), 1.4) * 14;
        }
      }

      // 3. 6 Saatlik Barometrik Basınç Trendi (Sürekli ve kesintisiz eğri)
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

      // 4. Mutlak Basınç Dengesi (1010–1020 hPa ideal bant)
      if (typeof currentPressure === "number" && !Number.isNaN(currentPressure)) {
        if (currentPressure < 1006) {
          score -= Math.min(8, (1006 - currentPressure) * 0.7);
        } else if (currentPressure > 1024) {
          score -= Math.min(6, (currentPressure - 1024) * 0.5);
        }
      }

      // 5. Hava Sıcaklığı Konfor & Kıyı Aktivitesi Etkisi (14–26 °C ideal)
      if (typeof temp === "number" && !Number.isNaN(temp)) {
        if (temp < 10) {
          score -= Math.min(7, (10 - temp) * 0.55);
        } else if (temp > 30) {
          score -= Math.min(6, (temp - 30) * 0.7);
        }
      }

      return Math.max(8, Math.min(99, Math.round(score)));
    };

    const getCompassDirection = (deg) => {
      if (typeof deg !== "number" || Number.isNaN(deg)) return "--";
      const dirs = ["Kuzey (K)", "Kuzeydoğu (KD)", "Doğu (D)", "Güneydoğu (GD)", "Güney (G)", "Güneybatı (GB)", "Batı (B)", "Kuzeybatı (KB)"];
      const normalized = ((deg % 360) + 360) % 360;
      return dirs[Math.round(normalized / 45) % 8];
    };

    const buildLrfTackleAdvice = (windSpeed, waveHeight) => {
      const hasWindData = typeof windSpeed === "number" && !Number.isNaN(windSpeed);
      const hasWaveData = typeof waveHeight === "number" && !Number.isNaN(waveHeight);

      if (!hasWindData && !hasWaveData) {
        return {
          tone: "cyan",
          badge: "Veri Eksik • Manuel Kontrol Önerilir",
          badgeClass: "lrf-badge lrf-badge--cyan lrf-badge--sm",
          title: "Anlık Rüzgar ve Dalga Verisi Alınamadı",
          desc: "Bu koordinat için anlık rüzgar ve dalga verisi alınamadığından otomatik gramaj tavsiyesi üretilemedi. Kıyıdaki güncel rüzgarı gözlemleyerek alttaki Sahte Ağırlık Hesaplayıcısı üzerinden manuel seçim yapabilirsiniz.",
        };
      }

      const wind = hasWindData ? windSpeed : 0;
      const wave = hasWaveData ? waveHeight : 0;
      const waveNote = hasWaveData ? "" : " (Not: Bu koordinatta açık deniz dalga verisi alınamadığı için tavsiye yalnızca rüzgar hızına göre hesaplanmıştır.)";

      if (wind >= 34 || wave >= 1.6) {
        return {
          tone: "red",
          badge: "Fırtına / Çok Sert Hava • Açık Kıyıda LRF Önerilmez",
          badgeClass: "lrf-badge lrf-badge--red lrf-badge--sm",
          title: "Açık Kayalıklardan Uzak Durun • Yalnızca Tam Korunaklı Liman İçi",
          desc: "Bu rüzgar ve dalga şiddeti ultra hafif LRF disiplini ve kıyı güvenliği için risklidir. Açık kıyılarda avı erteleyin; yalnızca rüzgarı tamamen kesen sakin liman içlerinde 2–3 gr jig head veya 5–7 gr mikro jig ile kontrollü deneyin." + waveNote,
        };
      }

      if (wind >= 24 || wave >= 1.0) {
        return {
          tone: "red",
          badge: "Sert Rüzgar • Üst Sınır LRF / Korunaklı Mera",
          badgeClass: "lrf-badge lrf-badge--red lrf-badge--sm",
          title: "4–7 gr Mikro Metal Jig veya Korunaklı Koyda 2.5–3.5 gr Jig Head",
          desc: "Klasik 1–2 gr silikon sunumu rüzgarda ip balonu yapar ve hissiyat kaybolur. Rüzgarı arkaya alan korunaklı kıyılarda 2.5–3.5 gr jig head, açıkta ise 4–7 gr mikro metal jig, 0.18 mm florokarbon lider ve suya paralel düşük atış tercih edin." + waveNote,
        };
      }

      if (wind >= 14 || wave >= 0.5) {
        return {
          tone: "orange",
          badge: "Orta Rüzgar & Çalkantı • Aktif LRF Koşulu",
          badgeClass: "lrf-badge lrf-badge--orange lrf-badge--sm",
          title: "2.0–3.5 gr Jig Head (+ Silikon) veya 3–5 gr Mikro Jig",
          desc: "Kıyıdaki çalkantı oksijeni artırarak levrek, mırmır ve istavriti kıyıya yaklaştırır. Rüzgarı yarmak için 2.0–3.5 gr jig head (silikon dahil ~2.5–4.0 gr) veya 3–5 gr mikro metal jig kullanın; kamış ucunu suya yakın tutarak atış sonrası boşluğu hızlı alın." + waveNote,
        };
      }

      if (wind >= 7 || wave >= 0.25) {
        return {
          tone: "teal",
          badge: "İdeal LRF Koşulu • Altın Denge",
          badgeClass: "lrf-badge lrf-badge--teal lrf-badge--sm",
          title: "1.2–2.2 gr Jig Head + 4–5 cm Kokulu Silikon",
          desc: "Hafif meltem ve düşük dalga LRF için en verimli dengedir. PE #0.2–#0.4 ip, 0.14–0.16 mm florokarbon lider ve 1.2–2.2 gr Round veya Dart Head (silikon dahil ~1.6–2.6 gr) ile orta su ve dip taramasında yüksek hassasiyet elde edersiniz." + waveNote,
        };
      }

      return {
        tone: "cyan",
        badge: "Sakin Deniz • Ultra Hafif Finesse",
        badgeClass: "lrf-badge lrf-badge--cyan lrf-badge--sm",
        title: "0.6–1.3 gr Mikro Jig Head + İnce Silikon",
        desc: "Deniz çarşaf gibi sakin. Balıklar sesi ve kalın takımı kolayca fark eder; 0.12–0.14 mm ince florokarbon lider, 0.6–1.3 gr ultra hafif jig head (silikon dahil ~1.0–1.7 gr) ve yumuşak atışla sessiz sunum yapın." + waveNote,
      };
    };

    let activeSpotController = null;
    let spotRequestSeq = 0;

    const resetSpotMetricsToNeutral = () => {
      if (windSpeedEl) windSpeedEl.textContent = "-- km/s";
      if (windDirEl) windDirEl.textContent = "--";
      if (tempEl) tempEl.textContent = "-- °C";
      if (waveEl) waveEl.textContent = "-- m";
      if (scoreStripEl) {
        scoreStripEl.classList.remove("lrf-score-strip--high", "lrf-score-strip--mid", "lrf-score-strip--low");
        scoreStripEl.classList.add("lrf-score-strip--neutral");
      }
      if (scoreValueEl) scoreValueEl.textContent = "--%";
      if (scoreBadgeEl) {
        scoreBadgeEl.className = "lrf-badge lrf-badge--cyan lrf-badge--sm";
        scoreBadgeEl.textContent = "Veri Alınamadı";
      }
      if (scoreDescEl) {
        scoreDescEl.textContent = "Bağlantı kurulamadığı için güncel LRF saha koşul skoru hesaplanamadı.";
      }
      const pStrip = document.getElementById("lrfPressureStrip");
      const pVal = document.getElementById("lrfMetricPressure");
      const pBadge = document.getElementById("lrfPressureBadge");
      const pDesc = document.getElementById("lrfPressureDesc");
      const pIcon = document.getElementById("lrfPressureIconWrap");
      if (pStrip) {
        pStrip.classList.remove("lrf-pressure-strip--falling", "lrf-pressure-strip--rising", "lrf-pressure-strip--stable", "lrf-pressure-strip--storm");
        pStrip.classList.add("lrf-pressure-strip--neutral");
      }
      if (pVal) pVal.textContent = "-- hPa";
      if (pBadge) {
        pBadge.className = "lrf-badge lrf-badge--cyan lrf-badge--sm";
        pBadge.textContent = "Veri Alınamadı";
      }
      if (pDesc) pDesc.textContent = "Bağlantı kurulamadığı için atmosfer basıncı trendi alınamadı.";
      if (pIcon) {
        pIcon.innerHTML = '<i data-lucide="gauge"></i>';
        if (window.lucide && typeof window.lucide.createIcons === "function") {
          window.lucide.createIcons({ root: pIcon });
        }
      }
      const adviceBoxEl = document.getElementById("lrfSpotAdvice");
      if (adviceBoxEl) {
        adviceBoxEl.classList.remove("lrf-tool-advice--cyan", "lrf-tool-advice--teal", "lrf-tool-advice--orange", "lrf-tool-advice--red");
      }
      if (adviceBadgeEl) {
        adviceBadgeEl.className = "lrf-badge lrf-badge--cyan lrf-badge--sm";
        adviceBadgeEl.textContent = "Bağlantı Hatası";
      }
      if (adviceTitleEl) adviceTitleEl.textContent = "Canlı Mera Verileri Alınamadı";
      if (adviceTextEl) adviceTextEl.textContent = "İnternet bağlantınızı kontrol edip farklı bir kıyı şehri seçebilir veya yeniden deneyebilirsiniz.";
      const jumpLink = document.getElementById("lrfSyncJumpLink");
      if (jumpLink) jumpLink.hidden = true;
    };

    const fetchSpotAnalysis = async (lat, lon, label) => {
      if (!spotStatusEl) return false;

      if (activeSpotController) {
        activeSpotController.abort();
      }
      const currentSeq = ++spotRequestSeq;
      let timedOut = false;

      if (fetchSpotBtn) fetchSpotBtn.disabled = true;
      if (spotPickMapBtn) spotPickMapBtn.disabled = true;
      if (citySelectEl) citySelectEl.disabled = true;
      spotStatusEl.classList.remove("lrf-tool-status--error");
      spotStatusEl.textContent = `${label} için Open-Meteo hava ve deniz verileri çekiliyor...`;

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,wind_direction_10m,pressure_msl&hourly=pressure_msl&past_days=1&forecast_days=1&wind_speed_unit=kmh&timezone=auto`;
      const marineUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&current=wave_height,sea_surface_temperature,ocean_current_velocity&timezone=auto`;

      const fetchController = typeof AbortController !== "undefined" ? new AbortController() : null;
      activeSpotController = fetchController;
      const fetchTimeoutId = fetchController
        ? window.setTimeout(() => {
            timedOut = true;
            fetchController.abort();
          }, 12000)
        : null;

      try {
        const fetchOpts = fetchController ? { signal: fetchController.signal } : {};
        const [weatherRes, marineRes] = await Promise.all([fetch(weatherUrl, fetchOpts), fetch(marineUrl, fetchOpts).catch(() => null)]);

        if (currentSeq !== spotRequestSeq) return false;

        if (!weatherRes.ok) {
          throw new Error("Hava durumu servisine ulaşılamadı.");
        }

        const weatherData = await weatherRes.json();
        const marineData = marineRes && marineRes.ok ? await marineRes.json() : null;

        if (currentSeq !== spotRequestSeq) return false;

        const currentWeather = weatherData && weatherData.current ? weatherData.current : null;
        if (!currentWeather) {
          throw new Error("Anlık meteoroloji verisi alınamadı.");
        }

        const parseOptionalNum = (val) => (val !== null && val !== undefined && val !== "" ? Number(val) : null);
        const windSpeed = currentWeather.wind_speed_10m !== null && currentWeather.wind_speed_10m !== undefined && currentWeather.wind_speed_10m !== "" ? Number(currentWeather.wind_speed_10m) : Number.NaN;
        const windDir = currentWeather.wind_direction_10m !== null && currentWeather.wind_direction_10m !== undefined && currentWeather.wind_direction_10m !== "" ? Number(currentWeather.wind_direction_10m) : Number.NaN;
        const temp = currentWeather.temperature_2m !== null && currentWeather.temperature_2m !== undefined && currentWeather.temperature_2m !== "" ? Number(currentWeather.temperature_2m) : Number.NaN;
        const rawWave = marineData && marineData.current ? marineData.current.wave_height : null;
        const waveHeight = parseOptionalNum(rawWave);
        const rawSeaTemp = marineData && marineData.current ? marineData.current.sea_surface_temperature : null;
        const seaTemp = parseOptionalNum(rawSeaTemp);
        const rawCurrent = marineData && marineData.current ? marineData.current.ocean_current_velocity : null;
        const currentVelocity = parseOptionalNum(rawCurrent);

        if (windSpeedEl) windSpeedEl.textContent = !Number.isNaN(windSpeed) ? `${windSpeed.toFixed(1)} km/s` : "--";
        if (windDirEl) windDirEl.textContent = !Number.isNaN(windDir) ? `${getCompassDirection(windDir)} (${Math.round(windDir)}°)` : "--";
        if (tempEl) {
          const airTxt = !Number.isNaN(temp) ? `${temp.toFixed(1)} °C` : "--";
          const seaTxt = seaTemp !== null && !Number.isNaN(seaTemp) ? ` • Su ${seaTemp.toFixed(1)} °C` : "";
          tempEl.textContent = `${airTxt}${seaTxt}`;
        }
        if (waveEl) waveEl.textContent = waveHeight !== null && !Number.isNaN(waveHeight) ? `${waveHeight.toFixed(2)} m` : "Kıyı dışı / Veri yok";

        const pressureStripEl = document.getElementById("lrfPressureStrip");
        const pressureValEl = document.getElementById("lrfMetricPressure");
        const pressureBadgeEl = document.getElementById("lrfPressureBadge");
        const pressureDescEl = document.getElementById("lrfPressureDesc");
        const pressureIconWrap = document.getElementById("lrfPressureIconWrap");

        const currentPressure = currentWeather.pressure_msl != null ? Number(currentWeather.pressure_msl) : Number.NaN;
        let pressureDiff = null;

        if (!Number.isNaN(currentPressure) && weatherData.hourly && Array.isArray(weatherData.hourly.time) && Array.isArray(weatherData.hourly.pressure_msl)) {
          const curHourPrefix = String(currentWeather.time || "").slice(0, 13);
          const curIdx = curHourPrefix ? weatherData.hourly.time.findIndex((t) => String(t).startsWith(curHourPrefix)) : -1;
          if (curIdx !== -1) {
            const prevIdx = Math.max(0, curIdx - 6);
            const rawPrev = weatherData.hourly.pressure_msl[prevIdx];
            const prevVal = rawPrev !== null && rawPrev !== undefined && rawPrev !== "" ? Number(rawPrev) : Number.NaN;
            if (!Number.isNaN(prevVal)) {
              pressureDiff = currentPressure - prevVal;
            }
          }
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
          windDir: !Number.isNaN(windDir) ? windDir : null,
          waveHeight: hasWave ? waveHeight : null,
          seaTemp: seaTemp !== null && !Number.isNaN(seaTemp) ? seaTemp : null,
          currentVelocity: currentVelocity !== null && !Number.isNaN(currentVelocity) ? currentVelocity : null,
          active: true,
        };

        const condScore = computeLrfConditionScore(windSpeed, hasWave ? waveHeight : null, pressureDiff, currentPressure, temp);
        if (scoreStripEl && scoreValueEl) {
          scoreStripEl.classList.remove("lrf-score-strip--neutral", "lrf-score-strip--high", "lrf-score-strip--mid", "lrf-score-strip--low");
          scoreValueEl.textContent = `%${condScore}`;

          // Puanı gerçekten düşüren etkenleri dinamik tespit et (çelişkiyi önler)
          const issues = [];
          if (!Number.isNaN(windSpeed)) {
            if (windSpeed >= 24) issues.push(`sert rüzgar (${windSpeed.toFixed(1)} km/s)`);
            else if (windSpeed >= 14) issues.push(`orta-kuvvetli rüzgar (${windSpeed.toFixed(1)} km/s)`);
          }
          if (hasWave) {
            if (waveHeight >= 0.9) issues.push(`yüksek dalga (${waveHeight.toFixed(2)} m)`);
            else if (waveHeight >= 0.45) issues.push(`dalgalı deniz (${waveHeight.toFixed(2)} m)`);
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
          const capFirst = (str) => (str ? str.charAt(0).toUpperCase() + str.slice(1) : "");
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
              scoreDescEl.textContent = issueText
                ? `${capFirst(issueText)} LRF hassasiyetini ciddi düşürür; rüzgarı kesen korunaklı koy veya liman içlerini tercih edin.`
                : "Mevcut saha koşulları LRF hassasiyetini ciddi düşürür; rüzgarı kesen korunaklı koy veya liman içlerini tercih edin.";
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

        const advice = buildLrfTackleAdvice(windSpeed, hasWave ? waveHeight : null);
        const adviceBoxEl = document.getElementById("lrfSpotAdvice");
        if (adviceBoxEl) {
          adviceBoxEl.classList.remove("lrf-tool-advice--cyan", "lrf-tool-advice--teal", "lrf-tool-advice--orange", "lrf-tool-advice--red");
          if (advice.tone) adviceBoxEl.classList.add(`lrf-tool-advice--${advice.tone}`);
        }
        if (adviceBadgeEl) {
          adviceBadgeEl.className = advice.badgeClass;
          adviceBadgeEl.textContent = advice.badge;
        }
        if (adviceTitleEl) adviceTitleEl.textContent = advice.title;
        if (adviceTextEl) adviceTextEl.textContent = advice.desc;

        const updatedTime = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
        spotStatusEl.textContent = `${label} analizi güncellendi (${updatedTime})`;

        const jumpLink = document.getElementById("lrfSyncJumpLink");
        if (jumpLink) jumpLink.hidden = false;
        if (typeof window.lrfSyncCalculatorsFromSpot === "function") {
          window.lrfSyncCalculatorsFromSpot(Number(lat), Number(lon), label, window.lrfLiveSpotConditions);
        }
        return true;
      } catch (err) {
        if (currentSeq !== spotRequestSeq) return false;
        window.lrfLiveSpotConditions = { windSpeed: null, waveHeight: null, active: false };
        window.lrfUseLiveWindForSink = false;
        resetSpotMetricsToNeutral();
        spotStatusEl.textContent =
          timedOut || (err && err.name === "AbortError")
            ? "Hava/deniz servisi zaman aşımına uğradı. Lütfen birkaç saniye sonra tekrar deneyin."
            : "Veriler çekilirken bir bağlantı sorunu oluştu. Lütfen internetinizi kontrol edip tekrar deneyin.";
        spotStatusEl.classList.add("lrf-tool-status--error");
        return false;
      } finally {
        if (fetchTimeoutId) window.clearTimeout(fetchTimeoutId);
        if (activeSpotController === fetchController) {
          activeSpotController = null;
        }
        if (currentSeq === spotRequestSeq) {
          if (fetchSpotBtn) fetchSpotBtn.disabled = false;
          if (spotPickMapBtn) spotPickMapBtn.disabled = false;
          if (citySelectEl) citySelectEl.disabled = false;
        }
      }
    };

    window.lrfFetchSpotAnalysis = fetchSpotAnalysis;

    if (fetchSpotBtn && spotStatusEl) {
      fetchSpotBtn.addEventListener("click", () => {
        if (!("geolocation" in navigator)) {
          spotStatusEl.textContent = "Tarayıcınız konum özelliğini desteklemiyor. Listeden bir kıyı şehri seçebilirsiniz.";
          spotStatusEl.classList.add("lrf-tool-status--error");
          return;
        }

        if (citySelectEl) {
          citySelectEl.value = "";
          citySelectEl.disabled = true;
        }
        fetchSpotBtn.disabled = true;
        if (spotPickMapBtn) spotPickMapBtn.disabled = true;
        spotStatusEl.classList.remove("lrf-tool-status--error");
        spotStatusEl.textContent = "Konum izni bekleniyor...";

        navigator.geolocation.getCurrentPosition(
          (position) => {
            const lat = position.coords.latitude.toFixed(4);
            const lon = position.coords.longitude.toFixed(4);
            fetchSpotAnalysis(lat, lon, `Konumunuz (${lat}, ${lon})`);
          },
          (error) => {
            fetchSpotBtn.disabled = false;
            if (spotPickMapBtn) spotPickMapBtn.disabled = false;
            if (citySelectEl) citySelectEl.disabled = false;
            spotStatusEl.classList.add("lrf-tool-status--error");
            if (error.code === error.PERMISSION_DENIED) {
              spotStatusEl.textContent = "Konum izni reddedildi. Şehir listesinden bir kıyı şehri seçerek konumsuz analiz alabilirsiniz.";
            } else {
              spotStatusEl.textContent = "Konumunuz alınamadı. Şehir listesinden bir kıyı şehri seçebilirsiniz.";
            }
          },
          { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
        );
      });
    }

    if (citySelectEl) {
      citySelectEl.addEventListener("change", () => {
        const val = citySelectEl.value;
        if (!val) return;
        const [lat, lon] = val.split(",");
        const cityLabel = citySelectEl.options[citySelectEl.selectedIndex].text;
        if (lat && lon) {
          fetchSpotAnalysis(lat, lon, cityLabel);
        }
      });
    }

    /* ── 3. MERAYA ÇIKMADAN ÖNCE ÇANTA KONTROL LİSTESİ (LOCALSTORAGE) ── */
    const checklistEl = document.getElementById("lrfBagChecklist");
    const checklistCountEl = document.getElementById("lrfChecklistCount");
    const checklistResetBtn = document.getElementById("lrfChecklistReset");
    const STORAGE_KEY = "lrf_bag_checklist_v1";

    if (checklistEl) {
      const checkboxes = Array.from(checklistEl.querySelectorAll(".lrf-checklist__input"));

      const loadSavedChecklist = () => {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return {};
          const parsed = JSON.parse(raw);
          return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
        } catch {
          return {};
        }
      };

      const saveChecklist = (stateObj) => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(stateObj));
        } catch {
          // Depolama kısıtlamasında sessizce devam et
        }
      };

      const syncChecklistUI = (shouldPersist = true) => {
        let checkedCount = 0;
        const stateObj = {};

        checkboxes.forEach((box) => {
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

        if (checklistCountEl) {
          checklistCountEl.textContent = `${checkedCount} / ${checkboxes.length} Hazır`;
        }
        if (shouldPersist) {
          saveChecklist(stateObj);
        }
      };

      const savedState = loadSavedChecklist();
      checkboxes.forEach((box) => {
        const key = box.getAttribute("data-check-id");
        if (key && savedState[key]) {
          box.checked = true;
        }
        box.addEventListener("change", () => syncChecklistUI(true));
      });
      syncChecklistUI(false);

      if (checklistResetBtn) {
        checklistResetBtn.addEventListener("click", () => {
          checkboxes.forEach((box) => {
            box.checked = false;
          });
          syncChecklistUI();
        });
      }
    }
  })();

  /* ==========================================================================
   💬 LRF AKADEMİ: 100 PAGESPEED LAZY LOAD GISCUS YORUM MOTORU
   ========================================================================== */
  (() => {
    const giscusContainer = document.querySelector(".lrf-giscus-wrapper .giscus");
    if (!giscusContainer) return;

    let isGiscusLoaded = false;

    const loadGiscusEngine = () => {
      if (isGiscusLoaded) return;
      isGiscusLoaded = true;

      const script = document.createElement("script");
      script.src = "https://giscus.app/client.js";
      script.setAttribute("data-repo", "volkanpekduru/lrfrehberi");
      script.setAttribute("data-repo-id", "R_kgDOV0rBYA");
      script.setAttribute("data-category", "Announcements");
      script.setAttribute("data-category-id", "DIC_kwDOV0rBYM4DLjK3");
      script.setAttribute("data-mapping", "pathname");
      script.setAttribute("data-strict", "1");
      script.setAttribute("data-reactions-enabled", "1");
      script.setAttribute("data-emit-metadata", "0");
      script.setAttribute("data-input-position", "top");
      script.setAttribute("data-theme", "light");
      script.setAttribute("data-lang", "tr");
      script.setAttribute("crossorigin", "anonymous");
      script.async = true;

      giscusContainer.appendChild(script);
    };

    if ("IntersectionObserver" in window) {
      const giscusObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              loadGiscusEngine();
              observer.disconnect();
            }
          });
        },
        { rootMargin: "350px 0px" },
      );
      giscusObserver.observe(giscusContainer);
    } else {
      loadGiscusEngine();
    }
  })();

  /* ==========================================================================
   🎬 PRATİK BİLGİLER: 3 AŞAMALI SİNEMATİK FİNAL & SIFIR KB WEB AUDIO AMBİYANSI
   ========================================================================== */
  (() => {
    const closingSection = document.getElementById("lrfClosingStage");
    if (!closingSection) return;

    const ambientBtn = document.getElementById("lrfAmbientToggle");
    const replayBtn = document.getElementById("lrfClosingReplay");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    /* ── 1. 3 AŞAMALI SİNEMATİK ZAMAN ÇİZELGESİ (0s → 10.5s → 11.7s+) ── */
    const STAGE_TIMINGS = Object.freeze({
      letterboxStartMs: 10500,
      finaleStartMs: 11700,
    });

    let sceneTimers = [];
    let hasPlayedOnScroll = false;

    const clearSceneTimers = () => {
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

      window.requestAnimationFrame(() => {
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
          threshold: 0.35,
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
      let isTransitioning = false;
      let suspendTimer = null;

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
        if (isTransitioning) return isPlaying;
        isTransitioning = true;
        try {
          if (!ensureGraph()) return false;
          if (suspendTimer) {
            window.clearTimeout(suspendTimer);
            suspendTimer = null;
          }

          if (audioCtx.state === "suspended") {
            await audioCtx.resume();
          }

          const now = audioCtx.currentTime;
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
          masterGain.gain.linearRampToValueAtTime(TARGET_VOLUME, now + FADE_IN_SEC);

          isPlaying = true;
          return true;
        } finally {
          isTransitioning = false;
        }
      };

      const stop = (immediate = false) => {
        if (!audioCtx || !masterGain) {
          isPlaying = false;
          return;
        }

        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        isPlaying = false;
        if (suspendTimer) {
          window.clearTimeout(suspendTimer);
          suspendTimer = null;
        }

        if (immediate) {
          masterGain.gain.setValueAtTime(0.0001, now);
          if (audioCtx.state === "running") {
            audioCtx.suspend().catch(() => {});
          }
          return;
        }

        masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
        masterGain.gain.linearRampToValueAtTime(0.0001, now + FADE_OUT_SEC);

        suspendTimer = window.setTimeout(
          () => {
            if (!isPlaying && audioCtx && audioCtx.state === "running") {
              audioCtx.suspend().catch(() => {});
            }
          },
          Math.round(FADE_OUT_SEC * 1000) + 80,
        );
      };

      return {
        isPlaying: () => isPlaying,
        toggle: async () => {
          if (isTransitioning) return isPlaying;
          if (isPlaying) {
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
      ambientBtn.addEventListener("click", async () => {
        try {
          const active = await waveEngine.toggle();
          syncAmbientButtonUI(active);
        } catch {
          syncAmbientButtonUI(false);
        }
      });
    }

    window.addEventListener("pagehide", () => {
      if (waveEngine.isPlaying()) {
        waveEngine.stop(true);
        syncAmbientButtonUI(false);
      }
    });
  })();

  /* ==========================================================================
   ⬆️ TÜM SAYFALAR: YUKARI ÇIK (BACK-TO-TOP) OK BUTONU MOTORU
   ========================================================================== */
  (() => {
    if (document.querySelector(".lrf-back-to-top")) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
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
   📍 PRATİK BİLGİLER: GERÇEK HARİTA (ON-DEMAND LEAFLET V3) & HESAPLAYICILAR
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
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    };

    const saveSpots = (spots) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(spots));
      } catch {
        setStatus("Tarayıcı depolama alanına yazılamadı.", true);
      }
    };

    const loadExternalCss = (href, timeoutMs = 10000) =>
      new Promise((resolve, reject) => {
        const existingLoaded = document.querySelector('link[data-lrf-leaflet="css"][data-lrf-loaded="true"]');
        if (existingLoaded) {
          resolve();
          return;
        }
        document.querySelectorAll('link[data-lrf-leaflet="css"]:not([data-lrf-loaded="true"])').forEach((el) => el.remove());

        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.setAttribute("data-lrf-leaflet", "css");

        let settled = false;
        const timer = window.setTimeout(() => {
          if (settled) return;
          settled = true;
          link.remove();
          reject(new Error("CSS zaman aşımı: " + href));
        }, timeoutMs);

        link.onload = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          link.setAttribute("data-lrf-loaded", "true");
          resolve();
        };
        link.onerror = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          link.remove();
          reject(new Error("CSS yüklenemedi: " + href));
        };
        document.head.appendChild(link);
      });

    const loadExternalScript = (src, timeoutMs = 10000) =>
      new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = src;
        s.async = true;

        let settled = false;
        const timer = window.setTimeout(() => {
          if (settled) return;
          settled = true;
          s.remove();
          reject(new Error("Script zaman aşımı: " + src));
        }, timeoutMs);

        s.onload = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          resolve();
        };
        s.onerror = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          s.remove();
          reject(new Error("Script yüklenemedi: " + src));
        };
        document.head.appendChild(s);
      });

    const ensureLeafletLoaded = () => {
      if (window.L && typeof window.L.map === "function" && document.querySelector('link[data-lrf-leaflet="css"][data-lrf-loaded="true"]')) {
        return Promise.resolve(window.L);
      }
      if (leafletLoadPromise) return leafletLoadPromise;

      leafletLoadPromise = (async () => {
        try {
          try {
            await loadExternalCss("https://unpkg.com/leaflet@1.9.4/dist/leaflet.css");
          } catch {
            await loadExternalCss("https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css");
          }
          try {
            await loadExternalScript("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js");
          } catch {
            await loadExternalScript("https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js");
          }
          if (!window.L) throw new Error("Leaflet başlatılamadı.");
          return window.L;
        } catch (err) {
          leafletLoadPromise = null;
          throw err;
        }
      })();

      return leafletLoadPromise;
    };

    window.lrfEnsureLeafletLoaded = ensureLeafletLoaded;

    const normalizeCoords = (lat, lon) => {
      let nLat = Number(lat);
      let nLon = Number(lon);
      if (Number.isNaN(nLat) || Number.isNaN(nLon)) return null;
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
        loadMapBtn.textContent = "Harita Yükleniyor...";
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
        });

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
          className: "lrf-leaflet-pin-icon",
          html: "📍",
          iconSize: [32, 32],
          iconAnchor: [16, 30],
        });

        activeMarker = L.marker([startNorm.lat, startNorm.lon], { icon: activeIcon, draggable: true, zIndexOffset: 200 }).addTo(mapInstance);

        activeMarker.on("dragend", () => {
          const pos = activeMarker.getLatLng().wrap();
          updateActiveCoordsUI(pos.lat, pos.lng, false);
          setStatus("Pin yeni konuma taşındı. Mera adını ve notunu yazıp kaydedebilirsin.");
        });

        mapInstance.on("click", (e) => {
          const pos = e.latlng.wrap();
          updateActiveCoordsUI(pos.lat, pos.lng, false);
          setStatus("Tıkladığın nokta tam olarak işaretlendi. İstersen pini sürükleyip kaydedebilirsin.");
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
        if (loadMapBtn) {
          loadMapBtn.disabled = false;
          loadMapBtn.textContent = "Tekrar Dene";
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

    const renderSpots = () => {
      if (!listEl) return;
      const spots = loadSpots();
      listEl.replaceChildren();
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
        const normSpot = normalizeCoords(spot && spot.lat, spot && spot.lon);
        if (!normSpot) return;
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
        meta.textContent = `${normSpot.lat.toFixed(5)}, ${normSpot.lon.toFixed(5)}${spot.fish ? " • " + spot.fish : ""}`;

        const note = document.createElement("p");
        note.className = "lrf-saved-spot-card__note";
        note.textContent = spot.note || "Not eklenmedi.";

        const actions = document.createElement("div");
        actions.className = "lrf-saved-spot-card__actions";

        const centerSpotCleanly = async (openSavedPopup = false, focusAfter = null) => {
          const isFirstLoad = !mapInstance;
          const map = await initRealMap(spot.lat, spot.lon, 16, !openSavedPopup);
          if (!map) return;

          if (leafletMount) {
            leafletMount.scrollIntoView({ behavior: "smooth", block: "center" });
          }

          window.setTimeout(
            () => {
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
        mapLink.href = `https://www.google.com/maps?q=${encodeURIComponent(normSpot.lat.toFixed(5) + "," + normSpot.lon.toFixed(5))}`;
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
              delBtn.removeAttribute("data-confirm");
              delBtn.textContent = "Sil";
            }, 3500);
            return;
          }
          if (delConfirmTimer) window.clearTimeout(delConfirmTimer);
          const updated = loadSpots().filter((s) => s.id !== spot.id);
          saveSpots(updated);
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
          if (typeof window.lrfFetchSpotAnalysis === "function") {
            window.lrfFetchSpotAnalysis(Number(spot.lat).toFixed(4), Number(spot.lon).toFixed(4), spot.name);
          } else if (typeof window.lrfSyncCalculatorsFromSpot === "function") {
            window.lrfSyncCalculatorsFromSpot(Number(spot.lat), Number(spot.lon), spot.name, null);
          }
          const calcSection = document.getElementById("hizli-hesaplayicilar");
          if (calcSection) calcSection.scrollIntoView({ behavior: "smooth", block: "start" });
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
      regionPreset.addEventListener("change", () => {
        if (!regionPreset.value) return;
        const [latStr, lonStr] = regionPreset.value.split(",");
        const lat = Number(latStr);
        const lon = Number(lonStr);
        if (Number.isNaN(lat) || Number.isNaN(lon)) return;
        const selectedOption = regionPreset.options[regionPreset.selectedIndex];
        const label = selectedOption ? selectedOption.textContent : "Seçili kıyı";
        initRealMap(lat, lon, 12);
        setStatus(`${label} bölgesine odaklanıldı.`);
      });
    }

    if (gpsBtn) {
      gpsBtn.addEventListener("click", async () => {
        if (!window.isSecureContext && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
          setStatus("Tarayıcı güvenliği gereği GPS konumu yalnızca HTTPS (canlı site) veya localhost üzerinden çalışır; yerel dosyada (file://) tarayıcı konumu engeller.", true);
          return;
        }

        gpsBtn.disabled = true;
        setStatus("Tarayıcıdan mevcut konumunuz alınıyor...");

        try {
          const pos = await getBrowserLocationWithFallback();
          const { latitude, longitude, accuracy } = pos.coords;
          const map = await initRealMap(latitude, longitude, 16);
          updateActiveCoordsUI(latitude, longitude, true, 16);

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
          }

          const accText = accuracy ? ` (±${Math.round(accuracy)} m)` : "";
          setStatus(`Mevcut konumunuz haritaya pinlendi${accText}. Mera adını yazıp hemen kaydedebilirsiniz.`);
        } catch (err) {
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
      const syncManualCoords = () => updateActiveCoordsUI(latInput.value, lonInput.value, true);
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
          id: editId || String(Date.now()),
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

        saveSpots(spots);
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
        const blob = new Blob([data], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "lrfrehberi-meralarim-yedek.json";
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        setStatus(`${spots.length} mera yedeği JSON olarak indirildi.`);
      });
    }

    if (importInput) {
      importInput.addEventListener("change", () => {
        const file = importInput.files && importInput.files[0];
        if (!file) return;
        if (file.size > 2 * 1024 * 1024) {
          setStatus("Yedek dosyası çok büyük (en fazla 2 MB desteklenir).", true);
          importInput.value = "";
          return;
        }
        const reader = new FileReader();
        reader.onerror = () => {
          setStatus("Yedek dosyası okunamadı. Lütfen dosyayı kontrol edip tekrar deneyin.", true);
          importInput.value = "";
        };
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (!Array.isArray(parsed)) {
              setStatus("Yedek dosyası geçerli bir mera listesi formatında değil.", true);
              importInput.value = "";
              return;
            }
            const isValidCoordVal = (v) => v !== null && v !== undefined && String(v).trim() !== "" && Number.isFinite(Number(v));
            const valid = parsed.filter((s) => s && String(s.name || "").trim() && isValidCoordVal(s.lat) && isValidCoordVal(s.lon));
            if (!valid.length) {
              setStatus("Yedek dosyasında geçerli mera kaydı bulunamadı.", true);
              importInput.value = "";
              return;
            }
            const existing = loadSpots();
            const seenKeys = new Set(existing.map((s) => `${String(s.name).trim().toLowerCase()}|${Number(s.lat).toFixed(4)}|${Number(s.lon).toFixed(4)}`));
            const seenIds = new Set(existing.map((s) => String(s.id)));
            let addedCount = 0;
            const merged = [...existing];
            valid.forEach((s) => {
              const norm = normalizeCoords(s.lat, s.lon);
              if (!norm) return;
              const key = `${String(s.name).trim().toLowerCase()}|${norm.lat.toFixed(4)}|${norm.lon.toFixed(4)}`;
              if (!seenKeys.has(key)) {
                seenKeys.add(key);
                let nextId = s.id ? String(s.id) : `${Date.now()}_${addedCount}`;
                if (seenIds.has(nextId)) {
                  nextId = `${Date.now()}_${addedCount}_${Math.random().toString(36).slice(2, 6)}`;
                }
                seenIds.add(nextId);
                merged.push({
                  id: nextId,
                  name: String(s.name).trim(),
                  fish: s.fish ? String(s.fish).trim() : "",
                  lat: Number(norm.lat.toFixed(5)),
                  lon: Number(norm.lon.toFixed(5)),
                  note: s.note ? String(s.note).trim() : "",
                });
                addedCount += 1;
              }
            });
            saveSpots(merged);
            renderSpots();
            resetFormMode();
            setStatus(addedCount > 0 ? `${addedCount} yeni mera mevcut listenle birleştirilerek yüklendi (Toplam ${merged.length} mera).` : "Yedekteki tüm meralar zaten listende mevcut.");
          } catch {
            setStatus("Geçersiz JSON yedek dosyası.", true);
          }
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

    const RIG_TABLE = {
      0.2: { baseLeader: 0.14, clip: "#000 (2–3 kg)", knot: "Albright / Mahin Düğümü", drag: "0.5 – 0.7 kg" },
      0.3: { baseLeader: 0.16, clip: "#00 (3–5 kg)", knot: "FG veya Albright Düğümü", drag: "0.8 – 1.1 kg" },
      0.4: { baseLeader: 0.18, clip: "#00 – #0 (4–6 kg)", knot: "FG Düğümü", drag: "1.1 – 1.4 kg" },
      0.6: { baseLeader: 0.22, clip: "#0 (6–8 kg)", knot: "FG Düğümü", drag: "1.5 – 2.0 kg" },
      0.8: { baseLeader: 0.25, clip: "#0 – #1 (8–10 kg)", knot: "FG Düğümü", drag: "2.0 – 2.6 kg" },
    };

    const LEADER_LENGTH_TABLE = {
      finesse: "60 – 80 cm",
      balanced: "75 – 95 cm",
      rocky: "95 – 120 cm",
    };

    const updateRigCalc = () => {
      if (!peSelect || !terrainSelect) return;
      const cfg = RIG_TABLE[peSelect.value] || RIG_TABLE["0.3"];
      const offset = terrainSelect.value === "finesse" ? -0.02 : terrainSelect.value === "rocky" ? 0.02 : 0;
      let rawMin = Math.max(0.12, cfg.baseLeader + offset);
      let rawMax = Math.max(0.14, cfg.baseLeader + offset + 0.02);
      if (peSelect.value === "0.2" && terrainSelect.value === "rocky") {
        // PE #0.2 ana ip çekerini aşmamak için lider tavanını 0.15–0.16 mm ile sınırla
        rawMin = 0.15;
        rawMax = 0.16;
      }
      const lMin = rawMin.toFixed(2);
      const lMax = rawMax.toFixed(2);
      if (resLeader) resLeader.textContent = `${lMin} mm – ${lMax} mm`;
      if (resLeaderLen) resLeaderLen.textContent = LEADER_LENGTH_TABLE[terrainSelect.value] || LEADER_LENGTH_TABLE.balanced;
      if (resClip) resClip.textContent = cfg.clip;
      if (resKnot) resKnot.textContent = cfg.knot;
      if (resDrag) resDrag.textContent = cfg.drag;
    };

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
    const resColor = document.getElementById("lrfResColor");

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
        color: "Pembe, Beyaz-Simli, UV Şeffaf",
      },
      iskorpit: {
        siliconeWeight: 0.7,
        minTotal: 1.8,
        maxTotal: 5.0,
        lure: "Stand-up / Round Jig Head + 5–7 cm Kerevit/Kurt",
        action: "Dip Zıplatma (Bottom Bouncing) & Bekleme",
        color: "Turuncu, Kırmızı, Glow Yeşil",
      },
      eskina: {
        siliconeWeight: 0.6,
        minTotal: 1.6,
        maxTotal: 4.6,
        lure: "Round / Cheburashka + 5–6 cm Kokulu Kurt/Karides",
        action: "Çok Yavaş Dip Sürtme & Deadstick",
        color: "Koyu Mor, Kahverengi, Glow Pembe",
      },
      mirmir: {
        siliconeWeight: 0.4,
        minTotal: 1.4,
        maxTotal: 4.0,
        lure: "Round / Carolina Rig + 4–5 cm İnce Kurt Silikon",
        action: "Kum Zeminde Yavaş Sürtme & Kısa Titretme",
        color: "Doğal Kum, Kırmızı, Pembe",
      },
      levrek: {
        siliconeWeight: 0,
        sinkType: "hard",
        minTotal: 2.5,
        maxTotal: 8.0,
        lure: "Sinking Minnow (5–7 cm) veya Dart Jig Head + Shad",
        action: "Twitching / Darting veya Su Üstü WTD",
        color: "Doğal Sardalya, İnci Beyazı, Limon",
      },
      lufer: {
        siliconeWeight: 0,
        sinkType: "metal",
        minTotal: 4.0,
        maxTotal: 9.0,
        lure: "Mikro Metal Jig veya Hızlı Batan Minnow",
        action: "Hızlı Sarım + Sert Jerking (Micro Jigging)",
        color: "Zebra Glow, Gümüş-Mavi, Pembe-Gümüş",
      },
    };

    const updateLureCalc = () => {
      if (!rodSelect || !fishSelect || !depthSelect || !windSelect) return;
      const rodRange = ROD_RANGES[rodSelect.value] || { min: 0.6, max: Number(rodSelect.value) || 8 };
      const profile = FISH_PROFILES[fishSelect.value] || FISH_PROFILES.istavrit;

      let baseW = depthSelect.value === "shallow" ? 1.3 : depthSelect.value === "mid" ? 2.1 : 3.2;
      if (windSelect.value === "light") baseW += 0.5;
      if (windSelect.value === "strong") baseW += 1.3;
      if (fishSelect.value === "levrek") baseW += 1.2;
      if (fishSelect.value === "lufer") baseW += 2.4;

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
      if (resAction) resAction.textContent = profile.action;
      if (resColor) resColor.textContent = profile.color;

      const resSinkTime = document.getElementById("lrfResSinkTime");
      if (resSinkTime) {
        const avgWeight = (totalMin + totalMax) / 2;
        const depthMeters = depthSelect.value === "shallow" ? 1.8 : depthSelect.value === "mid" ? 3.8 : 6.5;

        // Taban batış hızı (m/sn): metal jig, plastik maket (sinking minnow) ve silikon + jig head ayrı modellenir
        const sinkType = profile.sinkType || "soft";
        const baseSpeed =
          sinkType === "metal"
            ? 0.42 + Math.min(avgWeight, 10) * 0.055
            : sinkType === "hard"
              ? 0.22 + Math.min(avgWeight, 8) * 0.032
              : 0.26 + Math.min(avgWeight, 8) * 0.052;

        // İp kalınlığı (Kart 1'deki PE seçimiyle senkronize paraşüt direnci)
        const peVal = peSelect ? Number(peSelect.value) : 0.3;
        const peDragFactor = peVal >= 0.8 ? 1.18 : peVal >= 0.6 ? 1.12 : peVal >= 0.4 ? 1.06 : peVal === 0.2 ? 0.96 : 1.0;

        const depthTag = depthSelect.value === "shallow" ? "~1.8m sığ" : depthSelect.value === "mid" ? "~3.8m orta" : "~6.5m derin";

        // Canlı hava paneli aktifse ve kullanıcı rüzgarı manuel değiştirmediyse canlı rüzgar/dalga verisini kullan
        let envDragFactor = 1.0;
        let sourceTag = depthTag;
        const liveCond = window.lrfLiveSpotConditions;
        if (window.lrfUseLiveWindForSink && liveCond && liveCond.active && liveCond.windSpeed !== null) {
          const wSpd = liveCond.windSpeed;
          const hasLiveWave = liveCond.waveHeight !== null && !Number.isNaN(liveCond.waveHeight);
          const wHgt = hasLiveWave ? liveCond.waveHeight : 0;
          envDragFactor = 1 + Math.min(0.38, wSpd * 0.008 + wHgt * 0.14);
          sourceTag = `${depthTag} • ${hasLiveWave ? "canlı rüzgar/dalga" : "canlı rüzgar"}`;
        } else {
          envDragFactor = windSelect.value === "calm" ? 0.96 : windSelect.value === "strong" ? 1.24 : 1.08;
        }

        const rawSec = (depthMeters / baseSpeed) * peDragFactor * envDragFactor;
        const minSec = Math.max(2, Math.round(rawSec * 0.88));
        const maxSec = Math.max(minSec + 1, Math.round(rawSec * 1.14));
        resSinkTime.textContent = `~${minSec} – ${maxSec} sn (${sourceTag})`;
      }
    };

    window.lrfRefreshSinkTime = updateLureCalc;

    if (rodSelect && fishSelect && depthSelect && windSelect) {
      [rodSelect, fishSelect, depthSelect].forEach((el) => el.addEventListener("change", updateLureCalc));
      windSelect.addEventListener("change", (ev) => {
        if (ev && ev.isTrusted) {
          window.lrfUseLiveWindForSink = false;
        }
        updateLureCalc();
      });
      if (peSelect) peSelect.addEventListener("change", updateLureCalc);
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
          <form id="lrfReportForm" class="lrf-calc-form" style="margin-top:0;">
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

      const closeModal = () => {
        backdropEl.classList.remove("is-open");
        backdropEl.setAttribute("inert", "");
        setReportBackgroundInert(false);
        document.documentElement.style.overflow = "";
        if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
          lastTriggerEl.focus();
          lastTriggerEl = null;
        }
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

      document.addEventListener("keydown", (e) => {
        if (!backdropEl.classList.contains("is-open")) return;
        if (e.key === "Escape") {
          e.preventDefault();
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
      });

      formEl.addEventListener("submit", (e) => {
        e.preventDefault();
        const { subject, body, message } = buildReportPayload();
        if (!message) {
          statusEl.textContent = "Lütfen kısa bir açıklama yazın.";
          return;
        }
        const mailtoUrl = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        statusEl.textContent = "E-posta taslağı hazırlanıyor...";
        window.location.href = mailtoUrl;
      });

      copyBtn.addEventListener("click", async () => {
        const { body, message } = buildReportPayload();
        if (!message) {
          statusEl.textContent = "Kopyalamak için önce kısa bir açıklama yazın.";
          msgEl.focus();
          return;
        }
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(body);
          } else {
            const ta = document.createElement("textarea");
            ta.value = body;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
          }
          statusEl.textContent = "Rapor metni kopyalandı! Instagram veya WhatsApp'tan yapıştırıp gönderebilirsin.";
        } catch {
          statusEl.textContent = "Kopyalama engellendi; E-Posta ile Gönder seçeneğini kullanabilirsin.";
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
        if (statusEl) statusEl.textContent = "";
        setReportBackgroundInert(true);
        modal.removeAttribute("inert");
        document.documentElement.style.overflow = "hidden";
        modal.classList.add("is-open");
        if (msgEl) msgEl.focus();
      });
    });
  })();

  /* ==========================================================================
   🌊 PRATİK BİLGİLER: TÜRKİYE GENELİ KIYI/DİP MOTORU & AKILLI HESAPLAYICI SENKRONU (V5)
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
    let pickerMapInitPromise = null;
    let pickerMarker = null;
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
        return Array.isArray(parsed) ? parsed : [];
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
        if (prevMain) mainCitySelect.value = prevMain;
      }

      // Araç 4 hızlı seçicisini Araç 1 şehirleri + Kayıtlı Meralarım ile doldur
      if (quickSpotSelect && mainCitySelect) {
        const currentVal = quickSpotSelect.value;
        quickSpotSelect.replaceChildren();
        const defOpt = document.createElement("option");
        defOpt.value = "";
        defOpt.textContent = spots.length > 0 ? "Kayıtlı Mera / Şehir Seç" : "Kıyı Şehri Seç";
        quickSpotSelect.appendChild(defOpt);

        Array.from(mainCitySelect.querySelectorAll("optgroup")).forEach((srcGrp) => {
          quickSpotSelect.appendChild(srcGrp.cloneNode(true));
        });
        if (currentVal) quickSpotSelect.value = currentVal;
      }

      // Picker modal açıksa veya oluşturulmuşsa şehir seçicisi ve kayıtlı pinleri güncelle
      if (pickerBackdrop) {
        syncPickerSavedMarkers();
      }
    };

    /* ── 2. KART İÇİ AKILLI MANUEL + KONUMLU SAHA NOTLARI ── */
    const updateInlineCardTips = () => {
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
          lureTipEl.innerHTML = '<strong>Zemin Güvenliği:</strong> Sığ kumlukta dip tararken trakonya/varsam ihtimaline karşı balığı asla çıplak elle tutma (<a href="#zehirli-baliklar">İlk Yardım</a>).';
        } else if (rod === 5 && wind === "strong" && depth === "deep") {
          lureTipEl.innerHTML = "<strong>Kamış Limiti:</strong> 0.5–5 gr XUL kamış sert rüzgarlı derin merada üst sınırına yaklaşır; 3–4 gr mikro metal jig ile daha temiz erim alırsın.";
        } else if (depth === "deep" && (fish === "istavrit" || fish === "levrek")) {
          lureTipEl.innerHTML = "<strong>Derinlik İpucu:</strong> Derin kıyılarda balık her zaman dipte olmaz; önce 3–5 saniye sayarak orta suyu (pelajik) tara, vuruş yoksa kademeli dibe in.";
        } else if (fish === "iskorpit" || fish === "eskina") {
          lureTipEl.innerHTML = '<strong>Dip Stratejisi:</strong> Taş arası vuruşlarda tasmayı geciktirme; iskorpit dikenlerine karşı maşa kullan (<a href="#zehirli-baliklar">Zehirli Balıklar</a>).';
        } else {
          lureTipEl.innerHTML = "<strong>Aksiyon İpucu:</strong> Atış sonrası sahte dibe inerken ipi gergin tut; LRF vuruşlarının büyük bölümü serbest düşüş (fall) anında gelir.";
        }
      }
    };

    [peSelect, terrainSelect, rodSelect, fishSelect, depthSelect, windSelect].forEach((el) => {
      if (el) {
        el.addEventListener("change", () => {
          if (!suppressInlineTips) updateInlineCardTips();
        });
      }
    });
    updateInlineCardTips();

    /* ── 3. TÜRKİYE GENELİ 4 KATMANLI KIYI, EĞİM & DİP PROFİLİ ANALİZİ ── */
    const analyzeCoastalProfile = async (lat, lon) => {
      const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)}`;
      if (geoCache.has(cacheKey)) return geoCache.get(cacheKey);

      const isIstBogaz = lat >= 41.005 && lat <= 41.24 && lon >= 28.975 && lon <= 29.155;
      const isCanBogaz = lat >= 39.98 && lat <= 40.46 && lon >= 26.15 && lon <= 26.76;
      const isAntalyaCliff = lat >= 36.84 && lat <= 36.90 && lon >= 30.67 && lon <= 30.78;

      // 5 Noktalı ~150m Kıyı Eğimi Sorgusu (Open-Meteo Elevation — ücretsiz & hızlı)
      const dLat = 0.00135;
      const dLon = 0.00135 / Math.max(0.2, Math.cos((lat * Math.PI) / 180));
      const elevLats = [lat, lat + dLat, lat - dLat, lat, lat].map((v) => v.toFixed(5)).join(",");
      const elevLons = [lon, lon, lon, lon + dLon, lon - dLon].map((v) => v.toFixed(5)).join(",");
      const elevUrl = `https://api.open-meteo.com/v1/elevation?latitude=${elevLats}&longitude=${elevLons}`;

      // OpenStreetMap Overpass 250m Kıyı Yapısı Taraması
      const overpassQuery = `[out:json][timeout:3];(way(around:250,${lat.toFixed(5)},${lon.toFixed(5)})["natural"~"beach|cliff|bare_rock|rock|reef|shingle|sand|coastline"];way(around:250,${lat.toFixed(5)},${lon.toFixed(5)})["man_made"~"breakwater|pier|groyne|jetty"];way(around:250,${lat.toFixed(5)},${lon.toFixed(5)})["leisure"~"marina|slipway"];);out tags;`;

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

      const [elevData, osmData] = await Promise.all([
        fetchWithTimeout(elevUrl, {}, 3000),
        fetchWithTimeout(
          "https://overpass-api.de/api/interpreter",
          {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body: `data=${encodeURIComponent(overpassQuery)}`,
          },
          4000,
        ),
      ]);

      // Eğim hesapla
      let minElev = null;
      let maxElev = null;
      let relief = null;
      if (elevData && Array.isArray(elevData.elevation) && elevData.elevation.length >= 5) {
        const vals = elevData.elevation.map(Number).filter((n) => !Number.isNaN(n));
        if (vals.length) {
          minElev = Math.min(...vals);
          maxElev = Math.max(...vals);
          relief = maxElev - minElev;
        }
      }

      // OSM kıyı etiketlerini sınıflandır
      const tags = osmData && Array.isArray(osmData.elements) ? osmData.elements.map((e) => e.tags || {}) : [];
      const hasBreakwater = tags.some((t) => ["breakwater", "groyne"].includes(t.man_made));
      const hasPier = tags.some((t) => ["pier", "jetty"].includes(t.man_made) || ["marina", "slipway"].includes(t.leisure));
      const hasRock = tags.some((t) => ["cliff", "bare_rock", "rock", "reef"].includes(t.natural));
      const hasBeach = tags.some((t) => ["beach", "sand", "shingle"].includes(t.natural) || t.surface === "sand");
      const hasCoastline = tags.some((t) => t.natural === "coastline");
      const hasAnyCoastalTag = hasBreakwater || hasPier || hasRock || hasBeach || hasCoastline;

      // Kara içi (ev/ofis) koruması (Boğaz/Antalya kutuları dahil, kıyı etiketi yoksa 35m üstü kara içi sayılır)
      const isInland = minElev !== null && minElev > 35 && !hasAnyCoastalTag;

      // Zemin & Derinlik Karar Ağacı
      let terrain = "balanced";
      let terrainLabel = "Karma Kıyı Yapısı";
      let depth = "mid";
      let depthLabel = "Orta Derinlik (2–5 m)";
      const alerts = [];

      if (isInland) {
        alerts.push({
          tone: "info",
          title: "📍 Kıyıdan İçeride Görünüyorsun (Kara İçi Konum)",
          desc: "Hava ve rüzgar verileri çekildi ancak bulunduğun nokta sahil çizgisinden içeride. Kesin zemin ve derinlik analizi için 'Haritadan Kıyı Seç' ile avlanacağın sahile dokunabilirsin.",
        });
      } else {
        if (isIstBogaz || isCanBogaz) {
          terrain = "rocky";
          terrainLabel = isIstBogaz ? "İstanbul Boğazı • Akıntılı & Midyeli" : "Çanakkale Boğazı • Akıntılı & Taşlık";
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
        } else if (isAntalyaCliff || hasRock || hasBreakwater) {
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
        } else if (relief !== null && relief >= 16) {
          terrain = "rocky";
          terrainLabel = "Dik Kıyı / Kayalık Uzantı";
        } else if (relief !== null && relief < 5 && maxElev <= 4) {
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

        if (isAntalyaCliff || isIstBogaz || (relief !== null && relief >= 18 && !hasBeach)) {
          depth = "deep";
          depthLabel = "Ani Derinleşen / Derin (5 m+)";
          alerts.push({
            tone: "danger",
            title: "📉 Ani Derinleşme Uyarısı (Dik Kıyı Profili)",
            desc: "Kıyı önü hızla derinleşebilir. Sahteyi tamamen dibe oturtmak için uzun süre bekleme; önce orta suyu (pelajik) tara ve düşüş (fall) anındaki vuruşlara odaklan.",
          });
        } else if (relief !== null && relief < 5 && maxElev <= 4 && !hasBreakwater && !isCanBogaz) {
          depth = "shallow";
          depthLabel = "Sığ & Yavaş Derinleşen (0–2 m)";
          alerts.push({
            tone: "warn",
            title: "🏖️ Sığ Zemin & Erken Takılma Riski",
            desc: "Kıyı eğimi oldukça düz ve sığ görünüyor. 2 gr üzeri jig head dibe hemen oturup takılabilir; 0.8–1.5 gr hafif gramaj veya yüzen (floating) maket tercih et.",
          });
        } else if (isCanBogaz) {
          depth = "deep";
          depthLabel = "Derin Boğaz Hattı (5 m+)";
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
            linkHref: "#zehirli-baliklar",
            linkLabel: "İlk Yardım Rehberi →",
          });
        }
      }

      const result = { terrain, terrainLabel, depth, depthLabel, relief, isInland, isBogaz: !isInland && (isIstBogaz || isCanBogaz), alerts };
      if (elevData || osmData) {
        geoCache.set(cacheKey, result);
      }
      return result;
    };

    /* ── 4. ARAÇ 4'Ü KONUM + CANLI HAVA VERİSİYLE GÜNCELLE ── */
    let calcSyncSeq = 0;
    let suppressInlineTips = false;

    const applyAnalysisToCalculators = async (lat, lon, label, liveWeather = undefined) => {
      const currentCalcSeq = ++calcSyncSeq;
      setSyncStatus(`${label} için kıyı yapısı, eğim ve hava dengesi analiz ediliyor...`);
      const profile = await analyzeCoastalProfile(lat, lon);
      if (currentCalcSeq !== calcSyncSeq) return;

      let windLevel = null;
      const cond = liveWeather === undefined ? window.lrfLiveSpotConditions : liveWeather;
      if (cond && cond.active && cond.windSpeed !== null) {
        const w = cond.windSpeed;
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

      if (!profile.isInland) {
        if (terrainSelect) terrainSelect.value = profile.terrain;
        if (depthSelect) depthSelect.value = profile.depth;
      }
      if (windSelect && windLevel) {
        windSelect.value = windLevel;
      }

      suppressInlineTips = true;
      try {
        if (terrainSelect) terrainSelect.dispatchEvent(new Event("change"));
        if (windSelect) windSelect.dispatchEvent(new Event("change"));
      } finally {
        suppressInlineTips = false;
      }
      updateInlineCardTips();

      if (summaryEl) {
        summaryEl.replaceChildren();
        const pills = [
          { txt: `📍 ${label}`, cls: "lrf-calc-terrain-pill--cyan" },
          { txt: `Zemin: ${profile.terrainLabel}`, cls: "" },
          { txt: `Derinlik: ${profile.depthLabel}`, cls: "lrf-calc-terrain-pill--teal" },
        ];
        if (cond && cond.active && cond.windSpeed !== null) {
          pills.push({ txt: `Rüzgar: ${cond.windSpeed.toFixed(1)} km/s`, cls: "" });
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
        alertsEl.replaceChildren();
        const alertList = [...profile.alerts];
        if (cond && cond.active && cond.windSpeed !== null && cond.windSpeed >= 22 && !profile.isBogaz) {
          alertList.push({
            tone: "warn",
            title: `💨 Kuvvetli Rüzgar (${cond.windSpeed.toFixed(1)} km/s)`,
            desc: "İnce örgü ipte ip karnı oluşur; kamış ucunu suya yakın tutup atış sonrası boşluğu hızlıca al.",
          });
        }
        if (alertList.length > 0) {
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

      setSyncStatus(`${label} için hesaplayıcılar güncellendi — istersen alttaki kutucuklardan ince ayar yapabilirsin.`);
    };

    window.lrfSyncCalculatorsFromSpot = applyAnalysisToCalculators;

    const runFullLocationSync = async (lat, lon, label) => {
      setSyncStatus(`${label} için canlı hava, deniz ve kıyı yapısı çekiliyor...`);
      if (typeof window.lrfFetchSpotAnalysis === "function") {
        const ok = await window.lrfFetchSpotAnalysis(lat.toFixed(4), lon.toFixed(4), label);
        if (!ok) {
          await applyAnalysisToCalculators(lat, lon, label, null);
        }
      } else {
        await applyAnalysisToCalculators(lat, lon, label, null);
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
        gpsBtn.disabled = true;
        setSyncStatus("Konum izni bekleniyor...");

        const onOk = async (pos) => {
          try {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            await runFullLocationSync(lat, lon, `Konumun (${lat.toFixed(4)}, ${lon.toFixed(4)})`);
          } finally {
            gpsBtn.disabled = false;
          }
        };

        navigator.geolocation.getCurrentPosition(
          onOk,
          (err) => {
            if (err && err.code === 1) {
              setSyncStatus("Konum izni reddedildi; 'Haritadan Kıyı Seç' veya listeden şehir seçebilirsin.", true);
              gpsBtn.disabled = false;
              return;
            }
            navigator.geolocation.getCurrentPosition(
              onOk,
              () => {
                setSyncStatus("Konum alınamadı; 'Haritadan Kıyı Seç' ile kıyı noktanı işaretleyebilirsin.", true);
                gpsBtn.disabled = false;
              },
              { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
            );
          },
          { enableHighAccuracy: true, timeout: 7000, maximumAge: 60000 },
        );
      });
    }

    if (quickSpotSelect) {
      quickSpotSelect.addEventListener("change", () => {
        if (!quickSpotSelect.value) return;
        const [latStr, lonStr] = quickSpotSelect.value.split(",");
        const lat = Number(latStr);
        const lon = Number(lonStr);
        const opt = quickSpotSelect.options[quickSpotSelect.selectedIndex];
        const label = opt ? opt.textContent.replace(/^★\s*/, "") : "Seçili Mera";
        if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
          runFullLocationSync(lat, lon, label);
        }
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
      if (pickerMap && panMap) {
        pickerMap.setView([la, lo], zoom || Math.max(pickerMap.getZoom(), 13), { animate: true });
      }
      const badge = pickerBackdrop ? pickerBackdrop.querySelector("#lrfPickerCoordBadge") : null;
      if (badge) {
        badge.textContent = customName
          ? `Seçili Mera: ${customName} (${la.toFixed(4)}, ${lo.toFixed(4)})`
          : `Seçili Nokta: ${la.toFixed(5)}, ${lo.toFixed(5)}`;
      }
    };

    const syncPickerSavedMarkers = () => {
      if (!pickerMap || !pickerSavedLayer || !window.L) return;
      pickerSavedLayer.clearLayers();
      loadSavedSpots().forEach((s, i) => {
        const la = Number(s.lat);
        const lo = Number(s.lon);
        if (Number.isNaN(la) || Number.isNaN(lo)) return;
        const sIcon = window.L.divIcon({
          className: "lrf-leaflet-pin-icon lrf-leaflet-pin-icon--saved",
          html: `<span class="lrf-leaflet-saved-badge">${i + 1}</span>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });
        window.L.marker([la, lo], { icon: sIcon })
          .addTo(pickerSavedLayer)
          .on("click", () => updatePickerPin(la, lo, s.name, false));
      });

      const citySel = pickerBackdrop ? pickerBackdrop.querySelector("#lrfPickerCitySelect") : null;
      if (citySel && mainCitySelect) {
        citySel.replaceChildren();
        const defOpt = document.createElement("option");
        defOpt.value = "";
        defOpt.textContent = "Şehre / Meraya Git...";
        citySel.appendChild(defOpt);
        Array.from(mainCitySelect.querySelectorAll("optgroup")).forEach((g) => {
          citySel.appendChild(g.cloneNode(true));
        });
      }
    };

    const closeCoastPickerModal = () => {
      if (!pickerBackdrop) return;
      pickerBackdrop.classList.remove("is-open");
      pickerBackdrop.setAttribute("inert", "");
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
            <div id="lrfPickerMapMount" class="lrf-picker-map-box"></div>
            <div class="lrf-report-modal__actions">
              <button type="button" id="lrfPickerApplyBtn" class="lrf-tool-btn">Bu Noktayı Analiz Et</button>
            </div>
          </div>
        `;
        document.body.appendChild(pickerBackdrop);

        pickerBackdrop.querySelector("#lrfPickerCloseBtn").addEventListener("click", closeCoastPickerModal);
        pickerBackdrop.addEventListener("click", (e) => {
          if (e.target === pickerBackdrop) closeCoastPickerModal();
        });

        document.addEventListener("keydown", (e) => {
          if (!pickerBackdrop || !pickerBackdrop.classList.contains("is-open")) return;
          if (e.key === "Escape") {
            e.preventDefault();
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
        });

        pickerBackdrop.querySelector("#lrfPickerCitySelect").addEventListener("change", (e) => {
          const val = e.currentTarget.value;
          if (!val) return;
          const [laStr, loStr] = val.split(",");
          const la = Number(laStr);
          const lo = Number(loStr);
          const opt = e.currentTarget.options[e.currentTarget.selectedIndex];
          const nm = opt ? opt.textContent.replace(/^★\s*/, "") : "";
          if (!Number.isNaN(la) && !Number.isNaN(lo)) {
            updatePickerPin(la, lo, nm, true, 13);
          }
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
          const targetLabel = pickerSelected.name
            ? pickerSelected.name
            : `Seçili Kıyı (${pickerSelected.lat.toFixed(4)}, ${pickerSelected.lon.toFixed(4)})`;
          if (mainCitySelect && !pickerSelected.name) {
            mainCitySelect.value = "";
          }
          closeCoastPickerModal();
          runFullLocationSync(pickerSelected.lat, pickerSelected.lon, targetLabel);
        });
      }

      setPickerBackgroundInert(true);
      pickerBackdrop.removeAttribute("inert");
      document.documentElement.style.overflow = "hidden";
      pickerBackdrop.classList.add("is-open");

      const closeBtn = pickerBackdrop.querySelector("#lrfPickerCloseBtn");
      if (closeBtn) closeBtn.focus();

      if (!pickerMap && typeof window.lrfEnsureLeafletLoaded === "function") {
        if (pickerMapInitPromise) {
          await pickerMapInitPromise;
        } else {
          const mount = pickerBackdrop.querySelector("#lrfPickerMapMount");
          pickerMapInitPromise = (async () => {
            try {
              const L = await window.lrfEnsureLeafletLoaded();
              if (mount) mount.replaceChildren();

              if (window.lrfLiveSpotConditions && window.lrfLiveSpotConditions.lat != null && window.lrfLiveSpotConditions.lon != null) {
                pickerSelected = {
                  lat: window.lrfLiveSpotConditions.lat,
                  lon: window.lrfLiveSpotConditions.lon,
                  name: window.lrfLiveSpotConditions.label || "",
                };
              }

              pickerMap = L.map(mount, { center: [pickerSelected.lat, pickerSelected.lon], zoom: 14, worldCopyJump: true });
              pickerSatLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, noWrap: true, attribution: "Uydu: Esri" }).addTo(pickerMap);
              pickerOsmLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, noWrap: true, attribution: "&copy; OpenStreetMap" });
              pickerSavedLayer = L.layerGroup().addTo(pickerMap);

              const icon = L.divIcon({ className: "lrf-leaflet-pin-icon", html: "📍", iconSize: [32, 32], iconAnchor: [16, 30] });
              pickerMarker = L.marker([pickerSelected.lat, pickerSelected.lon], { icon, draggable: true, zIndexOffset: 300 }).addTo(pickerMap);

              pickerMap.on("click", (ev) => {
                const p = ev.latlng.wrap();
                updatePickerPin(p.lat, p.lng, "", false);
              });
              pickerMarker.on("dragend", () => {
                const p = pickerMarker.getLatLng().wrap();
                updatePickerPin(p.lat, p.lng, "", false);
              });

              updatePickerPin(pickerSelected.lat, pickerSelected.lon, pickerSelected.name, false);
              syncPickerSavedMarkers();

              window.setTimeout(() => {
                if (pickerMap) pickerMap.invalidateSize({ animate: false });
              }, 220);
            } catch {
              const errMsg = "Harita kütüphanesi yüklenemedi; internet bağlantını kontrol edip pencereyi kapatıp tekrar deneyebilirsin.";
              if (mount) {
                mount.replaceChildren();
                const errBox = document.createElement("p");
                errBox.className = "lrf-tool-status lrf-tool-status--error";
                errBox.style.padding = "24px";
                errBox.style.textAlign = "center";
                errBox.textContent = errMsg;
                mount.appendChild(errBox);
              }
              setSyncStatus(errMsg, true);
            } finally {
              pickerMapInitPromise = null;
            }
          })();
          await pickerMapInitPromise;
        }
      } else if (pickerMap) {
        if (window.lrfLiveSpotConditions && window.lrfLiveSpotConditions.active && window.lrfLiveSpotConditions.lat && window.lrfLiveSpotConditions.lon) {
          updatePickerPin(window.lrfLiveSpotConditions.lat, window.lrfLiveSpotConditions.lon, window.lrfLiveSpotConditions.label || "", true, 14);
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

    window.lrfRefreshSavedSpotSelects = populateQuickSelects;
    populateQuickSelects();
  })();

});
