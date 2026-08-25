/* ==========================================================
   ScaleX — Interactions & dynamic rendering
   ========================================================== */
(function () {
  "use strict";

  /* ---------------- Helpers ---------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function placeholderHTML(path, light) {
    return `
      <div class="img-placeholder${light ? ' light' : ''}" data-asset="${path}">
        <div class="placeholder-inner">
          <span class="placeholder-label">Image Placeholder</span>
          <span class="placeholder-path">${path}</span>
        </div>
      </div>`;
  }

  /* ---------------- Nav scroll state + active link ---------------- */
  const nav = $("#site-nav");
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link, .mobile-link");

  function onScroll() {
    nav.classList.toggle("nav-scrolled", window.scrollY > 60);

    let current = sections[0] ? sections[0].id : "";
    const offset = 120;
    sections.forEach((sec) => {
      if (window.scrollY + offset >= sec.offsetTop) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === current);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile menu ---------------- */
  const menuToggle = $("#menu-toggle");
  const mobileMenu = $("#mobile-menu");
  function closeMenu() {
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("open");
    document.body.style.overflow = "";
  }
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  $$(".mobile-link").forEach((l) => l.addEventListener("click", closeMenu));

  /* ---------------- Smooth scroll (with sticky-nav offset) ---------------- */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = id.length > 1 ? $(id) : null;
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: y, behavior: "smooth" });
      closeMenu();
    });
  });

  /* ---------------- Scroll reveal ---------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  function observeReveals(root = document) {
    $$(".reveal, .reveal-up", root).forEach((el) => revealObserver.observe(el));
  }

  /* ---------------- Custom cursor ---------------- */
  const dot = $("#cursor-dot");
  const ring = $("#cursor-ring");
  if (window.matchMedia("(pointer:fine)").matches) {
    let rx = 0, ry = 0, tx = 0, ty = 0;
    window.addEventListener("mousemove", (e) => {
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
      tx = e.clientX; ty = e.clientY;
    });
    (function loop() {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest("a, button, select, .service-row, .objective-card, .creator-card")) {
        ring.classList.add("grow");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("a, button, select, .service-row, .objective-card, .creator-card")) {
        ring.classList.remove("grow");
      }
    });
  }

  /* ---------------- Render: Services ---------------- */
  const servicesGrid = $("#services-grid");
  servicesGrid.innerHTML = SERVICES.map((s, i) => `
    <div class="service-row" data-index="${i}">
      <div class="service-head">
        <div class="flex items-center gap-6">
          <span class="service-num">${s.num}</span>
          <span class="service-title">${s.title}</span>
        </div>
        <span class="service-arrow" aria-hidden="true">→</span>
      </div>
      <div class="service-body">
        <p>${s.body}</p>
        ${s.tags.length ? `<div class="service-tags flex flex-wrap gap-2 mt-4">${s.tags.map((t) => `<span>${t}</span>`).join("")}</div>` : ""}
      </div>
    </div>
  `).join("");

  $$(".service-head").forEach((head) => {
    head.addEventListener("click", () => {
      const row = head.closest(".service-row");
      const wasOpen = row.classList.contains("open");
      $$(".service-row").forEach((r) => r.classList.remove("open"));
      if (!wasOpen) row.classList.add("open");
    });
  });

  /* ---------------- Render: Creators + filters ---------------- */
  const creatorsGrid = $("#creators-grid");
  const creatorsEmpty = $("#creators-empty");

  function creatorCard(c) {
    return `
      <article class="creator-card bg-ink" data-location="${c.location}" data-category='${JSON.stringify(c.category)}' data-audience='${JSON.stringify(c.audienceTags)}' data-campaign='${JSON.stringify(c.campaignTags)}'>
        <div class="creator-media">
          ${placeholderHTML(c.image)}
          <div class="creator-meta-overlay">
            <p class="text-[11px] tracking-widest uppercase text-bone/70">${c.location}</p>
          </div>
        </div>
        <div class="p-5">
          <h3 class="font-display text-lg">${c.name}</h3>
          <p class="text-[11px] tracking-wide uppercase text-bone/40 mt-1">${c.category.join(" • ")}</p>

          <dl class="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-[11px] text-bone/60">
            ${c.stats.map(([k, v]) => `<div><dt class="text-bone/35">${k}</dt><dd class="text-bone/80">${v}</dd></div>`).join("")}
          </dl>

          <p class="mt-4 text-[11px] text-bone/50 leading-relaxed">${c.services}</p>

          <div class="mt-5 flex items-center justify-between border-t border-bone/10 pt-4">
            <span class="text-sm font-display">${c.starting === "Coming Soon" ? "Coming Soon" : "From " + c.starting}</span>
            <a href="#contact" class="text-[11px] tracking-widest uppercase text-vermillion hover:underline">View Creator →</a>
          </div>
        </div>
      </article>`;
  }

  function renderCreators(list) {
    creatorsGrid.innerHTML = list.map(creatorCard).join("");
    creatorsGrid.classList.toggle("hidden", list.length === 0);
    creatorsEmpty.classList.toggle("hidden", list.length !== 0);
    observeReveals(creatorsGrid);
    $$(".creator-card", creatorsGrid).forEach((el) => el.classList.add("in-view"));
  }
  renderCreators(CREATORS);

  const filterLocation = $("#filter-location");
  const filterCategory = $("#filter-category");
  const filterAudience = $("#filter-audience");
  const filterCampaign = $("#filter-campaign");

  function applyFilters() {
    const loc = filterLocation.value;
    const cat = filterCategory.value;
    const aud = filterAudience.value;
    const camp = filterCampaign.value;

    const filtered = CREATORS.filter((c) => {
      const locOk = loc === "all" || c.location.includes(loc);
      const catOk = cat === "all" || c.category.includes(cat);
      const audOk = aud === "all" || c.audienceTags.includes(aud);
      const campOk = camp === "all" || c.campaignTags.includes(camp);
      return locOk && catOk && audOk && campOk;
    });
    renderCreators(filtered);
  }
  [filterLocation, filterCategory, filterAudience, filterCampaign].forEach((sel) =>
    sel.addEventListener("change", applyFilters)
  );

  /* ---------------- Assam network SVG ---------------- */
  const svg = $("#network-svg");
  const hub = CITIES.find((c) => c.hub);
  const others = CITIES.filter((c) => !c.hub);

  let svgMarkup = "";
  // connecting lines
  others.forEach((c, i) => {
    svgMarkup += `<line class="net-line" x1="${hub.x}" y1="${hub.y}" x2="${c.x}" y2="${c.y}"
      stroke="#C43E1F" stroke-width="1" stroke-opacity="0.35"
      stroke-dasharray="4 5" style="animation-delay:${i * 0.12}s" />`;
  });
  // hub node
  svgMarkup += `
    <g>
      <circle cx="${hub.x}" cy="${hub.y}" r="34" fill="#C43E1F" fill-opacity="0.15" class="pulse-ring" />
      <circle cx="${hub.x}" cy="${hub.y}" r="14" fill="#C43E1F" />
      <text x="${hub.x}" y="${hub.y - 26}" text-anchor="middle" font-family="Fraunces, serif" font-size="18" fill="#100E0B" font-weight="600">GUWAHATI</text>
    </g>`;
  // city nodes
  others.forEach((c) => {
    svgMarkup += `
      <g class="net-node">
        <circle cx="${c.x}" cy="${c.y}" r="6" fill="#100E0B" fill-opacity="0.8" />
        <text x="${c.x}" y="${c.y + 20}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" letter-spacing="0.03em" fill="#100E0B" fill-opacity="0.55">${c.name}</text>
      </g>`;
  });
  svg.innerHTML = svgMarkup;

  const style = document.createElement("style");
  style.textContent = `
    .net-line { stroke-dashoffset: 200; animation: dash 2.4s ease forwards; }
    @keyframes dash { to { stroke-dashoffset: 0; } }
    .pulse-ring { animation: pulse 2.6s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
    @keyframes pulse { 0%,100% { transform: scale(1); opacity: .6; } 50% { transform: scale(1.25); opacity: .15; } }
  `;
  document.head.appendChild(style);

  /* ---------------- Objective cards (For Brands) ---------------- */
  const objectiveWrap = $("#objective-cards");
  const brandPanel = $("#brand-panel");
  objectiveWrap.innerHTML = OBJECTIVES.map((o, i) => `
    <button class="objective-card text-left" data-index="${i}">${o.label} <span aria-hidden="true">→</span></button>
  `).join("");
  $$(".objective-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".objective-card").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const obj = OBJECTIVES[Number(btn.dataset.index)];
      brandPanel.innerHTML = `<p class="text-bone/80 text-sm leading-relaxed">${obj.panel}</p>`;
    });
  });

  /* ---------------- Campaign flow timeline ---------------- */
  const flowTrack = $("#flow-timeline .flex");
  flowTrack.innerHTML = FLOW_STEPS.map((s) => `
    <div class="flow-step">
      <span class="flow-num">${s.num}</span>
      <h3 class="font-display text-xl mt-3 mb-2">${s.title}</h3>
      <p class="text-bone/55 text-sm leading-relaxed">${s.desc}</p>
    </div>
  `).join("");

  /* ---------------- Brand marquee ---------------- */
  const marqueeTrack = $("#marquee-track");
  const marqueeItems = [...BRANDS, ...BRANDS] // duplicate for seamless loop
    .map((b) => `<span>${b}</span>`)
    .join(`<span class="text-vermillion">/</span>`);
  marqueeTrack.innerHTML = marqueeItems;

  /* ---------------- Work grid ---------------- */
  const workGrid = $("#work-grid");
  workGrid.innerHTML = WORK.map((w) => `
    <article class="work-card">
      ${placeholderHTML(w.image)}
      <div class="work-caption">
        <span class="text-[11px] tracking-widest uppercase text-bone/60">Project ${w.num}</span>
        <h3 class="font-display text-2xl text-bone mt-1">${w.title}</h3>
        <p class="text-bone/60 text-sm mt-1">${w.desc}</p>
      </div>
    </article>
  `).join("");

  /* ---------------- Team grid ---------------- */
  const teamGrid = $("#team-grid");
  teamGrid.innerHTML = TEAM.map((t) => `
    <div class="team-card">
      ${t.image ? placeholderHTML(t.image) : `<div class="img-placeholder" style="aspect-ratio:3/4"><div class="placeholder-inner"><span class="placeholder-label">Coming Soon</span></div></div>`}
      <h3 class="font-display text-xl mt-4">${t.name}</h3>
      <p class="text-vermillion text-sm mt-1">${t.role}</p>
      ${t.focus ? `<p class="text-bone/50 text-sm">${t.focus}</p>` : ""}
    </div>
  `).join("");

  /* ---------------- Contact form ---------------- */
  const form = $("#contact-form");
  const success = $("#form-success");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    success.classList.remove("hidden");
    form.reset();
  });

  /* ---------------- Init reveals for statically-present elements ---------------- */
  observeReveals(document);

})();
