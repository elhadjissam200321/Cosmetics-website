/* ========================================
   PRODUCT DATA
   ======================================== */
const PRODUCTS = [
  // SKINCARE
  {
    id: 1,
    name: 'Rose Glow Vitamin C Serum',
    category: 'Skincare',
    price: 58,
    originalPrice: 72,
    rating: 4.9,
    reviews: 128,
    emoji: '🌹',
    bgGradient: 'linear-gradient(135deg,#f5ede6,#e8c4a0)',
    badge: 'sale',
    badgeText: 'Sale',
    isNew: false,
    isBestseller: true,
    link: 'product.html',
    colors: ['#f5ede6', '#e8c4a0', '#c9a96e'],
    tags: ['brightening', 'anti-aging', 'vitamin-c'],
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Hydra Boost Moisturizer',
    category: 'Skincare',
    price: 46,
    originalPrice: null,
    rating: 4.8,
    reviews: 94,
    emoji: '💧',
    bgGradient: 'linear-gradient(135deg,#e6f0f5,#c4d8e8)',
    badge: 'new',
    badgeText: 'New',
    isNew: true,
    isBestseller: false,
    link: 'product.html',
    colors: ['#c4d8e8', '#a0c0d4', '#7baac0'],
    tags: ['hydrating', 'moisturizing', 'all-skin'],
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Retinol Night Repair Cream',
    category: 'Skincare',
    price: 68,
    originalPrice: null,
    rating: 4.7,
    reviews: 76,
    emoji: '✨',
    bgGradient: 'linear-gradient(135deg,#f0e6f5,#d4c4e8)',
    badge: 'bestseller',
    badgeText: 'Bestseller',
    isNew: false,
    isBestseller: true,
    link: 'product.html',
    colors: ['#d4c4e8', '#b8a8d4', '#9b8bbf'],
    tags: ['anti-aging', 'night-care', 'repair'],
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Gentle Cleansing Milk',
    category: 'Skincare',
    price: 32,
    originalPrice: null,
    rating: 4.6,
    reviews: 61,
    emoji: '🥛',
    bgGradient: 'linear-gradient(135deg,#f5f5e8,#e8e8c4)',
    badge: null,
    badgeText: null,
    isNew: false,
    isBestseller: false,
    link: 'product.html',
    colors: ['#f5f5e8', '#e8e8c4', '#dcdca0'],
    tags: ['cleansing', 'gentle', 'sensitive'],
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80'
  },
  // MAKEUP
  {
    id: 5,
    name: 'Velvet Matte Lipstick',
    category: 'Makeup',
    price: 28,
    originalPrice: 35,
    rating: 4.9,
    reviews: 215,
    emoji: '💄',
    bgGradient: 'linear-gradient(135deg,#f5e6ee,#e8b4c8)',
    badge: 'sale',
    badgeText: '-20%',
    isNew: false,
    isBestseller: true,
    link: 'product.html',
    colors: ['#c25c5c', '#e8a4a4', '#8b2020', '#d4a0a0', '#6b0000'],
    tags: ['lips', 'matte', 'long-lasting'],
    image: 'https://images.unsplash.com/photo-1583241475880-083f84372725?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: 'Glow Highlighter Palette',
    category: 'Makeup',
    price: 42,
    originalPrice: null,
    rating: 4.8,
    reviews: 143,
    emoji: '🌟',
    bgGradient: 'linear-gradient(135deg,#f5f0e6,#e8dcc4)',
    badge: 'new',
    badgeText: 'New',
    isNew: true,
    isBestseller: false,
    link: 'product.html',
    colors: ['#c9a96e', '#e8c870', '#d4b85c', '#f0d888'],
    tags: ['highlighter', 'glow', 'face'],
    image: 'https://images.unsplash.com/photo-1631730486544-38e814af9ea8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 7,
    name: 'Skin Perfector Foundation',
    category: 'Makeup',
    price: 52,
    originalPrice: null,
    rating: 4.7,
    reviews: 187,
    emoji: '🎨',
    bgGradient: 'linear-gradient(135deg,#f5ede6,#dcc4a8)',
    badge: 'bestseller',
    badgeText: 'Bestseller',
    isNew: false,
    isBestseller: true,
    link: 'product.html',
    colors: ['#f5dcc8', '#e8c4a0', '#d4a87c', '#c09060', '#a87848'],
    tags: ['foundation', 'coverage', 'skin'],
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 8,
    name: 'Volume Mascara',
    category: 'Makeup',
    price: 24,
    originalPrice: null,
    rating: 4.6,
    reviews: 98,
    emoji: '👁',
    bgGradient: 'linear-gradient(135deg,#2a2a2a,#4a4a4a)',
    badge: null,
    badgeText: null,
    isNew: true,
    isBestseller: false,
    link: 'product.html',
    colors: ['#1a1a1a', '#4a3030', '#303048'],
    tags: ['mascara', 'lashes', 'eyes'],
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80'
  },
  // FRAGRANCE
  {
    id: 9,
    name: 'Rose Elixir Eau de Parfum',
    category: 'Fragrance',
    price: 89,
    originalPrice: 110,
    rating: 4.9,
    reviews: 162,
    emoji: '🌹',
    bgGradient: 'linear-gradient(135deg,#f5e6ee,#e8b4c8)',
    badge: 'sale',
    badgeText: 'Sale',
    isNew: false,
    isBestseller: true,
    link: 'product.html',
    colors: ['#e8b4c8', '#d4a0b4', '#c08ca0'],
    tags: ['floral', 'romantic', 'long-lasting'],
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 10,
    name: 'Ambre Noir Body Mist',
    category: 'Fragrance',
    price: 36,
    originalPrice: null,
    rating: 4.7,
    reviews: 89,
    emoji: '🌙',
    bgGradient: 'linear-gradient(135deg,#2a2015,#4a3820)',
    badge: 'new',
    badgeText: 'New',
    isNew: true,
    isBestseller: false,
    link: 'product.html',
    colors: ['#4a3820', '#6a5030', '#8a7040'],
    tags: ['amber', 'woody', 'evening'],
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 11,
    name: 'Fleur Blanche Perfume',
    category: 'Fragrance',
    price: 76,
    originalPrice: null,
    rating: 4.8,
    reviews: 54,
    emoji: '🌸',
    bgGradient: 'linear-gradient(135deg,#f5f0e8,#ede8e0)',
    badge: null,
    badgeText: null,
    isNew: false,
    isBestseller: false,
    link: 'product.html',
    colors: ['#f5f0e8', '#e8e0d4', '#dcd4c8'],
    tags: ['floral', 'white-flowers', 'elegant'],
    image: 'https://images.unsplash.com/photo-1592945403407-9caf930bd0ea?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 12,
    name: 'Oud & Cedar Perfume',
    category: 'Fragrance',
    price: 124,
    originalPrice: null,
    rating: 4.9,
    reviews: 43,
    emoji: '🪵',
    bgGradient: 'linear-gradient(135deg,#3a2010,#5a3820)',
    badge: 'bestseller',
    badgeText: 'Bestseller',
    isNew: false,
    isBestseller: true,
    link: 'product.html',
    colors: ['#5a3820', '#7a5030', '#9a6840'],
    tags: ['woody', 'oud', 'luxury'],
    image: 'https://images.unsplash.com/photo-1428327237616-bb4c44dd23ed?auto=format&fit=crop&w=800&q=80'
  },
  // BODY CARE
  {
    id: 13,
    name: 'Argan Body Oil',
    category: 'Body',
    price: 44,
    originalPrice: null,
    rating: 4.8,
    reviews: 121,
    emoji: '🌿',
    bgGradient: 'linear-gradient(135deg,#e6f5e8,#c4e8c8)',
    badge: 'bestseller',
    badgeText: 'Bestseller',
    isNew: false,
    isBestseller: true,
    link: 'product.html',
    colors: ['#c4e8c8', '#a8d4ac', '#8cc090'],
    tags: ['body-oil', 'moisturizing', 'argan'],
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 14,
    name: 'Shea Butter Body Cream',
    category: 'Body',
    price: 38,
    originalPrice: 48,
    rating: 4.7,
    reviews: 88,
    emoji: '🧴',
    bgGradient: 'linear-gradient(135deg,#f5f0e6,#e8dcc4)',
    badge: 'sale',
    badgeText: '-21%',
    isNew: false,
    isBestseller: false,
    link: 'product.html',
    colors: ['#e8dcc4', '#d4c8a8', '#c0b48c'],
    tags: ['body-cream', 'shea-butter', 'rich'],
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 15,
    name: 'Rose Sugar Body Scrub',
    category: 'Body',
    price: 29,
    originalPrice: null,
    rating: 4.6,
    reviews: 67,
    emoji: '🌹',
    bgGradient: 'linear-gradient(135deg,#f5e6ee,#e8c4d4)',
    badge: 'new',
    badgeText: 'New',
    isNew: true,
    isBestseller: false,
    link: 'product.html',
    colors: ['#e8c4d4', '#d4a8bc', '#c08ca4'],
    tags: ['scrub', 'exfoliating', 'rose'],
    image: 'https://images.unsplash.com/photo-1614252235316-8bef9110a6bf?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 16,
    name: 'Lavender Bath Salts',
    category: 'Body',
    price: 22,
    originalPrice: null,
    rating: 4.7,
    reviews: 54,
    emoji: '💜',
    bgGradient: 'linear-gradient(135deg,#ede6f5,#d4c4e8)',
    badge: null,
    badgeText: null,
    isNew: false,
    isBestseller: false,
    link: 'product.html',
    colors: ['#d4c4e8', '#c0b0d4', '#ac9cc0'],
    tags: ['bath', 'lavender', 'relaxing'],
    image: 'https://images.unsplash.com/photo-1595475884562-b9e91bc98b0d?auto=format&fit=crop&w=800&q=80'
  }
];

