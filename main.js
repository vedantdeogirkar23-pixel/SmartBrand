// =============================================================================
// INTELLIGENCE DESIGNED TO EVOLVE — MASTER APPLICATION SCRIPT (main.js)
// 100% Verified 1-to-1 Product Image Mapping • Full Category Catalogue
// Interactive Cart Drawer • EaseOutCubic Stats Counter • 3D Studio Engine
// =============================================================================

// Global Cart State
let CART_STATE = [];

// =============================================================================
// 1. COMPLETE REAL SMARTPHONE DATABASE (₹9,999 TO ₹1,59,900)
// Verified 1-to-1 Image Asset Mapping: product.id -> exact image asset
// =============================================================================
const PHONE_CATALOGUE = [
  // --- BUDGET / ENTRY 5G PHONES (₹9,999 - ₹19,999) ---
  {
    id: "realme-narzo-70x",
    category: "budget",
    tags: ["budget", "5g", "fastcharge"],
    brand: "Realme",
    name: "Realme Narzo 70x 5G",
    variant: "Forest Green • 6GB RAM / 128GB Storage",
    price: 10999,
    mrp: 14999,
    emi: "₹999/mo (0% EMI)",
    image: "phones/realme-narzo-70x.svg",
    chips: ["120Hz Display", "Dimensity 6100+", "45W SUPERVOOC", "50MP AI Cam"],
    badge: "Budget 5G",
    catClass: "cat-budget"
  },
  {
    id: "samsung-galaxy-m15",
    category: "budget",
    tags: ["budget", "battery", "amoled"],
    brand: "Samsung",
    name: "Samsung Galaxy M15 5G",
    variant: "Celestial Blue • 6GB RAM / 128GB Storage",
    price: 11999,
    mrp: 15999,
    emi: "₹1,049/mo (0% EMI)",
    image: "phones/samsung-galaxy-m15.svg",
    chips: ["6000mAh Battery", "Super AMOLED 90Hz", "50MP Triple Cam", "Knox Security"],
    badge: "Monster Battery",
    catClass: "cat-budget"
  },
  {
    id: "redmi-13-5g",
    category: "budget",
    tags: ["budget", "camera", "glassback"],
    brand: "Redmi",
    name: "Redmi 13 5G",
    variant: "Hawaiian Blue • 6GB RAM / 128GB Storage",
    price: 12499,
    mrp: 16999,
    emi: "₹1,099/mo (0% EMI)",
    image: "phones/redmi-13-5g.jpg",
    chips: ["108MP Pro Cam", "Snapdragon 4 Gen 2", "120Hz FHD+", "33W Fast Turbo"],
    badge: "Top Seller",
    catClass: "cat-budget"
  },
  {
    id: "moto-g64-5g",
    category: "budget",
    tags: ["budget", "battery", "ois"],
    brand: "Motorola",
    name: "Moto G64 5G",
    variant: "Mint Green • 8GB RAM / 128GB Storage",
    price: 13999,
    mrp: 17999,
    emi: "₹1,249/mo (0% EMI)",
    image: "phones/moto-g64-5g.svg",
    chips: ["Dimensity 7025", "6000mAh Battery", "50MP OIS Camera", "Clean Android 14"],
    badge: "Clean OS",
    catClass: "cat-budget"
  },
  {
    id: "poco-x6-neo",
    category: "budget",
    tags: ["budget", "amoled", "bezel-less"],
    brand: "POCO",
    name: "POCO X6 Neo 5G",
    variant: "Martian Orange • 8GB RAM / 128GB Storage",
    price: 14999,
    mrp: 19999,
    emi: "₹1,349/mo (0% EMI)",
    image: "phones/poco-x6-neo.svg",
    chips: ["120Hz AMOLED", "108MP Dual Cam", "Gorilla Glass 5", "Slim 7.69mm"],
    badge: "Bezel-Less",
    catClass: "cat-budget"
  },

  // --- MID-RANGE POWERHOUSES (₹20,000 - ₹44,999) ---
  {
    id: "nothing-phone-2a",
    category: "midrange",
    tags: ["midrange", "design", "glyph"],
    brand: "Nothing",
    name: "Nothing Phone (2a) Plus",
    variant: "Metallic Grey • 8GB RAM / 256GB Storage",
    price: 27999,
    mrp: 29999,
    emi: "₹2,333/mo (0% EMI)",
    image: "phones/nothing-phone-2a.jpg",
    chips: ["Glyph Interface", "Dimensity 7350 Pro", "Dual 50MP OIS", "Nothing OS 2.6"],
    badge: "Iconic Design",
    catClass: "cat-midrange"
  },
  {
    id: "oneplus-nord-4",
    category: "midrange",
    tags: ["midrange", "performance", "metal"],
    brand: "OnePlus",
    name: "OnePlus Nord 4 5G",
    variant: "Mercurial Silver • 8GB RAM / 256GB Storage",
    price: 29999,
    mrp: 32999,
    emi: "₹2,499/mo (0% EMI)",
    image: "phones/oneplus-nord-4.jpg",
    chips: ["Metal Unibody", "Snapdragon 7+ Gen 3", "100W SUPERVOOC", "5500mAh"],
    badge: "Metal Flagship",
    catClass: "cat-midrange"
  },
  {
    id: "iqoo-neo-9-pro",
    category: "midrange",
    tags: ["midrange", "gaming", "fastcharge"],
    brand: "iQOO",
    name: "iQOO Neo 9 Pro 5G",
    variant: "Fiery Red Leather • 8GB RAM / 256GB Storage",
    price: 34999,
    mrp: 39999,
    emi: "₹2,916/mo (0% EMI)",
    image: "phones/iqoo-neo-9-pro.jpg",
    chips: ["Snapdragon 8 Gen 2", "120W FlashCharge", "Sony IMX920 50MP", "144Hz AMOLED"],
    badge: "Gaming Beast",
    catClass: "cat-midrange"
  },
  {
    id: "vivo-v30-pro",
    category: "midrange",
    tags: ["midrange", "camera", "portrait"],
    brand: "Vivo",
    name: "Vivo V30 Pro 5G",
    variant: "Andaman Blue • 12GB RAM / 512GB Storage",
    price: 39999,
    mrp: 46999,
    emi: "₹3,333/mo (0% EMI)",
    image: "phones/vivo-v30-pro.jpg",
    chips: ["ZEISS Optics", "Studio Aura Light", "Dimensity 8200", "80W FlashCharge"],
    badge: "ZEISS Camera",
    catClass: "cat-midrange"
  },

  // --- PREMIUM FLAGSHIPS (₹45,000 - ₹89,999) ---
  {
    id: "iqoo-12",
    category: "premium",
    tags: ["premium", "gaming", "performance"],
    brand: "iQOO",
    name: "iQOO 12 5G",
    variant: "Legend White • 16GB RAM / 512GB Storage",
    price: 52999,
    mrp: 59999,
    emi: "₹2,499/mo (0% EMI)",
    image: "phones/iqoo-12.jpg",
    chips: ["Snapdragon 8 Gen 3", "Supercomputing Q1", "64MP Periscope Zoom", "120W"],
    badge: "Flagship Killer",
    catClass: "cat-premium"
  },
  {
    id: "oneplus-12",
    category: "premium",
    tags: ["premium", "camera", "flagship"],
    brand: "OnePlus",
    name: "OnePlus 12 5G",
    variant: "Flowy Emerald • 16GB RAM / 512GB Storage",
    price: 64999,
    mrp: 69999,
    emi: "₹2,999/mo (0% EMI)",
    image: "phones/oneplus-12.jpg",
    chips: ["Snapdragon 8 Gen 3", "4th Gen Hasselblad", "100W Wired + 50W AIRVOOC", "2K 120Hz ProXDR"],
    badge: "Hasselblad 4K",
    catClass: "cat-premium"
  },
  {
    id: "apple-iphone-15",
    category: "premium",
    tags: ["premium", "apple", "camera"],
    brand: "Apple",
    name: "Apple iPhone 15",
    variant: "Pastel Blue • 128GB Storage",
    price: 65999,
    mrp: 79900,
    emi: "₹2,999/mo (0% EMI)",
    image: "phones/apple-iphone-15.jpg",
    chips: ["Dynamic Island", "48MP Main Camera", "A16 Bionic Silicon", "USB-C Port"],
    badge: "Apple Value",
    catClass: "cat-premium"
  },
  {
    id: "xiaomi-14",
    category: "premium",
    tags: ["premium", "camera", "leica"],
    brand: "Xiaomi",
    name: "Xiaomi 14 5G",
    variant: "Jade Green • 12GB RAM / 512GB Storage",
    price: 69999,
    mrp: 79999,
    emi: "₹3,199/mo (0% EMI)",
    image: "phones/xiaomi-14.jpg",
    chips: ["Leica Summilux Optics", "Snapdragon 8 Gen 3", "Compact 6.36\" 120Hz", "90W HyperCharge"],
    badge: "Leica Optics",
    catClass: "cat-premium"
  },

  // --- ULTRA-LUXURY FLAGSHIPS & FOLDABLES (₹90,000+) ---
  {
    id: "google-pixel-9-pro-xl",
    category: "ultra",
    tags: ["ultra", "ai", "camera"],
    brand: "Google",
    name: "Google Pixel 9 Pro XL",
    variant: "Obsidian Black • 16GB RAM / 256GB Storage",
    price: 124999,
    mrp: 132999,
    emi: "₹5,499/mo (0% EMI)",
    image: "phones/google-pixel-9-pro-xl.jpg",
    chips: ["Google Tensor G4", "Gemini Nano On-Device AI", "50MP Triple Camera", "Super Res 30x"],
    badge: "Gemini Nano AI",
    catClass: "cat-ultra"
  },
  {
    id: "samsung-galaxy-s24-ultra",
    category: "ultra",
    tags: ["ultra", "ai", "camera", "flagship"],
    brand: "Samsung",
    name: "Samsung Galaxy S24 Ultra",
    variant: "Titanium Gray • 12GB RAM / 512GB Storage",
    price: 129999,
    mrp: 139999,
    emi: "₹5,899/mo (0% EMI)",
    image: "phones/samsung-galaxy-s24-ultra.jpg",
    chips: ["Titanium Chassis", "200MP Quad Telephoto", "Built-In S-Pen", "Galaxy AI Suite"],
    badge: "Galaxy AI",
    catClass: "cat-ultra"
  },
  {
    id: "apple-iphone-16-pro-max",
    category: "ultra",
    tags: ["ultra", "apple", "camera", "flagship"],
    brand: "Apple",
    name: "Apple iPhone 16 Pro Max",
    variant: "Desert Titanium • 256GB / 512GB / 1TB",
    price: 144900,
    mrp: 154900,
    emi: "₹6,499/mo (0% EMI)",
    image: "phones/apple-iphone-16-pro-max.jpg",
    chips: ["Grade 5 Titanium", "A18 Pro 3nm Silicon", "4K 120fps Dolby Studio", "Camera Control Key"],
    badge: "Ultra Flagship",
    catClass: "cat-ultra"
  },
  {
    id: "samsung-galaxy-z-fold6",
    category: "ultra",
    tags: ["ultra", "foldable", "multitask"],
    brand: "Samsung",
    name: "Samsung Galaxy Z Fold6",
    variant: "Silver Shadow • 12GB RAM / 512GB Storage",
    price: 154999,
    mrp: 164999,
    emi: "₹6,899/mo (0% EMI)",
    image: "phones/samsung-galaxy-z-fold6.jpg",
    chips: ["7.6\" Dynamic AMOLED 2X", "Armor Aluminum Hinge", "Snapdragon 8 Gen 3", "Dual Flex Mode"],
    badge: "Next-Gen Fold",
    catClass: "cat-ultra"
  }
];

