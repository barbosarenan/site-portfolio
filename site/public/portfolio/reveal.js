(() => {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  if (preference.matches || !("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(
    ".work-card, .como-grid > li, .detail-grid > article, .related-grid > li, .bento > article:not(.bento-soft)",
  );
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!preference.matches && !entry.target.matches(":focus-within")) {
        entry.target.classList.add("rb-revealed");
      }
    }
  }, { threshold: 0.12 });
  for (const target of targets) observer.observe(target);
})();
