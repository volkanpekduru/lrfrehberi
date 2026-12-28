/* ==========================================================================
   MERA MEYDANI — LRF REHBERI CANLI TOPLULUK MOTORU (v7.0)
   ========================================================================== */
(function () {
  "use strict";

  const SUPABASE_URL = "https://oaylihijvvknckxofyxt.supabase.co";
  const SUPABASE_KEY = "sb_publishable_zj3PW-H6Ueeyu0j8vU-eiw_phOcoTrP";
  const PAGE_SIZE = 15;

  const GOOGLE_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' +
    '<path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z"/>' +
    '<path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.07.72-2.45 1.15-4.08 1.15-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24z"/>' +
    '<path fill="#FBBC05" d="M5.25 14.27A7.2 7.2 0 0 1 4.87 12c0-.79.14-1.56.38-2.27v-3.1H1.25A12 12 0 0 0 0 12c0 1.94.46 3.77 1.25 5.37l4-3.1z"/>' +
    '<path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.25 6.63l4 3.1C6.2 6.88 8.86 4.76 12 4.76z"/>' +
    "</svg>";

  const CATEGORIES = {
    "av-raporu": { label: "Av Raporu", icon: "fish" },
    "takim-danis": { label: "Takım Danış", icon: "wrench" },
    "av-arkadasi": { label: "Av Arkadaşı", icon: "handshake" },
    sohbet: { label: "Kıyı Sohbeti", icon: "message-circle" },
  };

  const GUIDE_LABELS = {
    "kamis-secimi": "Kamış Seçimi",
    "makine-secimi": "Makine Seçimi",
    "misina-ve-lider": "Misina & Lider",
    "sahte-secimi": "Sahte Seçimi",
    aksesuarlar: "Aksesuarlar",
    "ruzgar-ve-hava-durumu": "Rüzgar & Hava Durumu",
    "lrf-nedir": "LRF Nedir?",
    akademi: "LRF Akademi",
  };

  const CATEGORY_FORMS = {
    "av-raporu": {
      hint: "Av detaylarını ekle, diğer avcılara ilham ver.",
      titlePh: "Örn: Bostanlı akşam suyu istavrit raporu",
      bodyPh: "Su durumu, rüzgar, aksiyon notu ve av hikayeni paylaş...",
      showLocation: true,
      showDetail: true,
      showGuide: true,
      fishLabel: "Yakalanan Balık",
      fishPh: "Örn: İstavrit, Levrek, Mırmır",
      lureLabel: "Gramaj & Sahte",
      lurePh: "Örn: 1.5 gr Pembe Silikon, 0.4 PE",
    },
    "takim-danis": {
      hint: "Bütçeni ve hedef balığını yaz, deneyimli avcılar yorumlasın.",
      titlePh: "Örn: 0.5-7 gr LRF kamış ve 1000'lik makine önerisi",
      bodyPh: "Avlanacağın bölge, hedef balıklar, mevcut ekipmanın veya bütçeni yaz...",
      showLocation: false,
      showDetail: true,
      showGuide: true,
      fishLabel: "Hedef Balık / Stil",
      fishPh: "Örn: İstavrit & Mırmır / Silikon ağırlıklı",
      lureLabel: "Bütçe veya Mevcut Takım",
      lurePh: "Örn: 4.000 TL bütçe / 1-8 gr kamış",
    },
    "av-arkadasi": {
      hint: "Bölgeni ve saatini paylaş, kıyıdan birlikte olta atacak arkadaş bul.",
      titlePh: "Örn: Cumartesi akşamı Kadıköy sahil LRF planı",
      bodyPh: "Buluşma planı, deneyim seviyesi ve iletişim notunu yaz...",
      showLocation: true,
      showDetail: true,
      showGuide: false,
      fishLabel: "Hedef Balık",
      fishPh: "Örn: İstavrit, Eşkina, Karagöz",
      lureLabel: "Planlanan Tarih & Saat",
      lurePh: "Örn: Bu akşam 21:00 - 00:00",
    },
    sohbet: {
      hint: "LRF kültürü, mera gözlemleri ve kıyı sohbeti için serbest alan.",
      titlePh: "Örn: Gece avında kafa lambası rengi gerçekten fark ediyor mu?",
      bodyPh: "Fikrini, deneyimini veya topluluğa sormak istediğin konuyu yaz...",
      showLocation: false,
      showDetail: false,
      showGuide: true,
      fishLabel: "",
      fishPh: "",
      lureLabel: "",
      lurePh: "",
    },
  };

  const state = {
    client: null,
    user: null,
    profile: null,
    category: "all",
    sea: "",
    sort: "newest",
    search: "",
    posts: [],
    likedPostIds: new Set(),
    offset: 0,
    hasMore: false,
    loading: false,
    fetchSeq: 0,
    likingPostIds: new Set(),
    photoFile: null,
    photoPreviewUrl: null,
    searchTimer: null,
    openComments: new Set(),
    targetPostId: null,
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function showToast(msg, isError) {
    const existing = document.querySelector(".lrf-comm-toast");
    if (existing) existing.remove();
    const el = document.createElement("div");
    el.className = "lrf-comm-toast" + (isError ? " lrf-comm-toast--error" : "");
    el.setAttribute("role", "status");
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  function timeAgo(iso) {
    const diff = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (diff < 60) return "Az önce";
    if (diff < 3600) return Math.floor(diff / 60) + " dk önce";
    if (diff < 86400) return Math.floor(diff / 3600) + " saat önce";
    if (diff < 604800) return Math.floor(diff / 86400) + " gün önce";
    return new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" });
  }

  function getInitials(name) {
    const parts = String(name || "L").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "L";
    return (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
  }

  function renderAvatar(profile, small) {
    const cls = "lrf-comm-avatar" + (small ? " lrf-comm-avatar--sm" : "");
    const name = (profile && profile.username) || "LRF Avcısı";
    if (profile && profile.avatar_url) {
      return `<img src="${escapeHtml(profile.avatar_url)}" alt="${escapeHtml(name)}" class="${cls}" loading="lazy" referrerpolicy="no-referrer" />`;
    }
    return `<span class="${cls}" aria-hidden="true">${escapeHtml(getInitials(name))}</span>`;
  }

  function renderSkeletons(count) {
    const item = `
      <div class="lrf-comm-skeleton" aria-hidden="true">
        <div class="lrf-comm-skel-row">
          <span class="lrf-comm-skel-circle"></span>
          <div class="lrf-comm-skel-col">
            <span class="lrf-comm-skel-line lrf-comm-skel-line--sm"></span>
            <span class="lrf-comm-skel-line lrf-comm-skel-line--xs"></span>
          </div>
        </div>
        <span class="lrf-comm-skel-line lrf-comm-skel-line--lg"></span>
        <span class="lrf-comm-skel-line"></span>
        <span class="lrf-comm-skel-line lrf-comm-skel-line--md"></span>
      </div>`;
    return item.repeat(count || 2);
  }

  function openComposer(presetCat) {
    if (!state.user) {
      signInWithGoogle();
      return;
    }
    const box = $("commComposer");
    box.hidden = false;
    setComposerCategory(presetCat && CATEGORIES[presetCat] ? presetCat : $("commCategory").value || "av-raporu");
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    $("commTitle").focus();
  }

  function setComposerCategory(cat) {
    const cfg = CATEGORY_FORMS[cat] || CATEGORY_FORMS["av-raporu"];
    $("commCategory").value = cat;
    const composer = $("commComposer");
    if (composer) composer.setAttribute("data-active-cat", cat);

    document.querySelectorAll(".lrf-comm-cat-pill").forEach((b) => {
      const active = b.getAttribute("data-pick-cat") === cat;
      b.classList.toggle("lrf-comm-cat-pill--active", active);
      b.setAttribute("aria-checked", active ? "true" : "false");
    });

    if ($("commComposerHint")) $("commComposerHint").textContent = cfg.hint;
    if ($("commTitle")) $("commTitle").placeholder = cfg.titlePh;
    if ($("commBody")) $("commBody").placeholder = cfg.bodyPh;

    const locRow = $("commLocationRow");
    const detRow = $("commDetailRow");
    const guideWrap = $("commGuideWrap");
    if (locRow) locRow.hidden = !cfg.showLocation;
    if (detRow) detRow.hidden = !cfg.showDetail;
    if (guideWrap) guideWrap.hidden = !cfg.showGuide;

    if (cfg.showDetail) {
      if ($("commFishLabel")) $("commFishLabel").innerHTML = `${escapeHtml(cfg.fishLabel)} <span class="lrf-comm-opt">(isteğe bağlı)</span>`;
      if ($("commFish")) $("commFish").placeholder = cfg.fishPh;
      if ($("commLureLabel")) $("commLureLabel").innerHTML = `${escapeHtml(cfg.lureLabel)} <span class="lrf-comm-opt">(isteğe bağlı)</span>`;
      if ($("commLure")) $("commLure").placeholder = cfg.lurePh;
    }
  }

  function clearPhotoSelection() {
    state.photoFile = null;
    if (state.photoPreviewUrl) {
      URL.revokeObjectURL(state.photoPreviewUrl);
      state.photoPreviewUrl = null;
    }
    if ($("commPhotoInput")) $("commPhotoInput").value = "";
    if ($("commPhotoPreview")) $("commPhotoPreview").removeAttribute("src");
    if ($("commPhotoPreviewWrap")) $("commPhotoPreviewWrap").hidden = true;
    if ($("commPhotoName")) $("commPhotoName").textContent = "Fotoğraf seçilmedi";
  }

  function extractCatchPhotoPath(publicUrl) {
    if (!publicUrl || typeof publicUrl !== "string") return null;
    const marker = "/storage/v1/object/public/catch-photos/";
    const idx = publicUrl.indexOf(marker);
    if (idx === -1) return null;
    const rawPath = publicUrl.slice(idx + marker.length).split("?")[0];
    try {
      return decodeURIComponent(rawPath) || null;
    } catch (_e) {
      return rawPath || null;
    }
  }

  function selectFeedCategory(cat) {
    state.category = cat;
    document.querySelectorAll(".lrf-comm-tab").forEach((t) => {
      const active = t.getAttribute("data-cat") === cat;
      t.classList.toggle("lrf-comm-tab--active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    fetchPosts(true);
  }

  /* ── CANLI ISTATISTIKLERI CEK ── */
  async function loadStats() {
    const [totalRes, avRes, takimRes, arkRes] = await Promise.all([
      state.client.from("posts").select("*", { count: "exact", head: true }),
      state.client.from("posts").select("*", { count: "exact", head: true }).eq("category", "av-raporu"),
      state.client.from("posts").select("*", { count: "exact", head: true }).eq("category", "takim-danis"),
      state.client.from("posts").select("*", { count: "exact", head: true }).eq("category", "av-arkadasi"),
    ]);
    if (!totalRes.error && typeof totalRes.count === "number" && $("statTotal")) {
      $("statTotal").textContent = String(totalRes.count);
    }
    if (!avRes.error && typeof avRes.count === "number" && $("statAv")) {
      $("statAv").textContent = String(avRes.count);
    }
    if (!takimRes.error && typeof takimRes.count === "number" && $("statTakim")) {
      $("statTakim").textContent = String(takimRes.count);
    }
    if (!arkRes.error && typeof arkRes.count === "number" && $("statArk")) {
      $("statArk").textContent = String(arkRes.count);
    }
  }

  /* ── TARAYICIDA OTOMATIK WEBP SIKISTIRMA (~80-120 KB) ── */
  function compressImageToWebP(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Görsel okunamadı."));
      reader.onload = (ev) => {
        const img = new Image();
        img.onerror = () => reject(new Error("Geçersiz görsel dosyası."));
        img.onload = () => {
          const maxDim = 1200;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          canvas.toBlob(
            (blob) => {
              if (!blob) return reject(new Error("Görsel sıkıştırılamadı."));
              resolve(blob);
            },
            "image/webp",
            0.8
          );
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ── KIMLIK / AUTH ── */
  async function loadProfile() {
    if (!state.user) {
      state.profile = null;
      state.likedPostIds.clear();
      return;
    }
    const { data } = await state.client
      .from("profiles")
      .select("id, username, avatar_url, city, is_admin")
      .eq("id", state.user.id)
      .maybeSingle();

    state.profile = data || {
      id: state.user.id,
      username: (state.user.user_metadata && (state.user.user_metadata.full_name || state.user.user_metadata.name)) || "LRF Avcısı",
      avatar_url: (state.user.user_metadata && state.user.user_metadata.avatar_url) || null,
      city: "",
      is_admin: false,
    };

    const { data: likes } = await state.client
      .from("post_likes")
      .select("post_id")
      .eq("user_id", state.user.id);
    state.likedPostIds = new Set((likes || []).map((l) => String(l.post_id)));
  }

  function renderAuthBar() {
    const bar = $("commAuthBar");
    if (!bar) return;

    if (!state.user) {
      bar.innerHTML = `
        <div class="lrf-comm-user">
          <span class="lrf-comm-avatar" aria-hidden="true"><i data-lucide="users"></i></span>
          <div class="lrf-comm-user__meta">
            <span class="lrf-comm-user__name">Mera Meydanı'na Katıl</span>
            <span class="lrf-comm-user__sub">Okumak herkese açık — av raporu, soru ve yorum için Google ile tek tıkla giriş yap.</span>
          </div>
        </div>
        <div class="lrf-comm-bar__actions">
          <button type="button" class="lrf-comm-btn lrf-comm-btn--google" id="commLoginBtn">
            ${GOOGLE_SVG}
            <span>Google ile Giriş Yap</span>
          </button>
        </div>
      `;
      const loginBtn = $("commLoginBtn");
      if (loginBtn) loginBtn.addEventListener("click", signInWithGoogle);
    } else {
      const p = state.profile || { username: "LRF Avcısı" };
      const adminBadge = p.is_admin ? `<span class="lrf-comm-badge lrf-comm-badge--admin">Yönetici</span>` : "";
      const cityText = p.city ? ` • ${escapeHtml(p.city)}` : "";
      bar.innerHTML = `
        <div class="lrf-comm-user">
          ${renderAvatar(p, false)}
          <div class="lrf-comm-user__meta">
            <span class="lrf-comm-user__name">${escapeHtml(p.username)} ${adminBadge}</span>
            <span class="lrf-comm-user__sub">Hoş geldin, rastgele!${cityText}</span>
          </div>
        </div>
        <div class="lrf-comm-bar__actions">
          <button type="button" class="lrf-comm-btn lrf-comm-btn--primary" id="commNewPostBtn">
            <i data-lucide="plus" aria-hidden="true"></i>
            <span>Yeni Paylaşım</span>
          </button>
          <button type="button" class="lrf-comm-btn lrf-comm-btn--glass lrf-comm-btn--sm" id="commEditProfileBtn" title="Rumuz ve şehir düzenle">
            <i data-lucide="edit-3" aria-hidden="true"></i>
            <span>Profil</span>
          </button>
          <button type="button" class="lrf-comm-btn lrf-comm-btn--glass lrf-comm-btn--sm" id="commLogoutBtn">
            <i data-lucide="log-out" aria-hidden="true"></i>
            <span>Çıkış</span>
          </button>
        </div>
      `;
      $("commNewPostBtn").addEventListener("click", () => {
        const box = $("commComposer");
        if (box.hidden) openComposer();
        else box.hidden = true;
      });
      $("commEditProfileBtn").addEventListener("click", openProfileModal);
      $("commLogoutBtn").addEventListener("click", signOut);
    }
    refreshIcons();
  }

  async function signInWithGoogle() {
    try {
      if (window.location.search) {
        sessionStorage.setItem("lrf_comm_return_search", window.location.search);
      } else {
        sessionStorage.removeItem("lrf_comm_return_search");
      }
    } catch (_e) {}
    const redirectUrl = window.location.origin + window.location.pathname;
    const { error } = await state.client.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: redirectUrl },
    });
    if (error) showToast("Giriş başlatılamadı: " + error.message, true);
  }

  async function signOut() {
    await state.client.auth.signOut();
    state.user = null;
    state.profile = null;
    state.likedPostIds.clear();
    $("commComposer").hidden = true;
    renderAuthBar();
    renderFeed();
    showToast("Çıkış yapıldı.");
  }

  function openProfileModal() {
    if (!state.user || !state.profile) return;
    $("commProfileName").value = state.profile.username || "";
    $("commProfileCity").value = state.profile.city || "";
    $("commProfileModal").hidden = false;
    $("commProfileName").focus();
  }

  function closeProfileModal() {
    $("commProfileModal").hidden = true;
  }

  async function handleProfileSubmit(ev) {
    ev.preventDefault();
    if (!state.user || !state.profile) return;
    const trimmed = $("commProfileName").value.trim();
    const cityVal = $("commProfileCity").value.trim().slice(0, 60);
    if (trimmed.length < 2 || trimmed.length > 40) {
      showToast("Rumuz 2 ile 40 karakter arasında olmalı.", true);
      return;
    }
    const saveBtn = $("commProfileSaveBtn");
    saveBtn.disabled = true;
    saveBtn.textContent = "Kaydediliyor...";
    const { error } = await state.client
      .from("profiles")
      .update({ username: trimmed, city: cityVal })
      .eq("id", state.user.id);
    saveBtn.disabled = false;
    saveBtn.textContent = "Kaydet";
    if (error) {
      showToast("Profil güncellenemedi: " + error.message, true);
      return;
    }
    closeProfileModal();
    await loadProfile();
    renderAuthBar();
    await fetchPosts(true);
    showToast("Profilin güncellendi!");
  }

  /* ── GONDERILERI CEK & LISTELE ── */
  async function fetchPosts(reset) {
    if (!reset && state.loading) return;
    const seq = ++state.fetchSeq;
    state.loading = true;
    if (reset) {
      state.offset = 0;
      state.posts = [];
      $("commFeed").innerHTML = renderSkeletons(2);
    }

    let query = state.client
      .from("posts")
      .select("*, profiles!posts_user_id_fkey(id, username, avatar_url, is_admin)")
      .order("is_pinned", { ascending: false });

    if (state.sort === "popular") {
      query = query.order("likes_count", { ascending: false }).order("created_at", { ascending: false });
    } else {
      query = query.order("created_at", { ascending: false });
    }

    query = query.range(state.offset, state.offset + PAGE_SIZE - 1);

    if (state.category !== "all") {
      query = query.eq("category", state.category);
    }
    if (state.sea) {
      query = query.eq("sea", state.sea);
    }
    const searchTerm = state.search.trim();
    if (searchTerm) {
      const safeTerm = searchTerm.replace(/[,()%*\\]/g, " ").trim();
      if (safeTerm) {
        const pattern = `%${safeTerm}%`;
        query = query.or(
          `title.ilike.${pattern},body.ilike.${pattern},city.ilike.${pattern},fish_species.ilike.${pattern},lure_info.ilike.${pattern}`
        );
      }
    }

    const { data, error } = await query;
    if (seq !== state.fetchSeq) return;
    state.loading = false;

    if (error) {
      $("commFeed").innerHTML = `<div class="lrf-comm-empty"><div class="lrf-comm-empty__icon"><i data-lucide="waves"></i></div><h3>Bağlantı sorunu</h3><p>Paylaşımlar alınamadı. Sayfayı yenileyip tekrar dene.</p></div>`;
      refreshIcons();
      return;
    }

    let rows = data || [];
    if (reset) {
      state.posts = rows;
    } else {
      const existingIds = new Set(state.posts.map((p) => String(p.id)));
      state.posts = state.posts.concat(rows.filter((r) => !existingIds.has(String(r.id))));
    }
    state.offset += rows.length;
    state.hasMore = rows.length === PAGE_SIZE;

    if (reset && state.targetPostId && !state.posts.some((p) => String(p.id) === String(state.targetPostId))) {
      const { data: targetRow } = await state.client
        .from("posts")
        .select("*, profiles!posts_user_id_fkey(id, username, avatar_url, is_admin)")
        .eq("id", state.targetPostId)
        .maybeSingle();
      if (seq !== state.fetchSeq) return;
      if (targetRow) {
        state.posts = [targetRow].concat(state.posts);
      } else {
        state.targetPostId = null;
      }
    }

    renderFeed();
  }

  function renderFeed() {
    const feed = $("commFeed");
    const loadMoreWrap = $("commLoadMoreWrap");
    const q = state.search.trim();
    const visible = state.posts;

    if (!visible.length) {
      const hasActiveFilter = state.category !== "all" || Boolean(state.sea) || Boolean(q);
      const clearBtn = hasActiveFilter
        ? `<button type="button" class="lrf-comm-btn lrf-comm-btn--ghost" id="commClearFiltersBtn"><i data-lucide="x" aria-hidden="true"></i><span>Filtreyi Temizle</span></button>`
        : "";
      const ctaBtn = state.user
        ? `<button type="button" class="lrf-comm-btn lrf-comm-btn--primary" id="commEmptyActionBtn"><i data-lucide="plus" aria-hidden="true"></i><span>İlk Paylaşımı Sen Yap</span></button>`
        : `<button type="button" class="lrf-comm-btn lrf-comm-btn--primary" id="commEmptyActionBtn"><i data-lucide="log-in" aria-hidden="true"></i><span>Google ile Katıl &amp; Paylaş</span></button>`;

      feed.innerHTML = `
        <div class="lrf-comm-empty">
          <div class="lrf-comm-empty__icon"><i data-lucide="fish" aria-hidden="true"></i></div>
          <h3>Bu filtrede henüz paylaşım yok</h3>
          <p>Mera Meydanı'nda ilk av raporunu, takım sorusunu veya av arkadaşı çağrısını sen başlat!</p>
          <div class="lrf-comm-empty__actions">${clearBtn}${ctaBtn}</div>
        </div>
      `;
      const emptyBtn = $("commEmptyActionBtn");
      if (emptyBtn) {
        emptyBtn.addEventListener("click", () => openComposer(state.category !== "all" ? state.category : "av-raporu"));
      }
      const clearEl = $("commClearFiltersBtn");
      if (clearEl) {
        clearEl.addEventListener("click", () => {
          state.sea = "";
          state.search = "";
          if ($("commSeaFilter")) $("commSeaFilter").value = "";
          if ($("commSearchInput")) $("commSearchInput").value = "";
          selectFeedCategory("all");
        });
      }
      if (loadMoreWrap) loadMoreWrap.hidden = true;
      refreshIcons();
      return;
    }

    const isAdmin = Boolean(state.profile && state.profile.is_admin);
    const myId = state.user ? state.user.id : null;

    feed.innerHTML = visible
      .map((post) => {
        const cat = CATEGORIES[post.category] || CATEGORIES.sohbet;
        const author = post.profiles || { username: "LRF Avcısı" };
        const isOwner = myId && myId === post.user_id;
        const liked = state.likedPostIds.has(String(post.id));

        const chips = [];
        if (post.city) chips.push(`<span class="lrf-comm-chip lrf-comm-chip--loc"><i data-lucide="map-pin" aria-hidden="true"></i>${escapeHtml(post.city)}</span>`);
        if (post.sea) chips.push(`<span class="lrf-comm-chip lrf-comm-chip--sea"><i data-lucide="waves" aria-hidden="true"></i>${escapeHtml(post.sea)}</span>`);
        if (post.fish_species) chips.push(`<span class="lrf-comm-chip lrf-comm-chip--fish"><i data-lucide="fish" aria-hidden="true"></i>${escapeHtml(post.fish_species)}</span>`);
        if (post.lure_info) {
          const lureIcon = post.category === "av-arkadasi" ? "clock" : "sparkles";
          chips.push(`<span class="lrf-comm-chip lrf-comm-chip--lure"><i data-lucide="${lureIcon}" aria-hidden="true"></i>${escapeHtml(post.lure_info)}</span>`);
        }
        if (post.guide_slug && GUIDE_LABELS[post.guide_slug]) {
          chips.push(
            `<a href="${escapeHtml(post.guide_slug)}.html" class="lrf-comm-chip lrf-comm-chip--link">` +
              `<i data-lucide="book-open" aria-hidden="true"></i>${escapeHtml(GUIDE_LABELS[post.guide_slug])}` +
              `<i data-lucide="arrow-up-right" aria-hidden="true"></i></a>`
          );
        }

        const adminControls = [];
        if (isAdmin) {
          adminControls.push(
            `<button type="button" class="lrf-comm-btn lrf-comm-btn--ghost lrf-comm-btn--sm" data-action="pin" data-id="${post.id}">
              <i data-lucide="pin" aria-hidden="true"></i><span>${post.is_pinned ? "Sabiti Kaldır" : "Sabitle"}</span>
            </button>`
          );
        }
        if ((isOwner || isAdmin) && post.category === "takim-danis") {
          adminControls.push(
            `<button type="button" class="lrf-comm-btn lrf-comm-btn--ghost lrf-comm-btn--sm" data-action="solve" data-id="${post.id}">
              <i data-lucide="check-circle-2" aria-hidden="true"></i><span>${post.is_solved ? "Çözüldü Kaldır" : "Çözüldü"}</span>
            </button>`
          );
        }
        if (isOwner || isAdmin) {
          adminControls.push(
            `<button type="button" class="lrf-comm-btn lrf-comm-btn--danger lrf-comm-btn--sm" data-action="delete" data-id="${post.id}">
              <i data-lucide="trash-2" aria-hidden="true"></i><span>Sil</span>
            </button>`
          );
        }

        const photoHtml = post.photo_url
          ? `<div class="lrf-comm-card__photo-wrap"><img src="${escapeHtml(post.photo_url)}" alt="${escapeHtml(post.title)}" class="lrf-comm-card__photo" loading="lazy" data-zoom-src="${escapeHtml(post.photo_url)}" /></div>`
          : "";

        return `
          <article id="post-${post.id}" class="lrf-comm-card lrf-comm-card--${escapeHtml(post.category)}${post.is_pinned ? " lrf-comm-card--pinned" : ""}" data-post-id="${post.id}">
            <div class="lrf-comm-card__top">
              <div class="lrf-comm-user">
                ${renderAvatar(author, true)}
                <div class="lrf-comm-user__meta">
                  <span class="lrf-comm-user__name">
                    ${escapeHtml(author.username)}
                    ${author.is_admin ? '<span class="lrf-comm-badge lrf-comm-badge--admin">Yönetici</span>' : ""}
                  </span>
                  <span class="lrf-comm-user__sub">${timeAgo(post.created_at)}</span>
                </div>
              </div>
              <div class="lrf-comm-badges">
                ${post.is_pinned ? '<span class="lrf-comm-badge lrf-comm-badge--pin"><i data-lucide="pin" aria-hidden="true"></i>Sabit</span>' : ""}
                ${post.is_solved ? '<span class="lrf-comm-badge lrf-comm-badge--solved"><i data-lucide="check-circle-2" aria-hidden="true"></i>Çözüldü</span>' : ""}
                <span class="lrf-comm-badge lrf-comm-badge--${escapeHtml(post.category)}">
                  <i data-lucide="${cat.icon}" aria-hidden="true"></i>${cat.label}
                </span>
              </div>
            </div>

            <div class="lrf-comm-card__content">
              <h2 class="lrf-comm-card__title">${escapeHtml(post.title)}</h2>
              ${chips.length ? `<div class="lrf-comm-meta-chips">${chips.join("")}</div>` : ""}
              <p class="lrf-comm-card__body">${escapeHtml(post.body)}</p>
            </div>
            ${photoHtml}

            <div class="lrf-comm-card__foot">
              <div class="lrf-comm-actions">
                <button type="button" class="lrf-comm-action-btn${liked ? " lrf-comm-action-btn--liked" : ""}" data-action="like" data-id="${post.id}">
                  <i data-lucide="heart" aria-hidden="true"></i>
                  <span>${post.likes_count || 0}</span>
                </button>
                <button type="button" class="lrf-comm-action-btn" data-action="comments" data-id="${post.id}">
                  <i data-lucide="message-square" aria-hidden="true"></i>
                  <span>${post.comments_count || 0} Yorum</span>
                </button>
                <button type="button" class="lrf-comm-action-btn" data-action="share" data-id="${post.id}" title="Paylaşım bağlantısını kopyala" aria-label="Paylaşım bağlantısını kopyala">
                  <i data-lucide="share-2" aria-hidden="true"></i>
                </button>
              </div>
              ${adminControls.length ? `<div class="lrf-comm-actions">${adminControls.join("")}</div>` : ""}
            </div>

            <div class="lrf-comm-comments" id="comments-${post.id}" ${state.openComments.has(String(post.id)) ? "" : "hidden"}></div>
          </article>
        `;
      })
      .join("");

    if (loadMoreWrap) {
      loadMoreWrap.hidden = !state.hasMore;
    }

    refreshIcons();

    if (state.targetPostId) {
      const targetEl = $("post-" + state.targetPostId);
      if (targetEl) {
        targetEl.classList.add("lrf-comm-card--highlight");
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => targetEl.classList.remove("lrf-comm-card--highlight"), 3200);
        state.targetPostId = null;
      }
    }

    state.openComments.forEach((pid) => {
      if (visible.some((p) => String(p.id) === String(pid))) {
        loadComments(pid);
      }
    });
  }

  /* ── YORUMLAR ── */
  async function loadComments(postId) {
    const box = $("comments-" + postId);
    if (!box) return;
    const prevInput = box.querySelector('input[name="body"]');
    const draftBody = prevInput ? prevInput.value : "";
    box.hidden = false;
    box.innerHTML = `<span class="lrf-comm-hint">Yorumlar yükleniyor...</span>`;

    const { data, error } = await state.client
      .from("comments")
      .select("*, profiles(id, username, avatar_url, is_admin)")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    if (error) {
      box.innerHTML = `<span class="lrf-comm-hint">Yorumlar yüklenemedi.</span>`;
      return;
    }

    const post = state.posts.find((p) => String(p.id) === String(postId));
    const myId = state.user ? state.user.id : null;
    const isAdmin = Boolean(state.profile && state.profile.is_admin);
    const isPostOwner = post && myId === post.user_id;

    const listHtml = (data || []).length
      ? data
          .map((c) => {
            const a = c.profiles || { username: "LRF Avcısı" };
            const canDel = (myId && myId === c.user_id) || isAdmin;
            const canSolve = (isPostOwner || isAdmin) && post && post.category === "takim-danis";
            return `
              <div class="lrf-comm-comment${c.is_solution ? " lrf-comm-comment--solution" : ""}">
                <div class="lrf-comm-comment__head">
                  <div class="lrf-comm-user">
                    ${renderAvatar(a, true)}
                    <div class="lrf-comm-user__meta">
                      <span class="lrf-comm-user__name">
                        ${escapeHtml(a.username)}
                        ${a.is_admin ? '<span class="lrf-comm-badge lrf-comm-badge--admin">Yönetici</span>' : ""}
                        ${c.is_solution ? '<span class="lrf-comm-badge lrf-comm-badge--solved">Çözüm</span>' : ""}
                      </span>
                      <span class="lrf-comm-user__sub">${timeAgo(c.created_at)}</span>
                    </div>
                  </div>
                  <div class="lrf-comm-actions">
                    ${
                      canSolve
                        ? `<button type="button" class="lrf-comm-btn lrf-comm-btn--ghost lrf-comm-btn--sm" data-comment-solve="${c.id}" data-post-id="${postId}" data-val="${c.is_solution ? "0" : "1"}">${c.is_solution ? "Çözümü Kaldır" : "Çözüm İşaretle"}</button>`
                        : ""
                    }
                    ${
                      canDel
                        ? `<button type="button" class="lrf-comm-btn lrf-comm-btn--danger lrf-comm-btn--sm" data-comment-del="${c.id}" data-post-id="${postId}">Sil</button>`
                        : ""
                    }
                  </div>
                </div>
                <p class="lrf-comm-comment__body">${escapeHtml(c.body)}</p>
              </div>
            `;
          })
          .join("")
      : `<span class="lrf-comm-hint">Henüz yorum yok. İlk yanıtı sen yaz!</span>`;

    const replyHtml = state.user
      ? `
        <form class="lrf-comm-reply-form" data-reply-form="${postId}">
          <input type="text" class="lrf-comm-input" name="body" placeholder="Yorumunu yaz..." maxlength="1500" required />
          <button type="submit" class="lrf-comm-btn lrf-comm-btn--primary lrf-comm-btn--sm">
            <i data-lucide="send" aria-hidden="true"></i><span>Gönder</span>
          </button>
        </form>
      `
      : `<span class="lrf-comm-hint">Yorum yazmak için yukarıdan Google ile giriş yap.</span>`;

    box.innerHTML = listHtml + replyHtml;
    if (draftBody) {
      const nextInput = box.querySelector('input[name="body"]');
      if (nextInput) nextInput.value = draftBody;
    }
    refreshIcons();
  }

  function syncPostSolvedUI(postId, isSolved) {
    const card = $("post-" + postId);
    if (!card) return;
    const badgesWrap = card.querySelector(".lrf-comm-badges");
    if (badgesWrap) {
      const existingBadge = badgesWrap.querySelector(".lrf-comm-badge--solved");
      if (isSolved && !existingBadge) {
        const badge = document.createElement("span");
        badge.className = "lrf-comm-badge lrf-comm-badge--solved";
        badge.innerHTML = '<i data-lucide="check-circle-2" aria-hidden="true"></i>Çözüldü';
        const catBadge = badgesWrap.lastElementChild;
        if (catBadge) badgesWrap.insertBefore(badge, catBadge);
        else badgesWrap.appendChild(badge);
      } else if (!isSolved && existingBadge) {
        existingBadge.remove();
      }
    }
    const solveBtn = card.querySelector('[data-action="solve"] span');
    if (solveBtn) {
      solveBtn.textContent = isSolved ? "Çözüldü Kaldır" : "Çözüldü";
    }
    refreshIcons();
  }

  function syncPostCommentCountUI(postId, count) {
    const card = $("post-" + postId);
    if (!card) return;
    const countSpan = card.querySelector('[data-action="comments"] span');
    if (countSpan) {
      countSpan.textContent = `${count} Yorum`;
    }
  }

  /* ── YENI PAYLASIM GONDERME ── */
  async function handlePostSubmit(ev) {
    ev.preventDefault();
    if (!state.user) {
      showToast("Paylaşım yapmak için önce Google ile giriş yap.", true);
      return;
    }

    const submitBtn = $("commSubmitBtn");
    const category = $("commCategory").value;
    const cfg = CATEGORY_FORMS[category] || CATEGORY_FORMS["av-raporu"];
    const title = $("commTitle").value.trim();
    const body = $("commBody").value.trim();
    const city = cfg.showLocation ? $("commCity").value.trim() : "";
    const sea = cfg.showLocation ? $("commSea").value : "";
    const fish_species = cfg.showDetail ? $("commFish").value.trim() : "";
    const lure_info = cfg.showDetail ? $("commLure").value.trim() : "";
    const guide_slug = cfg.showGuide ? $("commGuideSlug").value || null : null;

    if (title.length < 3) return showToast("Başlık en az 3 karakter olmalı.", true);
    if (body.length < 5) return showToast("Açıklama en az 5 karakter olmalı.", true);

    submitBtn.disabled = true;
    submitBtn.textContent = "Yayınlanıyor...";

    let uploadedPath = null;
    try {
      let photo_url = null;
      if (state.photoFile) {
        const webpBlob = await compressImageToWebP(state.photoFile);
        const path = `${state.user.id}/${Date.now()}.webp`;
        const { error: upErr } = await state.client.storage
          .from("catch-photos")
          .upload(path, webpBlob, { contentType: "image/webp", upsert: false });
        if (upErr) throw new Error("Fotoğraf yüklenemedi: " + upErr.message);
        uploadedPath = path;
        const { data: pub } = state.client.storage.from("catch-photos").getPublicUrl(path);
        photo_url = pub.publicUrl;
      }

      const { error } = await state.client.from("posts").insert({
        user_id: state.user.id,
        category,
        title,
        body,
        city: city || null,
        sea: sea || null,
        fish_species: fish_species || null,
        lure_info: lure_info || null,
        guide_slug,
        photo_url,
      });

      if (error) {
        if (uploadedPath) {
          await state.client.storage.from("catch-photos").remove([uploadedPath]).catch(() => {});
        }
        throw new Error(error.message);
      }

      $("commPostForm").reset();
      if ($("commBodyCount")) $("commBodyCount").textContent = "0 / 3000";
      setComposerCategory("av-raporu");
      clearPhotoSelection();
      $("commComposer").hidden = true;
      showToast("Paylaşımın Mera Meydanı'nda yayınlandı!");
      await Promise.all([fetchPosts(true), loadStats()]);
    } catch (err) {
      showToast(err.message || "Paylaşım gönderilemedi.", true);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<i data-lucide="send" aria-hidden="true"></i><span>Paylaş</span>`;
      refreshIcons();
    }
  }

  /* ── ETKILESIMLER ── */
  async function handleFeedClick(ev) {
    const zoomImg = ev.target.closest("[data-zoom-src]");
    if (zoomImg) {
      const lb = $("commLightbox");
      $("commLightboxImg").src = zoomImg.getAttribute("data-zoom-src");
      lb.hidden = false;
      return;
    }

    const delCommentBtn = ev.target.closest("[data-comment-del]");
    if (delCommentBtn) {
      if (!window.confirm("Bu yorumu silmek istiyor musun?")) return;
      const cid = delCommentBtn.getAttribute("data-comment-del");
      const pid = delCommentBtn.getAttribute("data-post-id");
      delCommentBtn.disabled = true;
      const { error } = await state.client.from("comments").delete().eq("id", cid);
      if (error) {
        delCommentBtn.disabled = false;
        return showToast("Yorum silinemedi.", true);
      }
      const p = state.posts.find((x) => String(x.id) === String(pid));
      if (p) {
        p.comments_count = Math.max(0, (p.comments_count || 1) - 1);
        syncPostCommentCountUI(pid, p.comments_count);
      }
      await loadComments(pid);
      showToast("Yorum silindi.");
      return;
    }

    const solveCommentBtn = ev.target.closest("[data-comment-solve]");
    if (solveCommentBtn) {
      const cid = solveCommentBtn.getAttribute("data-comment-solve");
      const pid = solveCommentBtn.getAttribute("data-post-id");
      const val = solveCommentBtn.getAttribute("data-val") === "1";
      solveCommentBtn.disabled = true;
      const { error: commentErr } = await state.client.from("comments").update({ is_solution: val }).eq("id", cid);
      if (commentErr) {
        solveCommentBtn.disabled = false;
        return showToast("Çözüm durumu güncellenemedi.", true);
      }
      if (val) {
        const { error: postErr } = await state.client.from("posts").update({ is_solved: true }).eq("id", pid);
        if (postErr) {
          showToast("Yorum işaretlendi ancak gönderi durumu güncellenemedi.", true);
        } else {
          const p = state.posts.find((x) => String(x.id) === String(pid));
          if (p) p.is_solved = true;
          syncPostSolvedUI(pid, true);
        }
      }
      await loadComments(pid);
      return;
    }

    const btn = ev.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const postId = btn.getAttribute("data-id");
    const post = state.posts.find((p) => String(p.id) === String(postId));
    if (!post) return;

    if (action === "share") {
      const shareUrl = `${window.location.origin}${window.location.pathname}?post=${encodeURIComponent(postId)}`;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareUrl);
          showToast("Paylaşım bağlantısı kopyalandı!");
        } else {
          showToast("Bağlantı: " + shareUrl);
        }
      } catch (_e) {
        showToast("Bağlantı kopyalanamadı.", true);
      }
      return;
    }

    if (action === "comments") {
      if (state.openComments.has(postId)) {
        state.openComments.delete(postId);
        const box = $("comments-" + postId);
        if (box) box.hidden = true;
      } else {
        state.openComments.add(postId);
        await loadComments(postId);
      }
      return;
    }

    if (action === "like") {
      if (!state.user) return showToast("Beğenmek için Google ile giriş yap.", true);
      if (state.likingPostIds.has(postId)) return;
      state.likingPostIds.add(postId);

      const wasLiked = state.likedPostIds.has(postId);
      const prevCount = post.likes_count || 0;
      const nextLiked = !wasLiked;
      const nextCount = nextLiked ? prevCount + 1 : Math.max(0, prevCount - 1);

      const syncLikeBtn = (likedState, countVal) => {
        btn.classList.toggle("lrf-comm-action-btn--liked", likedState);
        const span = btn.querySelector("span");
        if (span) span.textContent = String(countVal);
      };

      if (nextLiked) state.likedPostIds.add(postId);
      else state.likedPostIds.delete(postId);
      post.likes_count = nextCount;
      syncLikeBtn(nextLiked, nextCount);

      try {
        const { error } = wasLiked
          ? await state.client.from("post_likes").delete().eq("post_id", postId).eq("user_id", state.user.id)
          : await state.client.from("post_likes").insert({ post_id: postId, user_id: state.user.id });

        if (error) {
          if (wasLiked) state.likedPostIds.add(postId);
          else state.likedPostIds.delete(postId);
          post.likes_count = prevCount;
          syncLikeBtn(wasLiked, prevCount);
          showToast("Beğeni güncellenemedi.", true);
        }
      } finally {
        state.likingPostIds.delete(postId);
      }
      return;
    }

    if (action === "delete") {
      if (!window.confirm("Bu paylaşımı kalıcı olarak silmek istiyor musun?")) return;
      const { error } = await state.client.from("posts").delete().eq("id", postId);
      if (error) return showToast("Silinemedi: " + error.message, true);
      const photoPath = extractCatchPhotoPath(post.photo_url);
      if (photoPath) {
        state.client.storage.from("catch-photos").remove([photoPath]).catch(() => {});
      }
      state.posts = state.posts.filter((p) => String(p.id) !== String(postId));
      renderFeed();
      loadStats();
      showToast("Paylaşım silindi.");
      return;
    }

    if (action === "pin") {
      const next = !post.is_pinned;
      const { error } = await state.client.from("posts").update({ is_pinned: next }).eq("id", postId);
      if (error) return showToast("Sabitleme güncellenemedi.", true);
      post.is_pinned = next;
      await fetchPosts(true);
      showToast(next ? "Paylaşım en üste sabitlendi." : "Sabitleme kaldırıldı.");
      return;
    }

    if (action === "solve") {
      const next = !post.is_solved;
      btn.disabled = true;
      const { error } = await state.client.from("posts").update({ is_solved: next }).eq("id", postId);
      btn.disabled = false;
      if (error) return showToast("Durum güncellenemedi.", true);
      post.is_solved = next;
      syncPostSolvedUI(postId, next);
    }
  }

  async function handleFeedSubmit(ev) {
    const form = ev.target.closest("[data-reply-form]");
    if (!form) return;
    ev.preventDefault();
    if (!state.user) return showToast("Yorum için giriş yapmalısın.", true);

    const postId = form.getAttribute("data-reply-form");
    const input = form.querySelector('input[name="body"]');
    const body = input.value.trim();
    if (!body) return;

    const btn = form.querySelector("button[type='submit']");
    btn.disabled = true;
    const { error } = await state.client.from("comments").insert({
      post_id: postId,
      user_id: state.user.id,
      body,
    });
    btn.disabled = false;

    if (error) return showToast("Yorum gönderilemedi: " + error.message, true);

    input.value = "";
    const p = state.posts.find((x) => String(x.id) === String(postId));
    if (p) {
      p.comments_count = (p.comments_count || 0) + 1;
      syncPostCommentCountUI(postId, p.comments_count);
    }
    state.openComments.add(postId);
    await loadComments(postId);
  }

  /* ── BASLATMA ── */
  async function init() {
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      $("commFeed").innerHTML = `<div class="lrf-comm-empty"><h3>Bağlantı yüklenemedi</h3><p>Topluluk motoru yüklenirken bir sorun oluştu. İnternet bağlantını kontrol edip sayfayı yenile.</p></div>`;
      return;
    }

    state.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

    const params = new URLSearchParams(window.location.search);
    try {
      const savedSearch = sessionStorage.getItem("lrf_comm_return_search");
      if (savedSearch) {
        sessionStorage.removeItem("lrf_comm_return_search");
        const savedParams = new URLSearchParams(savedSearch);
        if (!params.get("kategori") && savedParams.get("kategori")) {
          params.set("kategori", savedParams.get("kategori"));
        }
        if (!params.get("post") && savedParams.get("post")) {
          params.set("post", savedParams.get("post"));
        }
      }
    } catch (_e) {}
    const initialCat = params.get("kategori");
    if (initialCat && CATEGORIES[initialCat]) {
      state.category = initialCat;
      document.querySelectorAll(".lrf-comm-tab").forEach((t) => {
        const active = t.getAttribute("data-cat") === initialCat;
        t.classList.toggle("lrf-comm-tab--active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
    const targetPost = params.get("post");
    if (targetPost) {
      state.targetPostId = targetPost;
    }

    setComposerCategory("av-raporu");

    const { data: sessionData } = await state.client.auth.getSession();
    state.user = sessionData && sessionData.session ? sessionData.session.user : null;
    await loadProfile();
    renderAuthBar();

    state.client.auth.onAuthStateChange(async (event, session) => {
      if (event === "INITIAL_SESSION") return;
      const prevUserId = state.user ? state.user.id : null;
      const nextUser = session ? session.user : null;
      const nextUserId = nextUser ? nextUser.id : null;
      state.user = nextUser;
      if (event === "TOKEN_REFRESHED" && prevUserId === nextUserId) return;
      await loadProfile();
      renderAuthBar();
      if (!state.loading) {
        renderFeed();
      }
    });

    document.querySelectorAll(".lrf-comm-tab").forEach((tab) => {
      tab.addEventListener("click", () => selectFeedCategory(tab.getAttribute("data-cat")));
    });

    document.querySelectorAll("[data-stat-cat]").forEach((box) => {
      box.addEventListener("click", () => {
        selectFeedCategory(box.getAttribute("data-stat-cat"));
        const filtersEl = document.querySelector(".lrf-comm-filters");
        if (filtersEl) filtersEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    document.querySelectorAll(".lrf-comm-cat-pill").forEach((pill) => {
      pill.addEventListener("click", () => setComposerCategory(pill.getAttribute("data-pick-cat")));
    });

    document.querySelectorAll("[data-quick-post]").forEach((btn) => {
      btn.addEventListener("click", () => openComposer(btn.getAttribute("data-quick-post")));
    });

    $("commBody").addEventListener("input", (e) => {
      if ($("commBodyCount")) $("commBodyCount").textContent = `${e.target.value.length} / 3000`;
    });

    $("commSeaFilter").addEventListener("change", (e) => {
      state.sea = e.target.value;
      fetchPosts(true);
    });

    $("commSortFilter").addEventListener("change", (e) => {
      state.sort = e.target.value;
      fetchPosts(true);
    });

    $("commSearchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      if (state.searchTimer) clearTimeout(state.searchTimer);
      state.searchTimer = setTimeout(() => {
        fetchPosts(true);
      }, 300);
    });

    $("commCloseComposer").addEventListener("click", () => {
      $("commComposer").hidden = true;
    });

    $("commPhotoClear").addEventListener("click", clearPhotoSelection);

    $("commPhotoInput").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) {
        clearPhotoSelection();
        return;
      }
      if (f.size > 10 * 1024 * 1024) {
        showToast("Görsel 10 MB'dan küçük olmalı.", true);
        e.target.value = "";
        return;
      }
      if (state.photoPreviewUrl) {
        URL.revokeObjectURL(state.photoPreviewUrl);
      }
      state.photoFile = f;
      state.photoPreviewUrl = URL.createObjectURL(f);
      $("commPhotoName").textContent = f.name;
      $("commPhotoPreview").src = state.photoPreviewUrl;
      $("commPhotoPreviewWrap").hidden = false;
    });

    $("commPostForm").addEventListener("submit", handlePostSubmit);
    $("commFeed").addEventListener("click", handleFeedClick);
    $("commFeed").addEventListener("submit", handleFeedSubmit);
    $("commLoadMoreBtn").addEventListener("click", () => fetchPosts(false));

    /* Profil Modal olayları */
    $("commProfileForm").addEventListener("submit", handleProfileSubmit);
    $("commProfileModalClose").addEventListener("click", closeProfileModal);
    $("commProfileCancel").addEventListener("click", closeProfileModal);
    $("commProfileModal").addEventListener("click", (e) => {
      if (e.target === $("commProfileModal")) closeProfileModal();
    });

    /* Lightbox olayları */
    const closeLightbox = () => {
      $("commLightbox").hidden = true;
      if ($("commLightboxImg")) $("commLightboxImg").removeAttribute("src");
    };
    $("commLightbox").addEventListener("click", (e) => {
      if (e.target === $("commLightbox")) closeLightbox();
    });
    $("commLightboxClose").addEventListener("click", closeLightbox);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("commLightbox").hidden) closeLightbox();
        if (!$("commProfileModal").hidden) closeProfileModal();
      }
    });

    await Promise.all([fetchPosts(true), loadStats()]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