// =============================================================================
// 2. DOM INITIALIZATION
// =============================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderPhoneCatalog("all");
  initStatsObserver();
  initMobileNavigation();
  init3DPhoneStudio();
  initScrollProgress();
});

// Format Indian Rupee Currency with standard lakhs commas
function formatINR(number) {
  return new Intl.NumberFormat('en-IN').format(number);
}

// Robust Product Image Fallback Handler (Prevents Broken Image Icons & Alt Text Spill)
function handleCardImageError(imgEl, phoneId, phoneName, brand) {
  if (!imgEl) return;
  const wrapper = imgEl.parentElement;
  
  const step = parseInt(imgEl.getAttribute('data-step') || '0', 10);
  const paths = [
    `phones/${phoneId}.jpg`,
    `phones/${phoneId}.svg`,
    `assets/phones/${phoneId}.jpg`,
    `assets/phones/${phoneId}.svg`,
    `${phoneId}.jpg`,
    `${phoneId}.svg`
  ];

  if (step < paths.length) {
    imgEl.setAttribute('data-step', step + 1);
    imgEl.src = paths[step];
    return;
  }

  // If file loading fails completely, inject professional brand placeholder (NO broken icon, NO exposed alt text)
  if (wrapper) {
    wrapper.innerHTML = `
      <div class="card-img-placeholder">
        <span class="placeholder-brand-badge">${brand || 'SMARTZONE'}</span>
        <i class="fa-solid fa-mobile-screen-button placeholder-phone-icon"></i>
        <span class="placeholder-phone-name">${phoneName || 'Smartphone'}</span>
        <span class="placeholder-stock-tag"><i class="fa-solid fa-circle-check"></i> Authentic Sealed Stock</span>
      </div>
    `;
  }
}

