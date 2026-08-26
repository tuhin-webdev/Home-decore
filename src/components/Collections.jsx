import React, { useState } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { ProductCard } from './ProductCard';

export const Collections = () => {
  const { products, activeCategory, setActiveCategory, searchQuery } = useFurniture();
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Products' },
    { id: 'latest', label: 'Latest Products' },
    { id: 'bestseller', label: 'Best Sellers' },
    { id: 'featured', label: 'Featured Products' },
  ];

  // Filter products by tab & search
  const filteredProducts = products.filter((p) => {
    let matchesTab = true;
    if (activeTab === 'latest') matchesTab = p.badge === 'New Arrival' || p.badge === 'Trending';
    else if (activeTab === 'bestseller') matchesTab = p.badge === 'Best Seller' || (p.reviews && p.reviews > 400);
    else if (activeTab === 'featured') matchesTab = p.badge === 'Featured Luxury' || p.rating >= 4.9;

    const matchesSearch =
      searchQuery.trim() === ''
        ? true
        : p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  return (
    <section className="collections-section" id="collections">
      <div className="section-container">
        
        {/* Section Header matching Image 2 */}
        <div className="section-header">
          <span className="sub-tag-green">— Our Products</span>
          <h2 className="section-title">
            Our <span className="highlight-green">Products Collections</span>
          </h2>

          {/* Category Tabs */}
          <div className="category-filters">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`filter-pill ${activeTab === tab.id ? 'active-green-pill' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid matching Image 1 & 2 */}
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
            <p>No products found matching your selection.</p>
          </div>
        ) : (
          <div className="reference-products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
