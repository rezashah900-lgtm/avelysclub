// ===========================
//  AVELYSCLUB – SCRIPT.JS
// ===========================

const products = [
  {
    id: 1,
    name: "Avelys Intense",
    brand: "EAU DE PARFUM · 30ml",
    price: 89,
    category: "men",
    image: "perfume1.jpeg",
    notes: "Pink Pepper · Toffee · Amber"
  },
  {
    id: 2,
    name: "Avelys Wishes",
    brand: "EAU DE PARFUM · 30ml",
    price: 89,
    category: "women",
    image: "perfume6.jpeg",
    notes: "Peony · Freesia · Sandalwood"
  },
  {
    id: 3,
    name: "Avelys Intense",
    brand: "EAU DE PARFUM · 60ml",
    price: 149,
    category: "men",
    image: "perfume3.jpeg",
    notes: "Pink Pepper · Toffee · Amber"
  },
  {
    id: 4,
    name: "Avelys Wishes",
    brand: "EAU DE PARFUM · 60ml",
    price: 149,
    category: "women",
    image: "perfume2.jpeg",
    notes: "Peony · Freesia · Sandalwood"
  }
];

// Scent profile images per category
const scentProfiles = {
  men:   { src: "perfume5.jpeg", alt: "Avelys Intense – Scent Profile" },
  women: { src: "perfume6.jpeg", alt: "Avelys Wishes – Scent Profile" }
};

let cart = [];
let activeCategory = "all";

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const filtered = activeCategory === "all"
    ? products
    : products.filter(p => p.category === activeCategory);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" class="product-photo" />
      </div>
      <p class="product-brand">${p.brand}</p>
      <p class="product-name">${p.name}</p>
      <p class="product-notes">${p.notes}</p>
      <p class="product-price">RM ${p.price}.00</p>
      <button class="add-cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
}

// ===== SCENT MODAL =====
function openScentModal(cat) {
  const profile = scentProfiles[cat];
  if (!profile) return;
  const img = document.getElementById("scentModalImg");
  img.src = profile.src;
  img.alt = profile.alt;
  document.getElementById("scentModal").classList.add("open");
  document.getElementById("scentOverlay").classList.add("open");
}

function closeScentModal() {
  document.getElementById("scentModal").classList.remove("open");
  document.getElementById("scentOverlay").classList.remove("open");
}

// ===== CATEGORY TABS =====
document.getElementById("categoryTabs").addEventListener("click", (e) => {
  if (!e.target.classList.contains("cat-tab")) return;
  document.querySelectorAll(".cat-tab").forEach(t => t.classList.remove("active"));
  e.target.classList.add("active");
  activeCategory = e.target.dataset.cat;
  renderProducts();

  // Show scent profile popup for men/women
  if (activeCategory === "men" || activeCategory === "women") {
    openScentModal(activeCategory);
  }
});

// ===== CART =====
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`${product.name} added to cart ✓`);
}

function updateCartUI() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById("cartCount").textContent = count;

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  document.getElementById("cartTotal").textContent = `RM ${total}.00`;

  const itemsEl = document.getElementById("cartItems");
  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="cart-empty">Your cart is empty.</p>`;
    return;
  }
  itemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div>
        <p class="cart-item-name">${c.name}</p>
        <p style="font-size:12px;color:#888">${c.brand} × ${c.qty}</p>
      </div>
      <span class="cart-item-price">RM ${c.price * c.qty}.00</span>
    </div>
  `).join("");
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("open");
}

document.getElementById("cartToggle").addEventListener("click", toggleCart);

// ===== HAMBURGER =====
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("mobileMenu").classList.toggle("open");
});

function closeMobileMenu() {
  document.getElementById("mobileMenu").classList.remove("open");
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// ===== INIT =====
renderProducts();
updateCartUI();