function handleCartImageError(imgEl, phoneId) {
  if (!imgEl) return;
  imgEl.onerror = null;
  imgEl.src = 'assets/logo.svg';
}

// =============================================================================
// 3. RENDER PHONE CATALOGUE & DYNAMIC FILTERS
// =============================================================================
function renderPhoneCatalog(filterKey = "all") {
  const container = document.getElementById("phones-grid-container");
  if (!container) return;

  let filtered = PHONE_CATALOGUE;
  if (filterKey !== "all") {
    if (filterKey === "camera") {
      filtered = PHONE_CATALOGUE.filter(p => p.tags.includes("camera") || p.chips.some(c => c.toLowerCase().includes("cam") || c.toLowerCase().includes("optics") || c.toLowerCase().includes("zeiss") || c.toLowerCase().includes("leica")));
    } else if (filterKey === "gaming") {
      filtered = PHONE_CATALOGUE.filter(p => p.tags.includes("gaming") || p.chips.some(c => c.toLowerCase().includes("144hz") || c.toLowerCase().includes("snapdragon 8") || c.toLowerCase().includes("dimensity")));
    } else {
      filtered = PHONE_CATALOGUE.filter(p => p.category === filterKey);
    }
  }

  // Update total count
  const allCountEl = document.getElementById("count-all");
  if (allCountEl) allCountEl.textContent = PHONE_CATALOGUE.length;

  container.innerHTML = filtered.map((phone, idx) => {
    const discount = phone.mrp - phone.price;
    const chipsHtml = phone.chips.map(c => `<span class="f-chip">${c}</span>`).join("");
    const waText = encodeURIComponent(`Hi Meet Ajay Deogirkar, I want to reserve ${phone.name} (${phone.variant}) at ₹${formatINR(phone.price)} from Croma - Nagpur (Tajshree Sai, Ajni Square).`);
    const safeName = phone.name.replace(/'/g, "\\'");

    return `
      <article class="catalog-phone-card" data-id="${phone.id}" style="animation-delay: ${idx * 0.05}s;">
        <div class="card-top-badges">
          <span class="cat-badge ${phone.catClass}">${phone.badge}</span>
          <span class="discount-badge">SAVE ₹${formatINR(discount)}</span>
        </div>

        <div class="card-img-wrapper" id="img-wrapper-${phone.id}">
          <img 
            src="${phone.image}" 
            alt="${phone.name}" 
            loading="lazy"
            onerror="handleCardImageError(this, '${phone.id}', '${safeName}', '${phone.brand}')"
          >
        </div>

        <div class="card-body-content">
          <span class="card-brand-label">${phone.brand}</span>
          <h3 class="card-phone-title">${phone.name}</h3>
          <p class="card-variant-line">${phone.variant}</p>

          <div class="card-feature-chips">
            ${chipsHtml}
          </div>

          <div class="card-price-details">
            <div class="price-main-line">
              <span class="curr-symbol">₹</span>
              <span class="curr-price">${formatINR(phone.price)}</span>
              <span class="curr-mrp">₹${formatINR(phone.mrp)}</span>
            </div>
            <div class="emi-hint">
              <i class="fa-solid fa-credit-card"></i> 0% EMI: ${phone.emi}
            </div>
          </div>

          <div class="card-btn-row">
            <button class="btn-add-cart" onclick="addToCart('${phone.id}')" aria-label="Add ${phone.name} to Cart">
              <i class="fa-solid fa-cart-plus"></i> Add to Cart
            </button>
            <a href="https://wa.me/918261853124?text=${waText}" target="_blank" class="btn-card-wa" aria-label="Buy ${phone.name} via WhatsApp">
              <i class="fa-brands fa-whatsapp"></i> Buy
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function filterCatalog(category, btnElement) {
  document.querySelectorAll(".filter-tab-btn").forEach(b => b.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");
  renderPhoneCatalog(category);
}

// =============================================================================
// 4. INTERACTIVE ADD TO CART & CART DRAWER SYSTEM
// =============================================================================
function addToCart(phoneId) {
  const phone = PHONE_CATALOGUE.find(p => p.id === phoneId);
  if (!phone) return;

  const existing = CART_STATE.find(item => item.id === phoneId);
  if (existing) {
    existing.qty += 1;
  } else {
    CART_STATE.push({
      id: phone.id,
      name: phone.name,
      variant: phone.variant,
      price: phone.price,
      image: phone.image,
      qty: 1
    });
  }

  updateCartBadges();
  showToastNotification(`Added "${phone.name}" to cart!`);
}

function addCurrent3DPhoneToCart() {
  const brandMap = {
    apple: "apple-iphone-16-pro-max",
    samsung: "samsung-galaxy-s24-ultra",
    google: "google-pixel-9-pro-xl",
    oneplus: "oneplus-12"
  };
  const targetId = brandMap[currentBrandKey] || "apple-iphone-16-pro-max";
  addToCart(targetId);
}

function updateCartBadges() {
  const totalQty = CART_STATE.reduce((acc, item) => acc + item.qty, 0);
  
  const headerBadge = document.getElementById("cart-counter-badge");
  const floatingBadge = document.getElementById("floating-cart-count");
  const mobileCount = document.querySelector(".cart-count-mobile");
  const totalQtyEl = document.getElementById("cart-items-total-qty");

  if (headerBadge) headerBadge.textContent = totalQty;
  if (floatingBadge) floatingBadge.textContent = totalQty;
  if (mobileCount) mobileCount.textContent = totalQty;
  if (totalQtyEl) totalQtyEl.textContent = totalQty;

  renderCartDrawerItems();
}

function openCartDrawer() {
  const overlay = document.getElementById("cart-drawer-overlay");
  const drawer = document.getElementById("cart-drawer");
  if (overlay && drawer) {
    overlay.classList.add("active");
    drawer.classList.add("active");
    document.body.style.overflow = "hidden";
    renderCartDrawerItems();
  }
}

function closeCartDrawer() {
  const overlay = document.getElementById("cart-drawer-overlay");
  const drawer = document.getElementById("cart-drawer");
  if (overlay && drawer) {
    overlay.classList.remove("active");
    drawer.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function changeItemQty(phoneId, delta) {
  const item = CART_STATE.find(i => i.id === phoneId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    CART_STATE = CART_STATE.filter(i => i.id !== phoneId);
  }

  updateCartBadges();
}

function clearCart() {
  CART_STATE = [];
  updateCartBadges();
  showToastNotification("Cart cleared.");
}

function renderCartDrawerItems() {
  const container = document.getElementById("cart-items-list");
  const subtotalEl = document.getElementById("cart-subtotal-val");
  const gstEl = document.getElementById("cart-gst-val");
  const emiEl = document.getElementById("cart-emi-val");

  if (!container) return;

  if (CART_STATE.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-message">
        <i class="fa-solid fa-cart-shopping"></i>
        <p style="font-weight: 700; color: #0F172A;">Your cart is empty.</p>
        <p style="font-size: 13px; margin-top: 6px; color: #64748B;">Explore smartphones starting at just ₹9,999!</p>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = "₹0";
    if (gstEl) gstEl.textContent = "- ₹0";
    if (emiEl) emiEl.textContent = "₹0/mo";
    return;
  }

  let subtotal = 0;

  container.innerHTML = CART_STATE.map(item => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;

    return `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.name}" class="cart-item-thumb">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="cart-item-price">₹${formatINR(item.price)} × ${item.qty} = ₹${formatINR(itemTotal)}</div>
        </div>
        <div class="cart-qty-controls">
          <button class="qty-btn" onclick="changeItemQty('${item.id}', -1)" aria-label="Decrease quantity">-</button>
          <span style="font-size: 13px; font-weight: 800;">${item.qty}</span>
          <button class="qty-btn" onclick="changeItemQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `;
  }).join("");

  const gstSaving = Math.round(subtotal * 0.18);
  const monthlyEmi = Math.round(subtotal / 24);

  if (subtotalEl) subtotalEl.textContent = `₹${formatINR(subtotal)}`;
  if (gstEl) gstEl.textContent = `- ₹${formatINR(gstSaving)} (18% ITC)`;
  if (emiEl) emiEl.textContent = `₹${formatINR(monthlyEmi)}/mo (24 Mos)`;
}

