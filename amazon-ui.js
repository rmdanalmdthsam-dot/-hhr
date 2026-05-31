function amazonLogoHtml() {
  return `
    <a href="index.html" class="amazon-logo" aria-label="El Mohandes Hussam Ramadan">
      <span class="amazon-logo-text">EHHR<span class="amazon-dot">.eg</span></span>
      <svg class="amazon-smile" viewBox="0 0 100 12" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 5 Q50 18 95 5" stroke="#FF9900" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>
    </a>`;
}

function amazonHeaderHtml(activePage) {
  return `
  <header class="amazon-header">
    <div class="amazon-header-main">
      <div class="amazon-header-inner">
        ${amazonLogoHtml()}

        <div class="amazon-deliver" onclick="window.location.href='index.html'">
          <span class="amazon-deliver-icon">📍</span>
          <div>
            <small>التوصيل إلى</small>
            <strong>مصر</strong>
          </div>
        </div>

        <form class="amazon-search" onsubmit="return false;">
          <select class="amazon-search-cat" id="searchCategory">
            <option value="">الكل</option>
          </select>
          <input type="text" class="amazon-search-input" id="searchInput" placeholder="ابحث في EHHR.eg">
          <button type="button" class="amazon-search-btn" id="searchBtn" aria-label="بحث">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" stroke="#0f1111" stroke-width="2"/><path d="M16 16l5 5" stroke="#0f1111" stroke-width="2" stroke-linecap="round"/></svg>
          </button>
        </form>

        <div class="amazon-lang">🇪🇬 AR</div>

        <div class="amazon-account" id="accountLink">
          <small>مرحباً، <span id="accountGreeting">تسجيل الدخول</span></small>
          <strong>الحساب والقوائم ▾</strong>
        </div>

        <a href="orders.html" class="amazon-orders">
          <small>المرتجعات</small>
          <strong>والطلبات</strong>
        </a>

        <a href="cart.html" class="amazon-cart">
          <span class="amazon-cart-wrap">
            <svg width="36" height="28" viewBox="0 0 40 30"><path d="M0 2h4l5 18h22l5-14H9" fill="none" stroke="#fff" stroke-width="2"/><circle cx="16" cy="26" r="2" fill="#FF9900"/><circle cx="28" cy="26" r="2" fill="#FF9900"/></svg>
            <span class="amazon-cart-count" id="cartCount">0</span>
          </span>
          <strong>السلة</strong>
        </a>
      </div>
    </div>

    <nav class="amazon-subnav">
      <div class="amazon-subnav-inner">
        <button class="amazon-all-btn" type="button">☰ الكل</button>
        <a href="index.html" class="${activePage === 'home' ? 'active' : ''}">عروض اليوم</a>
        <a href="#" data-category="electronics">إلكترونيات</a>
        <a href="#" data-category="home">أجهزة منزلية</a>
        <a href="#" data-category="fashion">👗 أزياء</a>
        <a href="sell.html">💼 بيع معنا</a>
        <a href="wholesale.html">📦 الجملة</a>
        <a href="#" data-category="beauty">جمال</a>
        <a href="#" data-category="sports">رياضة</a>
        <a href="#" data-category="food">بقالة</a>
        <a href="orders.html">تتبع الطلب</a>
        <a href="distributor.html" id="distributorLink" style="display:none">لوحة الموزع</a>
        <a href="login.html?type=distributor" id="distributorLoginLink">دخول الموزع</a>
        <a href="login.html">Prime</a>
      </div>
    </nav>
  </header>`;
}

