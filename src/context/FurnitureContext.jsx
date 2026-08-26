import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialProducts } from '../data/products';
import { api } from '../services/api';

const FurnitureContext = createContext();

export const useFurniture = () => useContext(FurnitureContext);

export const FurnitureProvider = ({ children }) => {
  // Navigation / Page Routing State
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'product-detail'
  const [activeProductId, setActiveProductId] = useState(null);

  // Products Catalog State
  const [products, setProducts] = useState(() => {
    const savedCustom = localStorage.getItem('custom_furniture_products');
    if (savedCustom) {
      try {
        const parsed = JSON.parse(savedCustom);
        return [...initialProducts, ...parsed];
      } catch (e) {
        return initialProducts;
      }
    }
    return initialProducts;
  });

  // Fetch live products from backend on mount
  useEffect(() => {
    const loadBackendProducts = async () => {
      const liveData = await api.getProducts();
      if (liveData && liveData.length > 0) {
        setProducts(liveData);
      }
    };
    loadBackendProducts();
  }, []);

  // Cart State
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('furniture_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [appliedDiscount, setAppliedDiscount] = useState(0);

  // Modals State
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'

  // Search & Category Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Save cart changes
  useEffect(() => {
    localStorage.setItem('furniture_cart', JSON.stringify(cart));
  }, [cart]);

  // Navigation handlers
  const navigateToProduct = (id) => {
    setActiveProductId(id);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toast Helper
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Add Custom Product
  const addProduct = async (newProd) => {
    const productItem = {
      ...newProd,
      id: `prod-custom-${Date.now()}`,
      oldPrice: Number((newProd.price * 1.25).toFixed(2)),
      rating: 5.0,
      reviews: 1,
      badge: 'New Arrival',
      isCustom: true,
      inStock: true
    };

    setProducts((prev) => [productItem, ...prev]);

    // Save to localStorage as backup
    const savedCustom = JSON.parse(localStorage.getItem('custom_furniture_products') || '[]');
    savedCustom.unshift(productItem);
    localStorage.setItem('custom_furniture_products', JSON.stringify(savedCustom));

    // Save to MongoDB via Backend API
    api.createProduct(productItem).catch(() => {});

    showToast(`"${productItem.title}" was successfully published!`, 'success');
  };

  // Cart Functions
  const addToCart = (productId, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, quantity }];
    });

    showToast(`Added ${quantity}x "${product.title}" to bag!`, 'success');
  };

  const updateCartItemQty = (productId, delta) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.productId === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const removeCartItem = (productId) => {
    const product = products.find((p) => p.id === productId);
    setCart((prev) => prev.filter((i) => i.productId !== productId));
    if (product) {
      showToast(`Removed "${product.title}" from bag.`, 'info');
    }
  };

  const clearCart = () => {
    setCart([]);
    setAppliedDiscount(0);
    showToast('Your shopping bag has been cleared.', 'info');
  };

  const applyPromoCode = (code) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'LUXURY10' || clean === 'FURNITURE10') {
      setAppliedDiscount(0.10);
      showToast('10% Luxury Promo Discount applied!', 'success');
      return { success: true, message: '✓ 10% Luxury Promo Discount applied!' };
    }
    if (!clean) {
      return { success: false, message: 'Please enter a promo code.' };
    }
    return { success: false, message: 'Invalid promo code. Try LUXURY10' };
  };

  // Cart Calculations
  let subtotal = 0;
  let deliveryTotal = 0;
  let totalItemsCount = 0;

  cart.forEach((item) => {
    const prod = products.find((p) => p.id === item.productId);
    if (prod) {
      subtotal += prod.price * item.quantity;
      deliveryTotal += prod.deliveryCharge * item.quantity;
      totalItemsCount += item.quantity;
    }
  });

  const discountAmount = subtotal * appliedDiscount;
  const grandTotal = subtotal + deliveryTotal - discountAmount;

  // Modals Controls
  const openProductModal = (id) => setSelectedProductId(id);
  const closeProductModal = () => setSelectedProductId(null);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const openAddProductModal = () => setIsAddProductOpen(true);
  const closeAddProductModal = () => setIsAddProductOpen(false);

  const openCheckoutModal = () => setIsCheckoutOpen(true);
  const closeCheckoutModal = () => setIsCheckoutOpen(false);

  const completeOrder = async (receiptData) => {
    setOrderReceipt(receiptData);
    setIsCheckoutOpen(false);
    clearCart();
    setIsOrderSuccessOpen(true);

    // Save order to MongoDB
    api.submitOrder(receiptData).catch((err) => {
      console.warn('Order could not be saved to backend:', err);
    });
  };

  const closeOrderSuccessModal = () => setIsOrderSuccessOpen(false);

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };
  const closeAuthModal = () => setIsAuthOpen(false);

  return (
    <FurnitureContext.Provider
      value={{
        currentView,
        activeProductId,
        navigateToProduct,
        navigateToHome,
        products,
        addProduct,
        cart,
        addToCart,
        updateCartItemQty,
        removeCartItem,
        clearCart,
        appliedDiscount,
        applyPromoCode,
        subtotal,
        deliveryTotal,
        discountAmount,
        grandTotal,
        totalItemsCount,
        selectedProduct: products.find((p) => p.id === selectedProductId),
        openProductModal,
        closeProductModal,
        isCartOpen,
        openCart,
        closeCart,
        toggleCart,
        isAddProductOpen,
        openAddProductModal,
        closeAddProductModal,
        isCheckoutOpen,
        openCheckoutModal,
        closeCheckoutModal,
        isOrderSuccessOpen,
        orderReceipt,
        completeOrder,
        closeOrderSuccessModal,
        isAuthOpen,
        authMode,
        setAuthMode,
        openAuthModal,
        closeAuthModal,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        toasts,
        showToast
      }}
    >
      {children}
    </FurnitureContext.Provider>
  );
};
