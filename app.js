/**
 * FURNITURE E-COMMERCE JAVASCRIPT APP
 * Full interactive product details, cart management, custom product additions,
 * delivery calculations, search, filters, and checkout simulation.
 */

// Initial Catalog State matching reference design
let products = [
  {
    id: "prod-outdoor-1",
    title: "Outdoor Lounge Chair",
    category: "outdoor",
    price: 580.00,
    oldPrice: 720.00,
    deliveryCharge: 35.00,
    deliveryTime: "3 Business Days",
    image: "assets/outdoor_lounge.jpg",
    rating: 4.9,
    reviews: 1328,
    badge: "Best Seller",
    material: "Solid Teak & All-Weather Rattan",
    dimensions: '32"W x 34"D x 30"H',
    inStock: true,
    description: "Carefully engineered with all-weather synthetic rattan weave and water-repellent Sunbrella cushions. Built to elevate both indoor lounges and outdoor sun patios with supreme ergonomics."
  },
  {
    id: "prod-couch-1",
    title: "Modern Couches",
    category: "couches",
    price: 1250.00,
    oldPrice: 1500.00,
    deliveryCharge: 50.00,
    deliveryTime: "3 Business Days",
    image: "assets/modern_couch.jpg",
    rating: 4.9,
    reviews: 2410,
    badge: "Featured Luxury",
    material: "Textured Linen Fabric & Solid Birch Frame",
    dimensions: '84"W x 36"D x 32"H',
    inStock: true,
    description: "Minimalist three-seater sofa crafted with multi-density foam layers, premium woven upholstery, and solid hardwood frame. Includes complementary plant stand styling pairing."
  },
  {
    id: "prod-chair-1",
    title: "Modern Chair",
    category: "chairs",
    price: 240.00,
    oldPrice: 310.00,
    deliveryCharge: 15.00,
    deliveryTime: "2-3 Business Days",
    image: "assets/modern_chair.jpg",
    rating: 4.8,
    reviews: 890,
    badge: "Popular Pick",
    material: "Molded Matte Polypropylene & Black Steel",
    dimensions: '24"W x 23"D x 31"H',
    inStock: true,
    description: "Sculptural modern shell chair with organic contours and matte powder-coated steel legs. Ideal for contemporary dining spaces, home offices, or cozy accent nooks."
  },
  {
    id: "prod-swing-1",
    title: "Bamboo Swing Chairs",
    category: "chairs",
    price: 420.00,
    oldPrice: 530.00,
    deliveryCharge: 25.00,
    deliveryTime: "3-4 Business Days",
    image: "assets/bamboo_swing.png",
    rating: 5.0,
    reviews: 672,
    badge: "Trending",
    material: "Natural Treated Wicker & Powder Coated Iron",
    dimensions: '38"W x 38"D x 78"H',
    inStock: true,
    description: "Bohemian teardrop wicker egg hanging chair with weather-treated rattan cage and plush cloud-soft tufted cushion with heavy-duty freestanding steel base."
  },
  {
    id: "prod-light-1",
    title: "Hanging Light",
    category: "lighting",
    price: 180.00,
    oldPrice: 225.00,
    deliveryCharge: 10.00,
    deliveryTime: "2 Business Days",
    image: "assets/hanging_light.png",
    rating: 4.8,
    reviews: 415,
    badge: "Eco Friendly",
    material: "Solid Walnut Wood & Brushed Brass",
    dimensions: '12" Diameter x 14"H',
    inStock: true,
    description: "Architectural Scandinavian pendant ceiling fixture turned from solid walnut wood with brushed brass fittings. Produces soft, warm ambient illumination for intimate dining."
  }
];

// Shopping Cart State
let cart = [];
let appliedDiscount = 0; // percentage (e.g. 0.10 for 10%)
let currentSelectedProductId = null;
let currentModalQty = 1;

// Preset Images for Add Product
const presetImages = {
  "preset-1": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80",
  "preset-2": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80",
  "preset-3": "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80"
};