/* ========================================
   PRODUCT CARD RENDERER
   ======================================== */
function createProductCard(product) {
  const stars = generateStars(product.rating);
  const discountPercent = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const badgeHtml = product.badge
    ? `<span class="badge badge--${product.badge}">${product.badgeText}</span>`
    : '';

  const colorSwatches = product.colors && product.colors.length > 1
    ? `<div class="product-card__colors">
        ${product.colors.slice(0, 4).map((c, i) => `
          <div class="color-swatch ${i === 0 ? 'active' : ''}" style="background:${c}" title="Shade ${i + 1}"></div>
        `).join('')}
       </div>`
    : '';

  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-card__img-wrap hover-zoom">
        <img class="product-card__img product-card__img--main" src="${product.image}" alt="${product.name}" loading="lazy" />
        <div class="product-card__img--alt">
          <img src="${product.image}" alt="${product.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover" />
          <div class="product-card__img-label">${product.category}</div>
        </div>
        <div class="product-card__badges">${badgeHtml}</div>
        <div class="product-card__actions">
          <button class="product-card__action wishlist-btn" aria-label="Add to wishlist" onclick="toggleWishlist(this, ${product.id})">
            <i class="far fa-heart"></i>
          </button>
          <button class="product-card__action" aria-label="Quick view" title="Quick View" onclick="openQuickView(${product.id})">
            <i class="far fa-eye"></i>
          </button>
          <button class="product-card__action" aria-label="Compare" title="Compare">
            <i class="fas fa-shuffle"></i>
          </button>
        </div>
        <button class="product-card__add-to-cart" onclick="addToCart({id:${product.id},name:'${product.name.replace(/'/g, "\\'")}',price:${product.price},emoji:'${product.emoji}',category:'${product.category}'})">
          Add to Cart
        </button>
      </div>
      <div class="product-card__body">
        <div class="product-card__category">${product.category}</div>
        <h3 class="product-card__name"><a href="${product.link}">${product.name}</a></h3>
        <div class="product-card__rating">
          <div class="stars" style="font-size:12px">${stars}</div>
          <span class="product-card__rating-count">(${product.reviews})</span>
        </div>
        <div class="product-card__price">
          <span class="product-card__price-current">$${product.price.toFixed(2)}</span>
          ${product.originalPrice ? `<span class="product-card__price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
          ${discountPercent ? `<span class="product-card__price-discount">-${discountPercent}%</span>` : ''}
        </div>
        ${colorSwatches}
      </div>
    </div>
  `;
}

