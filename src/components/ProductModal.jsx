import React, { useState, useEffect } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { X, Star, Truck, Clock, Shield, RotateCcw, Award, Check, ShoppingCart, Zap } from 'lucide-react';

export const ProductModal = () => {
  const { selectedProduct, closeProductModal, addToCart, openCart, openCheckoutModal } = useFurniture();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  const totalCalculated = (selectedProduct.price * qty) + selectedProduct.deliveryCharge;

  const handleAddToCart = () => {
    addToCart(selectedProduct.id, qty);
    closeProductModal();
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct.id, qty);
    closeProductModal();
    openCart();
    openCheckoutModal();
  };

  return (
    <div className="modal-overlay active" onClick={closeProductModal}>
      <div 
        className="modal-card product-detail-modal" 
        onClick={(e) => e.stopPropagation()}
        role="dialog" 
        aria-modal="true"
      >
        <button 
          type="button" 
          className="modal-close-btn" 
          onClick={closeProductModal} 
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="product-modal-body">
          {/* Modal Left Column: Image & Perks */}
          <div className="modal-img-column">
            <div className="modal-main-img-container">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.title} 
                className="modal-main-img" 
                onError={(e) => { e.target.src = '/assets/hero_couch.jpg'; }}
              />
              <span className="modal-discount-tag">{selectedProduct.badge || 'Popular'}</span>
            </div>
            <div className="modal-perks">
              <div className="perk-item"><Shield size={16} /> 10-Yr Warranty</div>
              <div className="perk-item"><RotateCcw size={16} /> 30-Day Returns</div>
              <div className="perk-item"><Award size={16} /> Certified Wood</div>
            </div>
          </div>

          {/* Modal Right Column: Details & Pricing */}
          <div className="modal-info-column">
            <div className="modal-category-tag">{selectedProduct.category}</div>
            <h2 className="modal-product-title">{selectedProduct.title}</h2>

            <div className="modal-ratings-row">
              <div className="stars" style={{ display: 'flex', gap: 2, color: '#FFA41C' }}>
                <Star size={16} fill="#FFA41C" />
                <Star size={16} fill="#FFA41C" />
                <Star size={16} fill="#FFA41C" />
                <Star size={16} fill="#FFA41C" />
                <Star size={16} fill="#FFA41C" />
              </div>
              <span className="rating-score">{selectedProduct.rating || 4.9}</span>
              <span className="rating-count">({selectedProduct.reviews?.toLocaleString() || 1328} verified reviews)</span>
            </div>

            {/* Pricing Box */}
            <div className="modal-pricing-box">
              <div className="price-row">
                <span className="price-label">Product Price:</span>
                <div className="price-figures">
                  <span className="current-price">${selectedProduct.price.toFixed(2)}</span>
                  {selectedProduct.oldPrice && (
                    <span className="old-price">${selectedProduct.oldPrice.toFixed(2)}</span>
                  )}
                </div>
              </div>

              <div className="delivery-charge-row">
                <span className="delivery-label">
                  <Truck size={16} /> Delivery Charge:
                </span>
                <span className="delivery-amount">
                  {selectedProduct.deliveryCharge === 0 ? 'FREE' : `$${selectedProduct.deliveryCharge.toFixed(2)}`}
                </span>
              </div>

              <div className="delivery-time-row">
                <span className="time-label"><Clock size={14} style={{ display: 'inline', marginRight: 4 }} /> Estimated Delivery:</span>
                <span className="time-val">{selectedProduct.deliveryTime || '3 Business Days'}</span>
              </div>
            </div>

            {/* Description */}
            <div className="modal-description-section">
              <h4>Description</h4>
              <p>{selectedProduct.description}</p>
            </div>

            {/* Specifications */}
            <div className="modal-specs-grid">
              <div className="spec-item">
                <span className="spec-name">Material:</span>
                <span className="spec-value">{selectedProduct.material || 'Solid Teak & Premium Upholstery'}</span>
              </div>
              <div className="spec-item">
                <span className="spec-name">Dimensions:</span>
                <span className="spec-value">{selectedProduct.dimensions || '32"W x 34"D x 30"H'}</span>
              </div>
              <div className="spec-item">
                <span className="spec-name">Availability:</span>
                <span className="spec-value in-stock">
                  <Check size={14} style={{ display: 'inline', marginRight: 4 }} /> In Stock (Fast Dispatch)
                </span>
              </div>
            </div>

            {/* Quantity Stepper & Subtotal */}
            <div className="modal-actions-wrapper">
              <div className="quantity-controller">
                <label>Quantity:</label>
                <div className="qty-btn-group">
                  <button 
                    type="button" 
                    className="qty-btn" 
                    onClick={() => setQty(Math.max(1, qty - 1))}
                  >
                    -
                  </button>
                  <input type="number" value={qty} readOnly />
                  <button 
                    type="button" 
                    className="qty-btn" 
                    onClick={() => setQty(qty + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="modal-live-total">
                <span className="total-label">Subtotal + Delivery:</span>
                <span className="total-amount">${totalCalculated.toFixed(2)}</span>
              </div>
            </div>

            {/* Purchase Action Buttons */}
            <div className="modal-buttons-row">
              <button 
                type="button" 
                className="btn btn-primary btn-large" 
                onClick={handleAddToCart}
              >
                <ShoppingCart size={18} />
                <span>Add to Cart</span>
              </button>
              <button 
                type="button" 
                className="btn btn-secondary-dark btn-large" 
                onClick={handleBuyNow}
              >
                <Zap size={18} />
                <span>Order Now</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

