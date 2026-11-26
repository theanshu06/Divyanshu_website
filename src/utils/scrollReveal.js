// Does the visitor want motion kept to a minimum?
export function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

// What animates, and how. Ordered container-first so that a child is never
// given its own reveal when an ancestor is already revealing (nested fades
// read as a stutter).
const REVEAL_RULES = [
  ['.section-head', 'reveal-up', false],
  ['.page-header .container', 'reveal-up', false],
  ['.product-card', 'reveal-up', true],
  ['.art-frame', 'reveal-wipe', false],
  ['.story-frame', 'reveal-wipe', false],
  ['.gallery-item, .gallery-card', 'reveal-wipe', true],
  ['.advantage-row', 'reveal-up', true],
  ['.process-step', 'reveal-up', true],
  ['.value-item', 'reveal-up', true],
  ['.industry-cell', 'reveal-scale', true],
  ['.stat', 'reveal-up', true],
  ['.spec-item', 'reveal-up', true],
  ['.faq-item', 'reveal-up', true],
  ['.form-group, .contact-form', 'reveal-up', true],
  ['.two-column-layout > *', 'reveal-up', true],
  ['.footer-section', 'reveal-up', true],
];

const MAX_STAGGER_STEPS = 6;
const STAGGER_STEP = 0.07;

/**
 * Scroll reveal controller.
 *
 * The previous version observed whatever carried `.reveal` at the moment it
 * ran, which was before the classes were applied and never again after a
 * client-side route change — so navigating within the site produced no
 * animation at all. This one exposes refresh(), which App calls on every
 * route change, and is idempotent so repeat calls cost nothing.
 */
export function createScrollReveal() {
  const reduced = prefersReducedMotion();

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target); // one-shot: never replay on scroll back
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -80px 0px' }
  );

  const tagElements = () => {
    REVEAL_RULES.forEach(([selector, variant, stagger]) => {
      let index = 0;
      document.querySelectorAll(selector).forEach((el) => {
        if (el.dataset.revealReady) return;
        // Skip anything already inside a revealing ancestor.
        if (el.parentElement?.closest('.reveal')) return;

        el.dataset.revealReady = '1';
        el.classList.add('reveal');
        if (variant) el.classList.add(variant);
        if (stagger) {
          el.style.transitionDelay = `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_STEP}s`;
        }
        index++;
      });
    });
  };

  const refresh = () => {
    tagElements();
    const pending = document.querySelectorAll('.reveal:not(.is-visible)');

    if (reduced) {
      // No motion: show everything straight away.
      pending.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    // Re-observing an already-observed element is a no-op, so this is safe
    // to call as often as we like.
    pending.forEach((el) => observer.observe(el));
  };

  return { refresh, destroy: () => observer.disconnect() };
}

// Parallax effect on scroll
export function initParallax() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  if (parallaxElements.length === 0) return;

  const handleScroll = () => {
    parallaxElements.forEach((element) => {
      const speed = parseFloat(element.getAttribute('data-parallax')) || 0.5;
      const rect = element.getBoundingClientRect();
      const scrolled = window.pageYOffset;
      const elementOffset = element.offsetTop;
      
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const yPos = (scrolled - elementOffset) * speed;
        element.style.transform = `translateY(${yPos}px)`;
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}

// Counter animation for stats. Same refresh() contract as the reveal
// controller, so stats animate after a route change too.
export function createCounterAnimation() {
  const reduced = prefersReducedMotion();
  const timers = new Set();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        const element = entry.target;
        const count = parseInt(element.getAttribute('data-count'));
        const suffix = element.getAttribute('data-suffix') || '';
        const decimals = parseInt(element.getAttribute('data-decimals')) || 0;
        const duration = 2000;
        const steps = 60;
        const stepDuration = duration / steps;
        let currentStep = 0;

        // Reduced motion: jump straight to the final number.
        if (reduced) {
          element.textContent = count.toFixed(decimals) + suffix;
          element.classList.add('counted');
          observer.unobserve(element);
          return;
        }

        const timer = setInterval(() => {
          currentStep++;
          const progress = currentStep / steps;
          const currentCount = Math.floor(count * progress);
          element.textContent = currentCount.toFixed(decimals) + suffix;

          if (currentStep >= steps) {
            element.textContent = count.toFixed(decimals) + suffix;
            clearInterval(timer);
            timers.delete(timer);
            element.classList.add('counted');
          }
        }, stepDuration);
        timers.add(timer);
        observer.unobserve(element);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  const refresh = () => {
    document
      .querySelectorAll('.stat strong[data-count]:not(.counted)')
      .forEach((element) => observer.observe(element));
  };

  const destroy = () => {
    timers.forEach(clearInterval);
    timers.clear();
    observer.disconnect();
  };

  return { refresh, destroy };
}

// Add smooth scroll behavior with easing
export function smoothScrollTo(element, duration = 800) {
  const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - 90;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let start = null;

  const easeInOutQuad = (t) => {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  };

  const animation = (currentTime) => {
    if (start === null) start = currentTime;
    const timeElapsed = currentTime - start;
    const run = easeInOutQuad(timeElapsed / duration);
    
    window.scrollTo(0, startPosition + distance * run);
    
    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  };

  requestAnimationFrame(animation);
}

/**
 * Pointer-driven flourishes: a cursor spotlight on photo tiles and a gentle
 * drift of the hero photo. Both write CSS custom properties rather than
 * `transform`, so they never fight the reveal transitions or the hero's
 * own ken-burns animation.
 *
 * Returns a cleanup function. Does nothing when reduced motion is requested
 * or on a device without a precise pointer.
 */
export function initPointerEffects() {
  if (prefersReducedMotion()) return () => {};
  if (!window.matchMedia?.('(pointer: fine)').matches) return () => {};

  const SPOTLIGHT_SELECTOR = '.industry-cell, .gallery-card, .product-card';

  const onPointerMove = (event) => {
    const tile = event.target.closest?.(SPOTLIGHT_SELECTOR);
    if (!tile) return;
    const rect = tile.getBoundingClientRect();
    tile.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    tile.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  let heroFrame = 0;
  const onHeroMove = (event) => {
    if (heroFrame) return; // at most one write per frame
    heroFrame = requestAnimationFrame(() => {
      heroFrame = 0;
      const scene = document.querySelector('.hero-scene');
      if (!scene) return;
      // -1..1 from the centre of the viewport
      const px = (event.clientX / window.innerWidth) * 2 - 1;
      const py = (event.clientY / window.innerHeight) * 2 - 1;
      scene.style.setProperty('--px', (-px).toFixed(3));
      scene.style.setProperty('--py', (-py).toFixed(3));
    });
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointermove', onHeroMove, { passive: true });

  return () => {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointermove', onHeroMove);
    if (heroFrame) cancelAnimationFrame(heroFrame);
  };
}
