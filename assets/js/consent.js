(() => {
  const CONSENT_KEY = "syndex_cookie_consent_v1";
  const PREF_KEYS = [
    "syndex_bookmarks_v1",
    "syndex_progress_v1",
    "syndex_font_size_v1",
    "syndex_font_px_v1",
    "syndex_font_family_v1",
    "syndex_line_height_v1",
    "syndex_theme_v1",
    "syndex_last_pos_v1",
    "syndex_calm_bg_v1"
  ];

  function readConsent() {
    try {
      const raw = window.localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return {
        necessary: true,
        preferences: Boolean(parsed.preferences),
        thirdParty: false,
        updatedAt: parsed.updatedAt || null
      };
    } catch (_) {
      return null;
    }
  }

  function clearPreferenceStorage() {
    try {
      PREF_KEYS.forEach((k) => window.localStorage.removeItem(k));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveConsent(preferences) {
    const record = {
      necessary: true,
      preferences: Boolean(preferences),
      thirdParty: false,
      updatedAt: new Date().toISOString()
    };
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
    } catch (_) {
      // Ignore storage errors
    }
    if (!record.preferences) {
      clearPreferenceStorage();
    }
    hideBanner();
    closeModal();
    window.dispatchEvent(new CustomEvent("syndex:consent-change", { detail: record }));
  }

  function canUsePreferences() {
    const c = readConsent();
    return Boolean(c && c.preferences);
  }

  function clearAllLocalData() {
    try {
      clearPreferenceStorage();
      window.localStorage.removeItem(CONSENT_KEY);
    } catch (_) {
      // Ignore storage errors
    }
    window.dispatchEvent(
      new CustomEvent("syndex:consent-change", {
        detail: { necessary: true, preferences: false, thirdParty: false, cleared: true }
      })
    );
    showBanner();
  }

  // Create Banner & Modal DOM
  const banner = document.createElement("aside");
  banner.className = "cookie-banner";
  banner.id = "cookieBanner";
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-label", "การแจ้งเตือนคุกกี้และพื้นที่จัดเก็บในเบราว์เซอร์");
  banner.hidden = true;
  banner.innerHTML = `
    <div class="cookie-banner-text">
      <strong>คุกกี้และพื้นที่จัดเก็บในเบราว์เซอร์ (localStorage)</strong>
      <span>SynDex ใช้พื้นที่จัดเก็บในเบราว์เซอร์เพื่อจดจำธีม ที่คั่นหน้า ความคืบหน้าการอ่าน และขนาดตัวอักษร โดยไม่มีการโฆษณาหรือตัวติดตามข้อมูล</span>
    </div>
    <div class="cookie-banner-actions">
      <button type="button" class="cookie-btn cookie-btn-ghost" id="cookieSettingsOpenBtn">ตั้งค่าความเป็นส่วนตัว</button>
      <button type="button" class="cookie-btn cookie-btn-secondary" id="cookieNecessaryBtn">เฉพาะที่จำเป็น</button>
      <button type="button" class="cookie-btn cookie-btn-primary" id="cookieAcceptAllBtn">ยอมรับทั้งหมด</button>
    </div>
  `;

  const modalOverlay = document.createElement("div");
  modalOverlay.className = "cookie-modal-overlay";
  modalOverlay.id = "cookieModalOverlay";
  modalOverlay.hidden = true;
  modalOverlay.innerHTML = `
    <div class="cookie-modal-backdrop" id="cookieModalBackdrop"></div>
    <section class="cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookieModalTitle">
      <div class="cookie-modal-head">
        <h2 id="cookieModalTitle">ตั้งค่าคุกกี้และพื้นที่จัดเก็บในเบราว์เซอร์ (localStorage)</h2>
        <button type="button" class="drawer-close-btn" id="cookieModalCloseBtn" aria-label="ปิดหน้าต่างตั้งค่าความเป็นส่วนตัว">ปิด</button>
      </div>
      <div class="cookie-modal-body">
        <div class="cookie-item">
          <div class="cookie-item-info">
            <h3>1. จำเป็นต่อการทำงาน</h3>
            <p>ใช้บันทึกสถานะความยินยอมไว้ใน localStorage เพื่อให้ระบบไม่แสดงแถบแจ้งเตือนซ้ำ (เปิดตลอด ปิดไม่ได้)</p>
          </div>
          <label class="cookie-switch" aria-label="จำเป็นต่อการทำงาน">
            <input type="checkbox" checked disabled>
            <span class="cookie-slider"></span>
          </label>
        </div>

        <div class="cookie-item">
          <div class="cookie-item-info">
            <h3>2. จดจำการตั้งค่าและการอ่าน</h3>
            <p>บันทึกธีม (Dark/Light/Sepia), ฟอนต์, ขนาดตัวอักษร, Bookmarks, Progress และตำแหน่งที่อ่านค้างไว้ลง localStorage (หากปิด ระบบจะลบค่ากลุ่มนี้ทันที)</p>
          </div>
          <label class="cookie-switch" aria-label="จดจำการตั้งค่าและการเรียนรู้">
            <input type="checkbox" id="cookiePrefToggle">
            <span class="cookie-slider"></span>
          </label>
        </div>

        <div class="cookie-item">
          <div class="cookie-item-info">
            <h3>3. โฆษณา ตัวติดตาม และทรัพยากรภายนอก</h3>
            <p>SynDex ทำงานแบบ Static 100% บนเบราว์เซอร์ ไม่มีการโหลดสคริปต์ภายนอก ไม่มีการโฆษณา และไม่มีการติดตามข้อมูล</p>
          </div>
          <label class="cookie-switch" aria-label="การติดตามจากบุคคลที่สาม">
            <input type="checkbox" disabled>
            <span class="cookie-slider"></span>
          </label>
        </div>
      </div>
      <div class="cookie-modal-foot">
        <button type="button" class="cookie-btn cookie-btn-secondary" id="cookieModalRejectBtn">เฉพาะที่จำเป็น</button>
        <button type="button" class="cookie-btn cookie-btn-primary" id="cookieModalSaveBtn">บันทึกการตั้งค่า</button>
      </div>
    </section>
  `;

  let lastFocused = null;

  function showBanner() {
    banner.hidden = false;
  }

  function hideBanner() {
    banner.hidden = true;
  }

  function getModalFocusable() {
    return Array.from(
      modalOverlay.querySelectorAll('button:not([disabled]), input:not([disabled])')
    ).filter((el) => el.offsetParent !== null);
  }

  function openModal() {
    lastFocused = document.activeElement;
    const current = readConsent();
    const prefToggle = modalOverlay.querySelector("#cookiePrefToggle");
    if (prefToggle) prefToggle.checked = current ? current.preferences : false;
    modalOverlay.hidden = false;
    const closeBtn = modalOverlay.querySelector("#cookieModalCloseBtn");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (modalOverlay.hidden) return;
    modalOverlay.hidden = true;
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function mount() {
    document.body.appendChild(banner);
    document.body.appendChild(modalOverlay);

    banner.querySelector("#cookieAcceptAllBtn").addEventListener("click", () => saveConsent(true));
    banner.querySelector("#cookieNecessaryBtn").addEventListener("click", () => saveConsent(false));
    banner.querySelector("#cookieSettingsOpenBtn").addEventListener("click", openModal);

    modalOverlay.querySelector("#cookieModalCloseBtn").addEventListener("click", closeModal);
    modalOverlay.querySelector("#cookieModalBackdrop").addEventListener("click", closeModal);
    modalOverlay.querySelector("#cookieModalRejectBtn").addEventListener("click", () => saveConsent(false));
    modalOverlay.querySelector("#cookieModalSaveBtn").addEventListener("click", () => {
      const checked = modalOverlay.querySelector("#cookiePrefToggle").checked;
      saveConsent(checked);
    });

    document.addEventListener("keydown", (e) => {
      if (modalOverlay.hidden) return;
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key === "Tab") {
        const items = getModalFocusable();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    const footerCookieBtn = document.getElementById("footerCookieBtn");
    if (footerCookieBtn) footerCookieBtn.addEventListener("click", openModal);

    const footerClearBtn = document.getElementById("footerClearDataBtn");
    if (footerClearBtn) {
      footerClearBtn.addEventListener("click", () => {
        clearAllLocalData();
      });
    }

    if (!readConsent()) {
      showBanner();
    }
  }

  window.SYNDEX_CONSENT = {
    readConsent,
    canUsePreferences,
    openModal,
    clearAllLocalData,
    PREF_KEYS
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