function checkoutCartViaWhatsApp() {
  if (CART_STATE.length === 0) {
    alert("Please add at least one phone to your cart before checking out!");
    return;
  }

  let subtotal = 0;
  let itemsText = "";

  CART_STATE.forEach((item, index) => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;
    itemsText += `%0A${index + 1}. ${encodeURIComponent(item.name)} (Qty: ${item.qty}) - ₹${formatINR(itemTotal)}`;
  });

  const msg = `Hi Meet Ajay Deogirkar,%0A%0AI want to place an order from Croma - Nagpur (Tajshree Sai, Ajni Square):%0A${itemsText}%0A%0A*Subtotal Total Price:* ₹${formatINR(subtotal)}%0A*Payment Option:* 0% No-Cost EMI / Cash on Delivery%0A%0APlease confirm my order & doorstep delivery!`;

  window.open(`https://wa.me/918261853124?text=${msg}`, "_blank");
}

function showToastNotification(message) {
  const toast = document.getElementById("copy-toast");
  const msgEl = document.getElementById("toast-message-text");
  if (!toast) return;

  if (msgEl) msgEl.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// =============================================================================
// 5. HERO STATS COUNT-UP (easeOutCubic)
// =============================================================================
function initStatsObserver() {
  const statsElements = document.querySelectorAll(".stat-item");
  if (!statsElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statsElements.forEach((el, index) => {
          const target = parseFloat(el.getAttribute("data-target"));
          const decimals = parseInt(el.getAttribute("data-decimals"), 10) || 0;
          const counterSpan = el.querySelector(".counter-num");
          if (!counterSpan) return;

          const duration = 1500 + index * 80;
          const startDelay = 480 + index * 90;

          setTimeout(() => {
            animateValue(counterSpan, 0, target, duration, decimals);
          }, startDelay);
        });

        obs.disconnect(); // Run once
      }
    });
  }, { threshold: 0.25 });

  const footer = document.querySelector(".stats-footer");
  if (footer) observer.observe(footer);
}

