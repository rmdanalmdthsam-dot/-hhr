// Amazon-style store app
let currentCategory = "";
let currentSearch = "";

const PRODUCT_EMOJIS = {
  electronics: "📱", home: "🏠", fashion: "👔", beauty: "💄",
  sports: "⚽", books: "📚", food: "🛒", toys: "🎮"
};

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("productsGrid")) return;
  initCategories();
  initPanelProducts();
  initFashionSection();
  renderProducts();
});

function initCategories() {
  const grid = document.getElementById("categoriesGrid");
  if (!grid) return;
  const featured = ["electronics", "fashion", "home", "beauty"];
  grid.innerHTML = featured.map(catId => {
    const cat = CATEGORIES.find(c => c.id === catId);
    const sample = PRODUCTS.find(p => p.category === catId);
    const icon = sample
      ? productImageHtml(sample, "mini-cat-img", "mini")
      : `<div class="product-img-box product-img-box--mini"><span class="amazon-mini-cat-emoji">${cat.icon}</span></div>`;
    return `
    <div class="amazon-mini-cat" onclick="filterByCategory('${catId}')">
      ${icon}
      <span>${cat.name}</span>
    </div>`;
  }).join("");
}

function initPanelProducts() {
  const deals = document.getElementById("dealsGrid");
  const bestsellers = document.getElementById("bestsellersGrid");
  const dealProducts = PRODUCTS.filter(p => p.oldPrice > p.price).slice(0, 4);
  const bestProducts = PRODUCTS.filter(p => p.badge === "الأكثر مبيعاً").slice(0, 4);

  if (deals) {
    deals.innerHTML = dealProducts.map(p => panelProductHtml(p)).join("");
  }
  if (bestsellers) {
    bestsellers.innerHTML = (bestProducts.length ? bestProducts : PRODUCTS.slice(0, 4))
      .map(p => panelProductHtml(p)).join("");
  }
}

function panelProductHtml(product) {
  return `
    <div class="amazon-panel-item" onclick="showProductDetails(${product.id})">
      ${productImageHtml(product, "panel-product-img", "panel")}
      <span class="amazon-panel-item-price">${formatPrice(product.price)}</span>
    </div>`;
}

function initFashionSection() {
  const row = document.getElementById("fashionRow");
  if (!row) return;
  const fashionProducts = PRODUCTS.filter(p => p.category === "fashion");
  row.innerHTML = fashionProducts.map(p => `
    <div class="fashion-card" onclick="showProductDetails(${p.id})">
      ${productImageHtml(p, "fashion-product-img", "fashion")}
      ${p.badge ? `<span class="fashion-badge">${p.badge}</span>` : ""}
      <div class="fashion-card-info">
        <h4>${p.nameAr}</h4>
        <div class="fashion-price">${formatPrice(p.price)}</div>
        ${p.oldPrice > p.price ? `<span class="fashion-old">${formatPrice(p.oldPrice)}</span>` : ""}
      </div>
    </div>
  `).join("");
}

function filterByCategory(categoryId) {
  currentCategory = currentCategory === categoryId ? "" : categoryId;
  currentSearch = "";
  const input = document.getElementById("searchInput");
  if (input) input.value = "";
  updateProductsTitle();
  renderProducts();
  document.getElementById("productsSection")?.scrollIntoView({ behavior: "smooth" });
}

function performSearch() {
  currentSearch = document.getElementById("searchInput")?.value.trim() || "";
  const catSelect = document.getElementById("searchCategory");
  if (catSelect?.value) currentCategory = catSelect.value;
  updateProductsTitle();
  renderProducts();
  document.getElementById("productsSection")?.scrollIntoView({ behavior: "smooth" });
}

function updateProductsTitle() {
  const title = document.getElementById("productsTitle");
  if (!title) return;
  if (currentSearch) {
    title.textContent = `نتائج البحث عن: "${currentSearch}"`;
  } else if (currentCategory) {
    const cat = CATEGORIES.find(c => c.id === currentCategory);
    title.textContent = cat?.name || "المنتجات";
  } else {
    title.textContent = "الأكثر مبيعاً";
  }
}

