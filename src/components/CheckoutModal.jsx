import React, { useState } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { X, CreditCard, ShieldCheck, Truck } from 'lucide-react';

export const CheckoutModal = () => {
  const { isCheckoutOpen, closeCheckoutModal, openCart, grandTotal, totalItemsCount, deliveryTotal, completeOrder } = useFurniture();

  const [form, setForm] = useState({
    name: 'Johnathan Doe',
    phone: '(318) 555-0199',
    address: '800 Winward Drive, Suite A',
    city: 'Covington',
    zip: '70433',
    payMethod: 'card'
  });

  if (!isCheckoutOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const refCode = `#FURN-${Math.floor(10000 + Math.random() * 90000)}`;
    completeOrder({
      refCode,
      totalItems: totalItemsCount,
      deliveryTotal,
      grandTotal,
      shippingInfo: form
    });
  };

  return (
    <div className="modal-overlay active" onClick={closeCheckoutModal}>
      <div 
        className="modal-card checkout-modal" 
        onClick={(e) => e.stopPropagation()}
        role="dialog" 
        aria-modal="true"
      >
        <button 
          type="button" 
          className="modal-close-btn" 
          onClick={closeCheckoutModal} 
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="checkout-modal-header">
          <CreditCard size={28} color="#FF5400" />
          <div>
            <h3>Secure Checkout</h3>
            <p>Complete your shipping and delivery details.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="checkout-sections">
            
            {/* Section 1: Shipping */}
            <div className="checkout-section-box">
              <h4>1. Shipping & Delivery Address</h4>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={form.name} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={form.phone} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="address">Street Address *</label>
                  <input 
                    type="text" 
                    id="address" 
                    name="address" 
                    value={form.address} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="city">City *</label>
                  <input 
                    type="text" 
                    id="city" 
                    name="city" 
                    value={form.city} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="zip">Zip / Postal Code *</label>
                  <input 
                    type="text" 
                    id="zip" 
                    name="zip" 
                    value={form.zip} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Payment Method */}
            <div className="checkout-section-box">
              <h4>2. Payment Method</h4>
              <div className="payment-options">
                <label className="pay-option">
                  <input 
                    type="radio" 
                    name="payMethod" 
                    value="card" 
                    checked={form.payMethod === 'card'} 
                    onChange={handleChange} 
                  />
                  <span>Credit / Debit Card</span>
                </label>
                <label className="pay-option">
                  <input 
                    type="radio" 
                    name="payMethod" 
                    value="applepay" 
                    checked={form.payMethod === 'applepay'} 
                    onChange={handleChange} 
                  />
                  <span>Apple Pay</span>
                </label>
                <label className="pay-option">
                  <input 
                    type="radio" 
                    name="payMethod" 
                    value="cod" 
                    checked={form.payMethod === 'cod'} 
                    onChange={handleChange} 
                  />
                  <span><Truck size={14} style={{ display: 'inline', marginRight: 4 }} /> Cash on Delivery</span>
                </label>
              </div>
            </div>

            {/* Summary Pill */}
            <div className="checkout-summary-pill">
              <span>Amount to Pay (including delivery):</span>
              <strong>${grandTotal.toFixed(2)}</strong>
            </div>

          </div>

          <div className="form-footer">
            <button 
              type="button" 
              className="btn btn-outline" 
              onClick={() => {
                closeCheckoutModal();
                openCart();
              }}
            >
              Back to Bag
            </button>
            <button type="submit" className="btn btn-primary btn-large">
              <ShieldCheck size={18} />
              <span>Confirm & Place Order</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

