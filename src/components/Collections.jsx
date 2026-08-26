import React from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { Truck, ChevronsRight, ShoppingCart, Star } from 'lucide-react';

export const Collections = () => {
  const { products, openProductModal, addToCart, activeCategory, setActiveCategory, searchQuery } = useFurniture();

  const categories = [
    { id: 'all', label: 'All Pieces' },
    { id: 'decor', label: 'Home Decor & Rugs' },
    { id: 'couches', label: 'Couches' },
    { id: 'chairs', label: 'Chairs' },
    { id: 'tables', label: 'Tables' },
    { id: 'lighting', label: 'Lighting' },
    { id: 'outdoor', label: 'Outdoor' },
    { id: 'custom', label: 'Custom' },
  ];

  // Filter products by category & search
  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      activeCategory === 'all'
        ? true
        : activeCategory === 'custom'
        ? p.isCustom
        : p.category === activeCategory;

    const matchesSearch =
      searchQuery.trim() === ''
        ? true
        : p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Base 5 reference products
  const standardReferenceIds = ['prod-outdoor-1', 'prod-couch-1', 'prod-chair-1', 'prod-swing-1', 'prod-light-1'];
  
  const isReferenceView = activeCategory === 'all' && searchQuery.trim() === '';

  const outdoorProd = products.find((p) => p.id === 'prod-outdoor-1');
  const couchProd = products.find((p) => p.id === 'prod-couch-1');
  const chairProd = products.find((p) => p.id === 'prod-chair-1');
  const swingProd = products.find((p) => p.id === 'prod-swing-1');
  const lightProd = products.find((p) => p.id === 'prod-light-1');

  // Additional Home Decor & New Products (excluding the top 5 reference cards in initial view)
  const additionalProducts = isReferenceView
    ? filteredProducts.filter((p) => !standardReferenceIds.includes(p.id))
    : filteredProducts;

  return (
    <section className="collections-section" id="collections">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            Our <span className="highlight-underline">Collections</span>
          </h2>
          <p className="section-subtitle">
            Discover handcrafted luxury seating, artisanal jute rugs, table mats, and ambient illumination engineered for elegance.
          </p>

          {/* Category Filters */}
          <div className="category-filters">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Primary 5-Card Layout (shown on All Pieces view) */}
        {isReferenceView && (
          <div className="collections-grid" style={{ marginBottom: 40 }}>
            
            {/* Card 1: Outdoor Lounge Chair (Top Left) */}
            {outdoorProd && (
              <div className="collection-card card-outdoor" data-id={outdoorProd.id}>
                <div className="card-content-top">
                  <h3 className="card-title">Outdoor<br />Lounge Chair</h3>
                </div>
                <div className="card-visual">
                  <img src={outdoorProd.image} alt={outdoorProd.title} className="card-img" />
                </div>
                <div className="card-footer-action">
                  <div className="card-price-tag">
                    <span className="price-val">${outdoorProd.price.toFixed(0)}</span>
                    <span className="delivery-val">
                      <Truck size={14} style={{ display: 'inline', marginRight: 4 }} />
                      +${outdoorProd.deliveryCharge.toFixed(0)} Delivery
                    </span>
                  </div>
                  <button 
                    type="button" 
                    className="btn btn-white-pill explore-btn"
                    onClick={() => openProductModal(outdoorProd.id)}
                  >
                    <span>Explore more</span>
                    <ChevronsRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Card 2: Modern Couches (Top Right / Wide) */}
            {couchProd && (
              <div className="collection-card card-modern-couch" data-id={couchProd.id}>
                <div className="card-header-action">
                  <button 
                    type="button" 
                    className="btn btn-white-pill explore-btn"
                    onClick={() => openProductModal(couchProd.id)}
                  >
                    <span>Explore more</span>
                    <ChevronsRight size={16} />
                  </button>
                </div>
                <div className="card-visual">
                  <img src={couchProd.image} alt={couchProd.title} className="card-img" />
                </div>
                <div className="card-footer-action card-footer-split">
                  <div className="card-title-group">
                    <h3 className="card-title">Modern<br />Couches</h3>
                  </div>
                  <div className="card-price-tag">
                    <span className="price-val">${couchProd.price.toLocaleString()}</span>
                    <span className="delivery-val">
                      <Truck size={14} style={{ display: 'inline', marginRight: 4 }} />
                      +${couchProd.deliveryCharge.toFixed(0)} Delivery
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Card 3: Modern Chair (Bottom Left) */}
            {chairProd && (
              <div className="collection-card card-mini card-chair" data-id={chairProd.id}>
                <div className="card-mini-visual">
                  <img src={chairProd.image} alt={chairProd.title} className="card-img" />
                </div>
                <div className="card-mini-footer">
                  <h3 className="card-mini-title">{chairProd.title}</h3>
                  <div className="card-mini-pricing">
                    <span className="price-val">${chairProd.price.toFixed(0)}</span>
                    <span className="delivery-val">+ ${chairProd.deliveryCharge.toFixed(0)} Del.</span>
                  </div>
                  <button 
                    type="button" 
                    className="btn btn-white-pill explore-btn"
                    onClick={() => openProductModal(chairProd.id)}
                  >
                    <span>Explore more</span>
                    <ChevronsRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Card 4: Bamboo Swing Chairs (Bottom Center) */}
            {swingProd && (
              <div className="collection-card card-mini card-swing" data-id={swingProd.id}>
                <div className="card-mini-visual">
                  <img src={swingProd.image} alt={swingProd.title} className="card-img" />
                </div>
                <div className="card-mini-footer">
                  <h3 className="card-mini-title">Bamboo Swing<br />Chairs</h3>
                  <div className="card-mini-pricing">
                    <span className="price-val">${swingProd.price.toFixed(0)}</span>
                    <span className="delivery-val">+ ${swingProd.deliveryCharge.toFixed(0)} Del.</span>
                  </div>
                  <button 
                    type="button" 
                    className="btn btn-white-pill explore-btn"
                    onClick={() => openProductModal(swingProd.id)}
                  >
                    <span>Explore more</span>
                    <ChevronsRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Card 5: Hanging Light (Bottom Right) */}
            {lightProd && (
              <div className="collection-card card-mini card-light" data-id={lightProd.id}>
                <div className="card-mini-visual">
                  <img src={lightProd.image} alt={lightProd.title} className="card-img" />
                </div>
                <div className="card-mini-footer">
                  <h3 className="card-mini-title">{lightProd.title}</h3>
                  <div className="card-mini-pricing">
                    <span className="price-val">${lightProd.price.toFixed(0)}</span>
                    <span className="delivery-val">+ ${lightProd.deliveryCharge.toFixed(0)} Del.</span>
                  </div>
                  <button 
                    type="button" 
                    className="btn btn-white-pill explore-btn"
                    onClick={() => openProductModal(lightProd.id)}
                  >
                    <span>Explore more</span>
                    <ChevronsRight size={16} />
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* Home Decor, Jute Rugs & Filtered Results Grid */}
        <div className="custom-products-section" style={{ marginTop: isReferenceView ? 30 : 0, borderTop: isReferenceView ? '1.5px dashed rgba(210, 195, 180, 0.7)' : 'none', paddingTop: isReferenceView ? 30 : 0 }}>
          {isReferenceView && (
            <h3 className="sub-section-title">Home Decor & Artisanal Living</h3>
          )}

          {additionalProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)' }}>
              <p>No products found matching your search.</p>
            </div>
          ) : (
            <div className="collections-grid">
              {additionalProducts.map((item) => (
                <div key={item.id} className="collection-card card-mini">
                  <div className="card-mini-visual" style={{ position: 'relative' }}>
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="card-img" 
                      style={{ height: 200, width: '100%', objectFit: 'cover', borderRadius: '18px' }}
                      onError={(e) => { e.target.src = '/assets/hero_couch.jpg'; }}
                    />
                    <span 
                      style={{
                        position: 'absolute',
                        top: 14,
                        left: 14,
                        background: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(8px)',
                        color: 'var(--apple-orange)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        border: '1px solid rgba(255, 255, 255, 0.6)'
                      }}
                    >
                      {item.badge || 'Featured'}
                    </span>
                  </div>
                  <div className="card-mini-footer">
                    <h3 className="card-mini-title" style={{ fontSize: '1.2rem' }}>{item.title}</h3>
                    <div className="card-mini-pricing">
                      <span className="price-val">${item.price.toFixed(2)}</span>
                      <span className="delivery-val">
                        {item.deliveryCharge === 0 ? 'Free Del.' : `+$${item.deliveryCharge.toFixed(2)} Del.`}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                      <button 
                        type="button" 
                        className="btn btn-white-pill explore-btn"
                        style={{ flex: 1, padding: '8px 14px' }}
                        onClick={() => openProductModal(item.id)}
                      >
                        <span>Details</span>
                        <ChevronsRight size={14} />
                      </button>
                      <button 
                        type="button"
                        className="btn"
                        style={{
                          background: 'rgba(255, 255, 255, 0.2)',
                          color: '#FFFFFF',
                          border: '1px solid rgba(255, 255, 255, 0.4)',
                          borderRadius: '9999px',
                          padding: '8px 12px'
                        }}
                        onClick={() => addToCart(item.id, 1)}
                        aria-label="Add to cart"
                      >
                        <ShoppingCart size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
