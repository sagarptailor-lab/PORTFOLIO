/* Sagar Tailor portfolio: galleries, hover/tap reveals, dialogs, lightbox */
(() => {
  "use strict";

  const canHover = window.matchMedia("(hover: hover)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- media data ----------------
     type: "img" uses `thumb` in grids and `src` in the lightbox.
     type: "video" uses `poster` in grids; the mp4 only loads when shown. */
  const img = (base, caption, ar) => ({ type: "img", thumb: `${base}-sm.jpg`, src: `${base}.jpg`, caption, ar });
  const vid = (base, caption, ar) => ({ type: "video", poster: `${base}.jpg`, src: `${base}.mp4`, caption, ar });

  const EK = "media/ek/ek-";
  const RC = "media/rc/rc-";
  const WT = "media/wt/wt-";
  const CFD = "media/cfd/";

  const ekMedia = [
    img(EK + "02", "Emirates B777 on the apron at dusk", 1.778),
    img(EK + "03", "A380 cabin during maintenance", 0.75),
    img(EK + "00", "In the workshop", 0.667),
    vid(EK + "11", "Cabin workshop", 0.558),
    img(EK + "10", "Cargo bay work with the job card", 0.778),
    img(EK + "09", "Emirates Engineering", 1.722),
    img(EK + "01", "On the job", 0.562),
    img(EK + "04", "Training logbook", 0.75),
    img(EK + "06", "Training logbook", 0.75),
    img(EK + "08", "Training logbook", 0.75),
  ];

  // Media for each project page, split into the sections shown in that page
  const galleries = {
    "rc-design": [
      vid(RC + "video-01", "Airframe modelled in SolidWorks", 0.562),
      vid(RC + "video-12", "Airframe modelled in SolidWorks", 0.562),
      img(RC + "photo-05", "Landing-gear CAD", 1.778),
      vid(RC + "video-04", "Motor mount drawing", 1.333),
      vid(RC + "video-05", "Motor mount model", 1.333),
      vid(RC + "video-09", "Mount plate design", 1.333),
      img(RC + "photo-03", "Concept model", 1.778),
      img(RC + "photo-08", "Concept model on the bench", 0.562),
    ],
    "rc-build": [
      vid(RC + "video-06", "3D-printed motor mounts", 0.75),
      vid(RC + "video-10", "3D-printed landing gear", 1.333),
      vid(RC + "video-07", "Building the airframe", 0.75),
      vid(RC + "video-13", "Building the airframe", 0.562),
      vid(RC + "video-14", "Fitting the tail", 0.562),
      vid(RC + "video-08", "ESC wiring", 0.75),
      img(RC + "photo-11", "ESCs and motors", 0.562),
      img(RC + "photo-06", "Wiring the ESCs", 0.562),
      img(RC + "photo-10", "Connector harness", 0.562),
      img(RC + "photo-02", "Connector harness", 0.562),
      img(RC + "photo-07", "XT60 connectors", 0.562),
      img(RC + "photo-09", "Power leads", 0.562),
      img(RC + "photo-01", "LiPo battery", 0.562),
      img(RC + "photo-04", "Wheels", 0.562),
    ],
    "rc-test": [
      vid(RC + "video-15", "Twin-motor setup on the bench", 1.773),
      vid(RC + "video-11", "Single-motor redesign", 1.333),
      vid(RC + "video-17", "Night ground run", 1.773),
      vid(RC + "video-16", "Taxi test", 1.773),
      vid(RC + "video-18", "Ground test before flight", 1.773),
      vid(RC + "video-19", "Flight test day", 1.773),
    ],
    "wt-design": [
      { ...img(WT + "04", "Engineering drawing: 304 mm square, 5 mm cells, 0.5 mm walls", 2.051), fit: true },
      img(WT + "09", "One printed quadrant, with a coin for scale", 1.333),
    ],
    "wt-build": [
      img(WT + "02", "Printing a quadrant on the Sindoh 3DWOX", 0.75),
      img(WT + "03", "The four quadrants assembled", 0.965),
      img(WT + "05", "Quadrants fitted into their frames", 0.694),
    ],
    "wt-test": [
      img(WT + "08", "AF1100 test section", 1.333),
      img(WT + "06", "Looking down the empty tunnel", 0.768),
      img(WT + "07", "Honeycomb installed in the tunnel", 0.833),
    ],
    "cfd-setup": [
      { ...img(CFD + "mesh", "Mesh around the E387, refined close to the airfoil surface", 2.869), fit: true },
    ],
    "cfd-results": [
      { ...img(CFD + "cl", "Lift coefficient vs angle of attack", 1.647), fit: true },
      { ...img(CFD + "cp", "Pressure coefficient over the upper and lower surfaces at 6°", 2.131), fit: true },
      { ...img(CFD + "polar", "Drag polar and Cl/Cd: best efficiency of 49.84 at 6°", 2.370), fit: true },
    ],
    "cfd-flow": [
      { ...img(CFD + "vel", "Velocity contours at 0, 6, 10, 11, 12 and 14°", 1.335), fit: true },
      { ...img(CFD + "pres", "Pressure contours at 0, 6, 10, 11, 12 and 14°", 1.434), fit: true },
    ],
    "dans": [
      img("media/dans/dans-02", "With the runner-up medal", 0.913),
      img("media/dans/dans-03", "Medal, badge and certificate", 0.81),
      img("media/dans/dans-01", "Team Orbit on stage", 1.883),
    ],
    "ek-floor": ekMedia.filter((m) => m.caption !== "Training logbook"),
    "ek-log": ekMedia.filter((m) => m.caption === "Training logbook"),
  };

  // The "Projects" photo panel: each photo opens the project it belongs to
  const showcaseMedia = [
    { ...vid(RC + "video-18", "Fixed-wing RC aircraft · ground test", 1.773), project: "p-rc" },
    { ...img(EK + "03", "Emirates Engineering · A380 cabin", 0.75), project: "p-ek" },
    { ...img(WT + "10", "Wind tunnel · presenting my poster", 0.689), project: "p-tunnel", pos: "50% 88%" },
    { ...img("media/dans/dans-02", "DANS hackathon · 2nd place", 0.913), project: "p-dans" },
    { ...img(EK + "02", "Emirates Engineering · B777 on the apron", 1.778), project: "p-ek" },
  ];

  /* ---------------- tiles ---------------- */
  function makeTile(item, list, index, { hidden = false, caption = true } = {}) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = item.fit ? "tile fit" : "tile";
    btn.style.setProperty("--ar", item.ar);
    btn.setAttribute("aria-label", item.project ? `Open project: ${item.caption}` : `View: ${item.caption}`);
    if (hidden) { btn.tabIndex = -1; btn.setAttribute("aria-hidden", "true"); }

    if (item.type === "video") {
      const v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true;
      v.preload = "none";
      v.poster = item.poster;
      v.dataset.src = item.src;
      v.dataset.autoplay = "";
      v.setAttribute("aria-hidden", "true");
      btn.append(v);
      const badge = document.createElement("span");
      badge.className = "play-badge"; badge.textContent = "▶"; badge.setAttribute("aria-hidden", "true");
      btn.append(badge);
    } else {
      const im = document.createElement("img");
      im.src = item.thumb; im.alt = ""; im.loading = "lazy"; im.decoding = "async";
      if (item.pos) im.style.objectPosition = item.pos;
      btn.append(im);
    }
    if (caption) {
      const cap = document.createElement("span");
      cap.className = "tile-cap"; cap.textContent = item.caption;
      btn.append(cap);
    }
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (item.project) openProject(item.project); else openLightbox(list, index);
    });
    return btn;
  }

  const showcase = document.getElementById("showcase");
  showcaseMedia.forEach((m, i) => showcase.append(makeTile(m, showcaseMedia, i)));

  const reel = document.getElementById("ekReel");
  ekMedia.forEach((m, i) => reel.append(makeTile(m, ekMedia, i)));
  if (!reduceMotion) ekMedia.forEach((m, i) => reel.append(makeTile(m, ekMedia, i, { hidden: true })));

  /* ---------------- videos: load and play only while visible ---------------- */
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) {
        if (v.dataset.src && !v.src) { v.src = v.dataset.src; }
        if (!reduceMotion) v.play().catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    });
  }, { rootMargin: "120px 0px", threshold: 0.15 });

  function watchVideos(root = document) {
    root.querySelectorAll("video[data-autoplay]").forEach((v) => videoObserver.observe(v));
  }
  watchVideos();

  /* ---------------- hover / tap reveal ---------------- */
  // On touch screens there is no hover, so a tap opens a card and a second tap closes it.
  document.querySelectorAll(".reveal").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      if (card.classList.contains("project") && canHover) { openProject(card.querySelector("[data-open]").dataset.open); return; }
      const wasOpen = card.classList.contains("open");
      card.parentElement.querySelectorAll(".reveal.open").forEach((c) => c.classList.remove("open"));
      card.classList.toggle("open", !wasOpen);
    });
    card.addEventListener("keydown", (e) => {
      if (e.target !== card || (e.key !== "Enter" && e.key !== " ")) return;
      e.preventDefault();
      const opener = card.querySelector("[data-open]");
      if (opener) openProject(opener.dataset.open);
      else card.classList.toggle("open");
    });
  });

  /* ---------------- project dialog ---------------- */
  const dlg = document.getElementById("projectDialog");
  const dlgContent = document.getElementById("dlgContent");
  let lastFocus = null;

  function openProject(id) {
    const tpl = document.getElementById(id);
    if (!tpl) return;
    lastFocus = document.activeElement;
    dlgContent.replaceChildren(tpl.content.cloneNode(true));
    dlgContent.querySelectorAll("[data-gallery]").forEach((gallery) => {
      const list = galleries[gallery.dataset.gallery] || [];
      list.forEach((m, i) => gallery.append(makeTile(m, list, i)));
      watchVideos(gallery);
    });
    dlg.showModal();
    dlg.scrollTop = 0;
  }
  document.querySelectorAll("[data-open]").forEach((b) =>
    b.addEventListener("click", (e) => { e.stopPropagation(); openProject(b.dataset.open); }));
  dlg.querySelector(".dlg-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => {
    dlgContent.querySelectorAll("video").forEach((v) => { videoObserver.unobserve(v); v.pause(); });
    dlgContent.replaceChildren();
    lastFocus?.focus?.();
  });

  /* ---------------- lightbox ---------------- */
  const lb = document.getElementById("lightbox");
  const lbStage = document.getElementById("lbStage");
  const lbCaption = document.getElementById("lbCaption");
  let lbList = [], lbIndex = 0;

  function renderLightbox() {
    const item = lbList[lbIndex];
    let el;
    if (item.type === "video") {
      el = document.createElement("video");
      el.src = item.src; el.poster = item.poster;
      el.controls = true; el.autoplay = true; el.loop = true; el.playsInline = true;
    } else {
      el = document.createElement("img");
      el.src = item.src; el.alt = item.caption;
    }
    lbStage.replaceChildren(el);
    lbCaption.textContent = lbList.length > 1 ? `${item.caption} · ${lbIndex + 1} / ${lbList.length}` : item.caption;
    lb.querySelectorAll(".lb-nav").forEach((b) => (b.hidden = lbList.length < 2));
  }
  function openLightbox(list, index) {
    lbList = list; lbIndex = index;
    renderLightbox();
    if (!lb.open) lb.showModal();
  }
  const step = (d) => { lbIndex = (lbIndex + d + lbList.length) % lbList.length; renderLightbox(); };
  lb.querySelector(".lb-prev").addEventListener("click", () => step(-1));
  lb.querySelector(".lb-next").addEventListener("click", () => step(1));
  lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target === lbStage) lb.close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  lb.addEventListener("close", () => lbStage.replaceChildren());

  // swipe on phones
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  document.querySelectorAll("[data-lightbox]").forEach((b) =>
    b.addEventListener("click", () => openLightbox([{ type: "img", src: b.dataset.lightbox, caption: b.dataset.caption || "CSWA certificate" }], 0)));

  /* ---------------- honeycomb drawing ---------------- */
  document.querySelectorAll(".honeycomb").forEach((g) => {
    const r = 9, hex = (cx, cy) => {
      let d = "";
      for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i; d += (i ? "L" : "M") + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1); }
      return `<path d="${d}Z"/>`;
    };
    let s = "";
    for (let c = 0; c < 4; c++) for (let k = 0; k < 7; k++) {
      const x = 48 + c * r * 1.5, y = 50 + k * r * 1.73 + (c % 2 ? r * 0.87 : 0);
      if (y < 152) s += hex(x, y);
    }
    g.innerHTML = s;
  });

  /* ---------------- nav ---------------- */
  const nav = document.querySelector(".nav");
  const menuBtn = document.querySelector(".menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.hidden = !open;
  });
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    menuBtn.setAttribute("aria-expanded", "false"); mobileMenu.hidden = true;
  }));
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // highlight the section in view
  const links = [...document.querySelectorAll(".nav-links a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["about", "projects", "experience", "education", "resume", "contact"].forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  /* ---------------- fade-in on scroll ---------------- */
  if (!reduceMotion) {
    const targets = document.querySelectorAll(".section-title, .statement, .about-grid > *, .step, .project, .exp-card, .skill-card, .edu-card, .contact-grid");
    const fader = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); fader.unobserve(en.target); } });
    }, { threshold: 0.12 });
    targets.forEach((t, i) => {
      t.classList.add("fade-up");
      t.style.transitionDelay = `${(i % 4) * 70}ms`;
      // once it has faded in, hand the element back to its own hover/tilt styles
      t.addEventListener("transitionend", function done(ev) {
        if (ev.target !== t || !t.classList.contains("in")) return;
        t.classList.remove("fade-up", "in"); t.style.transitionDelay = "";
        t.removeEventListener("transitionend", done);
      });
      fader.observe(t);
    });
  }

  /* ---------------- contact form -> email app ---------------- */
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("msg").value.trim();
    const subject = encodeURIComponent("Portfolio contact — " + name);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    window.location.href = `mailto:sagar.p.tailor@gmail.com?subject=${subject}&body=${body}`;
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
