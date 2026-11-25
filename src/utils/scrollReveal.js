// Scroll Reveal Animation - Triggers animations when elements enter viewport
export function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Add a small delay to stagger animations
        const delay = entry.target.style.transitionDelay || '0s';
        entry.target.classList.add('is-visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  reveals.forEach((element) => {
    observer.observe(element);
  });

  return observer;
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

// Counter animation for stats
export function initCounterAnimation() {
  const stats = document.querySelectorAll('.stat strong[data-count]');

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

        const timer = setInterval(() => {
          currentStep++;
          const progress = currentStep / steps;
          const currentCount = Math.floor(count * progress);
          element.textContent = currentCount.toFixed(decimals) + suffix;

          if (currentStep >= steps) {
            element.textContent = count.toFixed(decimals) + suffix;
            clearInterval(timer);
            element.classList.add('counted');
          }
        }, stepDuration);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  stats.forEach((element) => {
    observer.observe(element);
  });

  return observer;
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
