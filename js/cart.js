/* ========================================
   CART SYSTEM
   ======================================== */
let cart = JSON.parse(localStorage.getItem('zinee-cart') || '[]');

function saveCart() {
  localStorage.setItem('zinee-cart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  renderCartItems();
  openCart();
  showToast(`${product.name} added to cart`, 'success');
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function updateCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  if (item.qty === 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  updateCartUI();
  renderCartItems();
}

function updateCartUI() {
  const count = getCartCount();
  document.querySelectorAll('#cartCount, #cartItemCount').forEach(el => {
    if (el) el.textContent = count;
  });

  const total = getCartTotal();
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalEl = document.getElementById('cartTotal');
  const footerEl = document.getElementById('cartFooter');
  const emptyEl = document.getElementById('cartEmpty');
  const freeShippingEl = document.getElementById('freeShippingMsg');

  if (subtotalEl) subtotalEl.textContent = '$' + total.toFixed(2);
  if (totalEl) totalEl.textContent = '$' + total.toFixed(2);

  if (footerEl) footerEl.style.display = cart.length > 0 ? 'block' : 'none';
  if (emptyEl) emptyEl.style.display = cart.length === 0 ? 'block' : 'none';

  if (freeShippingEl) {
    if (total >= 50) {
      freeShippingEl.textContent = '🎉 You have free shipping!';
      freeShippingEl.style.display = 'block';
    } else {
      const remaining = (50 - total).toFixed(2);
      freeShippingEl.textContent = `Add $${remaining} more for free shipping`;
      freeShippingEl.style.display = 'block';
    }
  }
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (!container) return;

  container.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item__img" style="background:${item.bgGradient || 'var(--color-beige)'};display:flex;align-items:center;justify-content:center;font-size:28px">${item.emoji || '🛍'}</div>
      <div class="cart-item__details">
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__variant">${item.category || ''}</div>
        <div class="cart-item__bottom">
          <div class="cart-item__qty">
            <button onclick="updateCartQty(${item.id}, -1)" aria-label="Decrease">−</button>
            <span>${item.qty}</span>
            <button onclick="updateCartQty(${item.id}, 1)" aria-label="Increase">+</button>
          </div>
          <span class="cart-item__price">$${(item.price * item.qty).toFixed(2)}</span>
        </div>
        <button class="cart-item__remove" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  if (drawer) drawer.classList.add('active');
  if (overlay) overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  renderCartItems();
  updateCartUI();
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  if (drawer) drawer.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();

  const cartClose = document.getElementById('cartClose');
  if (cartClose) cartClose.addEventListener('click', closeCart);

  const cartToggle = document.getElementById('cartToggle');
  if (cartToggle) cartToggle.addEventListener('click', openCart);

  const cartOverlay = document.getElementById('cartOverlay');
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
});
