// بيانات المستخدمين - اسم المستخدم وكلمة المرور
const USERS = [
  {
    id: 1,
    username: "ahmed.hassan",
    password: "Ahmed@2024",
    name: "أحمد حسن محمود",
    email: "ahmed.hassan@gmail.com",
    phone: "01012345678",
    role: "customer",
    address: "شارع التسعين، التجمع الخامس، القاهرة الجديدة"
  },
  {
    id: 2,
    username: "sara.mahmoud",
    password: "Sara#123",
    name: "سارة محمود عبدالله",
    email: "sara.mahmoud@yahoo.com",
    phone: "01198765432",
    role: "customer",
    address: "مدينة نصر، شارع عباس العقاد، القاهرة"
  },
  {
    id: 3,
    username: "mohamed.ali",
    password: "Mo@li2024",
    name: "محمد علي إبراهيم",
    email: "mohamed.ali@outlook.com",
    phone: "01234567890",
    role: "customer",
    address: "المعادي، شارع 9، القاهرة"
  },
  {
    id: 4,
    username: "hussam.ramadan",
    password: "12345678",
    name: "Eng. Hussam Ramadan",
    email: "rmdanalmdthsam@gmail.com",
    phone: "01000000000",
    role: "distributor",
    isAdmin: true,
    address: "Cairo, Egypt"
  }
];

const DISTRIBUTOR_PASSWORD = "12345678";
const MAIN_DISTRIBUTOR_EMAIL = "rmdanalmdthsam@gmail.com";
const SITE_NAME = "El Mohandes Hussam Ramadan";
const WHOLESALE_DISCOUNT = 0.20;
const WHOLESALE_MIN_QTY = 5;

// فئات المنتجات
const CATEGORIES = [
  { id: "electronics", name: "إلكترونيات", icon: "📱" },
  { id: "home", name: "أجهزة منزلية", icon: "🏠" },
  { id: "fashion", name: "أزياء", icon: "👔" },
  { id: "beauty", name: "جمال وعناية", icon: "💄" },
  { id: "sports", name: "رياضة", icon: "⚽" },
  { id: "books", name: "كتب", icon: "📚" },
  { id: "food", name: "بقالة", icon: "🛒" },
  { id: "toys", name: "ألعاب", icon: "🎮" }
];

