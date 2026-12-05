/* =====================================================================
   Swipe carousels — project cards move left/right by swipe, drag,
   trackpad or the arrow buttons. Used for the "More projects" list
   and for the film's project cards on phones.
   ===================================================================== */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function carousel(track, { label }) {
    if (!track || track.dataset.swipe) return;
    track.dataset.swipe = "1";
    const ui = document.createElement("div");
    ui.className = "swipe-ui";
    ui.innerHTML = `
      <button type="button" class="swipe-ui__btn" data-dir="-1" aria-label="Previous ${label}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></button>
      <div class="swipe-ui__dots" role="tablist" aria-label="${label}"></div>
      <button type="button" class="swipe-ui__btn" data-dir="1" aria-label="Next ${label}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>`;
    track.after(ui);
    const dotsEl = ui.querySelector(".swipe-ui__dots");
    const [prev, next] = ui.querySelectorAll(".swipe-ui__btn");

    const items = () => [...track.children].filter((li) => li.offsetParent !== null && !li.classList.contains("is-hidden"));
    const step = () => { const it = items(); return it.length > 1 ? it[1].offsetLeft - it[0].offsetLeft : track.clientWidth; };
    const index = () => Math.round(track.scrollLeft / Math.max(1, step()));
    const go = (i) => track.scrollTo({ left: Math.max(0, i) * step(), behavior: reduced ? "auto" : "smooth" });

    function paint() {
      const it = items(), per = Math.max(1, Math.round(track.clientWidth / Math.max(1, step()))), pages = Math.max(1, it.length - per + 1);
      if (dotsEl.childElementCount !== pages) dotsEl.innerHTML = Array.from({ length: pages }, (_, i) => `<button type="button" role="tab" aria-label="${label} ${i + 1}" data-i="${i}"></button>`).join("");
      const cur = Math.min(pages - 1, index());
      [...dotsEl.children].forEach((d, i) => d.setAttribute("aria-selected", String(i === cur)));
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max;
      ui.hidden = pages <= 1;
    }
    let raf = 0;
    track.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; paint(); }); }, { passive: true });
    window.addEventListener("resize", paint);
    prev.addEventListener("click", (e) => { e.stopPropagation(); go(index() - 1); });
    next.addEventListener("click", (e) => { e.stopPropagation(); go(index() + 1); });
    dotsEl.addEventListener("click", (e) => { const d = e.target.closest("button"); if (d) { e.stopPropagation(); go(+d.dataset.i); } });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); go(index() + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); go(index() - 1); }
    });

    // mouse: drag to swipe (touch already scrolls natively); a drag never counts as a click
    let down = null, moved = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("a, button")) return;
      down = { x: e.clientX, left: track.scrollLeft }; moved = false;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - down.x;
      if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add("is-dragging"); }
      if (moved) track.scrollLeft = down.left - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = null;
      if (moved) { track.classList.remove("is-dragging"); go(index()); }
    });
    track.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    // re-check after filters change which cards are shown
    const visKey = () => [...track.children].map((li) => (li.classList.contains("is-hidden") || li.hidden ? 0 : 1)).join("");
    let shown = visKey();
    new MutationObserver(() => {
      const key = visKey();
      if (key !== shown) { shown = key; track.scrollLeft = 0; }
      paint();
    }).observe(track, { subtree: true, attributes: true, attributeFilter: ["class", "hidden"], childList: true });
    paint();
    return { paint };
  }

  function boot() {
    carousel(document.getElementById("plistRows"), { label: "Projects" });
    carousel(document.getElementById("fCards"), { label: "Featured projects" });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  window.addEventListener("load", boot);
})();