/* =========================================================
   INITIALIZATION & EVENT LISTENERS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  loadSavedData();
  setupEventListeners();
  updateCartUI();
});

function loadSavedData() {
  // Load any user added custom products
  const savedCustomProds = localStorage.getItem("custom_furniture_products");
  if (savedCustomProds) {
    try {
      const parsed = JSON.parse(savedCustomProds);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parsed.forEach(p => {
          if (!products.some(existing => existing.id === p.id)) {
            products.push(p);
          }
        });
        renderCustomProductsGrid();
      }
    } catch (e) {
      console.error("Error loading saved products:", e);
    }
  }

  // Load saved cart
  const savedCart = localStorage.getItem("furniture_cart");
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
    } catch (e) {
      cart = [];
    }
  }
}

function saveCartToStorage() {
  localStorage.setItem("furniture_cart", JSON.stringify(cart));
}

function setupEventListeners() {
  // Navigation active state on scroll / click
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function () {
      document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById("mobile-toggle-btn");
  const mainNav = document.getElementById("main-nav");
  if (mobileBtn && mainNav) {
    mobileBtn.addEventListener("click", () => {
      mainNav.classList.toggle("mobile-active");
    });
  }

  // Search input real-time filter
  const searchInput = document.getElementById("product-search-input");
  const searchClearBtn = document.getElementById("search-clear-btn");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.trim().toLowerCase();
      if (query.length > 0) {
        searchClearBtn.style.display = "block";
      } else {
        searchClearBtn.style.display = "none";
      }
      filterProductsBySearch(query);
    });

    searchClearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchClearBtn.style.display = "none";
      filterProductsBySearch("");
    });
  }

  // Category filter buttons
  document.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", function () {
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      this.classList.add("active");
      const category = this.getAttribute("data-category");
      filterProductsByCategory(category);
    });
  });

  // Product Modal Quantity Controls
  const qtyMinusBtn = document.getElementById("qty-minus-btn");
  const qtyPlusBtn = document.getElementById("qty-plus-btn");
  const qtyInput = document.getElementById("modal-qty-input");

  if (qtyMinusBtn && qtyPlusBtn && qtyInput) {
    qtyMinusBtn.addEventListener("click", () => {
      if (currentModalQty > 1) {
        currentModalQty--;
        qtyInput.value = currentModalQty;
        updateModalLiveTotal();
      }
    });

    qtyPlusBtn.addEventListener("click", () => {
      if (currentModalQty < 99) {
        currentModalQty++;
        qtyInput.value = currentModalQty;
        updateModalLiveTotal();
      }
    });
  }

  // Product Modal Action Buttons
  const modalAddToCartBtn = document.getElementById("modal-add-to-cart-btn");
  const modalBuyNowBtn = document.getElementById("modal-buy-now-btn");
  const productModalClose = document.getElementById("product-modal-close");
  const productModalOverlay = document.getElementById("product-modal-overlay");

  if (modalAddToCartBtn) {
    modalAddToCartBtn.addEventListener("click", () => {
      if (currentSelectedProductId) {
        addToCart(currentSelectedProductId, currentModalQty);
        closeProductModal();
      }
    });
  }

  if (modalBuyNowBtn) {
    modalBuyNowBtn.addEventListener("click", () => {
      if (currentSelectedProductId) {
        addToCart(currentSelectedProductId, currentModalQty);
        closeProductModal();
        openCart();
        openCheckoutModal();
      }
    });
  }

  if (productModalClose) {
    productModalClose.addEventListener("click", closeProductModal);
  }

  if (productModalOverlay) {
    productModalOverlay.addEventListener("click", (e) => {
      if (e.target === productModalOverlay) closeProductModal();
    });
  }

  // Add Product Form & Modal triggers
  const openAddProductBtn = document.getElementById("open-add-product-btn");
  const addProductModalClose = document.getElementById("add-product-modal-close");
  const addProductCancelBtn = document.getElementById("add-product-cancel-btn");
  const addProductModalOverlay = document.getElementById("add-product-modal-overlay");
  const addProductForm = document.getElementById("add-product-form");

  if (openAddProductBtn) openAddProductBtn.addEventListener("click", openAddProductModal);
  if (addProductModalClose) addProductModalClose.addEventListener("click", closeAddProductModal);
  if (addProductCancelBtn) addProductCancelBtn.addEventListener("click", closeAddProductModal);
  if (addProductModalOverlay) {
    addProductModalOverlay.addEventListener("click", (e) => {
      if (e.target === addProductModalOverlay) closeAddProductModal();
    });
  }

  // Radio preset switch for custom URL input
  document.querySelectorAll('input[name="image-preset"]').forEach(radio => {
    radio.addEventListener("change", function () {
      const customUrlContainer = document.getElementById("custom-url-container");
      if (this.value === "custom-url") {
        customUrlContainer.style.display = "block";
        document.getElementById("new-prod-img-url").focus();
      } else {
        customUrlContainer.style.display = "none";
      }
    });
  });

  if (addProductForm) {
    addProductForm.addEventListener("submit", handleAddProductSubmit);
  }

  // Cart Drawer triggers
  const cartToggleBtn = document.getElementById("cart-toggle-btn");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartDrawerOverlay = document.getElementById("cart-drawer-overlay");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (cartToggleBtn) cartToggleBtn.addEventListener("click", toggleCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCart);
  if (cartDrawerOverlay) cartDrawerOverlay.addEventListener("click", closeCart);
  if (clearCartBtn) clearCartBtn.addEventListener("click", clearCart);
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length > 0) {
        closeCart();
        openCheckoutModal();
      } else {
        showToast("Your cart is empty!", "info");
      }
    });
  }

  // Promo code
  const applyPromoBtn = document.getElementById("apply-promo-btn");
  if (applyPromoBtn) {
    applyPromoBtn.addEventListener("click", handleApplyPromo);
  }

  // Checkout modal triggers
  const checkoutModalClose = document.getElementById("checkout-modal-close");
  const checkoutCancelBtn = document.getElementById("checkout-cancel-btn");
  const checkoutModalOverlay = document.getElementById("checkout-modal-overlay");
  const checkoutForm = document.getElementById("checkout-form");

  if (checkoutModalClose) checkoutModalClose.addEventListener("click", closeCheckoutModal);
  if (checkoutCancelBtn) {
    checkoutCancelBtn.addEventListener("click", () => {
      closeCheckoutModal();
      openCart();
    });
  }
  if (checkoutModalOverlay) {
    checkoutModalOverlay.addEventListener("click", (e) => {
      if (e.target === checkoutModalOverlay) closeCheckoutModal();
    });
  }
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", handleCheckoutSubmit);
  }

  // Order success close
  const orderSuccessDoneBtn = document.getElementById("order-success-done-btn");
  const orderSuccessOverlay = document.getElementById("order-success-overlay");
  if (orderSuccessDoneBtn) {
    orderSuccessDoneBtn.addEventListener("click", () => {
      orderSuccessOverlay.classList.remove("active");
    });
  }

  // Auth modal
  const loginBtn = document.getElementById("login-btn");
  const signupBtn = document.getElementById("signup-btn");
  const authModalClose = document.getElementById("auth-modal-close");
  const authModalOverlay = document.getElementById("auth-modal-overlay");
  const authLoginTab = document.getElementById("auth-login-tab");
  const authSignupTab = document.getElementById("auth-signup-tab");
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      openAuthModal("login");
    });
  }
  if (signupBtn) {
    signupBtn.addEventListener("click", () => {
      openAuthModal("signup");
    });
  }
  if (authModalClose) authModalClose.addEventListener("click", closeAuthModal);
  if (authModalOverlay) {
    authModalOverlay.addEventListener("click", (e) => {
      if (e.target === authModalOverlay) closeAuthModal();
    });
  }

  if (authLoginTab && authSignupTab) {
    authLoginTab.addEventListener("click", () => {
      authLoginTab.classList.add("active");
      authSignupTab.classList.remove("active");
      loginForm.classList.add("active");
      signupForm.classList.remove("active");
    });

    authSignupTab.addEventListener("click", () => {
      authSignupTab.classList.add("active");
      authLoginTab.classList.remove("active");
      signupForm.classList.add("active");
      loginForm.classList.remove("active");
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      closeAuthModal();
      showToast("Welcome back! You are logged in.", "success");
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      closeAuthModal();
      showToast("Account created successfully! Welcome to Luxury Furniture.", "success");
    });
  }

  // About explore button
  const aboutExploreBtn = document.getElementById("about-explore-btn");
  if (aboutExploreBtn) {
    aboutExploreBtn.addEventListener("click", () => {
      document.getElementById("collections").scrollIntoView({ behavior: "smooth" });
    });
  }
}

/* =========================================================
   PRODUCT DETAILS MODAL FUNCTIONS
   ========================================================= */
