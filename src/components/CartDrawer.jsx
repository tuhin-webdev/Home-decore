import React, { useState } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { ShoppingBag, X, ShoppingCart, Truck, Trash2, Lock } from 'lucide-react';

export const CartDrawer = () => {
  const {
    products,
    cart,
    isCartOpen,
    closeCart,
    updateCartItemQty,
    removeCartItem,
    clearCart,
    subtotal,
    deliveryTotal,
    appliedDiscount,
    discountAmount,
    grandTotal,
    totalItemsCount,
    applyPromoCode,
    openCheckoutModal
  } = useFurniture();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState(null);

  if (!isCartOpen) return null;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoMessage(res);
  };

  const handleProceedCheckout = () => {
    if (cart.length === 0) return;
    closeCart();
    openCheckoutModal();
  };

  return (
    <>
      <div className="cart-drawer-overlay active" onClick={closeCart}></div>

      <aside className="cart-drawer active" role="dialog" aria-modal="true">
        {/* Drawer Header */}
        <div className="cart-drawer-header">
          <div className="cart-header-title">
            <ShoppingBag size={20} />
            <h3>Your Shopping Bag</h3>
            <span className="cart-header-count">{totalItemsCount} items</span>
          </div>
          <button 
            type="button" 
            className="cart-close-btn" 
            onClick={closeCart} 
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        {/* Empty State */}
        {cart.length === 0 ? (
          <div className="cart-empty-state">
            <div className="empty-icon">
              <ShoppingCart size={36} />
            </div>
            <h4>Your bag is currently empty</h4>
            <p>Browse our collections and pick luxury furniture to add to your order.</p>
            <button 
              type="button" 
              className="btn btn-primary" 
              onClick={() => {
                closeCart();
                document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Collections
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="cart-items-container">
              {cart.map((item) => {
                const prod = products.find((p) => p.id === item.productId);
                if (!prod) return null;

                return (
                  <div key={item.productId} className="cart-item-card">
                    <img 
                      src={prod.image} 
                      alt={prod.title} 
                      className="cart-item-img" 
                      onError={(e) => { e.target.src = '/assets/hero_couch.jpg'; }}
                    />
                    <div className="cart-item-info">
                      <h4>{prod.title}</h4>
                      <div className="cart-item-meta">
                        <span className="cart-item-price">${prod.price.toFixed(2)} each</span>
                        <span className="cart-item-del-badge">
                          <Truck size={12} style={{ display: 'inline', marginRight: 3 }} />
                          Del: {prod.deliveryCharge === 0 ? 'FREE' : `$${(prod.deliveryCharge * item.quantity).toFixed(2)}`}
                        </span>
                      </div>
                    </div>
                    <div className="cart-item-controls">
                      <div className="cart-qty-toggle">
                        <button 
                          type="button" 
                          className="cart-qty-btn" 
                          onClick={() => updateCartItemQty(prod.id, -1)}
                        >
                          -
                        </button>
                        <span className="cart-qty-num">{item.quantity}</span>
                        <button 
                          type="button" 
                          className="cart-qty-btn" 
                          onClick={() => updateCartItemQty(prod.id, 1)}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        type="button" 
                        className="cart-item-remove" 
                        onClick={() => removeCartItem(prod.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cart Summary & Actions */}
            <div className="cart-drawer-footer">
              
              {/* Promo Form */}
              <form onSubmit={handleApplyPromo} className="promo-box">
                <input 
                  type="text" 
                  placeholder="Promo code (Try: LUXURY10)" 
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <button type="submit" className="btn btn-outline-small">Apply</button>
              </form>
              {promoMessage && (
                <div className={`promo-feedback ${promoMessage.success ? 'success' : 'error'}`}>
                  {promoMessage.message}
                </div>
              )}

              {/* Calculations Breakdown */}
              <div className="cart-summary-calculations">
                <div className="summary-line">
                  <span>Items Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-line">
                  <span>Total Delivery Charges:</span>
                  <span>${deliveryTotal.toFixed(2)}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="summary-line discount-line">
                    <span>Discount (10% OFF):</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="summary-divider"></div>
                <div className="summary-line total-line">
                  <strong>Grand Total:</strong>
                  <strong>${grandTotal.toFixed(2)}</strong>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="cart-action-buttons">
                <button 
                  type="button" 
                  className="btn btn-primary btn-large btn-full-width" 
                  onClick={handleProceedCheckout}
                >
                  <Lock size={18} />
                  <span>Proceed to Checkout</span>
                </button>
                <button 
                  type="button" 
                  className="btn btn-clear-cart" 
                  onClick={clearCart}
                >
                  <Trash2 size={15} /> Clear Bag
                </button>
              </div>

            </div>
          </>
        )}
      </aside>
    </>
  );
};