function getFilteredProducts() {
  let products = [...PRODUCTS];
  if (currentCategory) products = products.filter(p => p.category === currentCategory);
  if (currentSearch) {
    const s = currentSearch.toLowerCase();
    products = products.filter(p =>
      p.nameAr.toLowerCase().includes(s) ||
      p.name.toLowerCase().includes(s) ||
      p.brand.toLowerCase().includes(s)
    );
  }
  return products;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const countEl = document.getElementById("resultsCount");
  if (!grid) return;

  const products = getFilteredProducts();
  if (countEl) countEl.textContent = `${products.length} منتج`;

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="amazon-empty">
        <h3>لم يتم العثور على منتجات</h3>
        <p>جرب كلمات بحث مختلفة أو <a href="index.html">تصفح الكل</a></p>
      </div>`;
    return;
  }

  grid.innerHTML = products.map(p => createProductCard(p)).join("");
}

function createProductCard(product) {
  const discount = getDiscountPercent(product);
  const isPrime = product.price > 500;
  const isFashion = product.category === "fashion";

  return `
    <div class="amazon-product ${isFashion ? 'amazon-product-fashion' : ''}" data-id="${product.id}">
      <div class="amazon-product-img" onclick="showProductDetails(${product.id})">
        ${product.badge ? `<span class="amazon-deal-badge">${product.badge}</span>` : ""}
        ${productImageHtml(product, "amazon-product-real-img")}
      </div>
      <div class="amazon-product-body">
        <h3 class="amazon-product-title" onclick="showProductDetails(${product.id})">${product.nameAr}</h3>
        <div class="amazon-product-rating">
          ${renderAmazonStars(product.rating)}
          <a href="#" class="amazon-rating-link" onclick="event.preventDefault()">${product.reviews.toLocaleString("ar-EG")}</a>
        </div>
        <div class="amazon-product-price-row">
          <span class="amazon-price-symbol">ج.م</span>
          <span class="amazon-price-whole">${Math.floor(product.price).toLocaleString("ar-EG")}</span>
        </div>
        ${product.oldPrice > product.price ? `
          <div class="amazon-list-price">السعر الأصلي: <s>${formatPrice(product.oldPrice)}</s> <span class="amazon-save">(-${discount}%)</span></div>
        ` : ""}
        ${isPrime ? primeBadgeHtml() : ""}
        ${deliveryBadgeHtml()}
        <div class="amazon-stock ${product.stock < 30 ? 'low' : ''}">
          ${product.stock > 0 ? `متوفر — ${product.stock} قطعة` : "غير متوفر حالياً"}
        </div>
        <button class="btn btn-amazon-cart" onclick="addToCartHandler(${product.id})" ${product.stock === 0 ? "disabled" : ""}>
          أضف إلى السلة
        </button>
      </div>
    </div>`;
}

function addToCartHandler(productId) {
  const session = getSession();
  if (!session) {
    showToast("سجّل الدخول للمتابعة", false);
    setTimeout(() => { window.location.href = "login.html?redirect=cart.html"; }, 1200);
    return;
  }
  if (session.role === "distributor") {
    showToast("حساب الموزع لا يمكنه الشراء", false);
    return;
  }
  const product = PRODUCTS.find(p => p.id === productId);
  if (product) {
    addToCart(product);
    updateCartCount();
    showToast(`تمت إضافة "${product.nameAr}" إلى السلة`, true);
  }
}

function showProductDetails(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const discount = getDiscountPercent(product);

  document.getElementById("modalTitle").textContent = product.nameAr;
  document.getElementById("modalBody").innerHTML = `
    <div class="amazon-modal-product">
      <div class="amazon-modal-img">${productImageHtml(product, "modal-product-img", "modal")}</div>
      <div>
        <p class="amazon-modal-brand">${product.brand}</p>
        ${renderAmazonStars(product.rating)} <span style="color:#007185;font-size:0.85rem">${product.reviews.toLocaleString("ar-EG")} تقييم</span>
        <div class="amazon-product-price-row" style="margin:12px 0">
          <span class="amazon-price-symbol">ج.م</span>
          <span class="amazon-price-whole">${Math.floor(product.price).toLocaleString("ar-EG")}</span>
        </div>
        ${product.oldPrice > product.price ? `<p style="color:#565959"><s>${formatPrice(product.oldPrice)}</s> <span style="color:#067d62">وفر ${discount}%</span></p>` : ""}
        ${primeBadgeHtml()} ${deliveryBadgeHtml()}
        <p style="margin-top:12px;line-height:1.7;color:#0f1111">${product.description}</p>
      </div>
    </div>`;

  document.getElementById("modalAddBtn").onclick = () => { addToCartHandler(productId); closeModal(); };
  document.getElementById("productModal").classList.add("show");
}

function closeModal() {
  document.getElementById("productModal")?.classList.remove("show");
}

function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (el) el.textContent = getCartCount();
}

function showToast(message, success = true) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.className = "toast show" + (success ? " success" : "");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

document.getElementById("productModal")?.addEventListener("click", e => {
  if (e.target.id === "productModal") closeModal();
});