window.openProductModal = function (productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  currentSelectedProductId = productId;
  currentModalQty = 1;

  document.getElementById("modal-product-img").src = prod.image;
  document.getElementById("modal-product-img").alt = prod.title;
  document.getElementById("modal-product-title").textContent = prod.title;
  document.getElementById("modal-product-category").textContent = prod.category;
  document.getElementById("modal-product-price").textContent = `$${prod.price.toFixed(2)}`;
  
  const oldPriceEl = document.getElementById("modal-old-price");
  if (prod.oldPrice && prod.oldPrice > prod.price) {
    oldPriceEl.textContent = `$${prod.oldPrice.toFixed(2)}`;
    oldPriceEl.style.display = "inline";
  } else {
    oldPriceEl.style.display = "none";
  }

  document.getElementById("modal-delivery-charge").textContent = prod.deliveryCharge === 0 ? "FREE" : `$${prod.deliveryCharge.toFixed(2)}`;
  document.getElementById("modal-delivery-time").textContent = prod.deliveryTime || "3 Business Days";
  document.getElementById("modal-product-desc").textContent = prod.description;
  document.getElementById("modal-spec-material").textContent = prod.material || "Premium Hardwood & Fabric";
  document.getElementById("modal-spec-dims").textContent = prod.dimensions || 'Standard Luxury Specs';
  document.getElementById("modal-badge-tag").textContent = prod.badge || "Featured";

  const qtyInput = document.getElementById("modal-qty-input");
  if (qtyInput) qtyInput.value = 1;

  updateModalLiveTotal();

  const overlay = document.getElementById("product-modal-overlay");
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
};

