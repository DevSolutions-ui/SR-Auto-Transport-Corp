/**
 * SR Auto Transport Corp — Navigation & Mobile Drawer Module
 * Pure Vanilla ES6+ JavaScript
 */

export function initNavigation() {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav__link'));
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav__link'));
  const sections = navLinks
    .map((link) => {
      const targetId = link.getAttribute('href');
      return targetId ? document.querySelector(targetId) : null;
    })
    .filter(Boolean);

  // Scrolled header contrast state
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  // Active navigation spy via IntersectionObserver
  if ('IntersectionObserver' in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === activeId);
          });
        });
      },
      {
        rootMargin: '-38% 0px -52% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  // Mobile drawer open / close helpers
  const closeDrawer = () => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    mobileDrawer.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    window.setTimeout(() => {
      if (menuToggle.getAttribute('aria-expanded') === 'false') {
        mobileDrawer.hidden = true;
      }
    }, 280);
  };

  const openDrawer = () => {
    if (!menuToggle || !mobileDrawer) return;
    mobileDrawer.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    document.body.classList.add('menu-open');
    requestAnimationFrame(() => {
      mobileDrawer.classList.add('is-open');
    });
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeDrawer();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeDrawer();
      }
    });
  }
}
