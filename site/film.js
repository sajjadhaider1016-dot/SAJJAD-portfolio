/* =====================================================================
   Scroll film at the top of the page (v1 engine, scoped to #filmx)
   Content comes from config.js (window.CONFIG). Nothing personal here.
   ===================================================================== */
(() => {
  "use strict";
  const C = window.CONFIG;
  const F = C.film;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), C);

  const video = $("#video");
  const filmEl = $("#film");
  const track = $("#track");

  /* ------------------------------------------------------------------
     1. CONTENT
     ------------------------------------------------------------------ */
  function renderContent() {
    $$("#filmx [data-c]").forEach((el) => { el.textContent = get(el.dataset.c) ?? ""; });
    $("#fAboutBody").textContent = C.about.body[0] || "";
    $("#fAboutStats").innerHTML = (C.about.stats || []).map((s, i) => `<li style="--k:${i}"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></li>`).join("");
    $("#fAboutInterests").innerHTML = (C.about.interests || []).map((x, i) => `<li style="--k:${i}">${esc(x)}</li>`).join("");
    $("#fCards").innerHTML = C.work.featured.map((p, i) => cardHTML(p).replace('<li class="card">', `<li class="card" style="--k:${i}" data-project="${esc(p.name)}" tabindex="0" role="button" aria-label="Preview ${esc(p.name)}">`)).join("");
    let n = 0;
    $("#fSkillGroups").innerHTML = C.skills.groups.map((g) => `
      <div class="skill-group"><h3>${esc(g.name)}</h3>
        <ul>${g.items.map((it) => `<li class="chip" style="--k:${n++}">${esc(it)}</li>`).join("")}</ul></div>`).join("");
    const item = (x, i) => `<li style="--k:${i}"><b>${esc(x.role)}</b><span>${esc(x.org)}${x.period ? " · " + esc(x.period) : ""}</span></li>`;
    $("#fResumeEdu").innerHTML = (C.education.items || []).map((x, i) => `<li style="--k:${i}"><b>${esc(x.program)}</b><span>${esc(x.school)} · ${esc((x.detail || "").split(". ")[0].replace(/\.$/, ""))}</span></li>`).join("");
    $("#fResumeAch").innerHTML = (C.achievements.items || []).map((a) => `<li>${esc(a.name)}</li>`).join("");
    const k = C.contact;
    $("#fContactTitle").innerHTML = `<span>${esc(k.titleLines[0])}</span> <span class="accent">${esc(k.titleLines[1])}</span>`;
    const mail = $("#fContactEmail");
    if (k.email) mail.href = `mailto:${k.email}`; else mail.hidden = true;
    setupResumeButton();
  }


  function splitText(el) {
    if (!el || el.dataset.splitDone) return;
    el.dataset.splitDone = "1";
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            const inner = document.createElement("span"); inner.textContent = part; inner.style.setProperty("--i", i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1) walk(ch);
      });
    };
    walk(el);
  }

  function cardHTML(p) {
    const initials = p.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2);
    const media = p.image
      ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.name)}" loading="lazy" decoding="async" width="960" height="600">`
      : `<div class="card__mono">${p.icon ? `<img src="${esc(p.icon)}" alt="" width="64" height="64">` : `<span>${esc(initials)}</span>`}</div>`;
    const links = [
      p.live && `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live demo ↗</a>`,
      p.github && `<a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>`,
      p.extra && p.extra.href && `<a href="${esc(p.extra.href)}" target="_blank" rel="noopener">${esc(p.extra.label)} ↗</a>`,
    ].filter(Boolean).join("");
    return `<li class="card">
      <div class="card__media">${media}</div>
      <div class="card__body">
        ${p.tag ? `<p class="card__tag">${esc(p.tag)}</p>` : ""}
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.description)}</p>
        <ul class="stack">${(p.stack || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        ${links ? `<div class="card__links">${links}</div>` : p.note ? `<p class="card__note">${esc(p.note)}</p>` : ""}
      </div></li>`;
  }

  async function setupResumeButton() {
    const btn = $("#fResumeBtn");
    const fallback = () => {
      btn.removeAttribute("download");
      if (C.contact.email) {
        btn.href = `mailto:${C.contact.email}?subject=${encodeURIComponent("Résumé request")}`;
        btn.innerHTML = 'Request résumé by email <span aria-hidden="true">→</span>';
      } else btn.hidden = true;
    };
    if (!C.resume.pdf) return fallback();
    try {
      const r = await fetch(C.resume.pdf, { method: "HEAD", cache: "no-store" });
      const type = r.headers.get("content-type") || "";
      if (r.ok && !type.includes("text/html")) {
        const fname = `${C.person.firstName}-${C.person.lastName}-Resume.pdf`.replace(/\s+/g, "-");
        [btn, $("#finaleResume")].forEach((el) => { if (!el) return; el.href = C.resume.pdf; el.setAttribute("download", fname); });
      } else fallback();
    } catch { fallback(); }
  }

  /* ------------------------------------------------------------------
     2. LAYOUT — scroll track, film placement
     ------------------------------------------------------------------ */
  const L = { vw: 0, vh: 0, trackVh: 0, focus: false, w: 0, h: 0, segs: [], holds: {}, maxScroll: 1 };

  function isFocusMode() {
    return L.vw <= F.mobileBreakpoint || L.vw / L.vh < 1.1;
  }

  function layout(force) {
    const vw = window.innerWidth, vh = window.innerHeight;
    // mobile URL bars change innerHeight while scrolling: ignore small height-only changes for the track
    const heightOnly = vw === L.vw && Math.abs(vh - L.trackVh) < 140;
    const oldFrac = L.maxScroll > 1 ? window.scrollY / L.maxScroll : 0;
    L.vw = vw; L.vh = vh;
    L.focus = isFocusMode();
    document.body.classList.toggle("is-focus", L.focus);

    // film size: full height, 16:9
    L.h = vh; L.w = vh * F.aspect;
    if (L.focus && L.w < vw) { L.w = vw; L.h = vw / F.aspect; }
    filmEl.style.width = `${L.w}px`;
    filmEl.style.height = `${L.h}px`;

    if (!heightOnly || force) {
      L.trackVh = vh;
      let y = 0;
      L.segs = F.timeline.map((s) => {
        const a = y; y += s.h * vh;
        return { a, b: y, t0: s.t[0], t1: s.t[1], id: s.id };
      });
      L.holds = {};
      L.segs.forEach((s) => { if (s.id) L.holds[s.id] = { y: (s.a + s.b) / 2, t: s.t0 }; });
      track.style.height = `${vh}px`;   // chapter mode: the film is one screen, the pages follow
      L.maxScroll = 0;
    }
    measureCards();
    S.dirty = true;
  }

  function timeAtScroll(y) {
    const segs = L.segs;
    if (!segs.length) return 0;
    if (y <= 0) return segs[0].t0;
    for (const s of segs) {
      if (y < s.b) return s.t0 + (s.t1 - s.t0) * ((y - s.a) / (s.b - s.a));
    }
    return segs[segs.length - 1].t1;
  }

  function holdAtScroll(y) {
    const s = L.segs.find((g) => y >= g.a && y < g.b);
    return s && s.id && s.t0 === s.t1 ? s.id : null;
  }

  function keyed(keys, t) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [t1, v1] = keys[i];
      if (t <= t1) {
        const [t0, v0] = keys[i - 1];
        return v0 + (v1 - v0) * easeInOut((t - t0) / (t1 - t0 || 1));
      }
    }
    return keys[keys.length - 1][1];
  }

  // film position for film time t → {x, y} of its top-left corner
  function filmOrigin(t) {
    if (L.focus) {
      const fx = keyed(F.focus, t);
      const x = clamp(L.vw / 2 - fx * L.w, L.vw - L.w, 0);
      return { x, y: (L.vh - L.h) / 2 };
    }
    return { x: (L.vw - L.w) / 2 + (keyed(F.shift, t) * L.vw) / 100, y: (L.vh - L.h) / 2 };
  }
  const toScreen = (o, nx, ny) => ({ x: o.x + nx * L.w, y: o.y + ny * L.h });

  /* ------------------------------------------------------------------
     3. SYNCHRONISED UI
     ------------------------------------------------------------------ */
  const panels = {};
  let cards = [], cardRest = [], chips = [];
  function collect() {
    Object.keys(F.windows).forEach((id) => { panels[id] = { el: document.getElementById("f-" + id), vis: -1 }; });
    cards = $$("#fCards .card");
    chips = $$("#fSkillGroups .chip");
  }

  function measureCards() {
    cardRest = cards.map((c) => {
      const prev = c.style.transform;
      c.style.transform = "none";
      const r = c.getBoundingClientRect();
      c.style.transform = prev;
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
  }

  const navBtns = [];
  let activeId = null, lastHash = "";

  function render(t) {
    const o = filmOrigin(t);
    filmEl.style.transform = `translate3d(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px, 0)`;
    // right-edge fade of the film (in % of its width): hides the desk once he stands beside it
    if (F.rightFade) {
      const mr = L.focus ? 91 : keyed(F.rightFade, t);
      if (mr !== filmEl._mr) { filmEl._mr = mr; filmEl.style.setProperty("--mr", mr.toFixed(1) + "%"); }
    }

    // panels fade on their film-time windows
    const fade = F.fade;
    for (const id in panels) {
      const P = panels[id];
      const [a, b] = F.windows[id];
      const v = clamp(Math.min((t - a) / fade, (b - t) / fade));
      if (L.focus) {                       // phones: two states, CSS does the motion
        const on = v > 0.02;
        if (on !== P.on) { P.on = on; P.vis = on ? 1 : 0; P.el.style.opacity = on ? "1" : "0"; P.el.style.setProperty("--p", on ? "1" : "0"); P.el.classList.toggle("is-on", on); }
        P.vis = v;
      } else if (Math.abs(v - P.vis) > 0.002 || (v === 0) !== (P.vis === 0)) {
        P.vis = v;
        P.el.style.opacity = v.toFixed(3);
        P.el.style.setProperty("--p", easeOut(v).toFixed(3));
        P.el.classList.toggle("is-on", v > 0.02);
      }
    }

    // the drawn frame around him while he waves
    drawFrame(o, t);

    // nav state: nearest hold in film time
    let best = null, bd = Infinity;
    for (const id in L.holds) { const d = Math.abs(L.holds[id].t - t); if (d < bd) { bd = d; best = id; } }
    if (document.body.classList.contains("in-chapters")) best = null;
    if (best !== activeId) {
      activeId = best;
      navBtns.forEach((b) => b.setAttribute("aria-current", String(b.dataset.go === best)));
    }
  }

  const framePath = $("#framePath"), frameGlow = $("#frameGlow"), frameSvg = $("#frame");
  let lastD = "";
  function drawFrame(o, t) {
    const [f0, f1] = F.cues.frameDraw;
    const p = reduced ? (t >= f0 ? 1 : 0) : easeInOut(clamp((t - f0) / (f1 - f0)));
    const vis = panels.contact ? Math.max(0, panels.contact.vis) : 1;
    frameSvg.style.opacity = p > 0 ? vis.toFixed(3) : "0";
    if (p <= 0) return;
    const box = L.focus ? F.anchors.characterMobile : F.anchors.character;
    const a = toScreen(o, box[0], box[1]), b = toScreen(o, box[2], box[3]);
    const x1 = Math.max(8, a.x), y1 = Math.max(L.focus ? 76 : 96, a.y), x2 = Math.min(L.vw - 8, b.x), y2 = Math.min(L.vh - 8, b.y);
    const r = Math.min(34, (x2 - x1) / 4, (y2 - y1) / 4), cx = (x1 + x2) / 2;
    const d = `M${cx},${y2} H${x1 + r} A${r},${r} 0 0 1 ${x1},${y2 - r} V${y1 + r} A${r},${r} 0 0 1 ${x1 + r},${y1} H${x2 - r} A${r},${r} 0 0 1 ${x2},${y1 + r} V${y2 - r} A${r},${r} 0 0 1 ${x2 - r},${y2} Z`;
    if (d !== lastD) { lastD = d; framePath.setAttribute("d", d); frameGlow.setAttribute("d", d); }
    const off = (1 - p).toFixed(4);
    framePath.style.strokeDashoffset = off;
    frameGlow.style.strokeDashoffset = off;
  }

  /* ------------------------------------------------------------------
     4. SCROLL → VIDEO ENGINE
     ------------------------------------------------------------------ */
  const S = { cur: 0, target: 0, raf: 0, last: 0, ready: false, dirty: true, duration: 0 };
  const LERP = reduced ? 1 : 0.16;

  function wake() { if (!S.raf) { S.last = performance.now(); S.raf = requestAnimationFrame(tick); } }

  function tick(now) {
    S.raf = 0;
    const dt = Math.min(64, now - S.last); S.last = now;
    driveChapters(now);

    // seek only when the gap is meaningful and no seek is already in flight
    if (S.ready && video.readyState >= 1) {
      const t = clamp(S.cur, 0, (S.duration || F.timeline[F.timeline.length - 1].t[1]) - 0.042);
      if (D.mode !== "play" && !video.seeking && Math.abs(video.currentTime - t) > 0.02) video.currentTime = t;
    }

    render(S.cur);
    updateChrome();

    const settled = D.mode === "idle" && S.cur === S.target && !(S.ready && video.seeking);
    if (!settled || S.dirty) { S.dirty = false; wake(); }
  }

  const hint = $("#scrollHint");
  let lastPast = -1, lastChapter = "";
  let SY = window.scrollY;
  window.addEventListener("scroll", () => { SY = window.scrollY; }, { passive: true });
  function updateChrome() {
    const y = SY;
    if (hint && y > L.vh * 0.15) hint.classList.add("is-off");
    // the pages below slide over the film after the last hold
    const past = clamp((y - L.maxScroll) / (L.vh * 0.85));
    if (Math.abs(past - lastPast) > 0.003) {
      lastPast = past;
      document.documentElement.style.setProperty("--past", past.toFixed(3));
      document.body.classList.toggle("is-past", past >= 0.999);
      document.body.classList.toggle("in-chapters", past > 0.5);
    }
  }
  let chapterEls = [];

  /* ------------------------------------------------------------------
     CHAPTER PLAYER — the film plays itself between moments.
     Forward: real playback (smooth), sped up on long stretches.
     Back: a quick eased rewind. One gesture = one chapter.
     ------------------------------------------------------------------ */
  const CH = F.timeline.filter((s) => s.id && s.t[0] === s.t[1]).map((s) => ({ id: s.id, t: s.t[0] }));
  const LABELS = { home: "Intro", about: "About", work: "Work", skills: "Skills", resume: "Résumé", contact: "Contact" };
  const OPEN_AT = 3.6;   // the opening starts mid-turn
  const D = { mode: "idle", idx: -1, target: 0, from: 0, t0: 0, dur: 0, cool: 0, queue: 0 };
  // a swipe made while the film is moving is kept and played right after arrival
  // a swipe made during a move still counts, but only after a short pause on the section it reached
  const arrived = () => { D.arrivedAt = performance.now(); if (D.queue) { const q = D.queue; D.queue = 0; setTimeout(() => { if (D.mode === "idle") { D.cool = 0; step(q); } }, 650); } };
  const easeIO = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  function driveChapters(now) {
    if (D.mode === "play") {
      const t = video.currentTime;
      // safety net: if playback got paused or stalled, finish the move by seeking instead
      // slow network: if playback stalls while buffering, finish the move by jumping instead of waiting forever
      if (t > D.lastT + 0.01) { D.lastT = t; D.lastMove = now; }
      else if (now - (D.lastMove || D.t0) > 1200) {
        video.pause(); video.playbackRate = 1;
        D.mode = "seek"; D.from = t; D.t0 = now; D.dur = 500; D.lastMove = 0;
        return;
      }
      if (video.paused && !video.ended && now - D.t0 > 250) {
        D.mode = "seek"; D.from = t; D.t0 = now; D.dur = Math.max(600, (D.target - t) / Math.max(1, video.playbackRate) * 1000);
        video.playbackRate = 1;
        return;
      }
      if (t >= D.target - 0.04 || video.ended) {
        video.pause(); video.playbackRate = 1;
        S.cur = S.target = D.target; D.mode = "idle"; D.cool = now + 250;
        if (S.ready) video.currentTime = D.target;
        syncDots(); arrived();
      } else { S.cur = S.target = t; }
    } else if (D.mode === "seek") {
      const p = Math.min(1, (now - D.t0) / D.dur);
      S.cur = S.target = D.from + (D.target - D.from) * easeIO(p);
      if (p >= 1) { D.mode = "idle"; D.cool = now + 250; syncDots(); arrived(); }
    }
  }

  function chapter(i, opts = {}) {
    i = Math.max(0, Math.min(CH.length - 1, i));
    const to = CH[i].t, from = S.cur;
    D.idx = i; D.mode = "move"; document.body.dataset.ch = ""; syncDots();   // arrival effects wait until it gets there
    $$("#filmx .fp, #filmx .fpaper").forEach((el) => { el.scrollTop = 0; });
    if (opts.instant || reduced || !S.ready) {
      video.pause(); D.mode = "idle"; S.cur = S.target = to;
      if (S.ready) video.currentTime = to;
      syncDots(); wake(); return;
    }
    if (L.focus && (to < from - 0.05 || (to - from) / 4 > 1.9)) { phoneJump(from, to); wake(); return; }
    if (to > from + 0.05) {
      const phone = L.focus;
      const want = opts.duration || (phone ? Math.min(2.0, Math.max(1.1, (to - from) / 5)) : Math.min(3.0, Math.max(1.6, (to - from) / 3.2)));
      video.playbackRate = Math.min(phone ? 4 : 5, Math.max(1, (to - from) / want));
      D.mode = "play"; D.target = to; D.t0 = performance.now(); D.lastT = from; D.lastMove = D.t0;
      const pr = video.play(); if (pr && pr.catch) pr.catch(() => { D.mode = "seek"; D.from = from; D.t0 = performance.now(); D.dur = 1500; });
    } else {
      video.pause();
      D.mode = "seek"; D.from = from; D.target = to; D.t0 = performance.now(); D.dur = Math.min(L.focus ? 800 : 1100, 400 + Math.abs(from - to) * 40);
    }
    wake();
  }

  // phones: fade the film out, make a single seek, fade back in (and play the last stretch forward)
  function phoneJump(from, to) {
    const stage = $(".stage");
    const forward = to > from;
    const land = forward ? Math.max(from, to - 1.9 * 4) : to;    // forward: land ~2 s of 4x playback before the target
    D.mode = "jump"; video.pause(); video.playbackRate = 1;
    stage.classList.add("is-cut");
    setTimeout(() => {
      S.cur = S.target = land; wake();
      let done = false;
      const resume = () => {
        if (done) return; done = true; video.removeEventListener("seeked", resume);
        stage.classList.remove("is-cut");
        if (forward && to > land + 0.05) {
          video.playbackRate = Math.min(4, Math.max(1, (to - land) / 1.9));
          D.mode = "play"; D.target = to; D.t0 = performance.now(); D.lastT = land; D.lastMove = D.t0;
          const pr = video.play(); if (pr && pr.catch) pr.catch(() => { D.mode = "seek"; D.from = land; D.t0 = performance.now(); D.dur = 500; });
        } else {
          S.cur = S.target = to; D.mode = "idle"; D.cool = performance.now() + 250; syncDots(); arrived();
        }
        wake();
      };
      video.addEventListener("seeked", resume);
      setTimeout(resume, 700);                               // never wait forever on a slow network
    }, 200);
  }

  const atFilm = () => window.scrollY < 4 && !document.body.classList.contains("is-loading") && !document.body.classList.contains("lb-open");
  // One gesture = one section. A wheel/trackpad scroll arrives as a burst of events: only the first counts,
  // and right after arriving the section stays put for a moment so it can be read.
  const READ_MS = 900;
  function step(dir, src = "touch") {
    const now = performance.now();
    if (D.mode !== "idle") { if (src === "touch") D.queue = dir; return true; }   // a deliberate swipe during a move is kept
    if (now < D.cool) return true;
    if (src === "wheel" && now < (D.arrivedAt || 0) + READ_MS) return true;
    if (dir > 0) {
      if (D.idx < CH.length - 1) chapter(D.idx + 1);
      else { // last chapter: glide into the pages below
        const y = $(".after")?.getBoundingClientRect().top + window.scrollY || L.vh;
        window.__SM ? window.__SM.to(y) : window.scrollTo({ top: y, behavior: "smooth" });
      }
    } else if (D.idx > 0) chapter(D.idx - 1);
    return true;
  }

  function bindChapters() {
    let wheelLast = 0, wheelDir = 0, wheelArmed = true;
    window.addEventListener("wheel", (e) => {
      if (!atFilm() || e.ctrlKey) return;
      if (e.deltaY < 0 && D.idx <= 0) { e.preventDefault(); e.stopImmediatePropagation(); return; }
      e.preventDefault(); e.stopImmediatePropagation();
      const now = performance.now();
      const fresh = now - wheelLast > 280 || Math.sign(e.deltaY) !== wheelDir;   // a pause or a change of direction starts a new gesture
      wheelLast = now; wheelDir = Math.sign(e.deltaY);
      if (fresh) wheelArmed = true;
      if (!wheelArmed || Math.abs(e.deltaY) < 4) return;
      wheelArmed = false;
      step(e.deltaY > 0 ? 1 : -1, "wheel");
    }, { passive: false, capture: true });
    // Touch: a vertical swipe moves one chapter. Sideways swipes (project cards) and
    // scrolling inside a panel that has more details are left to the browser.
    let ty = null, tx = 0, box = null, atTop = true, atEnd = true;
    const scroller = (el) => {
      for (let n = el; n && n !== document.body; n = n.parentElement) {
        if (n.matches?.(".fp, .fpaper") && n.scrollHeight > n.clientHeight + 2) return n;
        if (n.id === "filmx") break;
      }
      return null;
    };
    window.addEventListener("touchstart", (e) => {
      if (!atFilm() || e.target.closest?.(".cb")) { ty = null; return; }
      ty = e.touches[0].clientY; tx = e.touches[0].clientX;
      box = scroller(e.target);
      atTop = !box || box.scrollTop <= 1;
      atEnd = !box || box.scrollTop + box.clientHeight >= box.scrollHeight - 2;
    }, { passive: true });
    window.addEventListener("touchmove", (e) => {
      if (ty === null || !atFilm() || box || e.target.closest?.(".fcards")) return;
      e.preventDefault();
    }, { passive: false });
    window.addEventListener("touchend", (e) => {
      if (ty === null) return;
      const t = e.changedTouches[0];
      const dy = ty - (t?.clientY ?? ty), dx = tx - (t?.clientX ?? tx); ty = null;
      if (Math.abs(dx) > Math.abs(dy) * 0.8) return;          // sideways: cards carousel
      if (Math.abs(dy) < 40) return;
      if (dy > 0 && !atEnd) return;                            // still reading the panel
      if (dy < 0 && !atTop) return;
      step(dy > 0 ? 1 : -1);
    }, { passive: true });
    window.addEventListener("keydown", (e) => {
      if (!atFilm() || e.target.closest?.("input, textarea, select")) return;
      const k = ["ArrowDown", "PageDown", " "].includes(e.key) ? 1 : ["ArrowUp", "PageUp"].includes(e.key) ? -1 : 0;
      if (!k) return;
      e.preventDefault();
      if (!e.repeat) step(k, "wheel");                      // holding a key doesn't race through the film
    });
    // chapter guide
    const nav = document.createElement("nav");
    nav.className = "fdots"; nav.setAttribute("aria-label", "Film chapters");
    nav.innerHTML = CH.map((c, i) => `<button type="button" data-i="${i}"><span>${LABELS[c.id] || c.id}</span><i></i></button>`).join("");
    $("#filmx").append(nav);
    nav.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (window.scrollY > 4) window.scrollTo(0, 0);
      chapter(+b.dataset.i);
    });
  }
  function syncDots() {
    $$(".fdots button").forEach((b, i) => b.setAttribute("aria-current", String(i === D.idx)));
    document.body.dataset.ch = D.mode === "idle" && D.idx >= 0 ? CH[D.idx].id : "";
    if (L.focus) requestAnimationFrame(() => $$("#filmx .fp, #filmx .fpaper").forEach(moreCue));
    const hintEl = $("#scrollHint");
    if (hintEl) hintEl.classList.toggle("is-off", D.idx < 0 || D.mode !== "idle");
  }

  function goTo(id, instant) {
    const i = CH.findIndex((c) => c.id === id);
    if (i < 0) return false;
    if (window.scrollY > 4) window.scrollTo(0, 0);
    chapter(i, { instant });
    return true;
  }
  window.Film = { goTo, holdY: () => 0, endY: () => L.maxScroll, chapter: () => D.idx, busy: () => D.mode !== "idle" };

  /* ------------------------------------------------------------------
     5. FILM LOADING — fetch with progress → blob URL, with fallbacks
     ------------------------------------------------------------------ */
  const loaderEl = $("#loader"), pctEl = $("#loaderCount");
  const txt = { set textContent(v) {} };
  const LD = { real: 0, shown: 0, raf: 0, done: false, abort: null, blobUrl: "" };

  function loaderTick() {
    const cap = LD.done ? 100 : 99;
    LD.shown += (Math.min(LD.real, cap) - LD.shown) * 0.12;
    if (LD.done && LD.shown > 99.6) LD.shown = 100;
    if (pctEl) pctEl.textContent = Math.floor(LD.shown);
    const lb = document.getElementById("loaderBar"); if (lb) lb.style.transform = `scaleX(${(LD.shown / 100).toFixed(3)})`;
    if (LD.done && LD.shown === 100) { finishLoading(); return; }
    LD.raf = requestAnimationFrame(loaderTick);
  }

  function filmSrc() { return window.innerWidth <= F.mobileBreakpoint ? F.srcMobile : F.src; }

  function waitForData(timeoutMs) {
    return new Promise((resolve, reject) => {
      if (video.readyState >= 2) return resolve();
      const done = () => { cleanup(); resolve(); };
      const fail = () => { cleanup(); reject(new Error("video error")); };
      const timer = setTimeout(() => { cleanup(); video.readyState >= 1 ? resolve() : reject(new Error("timeout")); }, timeoutMs);
      function cleanup() { clearTimeout(timer); video.removeEventListener("loadeddata", done); video.removeEventListener("error", fail); }
      video.addEventListener("loadeddata", done, { once: true });
      video.addEventListener("error", fail, { once: true });
    });
  }

  async function fetchWithProgress(url, signal) {
    const res = await fetch(url, { signal });
    if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
    const total = Number(res.headers.get("content-length")) || 0;
    const reader = res.body.getReader();
    const chunks = []; let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value); got += value.length;
      // unknown size: approach 95% asymptotically and show megabytes
      LD.real = total ? (got / total) * 100 : 95 * (1 - Math.exp(-got / 8e6));
      txt.textContent = total ? "Loading film" : `Loading film · ${(got / 1e6).toFixed(1)} MB`;
    }
    return new Blob(chunks, { type: "video/mp4" });
  }

  async function loadFilm() {
    LD.real = 0; LD.done = false;
    if (!LD.raf) LD.raf = requestAnimationFrame(loaderTick);
    const src = filmSrc();
    // phones get a film cropped to the part of the frame a portrait screen shows (sharper for the same size);
    // the video sits inside the full-frame box at that position, so everything aimed at the frame still lines up
    const crop = window.innerWidth <= F.mobileBreakpoint && F.mobileCrop;
    if (crop) {
      video.classList.add("is-crop");
      video.style.left = `${crop[0] * 100}%`; video.style.width = `${(crop[1] - crop[0]) * 100}%`;
    } else video.poster = F.poster;
    const ctrl = new AbortController(); LD.abort = ctrl;
    // Phones load the small phone film (≈3 MB) completely first, so sped-up playback never waits on
    // mobile data. Desktop streams (the browser buffers the whole film as it plays).
    const phone = window.innerWidth <= F.mobileBreakpoint;
    const slow = setTimeout(() => {}, 0);
    try {
      if (!phone) throw new Error("stream");
      const blob = await fetchWithProgress(src, ctrl.signal);
      clearTimeout(slow);
      if (LD.blobUrl) URL.revokeObjectURL(LD.blobUrl);
      LD.blobUrl = URL.createObjectURL(blob);
      performance.mark("film:fetched");
      video.src = LD.blobUrl;
    } catch (e) {
      clearTimeout(slow);
      if (phone) console.info("[film] full download failed, streaming instead:", e && e.message ? e.message : e);
      video.src = src;
    }
    video.preload = "auto";
    video.load();
    try {
      // slow connections: keep waiting (and retry the stream once) instead of giving up on the film
      try { await waitForData(20000); }
      catch (e1) {
        console.info("[film] still loading, retrying the stream");
        if (video.src.startsWith("blob:")) video.src = src;
        video.load();
        await waitForData(45000);
      }
      performance.mark("film:data");
      S.duration = video.duration || 0;
      S.ready = true;
      LD.real = 100; LD.done = true;
      video.pause();
    } catch (e) {
      console.warn("[film] could not load:", e.message);
      showLoadError();
    }
  }

  function showLoadError() {
    // no film: hide the stage, keep the page usable
    const st = $(".stage"); if (st) st.style.visibility = "hidden";
    LD.real = 100; LD.done = true;
  }

  function finishLoading() {
    LD.raf = 0;
    loaderEl.classList.add("is-done");
    document.body.classList.remove("is-loading");
    setTimeout(() => document.body.classList.add("is-ready"), 200);
    const id = location.hash.slice(1);
    if (window.scrollY > L.vh * 0.5) { chapter(CH.length - 1, { instant: true }); }
    else if (CH.some((c) => c.id === id) && id !== "home") goTo(id, true);
    else { S.cur = S.target = OPEN_AT; if (S.ready) video.currentTime = OPEN_AT; setTimeout(() => { if (D.idx < 0) chapter(0, { duration: L.focus ? 1.6 : 2.4 }); }, 250); }   // cinematic opening
    S.dirty = true; wake();
  }

  /* ------------------------------------------------------------------
     6. INTERACTION
     ------------------------------------------------------------------ */
  // phones: "more below" cue on panels that scroll
  function moreCue(el) { el.classList.toggle("has-more", L.focus && el.scrollHeight - el.clientHeight - el.scrollTop > 24); }
  function bind() {
    window.addEventListener("scroll", wake, { passive: true });
    $$("#filmx .fp, #filmx .fpaper").forEach((el) => el.addEventListener("scroll", () => moreCue(el), { passive: true }));
    let rt = 0;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { layout(false); wake(); }, 120); });
    const unlock = () => {
      const p = video.play();
      if (p && p.then) p.then(() => { if (D.mode !== "play") video.pause(); }).catch(() => {});
    };
    window.addEventListener("touchstart", unlock, { passive: true, once: true });
    window.addEventListener("pointerdown", unlock, { passive: true, once: true });
    video.addEventListener("seeked", wake);
    bindChapters();
  }

  /* ------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------ */
  renderContent();
  $$("#filmx [data-split]").forEach(splitText);
  collect();
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  layout(true);
  bind();
  S.cur = S.target = 0;
  render(S.cur);
  loadFilm();
})();
