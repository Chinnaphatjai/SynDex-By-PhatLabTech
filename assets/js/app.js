(() => {
  window.SYNDEX_DATA = window.SYNDEX_DATA || {};

  const LANG_META = {
    python: { label: "Python", file: "./data/python.js" },
    javascript: { label: "JavaScript", file: "./data/javascript.js" },
    java: { label: "Java", file: "./data/java.js" }
  };
  const VALID_VIEWS = ["search", "library", "path", "cheatsheet"];
  const PLACEHOLDERS = {
    goal: "พิมพ์เป้าหมายที่ต้องการ เช่น วนซ้ำ, เช็คเงื่อนไข, เก็บข้อมูลหลายคน",
    command: "พิมพ์ชื่อคำสั่งที่ต้องการรู้วิธีใช้ เช่น if, for, while, array"
  };
  const STORAGE_KEYS = {
    bookmarks: "syndex_bookmarks_v1",
    progress: "syndex_progress_v1",
    theme: "syndex_theme_v1",
    fontPx: "syndex_font_px_v1",
    fontFamily: "syndex_font_family_v1",
    lineHeight: "syndex_line_height_v1",
    calmBg: "syndex_calm_bg_v1",
    lastPos: "syndex_last_pos_v1"
  };

  const state = {
    view: "search",
    lang: "python",
    mode: "goal",
    query: "",
    category: "ทั้งหมด",
    csCategory: "ทั้งหมด",
    libFilter: "",
    libBookmarksOnly: false,
    csBookmarksOnly: false,
    selectedId: null,
    teachingMode: false,
    logicState: {},
    loading: false,
    bookmarks: new Set(),
    progress: new Set(),
    theme: "dark",
    fontPx: 18,
    fontFamily: "sans",
    lineHeight: "1.7",
    calmBg: false
  };

  const els = {
    siteHeader: document.getElementById("siteHeader"),
    readingProgress: document.getElementById("readingProgress"),
    navTabs: Array.from(document.querySelectorAll(".nav-tab")),
    readerSettingsBtn: document.getElementById("readerSettingsBtn"),
    mobileReaderFab: document.getElementById("mobileReaderFab"),
    readerPanel: document.getElementById("readerPanel"),
    readerCloseBtn: document.getElementById("readerCloseBtn"),
    fontPxLabel: document.getElementById("fontPxLabel"),
    calmBgBtn: document.getElementById("calmBgBtn"),
    viewSearch: document.getElementById("viewSearch"),
    viewLibrary: document.getElementById("viewLibrary"),
    viewPath: document.getElementById("viewPath"),
    viewCheatSheet: document.getElementById("viewCheatSheet"),
    langSelect: document.getElementById("langSelect"),
    langSyncSelects: Array.from(document.querySelectorAll("[data-lang-sync]")),
    teachingToggleBtn: document.getElementById("teachingToggleBtn"),
    teachingToggleText: document.getElementById("teachingToggleText"),
    totalCountBadge: document.getElementById("totalCountBadge"),
    modeGoalBtn: document.getElementById("modeGoalBtn"),
    modeCommandBtn: document.getElementById("modeCommandBtn"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    drawerSearchInput: document.getElementById("drawerSearchInput"),
    drawerClearBtn: document.getElementById("drawerClearBtn"),
    openAllBtn: document.getElementById("openAllBtn"),
    heroSearchBtn: document.getElementById("heroSearchBtn"),
    categoryBar: document.getElementById("categoryBar"),
    resultsOverlay: document.getElementById("resultsOverlay"),
    resultsBackdrop: document.getElementById("resultsBackdrop"),
    closeDrawerBtn: document.getElementById("closeDrawerBtn"),
    presentationNav: document.getElementById("presentationNav"),
    prevSlideBtn: document.getElementById("prevSlideBtn"),
    nextSlideBtn: document.getElementById("nextSlideBtn"),
    slideIndicator: document.getElementById("slideIndicator"),
    resultCount: document.getElementById("resultCount"),
    commandList: document.getElementById("commandList"),
    detailCard: document.getElementById("detailCard"),
    mobileTocBtn: document.getElementById("mobileTocBtn"),
    libraryToc: document.getElementById("libraryToc"),
    tocCloseBtn: document.getElementById("tocCloseBtn"),
    tocBackdrop: document.getElementById("tocBackdrop"),
    libFilterInput: document.getElementById("libFilterInput"),
    libBookmarkFilterBtn: document.getElementById("libBookmarkFilterBtn"),
    libProgressBadge: document.getElementById("libProgressBadge"),
    libTocList: document.getElementById("libTocList"),
    libraryReader: document.getElementById("libraryReader"),
    pathProgressText: document.getElementById("pathProgressText"),
    pathProgressFill: document.getElementById("pathProgressFill"),
    pathStages: document.getElementById("pathStages"),
    csBookmarkFilterBtn: document.getElementById("csBookmarkFilterBtn"),
    csCountText: document.getElementById("csCountText"),
    csCategoryBar: document.getElementById("csCategoryBar"),
    cheatGrid: document.getElementById("cheatGrid")
  };

  let lastFocused = null;
  let lastScrollY = window.scrollY;
  let savedPosition = null;
  let positionSaveTimer = 0;

  function syncBackgroundEffect() {
    const privacyModal = document.getElementById("cookieModalOverlay");
    const enabled = state.view === "search" &&
      els.resultsOverlay.hidden &&
      els.readerPanel.hidden &&
      (!privacyModal || privacyModal.hidden) &&
      !state.calmBg &&
      !document.hidden;
    window.SYNDEX_BG?.setActive(enabled);
  }

  window.addEventListener("syndex:bg-ready", syncBackgroundEffect);
  document.addEventListener("visibilitychange", syncBackgroundEffect);

  function observePrivacyModal() {
    const privacyModal = document.getElementById("cookieModalOverlay");
    if (privacyModal) {
      new MutationObserver(syncBackgroundEffect).observe(privacyModal, {
        attributes: true,
        attributeFilter: ["hidden"]
      });
    }
    syncBackgroundEffect();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", observePrivacyModal, { once: true });
  } else {
    observePrivacyModal();
  }

  const MAX_QUERY_LEN = 100;

  function sanitizeQuery(val) {
    return typeof val === "string" ? val.slice(0, MAX_QUERY_LEN) : "";
  }

  function isAllowedLang(lang) {
    return typeof lang === "string" && Object.prototype.hasOwnProperty.call(LANG_META, lang);
  }

  function isAllowedView(view) {
    return typeof view === "string" && VALID_VIEWS.includes(view);
  }

  function canSavePrefs() {
    return Boolean(window.SYNDEX_CONSENT && window.SYNDEX_CONSENT.canUsePreferences());
  }

  function loadPreferences() {
    if (!canSavePrefs()) {
      state.bookmarks = new Set();
      state.progress = new Set();
      return null;
    }
    try {
      const bm = JSON.parse(localStorage.getItem(STORAGE_KEYS.bookmarks) || "[]");
      const pr = JSON.parse(localStorage.getItem(STORAGE_KEYS.progress) || "[]");
      state.bookmarks = new Set(Array.isArray(bm) ? bm : []);
      state.progress = new Set(Array.isArray(pr) ? pr : []);
      const theme = localStorage.getItem(STORAGE_KEYS.theme);
      if (theme === "dark" || theme === "light" || theme === "sepia") state.theme = theme;
      const px = Number(localStorage.getItem(STORAGE_KEYS.fontPx));
      if (px >= 16 && px <= 22) state.fontPx = px;
      const fam = localStorage.getItem(STORAGE_KEYS.fontFamily);
      if (fam === "sans" || fam === "serif") state.fontFamily = fam;
      const lh = localStorage.getItem(STORAGE_KEYS.lineHeight);
      if (lh === "1.6" || lh === "1.8" || lh === "1.75") state.lineHeight = lh;
      state.calmBg = localStorage.getItem(STORAGE_KEYS.calmBg) === "1";
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.lastPos) || "null");
    } catch (_) {
      return null;
    }
  }

  function persistPreferences() {
    if (!canSavePrefs()) return;
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify([...state.bookmarks]));
      localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify([...state.progress]));
      localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      localStorage.setItem(STORAGE_KEYS.fontPx, String(state.fontPx));
      localStorage.setItem(STORAGE_KEYS.fontFamily, state.fontFamily);
      localStorage.setItem(STORAGE_KEYS.lineHeight, state.lineHeight);
      localStorage.setItem(STORAGE_KEYS.calmBg, state.calmBg ? "1" : "0");
      const sameLesson = savedPosition?.lang === state.lang && savedPosition?.id === state.selectedId;
      const scrollY = state.view === "search" && sameLesson && Number.isFinite(savedPosition.scrollY)
        ? savedPosition.scrollY
        : Math.max(0, Math.round(window.scrollY));
      savedPosition = { lang: state.lang, id: state.selectedId, scrollY };
      localStorage.setItem(STORAGE_KEYS.lastPos, JSON.stringify(savedPosition));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function schedulePositionSave() {
    if (state.view === "search" || !canSavePrefs()) return;
    clearTimeout(positionSaveTimer);
    const view = state.view;
    const lang = state.lang;
    const id = state.selectedId;
    positionSaveTimer = window.setTimeout(() => {
      positionSaveTimer = 0;
      if (state.view === view && state.lang === lang && state.selectedId === id) persistPreferences();
    }, 300);
  }

  function restoreSavedPosition() {
    if (state.view === "search" || savedPosition?.lang !== state.lang || savedPosition?.id !== state.selectedId ||
      !Number.isFinite(savedPosition.scrollY) || savedPosition.scrollY <= 0) return false;
    clearTimeout(positionSaveTimer);
    const { lang, id, scrollY } = savedPosition;
    window.requestAnimationFrame(() => {
      if (state.view !== "search" && state.lang === lang && state.selectedId === id) {
        window.scrollTo({ top: scrollY, behavior: "auto" });
        persistPreferences();
      }
    });
    return true;
  }

  function applyReaderPrefs() {
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.style.setProperty("--reader-font-size", `${state.fontPx}px`);
    document.documentElement.style.setProperty("--reader-line-height", state.lineHeight);
    document.body.classList.remove("font-sans", "font-serif");
    document.body.classList.add(`font-${state.fontFamily}`);
    document.body.classList.toggle("calm-bg", state.calmBg);

    els.fontPxLabel.textContent = `${state.fontPx}px`;
    els.calmBgBtn.setAttribute("aria-pressed", String(state.calmBg));
    const themePills = document.querySelectorAll("[data-theme-set]");
    themePills.forEach((b) => b.classList.toggle("active", b.dataset.themeSet === state.theme));
    els.readerPanel.querySelectorAll("[data-font-family]").forEach((b) => {
      b.classList.toggle("active", b.dataset.fontFamily === state.fontFamily);
    });
    els.readerPanel.querySelectorAll("[data-line-height]").forEach((b) => {
      b.classList.toggle("active", b.dataset.lineHeight === state.lineHeight);
    });
    syncBackgroundEffect();
  }

  function setReaderPanelOpen(open) {
    els.readerPanel.hidden = !open;
    els.readerSettingsBtn.setAttribute("aria-expanded", String(open));
    els.mobileReaderFab.setAttribute("aria-expanded", String(open));
    syncBackgroundEffect();
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function itemKey(id) {
    return `${state.lang}:${id}`;
  }

  function getCurrentDataset() {
    return Array.isArray(window.SYNDEX_DATA[state.lang]) ? window.SYNDEX_DATA[state.lang] : [];
  }

  function loadLanguageScript(lang) {
    return new Promise((resolve, reject) => {
      if (Array.isArray(window.SYNDEX_DATA[lang])) {
        resolve(window.SYNDEX_DATA[lang]);
        return;
      }
      const meta = LANG_META[lang];
      if (!meta) {
        reject(new Error(`Unknown language: ${lang}`));
        return;
      }
      const existing = document.querySelector(`script[data-syndex-lang="${lang}"]`);
      if (existing) {
        existing.addEventListener("load", () => resolve(window.SYNDEX_DATA[lang] || []), { once: true });
        existing.addEventListener("error", () => reject(new Error(`Failed to load ${meta.file}`)), { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = meta.file;
      script.dataset.syndexLang = lang;
      script.onload = () => resolve(window.SYNDEX_DATA[lang] || []);
      script.onerror = () => reject(new Error(`Failed to load ${meta.file}`));
      document.body.appendChild(script);
    });
  }

  function updateUrlState(push = false) {
    try {
      const params = new URLSearchParams(window.location.search);
      const isSearchIdle = state.view === "search" && els.resultsOverlay.hidden;
      const keepSelectedId = Boolean(state.selectedId) && (state.view !== "search" || !els.resultsOverlay.hidden);

      if (state.view === "search" && els.resultsOverlay.hidden && !state.query.trim()) {
        params.delete("view");
      } else {
        params.set("view", state.view);
      }

      params.set("lang", state.lang);

      if (keepSelectedId) {
        params.set("id", state.selectedId);
      } else {
        params.delete("id");
      }

      if (state.query.trim()) {
        params.set("q", state.query.trim());
      } else {
        params.delete("q");
      }

      const cleanPath = window.location.pathname.replace(/\/index\.html$/i, "/") || "/";
      const qs = params.toString();
      const next = `${cleanPath}${qs ? `?${qs}` : ""}${window.location.hash}`;
      const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (next === current) return;
      const stateObj = { view: state.view, lang: state.lang, id: keepSelectedId ? state.selectedId : null };
      if (push) window.history.pushState(stateObj, "", next);
      else window.history.replaceState(stateObj, "", next);
    } catch (_) {
      // Ignore on file://
    }
  }

  function updateReadingProgress() {
    if (state.view === "search") {
      els.readingProgress.style.width = "0%";
      els.siteHeader.classList.remove("header-hidden");
      return;
    }
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    els.readingProgress.style.width = `${pct}%`;

    // Distraction-free auto-hide header when scrolling down in Library mode
    if (state.view === "library" && els.readerPanel.hidden) {
      const cur = window.scrollY;
      if (cur > 120 && cur > lastScrollY + 6) {
        els.siteHeader.classList.add("header-hidden");
      } else if (cur < lastScrollY - 6 || cur < 80) {
        els.siteHeader.classList.remove("header-hidden");
      }
      lastScrollY = cur;
    } else {
      els.siteHeader.classList.remove("header-hidden");
    }
  }

  function setView(view, pushHistory = true, syncUrl = true) {
    if (!VALID_VIEWS.includes(view)) view = "search";
    state.view = view;
    els.navTabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === view));
    els.viewSearch.hidden = view !== "search";
    els.viewLibrary.hidden = view !== "library";
    els.viewPath.hidden = view !== "path";
    els.viewCheatSheet.hidden = view !== "cheatsheet";
    document.body.classList.toggle("view-library-active", view === "library");
    if (view !== "search" && !els.resultsOverlay.hidden) closeDrawer(false, syncUrl);
    else if (view === "search" && !els.resultsOverlay.hidden) closeDrawer(false, syncUrl);
    closeMobileToc();
    els.siteHeader.classList.remove("header-hidden");
    window.scrollTo({ top: 0 });
    renderAll();
    if (syncUrl) updateUrlState(pushHistory);
    updateReadingProgress();
    syncBackgroundEffect();
  }

  async function switchLanguage(lang, initialId = null, pushHistory = true, syncUrl = true) {
    state.lang = isAllowedLang(lang) ? lang : "python";
    if (els.langSelect.value !== state.lang) els.langSelect.value = state.lang;
    els.langSyncSelects.forEach((sel) => { if (sel.value !== state.lang) sel.value = state.lang; });
    state.category = "ทั้งหมด";
    state.csCategory = "ทั้งหมด";
    state.loading = true;
    try {
      const data = await loadLanguageScript(state.lang);
      state.selectedId = initialId && data.some((i) => i.id === initialId) ? initialId : (data[0]?.id ?? null);
      state.loading = false;
      els.totalCountBadge.textContent = `${data.length} คำสั่ง`;
      renderAll();
      if (!restoreSavedPosition()) persistPreferences();
      if (syncUrl) updateUrlState(pushHistory);
      return data;
    } catch (_) {
      state.loading = false;
      els.totalCountBadge.textContent = "0 คำสั่ง";
      els.detailCard.innerHTML = `<div class="empty-detail">ไม่สามารถโหลด ${escapeHtml(LANG_META[state.lang].file)} ได้</div>`;
      return [];
    }
  }

  function getCategories(dataset) {
    const seen = new Set();
    const list = ["ทั้งหมด"];
    dataset.forEach((item) => {
      if (!seen.has(item.category)) { seen.add(item.category); list.push(item.category); }
    });
    return list;
  }

  function getLogicState(item) {
    if (!item || !item.logicExercise || !Array.isArray(item.logicExercise.blocks)) return null;
    if (!state.logicState[item.id]) resetLogicState(item);
    return state.logicState[item.id];
  }

  function resetLogicState(item) {
    if (!item || !item.logicExercise || !Array.isArray(item.logicExercise.blocks)) return;
    let shuffled = shuffleArray(item.logicExercise.blocks);
    const correct = item.logicExercise.correctOrder;
    if (shuffled.length > 1 && shuffled.every((b, i) => b === correct[i])) {
      shuffled = shuffleArray(item.logicExercise.blocks);
      if (shuffled.every((b, i) => b === correct[i])) shuffled.reverse();
    }
    state.logicState[item.id] = { pool: shuffled, picked: [] };
  }

  function filterSearchItems() {
    const q = state.query.trim().toLowerCase();
    return getCurrentDataset().filter((item) => {
      if (!state.teachingMode && state.category !== "ทั้งหมด" && item.category !== state.category) return false;
      if (!q || state.teachingMode) return true;
      if (state.mode === "goal") {
        return item.goals.some((g) => g.toLowerCase().includes(q)) || item.summary.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      }
      return item.command.toLowerCase().includes(q) || item.id.toLowerCase().includes(q) || item.pairings.some((p) => p.toLowerCase().includes(q));
    });
  }

  function buildCardHtml(item, opts = {}) {
    const showTeachingAlways = Boolean(opts.showTeachingAlways);
    const langLabel = LANG_META[state.lang]?.label || state.lang;
    const isBookmarked = state.bookmarks.has(itemKey(item.id));
    const isRead = state.progress.has(itemKey(item.id));

    let logicHtml = "";
    const logic = getLogicState(item);
    if (logic) {
      const correctOrder = item.logicExercise.correctOrder;
      const isComplete = logic.picked.length === correctOrder.length;
      const isCorrect = isComplete && logic.picked.every((b, i) => b === correctOrder[i]);
      let feedbackHtml = "";
      if (isComplete && isCorrect) {
        feedbackHtml = `<div class="logic-feedback success">เรียงลำดับความคิดถูกต้อง ดูโครงสร้างโค้ดเปล่าที่ได้ด้านล่าง</div><pre class="code-block"><code>${escapeHtml(item.logicExercise.resultHint)}</code></pre>`;
      } else if (isComplete && !isCorrect) {
        feedbackHtml = `<div class="logic-feedback error">ลำดับยังไม่ถูกต้อง ลองกดนำออกหรือกด "เริ่มเรียงใหม่"</div>`;
      }
      const answerHtml = logic.picked.length
        ? logic.picked.map((t, i) => `<button type="button" class="logic-block selected-step" data-action="unpick" data-id="${escapeHtml(item.id)}" data-index="${i}"><span class="step-num">${i + 1}</span><span>${escapeHtml(t)}</span></button>`).join("")
        : `<div class="logic-answer-empty">คลิกบล็อกขั้นตอนด้านล่างเพื่อนำมาเรียงตามลำดับ 1, 2, 3...</div>`;
      const poolHtml = logic.pool.map((t, i) => `<button type="button" class="logic-block" data-action="pick" data-id="${escapeHtml(item.id)}" data-index="${i}"><span>${escapeHtml(t)}</span></button>`).join("");
      logicHtml = `
        <section class="card-section">
          <div class="logic-box">
            <div class="logic-head">
              <h3 class="section-label">5. Mini Logic Builder</h3>
              <button type="button" class="reset-btn" data-action="reset-logic" data-id="${escapeHtml(item.id)}">เริ่มเรียงใหม่</button>
            </div>
            <p class="logic-prompt">${escapeHtml(item.logicExercise.prompt)}</p>
            <p class="logic-sublabel">ลำดับที่คุณเรียง (คลิกเพื่อนำออก):</p>
            <div class="logic-answer">${answerHtml}</div>
            ${logic.pool.length ? `<p class="logic-sublabel">ตัวเลือกขั้นตอน:</p><div class="logic-pool">${poolHtml}</div>` : ""}
            ${feedbackHtml}
          </div>
        </section>`;
    }

    const teachingBox = item.teachingNote
      ? `<section class="card-section"><div class="teaching-note-box${showTeachingAlways ? "" : " only-teaching"}"><h3 class="section-label">ประเด็นสำหรับอธิบาย/เปรียบเทียบ (Teaching Note)</h3><p class="teaching-note-text">${escapeHtml(item.teachingNote)}</p></div></section>`
      : "";

    return `
      <div class="card-head">
        <div>
          <h2 class="card-command">${escapeHtml(item.command)}</h2>
          <div class="card-badges">
            <span class="card-lang-badge">${escapeHtml(langLabel)}</span>
            <span class="card-category">${escapeHtml(item.category)}</span>
          </div>
        </div>
        <div class="card-actions">
          <button type="button" class="action-btn${isBookmarked ? " active" : ""}" data-action="bookmark" data-id="${escapeHtml(item.id)}">${isBookmarked ? "บันทึกแล้ว" : "คั่นหน้า"}</button>
          <button type="button" class="action-btn${isRead ? " read-done" : ""}" data-action="progress" data-id="${escapeHtml(item.id)}">${isRead ? "อ่านแล้ว" : "ทำเครื่องหมายว่าอ่านแล้ว"}</button>
        </div>
      </div>
      ${teachingBox}
      <section class="card-section">
        <h3 class="section-label">1. ความหมายภาษาคน</h3>
        <p class="summary-text">${escapeHtml(item.summary)}</p>
        <div class="goal-tags">${item.goals.map((g) => `<span class="goal-tag">${escapeHtml(g)}</span>`).join("")}</div>
      </section>
      <section class="card-section">
        <h3 class="section-label">2. โครงสร้างเปล่า (Skeleton)</h3>
        <pre class="code-block"><code>${escapeHtml(item.skeleton)}</code></pre>
      </section>
      <section class="card-section">
        <h3 class="section-label">3. ใช้คู่กับอะไรได้บ้าง (Pattern Pairing)</h3>
        <div class="pairing-list">${item.pairings.map((p) => `<span class="pairing-chip">${escapeHtml(p)}</span>`).join("")}</div>
      </section>
      <section class="card-section">
        <div class="trap-box">
          <h3 class="section-label">4. จุดที่คนมักเขียนผิด (Common Traps)</h3>
          <ul class="trap-list">${item.traps.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
        </div>
      </section>
      ${logicHtml}`;
  }

  function renderSearchModal() {
    const dataset = getCurrentDataset();
    els.categoryBar.innerHTML = getCategories(dataset)
      .map((c) => `<button type="button" class="cat-pill${c === state.category ? " active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`)
      .join("");
    const filtered = filterSearchItems();
    els.resultCount.textContent = `${filtered.length} รายการ`;
    if (!filtered.length) {
      els.commandList.innerHTML = `<div class="empty-list">ไม่พบคำสั่งที่ตรงกับคำค้น</div>`;
      els.detailCard.innerHTML = `<div class="empty-detail">ยังไม่มีคำสั่งที่ตรงกับการค้นหาในขณะนี้</div>`;
      els.presentationNav.hidden = true;
      return;
    }
    if (!filtered.some((i) => i.id === state.selectedId)) state.selectedId = filtered[0].id;
    els.commandList.innerHTML = filtered
      .map((i) => `<button type="button" class="command-item${i.id === state.selectedId ? " active" : ""}" role="option" aria-selected="${i.id === state.selectedId}" data-id="${escapeHtml(i.id)}"><span class="command-item-name">${escapeHtml(i.command)}</span><span class="command-item-cat">${escapeHtml(i.category)}</span></button>`)
      .join("");
    els.presentationNav.hidden = !state.teachingMode;
    if (state.teachingMode) {
      const idx = Math.max(0, filtered.findIndex((i) => i.id === state.selectedId));
      els.slideIndicator.textContent = `${idx + 1} / ${filtered.length}`;
      els.prevSlideBtn.disabled = idx <= 0;
      els.nextSlideBtn.disabled = idx >= filtered.length - 1;
    }
    const activeItem = filtered.find((d) => d.id === state.selectedId);
    els.detailCard.innerHTML = activeItem ? buildCardHtml(activeItem, { showTeachingAlways: false }) : "";
  }

  function getLibraryFiltered() {
    const q = state.libFilter.trim().toLowerCase();
    return getCurrentDataset().filter((item) => {
      if (state.libBookmarksOnly && !state.bookmarks.has(itemKey(item.id))) return false;
      if (!q) return true;
      return item.command.toLowerCase().includes(q) || item.category.toLowerCase().includes(q) || item.goals.some((g) => g.toLowerCase().includes(q));
    });
  }

  function renderLibrary() {
    const dataset = getCurrentDataset();
    const readCount = dataset.filter((i) => state.progress.has(itemKey(i.id))).length;
    els.libProgressBadge.textContent = `อ่านแล้ว ${readCount}/${dataset.length}`;
    els.libBookmarkFilterBtn.setAttribute("aria-pressed", String(state.libBookmarksOnly));

    const filtered = getLibraryFiltered();
    if (!filtered.length) {
      els.libTocList.innerHTML = `<div class="empty-list">ไม่พบรายการที่ตรงเงื่อนไข</div>`;
      els.libraryReader.innerHTML = `<div class="empty-detail">ลองล้างตัวกรองหรือปิดตัวกรอง "ที่บันทึกไว้"</div>`;
      return;
    }
    if (!filtered.some((i) => i.id === state.selectedId)) state.selectedId = filtered[0].id;

    const groups = new Map();
    filtered.forEach((item) => {
      if (!groups.has(item.category)) groups.set(item.category, []);
      groups.get(item.category).push(item);
    });
    els.libTocList.innerHTML = [...groups.entries()]
      .map(([cat, items]) => `<details class="toc-group" open><summary>${escapeHtml(cat)} (${items.length})</summary><div class="toc-items">${items.map((it) => `<button type="button" class="toc-item${it.id === state.selectedId ? " active" : ""}" data-lib-id="${escapeHtml(it.id)}"><span>${escapeHtml(it.command)}</span>${state.progress.has(itemKey(it.id)) ? `<span class="toc-status">อ่านแล้ว</span>` : ""}</button>`).join("")}</div></details>`)
      .join("");

    const idx = filtered.findIndex((i) => i.id === state.selectedId);
    const activeItem = filtered[idx];
    const prevItem = idx > 0 ? filtered[idx - 1] : null;
    const nextItem = idx < filtered.length - 1 ? filtered[idx + 1] : null;
    const navHtml = (cls) => `<div class="reader-nav-row ${cls}"><button type="button" class="nav-slide-btn" data-lib-id="${prevItem ? escapeHtml(prevItem.id) : ""}" ${prevItem ? "" : "disabled"}>บทก่อนหน้า</button><button type="button" class="nav-slide-btn" data-lib-id="${nextItem ? escapeHtml(nextItem.id) : ""}" ${nextItem ? "" : "disabled"}>บทถัดไป</button></div>`;

    els.libraryReader.innerHTML = `${navHtml("top")}${buildCardHtml(activeItem, { showTeachingAlways: true })}${navHtml("bottom")}`;
  }

  function classifyStage(category) {
    if (/พื้นฐาน|ตัวแปร/.test(category)) return 0;
    if (/ตัวดำเนินการ|ข้อความ|เงื่อนไข|ทำซ้ำ/.test(category)) return 1;
    if (/โครงสร้างข้อมูล|อาร์เรย์/.test(category)) return 2;
    if (/ฟังก์ชัน|ข้อผิดพลาด|ไฟล์|OOP|โมดูล|เครื่องมือ/.test(category)) return 3;
    return 4;
  }

  function renderPath() {
    const dataset = getCurrentDataset();
    const total = dataset.length;
    const done = dataset.filter((i) => state.progress.has(itemKey(i.id))).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    els.pathProgressText.textContent = `${done} / ${total} รายการ (${pct}%)`;
    els.pathProgressFill.style.width = `${pct}%`;

    const titles = [
      "ขั้น 1: พื้นฐานและการรับ-แสดงผล",
      "ขั้น 2: ตัวดำเนินการ ข้อความ เงื่อนไข และลูป",
      "ขั้น 3: โครงสร้างข้อมูลและอัลกอริทึม",
      "ขั้น 4: ฟังก์ชัน การจัดการไฟล์ ข้อผิดพลาด และ OOP",
      "ขั้น 5: Pandas สถิติ และการประยุกต์"
    ];
    const buckets = [[], [], [], [], []];
    dataset.forEach((i) => buckets[classifyStage(i.category)].push(i));

    els.pathStages.innerHTML = buckets
      .map((items, sIdx) => {
        if (!items.length) return "";
        const sDone = items.filter((i) => state.progress.has(itemKey(i.id))).length;
        return `<section class="path-stage"><div class="path-stage-head"><h3>${titles[sIdx]}</h3><span class="result-count">${sDone} / ${items.length}</span></div><div class="path-items">${items.map((item) => {
          const isRead = state.progress.has(itemKey(item.id));
          const isBm = state.bookmarks.has(itemKey(item.id));
          return `<div class="path-card${isRead ? " is-read" : ""}"><button type="button" class="path-card-cmd" data-open-lib="${escapeHtml(item.id)}">${escapeHtml(item.command)}</button><p class="path-card-sum">${escapeHtml(item.summary)}</p><div class="path-card-actions"><button type="button" class="action-btn${isRead ? " read-done" : ""}" data-action="progress" data-id="${escapeHtml(item.id)}">${isRead ? "อ่านแล้ว" : "ทำเครื่องหมายว่าอ่านแล้ว"}</button><button type="button" class="action-btn${isBm ? " active" : ""}" data-action="bookmark" data-id="${escapeHtml(item.id)}">${isBm ? "บันทึกแล้ว" : "คั่นหน้า"}</button></div></div>`;
        }).join("")}</div></section>`;
      })
      .join("");
  }

  function renderCheatSheet() {
    const dataset = getCurrentDataset();
    els.csBookmarkFilterBtn.setAttribute("aria-pressed", String(state.csBookmarksOnly));
    els.csCategoryBar.innerHTML = getCategories(dataset)
      .map((c) => `<button type="button" class="cat-pill${c === state.csCategory ? " active" : ""}" data-cs-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`)
      .join("");
    const filtered = dataset.filter((i) => {
      if (state.csCategory !== "ทั้งหมด" && i.category !== state.csCategory) return false;
      if (state.csBookmarksOnly && !state.bookmarks.has(itemKey(i.id))) return false;
      return true;
    });
    els.csCountText.textContent = `${filtered.length} รายการ`;
    els.cheatGrid.innerHTML = filtered.length
      ? filtered.map((item) => {
          const isBm = state.bookmarks.has(itemKey(item.id));
          const preview = item.skeleton.split("\n").slice(0, 5).join("\n");
          return `<div class="cheat-card" role="button" tabindex="0" data-open-modal="${escapeHtml(item.id)}"><div class="cheat-card-top"><span class="cheat-card-cmd">${escapeHtml(item.command)}</span><button type="button" class="action-btn${isBm ? " active" : ""}" data-action="bookmark" data-id="${escapeHtml(item.id)}">${isBm ? "บันทึกแล้ว" : "คั่นหน้า"}</button></div><div class="cheat-card-sum">${escapeHtml(item.summary)}</div><pre><code>${escapeHtml(preview)}</code></pre></div>`;
        }).join("")
      : `<div class="empty-detail">ไม่พบรายการที่ตรงตัวกรอง</div>`;
  }

  function renderAll() {
    if (state.loading) return;
    renderSearchModal();
    if (state.view === "library") renderLibrary();
    if (state.view === "path") renderPath();
    if (state.view === "cheatsheet") renderCheatSheet();
  }

  function openDrawer(moveFocus = false) {
    if (els.resultsOverlay.hidden) lastFocused = document.activeElement;
    els.resultsOverlay.hidden = false;
    document.body.classList.add("drawer-open");
    els.drawerSearchInput.value = state.query;
    els.drawerSearchInput.placeholder = PLACEHOLDERS[state.mode];
    els.drawerClearBtn.hidden = !state.query;
    renderSearchModal();
    if (moveFocus) els.closeDrawerBtn.focus();
    syncBackgroundEffect();
  }

  function closeDrawer(restoreFocus = true, syncUrl = true) {
    if (els.resultsOverlay.hidden) return;
    els.resultsOverlay.hidden = true;
    document.body.classList.remove("drawer-open");
    if (state.teachingMode) {
      state.teachingMode = false;
      document.body.classList.remove("teaching-mode");
      els.teachingToggleBtn.classList.remove("active");
      els.teachingToggleBtn.setAttribute("aria-pressed", "false");
      els.teachingToggleText.textContent = "โหมดผู้สอน";
    }
    if (restoreFocus && lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    if (syncUrl) updateUrlState(false);
    syncBackgroundEffect();
  }

  function closeMobileToc() {
    els.libraryToc.classList.remove("open");
    els.tocBackdrop.hidden = true;
  }

  function syncQuery(val) {
    const clean = sanitizeQuery(val);
    state.query = clean;
    if (els.searchInput.value !== clean) els.searchInput.value = clean;
    if (els.drawerSearchInput.value !== clean) els.drawerSearchInput.value = clean;
    const empty = !clean;
    els.clearSearchBtn.hidden = empty;
    els.drawerClearBtn.hidden = empty;
    renderSearchModal();
    updateUrlState();
  }

  function handleCardAction(target) {
    const action = target.dataset.action;
    const id = target.dataset.id || state.selectedId;
    if (!id) return;
    if (action === "bookmark") {
      const k = itemKey(id);
      if (state.bookmarks.has(k)) state.bookmarks.delete(k); else state.bookmarks.add(k);
      persistPreferences();
      renderAll();
      return;
    }
    if (action === "progress") {
      const k = itemKey(id);
      if (state.progress.has(k)) state.progress.delete(k); else state.progress.add(k);
      persistPreferences();
      renderAll();
      return;
    }
    const item = getCurrentDataset().find((d) => d.id === id);
    const logic = getLogicState(item);
    if (!logic) return;
    if (action === "pick") {
      const [chosen] = logic.pool.splice(Number(target.dataset.index), 1);
      if (chosen !== undefined) logic.picked.push(chosen);
      renderAll();
    } else if (action === "unpick") {
      const [removed] = logic.picked.splice(Number(target.dataset.index), 1);
      if (removed !== undefined) logic.pool.push(removed);
      renderAll();
    } else if (action === "reset-logic") {
      resetLogicState(item);
      renderAll();
    }
  }

  function stepLibrary(delta) {
    const filtered = getLibraryFiltered();
    if (!filtered.length) return;
    const idx = Math.max(0, filtered.findIndex((i) => i.id === state.selectedId));
    const nextIdx = Math.min(filtered.length - 1, Math.max(0, idx + delta));
    if (nextIdx === idx) return;
    state.selectedId = filtered[nextIdx].id;
    renderLibrary();
    persistPreferences();
    updateUrlState(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stepSlide(delta) {
    const filtered = filterSearchItems();
    if (!filtered.length) return;
    const idx = Math.max(0, filtered.findIndex((i) => i.id === state.selectedId));
    const nextIdx = Math.min(filtered.length - 1, Math.max(0, idx + delta));
    state.selectedId = filtered[nextIdx].id;
    renderSearchModal();
    persistPreferences();
    updateUrlState(true);
  }

  function setMode(mode) {
    state.mode = mode;
    const isGoal = mode === "goal";
    els.modeGoalBtn.classList.toggle("active", isGoal);
    els.modeGoalBtn.setAttribute("aria-selected", String(isGoal));
    els.modeCommandBtn.classList.toggle("active", !isGoal);
    els.modeCommandBtn.setAttribute("aria-selected", String(!isGoal));
    els.searchInput.placeholder = PLACEHOLDERS[mode];
    els.drawerSearchInput.placeholder = PLACEHOLDERS[mode];
    renderSearchModal();
  }

  // Event bindings
  window.addEventListener("scroll", () => {
    updateReadingProgress();
    schedulePositionSave();
  }, { passive: true });
  els.navTabs.forEach((tab) => tab.addEventListener("click", () => setView(tab.dataset.view)));

  document.querySelectorAll(".hero-header [data-theme-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.themeSet;
      applyReaderPrefs();
      persistPreferences();
    });
  });

  const thumbTocBtn = document.getElementById("thumbTocBtn");
  const thumbPrevBtn = document.getElementById("thumbPrevBtn");
  const thumbNextBtn = document.getElementById("thumbNextBtn");
  const thumbSettingsBtn = document.getElementById("thumbSettingsBtn");
  if (thumbTocBtn) thumbTocBtn.addEventListener("click", () => { els.libraryToc.classList.add("open"); els.tocBackdrop.hidden = false; });
  if (thumbPrevBtn) thumbPrevBtn.addEventListener("click", () => stepLibrary(-1));
  if (thumbNextBtn) thumbNextBtn.addEventListener("click", () => stepLibrary(1));
  if (thumbSettingsBtn) thumbSettingsBtn.addEventListener("click", () => setReaderPanelOpen(els.readerPanel.hidden));

  // Tap reading area to reveal auto-hidden header
  els.libraryReader.addEventListener("click", (e) => {
    if (!e.target.closest("button, a, input, select")) {
      els.siteHeader.classList.remove("header-hidden");
    }
  });

  els.readerSettingsBtn.addEventListener("click", () => setReaderPanelOpen(els.readerPanel.hidden));
  els.mobileReaderFab.addEventListener("click", () => setReaderPanelOpen(els.readerPanel.hidden));
  els.readerCloseBtn.addEventListener("click", () => setReaderPanelOpen(false));
  els.readerPanel.addEventListener("click", (e) => {
    const themeBtn = e.target.closest("[data-theme-set]");
    if (themeBtn) { state.theme = themeBtn.dataset.themeSet; applyReaderPrefs(); persistPreferences(); return; }
    const stepBtn = e.target.closest("[data-font-step]");
    if (stepBtn) { state.fontPx = Math.min(22, Math.max(16, state.fontPx + Number(stepBtn.dataset.fontStep))); applyReaderPrefs(); persistPreferences(); return; }
    const resetBtn = e.target.closest("[data-font-reset]");
    if (resetBtn) { state.fontPx = 18; applyReaderPrefs(); persistPreferences(); return; }
    const famBtn = e.target.closest("[data-font-family]");
    if (famBtn) { state.fontFamily = famBtn.dataset.fontFamily; applyReaderPrefs(); persistPreferences(); return; }
    const lhBtn = e.target.closest("[data-line-height]");
    if (lhBtn) { state.lineHeight = lhBtn.dataset.lineHeight; applyReaderPrefs(); persistPreferences(); }
  });
  els.calmBgBtn.addEventListener("click", () => { state.calmBg = !state.calmBg; applyReaderPrefs(); persistPreferences(); });

  els.langSelect.addEventListener("change", (e) => switchLanguage(e.target.value));
  els.langSyncSelects.forEach((sel) => sel.addEventListener("change", (e) => switchLanguage(e.target.value)));
  els.modeGoalBtn.addEventListener("click", () => setMode("goal"));
  els.modeCommandBtn.addEventListener("click", () => setMode("command"));
  els.teachingToggleBtn.addEventListener("click", () => {
    state.teachingMode = !state.teachingMode;
    document.body.classList.toggle("teaching-mode", state.teachingMode);
    els.teachingToggleBtn.classList.toggle("active", state.teachingMode);
    els.teachingToggleBtn.setAttribute("aria-pressed", String(state.teachingMode));
    els.teachingToggleText.textContent = state.teachingMode ? "ออกจากโหมดสอน" : "โหมดผู้สอน";
    if (state.teachingMode) openDrawer(true); else renderSearchModal();
  });

  els.searchInput.addEventListener("input", (e) => { syncQuery(e.target.value); if (e.target.value.trim()) openDrawer(false); });
  els.searchInput.addEventListener("keydown", (e) => { if (e.key === "Enter") openDrawer(true); });
  els.drawerSearchInput.addEventListener("input", (e) => syncQuery(e.target.value));
  els.clearSearchBtn.addEventListener("click", () => { syncQuery(""); els.searchInput.focus(); });
  els.drawerClearBtn.addEventListener("click", () => { syncQuery(""); els.drawerSearchInput.focus(); });
  els.heroSearchBtn.addEventListener("click", () => openDrawer(true));
  els.openAllBtn.addEventListener("click", () => openDrawer(true));
  els.closeDrawerBtn.addEventListener("click", () => closeDrawer(true));
  els.resultsBackdrop.addEventListener("click", () => closeDrawer(true));
  els.prevSlideBtn.addEventListener("click", () => stepSlide(-1));
  els.nextSlideBtn.addEventListener("click", () => stepSlide(1));
  els.categoryBar.addEventListener("click", (e) => { const b = e.target.closest(".cat-pill"); if (b) { state.category = b.dataset.cat; renderSearchModal(); } });
  els.commandList.addEventListener("click", (e) => { const b = e.target.closest(".command-item"); if (b) { state.selectedId = b.dataset.id; renderSearchModal(); persistPreferences(); updateUrlState(true); } });

  els.mobileTocBtn.addEventListener("click", () => { els.libraryToc.classList.add("open"); els.tocBackdrop.hidden = false; });
  els.tocCloseBtn.addEventListener("click", closeMobileToc);
  els.tocBackdrop.addEventListener("click", closeMobileToc);
  els.libFilterInput.addEventListener("input", (e) => { state.libFilter = e.target.value; renderLibrary(); });
  els.libBookmarkFilterBtn.addEventListener("click", () => { state.libBookmarksOnly = !state.libBookmarksOnly; renderLibrary(); });
  els.viewLibrary.addEventListener("click", (e) => {
    const libBtn = e.target.closest("[data-lib-id]");
    if (libBtn && libBtn.dataset.libId) { state.selectedId = libBtn.dataset.libId; closeMobileToc(); renderLibrary(); persistPreferences(); updateUrlState(true); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const act = e.target.closest("[data-action]");
    if (act) handleCardAction(act);
  });

  els.viewPath.addEventListener("click", (e) => {
    const act = e.target.closest("[data-action]");
    if (act) { handleCardAction(act); return; }
    const openLib = e.target.closest("[data-open-lib]");
    if (openLib) { state.selectedId = openLib.dataset.openLib; setView("library"); }
  });

  els.csBookmarkFilterBtn.addEventListener("click", () => { state.csBookmarksOnly = !state.csBookmarksOnly; renderCheatSheet(); });
  els.csCategoryBar.addEventListener("click", (e) => { const p = e.target.closest("[data-cs-cat]"); if (p) { state.csCategory = p.dataset.csCat; renderCheatSheet(); } });
  els.cheatGrid.addEventListener("click", (e) => {
    const act = e.target.closest("[data-action]");
    if (act) { e.stopPropagation(); handleCardAction(act); return; }
    const card = e.target.closest("[data-open-modal]");
    if (card) { state.selectedId = card.dataset.openModal; state.category = "ทั้งหมด"; openDrawer(true); updateUrlState(true); }
  });
  els.detailCard.addEventListener("click", (e) => { const act = e.target.closest("[data-action]"); if (act) handleCardAction(act); });

  document.addEventListener("keydown", (e) => {
    const typing = e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT");
    if (e.key === "Escape") {
      if (!els.readerPanel.hidden) { setReaderPanelOpen(false); return; }
      if (!els.resultsOverlay.hidden) { closeDrawer(true); return; }
    }
    if (state.view === "library" && els.resultsOverlay.hidden && !typing) {
      if (e.key === "ArrowLeft") { stepLibrary(-1); return; }
      if (e.key === "ArrowRight") { stepLibrary(1); return; }
    }
    if (state.teachingMode && !els.resultsOverlay.hidden) {
      if (e.key === "ArrowLeft") stepSlide(-1);
      if (e.key === "ArrowRight") stepSlide(1);
    }
    if (els.resultsOverlay.hidden) return;
    if (e.key === "Tab") {
      const drawer = els.resultsOverlay.querySelector(".results-drawer");
      const focusable = Array.from(drawer.querySelectorAll('a[href], button:not([disabled]):not([hidden]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (!drawer.contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !state.teachingMode) {
      const items = Array.from(els.commandList.querySelectorAll(".command-item"));
      if (!items.length) return;
      const idx = items.indexOf(document.activeElement);
      if (idx !== -1 || document.activeElement === els.drawerSearchInput) {
        e.preventDefault();
        const delta = e.key === "ArrowDown" ? 1 : -1;
        items[idx === -1 ? (delta > 0 ? 0 : items.length - 1) : (idx + delta + items.length) % items.length].focus();
      }
    }
    if (e.key === "Enter" && document.activeElement?.classList.contains("command-item")) {
      e.preventDefault();
      document.activeElement.click();
    }
  });

  window.addEventListener("syndex:consent-change", (e) => {
    if (!e.detail || !e.detail.preferences) {
      state.bookmarks = new Set();
      state.progress = new Set();
      if (e.detail?.cleared) {
        state.theme = "dark";
        state.fontPx = 18;
        state.fontFamily = "sans";
        state.lineHeight = "1.75";
        state.calmBg = false;
        applyReaderPrefs();
      }
    } else {
      persistPreferences();
    }
    renderAll();
  });

  window.addEventListener("popstate", async () => {
    const p = new URLSearchParams(window.location.search);
    const v = p.get("view");
    const l = p.get("lang");
    const id = p.get("id");
    const q = sanitizeQuery(p.get("q") || "");
    state.query = q;
    els.searchInput.value = q;
    els.drawerSearchInput.value = q;
    els.clearSearchBtn.hidden = !q;
    els.drawerClearBtn.hidden = !q;
    setView(isAllowedView(v) ? v : "search", false, false);
    await switchLanguage(isAllowedLang(l) ? l : state.lang, id, false, false);
    if (state.view === "search") {
      if (id || q) openDrawer(false);
      else closeDrawer(false, false);
    }
    updateUrlState(false);
  });

  // Boot
  const savedPos = loadPreferences();
  savedPosition = savedPos && typeof savedPos === "object" ? savedPos : null;
  applyReaderPrefs();

  const initParams = new URLSearchParams(window.location.search);
  const initView = initParams.get("view");
  const hasExplicitId = Boolean(initParams.get("id"));
  const rawLang = initParams.get("lang") || savedPos?.lang;
  const initId = initParams.get("id") || savedPos?.id;
  const initQuery = sanitizeQuery(initParams.get("q") || "");

  if (isAllowedView(initView)) state.view = initView;
  if (isAllowedLang(rawLang)) state.lang = rawLang;
  if (initQuery) {
    state.query = initQuery;
    els.searchInput.value = initQuery;
    els.drawerSearchInput.value = initQuery;
    els.clearSearchBtn.hidden = false;
    els.drawerClearBtn.hidden = false;
  }

  setView(state.view, false, false);
  switchLanguage(state.lang, initId, false, false).then(() => {
    if (state.view === "search" && (hasExplicitId || initQuery)) {
      openDrawer(false);
    }
    updateUrlState(false);
  });
})();