function closeProductModal() {
  const overlay = document.getElementById("product-modal-overlay");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

function updateModalLiveTotal() {
  const prod = products.find(p => p.id === currentSelectedProductId);
  if (!prod) return;

  const total = (prod.price * currentModalQty) + prod.deliveryCharge;
  document.getElementById("modal-total-calc").textContent = `$${total.toFixed(2)}`;
}

/* =========================================================
   ADD PRODUCT MODAL FUNCTIONS
   ========================================================= */
function openAddProductModal() {
  document.getElementById("add-product-modal-overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeAddProductModal() {
  document.getElementById("add-product-modal-overlay").classList.remove("active");
  document.body.style.overflow = "";
  document.getElementById("add-product-form").reset();
  document.getElementById("custom-url-container").style.display = "none";
}

function handleAddProductSubmit(e) {
  e.preventDefault();

  const name = document.getElementById("new-prod-name").value.trim();
  const category = document.getElementById("new-prod-category").value;
  const price = parseFloat(document.getElementById("new-prod-price").value) || 0;
  const deliveryCharge = parseFloat(document.getElementById("new-prod-delivery").value) || 0;
  const deliveryDays = document.getElementById("new-prod-days").value.trim() || "3 Business Days";
  const material = document.getElementById("new-prod-material").value.trim() || "Handcrafted Sustainable Timber";
  const dims = document.getElementById("new-prod-dims").value.trim() || 'Custom Architectural Dimensions';
  const desc = document.getElementById("new-prod-desc").value.trim() || "Artisanal luxury piece designed with exceptional durability and ergonomic elegance.";

  // Determine image source
  let selectedImg = "";
  const selectedPreset = document.querySelector('input[name="image-preset"]:checked').value;
  if (selectedPreset === "custom-url") {
    const customUrl = document.getElementById("new-prod-img-url").value.trim();
    selectedImg = customUrl || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80";
  } else {
    selectedImg = presetImages[selectedPreset] || presetImages["preset-1"];
  }

  const newProduct = {
    id: `prod-custom-${Date.now()}`,
    title: name,
    category: category,
    price: price,
    oldPrice: Number((price * 1.25).toFixed(2)),
    deliveryCharge: deliveryCharge,
    deliveryTime: deliveryDays,
    image: selectedImg,
    rating: 5.0,
    reviews: 1,
    badge: "New Arrival",
    material: material,
    dimensions: dims,
    inStock: true,
    description: desc,
    isCustom: true
  };

  // Add to in-memory list
  products.unshift(newProduct);

  // Save custom products in localStorage
  const existingCustom = JSON.parse(localStorage.getItem("custom_furniture_products") || "[]");
  existingCustom.unshift(newProduct);
  localStorage.setItem("custom_furniture_products", JSON.stringify(existingCustom));

  closeAddProductModal();
  renderCustomProductsGrid();
  showToast(`"${name}" was published to your collection!`, "success");

  // Scroll to custom section
  const customSection = document.getElementById("custom-products-wrapper");
  if (customSection) {
    customSection.style.display = "block";
    customSection.scrollIntoView({ behavior: "smooth" });
  }
}

function renderCustomProductsGrid() {
  const customGrid = document.getElementById("custom-grid");
  const customSection = document.getElementById("custom-products-wrapper");
  const customItems = products.filter(p => p.isCustom);

  if (!customGrid) return;

  if (customItems.length === 0) {
    if (customSection) customSection.style.display = "none";
    return;
  }

  if (customSection) customSection.style.display = "block";
  customGrid.innerHTML = "";

  customItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "collection-card card-mini";
    card.setAttribute("data-id", item.id);
    card.setAttribute("data-category", item.category);

    card.innerHTML = `
      <div class="card-mini-visual">
        <img src="${item.image}" alt="${item.title}" class="card-img" onerror="this.src='assets/hero_couch.jpg'">
      </div>
      <div class="card-mini-footer">
        <h3 class="card-mini-title">${item.title}</h3>
        <div class="card-mini-pricing">
          <span class="price-val">$${item.price.toFixed(2)}</span>
          <span class="delivery-val">${item.deliveryCharge === 0 ? 'Free Del.' : `+$${item.deliveryCharge.toFixed(2)} Del.`}</span>
        </div>
        <button class="btn btn-white-pill explore-btn" onclick="openProductModal('${item.id}')">
          <span>Explore more</span>
          <i class="fa-solid fa-angles-right"></i>
        </button>
      </div>
    `;
    customGrid.appendChild(card);
  });
}

