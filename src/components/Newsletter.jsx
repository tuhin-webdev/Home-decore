import React, { useState } from 'react';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';
import { useFurniture } from '../context/FurnitureContext';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { showToast } = useFurniture();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setIsSubscribed(true);
    showToast('🎉 Thank you for subscribing! 20% discount code sent to your email.', 'success');
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-card-container">
        
        <span className="sub-tag-green">— Our Newsletter</span>
        <h2 className="newsletter-title">
          Subscribe to Our Newsletter to Get<br />
          <span className="highlight-green">Updates to Our Latest Collection</span>
        </h2>
        <p className="newsletter-subtitle">
          Get 20% off on your first order just by subscribing to our newsletter
        </p>

        {isSubscribed ? (
          <div className="subscribed-success-pill">
            <CheckCircle size={20} color="#2B8A3E" />
            <span>You're subscribed! Use promo code <strong>WELCOME20</strong> for 20% off.</span>
          </div>
        ) : (
          <form className="newsletter-form-pill" onSubmit={handleSubscribe}>
            <div className="email-input-wrapper">
              <Mail size={18} className="mail-icon" />
              <input
                type="email"
                placeholder="Enter Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-newsletter-submit">
              Subscribe
            </button>
          </form>
        )}

      </div>
    </section>
  );
};

