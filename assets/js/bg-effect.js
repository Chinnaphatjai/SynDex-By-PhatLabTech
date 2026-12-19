(() => {
  const canvas = document.getElementById("petals-2d");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const THEME_PALETTES = {
    dark: ["#C4B5FD", "#FF7FB0", "#FDBA74", "#6EE7B7"],
    light: ["#7C3AED", "#DB2777", "#EA580C", "#059669"],
    sepia: ["#B45309", "#C2410C", "#9D174D", "#6D28D9"]
  };
  const COUNT = 180;

  function getPalette() {
    const theme = document.documentElement.dataset.theme || "dark";
    return THEME_PALETTES[theme] || THEME_PALETTES.dark;
  }
  const DPR = () => Math.min(window.devicePixelRatio || 1, 1.5);
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cursor = { x: 0, y: 0, vx: 0, vy: 0, movedAt: 0 };
  const particles = [];

  let width = 0;
  let height = 0;
  let dpr = DPR();
  let permitted = false;
  let visible = false;
  let seeded = false;
  let rafId = 0;
  let idleTimer = 0;
  let fadeTimer = 0;
  let lastFrame = 0;
  let lastPointerAt = 0;

  function createParticle(index) {
    return {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      colorIndex: index % 4,
      delay: 0.02 + Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2,
      orbit: 25 + Math.random() * 125,
      orbitSpeed: 0.55 + Math.random() * 1.35,
      ease: 0.02 + Math.random() * 0.08,
      size: 0.8 + Math.random() * 1.4,
      alpha: 0.45 + Math.random() * 0.4
    };
  }

  for (let i = 0; i < COUNT; i++) particles.push(createParticle(i));

  function resize() {
    width = window.innerWidth;
    height = Math.max(1, window.innerHeight);
    dpr = DPR();
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedSwarm() {
    const speed = Math.hypot(cursor.vx, cursor.vy);
    const dirX = speed > 20 ? cursor.vx / speed : 1;
    const dirY = speed > 20 ? cursor.vy / speed : 0;
    particles.forEach((p, index) => {
      const trail = 24 + (index / COUNT) * 88 + Math.random() * 16;
      const angle = p.phase + index * 0.47;
      p.x = cursor.x - dirX * trail + Math.cos(angle) * p.orbit;
      p.y = cursor.y - dirY * trail + Math.sin(angle) * (12 + p.orbit);
      p.vx = cursor.vx * 0.08;
      p.vy = cursor.vy * 0.08;
    });
    seeded = true;
  }

  function canAnimate() {
    return permitted && finePointer.matches && !reducedMotion.matches &&
      document.visibilityState === "visible" && document.hasFocus();
  }

  function stopLoop(clearCanvas = true) {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    lastFrame = 0;
    if (clearCanvas) ctx.clearRect(0, 0, width, height);
  }

  function hideImmediately() {
    clearTimeout(idleTimer);
    clearTimeout(fadeTimer);
    visible = false;
    canvas.classList.remove("is-active");
    canvas.classList.add("is-blocked");
    stopLoop();
  }

  function finishFade() {
    if (visible) return;
    fadeTimer = 0;
    stopLoop();
  }

  function fadeOut() {
    clearTimeout(idleTimer);
    if (!visible) return;
    visible = false;
    canvas.classList.remove("is-active");
    clearTimeout(fadeTimer);
    fadeTimer = window.setTimeout(finishFade, 520);
  }

  function beginTracking(e) {
    if (e.pointerType && e.pointerType !== "mouse") {
      hideImmediately();
      return;
    }
    if (!canAnimate()) {
      fadeOut();
      return;
    }
    if (document.activeElement?.matches("input, textarea, select, [contenteditable='true']")) {
      fadeOut();
      return;
    }

    const now = performance.now();
    const elapsed = lastPointerAt ? Math.max(0.008, (now - lastPointerAt) / 1000) : 0.016;
    const nextVx = (e.clientX - cursor.x) / elapsed;
    const nextVy = (e.clientY - cursor.y) / elapsed;
    cursor.vx += (nextVx - cursor.vx) * 0.35;
    cursor.vy += (nextVy - cursor.vy) * 0.35;
    cursor.x = e.clientX;
    cursor.y = e.clientY;
    cursor.movedAt = now;
    lastPointerAt = now;

    if (!seeded) seedSwarm();
    clearTimeout(fadeTimer);
    canvas.classList.remove("is-blocked");
    canvas.classList.add("is-active");
    visible = true;
    clearTimeout(idleTimer);
    idleTimer = window.setTimeout(fadeOut, 1800);
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  function tick(now) {
    rafId = 0;
    if (!canAnimate() || (!visible && !fadeTimer)) {
      hideImmediately();
      return;
    }

    const dt = lastFrame ? Math.min(0.032, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;
    const theme = document.documentElement.dataset.theme || "dark";
    const palette = getPalette();
    const alphaScale = theme === "light" ? 0.68 : theme === "sepia" ? 0.74 : 0.92;
    const t = now / 1000;
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      const color = palette[p.colorIndex % palette.length];
      const lag = p.delay;
      let targetX = cursor.x - cursor.vx * lag + Math.cos(t * p.orbitSpeed + p.phase) * p.orbit;
      let targetY = cursor.y - cursor.vy * lag + Math.sin(t * p.orbitSpeed + p.phase) * p.orbit * 0.78;

      // Leave a soft, readable gap around the pointer tip.
      let awayX = targetX - cursor.x;
      let awayY = targetY - cursor.y;
      let away = Math.hypot(awayX, awayY);
      const safeRadius = 22 + p.size * 2.2;
      if (away < safeRadius) {
        if (away < 0.01) {
          awayX = Math.cos(p.phase);
          awayY = Math.sin(p.phase);
          away = 1;
        }
        targetX = cursor.x + (awayX / away) * safeRadius;
        targetY = cursor.y + (awayY / away) * safeRadius;
      }

      const ax = (targetX - p.x) * p.ease;
      const ay = (targetY - p.y) * p.ease;
      p.vx = ax / dt;
      p.vy = ay / dt;
      p.x += ax;
      p.y += ay;

      ctx.globalAlpha = p.alpha * alphaScale;
      ctx.fillStyle = color;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    if (now - cursor.movedAt > 1800) fadeOut();
    if (visible || fadeTimer) rafId = requestAnimationFrame(tick);
  }

  function setActive(active) {
    permitted = Boolean(active);
    if (!permitted || !finePointer.matches || reducedMotion.matches || document.hidden) {
      hideImmediately();
      return;
    }
    canvas.classList.remove("is-blocked");
  }

  canvas.classList.add("is-blocked");
  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", beginTracking, { passive: true });
  window.addEventListener("pointerleave", fadeOut, { passive: true });
  window.addEventListener("mouseleave", fadeOut, { passive: true });
  window.addEventListener("blur", hideImmediately);
  document.addEventListener("focusin", (e) => {
    if (e.target?.matches("input, textarea, select, [contenteditable='true']")) fadeOut();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) hideImmediately();
  });
  reducedMotion.addEventListener?.("change", (e) => {
    if (e.matches) hideImmediately();
  });
  finePointer.addEventListener?.("change", (e) => {
    if (!e.matches) hideImmediately();
  });

  window.SYNDEX_BG = { setActive };
  window.dispatchEvent(new Event("syndex:bg-ready"));
})();
