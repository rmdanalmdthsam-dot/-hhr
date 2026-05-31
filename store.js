const STORAGE_KEYS = {
  ORDERS: "ehhr_orders",
  CART: "ehhr_cart",
  SESSION: "ehhr_session",
  DISTRIBUTOR_EMAILS: "ehhr_distributor_emails",
  DISTRIBUTOR_SESSION_TIME: "ehhr_distributor_login",
  SELLER_INQUIRIES: "ehhr_seller_inquiries",
  WHOLESALE_REQUESTS: "ehhr_wholesale_requests",
  WHOLESALE_ACCOUNTS: "ehhr_wholesale_accounts"
};

const DISTRIBUTOR_SESSION_MAX_MS = 4 * 60 * 60 * 1000;

function generateOrderId() {
  const date = new Date();
  const prefix = "ORD";
  const timestamp = date.getFullYear().toString().slice(-2) +
    String(date.getMonth() + 1).padStart(2, "0") +
    String(date.getDate()).padStart(2, "0");
  const random = Math.floor(Math.random() * 9000 + 1000);
  return `${prefix}-${timestamp}-${random}`;
}

function getOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || "[]");
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  notifyOrdersChanged();
}

function notifyOrdersChanged() {
  window.dispatchEvent(new CustomEvent("orders-updated"));
}

function createOrder(customer, items, shippingAddress, paymentMethod) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isWholesale = customer.role === "wholesale" || items.some(i => i.isWholesale);
  const shipping = isWholesale
    ? (subtotal >= 3000 ? 0 : 99)
    : (subtotal >= 500 ? 0 : 49);
  const total = subtotal + shipping;

  const order = {
    id: generateOrderId(),
    customerId: customer.id,
    customerName: customer.name,
    customerPhone: customer.phone,
    customerEmail: customer.email,
    shippingAddress: shippingAddress || customer.address,
    paymentMethod: paymentMethod || "cash_on_delivery",
    orderType: isWholesale ? "wholesale" : "retail",
    items: items.map(item => ({
      productId: item.id,
      name: item.nameAr || item.name,
      brand: item.brand,
      price: item.price,
      quantity: item.quantity,
      image: item.image
    })),
    subtotal,
    shipping,
    total,
    status: "pending",
    createdAt: new Date().toISOString(),
    confirmedAt: null,
    confirmedBy: null,
    distributorNotes: ""
  };

  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);
  return order;
}

function updateOrderStatus(orderId, status, distributorId, distributorName, notes) {
  const orders = getOrders();
  const index = orders.findIndex(o => o.id === orderId);
  if (index === -1) return null;

  orders[index].status = status;
  if (status === "confirmed") {
    orders[index].confirmedAt = new Date().toISOString();
    orders[index].confirmedBy = distributorName;
    orders[index].distributorId = distributorId;
  }
  if (notes) orders[index].distributorNotes = notes;

  saveOrders(orders);
  return orders[index];
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || "[]");
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
}

function addToCart(product, quantity = 1, options = {}) {
  const isWholesale = !!options.wholesale;
  const unitPrice = isWholesale ? getWholesalePrice(product) : product.price;
  const minQty = isWholesale ? WHOLESALE_MIN_QTY : 1;
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id && !!item.isWholesale === isWholesale);
  if (existing) {
    existing.quantity = Math.min(existing.quantity + quantity, product.stock);
  } else {
    cart.push({
      ...product,
      price: unitPrice,
      retailPrice: product.price,
      quantity: Math.max(minQty, Math.min(quantity, product.stock)),
      isWholesale,
      minQty
    });
  }
  saveCart(cart);
  return cart;
}

function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
  return cart;
}

function updateCartQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    const product = PRODUCTS.find(p => p.id === productId);
    const minQty = item.isWholesale ? (item.minQty || WHOLESALE_MIN_QTY) : 1;
    item.quantity = Math.max(minQty, Math.min(quantity, product?.stock || 99));
  }
  saveCart(cart);
  return cart;
}

function clearCart() {
  saveCart([]);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION) || "null");
  } catch {
    return null;
  }
}

