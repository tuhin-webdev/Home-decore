import React, { useState, useEffect } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import {
  ArrowLeft,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Award,
  Lock,
  Volume2,
  Sparkles,
  Feather,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Zap,
  Check
} from 'lucide-react';

export const ProductDetailPage = ({ productId }) => {
  const { products, addToCart, openCart, openCheckoutModal, navigateToHome, navigateToProduct, showToast } = useFurniture();

  // Find target product or default to first
  const product = products.find((p) => p.id === productId) || products[0];

  // Multi-angle thumbnail selection
  const [selectedThumb, setSelectedThumb] = useState(0);

  // FAQ Accordion state
  const [openFaq, setOpenFaq] = useState(0);

  // Quantity
  const [qty, setQty] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedThumb(0);
    setQty(1);
  }, [productId]);

  if (!product) return null;

  // Generate multi-angle image views for the product
  const thumbnails = [
    { label: 'Main view', img: product.image },
    { label: 'Angled view', img: product.image },
    { label: 'Detail / Texture', img: product.image },
    { label: 'Room Setting', img: product.image }
  ];

  const handleAddToCart = () => {
    addToCart(product.id, qty);
  };

  const handleBuyNow = () => {
    addToCart(product.id, qty);
    openCart();
    openCheckoutModal();
  };

  // Savings calculation
  const oldPrice = product.oldPrice || Number((product.price * 1.25).toFixed(2));
  const savings = (oldPrice - product.price).toFixed(2);

  // FAQs related to the product
  const faqs = [
    {
      q: 'What materials and craftsmanship are used?',
      a: `${product.material || 'Crafted with premium sustainable materials, kiln-dried hardwood, and artisanal hand-weaving.'} Each piece undergoes strict quality inspection to guarantee lifetime durability and architectural aesthetics.`
    },
    {
      q: 'How does delivery and white-glove shipping work?',
      a: `Dispatches within ${product.deliveryTime || '2-3 Business Days'}. Delivery charge is ${product.deliveryCharge === 0 ? 'FREE' : `$${product.deliveryCharge.toFixed(2)}`}. Includes real-time tracking, doorstep delivery, and protective bubble packaging.`
    },
    {
      q: 'What is the return and warranty coverage?',
      a: 'Enjoy a 30-Day Hassle-Free Return Policy along with our comprehensive 2-Year Manufacturer Warranty covering structure, joints, and material integrity.'
    },
    {
      q: 'How do I care for and maintain this product?',
      a: 'Wipe with a soft damp microfiber cloth. Avoid harsh chemicals or direct prolonged exposure to extreme weather unless specified for outdoor use.'
    }
  ];

  // Related products
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="product-detail-page-container">
      
      {/* Top Breadcrumbs & Back Navigation */}
      <div className="detail-page-nav-bar">
        <button type="button" className="btn-back-link" onClick={navigateToHome}>
          <ArrowLeft size={18} />
          <span>Back to Collections</span>
        </button>
        <div className="detail-breadcrumb-tags">
          <span>Home</span>
          <span>/</span>
          <span style={{ textTransform: 'capitalize' }}>{product.category}</span>
          <span>/</span>
          <span className="current-page-tag">{product.title}</span>
        </div>
      </div>

      {/* Main Product Showcase (Left: Gallery, Right: Details) */}
      <section className="detail-main-showcase">
        
        {/* Left Column: Big Image & Thumbnails */}
        <div className="detail-gallery-column">
          <div className="detail-main-image-wrapper">
            <img
              src={thumbnails[selectedThumb]?.img || product.image}
              alt={product.title}
              className="detail-hero-img"
              onError={(e) => {
                e.target.src = '/assets/hero_couch.jpg';
              }}
            />
            {product.badge && (
              <span className="detail-image-badge">{product.badge}</span>
            )}
          </div>

          {/* 4 Multi-angle Thumbnails matching Image 2 */}
          <div className="detail-thumbnails-row">
            {thumbnails.map((thumb, index) => (
              <div
                key={index}
                className={`thumb-card ${selectedThumb === index ? 'active' : ''}`}
                onClick={() => setSelectedThumb(index)}
              >
                <div className="thumb-img-box">
                  <img
                    src={thumb.img}
                    alt={thumb.label}
                    onError={(e) => {
                      e.target.src = '/assets/hero_couch.jpg';
                    }}
                  />
                </div>
                <span className="thumb-label">{thumb.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Title, Rating, Price, CTAs, Trust Badges */}
        <div className="detail-info-column">
          
          <div className="detail-category-label">{product.category} Collection</div>
          <h1 className="detail-product-title">{product.title.toUpperCase()}</h1>
          <p className="detail-subtitle">{product.material || 'Architectural Modern Design & Luxury Ergonomics'}</p>

          {/* Ratings */}
          <div className="detail-ratings-row">
            <div className="stars-group" style={{ display: 'flex', gap: 3, color: '#FFA41C' }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={18} fill="#FFA41C" color="#FFA41C" />
              ))}
            </div>
            <span className="rating-num">{product.rating || 4.8}</span>
            <span className="rating-pipe">|</span>
            <span className="review-count">{(product.reviews || 1450).toLocaleString()} Reviews</span>
          </div>

          {/* Price & Savings Badge */}
          <div className="detail-pricing-box">
            <div className="price-tag-wrapper">
              <span className="old-price-strike">${oldPrice.toFixed(2)}</span>
              <span className="current-large-price">${product.price.toFixed(2)}</span>
              <span className="save-badge-pill">Save ${savings}</span>
            </div>
            <p className="delivery-highlight-text">
              <Truck size={16} style={{ display: 'inline', marginRight: 6 }} />
              {product.deliveryCharge === 0 ? 'Free Fast Delivery' : `+ $${product.deliveryCharge.toFixed(2)} Express Delivery`} (Est. {product.deliveryTime || '2-3 Business Days'})
            </p>
          </div>

          {/* Description */}
          <p className="detail-description-paragraph">
            {product.description}
          </p>

          {/* Quantity & Action Buttons matching Image 2 */}
          <div className="detail-cta-block">
            <div className="quantity-bar-row">
              <span className="qty-label">Quantity:</span>
              <div className="qty-stepper">
                <button type="button" onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty(qty + 1)}>+</button>
              </div>
            </div>

            <div className="action-buttons-stack">
              {/* Primary Vibrant Orange Button */}
              <button
                type="button"
                className="btn btn-detail-primary"
                onClick={handleAddToCart}
              >
                <ShoppingCart size={20} />
                <span>ADD TO CART</span>
              </button>

              {/* Secondary Dark Charcoal Button */}
              <button
                type="button"
                className="btn btn-detail-secondary"
                onClick={handleBuyNow}
              >
                <Zap size={20} />
                <span>BUY NOW</span>
              </button>
            </div>
          </div>

          {/* 4 Trust Badges Grid matching Image 2 */}
          <div className="detail-trust-badges-grid">
            <div className="trust-badge-item">
              <Lock size={18} />
              <span>Secure Checkout</span>
            </div>
            <div className="trust-badge-item">
              <Truck size={18} />
              <span>Fast Shipping</span>
            </div>
            <div className="trust-badge-item">
              <RotateCcw size={18} />
              <span>30-Day Money Back</span>
            </div>
            <div className="trust-badge-item">
              <ShieldCheck size={18} />
              <span>2-Year Warranty</span>
            </div>
          </div>

        </div>

      </section>

      {/* WHY [PRODUCT NAME]? Section matching Image 2 */}
      <section className="detail-features-section">
        <h2 className="section-block-title">WHY {product.title.toUpperCase()}?</h2>
        
        <div className="feature-cards-grid">
          <div className="feature-item-card">
            <div className="feature-icon-circle">
              <Sparkles size={26} />
            </div>
            <h3>Master Craftsmanship</h3>
            <p>Hand-turned joinery and sustainable organic materials engineered for lifetime durability and acoustic tranquility.</p>
          </div>

          <div className="feature-item-card">
            <div className="feature-icon-circle">
              <Award size={26} />
            </div>
            <h3>Artisanal Finish</h3>
            <p>Natural matte protective coating resisting scratches, heat, and daily wear while preserving organic texture.</p>
          </div>

          <div className="feature-item-card">
            <div className="feature-icon-circle">
              <Feather size={26} />
            </div>
            <h3>Ergonomic Comfort</h3>
            <p>Architectural contours with cloud-soft memory resilience, designed for all-day comfort and seamless elegance.</p>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS Section matching Image 2 */}
      <section className="detail-reviews-section">
        <h2 className="section-block-title">CUSTOMER REVIEWS</h2>
        
        <div className="reviews-cards-grid">
          <div className="review-card">
            <div className="reviewer-header">
              <div className="reviewer-avatar">👨🏻</div>
              <div className="reviewer-info">
                <div className="review-stars-row">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={15} fill="#FFA41C" color="#FFA41C" />
                  ))}
                  <span className="rating-grade">5.0</span>
                </div>
                <h4 className="reviewer-name">Alex Vance</h4>
              </div>
            </div>
            <p className="review-quote">"Incredible craftsmanship! The finish and texture exceeded all expectations. Looks absolutely stunning in my modern lounge."</p>
          </div>

          <div className="review-card">
            <div className="reviewer-header">
              <div className="reviewer-avatar">👩🏼</div>
              <div className="reviewer-info">
                <div className="review-stars-row">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={15} fill="#FFA41C" color="#FFA41C" />
                  ))}
                  <span className="rating-grade">5.0</span>
                </div>
                <h4 className="reviewer-name">Sarah Jenkins</h4>
              </div>
            </div>
            <p className="review-quote">"Fast 2-day delivery and super well packed. The attention to detail and tactile feel of the materials is 10/10."</p>
          </div>

          <div className="review-card">
            <div className="reviewer-header">
              <div className="reviewer-avatar">👨🏽</div>
              <div className="reviewer-info">
                <div className="review-stars-row">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={15} fill="#FFA41C" color="#FFA41C" />
                  ))}
                  <span className="rating-grade">5.0</span>
                </div>
                <h4 className="reviewer-name">David Thorne</h4>
              </div>
            </div>
            <p className="review-quote">"High-end luxury quality at a very reasonable price. Everyone who visits compliments this piece immediately!"</p>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS (FAQ Accordion) matching Image 2 */}
      <section className="detail-faq-section">
        <h2 className="section-block-title">FREQUENTLY ASKED QUESTIONS</h2>
        
        <div className="faq-accordion-container">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`faq-accordion-item ${openFaq === idx ? 'open' : ''}`}
            >
              <button
                type="button"
                className="faq-question-btn"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {openFaq === idx && (
                <div className="faq-answer-box">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* RELATED PRODUCTS Carousel/Grid matching Image 2 */}
      <section className="detail-related-section">
        <div className="related-header-row">
          <h2 className="section-block-title" style={{ marginBottom: 0 }}>RELATED PRODUCTS</h2>
          <div className="carousel-arrows">
            <button type="button" className="arrow-btn" aria-label="Previous">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="arrow-btn" aria-label="Next">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="related-products-grid">
          {relatedProducts.map((relItem) => (
            <div
              key={relItem.id}
              className="related-item-card"
              onClick={() => navigateToProduct(relItem.id)}
            >
              <div className="related-img-container">
                <img
                  src={relItem.image}
                  alt={relItem.title}
                  onError={(e) => {
                    e.target.src = '/assets/hero_couch.jpg';
                  }}
                />
              </div>
              <div className="related-info-block">
                <h4 className="related-title">{relItem.title}</h4>
                <div className="related-rating-row">
                  <div className="stars" style={{ display: 'flex', gap: 2, color: '#FFA41C' }}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} size={12} fill="#FFA41C" color="#FFA41C" />
                    ))}
                  </div>
                  <span className="related-reviews">({relItem.reviews || 48})</span>
                </div>
                <div className="related-price-row">
                  <span className="related-price">${relItem.price.toFixed(2)}</span>
                  {relItem.oldPrice && (
                    <span className="related-old-price">${relItem.oldPrice.toFixed(2)}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

