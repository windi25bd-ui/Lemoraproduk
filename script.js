// Kontak WhatsApp resmi langsung ke nomor Owner Lemora
const OWNER_WHATSAPP = "6281267003000";

let cart = JSON.parse(localStorage.getItem("lemora_cart") || "[]");

function saveCart() {
  localStorage.setItem("lemora_cart", JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalQty;
}

function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  saveCart();
  alert(`"${name}" ditambahkan ke keranjang!`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCartModal();
}

function openCartModal() {
  renderCartModal();
  const modal = document.getElementById("cart-modal");
  if (modal) modal.classList.add("open");
}

function closeCartModal() {
  const modal = document.getElementById("cart-modal");
  if (modal) modal.classList.remove("open");
}

function renderCartModal() {
  const listEl = document.getElementById("cart-items-list");
  const totalEl = document.getElementById("cart-total-price");
  if (!listEl || !totalEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = "<p style='padding:12px 0;'>Keranjang masih kosong.</p>";
    totalEl.textContent = "Rp 0";
    return;
  }

  let total = 0;
  listEl.innerHTML = cart
    .map((item, idx) => {
      const subtotal = item.price * item.qty;
      total += subtotal;
      return `
        <div class="cart-item-row">
          <div>
            <strong>${item.name}</strong><br>
            <small>${item.qty}x @ Rp ${item.price.toLocaleString("id-ID")}</small>
          </div>
          <div>
            <span>Rp ${subtotal.toLocaleString("id-ID")}</span>
            <button onclick="removeFromCart(${idx})" style="margin-left:8px;background:#e51c23;color:#fff;border:none;border-radius:6px;padding:2px 8px;cursor:pointer;">x</button>
          </div>
        </div>
      `;
    })
    .join("");

  totalEl.textContent = "Rp " + total.toLocaleString("id-ID");
}

function orderCartViaWhatsApp() {
  let message = "Halo Owner Lemora, saya ingin memesan produk:\n\n";
  if (cart.length === 0) {
    message = "Halo Owner Lemora, saya ingin bertanya dan memesan produk Lemora.";
  } else {
    let total = 0;
    cart.forEach((item, i) => {
      const sub = item.price * item.qty;
      total += sub;
      message += `${i + 1}. ${item.name} (${item.qty}x) = Rp ${sub.toLocaleString("id-ID")}\n`;
    });
    message += `\nTotal Pesanan: Rp ${total.toLocaleString("id-ID")}\nMohon info ketersediaan dan pengiriman. Terima kasih!`;
  }
  const url = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function directWhatsAppOwner(customText) {
  const text = customText || "Halo Owner Lemora, saya ingin memesan produk Lemora.";
  window.open(`https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
}

document.addEventListener("DOMContentLoaded", updateCartBadge);