function setSession(user) {
  const session = {
    id: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    email: user.email,
    phone: user.phone,
    address: user.address,
    isAdmin: user.isAdmin || false
  };
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  return session;
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

function login(username, password) {
  const retailUser = USERS.find(
    u => u.username === username && u.password === password && u.role === "customer"
  );
  if (retailUser) return setSession(retailUser);

  const wholesaleUser = loginWholesale(username, password);
  if (wholesaleUser) return wholesaleUser;

  return null;
}

function getWholesaleAccounts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.WHOLESALE_ACCOUNTS) || "[]");
  } catch {
    return [];
  }
}

function saveWholesaleAccounts(accounts) {
  localStorage.setItem(STORAGE_KEYS.WHOLESALE_ACCOUNTS, JSON.stringify(accounts));
}

function getWholesaleRequests() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.WHOLESALE_REQUESTS) || "[]");
  } catch {
    return [];
  }
}

function saveWholesaleRequests(requests) {
  localStorage.setItem(STORAGE_KEYS.WHOLESALE_REQUESTS, JSON.stringify(requests));
}

function submitWholesaleRequest(data) {
  const requests = getWholesaleRequests();
  const phone = data.phone.replace(/\D/g, "");
  if (requests.some(r => r.phone.replace(/\D/g, "") === phone && r.status === "pending")) {
    return { ok: false, error: "pending" };
  }
  if (getWholesaleAccounts().some(a => a.phone.replace(/\D/g, "") === phone)) {
    return { ok: false, error: "approved" };
  }
  const request = {
    id: "WSR-" + Date.now(),
    ...data,
    status: "pending",
    createdAt: new Date().toISOString()
  };
  requests.unshift(request);
  saveWholesaleRequests(requests);
  return { ok: true, request };
}

function approveWholesaleRequest(requestId) {
  const requests = getWholesaleRequests();
  const index = requests.findIndex(r => r.id === requestId);
  if (index === -1) return { ok: false };

  const req = requests[index];
  const accounts = getWholesaleAccounts();
  const baseUser = req.businessName
    ? req.businessName.replace(/\s+/g, ".").toLowerCase().slice(0, 20)
    : "wholesale";
  let username = baseUser.replace(/[^a-z0-9.]/gi, "") || "wholesale";
  let suffix = 1;
  while (accounts.some(a => a.username === username) || USERS.some(u => u.username === username)) {
    username = `${baseUser}${suffix++}`;
  }
  const password = "WS@" + String(Math.floor(1000 + Math.random() * 9000));

  const account = {
    id: Date.now(),
    username,
    password,
    name: req.name,
    businessName: req.businessName || req.name,
    email: req.email || "",
    phone: req.phone,
    address: req.address || "",
    role: "wholesale",
    approvedAt: new Date().toISOString(),
    requestId: req.id
  };

  accounts.push(account);
  saveWholesaleAccounts(accounts);

  requests[index].status = "approved";
  requests[index].approvedAt = account.approvedAt;
  requests[index].credentials = { username, password };
  saveWholesaleRequests(requests);

  return { ok: true, account, credentials: { username, password } };
}

function rejectWholesaleRequest(requestId, reason) {
  const requests = getWholesaleRequests();
  const index = requests.findIndex(r => r.id === requestId);
  if (index === -1) return { ok: false };
  requests[index].status = "rejected";
  requests[index].rejectReason = reason || "تم رفض الطلب";
  requests[index].rejectedAt = new Date().toISOString();
  saveWholesaleRequests(requests);
  return { ok: true };
}

function loginWholesale(username, password) {
  const account = getWholesaleAccounts().find(
    a => a.username === username.trim() && a.password === password
  );
  if (!account) return null;
  return setSession(account);
}

function getExtraDistributorEmails() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.DISTRIBUTOR_EMAILS) || "[]");
  } catch {
    return [];
  }
}

function getAllowedDistributorEmails() {
  const baseEmails = USERS
    .filter(u => u.role === "distributor")
    .map(u => u.email.toLowerCase());
  const extra = getExtraDistributorEmails().map(e => e.toLowerCase());
  return [...new Set([...baseEmails, ...extra])];
}

