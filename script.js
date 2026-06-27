/**
 * ============================================================
 * JALOLIDDIN RAJABOV — Portfolio Script
 * Premium interactions, animations & effects
 * ============================================================
 */

'use strict';

/* ── Utility: throttle ──────────────────────────────────── */
function throttle(fn, ms) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= ms) { last = now; fn(...args); }
  };
}

/* ── Utility: lerp ──────────────────────────────────────── */
function lerp(a, b, t) { return a + (b - a) * t; }

/* ============================================================
   1. LOADER
============================================================ */
(function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    // Give bar animation time to complete visually
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 1900);
  });

  // Prevent scrolling while loading
  document.body.style.overflow = 'hidden';
})();

/* ============================================================
   2. CUSTOM CURSOR
============================================================ */
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  // Only on non-touch devices
  if (window.matchMedia('(hover: none)').matches) {
    dot.style.display = 'none';
    ring.style.display = 'none';
    return;
  }

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let rafId  = null;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Dot follows instantly
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });

  // Ring follows with spring-like lag
  function animateRing() {
    ringX = lerp(ringX, mouseX, 0.12);
    ringY = lerp(ringY, mouseY, 0.12);
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    rafId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover state on interactive elements
  const interactiveSelector = 'a, button, [role="button"], input, textarea, select, label, .project-card, .skill-tag, .about-highlight, .contact-info-card';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.remove('cursor-hover');
    }
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
})();

/* ============================================================
   3. NAVIGATION
============================================================ */
(function initNav() {
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('nav-hamburger');
  const mobileNav   = document.getElementById('nav-mobile');
  const overlay     = document.getElementById('nav-overlay');
  const mobileLinks = mobileNav ? mobileNav.querySelectorAll('.nav-link, .btn-primary') : [];

  // Scroll state
  const handleScroll = throttle(() => {
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', scrolled);
  }, 50);
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  function openMenu() {
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    overlay.classList.add('visible');
    overlay.style.display = 'block';
    mobileNav.style.display = 'flex';
    hamburger.setAttribute('aria-expanded', 'true');
    mobileLinks.forEach(l => l.setAttribute('tabindex', '0'));
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    overlay.classList.remove('visible');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileLinks.forEach(l => l.setAttribute('tabindex', '-1'));
    document.body.style.overflow = '';
    setTimeout(() => {
      overlay.style.display = 'none';
      if (!mobileNav.classList.contains('open')) mobileNav.style.display = 'none';
    }, 300);
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Active nav link tracking
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link[data-section]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => sectionObserver.observe(s));
})();

/* ============================================================
   4. READING PROGRESS BAR
============================================================ */
(function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;

  const update = throttle(() => {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const pct          = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width    = pct + '%';
  }, 16);

  window.addEventListener('scroll', update, { passive: true });
})();

/* ============================================================
   5. SCROLL REVEAL ANIMATIONS
============================================================ */
(function initReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if (!revealEls.length) return;

  // Respect prefers-reduced-motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    revealEls.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

  revealEls.forEach(el => observer.observe(el));
})();

/* ============================================================
   6. HERO PARTICLES
============================================================ */
(function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  const count = window.innerWidth < 640 ? 10 : 22;
  const colors = ['#00f5ff', '#8b5cf6', '#f472b6', '#00ff87', '#3b82f6'];

  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.classList.add('particle');

    const size   = Math.random() * 4 + 1;
    const color  = colors[Math.floor(Math.random() * colors.length)];
    const left   = Math.random() * 100;
    const top    = Math.random() * 100;
    const dur    = (Math.random() * 6 + 4).toFixed(1);
    const delay  = (Math.random() * 6).toFixed(1);
    const opMin  = (Math.random() * 0.2 + 0.1).toFixed(2);
    const opMax  = (Math.random() * 0.5 + 0.3).toFixed(2);

    Object.assign(p.style, {
      width:  size + 'px',
      height: size + 'px',
      left:   left + '%',
      top:    top + '%',
      background: color,
      boxShadow: `0 0 ${size * 3}px ${color}`,
      '--dur':    dur + 's',
      '--delay':  delay + 's',
      '--op-min': opMin,
      '--op-max': opMax,
    });

    container.appendChild(p);
  }
})();

