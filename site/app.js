/* =====================================================================
   Sajjad Haider — portfolio v2 interactions
   Content comes from config.js (window.CONFIG). Nothing personal here.
   One rAF loop drives every scroll-linked effect; reveals use
   IntersectionObserver; wheel scrolling gets light inertia.
   ===================================================================== */
(() => {
  "use strict";
  const C = window.CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), C);
  const pad2 = (n) => String(n).padStart(2, "0");
  const link = (href, label) => (href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>` : "");
  const shortName = (n) => n.replace(/\s[—–-]\s.*$/, "");

  /* ---------- contact app icons (shared with film.js via window.ContactIcons) ---------- */
  const SVG = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 2.2a9.8 9.8 0 0 0-8.43 14.8L2.2 21.8l4.93-1.29A9.8 9.8 0 1 0 12 2.2zm0 1.8a8 8 0 1 1-4.06 14.9l-.29-.17-2.93.77.78-2.85-.19-.3A8 8 0 0 1 12 4z"/><path d="M9.1 7.55c-.2-.44-.4-.45-.59-.46h-.5c-.17 0-.46.06-.7.32-.24.27-.92.9-.92 2.18 0 1.29.94 2.53 1.07 2.7.13.18 1.82 2.9 4.48 3.95 2.21.87 2.66.7 3.14.65.48-.04 1.55-.63 1.77-1.25.22-.61.22-1.14.15-1.25-.06-.11-.24-.17-.5-.3l-1.77-.88c-.24-.08-.41-.13-.59.13l-.82 1.02c-.15.18-.3.2-.57.07-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.3-1.55-1.45-1.81-.15-.26-.02-.4.11-.53l.4-.46c.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46L9.1 7.55z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
    resume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2.5H7a2.5 2.5 0 0 0-2.5 2.5v14A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V8L14 2.5z"/><path d="M14 2.5V8h5.5M12 11v6m-2.5-2.5L12 17l2.5-2.5"/></svg>',
  };
  function contactItems(withResume) {
    const k = C.contact, out = [];
    if (k.github) out.push(["github", "GitHub", k.github]);
    if (k.linkedin) out.push(["linkedin", "LinkedIn", k.linkedin]);
    if (k.whatsapp) out.push(["whatsapp", "WhatsApp", k.whatsapp]);
    if (k.email) out.push(["email", "Email", `mailto:${k.email}`]);
    if (withResume && C.resume?.pdf) out.push(["resume", "Résumé", C.resume.pdf]);
    return out;
  }
  const ext = (h) => (h.startsWith("mailto:") || h.endsWith(".pdf") ? (h.endsWith(".pdf") ? ' download="Sajjad-Haider-Resume.pdf"' : "") : ' target="_blank" rel="noopener"');
  const iconRow = (withResume) => contactItems(withResume).map(([key, label, h]) =>
    `<li><a class="ico" data-k="${key}" href="${esc(h)}"${ext(h)} aria-label="${label}" title="${label}">${SVG[key]}</a></li>`).join("");
  const iconList = (withResume) => contactItems(withResume).map(([key, label, h]) =>
    `<li><a href="${esc(h)}"${ext(h)}><span class="ico" data-k="${key}">${SVG[key]}</span>${label}</a></li>`).join("");
  window.ContactIcons = { row: iconRow, list: iconList };

  const SICON = {
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="14" rx="2.5"/><path d="M2.5 8h19M8.5 13.5l-2 1.5 2 1.5M15.5 13.5l2 1.5-2 1.5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v10H9l-5 4z"/><path d="M8.5 10h.01M12 10h.01M15.5 10h.01"/></svg>',
    agent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 15h5M2.5 11v3M21.5 11v3"/></svg>',
    api: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7 3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14"/></svg>',
    db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>',
  };
  const iconFor = (name) => /chat|bot/i.test(name) ? SICON.chat : /agent|automation/i.test(name) ? SICON.agent : /api/i.test(name) ? SICON.api
    : /data|sql|database/i.test(name) ? SICON.db : /web|front|full|stack|backend/i.test(name) ? SICON.web : SICON.spark;
  const inFilm = new Set((C.work.featured || []).map((p) => p.name.replace(/\s[—–-]\s.*$/, "").trim().toLowerCase()));
  const allProjects = C.projects.list.filter((p) => !p.draft);
  const projects = allProjects.filter((p) => !inFilm.has(p.name.replace(/\s[—–-]\s.*$/, "").trim().toLowerCase()));
  const showcase = projects.filter((p) => p.image || p.icon).slice(0, 6);

  /* ------------------------------------------------------------------
     CONTENT
     ------------------------------------------------------------------ */
  function render() {
    $$("[data-c]").forEach((el) => { el.textContent = get(el.dataset.c) ?? ""; });
    document.title = C.site?.title || document.title;
    $("#year").textContent = new Date().getFullYear();

    // statement: one word per span, lit up by scroll
    const text = C.aboutMore.paragraphs.slice(1).join(" ");
    const hl = /^(Artificial|Intelligence|full-stack|AI|products?|product)[.,]?$/i;
    if ($("#statement")) $("#statement").innerHTML = text.split(/\s+/).map((w) => `<span class="sw${hl.test(w) ? " hl" : ""}">${esc(w)}</span>`).join(" ");
    if ($("#counters")) $("#counters").innerHTML = C.about.stats.map((s) => {
      const m = String(s.value).match(/^(\d+)(.*)$/);
      return `<li class="rv"><b data-to="${m ? m[1] : ""}" data-suffix="${esc(m ? m[2] : "")}">${esc(m ? "0" + m[2] : s.value)}</b><span>${esc(s.label)}</span></li>`;
    }).join("");

    if ($("#moreIntro")) $("#moreIntro").textContent = `The ${allProjects.length - projects.length} featured projects are in the film above; here are the other ${projects.length}.`;
    // project index
    const cats = ["All", ...C.projects.categories.filter((c) => projects.some((p) => p.cat === c))];
    $("#filters").innerHTML = cats.map((c, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
    $("#plistRows").innerHTML = projects.map((p, i) => `
      <li class="pc rv spot" data-cat="${esc(p.cat)}" data-i="${i}" style="--d:${(i % 3) * 0.08}s">
        <div class="pc__media">
          ${p.image ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.name)}" loading="lazy" decoding="async">`
            : p.icon ? `<div class="pc__icon"><img src="${esc(p.icon)}" alt="" width="72" height="72"></div>`
            : `<div class="pc__cover"><span>${esc((p.stack || []).slice(0, 3).join(" · "))}</span><b>${esc(shortName(p.name))}</b></div>`}
          <span class="pc__n">${pad2(i + 1)}</span>
          <span class="pc__cat">${esc(p.cat)}</span>
          <span class="pc__view" aria-hidden="true">Preview</span>
        </div>
        <div class="pc__body">
          <p class="pc__meta">${esc(p.meta || "")}</p>
          <h3>${esc(shortName(p.name))}</h3>
          <p class="pc__desc">${esc(p.description)}</p>
          <ul class="tags">${(p.stack || []).slice(0, 4).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <div class="pc__links">${link(p.live, (p.liveLabel || "Live demo") + " ↗")}${link(p.github, "Source ↗")}${!p.live && !p.github ? `<span class="pc__note">${esc(p.note || "Private project")}</span>` : ""}</div>
        </div>
      </li>`).join("");

    // services
    $("#srows").innerHTML = C.services.items.map((sv, i) => `
      <li class="svc rv spot" style="--d:${(i % 3) * 0.08}s">
        <span class="svc__icon" aria-hidden="true">${iconFor(sv.name)}</span>
        <span class="svc__n">${pad2(i + 1)}</span>
        <h3>${esc(sv.name)}</h3>
        <p>${esc(sv.desc)}</p>
        <dl><div><dt>You get</dt><dd>${esc(sv.deliverable)}</dd></div><div><dt>Related work</dt><dd>${esc(sv.related)}</dd></div></dl>
        <ul class="tags">${(sv.stack || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </li>`).join("");

    // experience
    $("#erows").innerHTML = C.experience.items.map((e) => `
      <li class="erow rv">
        <div class="erow__when">${esc(e.period)}${e.status ? `<b class="${/upcoming|selected/i.test(e.status) ? "up" : ""}">${esc(e.status)}</b>` : ""}</div>
        <div><h3>${esc(e.role)}</h3><p class="erow__org">${esc(e.org)}</p></div>
        <div class="erow__body"><p>${esc(e.summary)}</p>
          <ul class="pts">${(e.points || []).map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
          <ul class="tags">${(e.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
      </li>`).join("");

    // skills
    const tech = [...new Set(C.skillsFull.groups.flatMap((g) => g.items))];
    const row = (arr) => [...arr, ...arr].map((t) => `<span>${esc(t)}</span>`).join("");
    if ($("#sgroups")) $("#sgroups").innerHTML = C.skillsFull.groups.map((g, i) => `<div class="skg rv spot" style="--d:${(i % 3) * 0.06}s">
        <div class="skg__head"><span class="skg__icon" aria-hidden="true">${iconFor(g.name)}</span><h3>${esc(g.name)}</h3></div>
        <ul class="tags">${g.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("");

    // credentials
    if ($("#edu")) $("#edu").innerHTML = C.education.items.map((e) => `<li class="rv"><b>${esc(e.program)}</b><span>${esc(e.school)}</span><p>${esc(e.detail)}</p></li>`).join("");
    if ($("#ach")) $("#ach").innerHTML = C.achievements.items.map((a) => `<li class="rv"><b>${esc(a.name)}</b><span>${esc(a.detail)}</span></li>`).join("");
    $("#certCount").textContent = `(${C.certifications.items.length})`;
    $("#certs").innerHTML = C.certifications.items.map((c, i) => `
      <li class="cert-card rv" style="--d:${(i % 4) * 0.06}s">
        <button class="cert-card__thumb" type="button" data-cert="${i}" aria-label="Preview certificate: ${esc(c.name)}">
          ${c.image ? `<img src="${esc(c.image)}" alt="" loading="lazy" decoding="async">`
            : `<span class="cert-card__ph"><em>${esc(c.issuer)}</em><b>${esc(c.name)}</b><small>Certificate of completion · ${esc(c.date)}</small></span>`}
          <span class="cert-card__zoom" aria-hidden="true">${c.image ? "View" : "Details"}</span>
        </button>
        <div class="cert-card__body">
          <span class="cert-card__issuer">${esc(c.issuer)} · ${esc(c.date)}</span>
          <b>${esc(c.name)}</b>
          ${c.verify ? `<a href="${esc(c.verify)}" target="_blank" rel="noopener">Verify ↗</a>` : c.id ? `<span class="cert-card__id">ID ${esc(c.id)}</span>` : ""}
        </div>
      </li>`).join("");

    // contact
    const k = C.contact;
    const mail = $("#contactMail");
    if (k.email) { mail.href = `mailto:${k.email}`; mail.textContent = k.email; } else mail.hidden = true;
    $("#contactLinks").innerHTML = iconRow(false); $("#contactLinks").classList.add("icons");
    const rb = $("#resumeBtn");
    if (C.resume?.pdf) { rb.href = C.resume.pdf; rb.setAttribute("download", "Sajjad-Haider-Resume.pdf"); }
    else if (k.email) rb.href = `mailto:${k.email}?subject=${encodeURIComponent("Résumé request")}`;
    else rb.hidden = true;

    // split section titles into words
    $$(".h2").forEach((h) => {
      let i = 0;
      const walk = (node) => [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(" "); return; }
            const w = document.createElement("span"); w.className = "w";
            const s = document.createElement("span"); s.textContent = part; s.style.setProperty("--i", i++);
            w.append(s); frag.append(w);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && ch.tagName !== "BR") walk(ch);
      });
      walk(h); h.classList.add("split");
    });
    $$(".sec-head__intro, .band__text, .contact__blurb, .contact__mail, .contact__links, #resumeBtn, .cform, .filters, .statement .eyebrow, .sec-head .eyebrow").forEach((el) => el.classList.add("rv"));
  }

  /* ------------------------------------------------------------------
     SMOOTH WHEEL (light inertia) + anchor scrolling
     ------------------------------------------------------------------ */
  const SM = (() => {
    let ty = 0, cy = 0, run = false, last = 0;
    const maxY = () => document.documentElement.scrollHeight - innerHeight;
    function step(now) {
      const dt = Math.min(64, now - last); last = now;
      const k = 1 - Math.pow(1 - 0.09, dt / 16.667);
      cy += (ty - cy) * k;
      if (Math.abs(ty - cy) < 0.5) { cy = ty; run = false; }
      window.scrollTo(0, cy);
      if (run) requestAnimationFrame(step);
    }
    function go(y) {
      if (!run) cy = window.scrollY;
      ty = clamp(y, 0, maxY());
      if (!run) { run = true; last = performance.now(); requestAnimationFrame(step); }
    }
    function onWheel(e) {
      if (e.ctrlKey || document.body.classList.contains("is-loading") || document.body.classList.contains("menu-open") || document.body.classList.contains("lb-open")) return;
      if (e.target.closest?.("textarea, select")) return;
      e.preventDefault();
      const d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      if (!run) ty = window.scrollY;
      go(ty + d);
    }
    return {
      init() { window.__SM = this; if (!reduced && fine) window.addEventListener("wheel", onWheel, { passive: false }); },
      to(y) { if (reduced) window.scrollTo(0, y); else go(y); },
      stop() { run = false; },
      sync() { if (!run) ty = cy = window.scrollY; },
    };
  })();

  /* ------------------------------------------------------------------
     SCROLL-LINKED EFFECTS (one loop)
     ------------------------------------------------------------------ */
  const nav = $("#nav"), hwork = null, track = null;
  const bandVideo = null, band = null, stWords = $$("#statement .sw"), stEl = $("#statement");
  const isMobile = () => innerWidth <= 860;
  let hworkDist = 0, lastY = -1, raf = 0;

  function measure() { hworkDist = 0; }


  let lastDir = 0;
  function frame() {
    raf = 0;
    const y = window.scrollY, vh = innerHeight;
    if (y === lastY) return;
    const down = y > lastY; lastY = y;

    // nav: solid after the top, hides while scrolling down, returns on the way up
    nav.classList.toggle("is-scrolled", y > 40);
    if (!document.body.classList.contains("menu-open")) {
      if (down && y > (window.Film ? window.Film.endY() + vh : vh * 0.9)) { if (lastDir !== 1) { nav.classList.add("is-hidden"); lastDir = 1; } }
      else if (!down) { if (lastDir !== -1) { nav.classList.remove("is-hidden"); lastDir = -1; } }
    }

    // no menu item is active while the film fills the screen
    if (y < vh * 0.6) $$("#navLinks a.is-active").forEach((l) => l.classList.remove("is-active"));

    // statement: words light up across the reading zone
    const sr = stEl ? stEl.getBoundingClientRect() : null;
    if (sr && sr.top < vh && sr.bottom > 0) {
      const p = clamp((vh * 0.82 - sr.top) / (sr.height + vh * 0.25));
      const n = Math.round(p * stWords.length);
      stWords.forEach((w, i) => w.classList.toggle("on", i < n));
    }

  }
  const onScroll = () => { SM.sync(); if (!raf) raf = requestAnimationFrame(frame); };

  /* ------------------------------------------------------------------
     INTERACTIONS
     ------------------------------------------------------------------ */
  function bind() {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => { measure(); lastY = -1; onScroll(); });
    SM.init();

    // anchor links glide
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      const el = id ? document.getElementById(id) : document.body;
      if (!el) { if (window.Film && window.Film.goTo(id)) { e.preventDefault(); closeMenu(); } return; }
      e.preventDefault();
      closeMenu();
      const y = id === "home" || !id ? 0 : el.getBoundingClientRect().top + window.scrollY - (id === "work" ? 0 : 20);
      SM.to(y);
      history.replaceState(null, "", id ? `#${id}` : location.pathname);
    });

    // mobile menu
    const menuBtn = $("#menuBtn");
    menuBtn.addEventListener("click", () => {
      const open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      nav.classList.remove("is-hidden");
    });
    function closeMenu() { document.body.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", "false"); }

    // project preview window (page cards and the film's cards)
    const pm = $("#pmodal"); let pmIdx = 0, pmLast = null;
    const fillPm = (i) => {
      pmIdx = (i + allProjects.length) % allProjects.length;
      const p = allProjects[pmIdx];
      $("#pmMedia").innerHTML = p.image ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.name)}">`
        : p.icon ? `<div class="pc__icon"><img src="${esc(p.icon)}" alt="" width="96" height="96"></div>`
        : `<div class="pc__cover"><span>${esc((p.stack || []).join(" · "))}</span><b>${esc(shortName(p.name))}</b></div>`;
      $("#pmMeta").textContent = [p.cat, p.meta].filter(Boolean).join(" · ");
      $("#pmTitle").textContent = p.name;
      $("#pmDesc").textContent = p.description;
      $("#pmStack").innerHTML = (p.stack || []).map((t) => `<li>${esc(t)}</li>`).join("");
      $("#pmLinks").innerHTML = [link(p.live, (p.liveLabel || "Live demo") + " ↗"), link(p.github, "Source code ↗")].filter(Boolean).join("")
        || `<p class="pmodal__note">${esc(p.note || "Private project: demo available on request.")}</p>`;
    };
    const openPm = (i) => { pmLast = document.activeElement; fillPm(i); pm.hidden = false; requestAnimationFrame(() => pm.classList.add("on")); document.body.classList.add("lb-open"); $("#pmClose").focus(); };
    const closePm = () => { pm.classList.remove("on"); document.body.classList.remove("lb-open"); setTimeout(() => { pm.hidden = true; }, 300); pmLast?.focus?.(); };
    const openFrom = (e) => {
      if (e.target.closest("a, .filters")) return;
      const pc = e.target.closest("#plistRows > li"), fc = e.target.closest("#fCards .card");
      if (pc) openPm(allProjects.indexOf(projects[+pc.dataset.i]));
      else if (fc) { const k = allProjects.findIndex((p) => shortName(p.name) === shortName(fc.dataset.project)); openPm(k < 0 ? 0 : k); }
    };
    document.addEventListener("click", openFrom);
    document.addEventListener("keydown", (e) => {
      if (!pm.hidden) {
        if (e.key === "Escape") closePm();
        if (e.key === "ArrowRight") fillPm(pmIdx + 1);
        if (e.key === "ArrowLeft") fillPm(pmIdx - 1);
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && e.target.closest?.("#fCards .card, #plistRows > li")) { e.preventDefault(); openFrom(e); }
    });
    $("#pmClose").addEventListener("click", closePm);
    $("#pmPrev").addEventListener("click", () => fillPm(pmIdx - 1));
    $("#pmNext").addEventListener("click", () => fillPm(pmIdx + 1));
    pm.addEventListener("click", (e) => { if (e.target === pm) closePm(); });
    $$("#plistRows > li").forEach((li) => { li.tabIndex = 0; li.setAttribute("role", "button"); li.setAttribute("aria-label", `Preview ${li.querySelector("h3").textContent}`); });

    // certificate lightbox
    const lb = $("#lightbox"), lbImg = $("#lightboxImg"), lbCap = $("#lightboxCap");
    const closeLb = () => { lb.classList.remove("on"); setTimeout(() => { lb.hidden = true; lbImg.removeAttribute("src"); }, 300); document.body.classList.remove("lb-open"); };
    $("#certs").addEventListener("click", (e) => {
      const t = e.target.closest("[data-cert]"); if (!t) return;
      const c = C.certifications.items[+t.dataset.cert];
      if (!c.image) { if (c.verify) window.open(c.verify, "_blank", "noopener"); return; }
      lbImg.src = c.image; lbImg.alt = `${c.name} certificate`;
      lbCap.innerHTML = `<b>${esc(c.name)}</b><span>${esc(c.issuer)} · ${esc(c.date)}</span>${c.verify ? `<a href="${esc(c.verify)}" target="_blank" rel="noopener">Verify credential ↗</a>` : ""}`;
      lb.hidden = false; requestAnimationFrame(() => lb.classList.add("on")); document.body.classList.add("lb-open");
      $("#lightboxClose").focus();
    });
    $("#lightboxClose").addEventListener("click", closeLb);
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

    // project filters + rows
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $$("#filters button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      $$("#plistRows > li").forEach((r) => r.classList.toggle("is-hidden", b.dataset.cat !== "All" && r.dataset.cat !== b.dataset.cat));
    });
    $("#plistRows").addEventListener("click", (e) => {
      const b = e.target.closest(".prow__link"); if (!b) return;
      const row = b.closest(".prow"), open = !row.classList.contains("is-open");
      row.classList.toggle("is-open", open); b.setAttribute("aria-expanded", String(open));
    });

    // services accordion
    $("#srows").addEventListener("click", (e) => {
      const b = e.target.closest(".srow__head"); if (!b) return;
      const row = b.closest(".srow"), open = !row.classList.contains("is-open");
      $$(".srow").forEach((r) => { r.classList.remove("is-open"); r.querySelector(".srow__head").setAttribute("aria-expanded", "false"); });
      if (open) { row.classList.add("is-open"); b.setAttribute("aria-expanded", "true"); }
    });

    // floating preview on the project index (fine pointers)
    if (false) {
      const pv = $("#preview"), inner = $("#previewInner");
      let tx = 0, ty = 0, cx = 0, cy = 0, on = false, loop = 0, cur = -1;
      const tick = () => { cx += (tx - cx) * 0.16; cy += (ty - cy) * 0.16; pv.style.left = cx + "px"; pv.style.top = cy + "px"; loop = on || Math.abs(tx - cx) > 0.5 ? requestAnimationFrame(tick) : 0; };
      $("#plistRows").addEventListener("pointermove", (e) => {
        tx = e.clientX + 200; ty = e.clientY;
        const row = e.target.closest(".prow");
        if (!row) return;
        const i = +row.dataset.i;
        if (i !== cur) {
          cur = i; const p = projects[i];
          inner.innerHTML = p.image ? `<img src="${esc(p.image)}" alt="">`
            : `<div class="cover"><span>${esc(p.cat)}</span><div><b>${esc(shortName(p.name))}</b><br><span>${esc((p.stack || []).slice(0, 4).join(" · "))}</span></div></div>`;
        }
        if (!on) { on = true; cx = tx; cy = ty; pv.classList.add("on"); }
        if (!loop) loop = requestAnimationFrame(tick);
      });
      $("#plistRows").addEventListener("pointerleave", () => { on = false; cur = -1; pv.classList.remove("on"); });
    }

    // reveals
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in"); io.unobserve(en.target);
      if (en.target.matches(".counters li")) countUp(en.target.querySelector("b"));
    }), { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    $$(".rv, .h2, .contact__title").forEach((el) => io.observe(el));
    $$(".counters li").forEach((li, i) => li.style.setProperty("--d", `${i * 0.12}s`));

    // ambient videos play only near the viewport
    const vio = new IntersectionObserver((ents) => ents.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play?.().catch(() => {}); }
      else v.pause?.();
    }), { rootMargin: "200px 0px" });
    $$(".lazyvid").forEach((v) => vio.observe(v));

    // nav active section
    const links = $$("#navLinks a");
    const sio = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting && window.scrollY > innerHeight * 0.6) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["about", "work", "projects", "services", "experience", "skills", "education", "contact"].forEach((id) => { const el = document.getElementById(id); if (el) sio.observe(el); });

    // contact form: posts to C.contact.formEndpoint, falls back to the visitor's mail app
    const form = $("#contactForm");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const st = $("#cformStatus"), btn = $("#cformBtn");
      const data = Object.fromEntries(new FormData(form).entries());
      if (data._gotcha) return;
      let bad = false;
      form.querySelectorAll("[required]").forEach((el) => {
        const ok = el.value.trim() && (el.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
        el.closest(".field").classList.toggle("is-invalid", !ok); if (!ok) bad = true;
      });
      st.className = "cform__status";
      if (bad) { st.textContent = "Please fill in your name, a valid email and a message."; st.classList.add("err"); return; }
      const k = C.contact;
      const mailto = () => {
        const body = `${data.message}\n\n— ${data.name} (${data.email})`;
        location.href = `mailto:${k.email}?subject=${encodeURIComponent(`${data.topic} — ${data.name}`)}&body=${encodeURIComponent(body)}`;
      };
      if (k.formEndpoint) {
        btn.disabled = true; btn.classList.add("is-busy"); st.textContent = "Sending…";
        try {
          const r = await fetch(k.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({ name: data.name, email: data.email, topic: data.topic, message: data.message,
              _subject: `Portfolio: ${data.topic} — ${data.name}`, _replyto: data.email, _template: "table", _captcha: "false" }) });
          const j = await r.json().catch(() => ({}));
          if (!r.ok || j.success === false || j.success === "false") throw new Error(j.message || r.status);
          st.textContent = "Thanks — your message is on its way. I'll reply within a day or two."; st.classList.add("ok");
          form.classList.add("is-sent"); form.reset();
        } catch {
          if (k.email) { st.textContent = "Direct send is unavailable right now, so your email app is opening with the message ready."; st.classList.add("ok"); mailto(); }
          else { st.textContent = "Couldn't send right now. Please try again later."; st.classList.add("err"); }
        } finally { btn.disabled = false; btn.classList.remove("is-busy"); }
      } else if (k.email) {
        mailto(); st.textContent = "Opening your email app with the message ready to send…"; st.classList.add("ok");
      }
    });
    form.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("is-invalid"));
  }

  // soft light that follows the cursor on cards
  function spotlights() {
    if (!fine || reduced) return;
    $$(".cform, .erow, .edu li").forEach((el) => el.classList.add("spot"));
    document.addEventListener("pointermove", (e) => {
      const el = e.target.closest?.(".spot"); if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`); el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  function countUp(b) {
    const to = +b.dataset.to; if (!to) return;
    const suf = b.dataset.suffix || "", t0 = performance.now(), dur = reduced ? 1 : 1600;
    const step = (now) => {
      const p = clamp((now - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      b.textContent = Math.round(to * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- footer: links, local time, back to top ---------- */
  function footer() {
    const fi = $("#footerIcons"); if (fi) fi.innerHTML = iconRow(false);
    const fpj = $("#footerProjects");
    if (fpj) fpj.innerHTML = projects.slice(0, 6).map((p, i) => `<a href="#work" data-open-project="${i}">${esc(shortName(p.name))}</a>`).join("") + `<a href="#work" class="fpro__all">All ${projects.length} projects →</a>`;
    const fres = $("#footerResources"), kk = C.contact;
    if (fres) fres.innerHTML = [
      C.resume?.pdf && `<a href="${esc(C.resume.pdf)}" download="Sajjad-Haider-Resume.pdf">Résumé (PDF)</a>`,
      `<a href="#education">Certificates (${C.certifications.items.length})</a>`,
      kk.github && `<a href="${esc(kk.github)}" target="_blank" rel="noopener">GitHub ↗</a>`,
      kk.linkedin && `<a href="${esc(kk.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`,
      kk.whatsapp && `<a href="${esc(kk.whatsapp)}" target="_blank" rel="noopener">WhatsApp ↗</a>`,
    ].filter(Boolean).join("");
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-open-project]"); if (!a) return;
      e.preventDefault();
      const card = document.querySelector(`#plistRows > li[data-i="${a.dataset.openProject}"]`);
      if (card) { SM.to(document.getElementById("work").getBoundingClientRect().top + scrollY - 20); setTimeout(() => card.click(), 700); }
    });
    const fsv = $("#footerServices"); if (fsv) fsv.innerHTML = C.services.items.map((x) => `<a href="#services">${esc(x.name)}</a>`).join("");
    const fm = $("#footerMail"); if (fm && C.contact.email) { fm.href = `mailto:${C.contact.email}`; fm.textContent = C.contact.email; }
    const clock = () => {
      try { $("#localTime").textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" }).format(new Date()); } catch {}
    };
    clock(); setInterval(clock, 30000);
    $("#toTop").addEventListener("click", () => SM.to(0));
  }

  render();
  footer();
  spotlights();
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  bind();
  measure();
  window.addEventListener("load", () => { measure(); lastY = -1; onScroll(); });
  onScroll();
})();
