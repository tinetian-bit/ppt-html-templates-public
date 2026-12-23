(function () {
  const slides = Array.from(document.querySelectorAll(".reveal .slides > section"));
  const counter = document.getElementById("slideCounter");
  const bar = document.getElementById("progressBar");
  let idx = 0;

  function render(n) {
    idx = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, i) => s.classList.toggle("active", i === idx));
    if (counter) counter.textContent = (idx + 1) + " / " + slides.length;
    if (bar) bar.style.width = (((idx + 1) / slides.length) * 100) + "%";
    if (location.hash !== "#/" + idx) history.replaceState(null, "", "#/" + idx);
  }

  function fromHash() {
    const m = location.hash.match(/^#\/(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); render(idx + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); render(idx - 1); }
    else if (e.key === "Home") { e.preventDefault(); render(0); }
    else if (e.key === "End") { e.preventDefault(); render(slides.length - 1); }
  });

  const prev = document.getElementById("prevBtn");
  const next = document.getElementById("nextBtn");
  if (prev) prev.addEventListener("click", () => render(idx - 1));
  if (next) next.addEventListener("click", () => render(idx + 1));
  window.addEventListener("hashchange", () => render(fromHash()));
  render(fromHash());
})();