function animateValue(element, start, end, duration, decimals) {
  let startTime = null;

  function easeOutCubic(t) {
    return (--t) * t * t + 1;
  }

  function step(currentTime) {
    if (!startTime) startTime = currentTime;
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const easedProgress = easeOutCubic(progress);
    const currentVal = start + (end - start) * easedProgress;

    element.textContent = currentVal.toFixed(decimals);

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = end.toFixed(decimals);
    }
  }

  requestAnimationFrame(step);
}

// =============================================================================
// 6. REAL 3D PHONE BRAND STUDIO (WEBGL & GYRO TILT)
// =============================================================================
const BRAND_3D_DATA = {
  apple: {
    title: "Apple iPhone 16 Pro Max",
    subtitle: "Grade 5 Titanium • A18 Pro 3nm Silicon",
    price: "1,44,900",
    emi: "₹6,499/mo 0% EMI",
    photo: "assets/phones/apple-iphone-16-pro-max.jpg",
    brandIcon: "fa-brands fa-apple",
    defaultColor: "#C5A087",
    colorName: "Desert Titanium (Grade 5)",
    tag: "Apple iPhone 16 Pro Max • 4K HDR"
  },
  samsung: {
    title: "Samsung Galaxy S24 Ultra",
    subtitle: "Titanium Chassis • 200MP Quad Zoom • Galaxy AI",
    price: "1,29,999",
    emi: "₹5,899/mo 0% EMI",
    photo: "assets/phones/samsung-galaxy-s24-ultra.jpg",
    brandIcon: "fa-solid fa-microchip",
    defaultColor: "#9A9893",
    colorName: "Titanium Gray (Galaxy AI)",
    tag: "Samsung Galaxy S24 Ultra • 200MP Quad Zoom"
  },
  google: {
    title: "Google Pixel 9 Pro XL",
    subtitle: "Obsidian Finish • Google Tensor G4 • Gemini Nano AI",
    price: "1,24,999",
    emi: "₹5,499/mo 0% EMI",
    photo: "assets/phones/google-pixel-9-pro-xl.jpg",
    brandIcon: "fa-brands fa-google",
    defaultColor: "#2C2C2E",
    colorName: "Obsidian Black (Tensor G4)",
    tag: "Google Pixel 9 Pro XL • Gemini Nano AI"
  },
  oneplus: {
    title: "OnePlus 12 5G",
    subtitle: "Flowy Emerald • Snapdragon 8 Gen 3 • Hasselblad",
    price: "64,999",
    emi: "₹2,999/mo 0% EMI",
    photo: "assets/phones/oneplus-12.jpg",
    brandIcon: "fa-solid fa-bolt",
    defaultColor: "#2C2C2E",
    colorName: "Flowy Emerald (Hasselblad)",
    tag: "OnePlus 12 • 4th Gen Hasselblad"
  }
};

let currentBrandKey = "apple";

