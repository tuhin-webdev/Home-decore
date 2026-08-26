import React from 'react';
import { Package, CreditCard, Headphones } from 'lucide-react';

export const PerksBar = () => {
  return (
    <section className="perks-bar-section">
      <div className="perks-container">
        
        <div className="perk-box">
          <div className="perk-icon-circle">
            <Package size={24} />
          </div>
          <div className="perk-content">
            <h4>Free Shipping</h4>
            <p>Free shipping for order above $150</p>
          </div>
        </div>

        <div className="perk-box">
          <div className="perk-icon-circle">
            <CreditCard size={24} />
          </div>
          <div className="perk-content">
            <h4>Flexible Payment</h4>
            <p>Multiple secure payment options</p>
          </div>
        </div>

        <div className="perk-box">
          <div className="perk-icon-circle">
            <Headphones size={24} />
          </div>
          <div className="perk-content">
            <h4>24*7 Support</h4>
            <p>We support online all days</p>
          </div>
        </div>

      </div>
    </section>
  );
};