function amazonFooterHtml() {
  return `
  <footer class="amazon-footer">
    <a class="amazon-back-top" href="#" onclick="window.scrollTo({top:0,behavior:'smooth'});return false;">العودة إلى الأعلى</a>
    <div class="amazon-footer-grid">
      <div>
        <h4>تعرف علينا</h4>
        <ul>
          <li><a href="#">وظائف</a></li>
          <li><a href="#">مدونة EHHR</a></li>
          <li><a href="#">عن El Mohandes Hussam Ramadan</a></li>
          <li><a href="#">مركز المستثمرين</a></li>
        </ul>
      </div>
      <div>
        <h4>اكسب المال معنا</h4>
        <ul>
          <li><a href="sell.html">بيع على EHHR</a></li>
          <li><a href="wholesale.html">الشراء بالجملة</a></li>
          <li><a href="#">كن شريكاً</a></li>
          <li><a href="login.html?type=distributor">لوحة الموزع</a></li>
        </ul>
      </div>
      <div>
        <h4>طرق الدفع</h4>
        <ul>
          <li><a href="#">بطاقات الائتمان</a></li>
          <li><a href="#">الدفع عند الاستلام</a></li>
          <li><a href="#">فودافون كاش</a></li>
          <li><a href="#">تقسيط</a></li>
        </ul>
      </div>
      <div>
        <h4>تحتاج مساعدة؟</h4>
        <ul>
          <li><a href="orders.html">تتبع طلباتك</a></li>
          <li><a href="#">الشحن والتوصيل</a></li>
          <li><a href="#">الإرجاع والاستبدال</a></li>
          <li><a href="#">📧 rmdanalmdthsam@gmail.com</a></li>
        </ul>
      </div>
    </div>
    <div class="amazon-footer-bottom">
      <div class="amazon-footer-logo">${amazonLogoHtml()}</div>
      <p>© 2025 El Mohandes Hussam Ramadan · EHHR.eg · القاهرة، مصر</p>
    </div>
  </footer>`;
}

function injectAmazonLayout(activePage) {
  const headerEl = document.getElementById("amazonHeader");
  const footerEl = document.getElementById("amazonFooter");
  if (headerEl) headerEl.innerHTML = amazonHeaderHtml(activePage);
  if (footerEl) footerEl.innerHTML = amazonFooterHtml();
}

function initAmazonHeader(options = {}) {
  const session = getSession();
  const accountLink = document.getElementById("accountLink");
  const greeting = document.getElementById("accountGreeting");
  const distributorLink = document.getElementById("distributorLink");
  const distributorLoginLink = document.getElementById("distributorLoginLink");

  if (typeof updateCartCount === "function") updateCartCount();

  if (session && accountLink) {
    if (greeting) greeting.textContent = session.name.split(" ")[0];
    accountLink.onclick = () => {
      if (confirm("هل تريد تسجيل الخروج؟")) {
        clearSession();
        window.location.reload();
      }
    };
    if (session.role === "distributor") {
      if (distributorLink) distributorLink.style.display = "inline-flex";
      if (distributorLoginLink) distributorLoginLink.style.display = "none";
    }
  } else if (accountLink) {
    accountLink.onclick = () => { window.location.href = "login.html"; };
  }

  const searchCategory = document.getElementById("searchCategory");
  if (searchCategory && searchCategory.options.length <= 1) {
    CATEGORIES.forEach(cat => {
      const option = document.createElement("option");
      option.value = cat.id;
      option.textContent = cat.name;
      searchCategory.appendChild(option);
    });
  }

  if (options.onCategoryClick) {
    document.querySelectorAll(".amazon-subnav a[data-category]").forEach(link => {
      link.addEventListener("click", e => {
        e.preventDefault();
        options.onCategoryClick(link.dataset.category);
      });
    });
  }

  if (options.onSearch) {
    const searchBtn = document.getElementById("searchBtn");
    const searchInput = document.getElementById("searchInput");
    searchBtn?.addEventListener("click", options.onSearch);
    searchInput?.addEventListener("keypress", e => {
      if (e.key === "Enter") options.onSearch();
    });
  }
}

function renderAmazonStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '<span class="amazon-stars">';
  for (let i = 0; i < 5; i++) {
    if (i < full) html += '★';
    else if (i === full && half) html += '⯨';
    else html += '☆';
  }
  html += '</span>';
  return html;
}

function primeBadgeHtml() {
  return '<span class="amazon-prime"><span class="prime-blue">prime</span></span>';
}

function deliveryBadgeHtml() {
  return '<div class="amazon-delivery">توصيل مجاني <strong>غداً</strong></div>';
}

function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (el && typeof getCartCount === "function") el.textContent = getCartCount();
}
