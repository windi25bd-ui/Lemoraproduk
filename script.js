const PRODUCTS = [
  { id: 1, name: "Le Fame Sari Lemon 200ml", price: 36000, category: "sari", img: "assets/prod_1.png" },
  { id: 2, name: "Le Fame Body Scrup Lemon Organik", price: 35000, category: "care", img: "assets/prod_2.png" },
  { id: 3, name: "Lemuno Herbal", price: 47500, category: "sari", img: "assets/prod_3.png" },
  { id: 4, name: "Man Jadda Lemon", price: 50000, category: "minuman", img: "assets/prod_4.png" },
  { id: 5, name: "Green Tea Lemon", price: 10000, category: "minuman", img: "assets/prod_5.png" },
  { id: 6, name: "Sulemon Minuman Buah", price: 12000, category: "minuman", img: "assets/prod_6.png" },
  { id: 7, name: "Lemuno Herbal", price: 47500, category: "minuman", img: "assets/prod_7.png" },
  { id: 8, name: "Madu Lemon 250gr", price: 35000, category: "madu", img: "assets/prod_8.png" },
  { id: 9, name: "Sea Salt Lemon 100gr", price: 10000, category: "care", img: "assets/prod_9.png" },
  { id: 10, name: "Madu Lemon 1000gr", price: 109000, category: "madu", img: "assets/prod_10.png" },
  { id: 11, name: "Essence Lemon", price: 38000, category: "care", img: "assets/prod_11.png" },
  { id: 12, name: "Gula Aren 100gr", price: 15000, category: "madu", img: "assets/prod_12.png" }
];

let cart = [];

function formatRupiah(num) {
  return "Rp. " + num.toLocaleString("id-ID");
}

// Kinetic Rotating Hero Headline Phrases
const DYNAMIC_PHRASES = [
  "Sejuta Kebaikan Sehatmu",
  "Segar Alami Setiap Hari",
  "100% Perasan Lemon Murni",
  "Teman Sehat Keluargamu"
];
let phraseIndex = 0;
const dynamicEl = document.getElementById("dynamicPhrase");
if (dynamicEl) {
  setInterval(() => {
    dynamicEl.classList.add("fade-out");
    setTimeout(() => {
      phraseIndex = (phraseIndex + 1) % DYNAMIC_PHRASES.length;
      dynamicEl.textContent = DYNAMIC_PHRASES[phraseIndex];
      dynamicEl.classList.remove("fade-out");
    }, 450);
  }, 3200);
}

// Render Product Cards
const productGrid = document.getElementById("productGrid");
function renderProducts(filter = "all") {
  const list = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  productGrid.innerHTML = list.map(prod => `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${prod.img}" alt="${prod.name}" loading="lazy" />
      </div>
      <h3 class="product-name">${prod.name}</h3>
      <p class="product-price">${formatRupiah(prod.price)}</p>
      <button class="add-plus-btn" onclick="addToCart(${prod.id})" aria-label="Tambah ${prod.name}">+</button>
    </article>
  `).join("");
}
renderProducts();

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
  });
});

// Cart Logic
function addToCart(id) {
  const item = PRODUCTS.find(p => p.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  updateCartUI();
  showToast(`+ ${item.name} masuk keranjang`);
}

function changeQty(id, delta) {
  const idx = cart.findIndex(c => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("cartTotalText").textContent = formatRupiah(totalPrice);

  const body = document.getElementById("cartItemsBody");
  if (cart.length === 0) {
    body.innerHTML = `<p class="cart-empty-msg">Keranjang masih kosong.<br/>Klik tombol <strong>+</strong> pada produk untuk memesan!</p>`;
    return;
  }
  body.innerHTML = cart.map(item => `
    <div class="cart-item-row">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${formatRupiah(item.price)} x ${item.qty}</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <strong>${item.qty}</strong>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}
updateCartUI();

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
document.getElementById("openCartBtn").addEventListener("click", () => {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
});
function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
}
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.getElementById("checkoutWaBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    window.open("https://wa.me/6281267003000?text=Halo%20Lemora%2C%20saya%20ingin%20bertanya%20tentang%20produk%20lemon.", "_blank");
    return;
  }
  const lines = cart.map((c, i) => `${i + 1}. ${c.name} (${c.qty}x) = ${formatRupiah(c.price * c.qty)}`);
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const msg = `Halo Lemora! Saya ingin memesan:%0A${lines.join("%0A")}%0A%0ATotal: ${formatRupiah(total)}`;
  window.open(`https://wa.me/6281267003000?text=${msg}`, "_blank");
});

function showToast(text) {
  const toast = document.getElementById("toastMsg");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Mobile menu & scroll spy
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
mobileMenuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll("main section");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 15);
  let current = "beranda";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
  });
  document.querySelectorAll(".nav-link").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
});

// Reveal on scroll + Animated Counters
let countersAnimated = false;
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      if (entry.target.classList.contains("tentang-story") && !countersAnimated) {
        countersAnimated = true;
        document.querySelectorAll(".counter").forEach(el => {
          const target = parseInt(el.dataset.target, 10);
          if (target === 0) { el.textContent = "0"; return; }
          let curr = 0;
          const step = Math.max(1, Math.ceil(target / 35));
          const timer = setInterval(() => {
            curr += step;
            if (curr >= target) { el.textContent = target; clearInterval(timer); }
            else { el.textContent = curr; }
          }, 30);
        });
      }
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