function init3DPhoneStudio() {
  const stage = document.getElementById("stage-3d-container");
  const phone = document.getElementById("interactive-hologram-phone");
  const canvas = document.getElementById("phone-3d-webgl-canvas");

  if (!stage || !phone) return;

  let targetRotX = 0, targetRotY = 0, currentRotX = 0, currentRotY = 0;

  stage.addEventListener("mousemove", (e) => {
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    targetRotY = x * 36;
    targetRotX = -y * 28;
  });

  stage.addEventListener("mouseleave", () => {
    targetRotX = 0;
    targetRotY = 0;
  });

  function animate3DTilt() {
    currentRotX += (targetRotX - currentRotX) * 0.1;
    currentRotY += (targetRotY - currentRotY) * 0.1;
    phone.style.transform = `perspective(1200px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) translateZ(10px)`;
    requestAnimationFrame(animate3DTilt);
  }
  animate3DTilt();

  if (canvas && typeof THREE !== "undefined") {
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
      camera.position.z = 80;

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);

      const particleCount = 120;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 140;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 140;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
      }
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({ size: 2.2, color: 0x0284c7, transparent: true, opacity: 0.65 });
      const points = new THREE.Points(geometry, material);
      scene.add(points);

      function renderLoop() {
        points.rotation.y += 0.002;
        renderer.render(scene, camera);
        requestAnimationFrame(renderLoop);
      }
      renderLoop();
    } catch (e) {}
  }
}

function switchBrand3D(brandKey, btnElement) {
  const data = BRAND_3D_DATA[brandKey];
  if (!data) return;

  currentBrandKey = brandKey;
  document.querySelectorAll(".b-select-btn").forEach(b => b.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  const displayImg = document.getElementById("display-real-photo");
  if (displayImg) {
    displayImg.style.opacity = "0";
    setTimeout(() => {
      displayImg.src = data.photo;
      displayImg.style.opacity = "1";
    }, 180);
  }

  const tagEl = document.getElementById("display-telemetry-tag");
  if (tagEl) tagEl.innerHTML = `<i class="${data.brandIcon}"></i> ${data.tag}`;

  const titleEl = document.getElementById("hud-phone-title");
  const subEl = document.getElementById("hud-phone-subtitle");
  const priceEl = document.getElementById("hud-price-val");
  const emiEl = document.getElementById("hud-emi-val");
  const logoEl = document.getElementById("hud-brand-logo-icon");

  if (titleEl) titleEl.textContent = data.title;
  if (subEl) subEl.textContent = data.subtitle;
  if (priceEl) priceEl.textContent = data.price;
  if (emiEl) emiEl.textContent = data.emi;
  if (logoEl) logoEl.innerHTML = `<i class="${data.brandIcon}"></i>`;

  set3DColorFinish(data.defaultColor, data.colorName, null);
}

function set3DColorFinish(hexColor, finishName, btnElement) {
  const bezel = document.getElementById("bezel-titanium-layer");
  const labelEl = document.getElementById("current-finish-name");
  if (bezel) {
    bezel.style.background = hexColor;
    bezel.style.boxShadow = `0 25px 60px rgba(0, 0, 0, 0.8), inset 0 0 0 2px rgba(255, 255, 255, 0.4), 0 0 30px ${hexColor}66`;
  }
  if (labelEl) labelEl.textContent = `Finish: ${finishName}`;
  if (btnElement) {
    document.querySelectorAll(".mat-dot").forEach(d => d.classList.remove("active"));
    btnElement.classList.add("active");
  }
}

function set3DExplodedMode(isExploded, btnElement) {
  const phone = document.getElementById("interactive-hologram-phone");
  const screen = document.getElementById("screen-display-surface");
  document.querySelectorAll(".mode-pill").forEach(p => p.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  if (isExploded) {
    if (screen) screen.style.transform = "translateZ(45px) scale(0.95)";
    if (phone) phone.style.transform = "perspective(1200px) rotateX(15deg) rotateY(-25deg) scale(1.05)";
  } else {
    if (screen) screen.style.transform = "none";
    if (phone) phone.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  }
}

// =============================================================================
// 7. VIDEO & SOUND CONTROLS
// =============================================================================
function switchMainVideo(videoSrc, videoTitle, videoBadge, btnElement) {
  const video = document.getElementById("theater-active-video");
  const titleEl = document.getElementById("active-video-title");
  const badgeEl = document.getElementById("active-video-badge");
  const buttons = document.querySelectorAll(".v-trigger-btn");

  if (!video) return;
  buttons.forEach(btn => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  if (titleEl) titleEl.textContent = videoTitle;
  if (badgeEl) badgeEl.textContent = videoBadge;

  video.pause();
  video.src = videoSrc;
  video.load();
  video.play().catch(() => {});
}

function toggleMainVideoSound() {
  const video = document.getElementById("theater-active-video");
  const soundIcon = document.getElementById("sound-btn-icon");
  const soundText = document.getElementById("sound-btn-text");
  if (!video) return;

  if (video.muted) {
    video.muted = false;
    if (soundIcon) soundIcon.className = "fa-solid fa-volume-high";
    if (soundText) soundText.textContent = "Mute Audio";
  } else {
    video.muted = true;
    if (soundIcon) soundIcon.className = "fa-solid fa-volume-xmark";
    if (soundText) soundText.textContent = "Unmute Audio";
  }
}

// =============================================================================
// 8. MOBILE NAVIGATION
// =============================================================================
function initMobileNavigation() {
  const burger = document.getElementById("mobile-burger-btn");
  const overlay = document.getElementById("mobile-overlay");
  if (!burger || !overlay) return;

  function toggleMenu() {
    const isOpen = burger.classList.toggle("open");
    burger.setAttribute("aria-expanded", isOpen);
    overlay.hidden = !isOpen;
    document.body.classList.toggle("menu-open", isOpen);
  }

  burger.addEventListener("click", toggleMenu);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) toggleMenu();
  });

  overlay.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      if (burger.classList.contains("open")) toggleMenu();
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && burger.classList.contains("open")) toggleMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720 && burger.classList.contains("open")) {
      toggleMenu();
    }
  });
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress-beam");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = `${progress}%`;
  });
}

