/* ========================================
   MAIN.JS — Global UI interactions
   ======================================== */

/* ---- Toast Notification ---- */
function showToast(message, type = 'default') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', default: 'fa-sparkles' };
  const icon = icons[type] || icons.default;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}

/* ---- Header scroll effect ---- */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });
}

/* ---- Mobile Nav ---- */
function initMobileNav() {
  const toggle = document.getElementById('mobileToggle');
  const nav = document.getElementById('mobileNav');
  const overlay = document.getElementById('mobileOverlay');
  const close = document.getElementById('mobileNavClose');

  if (!toggle || !nav) return;

  function openNav() {
    nav.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    nav.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', openNav);
  if (close) close.addEventListener('click', closeNav);
  if (overlay) overlay.addEventListener('click', closeNav);
}

/* ---- Search Overlay ---- */
function initSearch() {
  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');

  if (!searchToggle || !searchOverlay) return;

  searchToggle.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    setTimeout(() => searchInput && searchInput.focus(), 100);
  });

  if (searchClose) {
    searchClose.addEventListener('click', () => {
      searchOverlay.classList.remove('active');
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      searchOverlay.classList.remove('active');
    }
  });

  // Close on background click
  searchOverlay.addEventListener('click', e => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove('active');
    }
  });
}

/* ---- Back to Top ---- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---- Newsletter Form ---- */
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '✓ Subscribed!';
    btn.disabled = true;
    btn.style.background = 'var(--color-success)';
    btn.style.borderColor = 'var(--color-success)';
    showToast('Welcome! Check your email for your 15% discount code.', 'success');
  });
}

/* ---- Wishlist button header ---- */
function initWishlistBtn() {
  const btn = document.getElementById('wishlistBtn');
  if (!btn) return;

  const wishlist = JSON.parse(localStorage.getItem('zinee-wishlist') || '[]');
  if (wishlist.length > 0) {
    const icon = btn.querySelector('i');
    if (icon) icon.className = 'fas fa-heart';
  }

  btn.addEventListener('click', () => {
    showToast('Wishlist feature coming soon!', 'default');
  });
}

/* ---- Scroll reveal animations ---- */
function initScrollReveal() {
  const elements = document.querySelectorAll(
    '.product-card, .category-card, .feature-card, .testimonial-card, .value-card, .team-card'
  );

  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

/* ---- Announcement bar ticker ---- */
function initAnnouncementTicker() {
  const items = document.querySelectorAll('.announcement-bar__item');
  if (items.length <= 1) return;

  let current = 0;
  items.forEach((item, i) => {
    item.style.display = i === 0 ? 'flex' : 'none';
  });

  const isMobile = window.innerWidth < 768;
  if (!isMobile) {
    items.forEach(item => { item.style.display = 'flex'; });
    return;
  }

  setInterval(() => {
    items[current].style.display = 'none';
    current = (current + 1) % items.length;
    items[current].style.display = 'flex';
  }, 3000);
}

/* ---- Smooth counter animation ---- */
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    const display = Number.isInteger(target) ? Math.floor(start) : start.toFixed(1);
    el.textContent = display + (el.dataset.suffix || '');
    if (start >= target) clearInterval(timer);
  }, 16);
}

function initCounters() {
  const counters = document.querySelectorAll('.about-stat__number');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const rawText = el.textContent;
        const num = parseFloat(rawText.replace(/[^0-9.]/g, ''));
        const suffix = rawText.replace(/[0-9.]/g, '');
        el.dataset.suffix = suffix;
        animateCounter(el, num);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ---- Sticky header category links ---- */
function initActiveNavLinks() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.header__nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.split('#')[0] === currentPage) {
      link.classList.add('active');
    }
  });
}

/* ---- Image lazy loading fallback ---- */
function initLazyImages() {
  const images = document.querySelectorAll('img[data-src]');
  if (!images.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => observer.observe(img));
}

/* ---- Initialize all ---- */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initSearch();
  initBackToTop();
  initNewsletter();
  initWishlistBtn();
  initScrollReveal();
  initAnnouncementTicker();
  initCounters();
  initActiveNavLinks();
  initLazyImages();
});
