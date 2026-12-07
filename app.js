(() => {
  const tg = window.Telegram?.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    try {
      tg.setHeaderColor("#061956");
      tg.setBackgroundColor("#061956");
    } catch (_) {}
  }

  // Countdown: counts down to the next January 1.
  function updateCountdown() {
    const now = new Date();
    let target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
    const diff = Math.max(0, target - now);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    document.querySelector("#days").textContent = days;
    document.querySelector("#hours").textContent = String(hours).padStart(
      2,
      "0"
    );
    document.querySelector("#minutes").textContent = String(minutes).padStart(
      2,
      "0"
    );
  }
  updateCountdown();
  setInterval(updateCountdown, 30000);

  // Falling snow canvas.
  const snowCanvas = document.querySelector("#snow");
  const snowCtx = snowCanvas.getContext("2d");
  let flakes = [];
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [snowCanvas, document.querySelector("#fireworks")].forEach((c) => {
      c.width = Math.floor(innerWidth * dpr);
      c.height = Math.floor(innerHeight * dpr);
      c.style.width = innerWidth + "px";
      c.style.height = innerHeight + "px";
      c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    flakes = Array.from(
      { length: Math.min(95, Math.floor(innerWidth / 4)) },
      () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 2.6 + 0.7,
        speed: Math.random() * 1.2 + 0.35,
        drift: (Math.random() - 0.5) * 0.65,
        alpha: Math.random() * 0.55 + 0.3,
      })
    );
  }
  window.addEventListener("resize", resize);
  resize();
  function snowLoop() {
    snowCtx.clearRect(0, 0, innerWidth, innerHeight);
    for (const f of flakes) {
      f.y += f.speed;
      f.x += f.drift + Math.sin(f.y / 35) * 0.18;
      if (f.y > innerHeight + 5) {
        f.y = -5;
        f.x = Math.random() * innerWidth;
      }
      if (f.x < -5) f.x = innerWidth + 5;
      if (f.x > innerWidth + 5) f.x = -5;
      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      snowCtx.fillStyle = `rgba(255,255,255,${f.alpha})`;
      snowCtx.fill();
    }
    requestAnimationFrame(snowLoop);
  }
  snowLoop();

  // Lightweight fireworks particles.
  const fwCanvas = document.querySelector("#fireworks");
  const fw = fwCanvas.getContext("2d");
  let particles = [];
  function burst() {
    const x = Math.random() * innerWidth;
    const y = 80 + Math.random() * innerHeight * 0.36;
    const hue = [42, 190, 325, 205][Math.floor(Math.random() * 4)];
    for (let i = 0; i < 34; i++) {
      const a = (Math.PI * 2 * i) / 34,
        speed = Math.random() * 2.4 + 1;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        life: 55 + Math.random() * 18,
        hue,
      });
    }
  }
  let lastBurst = 0;
  function fireLoop(t) {
    fw.clearRect(0, 0, innerWidth, innerHeight);
    if (t - lastBurst > 1900) {
      burst();
      lastBurst = t;
    }
    particles = particles.filter((p) => p.life > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.025;
      p.vx *= 0.99;
      p.life--;
      fw.beginPath();
      fw.arc(p.x, p.y, 1.7, 0, Math.PI * 2);
      fw.fillStyle = `hsla(${p.hue},100%,70%,${Math.min(1, p.life / 30)})`;
      fw.fill();
    }
    requestAnimationFrame(fireLoop);
  }
  requestAnimationFrame(fireLoop);

  // Navigation demo: replace these messages with your real Mini App routes/API.
  const toast = document.querySelector("#toast");
  let toastTimer;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".nav-item")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      toast.textContent = btn.dataset.page + " bo‘limi";
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 1600);
      if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
    });
  });
})();