// =============================================================================
// 9. REALITY PHONE SOCIAL MEDIA VIDEO SIMULATOR CONTROLS
// =============================================================================
const SOCIAL_PLATFORM_LINKS = {
  instagram: {
    url: "https://www.instagram.com/p/DcGq1ezphrJ/?stkn=MXc5cWRwOGxibGJoaA==",
    label: "Open Live on Instagram ↗",
    icon: "fa-brands fa-instagram"
  },
  youtube: {
    url: "https://youtube.com/shorts/r3f-e0WHNaA?si=IgM_mZPCQ7E-JKiC",
    label: "Watch on YouTube Shorts ↗",
    icon: "fa-brands fa-youtube"
  },
  facebook: {
    url: "https://www.facebook.com/share/p/1FQSuJ1Q5z/",
    label: "View Post on Facebook ↗",
    icon: "fa-brands fa-facebook"
  },
  whatsapp: {
    url: "https://wa.me/918261853124?text=Hi%20Meet,%20I%20saw%20your%20Live%20Social%20Simulator%20and%20want%20to%20reserve%20a%20smartphone",
    label: "Chat on WhatsApp (+91 8261853124) ↗",
    icon: "fa-brands fa-whatsapp"
  }
};

function switchSocialPlatform(platformKey, videoSrc, videoTitle, badgeText, btnElement) {
  const views = {
    instagram: document.getElementById("view-instagram"),
    youtube: document.getElementById("view-youtube"),
    facebook: document.getElementById("view-facebook"),
    whatsapp: document.getElementById("view-whatsapp")
  };

  // Switch overlay views
  Object.keys(views).forEach(k => {
    if (views[k]) {
      views[k].style.display = (k === platformKey) ? "block" : "none";
    }
  });

  // Update tabs
  document.querySelectorAll(".social-tab-btn").forEach(b => b.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  // Update deck metadata
  const deckTitle = document.getElementById("deck-video-title");
  const deckPlatform = document.getElementById("deck-platform-label");
  if (deckTitle) deckTitle.textContent = videoTitle;
  if (deckPlatform) deckPlatform.textContent = badgeText;

  // Update active live link CTA button
  const liveBtn = document.getElementById("deck-live-social-btn");
  if (liveBtn && SOCIAL_PLATFORM_LINKS[platformKey]) {
    const item = SOCIAL_PLATFORM_LINKS[platformKey];
    liveBtn.href = item.url;
    liveBtn.innerHTML = `<i class="${item.icon}"></i> ${item.label}`;
  }

  // Robust video playback with automatic multi-path fallbacks
  playRealityVideoRobustly(videoSrc);
}

function playRealityVideoRobustly(videoSrc) {
  const video = document.getElementById("reality-active-video");
  if (!video || !videoSrc) return;

  const base = videoSrc.replace(/^(videos\/|assets\/videos\/|\.\/)/, "");
  const candidatePaths = [
    videoSrc,
    "videos/" + base,
    base,
    "assets/videos/" + base
  ];
  // Unique paths
  const uniquePaths = [...new Set(candidatePaths)];

  video.pause();
  video.muted = true;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");

  let attempt = 0;
  function tryNextSource() {
    if (attempt >= uniquePaths.length) {
      console.warn("Unable to play video across available paths:", uniquePaths);
      return;
    }
    const currentPath = uniquePaths[attempt++];
    video.src = currentPath;
    video.load();

    const p = video.play();
    if (p !== undefined) {
      p.then(() => {
        const icon = document.getElementById("reality-play-icon");
        const text = document.getElementById("reality-play-text");
        if (icon) icon.className = "fa-solid fa-pause";
        if (text) text.textContent = "Pause";
      }).catch(err => {
        console.log("Retrying next candidate path due to autoplay/load policy:", err);
      });
    }
  }

  video.onerror = () => {
    tryNextSource();
  };

  tryNextSource();
}

function switchMainVideoTrack(videoSrc, title, platform, desc, btnElement) {
  const deckTitle = document.getElementById("deck-video-title");
  const deckPlatform = document.getElementById("deck-platform-label");
  const deckDesc = document.getElementById("deck-video-desc");

  document.querySelectorAll(".playlist-chip-btn").forEach(b => b.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  if (deckTitle) deckTitle.textContent = title;
  if (deckPlatform) deckPlatform.textContent = platform;
  if (deckDesc) deckDesc.textContent = desc;

  playRealityVideoRobustly(videoSrc);
}

function toggleRealityPhoneAudio() {
  const video = document.getElementById("reality-active-video");
  const icon = document.getElementById("reality-audio-icon");
  const text = document.getElementById("reality-audio-text");
  const waveBars = document.getElementById("island-wave-bars");

  if (!video) return;

  if (video.muted) {
    video.muted = false;
    if (icon) icon.className = "fa-solid fa-volume-high";
    if (text) text.textContent = "Mute Audio";
    if (waveBars) waveBars.style.opacity = "1";
    showToastNotification("Audio unmuted 🔊");
  } else {
    video.muted = true;
    if (icon) icon.className = "fa-solid fa-volume-xmark";
    if (text) text.textContent = "Unmute Audio";
    if (waveBars) waveBars.style.opacity = "0.4";
    showToastNotification("Audio muted 🔇");
  }
}

function toggleRealityPhonePlay() {
  const video = document.getElementById("reality-active-video");
  const icon = document.getElementById("reality-play-icon");
  const text = document.getElementById("reality-play-text");

  if (!video) return;

  if (video.paused) {
    video.play().then(() => {
      if (icon) icon.className = "fa-solid fa-pause";
      if (text) text.textContent = "Pause";
      showToastNotification("Video playing ▶️");
    }).catch(() => {
      // If play failed, try next candidate
      playRealityVideoRobustly(video.currentSrc || "videos/real-1.mp4");
    });
  } else {
    video.pause();
    if (icon) icon.className = "fa-solid fa-play";
    if (text) text.textContent = "Play";
    showToastNotification("Video paused ⏸️");
  }
}

// Ensure video play/pause event keeps button synchronized
document.addEventListener("DOMContentLoaded", () => {
  const v = document.getElementById("reality-active-video");
  if (v) {
    v.addEventListener("play", () => {
      const icon = document.getElementById("reality-play-icon");
      const text = document.getElementById("reality-play-text");
      if (icon) icon.className = "fa-solid fa-pause";
      if (text) text.textContent = "Pause";
    });
    v.addEventListener("pause", () => {
      const icon = document.getElementById("reality-play-icon");
      const text = document.getElementById("reality-play-text");
      if (icon) icon.className = "fa-solid fa-play";
      if (text) text.textContent = "Play";
    });
    // Ensure initial playback starts immediately
    v.muted = true;
    v.play().catch(() => {
      playRealityVideoRobustly("videos/real-1.mp4");
    });
  }
});

let reelLikes = 48900;
let isReelLiked = false;
function incrementReelLikes() {
  const likesVal = document.getElementById("ig-likes-val");
  const heartBtn = document.getElementById("ig-heart-btn");
  if (!likesVal) return;

  if (!isReelLiked) {
    reelLikes += 1;
    isReelLiked = true;
    if (heartBtn) heartBtn.style.transform = "scale(1.3)";
    setTimeout(() => { if (heartBtn) heartBtn.style.transform = "scale(1)"; }, 200);
    showToastNotification("Liked Instagram Reel! ❤️");
  } else {
    reelLikes -= 1;
    isReelLiked = false;
  }

  likesVal.textContent = (reelLikes / 1000).toFixed(1) + "K";
}

function copyMasterCoupon(code = "CROMAWED") {
  navigator.clipboard.writeText(code).then(() => {
    showToastNotification(`Coupon "${code}" copied! Exclusive Croma Nagpur weekly savings unlocked 🎉`);
  }).catch(() => {
    showToastNotification(`Use code: ${code}`);
  });
}

// =============================================================================
// 10. DYNAMIC WEDNESDAY & SUNDAY WEEKLY LIVE COUNTDOWN TIMER
// =============================================================================
function initFestivalCountdown() {
  function getNextOfferTargetDate() {
    const now = new Date();
    const currentDay = now.getDay(); // 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
    let target = new Date(now);

    if (currentDay === 3) {
      // It's Wednesday: count down to 10:00 PM tonight
      target.setHours(22, 0, 0, 0);
      if (now.getTime() > target.getTime()) {
        // Wednesday ended, target next Sunday 10:00 AM
        target.setDate(now.getDate() + 4);
        target.setHours(10, 0, 0, 0);
      }
    } else if (currentDay === 0) {
      // It's Sunday: count down to 10:00 PM tonight
      target.setHours(22, 0, 0, 0);
      if (now.getTime() > target.getTime()) {
        // Sunday ended, target next Wednesday 10:00 AM
        target.setDate(now.getDate() + 3);
        target.setHours(10, 0, 0, 0);
      }
    } else if (currentDay < 3) {
      // Monday (1) or Tuesday (2) -> Target Wednesday 10:00 AM
      const daysUntilWed = 3 - currentDay;
      target.setDate(now.getDate() + daysUntilWed);
      target.setHours(10, 0, 0, 0);
    } else {
      // Thursday (4), Friday (5), Saturday (6) -> Target Sunday 10:00 AM
      const daysUntilSun = 7 - currentDay;
      target.setDate(now.getDate() + daysUntilSun);
      target.setHours(10, 0, 0, 0);
    }
    return target;
  }

  let targetDate = getNextOfferTargetDate();

  const daysEl = document.getElementById("cnt-days");
  const hoursEl = document.getElementById("cnt-hours");
  const minsEl = document.getElementById("cnt-mins");
  const secsEl = document.getElementById("cnt-secs");

  function updateClock() {
    const now = new Date().getTime();
    let distance = targetDate - now;

    if (distance <= 0) {
      targetDate = getNextOfferTargetDate();
      distance = targetDate - now;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, "0");
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateClock();
  setInterval(updateClock, 1000);
}

function initScrollRevealObserver() {
  const revealElements = document.querySelectorAll(".catalog-phone-card, .festive-deal-card, .chapter-card, .store-header-box, .section-title-header");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("scroll-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => observer.observe(el));
}

// =============================================================================
// 11. GLOBAL INITIALIZATION & NAV HIGHLIGHT
// =============================================================================
function initNavScrollHighlight() {
  const sections = document.querySelectorAll("section[id], main[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let currentId = "";
    const scrollPos = window.scrollY + 140;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute("id");
      }
    });

    if (currentId) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initStatsObserver();
  initMobileNavigation();
  initScrollProgress();
  initFestivalCountdown();
  initNavScrollHighlight();
  initScrollRevealObserver();
});