/* ============================================================
   7. HERO COUNTER ANIMATION
============================================================ */
(function initCounters() {
  const counters = [
    { el: document.getElementById('stat-projects'), target: 8,   suffix: '+' },
    { el: document.getElementById('stat-months'),   target: 15,  suffix: '+' },
    { el: document.getElementById('stat-skills'),   target: 12,  suffix: '+' },
  ];

  function animateCounter(el, target, suffix, duration = 1600) {
    const start     = 0;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad
      const eased  = 1 - (1 - progress) * (1 - progress);
      const current = Math.round(start + (target - start) * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // Start counter when hero stats section is visible
  const statsEl = document.querySelector('.hero-stats');
  if (!statsEl) return;

  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      counters.forEach(({ el, target, suffix }) => {
        if (el) animateCounter(el, target, suffix);
      });
      obs.disconnect();
    }
  }, { threshold: 0.5 });

  obs.observe(statsEl);
})();

/* ============================================================
   8. MOUSE PARALLAX EFFECT (Hero)
============================================================ */
(function initParallax() {
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const heroGlow1  = document.querySelector('.hero-glow-1');
  const heroGlow2  = document.querySelector('.hero-glow-2');
  const heroVisual = document.querySelector('.hero-visual');

  let targetX = 0, targetY = 0;
  let currX   = 0, currY   = 0;

  document.addEventListener('mousemove', (e) => {
    // Normalized -1 to 1
    targetX = (e.clientX / window.innerWidth  - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animateParallax() {
    currX = lerp(currX, targetX, 0.05);
    currY = lerp(currY, targetY, 0.05);

    if (heroGlow1) {
      heroGlow1.style.transform = `translate(${currX * 20}px, ${currY * 20}px)`;
    }
    if (heroGlow2) {
      heroGlow2.style.transform = `translate(${currX * -15}px, ${currY * -15}px)`;
    }
    if (heroVisual) {
      heroVisual.style.transform = `translateY(calc(-50% + ${currY * 10}px)) translateX(${currX * 8}px)`;
    }

    requestAnimationFrame(animateParallax);
  }

  animateParallax();
})();

/* ============================================================
   9. MAGNETIC BUTTONS
============================================================ */
(function initMagneticButtons() {
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const magneticEls = document.querySelectorAll('.btn-primary, .btn-ghost, .nav-cta, .btn-submit');

  magneticEls.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect   = el.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) * 0.3;
      const dy     = (e.clientY - cy) * 0.3;
      el.style.transform = `translate(${dx}px, ${dy}px) translateY(-2px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
})();

/* ============================================================
   10. SKILL CARD TILT
============================================================ */
(function initTilt() {
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const tiltEls = document.querySelectorAll('.skill-category, .project-card');

  tiltEls.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect  = el.getBoundingClientRect();
      const cx    = rect.left + rect.width  / 2;
      const cy    = rect.top  + rect.height / 2;
      const rotX  = ((e.clientY - cy) / rect.height) * -8;
      const rotY  = ((e.clientX - cx) / rect.width)  *  8;
      el.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px) scale(1.02)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
})();

/* ============================================================
   11. SMOOTH SCROLL
============================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = document.getElementById('navbar')?.offsetHeight || 70;
      const top       = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ============================================================
   12. BACK TO TOP BUTTON
============================================================ */
(function initBackTop() {
  const btn = document.getElementById('back-top');
  if (!btn) return;

  const toggle = throttle(() => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, 100);

  window.addEventListener('scroll', toggle, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   13. CONTACT FORM
============================================================ */
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const toast   = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  const submitBtn = document.getElementById('contact-submit-btn');
  if (!form) return;

  function showToast(msg, isError = false) {
    if (!toast || !toastMsg) return;
    toast.querySelector('.toast-icon').textContent = isError ? '⚠️' : '✅';
    toastMsg.textContent = msg;
    toast.style.borderColor = isError ? 'rgba(244,114,182,0.3)' : 'rgba(0,245,255,0.2)';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = form.querySelector('#form-name').value.trim();
    const email   = form.querySelector('#form-email').value.trim();
    const subject = form.querySelector('#form-subject').value.trim();
    const message = form.querySelector('#form-message').value.trim();

    // Basic validation
    if (!name || !email || !subject || !message) {
      showToast('Please fill in all fields.', true);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', true);
      return;
    }

    // Simulate sending (no backend connected — replace with your endpoint)
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation:spin 1s linear infinite" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
      Sending…
    `;

    // Add spin animation via inline style
    const spinStyle = document.createElement('style');
    spinStyle.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
    document.head.appendChild(spinStyle);

    // Simulate async (replace with real fetch)
    await new Promise(resolve => setTimeout(resolve, 1600));

    submitBtn.disabled = false;
    submitBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
      Send Message
    `;

    form.reset();
    showToast('Message sent! I\'ll get back to you soon. 🚀');
  });
})();

/* ============================================================
   14. SECTION BACKGROUND PARALLAX
============================================================ */
(function initSectionParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.innerWidth < 768) return;

  const glows = document.querySelectorAll('.hero-glow-3, .about-glow, .skills-glow, .projects-glow, .contact-glow');

  const update = throttle(() => {
    const scrollY = window.scrollY;
    glows.forEach((el, i) => {
      const speed = 0.03 + i * 0.01;
      el.style.transform = `translateY(${scrollY * speed}px) ${el.dataset.baseTransform || ''}`;
    });
  }, 16);

  window.addEventListener('scroll', update, { passive: true });
})();

/* ============================================================
   15. TIMELINE ITEM HOVER GLOW
============================================================ */
(function initTimelineGlow() {
  const items = document.querySelectorAll('.timeline-item');
  items.forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.paddingLeft = '8px';
    });
    item.addEventListener('mouseleave', () => {
      item.style.paddingLeft = '';
    });
  });
})();

/* ============================================================
   16. DYNAMIC HERO TEXT TYPING EFFECT (subtle)
============================================================ */
(function initHeroSubtleType() {
  // Small blinking cursor effect on the hero tagline
  const tagline = document.querySelector('.hero-tagline');
  if (!tagline) return;

  // Already content from HTML — just add subtle text highlight on scroll into view
  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      tagline.style.transition = 'opacity 1s ease';
      obs.disconnect();
    }
  }, { threshold: 0.5 });
  obs.observe(tagline);
})();

/* ============================================================
   17. PROJECT CARD SHINE EFFECT
============================================================ */
(function initCardShine() {
  if (window.matchMedia('(hover: none)').matches) return;

  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    // Create shine overlay
    const shine = document.createElement('div');
    Object.assign(shine.style, {
      position:    'absolute',
      inset:       '0',
      borderRadius: 'inherit',
      pointerEvents: 'none',
      background:  'radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.06) 0%, transparent 60%)',
      opacity:     '0',
      transition:  'opacity 0.3s',
      zIndex:      '3',
    });
    card.style.position = 'relative';
    card.appendChild(shine);

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const mx   = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1) + '%';
      const my   = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1) + '%';
      shine.style.setProperty('--mx', mx);
      shine.style.setProperty('--my', my);
      shine.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
      shine.style.opacity = '0';
    });
  });
})();

/* ============================================================
   18. SKILL TAG STAGGER ANIMATION
============================================================ */
(function initSkillTagStagger() {
  const categories = document.querySelectorAll('.skill-category');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const tags = entry.target.querySelectorAll('.skill-tag');
        tags.forEach((tag, i) => {
          tag.style.opacity   = '0';
          tag.style.transform = 'translateY(10px) scale(0.95)';
          setTimeout(() => {
            tag.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            tag.style.opacity    = '1';
            tag.style.transform  = '';
          }, i * 60 + 200);
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  categories.forEach(cat => obs.observe(cat));
})();

/* ============================================================
   19. FOOTER YEAR
============================================================ */
(function initFooterYear() {
  const copy = document.querySelector('.footer-copy');
  if (!copy) return;
  const year = new Date().getFullYear();
  copy.textContent = `© ${year} Jaloliddin Rajabov. All rights reserved.`;
})();

/* ============================================================
   20. PERFORMANCE — requestIdleCallback for non-critical
============================================================ */
(function deferNonCritical() {
  const idle = window.requestIdleCallback || (fn => setTimeout(fn, 100));

  idle(() => {
    // Pre-connect to Google Fonts (already in CSS @import)
    const link = document.createElement('link');
    link.rel  = 'preconnect';
    link.href = 'https://fonts.gstatic.com';
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  });
})();

/* ============================================================
   INIT COMPLETE LOG
============================================================ */
console.log(
  '%c JR Portfolio %c Loaded ✓ ',
  'background:#050508;color:#00f5ff;font-weight:bold;padding:4px 8px;border-radius:4px 0 0 4px;border:1px solid #00f5ff;border-right:none',
  'background:#00f5ff;color:#050508;font-weight:bold;padding:4px 8px;border-radius:0 4px 4px 0'
);
