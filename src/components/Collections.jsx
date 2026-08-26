import React from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { Truck, ChevronsRight } from 'lucide-react';

export const Collections = () => {
  const { products, openProductModal, activeCategory, setActiveCategory, searchQuery } = useFurniture();

  const categories = [
    { id: 'all', label: 'All Pieces' },
    { id: 'outdoor', label: 'Outdoor' },
    { id: 'couches', label: 'Couches' },
    { id: 'chairs', label: 'Chairs' },
    { id: 'lighting', label: 'Lighting' },
    { id: 'custom', label: 'Custom Added' },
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

  const standardItems = filteredProducts.filter((p) => !p.isCustom);
  const customItems = filteredProducts.filter((p) => p.isCustom);

  // Helper to grab standard product by id
  const getProd = (id) => standardItems.find((p) => p.id === id);

  const outdoorProd = getProd('prod-outdoor-1');
  const couchProd = getProd('prod-couch-1');
  const chairProd = getProd('prod-chair-1');
  const swingProd = getProd('prod-swing-1');
  const lightProd = getProd('prod-light-1');

  return (
    <section className="collections-section" id="collections">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            Our <span className="highlight-underline">Collections</span>
          </h2>
          <p className="section-subtitle">
            Discover handcrafted luxury seating, tables, and ambient illumination engineered for elegance.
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

        {/* Primary 5-Card Layout */}
        <div className="collections-grid">
          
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

        {/* Custom User Added Products Section */}
        {customItems.length > 0 && (
          <div className="custom-products-section">
            <h3 className="sub-section-title">New Arrivals & Custom Creations</h3>
            <div className="collections-grid">
              {customItems.map((item) => (
                <div key={item.id} className="collection-card card-mini">
                  <div className="card-mini-visual">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="card-img" 
                      onError={(e) => { e.target.src = '/assets/hero_couch.jpg'; }}
                    />
                  </div>
                  <div className="card-mini-footer">
                    <h3 className="card-mini-title">{item.title}</h3>
                    <div className="card-mini-pricing">
                      <span className="price-val">${item.price.toFixed(2)}</span>
                      <span className="delivery-val">
                        {item.deliveryCharge === 0 ? 'Free Del.' : `+$${item.deliveryCharge.toFixed(2)} Del.`}
                      </span>
                    </div>
                    <button 
                      type="button" 
                      className="btn btn-white-pill explore-btn"
                      onClick={() => openProductModal(item.id)}
                    >
                      <span>Explore more</span>
                      <ChevronsRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