function addDistributorEmail(email) {
  const normalized = email.trim().toLowerCase();
  if (!normalized || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    return { ok: false, error: "invalid_email" };
  }
  const allowed = getAllowedDistributorEmails();
  if (allowed.includes(normalized)) {
    return { ok: false, error: "exists" };
  }
  const extra = getExtraDistributorEmails();
  extra.push(normalized);
  localStorage.setItem(STORAGE_KEYS.DISTRIBUTOR_EMAILS, JSON.stringify(extra));
  return { ok: true, email: normalized };
}

function removeDistributorEmail(email) {
  const normalized = email.trim().toLowerCase();
  if (normalized === MAIN_DISTRIBUTOR_EMAIL.toLowerCase()) {
    return { ok: false, error: "protected" };
  }
  const extra = getExtraDistributorEmails().filter(e => e.toLowerCase() !== normalized);
  localStorage.setItem(STORAGE_KEYS.DISTRIBUTOR_EMAILS, JSON.stringify(extra));
  return { ok: true };
}

function loginDistributor(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const allowed = getAllowedDistributorEmails();

  if (!allowed.includes(normalizedEmail)) {
    return null;
  }

  const distributorPassword = typeof DISTRIBUTOR_PASSWORD !== "undefined"
    ? DISTRIBUTOR_PASSWORD
    : "12345678";

  if (password !== distributorPassword) {
    return null;
  }

  const baseUser = USERS.find(
    u => u.role === "distributor" && u.email.toLowerCase() === normalizedEmail
  );

  const user = baseUser || {
    id: Date.now(),
    username: normalizedEmail.split("@")[0],
    name: normalizedEmail.split("@")[0],
    email: normalizedEmail,
    phone: "",
    role: "distributor",
    isAdmin: false,
    address: ""
  };

  localStorage.setItem(STORAGE_KEYS.DISTRIBUTOR_SESSION_TIME, Date.now().toString());
  return setSession(user);
}

function isDistributorSessionValid() {
  const session = getSession();
  if (!session || session.role !== "distributor") return false;

  const loginTime = parseInt(localStorage.getItem(STORAGE_KEYS.DISTRIBUTOR_SESSION_TIME) || "0", 10);
  if (!loginTime) return true;

  return Date.now() - loginTime < DISTRIBUTOR_SESSION_MAX_MS;
}

function requireAuth(allowedRoles) {
  const session = getSession();
  if (!session) {
    const loginPage = allowedRoles?.includes("distributor")
      ? "login.html?type=distributor"
      : "login.html?redirect=" + encodeURIComponent(window.location.pathname.split("/").pop());
    window.location.href = loginPage;
    return null;
  }

  if (allowedRoles?.includes("distributor") && session.role === "distributor") {
    if (!isDistributorSessionValid()) {
      clearSession();
      window.location.href = "login.html?type=distributor&expired=1";
      return null;
    }
    const allowedEmails = getAllowedDistributorEmails();
    if (!allowedEmails.includes(session.email?.toLowerCase())) {
      clearSession();
      window.location.href = "login.html?type=distributor&denied=1";
      return null;
    }
  }

  if (allowedRoles && !allowedRoles.includes(session.role)) {
    if (session.role === "wholesale" && allowedRoles.includes("customer")) {
      return session;
    }
    window.location.href = "index.html";
    return null;
  }
  return session;
}

function getCustomerOrders(customerId) {
  return getOrders().filter(o => o.customerId === customerId);
}

function getOrderById(orderId) {
  const id = orderId.trim().toUpperCase();
  return getOrders().find(o => o.id.toUpperCase() === id) || null;
}

function getSellerInquiries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SELLER_INQUIRIES) || "[]");
  } catch {
    return [];
  }
}

function saveSellerInquiry(inquiry) {
  const list = getSellerInquiries();
  list.unshift({ ...inquiry, id: Date.now() });
  localStorage.setItem(STORAGE_KEYS.SELLER_INQUIRIES, JSON.stringify(list));
  return inquiry;
}