/* =========================================================
   CART & CHECKOUT LOGIC
   ========================================================= */
function addToCart(productId, quantity = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = cart.findIndex(item => item.productId === productId);
  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      productId: productId,
      quantity: quantity
    });
  }

  saveCartToStorage();
  updateCartUI();
  showToast(`Added ${quantity}x "${product.title}" to your shopping bag!`, "success");
}

function updateCartItemQty(productId, delta) {
  const itemIndex = cart.findIndex(i => i.productId === productId);
  if (itemIndex === -1) return;

  cart[itemIndex].quantity += delta;
  if (cart[itemIndex].quantity <= 0) {
    cart.splice(itemIndex, 1);
  }

  saveCartToStorage();
  updateCartUI();
}

function removeCartItem(productId) {
  const product = products.find(p => p.id === productId);
  cart = cart.filter(i => i.productId !== productId);
  saveCartToStorage();
  updateCartUI();
  if (product) {
    showToast(`Removed "${product.title}" from bag.`, "info");
  }
}

function clearCart() {
  if (cart.length === 0) return;
  cart = [];
  appliedDiscount = 0;
  saveCartToStorage();
  updateCartUI();
  showToast("Your shopping bag has been cleared.", "info");
}

function updateCartUI() {
  const badge = document.getElementById("cart-badge-count");
  const headerCount = document.getElementById("cart-header-count");
  const emptyState = document.getElementById("cart-empty-state");
  const itemsContainer = document.getElementById("cart-items-container");
  const footer = document.getElementById("cart-drawer-footer");

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (badge) badge.textContent = totalItemsCount;
  if (headerCount) headerCount.textContent = `${totalItemsCount} ${totalItemsCount === 1 ? 'item' : 'items'}`;

  if (cart.length === 0) {
    if (emptyState) emptyState.style.display = "flex";
    if (itemsContainer) itemsContainer.style.display = "none";
    if (footer) footer.style.display = "none";
    return;
  }

  if (emptyState) emptyState.style.display = "none";
  if (itemsContainer) itemsContainer.style.display = "flex";
  if (footer) footer.style.display = "block";

  // Calculate Subtotal and Delivery Total
  let subtotal = 0;
  let deliveryTotal = 0;

  itemsContainer.innerHTML = "";

  cart.forEach(cartItem => {
    const prod = products.find(p => p.id === cartItem.productId);
    if (!prod) return;

    const itemSubtotal = prod.price * cartItem.quantity;
    const itemDelivery = prod.deliveryCharge * cartItem.quantity;

    subtotal += itemSubtotal;
    deliveryTotal += itemDelivery;

    const card = document.createElement("div");
    card.className = "cart-item-card";
    card.innerHTML = `
      <img src="${prod.image}" alt="${prod.title}" class="cart-item-img" onerror="this.src='assets/hero_couch.jpg'">
      <div class="cart-item-info">
        <h4>${prod.title}</h4>
        <div class="cart-item-meta">
          <span class="cart-item-price">$${prod.price.toFixed(2)} each</span>
          <span class="cart-item-del-badge">
            <i class="fa-solid fa-truck-fast"></i> Del: ${prod.deliveryCharge === 0 ? 'FREE' : `$${(prod.deliveryCharge * cartItem.quantity).toFixed(2)}`}
          </span>
        </div>
      </div>
      <div class="cart-item-controls">
        <div class="cart-qty-toggle">
          <button type="button" class="cart-qty-btn" onclick="updateCartItemQty('${prod.id}', -1)" aria-label="Decrease">-</button>
          <span class="cart-qty-num">${cartItem.quantity}</span>
          <button type="button" class="cart-qty-btn" onclick="updateCartItemQty('${prod.id}', 1)" aria-label="Increase">+</button>
        </div>
        <button type="button" class="cart-item-remove" onclick="removeCartItem('${prod.id}')" aria-label="Remove item">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </div>
    `;
    itemsContainer.appendChild(card);
  });

  // Calculate final numbers
  const discountAmount = subtotal * appliedDiscount;
  const grandTotal = subtotal + deliveryTotal - discountAmount;

  document.getElementById("cart-subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("cart-delivery-total").textContent = `$${deliveryTotal.toFixed(2)}`;
  
  const discountRow = document.getElementById("discount-row");
  const discountTotalEl = document.getElementById("cart-discount-total");
  if (appliedDiscount > 0) {
    discountRow.style.display = "flex";
    discountTotalEl.textContent = `-$${discountAmount.toFixed(2)}`;
  } else {
    discountRow.style.display = "none";
  }

  document.getElementById("cart-grand-total").textContent = `$${grandTotal.toFixed(2)}`;
}

function handleApplyPromo() {
  const promoInput = document.getElementById("cart-promo-input");
  const feedback = document.getElementById("promo-feedback");
  const code = promoInput.value.trim().toUpperCase();

  if (code === "LUXURY10" || code === "FURNITURE10") {
    appliedDiscount = 0.10;
    feedback.className = "promo-feedback success";
    feedback.textContent = "✓ 10% Luxury Promo Discount applied!";
    updateCartUI();
    showToast("Promo Code Applied: 10% Discount!", "success");
  } else if (code === "") {
    feedback.className = "promo-feedback error";
    feedback.textContent = "Please enter a valid code.";
  } else {
    feedback.className = "promo-feedback error";
    feedback.textContent = "Invalid code. Try using LUXURY10";
  }
}

function toggleCart() {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-drawer-overlay");
  const isOpen = drawer.classList.contains("active");

  if (isOpen) {
    closeCart();
  } else {
    openCart();
  }
}

function openCart() {
  document.getElementById("cart-drawer").classList.add("active");
  document.getElementById("cart-drawer-overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cart-drawer").classList.remove("active");
  document.getElementById("cart-drawer-overlay").classList.remove("active");
  document.body.style.overflow = "";
}

/* =========================================================
   CHECKOUT SIMULATION
   ========================================================= */
function openCheckoutModal() {
  if (cart.length === 0) return;

  let subtotal = 0;
  let deliveryTotal = 0;
  cart.forEach(item => {
    const prod = products.find(p => p.id === item.productId);
    if (prod) {
      subtotal += prod.price * item.quantity;
      deliveryTotal += prod.deliveryCharge * item.quantity;
    }
  });

  const grandTotal = subtotal + deliveryTotal - (subtotal * appliedDiscount);
  document.getElementById("checkout-final-amount").textContent = `$${grandTotal.toFixed(2)}`;

  document.getElementById("checkout-modal-overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal-overlay").classList.remove("active");
  document.body.style.overflow = "";
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  const refCode = `#FURN-${Math.floor(10000 + Math.random() * 90000)}`;
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);

  let subtotal = 0;
  let deliveryTotal = 0;
  cart.forEach(item => {
    const prod = products.find(p => p.id === item.productId);
    if (prod) {
      subtotal += prod.price * item.quantity;
      deliveryTotal += prod.deliveryCharge * item.quantity;
    }
  });
  const grandTotal = subtotal + deliveryTotal - (subtotal * appliedDiscount);

  // Set order receipt modal values
  document.getElementById("order-ref-code").textContent = refCode;
  document.getElementById("receipt-items-count").textContent = `${totalItems} items`;
  document.getElementById("receipt-delivery").textContent = `$${deliveryTotal.toFixed(2)}`;
  document.getElementById("receipt-total").textContent = `$${grandTotal.toFixed(2)}`;

  closeCheckoutModal();
  clearCart();

  // Show Order success modal
  document.getElementById("order-success-overlay").classList.add("active");
}