// منتجات واقعية بأسعار السوق المصري
const PRODUCTS = [
  {
    id: 101,
    name: "Samsung Galaxy S24 Ultra 256GB - Titanium Gray",
    nameAr: "سامسونج جالاكسي S24 Ultra 256 جيجا - تيتانيوم رمادي",
    category: "electronics",
    brand: "Samsung",
    price: 45999,
    oldPrice: 52999,
    rating: 4.7,
    reviews: 2847,
    stock: 45,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80",
    description: "هاتف ذكي بمعالج Snapdragon 8 Gen 3، كاميرا 200 ميجapixel، شاشة Dynamic AMOLED 2X 6.8 بوصة، بطارية 5000mAh مع شحن سريع 45W",
    badge: "الأكثر مبيعاً"
  },
  {
    id: 102,
    name: "Apple iPhone 15 Pro 256GB - Natural Titanium",
    nameAr: "آيفون 15 برو 256 جيجا - تيتانيوم طبيعي",
    category: "electronics",
    brand: "Apple",
    price: 52500,
    oldPrice: 58999,
    rating: 4.8,
    reviews: 1923,
    stock: 32,
    image: "https://images.unsplash.com/photo-1592899677977-9c10d588eb07?w=600&q=80",
    description: "آيفون 15 برو بشريحة A17 Pro، كاميرا Pro 48MP، تصميم تيتانيوم، منفذ USB-C، iOS 17",
    badge: "جديد"
  },
  {
    id: 103,
    name: "LG Front Load Washing Machine 9kg - F4V5RYP2T",
    nameAr: "غسالة LG أوتومatik أمامية 9 كيلو",
    category: "home",
    brand: "LG",
    price: 18999,
    oldPrice: 22499,
    rating: 4.5,
    reviews: 876,
    stock: 18,
    image: "https://www.lg.com/eg/images/washing-machines/md07545678-gallery-01.jpg",
    description: "غسالة أوتوماتيك أمامية 9 كيلو، 14 برنامج غسيل، تقنية AI Direct Drive، موفر للطاقة A+++",
    badge: "خصم 15%"
  },
  {
    id: 104,
    name: "Sharp 55\" 4K UHD Smart TV - 55GU7250E",
    nameAr: "تلفزيون شارب 55 بوصة 4K سمارت",
    category: "electronics",
    brand: "Sharp",
    price: 14999,
    oldPrice: 17999,
    rating: 4.4,
    reviews: 654,
    stock: 25,
    image: "https://global.sharp/products/tv/images/55gu7250e_main.jpg",
    description: "تلفزيون 55 بوصة 4K UHD، Google TV، HDR10، 3 منافذ HDMI، Wi-Fi مدمج",
    badge: null
  },
  {
    id: 105,
    name: "Philips Air Fryer XXL 7.3L - HD9650/90",
    nameAr: "قلاية فيليبس الهوائية XXL 7.3 لتر",
    category: "home",
    brand: "Philips",
    price: 6499,
    oldPrice: 7999,
    rating: 4.6,
    reviews: 3421,
    stock: 67,
    image: "https://www.philips.com/c-dam/b2c/category-pages/airfryer/hd9650-90.jpg",
    description: "قلاية هوائية 7.3 لتر، تقنية Rapid Air، 5 برامج طبخ، شاشة رقمية، موفر للطاقة",
    badge: "الأكثر مبيعاً"
  },
  {
    id: 106,
    name: "Nike Air Max 270 - Men's Running Shoes",
    nameAr: "حذاء نايك Air Max 270 رجالي",
    category: "fashion",
    brand: "Nike",
    price: 4299,
    oldPrice: 5499,
    rating: 4.5,
    reviews: 1567,
    stock: 89,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    description: "حذاء رياضي نايك Air Max 270، نعل Air Max كامل، upper من mesh، مقاسات 40-46",
    badge: "خصم 22%"
  },
  {
    id: 107,
    name: "Egyptian Cotton Bedsheet Set - King Size",
    nameAr: "طقم ملايات قطن مصري - مقاس كينج",
    category: "home",
    brand: "Cottonil",
    price: 1899,
    oldPrice: 2499,
    rating: 4.3,
    reviews: 892,
    stock: 120,
    image: "https://cottonil.com.eg/wp-content/uploads/bedsheet-king.jpg",
    description: "طقم ملايات 100% قطن مصري، 6 قطع، مقاس كينج 200×220، ألوان متعددة",
    badge: null
  },
  {
    id: 108,
    name: "Nescafe Gold Blend 200g",
    nameAr: "نسكافيه جولد بلند 200 جرام",
    category: "food",
    brand: "Nescafe",
    price: 289,
    oldPrice: 349,
    rating: 4.7,
    reviews: 4521,
    stock: 500,
    image: "https://www.nescafe.com/sites/default/files/2020-08/nescafe-gold-blend-200g.png",
    description: "قهوة نسكافيه جولد بلند 200 جرام، خليط أرابica وروبوستا، نكهة غنية",
    badge: "الأكثر مبيعاً"
  },
  {
    id: 109,
    name: "L'Oreal Paris Revitalift Anti-Aging Cream 50ml",
    nameAr: "كريم لورéal Revitalift لمكافحة الشيخوخة 50 مل",
    category: "beauty",
    brand: "L'Oreal",
    price: 449,
    oldPrice: 599,
    rating: 4.4,
    reviews: 2134,
    stock: 200,
    image: "https://www.lorealparis.com.eg/-/media/project/loreal/brand-sites/oap/americas/eg/products/skincare/revitalift/revitalift-cream.jpg",
    description: "كريم مكافحة الشيخوخة بـ Pro-Retinol، يرطب ويشد البشرة، 50 مل",
    badge: "خصم 25%"
  },
  {
    id: 110,
    name: "Sony WH-1000XM5 Wireless Headphones",
    nameAr: "سماعات سوني WH-1000XM5 لاسلكية",
    category: "electronics",
    brand: "Sony",
    price: 12999,
    oldPrice: 14999,
    rating: 4.9,
    reviews: 3876,
    stock: 41,
    image: "https://images.unsplash.com/photo-1593359671373-a725675635ad?w=600&q=80",
    description: "سماعات noise cancelling، بطارية 30 ساعة، LDAC، Multipoint connection",
    badge: "مميز"
  },
  {
    id: 111,
    name: "Adidas Ultraboost 22 Running Shoes",
    nameAr: "حذاء أديداس Ultraboost 22 للجري",
    category: "sports",
    brand: "Adidas",
    price: 5499,
    oldPrice: 6999,
    rating: 4.6,
    reviews: 987,
    stock: 56,
    image: "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/ultraboost-22.jpg",
    description: "حذاء جري أديداس Ultraboost 22، نعل Boost، Primeknit upper، مقاسات 39-47",
    badge: null
  },
  {
    id: 112,
    name: "PlayStation 5 Console - Standard Edition",
    nameAr: "بلايستيشن 5 - الإصدار القياسي",
    category: "electronics",
    brand: "Sony",
    price: 24999,
    oldPrice: 27999,
    rating: 4.8,
    reviews: 5621,
    stock: 15,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&q=80",
    description: "كونsole PS5، SSD 825GB، DualSense controller، 4K 120fps، Ray Tracing",
    badge: "محدود"
  },
  {
    id: 113,
    name: "Fresh Milk 1L - Juhayna",
    nameAr: "لبن طازج جهينة 1 لتر",
    category: "food",
    brand: "Juhayna",
    price: 32,
    oldPrice: 35,
    rating: 4.5,
    reviews: 8934,
    stock: 1000,
    image: "https://www.juhayna.com/images/products/fresh-milk-1l.jpg",
    description: "لبن طازج كامل الدسم 1 لتر، مصدر محلي، صلاحية 7 أيام",
    badge: null
  },
  {
    id: 114,
    name: "The Alchemist - Paulo Coelho (Arabic)",
    nameAr: "الخيميائي - باولو كويلو (عربي)",
    category: "books",
    brand: "Dar El Shorouk",
    price: 85,
    oldPrice: 120,
    rating: 4.9,
    reviews: 12456,
    stock: 300,
    image: "https://www.shorouk.com/images/alchemist-ar.jpg",
    description: "رواية الخيميائي لبaulo Coelho، ترجمة عربية، دار الشروق",
    badge: "الأكثر مبيعاً"
  },
  {
    id: 115,
    name: "LEGO Star Wars Millennium Falcon 75257",
    nameAr: "ليغو ستار وورز ميلينيوم فالكون",
    category: "toys",
    brand: "LEGO",
    price: 8999,
    oldPrice: 10999,
    rating: 4.7,
    reviews: 2341,
    stock: 22,
    image: "https://www.lego.com/cdn/product-assets/product.img.pri/75257_Prod.jpg",
    description: "مجموعة LEGO Star Wars، 1351 قطعة، للأعمار 16+، Millennium Falcon",
    badge: "هدية م ideal"
  },
  {
    id: 116,
    name: "Dyson V15 Detect Cordless Vacuum",
    nameAr: "مكنسة دايسون V15 Detect لاسلكية",
    category: "home",
    brand: "Dyson",
    price: 24999,
    oldPrice: 28999,
    rating: 4.8,
    reviews: 1876,
    stock: 12,
    image: "https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/images/products/primary/v15-detect.jpg",
    description: "مكنسة لاسلكية، Laser detect، 60 دقيقة runtime، HEPA filtration",
    badge: "مميز"
  },
  {
    id: 117,
    name: "Ray-Ban Aviator Classic - Gold/Green",
    nameAr: "نظارة راي-بان Aviator كلاسيك - ذهبي/أخضر",
    category: "fashion",
    brand: "Ray-Ban",
    price: 3299,
    oldPrice: 3999,
    rating: 4.6,
    reviews: 3456,
    stock: 78,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    description: "نظارة شمسية Aviator كلاسيك، عدسات G-15، إطار ذهبي",
    badge: null
  },
  {
    id: 118,
    name: "Xiaomi Redmi Note 13 Pro 256GB",
    nameAr: "شاومي Redmi Note 13 Pro 256 جيجا",
    category: "electronics",
    brand: "Xiaomi",
    price: 12999,
    oldPrice: 14999,
    rating: 4.5,
    reviews: 4567,
    stock: 95,
    image: "https://i01.appmifile.com/webfile/globalimg/products/pc/redmi-note-13-pro/specs-header.png",
    description: "هاتف 256GB، كاميرا 200MP، شحن 67W، شاشة AMOLED 6.67",
    badge: "قيمة ممتازة"
  },
  {
    id: 119,
    name: "Persil Automatic Powder 6kg",
    nameAr: "مسحوق Persil أوتومatik 6 كيلو",
    category: "home",
    brand: "Persil",
    price: 399,
    oldPrice: 479,
    rating: 4.4,
    reviews: 5678,
    stock: 400,
    image: "https://www.persil.com/content/dam/unilever/persil/eg/product/persil-6kg.jpg",
    description: "مسحوق غسيل أوتوماتيك 6 كيلو، Deep Clean technology",
    badge: null
  },
  {
    id: 120,
    name: "Apple MacBook Air M3 13\" 256GB",
    nameAr: "ماك بوك Air M3 13 بوصة 256 جيجا",
    category: "electronics",
    brand: "Apple",
    price: 54999,
    oldPrice: 59999,
    rating: 4.9,
    reviews: 1234,
    stock: 28,
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-m3-max-midnight-select-202402",
    description: "MacBook Air M3 chip، 13.6\" Liquid Retina، 18 ساعة بطارية، 256GB SSD",
    badge: "جديد"
  },
  {
    id: 121,
    name: "Women Summer Floral Dress",
    nameAr: "فستان صيفي نسائي بطبعة زهور",
    category: "fashion",
    brand: "EHHR Fashion",
    price: 599,
    oldPrice: 899,
    rating: 4.6,
    reviews: 2341,
    stock: 150,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    description: "فستان صيفي أنيق بطبعة زهور، قماش قطني مريح، مقاسات S-XL",
    badge: "🔥 ترند"
  },
  {
    id: 122,
    name: "Men Casual Streetwear Jacket",
    nameAr: "جاكيت رجالي كاجوال عصري",
    category: "fashion",
    brand: "EHHR Fashion",
    price: 899,
    oldPrice: 1299,
    rating: 4.5,
    reviews: 1876,
    stock: 95,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    description: "جاكيت رجالي عصري، خامة ممتازة، مناسب للخريف والشتاء",
    badge: "خصم 30%"
  },
  {
    id: 123,
    name: "Women Leather Handbag",
    nameAr: "شنطة يد نسائية جلد",
    category: "fashion",
    brand: "EHHR Fashion",
    price: 749,
    oldPrice: 1099,
    rating: 4.7,
    reviews: 3210,
    stock: 80,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",
    description: "شنطة يد أنيقة من الجلد الصناعي، متعددة الجيوب، لون أسود كلاسيك",
    badge: "الأكثر مبيعاً"
  },
  {
    id: 124,
    name: "Unisex Oversized T-Shirt",
    nameAr: "تيشيرت oversize للجنسين",
    category: "fashion",
    brand: "EHHR Fashion",
    price: 249,
    oldPrice: 399,
    rating: 4.4,
    reviews: 5678,
    stock: 300,
    image: "https://images.unsplash.com/photo-1576566580247-8447410771cd?w=600&q=80",
    description: "تيشيرت oversize قطن 100%، ألوان متعددة، مقاسات M-XXL",
    badge: "قيمة ممتازة"
  },
  {
    id: 125,
    name: "Women High Waist Jeans",
    nameAr: "بنطلون جينز نسائي خصر عالي",
    category: "fashion",
    brand: "EHHR Fashion",
    price: 549,
    oldPrice: 799,
    rating: 4.5,
    reviews: 4123,
    stock: 120,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
    description: "جينز نسائي waist عالي، stretch مريح، لون أزرق داكن",
    badge: "🔥 ترند"
  },
  {
    id: 126,
    name: "Women Sneakers White",
    nameAr: "حذاء رياضي نسائي أبيض",
    category: "fashion",
    brand: "EHHR Fashion",
    price: 699,
    oldPrice: 999,
    rating: 4.6,
    reviews: 2890,
    stock: 110,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd1?w=600&q=80",
    description: "حذاء رياضي نسائي أبيض عصري، نعل مريح، مقاسات 36-42",
    badge: "جديد"
  }
];

