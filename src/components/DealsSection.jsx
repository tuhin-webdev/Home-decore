import React from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { Star, Heart, ArrowRight, Eye, RefreshCw } from 'lucide-react';

export const DealsSection = () => {
  const { navigateToProduct, products, addToCart, showToast } = useFurniture();

  const deals = [
    {
      id: 'deal-1',
      title: 'Recliner Chair Wood',
      category: 'Chair',
      price: 105.00,
      oldPrice: 150.00,
      discount: '30% off',
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=85',
      desc: 'Ergonomic lumbar support with handcrafted teak armrests and breathable premium leather.'
    },
    {
      id: 'deal-2',
      title: 'Recliner Chair Steel',
      category: 'Chair',
      price: 80.00,
      oldPrice: 100.00,
      discount: '20% off',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1580481077190-7361356a1501?w=800&auto=format&fit=crop&q=85',
      desc: 'Stainless steel frame with 360-degree smooth swivel base and high-density memory foam.'
    }
  ];

  return (
    <section className="deals-section" id="deals">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="deals-header-row">
          <div>
            <span className="sub-tag-green">— Today Deals</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 8 }}>
              Deals <span className="highlight-green">of the Day</span>
            </h2>
          </div>
          <p className="deals-header-desc">
            Limited daily promotions on artisan woodwork, modern chairs, and lounge suites with express delivery.
          </p>
        </div>

        {/* Deals Cards Row */}
        <div className="deals-cards-grid">
          {deals.map((deal) => (
            <div key={deal.id} className="deal-product-card">
              
              {/* Discount Tag */}
              <span className="deal-discount-badge">{deal.discount}</span>

              {/* Action Icons */}
              <div className="deal-card-actions">
                <button 
                  type="button" 
                  className="deal-icon-btn" 
                  title="Wishlist"
                  onClick={() => showToast(`Added "${deal.title}" to Wishlist! ♥`, 'info')}
                >
                  <Heart size={16} />
                </button>
                <button 
                  type="button" 
                  className="deal-icon-btn" 
                  title="Quick View"
                  onClick={() => navigateToProduct('prod-wooden-chair')}
                >
                  <Eye size={16} />
                </button>
                <button 
                  type="button" 
                  className="deal-icon-btn" 
                  title="Add to Cart"
                  onClick={() => {
                    addToCart('prod-wooden-chair', 1);
                    showToast(`Added "${deal.title}" to cart!`, 'success');
                  }}
                >
                  <RefreshCw size={16} />
                </button>
              </div>

              {/* Image */}
              <div className="deal-visual-box">
                <img src={deal.image} alt={deal.title} className="deal-img" />
              </div>

              {/* Content */}
              <div className="deal-info-box">
                <span className="deal-cat">{deal.category}</span>
                <h3 className="deal-title">{deal.title}</h3>
                
                <div className="deal-price-rating-row">
                  <div className="deal-pricing">
                    <span className="current-deal-price">${deal.price.toFixed(2)}</span>
                    <span className="old-deal-price">${deal.oldPrice.toFixed(2)}</span>
                  </div>
                  <div className="deal-stars">
                    <Star size={14} fill="#FFA41C" color="#FFA41C" />
                    <span>{deal.rating}</span>
                  </div>
                </div>

                <p className="deal-desc">{deal.desc}</p>

                <button 
                  type="button" 
                  className="btn-shop-deal"
                  onClick={() => navigateToProduct('prod-wooden-chair')}
                >
                  <span>Shop Now</span>
                  <ArrowRight size={14} />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* 2 Promotional Promo Banners (Image 3) */}
        <div className="promo-banners-grid">
          
          {/* Banner 1: Gaming Chairs (Left Slate) */}
          <div className="promo-banner-card banner-gaming">
            <div className="promo-banner-text">
              <span className="promo-pill-label">Flat 20% Discount</span>
              <h3 className="promo-banner-title">Latest Gaming<br />Chairs</h3>
              <p className="promo-banner-desc">Ergonomic lumbar curvature for high-performance work & study.</p>
              <button 
                type="button" 
                className="btn btn-promo-action"
                onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>Shop Now</span>
                <ArrowRight size={16} />
              </button>
            </div>
            <div className="promo-banner-visual">
              <img 
                src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&auto=format&fit=crop&q=85" 
                alt="Ergonomic Gaming Chair" 
                className="promo-banner-img" 
              />
            </div>
          </div>

          {/* Banner 2: Wood Chair Collection (Right Golden Amber) */}
          <div className="promo-banner-card banner-wood">
            <div className="promo-banner-text">
              <span className="promo-pill-label">Flat 15% Discount</span>
              <h3 className="promo-banner-title">Wood Chair<br />Collection</h3>
              <p className="promo-banner-desc">Hand-sculpted solid walnut and teak frames tailored to your home.</p>
              <button 
                type="button" 
                className="btn btn-promo-action"
                onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>Shop Now</span>
                <ArrowRight size={16} />
              </button>
            </div>
            <div className="promo-banner-visual">
              <img 
                src="https://images.unsplash.com/photo-1503602642458-232111445657?w=800&auto=format&fit=crop&q=85" 
                alt="Wood Chair Collection" 
                className="promo-banner-img" 
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
