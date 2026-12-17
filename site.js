// Lightweight progressive scroll reveals. The content remains visible without JavaScript.
document.documentElement.classList.add('reveal-ready');
const targets = document.querySelectorAll('.panel, .sources, .pager');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach((target) => {
    target.classList.add('reveal');
    observer.observe(target);
  });
} else {
  targets.forEach((target) => target.classList.add('is-visible'));
}