// صور احتياطية حسب الفئة (Unsplash)
const CATEGORY_FALLBACK_IMAGES = {
  electronics: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
  home: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  fashion: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80",
  beauty: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
  sports: "https://images.unsplash.com/photo-1461896836939-42ba6b7f0b31?w=600&q=80",
  books: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80",
  food: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80",
  toys: "https://images.unsplash.com/photo-1558069450-4c4a4a4a4a4a?w=600&q=80"
};

function getProductImageSrc(product) {
  return product.image || CATEGORY_FALLBACK_IMAGES[product.category] || CATEGORY_FALLBACK_IMAGES.electronics;
}

function productImageHtml(product, className = "product-real-img", size = "card") {
  const src = getProductImageSrc(product);
  const fallback = CATEGORY_FALLBACK_IMAGES[product.category] || CATEGORY_FALLBACK_IMAGES.electronics;
  const alt = (product.nameAr || product.name).replace(/"/g, "&quot;");
  return `<div class="product-img-box product-img-box--${size}"><img src="${src}" alt="${alt}" class="${className}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'"></div>`;
}

// ألوان placeholder للمنتجات (عند فشل الصورة)
const PRODUCT_COLORS = {
  electronics: ["#1a1a2e", "#16213e", "#0f3460", "#533483"],
  home: ["#2d3436", "#636e72", "#b2bec3", "#dfe6e9"],
  fashion: ["#2c3e50", "#34495e", "#7f8c8d", "#95a5a6"],
  beauty: ["#fd79a8", "#e84393", "#6c5ce7", "#a29bfe"],
  sports: ["#00b894", "#00cec9", "#0984e3", "#6c5ce7"],
  books: ["#d63031", "#e17055", "#fdcb6e", "#e84393"],
  food: ["#00b894", "#55efc4", "#74b9ff", "#a29bfe"],
  toys: ["#e17055", "#fdcb6e", "#00b894", "#0984e3"]
};

function getProductColor(product) {
  const colors = PRODUCT_COLORS[product.category] || PRODUCT_COLORS.electronics;
  return colors[product.id % colors.length];
}

function formatPrice(price) {
  return new Intl.NumberFormat("ar-EG", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price) + " ج.م";
}

function getDiscountPercent(product) {
  if (!product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}

function getWholesalePrice(product) {
  if (product.wholesalePrice) return product.wholesalePrice;
  return Math.round(product.price * (1 - WHOLESALE_DISCOUNT));
}
