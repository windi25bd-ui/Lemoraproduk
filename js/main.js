// =========================================================
// LEMORA - Interactive Cart, Filter & WhatsApp Checkout
// =========================================================
const WA_NUMBER = '6281267003000';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const expanded = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', expanded);
    });
  }

  // 2. Category Filter on Produk Page
  const filterChips = document.querySelectorAll('.filter-chip');
  const productCards = document.querySelectorAll('.product-card');

  function applyFilter(category) {
    filterChips.forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.filter === category);
    });
    productCards.forEach((card) => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (filterChips.length > 0) {
    filterChips.forEach((chip) => {
      chip.addEventListener('click', () => applyFilter(chip.dataset.filter));
    });

    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('kategori');
    if (catParam) {
      applyFilter(catParam);
    }
  }

  // 3. Shopping Cart & WhatsApp Order
  let cart = JSON.parse(localStorage.getItem('lemora_cart') || '[]');

  const cartCountEl = document.getElementById('cartCount');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartTotalEl = document.getElementById('cartTotal');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const checkoutWaBtn = document.getElementById('checkoutWaBtn');

  function formatRupiah(num) {
    return 'Rp. ' + num.toLocaleString('id-ID');
  }

  function saveCart() {
    localStorage.setItem('lemora_cart', JSON.stringify(cart));
    renderCart();
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartCountEl) cartCountEl.textContent = totalQty;
    if (cartTotalEl) cartTotalEl.textContent = formatRupiah(totalPrice);

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML =
        '<p class="empty-cart">Keranjang masih kosong. Yuk pilih produk lemon favoritmu!</p>';
      return;
    }

    cartItemsContainer.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <div>${formatRupiah(item.price)}</div>
          </div>
          <div class="cart-item-qty">
            <button type="button" data-action="dec" data-index="${idx}">-</button>
            <span>${item.qty}</span>
            <button type="button" data-action="inc" data-index="${idx}">+</button>
          </div>
        </div>
      `
      )
      .join('');
  }

  function openCart() {
    if (cartDrawer) cartDrawer.classList.add('open');
    if (cartOverlay) cartOverlay.classList.add('open');
  }

  function closeCart() {
    if (cartDrawer) cartDrawer.classList.remove('open');
    if (cartOverlay) cartOverlay.classList.remove('open');
  }

  if (openCartBtn) openCartBtn.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  document.querySelectorAll('.btn-add-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const price = parseInt(btn.dataset.price, 10);
      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }
      saveCart();
      openCart();
    });
  });

  if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', (e) => {
      const target = e.target.closest('button');
      if (!target) return;
      const index = parseInt(target.dataset.index, 10);
      const action = target.dataset.action;
      if (action === 'inc') {
        cart[index].qty += 1;
      } else if (action === 'dec') {
        cart[index].qty -= 1;
        if (cart[index].qty <= 0) cart.splice(index, 1);
      }
      saveCart();
    });
  }

  if (checkoutWaBtn) {
    checkoutWaBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        window.open(
          `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo Lemora! Saya ingin bertanya seputar produk lemon.')}`,
          '_blank'
        );
        return;
      }
      const lines = cart.map(
        (item, i) => `${i + 1}. ${item.name} (${item.qty}x) - ${formatRupiah(item.price * item.qty)}`
      );
      const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const message = `Halo Lemora! Saya ingin memesan produk berikut:\n\n${lines.join(
        '\n'
      )}\n\n*Total: ${formatRupiah(total)}*\n\nMohon info ongkir & pembayarannya ya.`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    });
  }

  renderCart();
});