/* =========================================================
   AUTH MODAL FUNCTIONS
   ========================================================= */
function openAuthModal(mode = "login") {
  const overlay = document.getElementById("auth-modal-overlay");
  const loginTab = document.getElementById("auth-login-tab");
  const signupTab = document.getElementById("auth-signup-tab");
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  if (mode === "login") {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
  } else {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
  }

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeAuthModal() {
  document.getElementById("auth-modal-overlay").classList.remove("active");
  document.body.style.overflow = "";
}

/* =========================================================
   SEARCH & CATEGORY FILTERING
   ========================================================= */
function filterProductsBySearch(query) {
  const cards = document.querySelectorAll(".collection-card");
  cards.forEach(card => {
    const prodId = card.getAttribute("data-id");
    const prod = products.find(p => p.id === prodId);
    if (!prod) return;

    const matches = prod.title.toLowerCase().includes(query) ||
                    prod.category.toLowerCase().includes(query) ||
                    prod.description.toLowerCase().includes(query);

    card.style.display = matches ? "flex" : "none";
  });
}

function filterProductsByCategory(category) {
  const cards = document.querySelectorAll(".collection-card");
  cards.forEach(card => {
    const cardCat = card.getAttribute("data-category");
    if (category === "all") {
      card.style.display = "flex";
    } else if (category === "custom") {
      const isCustomCard = card.closest("#custom-products-wrapper") !== null;
      card.style.display = isCustomCard ? "flex" : "none";
    } else {
      card.style.display = (cardCat === category) ? "flex" : "none";
    }
  });
}

/* =========================================================
   TOAST NOTIFICATION HELPER
   ========================================================= */
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
  
  const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';

  toast.innerHTML = `
    <div class="toast-icon"><i class="fa-solid ${icon}"></i></div>
    <div class="toast-content">
      <h5>${type === 'success' ? 'Success' : 'Notice'}</h5>
      <p>${message}</p>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

