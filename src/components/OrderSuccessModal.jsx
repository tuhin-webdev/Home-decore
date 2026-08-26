import React from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { Check } from 'lucide-react';

export const OrderSuccessModal = () => {
  const { isOrderSuccessOpen, orderReceipt, closeOrderSuccessModal } = useFurniture();

  if (!isOrderSuccessOpen || !orderReceipt) return null;

  return (
    <div className="modal-overlay active" onClick={closeOrderSuccessModal}>
      <div 
        className="modal-card order-success-modal" 
        onClick={(e) => e.stopPropagation()}
        role="dialog" 
        aria-modal="true"
      >
        <div className="success-icon-badge">
          <Check size={36} color="#0F5132" />
        </div>
        <h2>Order Placed Successfully!</h2>
        <p className="order-number-text">Order Ref: <strong>{orderReceipt.refCode}</strong></p>
        <p className="order-success-desc">
          Thank you for choosing luxury. Your furniture pieces are being prepared for dispatch with express white-glove 3-day delivery.
        </p>

        <div className="order-receipt-box">
          <div className="receipt-line">
            <span>Items Ordered:</span>
            <span>{orderReceipt.totalItems} items</span>
          </div>
          <div className="receipt-line">
            <span>Delivery Charge:</span>
            <span>${orderReceipt.deliveryTotal.toFixed(2)}</span>
          </div>
          <div className="receipt-line receipt-total">
            <strong>Total Paid:</strong>
            <strong>${orderReceipt.grandTotal.toFixed(2)}</strong>
          </div>
        </div>

        <button 
          type="button" 
          className="btn btn-primary btn-large btn-full-width" 
          onClick={closeOrderSuccessModal}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

