/* =====================================================================
   PROJECTS — motion for the "More projects" carousel
   - parallax: each screenshot drifts against the scroll, and cards
     further from the centre of the row sit back slightly
   - filters: cards that stay re-enter in a quick wave
   ===================================================================== */
(() => {
  const track = document.getElementById("plistRows"); if (!track) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let raf = 0;
  function paint() {
    raf = 0;
    const tr = track.getBoundingClientRect(), mid = tr.left + tr.width / 2, half = tr.width / 2 || 1;
    for (const li of track.children) {
      if (li.classList.contains("is-hidden")) continue;
      const r = li.getBoundingClientRect();
      const off = Math.max(-1.6, Math.min(1.6, (r.left + r.width / 2 - mid) / half));
      const vis = Math.max(0, Math.min(1, (Math.min(r.right, tr.right) - Math.max(r.left, tr.left)) / r.width));
      li.style.setProperty("--off", off.toFixed(3));
      li.style.setProperty("--vis", vis.toFixed(3));
    }
  }
  const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
  if (!reduced) {
    track.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    new MutationObserver(queue).observe(track, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    queue();
  }

  // filters: the cards that remain come back in a wave
  const filters = document.getElementById("filters");
  filters && filters.addEventListener("click", (e) => {
    if (!e.target.closest("button") || reduced) return;
    requestAnimationFrame(() => {
      let k = 0;
      for (const li of track.children) {
        li.classList.remove("pc--enter");
        if (li.classList.contains("is-hidden")) continue;
        void li.offsetWidth;                       // restart the animation
        li.style.setProperty("--k", k++);
        li.classList.add("pc--enter");
      }
      queue();
    });
  });
  track.addEventListener("animationend", (e) => { if (e.animationName === "pcEnter") e.target.classList.remove("pc--enter"); });
})();
