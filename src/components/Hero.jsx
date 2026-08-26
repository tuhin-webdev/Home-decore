import React, { useState } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { Search, Check } from 'lucide-react';

export const Hero = () => {
  const { searchQuery, setSearchQuery, navigateToProduct, products, showToast } = useFurniture();
  const [selectedColor, setSelectedColor] = useState('orange'); // 'orange' | 'teal' | 'white'

  const colors = [
    { id: 'orange', hex: '#FFA500', name: 'Marigold Sunset' },
    { id: 'teal', hex: '#20B2AA', name: 'Nordic Teal' },
    { id: 'white', hex: '#E6E6E6', name: 'Cloud Cream' }
  ];

  const handleColorChange = (c) => {
    setSelectedColor(c.id);
    showToast(`Selected "${c.name}" fabric finish!`, 'info');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  const targetCouch = products.find((p) => p.id === 'prod-couch-1') || products[0];

  return (
    <section className="okaso-hero-section" id="hero">
      
      <div className="okaso-hero-content-wrapper">
        {/* Main Headline */}
        <h1 className="okaso-hero-headline">
          Our interior is<br />minimalistic & modern
        </h1>

        {/* Subtitle */}
        <p className="okaso-hero-subtext">
          We will be able to provide you with the best interior from the manufacturer eCrafts BD
        </p>

        {/* Search Bar matching Image 1 */}
        <form className="okaso-search-form" onSubmit={handleSearchSubmit}>
          <div className="okaso-search-glass-pill">
            <input
              type="text"
              placeholder="Search for materials, sofas, rugs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="okaso-search-submit-btn" aria-label="Search">
              <Search size={18} />
            </button>
          </div>
        </form>
      </div>

      {/* Hero Visual Stage with Hotspots matching Image 1 */}
      <div className="okaso-sofa-stage">
        
        {/* Interactive Frosted Glass Floating Card */}
        <div 
          className="okaso-floating-product-card"
          onClick={() => targetCouch && navigateToProduct(targetCouch.id)}
          title="Click to view full product details"
        >
          <div className="card-top-row">
            <div className="card-item-title-group">
              <h4 className="card-item-name">Bya</h4>
              <span className="card-item-origin">Japan style</span>
            </div>
            <span className="card-item-price">$41,56</span>
          </div>

          <div className="card-divider-line"></div>

          <div className="card-color-picker-row">
            <span className="color-label">Color</span>
            <div className="color-dots-group">
              {colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`color-dot-btn ${selectedColor === c.id ? 'active' : ''}`}
                  style={{ backgroundColor: c.hex }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleColorChange(c);
                  }}
                  title={c.name}
                  aria-label={c.name}
                >
                  {selectedColor === c.id && <Check size={10} color="#FFFFFF" strokeWidth={3} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hotspot Pins on Sofa (Image 1 reference) */}
        <div 
          className="okaso-hotspot-pin pin-pillow" 
          onClick={() => targetCouch && navigateToProduct(targetCouch.id)}
          title="Pillow specs"
        >
          <div className="hotspot-pulse-ring"></div>
          <div className="hotspot-dot"></div>
        </div>

        <div 
          className="okaso-hotspot-pin pin-cushion" 
          onClick={() => targetCouch && navigateToProduct(targetCouch.id)}
          title="High-density foam cushion"
        >
          <div className="hotspot-pulse-ring"></div>
          <div className="hotspot-dot"></div>
        </div>

        <div 
          className="okaso-hotspot-pin pin-wall" 
          onClick={() => targetCouch && navigateToProduct(targetCouch.id)}
          title="Architectural slate wall finish"
        >
          <div className="hotspot-pulse-ring"></div>
          <div className="hotspot-dot"></div>
        </div>

        {/* Centerpiece Sofa Image */}
        <div className="okaso-sofa-image-container">
          <img
            src="/assets/hero_couch.jpg"
            alt="Minimalist Marigold Luxury Sofa"
            className="okaso-main-sofa-img"
            onError={(e) => {
              e.target.src = '/assets/hero_ecrafts_studio.png';
            }}
          />
        </div>

      </div>

    </section>
  );
};
