/* =====================================================================
   CERTIFICATES — an endless two-row slider.
   Rows glide in opposite directions, slow down and stop under the
   cursor, can be dragged or swiped (with momentum), and pause when
   off screen. Clicking a certificate still opens its preview.
   ===================================================================== */
(() => {
  const list = document.getElementById("certs"); if (!list) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SEAL = '<svg class="cert-card__seal" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="24" cy="24" r="21" stroke-dasharray="2 3"/><circle cx="24" cy="24" r="15"/><path d="M17 24.5l4.5 4.5L31 19.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const rows = [];

  function build() {
    const cards = [...list.querySelectorAll(":scope > .cert-card")];
    if (!cards.length || list.dataset.fx) return;
    list.dataset.fx = "1";
    cards.forEach((c) => { c.classList.remove("rv", "in"); c.style.removeProperty("--d"); });
    list.querySelectorAll(".cert-card__ph").forEach((ph) => ph.insertAdjacentHTML("beforeend", SEAL));
    list.classList.remove("certgrid"); list.classList.add("cm");
    const half = Math.ceil(cards.length / 2);
    const groups = [cards.slice(0, half), cards.slice(half)].filter((g) => g.length);
    list.innerHTML = "";
    groups.forEach((g, r) => {
      const row = document.createElement("li"); row.className = "cm-row"; row.setAttribute("role", "presentation");
      const track = document.createElement("ul"); track.className = "cm-track";
      g.forEach((c) => track.appendChild(c));
      row.appendChild(track); list.appendChild(row);
      rows.push({ row, track, originals: g, x: 0, v: 0, base: (r % 2 ? -1 : 1) * 34, hover: false, drag: null, setW: 0, moved: false });
    });
    rows.forEach(fill);
    rows.forEach(bindRow);
    window.addEventListener("resize", () => rows.forEach(fill));
    observe();
  }

  // repeat the row's cards until it can loop without a gap
  function fill(R) {
    R.track.querySelectorAll(".cm-clone").forEach((n) => n.remove());
    const gap = parseFloat(getComputedStyle(R.track).columnGap) || 0;
    R.setW = R.originals.reduce((w, c) => w + c.getBoundingClientRect().width + gap, 0);
    if (!R.setW) return;
    const need = R.row.clientWidth + R.setW;
    for (let w = R.setW; w < need + R.setW; w += R.setW) {
      R.originals.forEach((c) => {
        const k = c.cloneNode(true); k.classList.add("cm-clone"); k.setAttribute("aria-hidden", "true");
        k.querySelectorAll("a, button").forEach((el) => el.setAttribute("tabindex", "-1"));
        R.track.appendChild(k);
      });
    }
  }

  function bindRow(R) {
    const row = R.row;
    row.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") R.hover = true; });
    row.addEventListener("pointerleave", () => { R.hover = false; });
    row.addEventListener("focusin", () => { R.hover = true; });
    row.addEventListener("focusout", () => { R.hover = false; });
    row.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      R.drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x0: R.x, last: e.clientX, t: performance.now(), vel: 0, axis: null };
      R.moved = false;
    });
    row.addEventListener("pointermove", (e) => {
      const d = R.drag; if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
      if (!d.axis) { if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return; d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y"; if (d.axis === "x") { row.setPointerCapture(e.pointerId); row.classList.add("is-dragging"); } }
      if (d.axis !== "x") { R.drag = null; return; }
      R.moved = true;
      const now = performance.now(), dt = Math.max(1, now - d.t);
      d.vel = 0.8 * d.vel + 0.2 * ((d.last - e.clientX) / dt * 1000);
      d.last = e.clientX; d.t = now;
      R.x = d.x0 - dx;
    });
    const end = (e) => {
      const d = R.drag; if (!d || d.id !== e.pointerId) return;
      R.drag = null; row.classList.remove("is-dragging");
      if (d.axis === "x") R.v = Math.max(-2400, Math.min(2400, d.vel));   // fling
    };
    row.addEventListener("pointerup", end);
    row.addEventListener("pointercancel", end);
    // a drag is not a click
    row.addEventListener("click", (e) => { if (R.moved) { e.stopPropagation(); e.preventDefault(); R.moved = false; } }, true);
  }

  let visible = false, running = false;
  function observe() {
    new IntersectionObserver((ents) => {
      visible = ents[0].isIntersecting;
      if (visible) { list.classList.add("in"); if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); } }
    }, { threshold: 0.12 }).observe(list);
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (visible) rows.forEach((R) => {
      if (!R.setW) return;
      if (!R.drag) {
        const target = reduced || R.hover ? 0 : R.base;
        R.v += (target - R.v) * Math.min(1, dt * (Math.abs(R.v) > Math.abs(R.base) * 1.5 ? 2.2 : 4));   // flings glide, hover eases to a stop
        R.x += R.v * dt;
      }
      R.x = ((R.x % R.setW) + R.setW) % R.setW;
      R.track.style.transform = `translate3d(${-R.x.toFixed(2)}px,0,0)`;
    });
    if (visible) requestAnimationFrame(loop); else running = false;
  }

  // the count ticks up when the section appears
  function countUp() {
    const cnt = document.getElementById("certCount"); if (!cnt || reduced) return;
    const to = parseInt((cnt.textContent.match(/\d+/) || [0])[0], 10); if (!to) return;
    new IntersectionObserver((ents, io) => {
      if (!ents[0].isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (n) => { const p = Math.min(1, (n - t0) / 1100); cnt.textContent = `(${Math.round(to * (1 - Math.pow(1 - p, 3)))})`; if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 }).observe(cnt);
  }

  const start = () => { build(); countUp(); };
  if (list.children.length) start();
  else new MutationObserver((m, mo) => { if (list.children.length) { mo.disconnect(); start(); } }).observe(list, { childList: true });
})();
