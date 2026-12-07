(() => {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  if (preference.matches || !("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(
    ".work-card, .service-card, .detail-grid > article, .skills-group, .tools-panel, .career-teaser",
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
