/* ========================================
   ZINÉE COSMETICS — ANIMATION ENGINE
   Intersection Observer + Scroll Effects
   ======================================== */

(function () {
  'use strict';

  /* ---- Scroll Progress Bar ---- */
  function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', function () {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? scrollTop / docHeight : 0;
      bar.style.transform = 'scaleX(' + pct + ')';
    }, { passive: true });
  }

  /* ---- Parallax ---- */
  function initParallax() {
    const layers = document.querySelectorAll('.parallax-bg');
    if (!layers.length) return;
    window.addEventListener('scroll', function () {
      const scrollY = window.scrollY;
      layers.forEach(function (el) {
        const speed = parseFloat(el.dataset.parallaxSpeed) || 0.3;
        el.style.transform = 'translateY(' + (scrollY * speed) + 'px)';
      });
    }, { passive: true });
  }

  /* ---- Intersection Observer for [data-animate] ---- */
  function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
      /* Fallback: show everything immediately */
      document.querySelectorAll('[data-animate], [data-stagger]').forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observerOpts = {
      threshold: 0.12,
      rootMargin: '0px 0px -48px 0px'
    };

    /* Single-element animations */
    const animObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          animObserver.unobserve(entry.target);
        }
      });
    }, observerOpts);

    document.querySelectorAll('[data-animate]').forEach(function (el) {
      animObserver.observe(el);
    });

    /* Stagger containers */
    const staggerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          staggerObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

    document.querySelectorAll('[data-stagger]').forEach(function (el) {
      staggerObserver.observe(el);
    });

    /* Product cards (.product-card → .card-visible) */
    const cardObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('card-visible');
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.product-card').forEach(function (el) {
      cardObserver.observe(el);
    });

    /* Trust bar items */
    const trustObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          trustObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    document.querySelectorAll('.trust-bar__item').forEach(function (el) {
      trustObserver.observe(el);
    });

    /* Title underlines */
    const titleObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          titleObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.title-underline').forEach(function (el) {
      titleObserver.observe(el);
    });
  }

  /* ---- Auto-annotate known selectors with data-animate ---- */
  function autoAnnotate() {
    var rules = [
      { sel: '.section-header',           anim: 'fade-up'     },
      { sel: '.section-title',            anim: 'fade-up'     },
      { sel: '.section-subtitle',         anim: 'fade-up'     },
      { sel: '.category-card',            anim: 'scale-up'    },
      { sel: '.feature-item',             anim: 'fade-up'     },
      { sel: '.testimonial-card',         anim: 'fade-up'     },
      { sel: '.about-block',              anim: 'slide-left'  },
      { sel: '.value-card',               anim: 'fade-up'     },
      { sel: '.team-card',                anim: 'fade-up'     },
      { sel: '.process-step',             anim: 'fade-up'     },
      { sel: '.contact-method',           anim: 'fade-up'     },
      { sel: '.faq-category-btn',         anim: 'fade-up'     },
      { sel: '.returns-step',             anim: 'scale-up'    },
      { sel: '.newsletter__content',      anim: 'fade-up'     },
      { sel: '.promo-banner__content',    anim: 'fade-up'     },
      { sel: '.instagram-grid',           anim: 'fade-in'     },
      { sel: '.footer__col',              anim: 'fade-up'     }
    ];

    rules.forEach(function (rule) {
      document.querySelectorAll(rule.sel).forEach(function (el, i) {
        if (!el.hasAttribute('data-animate')) {
          el.setAttribute('data-animate', rule.anim);
          if (i > 0 && i <= 5) {
            el.setAttribute('data-delay', String(i * 100));
          }
        }
      });
    });

    /* Grid containers → stagger */
    var staggerSelectors = [
      '.features__grid',
      '.testimonials__grid',
      '.values__grid',
      '.team__grid',
      '.categories__grid',
      '.process__steps'
    ];
    staggerSelectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (!el.hasAttribute('data-stagger')) {
          el.setAttribute('data-stagger', '');
        }
      });
    });
  }

  /* ---- Page Transition ---- */
  function initPageTransition() {
    const overlay = document.querySelector('.page-transition-overlay');
    if (!overlay) return;

    /* Remove entering state once page is loaded */
    overlay.classList.remove('entering');

    document.querySelectorAll('a[href]').forEach(function (link) {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto') ||
          href.startsWith('tel') || href.startsWith('javascript') ||
          link.target === '_blank') return;

      link.addEventListener('click', function (e) {
        e.preventDefault();
        overlay.classList.add('entering');
        setTimeout(function () {
          window.location.href = href;
        }, 480);
      });
    });
  }

  /* ---- Magnetic Button ---- */
  function initMagneticButtons() {
    document.querySelectorAll('.btn-magnetic').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = 'translate(' + (x * 0.18) + 'px, ' + (y * 0.18) + 'px)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  /* ---- Skeleton → Real content swap ---- */
  function initSkeletons() {
    document.querySelectorAll('.skeleton[data-src]').forEach(function (el) {
      const img = new Image();
      img.onload = function () {
        el.classList.remove('skeleton');
        el.style.backgroundImage = 'url(' + img.src + ')';
      };
      img.src = el.dataset.src;
    });
  }

  /* ---- Init ---- */
  function init() {
    initScrollProgress();
    initParallax();
    autoAnnotate();
    initScrollAnimations();
    initPageTransition();
    initMagneticButtons();
    initSkeletons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
