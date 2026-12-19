/**
 * SR Auto Transport Corp — Scroll Reveals, Progress Hairline & Subtle Parallax
 * Compositor-only transform/opacity choreography with prefers-reduced-motion compliance.
 */

export function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.getElementById('scrollProgressBar');
  const revealTargets = Array.from(document.querySelectorAll('.reveal-up, .reveal-mask'));
  const parallaxTargets = Array.from(document.querySelectorAll('[data-parallax]'));

  // Enable reveal choreography only when JS runs and motion is allowed
  if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-ready');
  }

  // IntersectionObserver scroll-triggered reveals
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // Reading progress bar + gentle compositor parallax
  let ticking = false;

  const updateScrollEffects = () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (progressBar) {
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (!prefersReducedMotion && parallaxTargets.length > 0) {
      const viewportHeight = window.innerHeight;
      parallaxTargets.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '0');
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > viewportHeight + 120) return;

        // Subtle bounded offset keeps media clean inside its frame
        const offset = Math.max(-44, Math.min(44, (viewportHeight * 0.5 - rect.top) * speed));
        el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      });
    }

    ticking = false;
  };

  const requestTick = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollEffects);
    }
  };

  updateScrollEffects();
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
}
