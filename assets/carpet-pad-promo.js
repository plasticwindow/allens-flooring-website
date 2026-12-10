const padPromos = document.querySelectorAll(".pad-promo:not([hidden])");
const padPointerEffects = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

if (padPromos.length && "IntersectionObserver" in window) {
  const entranceObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.dataset.entered = "";
      observer.unobserve(entry.target);
    }
  }, { threshold: .15 });

  padPromos.forEach((promo) => entranceObserver.observe(promo));
}

for (const promo of padPromos) {
  promo.addEventListener("pointermove", (event) => {
    if (!padPointerEffects.matches || event.pointerType === "touch") return;

    const bounds = promo.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    promo.style.setProperty("--pad-light-x", `${x * 100}%`);
    promo.style.setProperty("--pad-light-y", `${y * 100}%`);
    promo.style.setProperty("--pad-art-x", `${(x - .5) * 12}px`);
    promo.style.setProperty("--pad-art-y", `${(y - .5) * 10}px`);
  }, { passive: true });
}