function trackOrder(orderId, phone) {
  const order = getOrderById(orderId);
  if (!order) return null;
  const normalizedPhone = phone.replace(/\D/g, "");
  const orderPhone = order.customerPhone.replace(/\D/g, "");
  if (normalizedPhone && orderPhone && !orderPhone.endsWith(normalizedPhone.slice(-10)) && normalizedPhone !== orderPhone) {
    return null;
  }
  return order;
}

function getOrderStatusLabel(status) {
  const labels = {
    pending: { text: "في انتظار التأكيد", class: "status-pending" },
    confirmed: { text: "تم التأكيد", class: "status-confirmed" },
    shipped: { text: "تم الشحن", class: "status-shipped" },
    delivered: { text: "تم التسليم", class: "status-delivered" },
    cancelled: { text: "ملغي", class: "status-cancelled" }
  };
  return labels[status] || labels.pending;
}

function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

// بيانات تجريبية للطلبات عند أول تشغيل
function initSampleOrders() {
  if (getOrders().length > 0) return;

  const sampleOrders = [
    {
      id: "ORD-250530-4521",
      customerId: 1,
      customerName: "أحمد حسن محمود",
      customerPhone: "01012345678",
      customerEmail: "ahmed.hassan@gmail.com",
      shippingAddress: "شارع التسعين، التجمع الخامس، القاهرة الجديدة",
      paymentMethod: "cash_on_delivery",
      items: [
        { productId: 101, name: "سامسونج جالاكسي S24 Ultra 256 جيجا", brand: "Samsung", price: 45999, quantity: 1 },
        { productId: 110, name: "سماعات سوني WH-1000XM5 لاسلكية", brand: "Sony", price: 12999, quantity: 1 }
      ],
      subtotal: 58998,
      shipping: 0,
      total: 58998,
      status: "pending",
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      confirmedAt: null,
      confirmedBy: null,
      distributorNotes: ""
    },
    {
      id: "ORD-250529-7832",
      customerId: 2,
      customerName: "سارة محمود عبدالله",
      customerPhone: "01198765432",
      customerEmail: "sara.mahmoud@yahoo.com",
      shippingAddress: "مدينة نصر، شارع عباس العقاد، القاهرة",
      paymentMethod: "cash_on_delivery",
      items: [
        { productId: 105, name: "قلاية فيليبس الهوائية XXL 7.3 لتر", brand: "Philips", price: 6499, quantity: 1 },
        { productId: 109, name: "كريم لورéal Revitalift 50 مل", brand: "L'Oreal", price: 449, quantity: 2 }
      ],
      subtotal: 7397,
      shipping: 49,
      total: 7446,
      status: "pending",
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      confirmedAt: null,
      confirmedBy: null,
      distributorNotes: ""
    },
    {
      id: "ORD-250528-2156",
      customerId: 3,
      customerName: "محمد علي إبراهيم",
      customerPhone: "01234567890",
      customerEmail: "mohamed.ali@outlook.com",
      shippingAddress: "المعادي، شارع 9، القاهرة",
      paymentMethod: "cash_on_delivery",
      items: [
        { productId: 112, name: "بلايستيشن 5 - الإصدار القياسي", brand: "Sony", price: 24999, quantity: 1 }
      ],
      subtotal: 24999,
      shipping: 0,
      total: 24999,
      status: "confirmed",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      confirmedAt: new Date(Date.now() - 82800000).toISOString(),
      confirmedBy: "Eng. Hussam Ramadan",
      distributorId: 4,
      distributorNotes: "تم التأكيد - التوصيل خلال 2-3 أيام"
    }
  ];

  saveOrders(sampleOrders);
}

function initWholesaleDemoAccount() {
  if (getWholesaleAccounts().length > 0) return;
  saveWholesaleAccounts([{
    id: 9001,
    username: "wholesale.demo",
    password: "Wholesale@123",
    name: "محمد تجاري - تجريبي",
    businessName: "شركة النيل للتجارة",
    email: "wholesale.demo@ehhr.eg",
    phone: "01055556666",
    address: "القاهرة، مصر",
    role: "wholesale",
    approvedAt: new Date().toISOString()
  }]);
}

document.addEventListener("DOMContentLoaded", () => {
  initWholesaleDemoAccount();
  initSampleOrders();
});
