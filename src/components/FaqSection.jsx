import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(1); // Default open to question 2 as in Image 4

  const faqs = [
    {
      q: 'What types of furniture do you offer?',
      a: 'We offer handcrafted solid hardwood sofas, ergonomic lounge chairs, artisanal jute area rugs, bohemian swing chairs, dining sets, and designer ceiling lamps.'
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept all major Visa, MasterCard, and American Express credit/debit cards, bKash/Nagad digital banking, Apple Pay, and Cash on Delivery (COD) for eligible locations.'
    },
    {
      q: 'Can I track my furniture delivery?',
      a: 'Yes, once your order is confirmed, you will receive real-time SMS and email tracking links to monitor your courier dispatch right to your doorstep.'
    },
    {
      q: 'What is your return policy?',
      a: 'We provide a 30-Day Hassle-Free Return Guarantee. If you are not completely satisfied, our team will pick up the item and issue a full refund.'
    },
    {
      q: 'What materials are used in your furniture?',
      a: 'We exclusively use sustainable organic jute fibers, kiln-dried American walnut and teak hardwood, high-density memory foam, and eco-friendly non-toxic finishes.'
    },
    {
      q: 'Are there any discounts or promotions available?',
      a: 'Yes! Use promo code LUXURY10 during checkout for an instant 10% discount on any order, or subscribe to our newsletter for exclusive 20% seasonal vouchers.'
    }
  ];

  return (
    <section className="faqs-accordion-section" id="faqs">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header">
          <span className="sub-tag-green">— Faqs</span>
          <h2 className="section-title">
            Question? <span className="highlight-green">Look here.</span>
          </h2>
        </div>

        {/* Accordion List */}
        <div className="okaso-faqs-container">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className={`okaso-faq-card ${isOpen ? 'active-green-box' : ''}`}
              >
                <button
                  type="button"
                  className="okaso-faq-question-row"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span className="faq-q-text">{item.q}</span>
                  <div className="faq-toggle-icon">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>

                {isOpen && (
                  <div className="okaso-faq-answer-body">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

