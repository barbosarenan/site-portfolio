// Entrada suave dos cards que ainda não estão na tela. Sem JS ou com redução de movimento, nada fica escondido.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // No celular os cards são linhas de uma lista: aparecem na hora, sem esperar a rolagem.
  if (calm.matches || matchMedia("(max-width: 760px)").matches || !("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(
    ".work-card, .como-grid > li, .detail-grid > article, .related-grid > li, .bento > article:not(.bento-soft)",
  );
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (!target.classList.contains("rb-wait")) continue;
      target.classList.replace("rb-wait", "rb-revealed");
      // Sem a classe, o card volta a responder ao mouse.
      target.addEventListener("animationend", (e) => e.target === target && target.classList.remove("rb-revealed"));
    }
  }, { threshold: 0.08 });
  for (const target of targets) {
    if (target.getBoundingClientRect().top > innerHeight) target.classList.add("rb-wait");
    observer.observe(target);
  }
})();