function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function initProductCards() {
  // Color swatch switching
  document.querySelectorAll('.product-card__colors').forEach(wrap => {
    wrap.querySelectorAll('.color-swatch').forEach(swatch => {
      swatch.addEventListener('click', e => {
        e.stopPropagation();
        wrap.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
      });
    });
  });

  // Wishlist state restore
  const wl = JSON.parse(localStorage.getItem('zinee-wishlist') || '[]');
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    const card = btn.closest('[data-id]');
    if (card && wl.includes(parseInt(card.dataset.id))) {
      btn.querySelector('i').className = 'fas fa-heart';
      btn.classList.add('active');
    }
  });

  // Reveal cards — create a fresh IntersectionObserver for newly rendered cards
  const unrevealed = Array.from(document.querySelectorAll('.product-card:not(.card-visible)'));
  if (!unrevealed.length) return;

  if (!('IntersectionObserver' in window)) {
    unrevealed.forEach((card, i) => setTimeout(() => card.classList.add('card-visible'), i * 70));
    return;
  }

  let staggerIndex = 0;
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = (staggerIndex % 4) * 80; // stagger within each row of 4
        staggerIndex++;
        setTimeout(() => entry.target.classList.add('card-visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px 60px 0px' });

  unrevealed.forEach(card => obs.observe(card));
}

