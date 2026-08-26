import React from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { ProductCard } from './ProductCard';

export const Collections = () => {
  const { products, activeCategory, setActiveCategory, searchQuery } = useFurniture();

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

  return (
    <section className="collections-section" id="collections">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            Our <span className="highlight-underline">Collections</span>
          </h2>
          <p className="section-subtitle">
            Explore our curated selection of handcrafted luxury furniture, organic jute rugs, table mats, and ambient designer lighting.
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

        {/* Product Cards Grid matching Image 1 */}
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
