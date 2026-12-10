document.querySelectorAll("[data-before-after]").forEach((comparison) => {
  const slider = comparison.querySelector(".comparison-range");
  if (!slider) return;

  const update = () => {
    const before = Number(slider.value);
    comparison.style.setProperty("--split", `${before}%`);
    slider.setAttribute("aria-valuetext", `${before}% before, ${100 - before}% after`);
  };

  slider.addEventListener("input", update);
  update();
});