/* ========================================
   WISHLIST
   ======================================== */
let wishlist = JSON.parse(localStorage.getItem('zinee-wishlist') || '[]');

function toggleWishlist(btn, productId) {
  const icon = btn.querySelector('i');
  const inWishlist = wishlist.includes(productId);

  if (inWishlist) {
    wishlist = wishlist.filter(id => id !== productId);
    icon.className = 'far fa-heart';
    btn.classList.remove('active');
    showToast('Removed from wishlist', 'success');
  } else {
    wishlist.push(productId);
    icon.className = 'fas fa-heart';
    btn.classList.add('active');
    showToast('Added to wishlist ♡', 'success');
  }

  localStorage.setItem('zinee-wishlist', JSON.stringify(wishlist));
}

/* Render grids on homepage */
function renderHomeGrids() {
  const newArrivalsGrid = document.getElementById('newArrivalsGrid');
  const bestsellersGrid = document.getElementById('bestsellersGrid');

  if (newArrivalsGrid) {
    const newProducts = PRODUCTS.filter(p => p.isNew).concat(
      PRODUCTS.filter(p => !p.isNew)
    ).slice(0, 4);
    newArrivalsGrid.innerHTML = newProducts.map(p => createProductCard(p)).join('');
    initProductCards();
  }

  if (bestsellersGrid) {
    const bestsellers = PRODUCTS.filter(p => p.isBestseller).slice(0, 4);
    bestsellersGrid.innerHTML = bestsellers.map(p => createProductCard(p)).join('');
    initProductCards();
  }
}

document.addEventListener('DOMContentLoaded', renderHomeGrids);

/* ========================================
   QUICK VIEW MODAL
   ======================================== */
