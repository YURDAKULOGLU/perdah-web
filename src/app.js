(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = matchMedia("(min-width: 1101px)");
  const phone = matchMedia("(max-width: 760px)");
  const pointer = matchMedia("(hover: hover)");

  // ---- header
  const hd = $("[data-hd]");
  const onScroll = () => hd.classList.toggle("is-solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const burgers = $$("[data-burger]"), nav = $("[data-nav]"), dock = $("[data-dock]");
  let navOpen = false, placeDock = () => {};
  const setNav = (open) => {
    navOpen = open;
    nav.classList.toggle("is-open", open);
    burgers.forEach((b) => {
      b.setAttribute("aria-expanded", String(open));
      b.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    });
    document.documentElement.classList.toggle("nav-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    placeDock();
  };
  burgers.forEach((b) => b.addEventListener("click", () => setNav(!navOpen)));
  nav.addEventListener("click", (e) => e.target.closest("a") && setNav(false));
  if (dock) dock.addEventListener("click", (e) => e.target.closest("a") && setNav(false));
  addEventListener("keydown", (e) => e.key === "Escape" && setNav(false));

  // ---- hero: the lights come on when the film is ready
  const hero = $("[data-hero]");
  if (hero) {
    const v = $("[data-hero-video]", hero);
    const tall = innerWidth < 760 && innerHeight > innerWidth;
    if (tall) v.poster = v.dataset.posterP;
    let lit = false;
    const light = () => { if (!lit) { lit = true; hero.classList.add("is-lit"); } };
    if (!calm) {
      v.src = tall ? v.dataset.p : v.dataset.l;
      v.addEventListener("canplay", () => { light(); v.play().catch(() => {}); }, { once: true });
      v.load();
    }
    setTimeout(light, calm ? 0 : 1400);
    new IntersectionObserver(([e]) => { if (v.src) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: 0.05 }).observe(hero);
  }

  // ---- reveals
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  $$("[data-reveal]").forEach((el) => seen.observe(el));

  // ---- loops: load near the viewport, play only while visible
  const loops = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting) {
        v.dataset.vis = "1";
        if (v.dataset.hold === "1") continue;
        if (!v.src) v.src = v.dataset.src;
        if (!calm) v.play().catch(() => {});
      } else { v.dataset.vis = ""; v.pause(); }
    }
  }, { rootMargin: "240px 0px" });
  $$("video[data-src]").forEach((v) => loops.observe(v));

  // ---- reels: tap to play with sound, one at a time
  const reelEls = $$("[data-reel]");
  reelEls.forEach((el) => {
    const v = $("video", el), btn = $("button", el);
    const stop = () => { v.pause(); el.classList.remove("is-playing"); };
    btn.addEventListener("click", () => {
      if (!v.paused) return stop();
      reelEls.forEach((o) => { if (o !== el) { $("video", o).pause(); o.classList.remove("is-playing"); } });
      if (!v.src) v.src = v.dataset.reelSrc;
      v.play().then(() => el.classList.add("is-playing")).catch(() => {});
    });
    v.addEventListener("ended", () => { v.currentTime = 0; stop(); });
    new IntersectionObserver(([e]) => { if (!e.isIntersecting && !v.paused) stop(); }, { threshold: 0.2 }).observe(el);
  });

  // ---- vehicle class: one choice, every price follows
  const fmt = (n) => Number(n).toLocaleString("tr-TR");
  const ids = ["a", "b", "c"];
  let cls = "a";
  try { cls = sessionStorage.getItem("perdah-sinif") || "a"; } catch {}
  const setClass = (id, animate) => {
    cls = ids.includes(id) ? id : "a";
    const i = ids.indexOf(cls);
    $$("[data-class-switch] button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.class === cls)));
    $$("[data-price]").forEach((el) => {
      const next = fmt(el.dataset.price.split(",")[i]);
      if (el.textContent === next) return;
      el.textContent = next;
      if (animate && !calm) { el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); }
    });
    try { sessionStorage.setItem("perdah-sinif", cls); } catch {}
    compose();
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-class-switch] button");
    if (b) setClass(b.dataset.class, true);
  });
  $$("[data-class-switch]").forEach((g) => g.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = ids[(ids.indexOf(cls) + d + 3) % 3];
    setClass(next, true);
    $(`button[data-class="${next}"]`, g).focus();
  }));

  // ---- menu: the stage shows the row you are on
  const rows = $$("[data-row]"), stage = $$("[data-stage-item]"), pin = $("[data-menu-pin]");
  let hovering = false;
  const showRow = (i) => {
    rows.forEach((r, k) => r.classList.toggle("is-on", k === i));
    stage.forEach((s, k) => {
      s.classList.toggle("is-on", k === i);
      const v = $("video", s);
      v.dataset.hold = k === i ? "" : "1";
      if (k !== i) return v.pause();
      if (v.dataset.vis !== "1") return;
      if (!v.src) v.src = v.dataset.src;
      if (!calm) v.play().catch(() => {});
    });
  };
  if (rows.length) {
    showRow(0);
    rows.forEach((r, i) => {
      r.addEventListener("mouseenter", () => { if (pointer.matches) { hovering = true; showRow(i); } });
      r.addEventListener("focusin", () => showRow(i));
    });
    $("[data-menu]").addEventListener("mouseleave", () => { hovering = false; });
    let tick = false;
    addEventListener("scroll", () => {
      if (tick || hovering || !(desktop.matches || phone.matches)) return;
      tick = true;
      requestAnimationFrame(() => {
        tick = false;
        // on a phone the film is pinned above the list: the row just under it is the one shown
        let best = 0, dist = Infinity;
        if (phone.matches) {
          // the film is pinned above the list: the first row still clear of it is the one shown
          const edge = pin.getBoundingClientRect().bottom + 30;
          best = rows.findIndex((r) => r.getBoundingClientRect().bottom > edge);
          if (best < 0) best = rows.length - 1;
        } else {
          const mid = innerHeight * 0.46;
          rows.forEach((r, i) => { const b = r.getBoundingClientRect(); const d = Math.abs((b.top + b.bottom) / 2 - mid); if (d < dist) { dist = d; best = i; } });
        }
        if (!rows[best].classList.contains("is-on")) showRow(best);
      });
    }, { passive: true });
  }

  // ---- steps
  const steps = $$("[data-step]");
  const showStep = (el) => steps.forEach((s) => s.classList.toggle("is-on", s === el));
  steps.forEach((s) => {
    s.addEventListener("mouseenter", () => desktop.matches && showStep(s));
    s.addEventListener("click", () => showStep(s));
    s.addEventListener("focus", () => showStep(s));
  });

  // ---- open now (Istanbul time)
  const hours = { 0: ["10:00", "17:00"], 1: ["09:00", "20:00"], 2: ["09:00", "20:00"], 3: ["09:00", "20:00"], 4: ["09:00", "20:00"], 5: ["09:00", "20:00"], 6: ["09:00", "20:00"] };
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date()).map((p) => [p.type, p.value]));
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  const now = `${parts.hour}:${parts.minute}`;
  const [open, close] = hours[dow];
  const isOpen = now >= open && now < close;
  const da = (t) => (/^(09|10)/.test(t) ? "'da" : "'de");
  const tomorrow = hours[(dow + 1) % 7][0];
  const status = isOpen ? `Şu an açık · ${close}'ye kadar` : now < open ? `Şu an kapalı · bugün ${open}${da(open)} açılır` : `Şu an kapalı · yarın ${tomorrow}${da(tomorrow)} açılır`;
  $$("[data-open]").forEach((el) => { el.textContent = innerWidth < 560 ? status : `Maslak · ${status}`; });
  $$("[data-open-dot]").forEach((el) => el.classList.toggle("is-open", isOpen));
  $$("[data-open-long]").forEach((el) => { el.innerHTML = `<span class="dot${isOpen ? " is-open" : ""}"></span>${status}`; });
  $$("[data-dow]").forEach((el) => el.classList.toggle("is-today", el.dataset.dow.split(",").includes(String(dow))));

  // ---- booking: the message writes itself
  const form = $("[data-book]"), send = $("[data-book-send]");
  const names = { a: "Hatchback / Sedan", b: "SUV / Crossover", c: "Büyük SUV / Van" };
  function compose() {
    if (!form) return;
    const f = new FormData(form);
    const car = (f.get("car") || "").trim();
    const day = f.get("day");
    const lines = ["Merhaba, Perdah'tan randevu almak istiyorum.", `Hizmet: ${f.get("service")}`, `Araç: ${car ? `${car} (${names[cls]})` : names[cls]}`];
    if (day) lines.push(`Gün: ${new Date(`${day}T12:00:00`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" })}`);
    send.href = `${send.href.split("?")[0]}?text=${encodeURIComponent(lines.join("\n"))}`;
  }
  if (form) {
    const day = form.elements.day;
    const t = new Date();
    day.min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
    const days = $("[data-days]", form);
    if (days) {
      const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const mark = () => $$("button", days).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.day ? b.dataset.day === day.value : b.dataset.other === "1")));
      const start = now >= close ? 1 : 0;
      for (let k = start; k < start + 4; k++) {
        const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + k);
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.day = iso(d);
        b.innerHTML = `<b>${k === 0 ? "Bugün" : k === 1 ? "Yarın" : d.toLocaleDateString("tr-TR", { weekday: "long" })}</b><span>${d.toLocaleDateString("tr-TR", { day: "numeric", month: "short" })}</span>`;
        days.append(b);
      }
      const other = document.createElement("button");
      other.type = "button";
      other.dataset.other = "0";
      other.innerHTML = "<b>Başka gün</b><span>Takvimden</span>";
      days.append(other);
      days.hidden = false;
      form.classList.add("has-days");
      days.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        e.preventDefault();
        if (b.dataset.day) { day.value = b.dataset.day; other.dataset.other = "0"; form.classList.remove("pick-day"); }
        else { other.dataset.other = "1"; day.value = ""; form.classList.add("pick-day"); day.focus(); try { day.showPicker(); } catch {} }
        mark();
        compose();
      });
      day.addEventListener("input", mark);
    }
    form.addEventListener("input", compose);
    form.addEventListener("submit", (e) => { e.preventDefault(); send.click(); });
    document.addEventListener("click", (e) => {
      const p = e.target.closest("[data-pick]");
      if (!p) return;
      form.elements.service.value = p.dataset.pick;
      compose();
    });
  }
  setClass(cls, false);

  // ---- phone: the booking button follows you, and steps aside at the form
  const book = $("#randevu");
  if (dock && book) {
    let atForm = false;
    new IntersectionObserver(([e]) => { atForm = e.isIntersecting; placeDock(); }, { threshold: 0.12 }).observe(book);
    placeDock = () => dock.classList.toggle("show", navOpen || (scrollY > innerHeight * 0.6 && !atForm));
    addEventListener("scroll", placeDock, { passive: true });
    placeDock();
  }

  // ---- phone: side-scrolling rails show how far along you are
  $$("[data-rail-bar]").forEach((bar) => {
    const rail = bar.previousElementSibling, thumb = bar.firstElementChild;
    const draw = () => {
      const w = rail.clientWidth / rail.scrollWidth, max = rail.scrollWidth - rail.clientWidth;
      thumb.style.width = `${Math.max(w, 0.12) * 100}%`;
      thumb.style.transform = `translateX(${(max > 0 ? rail.scrollLeft / max : 0) * (bar.clientWidth - thumb.offsetWidth)}px)`;
    };
    rail.addEventListener("scroll", draw, { passive: true });
    addEventListener("resize", draw);
    draw();
  });
})();