(function () {
  'use strict';

  var _qvQty = 1;
  var _qvProduct = null;
  var _qvColorIndex = 0;

  /* Product descriptions (short) */
  var DESCRIPTIONS = {
    Skincare: 'A luxurious formula crafted with pure botanicals to nourish, hydrate and restore your skin\'s natural radiance.',
    Makeup: 'Effortless, long-lasting color with a skin-loving formula enriched with vitamins and plant extracts.',
    Fragrance: 'An exquisite scent journey — a delicate balance of florals, woods, and warm musks that lasts all day.',
    Body: 'Rich, indulgent care for your body — deeply moisturising and infused with natural oils for silky-smooth skin.',
    Hair: 'Salon-quality treatment that strengthens, smooths and adds brilliant shine to every hair type.'
  };

  /* Inject modal HTML once into the page */
  function buildModal() {
    if (document.getElementById('quickViewOverlay')) return;
    var el = document.createElement('div');
    el.innerHTML = `
<div class="quick-view-overlay" id="quickViewOverlay" role="dialog" aria-modal="true" aria-label="Quick view">
  <div class="quick-view" id="quickViewModal">
    <button class="quick-view__close" id="qvClose" aria-label="Close">&times;</button>
    <div class="quick-view__grid">

      <!-- Gallery -->
      <div class="quick-view__gallery" id="qvGallery">
        <div class="quick-view__img-main" id="qvImgMain"></div>
        <div class="quick-view__img-thumbs" id="qvThumbs"></div>
        <div class="quick-view__badge" id="qvBadge"></div>
      </div>

      <!-- Info -->
      <div class="quick-view__info">
        <div class="quick-view__category" id="qvCategory"></div>
        <h2 class="quick-view__title" id="qvTitle"></h2>

        <div class="quick-view__rating" id="qvRating"></div>

        <div class="quick-view__price" id="qvPrice"></div>

        <p class="quick-view__desc" id="qvDesc"></p>

        <div id="qvColorsWrap" style="display:none">
          <span class="quick-view__label">Shade</span>
          <div class="quick-view__colors" id="qvColors"></div>
        </div>

        <div class="quick-view__qty-row">
          <div>
            <span class="quick-view__label">Quantity</span>
            <div class="quick-view__qty">
              <button class="quick-view__qty-btn" id="qvQtyMinus" aria-label="Decrease">−</button>
              <span class="quick-view__qty-num" id="qvQtyNum">1</span>
              <button class="quick-view__qty-btn" id="qvQtyPlus" aria-label="Increase">+</button>
            </div>
          </div>
        </div>

        <div class="quick-view__actions">
          <button class="btn btn--primary btn--full" id="qvAddCart">
            <i class="fas fa-bag-shopping"></i> Add to Cart
          </button>
          <a class="btn btn--outline btn--full" id="qvViewFull" href="product.html">
            View Full Details →
          </a>
        </div>

        <div class="quick-view__meta">
          <div class="quick-view__meta-item"><i class="fas fa-truck-fast"></i> Free shipping over $50</div>
          <div class="quick-view__meta-item"><i class="fas fa-rotate-left"></i> 30-day returns</div>
          <div class="quick-view__meta-item"><i class="fas fa-leaf"></i> Vegan &amp; cruelty-free</div>
        </div>
      </div>

    </div>
  </div>
</div>`;
    document.body.appendChild(el.firstElementChild);
    bindModalEvents();
  }

  function bindModalEvents() {
    var overlay = document.getElementById('quickViewOverlay');
    var closeBtn = document.getElementById('qvClose');
    var minusBtn = document.getElementById('qvQtyMinus');
    var plusBtn  = document.getElementById('qvQtyPlus');
    var addBtn   = document.getElementById('qvAddCart');

    closeBtn.addEventListener('click', closeQuickView);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeQuickView();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeQuickView();
    });

    minusBtn.addEventListener('click', function () {
      if (_qvQty > 1) { _qvQty--; updateQtyDisplay(); }
    });
    plusBtn.addEventListener('click', function () {
      if (_qvQty < 10) { _qvQty++; updateQtyDisplay(); }
    });

    addBtn.addEventListener('click', function () {
      if (!_qvProduct) return;
      for (var i = 0; i < _qvQty; i++) {
        if (typeof addToCart === 'function') {
          addToCart({
            id: _qvProduct.id,
            name: _qvProduct.name,
            price: _qvProduct.price,
            emoji: _qvProduct.emoji,
            category: _qvProduct.category
          });
        }
      }
      closeQuickView();
    });
  }

  function updateQtyDisplay() {
    var el = document.getElementById('qvQtyNum');
    if (el) el.textContent = _qvQty;
  }

  /* Public — called by product cards */
  window.openQuickView = function (productId) {
    var product = (typeof PRODUCTS !== 'undefined')
      ? PRODUCTS.find(function (p) { return p.id === productId; })
      : null;
    if (!product) return;

    buildModal();

    _qvProduct = product;
    _qvQty = 1;
    _qvColorIndex = 0;

    /* Gallery */
    var imgEl = document.getElementById('qvImgMain');
    imgEl.innerHTML = '<img src="' + product.image + '" alt="' + product.name + '" style="width:100%;height:100%;object-fit:cover;display:block;" />';
    imgEl.style.cssText = 'min-height:320px;';

    /* Thumbs — show 3 angle crops of the same image */
    var thumbsEl = document.getElementById('qvThumbs');
    var crops = ['top', 'center', 'bottom'];
    var baseImg = product.image.split('?')[0];
    thumbsEl.innerHTML = crops.map(function (c, i) {
      var thumbSrc = baseImg + '?auto=format&w=200&h=200&fit=crop&crop=' + c;
      var fullSrc  = baseImg + '?auto=format&w=800&fit=crop&crop=' + c;
      return '<div class="quick-view__thumb ' + (i === 0 ? 'active' : '') + '" data-full="' + fullSrc + '">'
        + '<img src="' + thumbSrc + '" alt="View ' + (i+1) + '" /></div>';
    }).join('');

    /* Thumb click → swap main image to full-size crop */
    thumbsEl.querySelectorAll('.quick-view__thumb').forEach(function (th) {
      th.addEventListener('click', function () {
        thumbsEl.querySelectorAll('.quick-view__thumb').forEach(function (t) { t.classList.remove('active'); });
        th.classList.add('active');
        imgEl.querySelector('img').src = th.dataset.full;
      });
    });

    /* Badge */
    var badgeEl = document.getElementById('qvBadge');
    if (product.badge) {
      badgeEl.innerHTML = '<span class="badge badge--' + product.badge + '">' + product.badgeText + '</span>';
    } else {
      badgeEl.innerHTML = '';
    }

    /* Category */
    document.getElementById('qvCategory').textContent = product.category;

    /* Title */
    document.getElementById('qvTitle').textContent = product.name;

    /* Rating */
    var stars = typeof generateStars === 'function' ? generateStars(product.rating) : '★★★★★';
    document.getElementById('qvRating').innerHTML =
      '<span class="stars" style="color:var(--color-gold)">' + stars + '</span>' +
      '<span class="quick-view__rating-count">(' + product.reviews + ' reviews)</span>';

    /* Price */
    var priceHtml = '<span class="quick-view__price-current">$' + product.price.toFixed(2) + '</span>';
    if (product.originalPrice) {
      var disc = Math.round((1 - product.price / product.originalPrice) * 100);
      priceHtml += '<span class="quick-view__price-original">$' + product.originalPrice.toFixed(2) + '</span>';
      priceHtml += '<span class="quick-view__price-badge">−' + disc + '%</span>';
    }
    document.getElementById('qvPrice').innerHTML = priceHtml;

    /* Description */
    document.getElementById('qvDesc').textContent =
      DESCRIPTIONS[product.category] || DESCRIPTIONS.Skincare;

    /* Colors */
    var colorsWrap = document.getElementById('qvColorsWrap');
    var colorsEl = document.getElementById('qvColors');
    if (product.colors && product.colors.length > 1) {
      colorsWrap.style.display = 'block';
      colorsEl.innerHTML = product.colors.map(function (c, i) {
        return '<button class="quick-view__color ' + (i === 0 ? 'active' : '') + '" style="background:' + c + '" data-idx="' + i + '" aria-label="Shade ' + (i + 1) + '"></button>';
      }).join('');

      colorsEl.querySelectorAll('.quick-view__color').forEach(function (btn) {
        btn.addEventListener('click', function () {
          colorsEl.querySelectorAll('.quick-view__color').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          _qvColorIndex = parseInt(btn.dataset.idx, 10);
        });
      });
    } else {
      colorsWrap.style.display = 'none';
    }

    /* Qty */
    updateQtyDisplay();

    /* View full link */
    document.getElementById('qvViewFull').href = product.link || 'product.html';

    /* Open */
    var overlay = document.getElementById('quickViewOverlay');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    /* Focus trap */
    setTimeout(function () {
      var closeBtn = document.getElementById('qvClose');
      if (closeBtn) closeBtn.focus();
    }, 100);
  };

  function closeQuickView() {
    var overlay = document.getElementById('quickViewOverlay');
    if (overlay) overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    _qvProduct = null;
  }

  /* Build modal early so it's ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildModal);
  } else {
    buildModal();
  }
})();
