import React, { useState } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { Search, Check } from 'lucide-react';

export const Hero = () => {
  const { searchQuery, setSearchQuery, navigateToProduct, products, showToast } = useFurniture();
  const [selectedColor, setSelectedColor] = useState('orange'); // 'orange' | 'teal' | 'white'

  const colorVariants = {
    orange: {
      id: 'orange',
      hex: '#FFA500',
      name: 'Marigold Sunset',
      modelName: 'Bya (Marigold)',
      price: '$41,56',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&auto=format&fit=crop&q=85'
    },
    teal: {
      id: 'teal',
      hex: '#20B2AA',
      name: 'Nordic Teal',
      modelName: 'Bya (Nordic Teal)',
      price: '$48,20',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&auto=format&fit=crop&q=85'
    },
    white: {
      id: 'white',
      hex: '#E8E4DF',
      name: 'Cloud Cream',
      modelName: 'Bya (Cloud Cream)',
      price: '$52,00',
      image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&auto=format&fit=crop&q=85'
    }
  };

  const currentVariant = colorVariants[selectedColor] || colorVariants.orange;

  const handleColorChange = (key) => {
    setSelectedColor(key);
    showToast(`Switched to "${colorVariants[key].name}" upholstery!`, 'info');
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

      {/* Hero Visual Stage with Dynamic Hotspots */}
      <div className="okaso-sofa-stage">
        
        {/* Interactive Frosted Glass Floating Card */}
        <div 
          className="okaso-floating-product-card"
          onClick={() => targetCouch && navigateToProduct(targetCouch.id)}
          title="Click to view full product details"
        >
          <div className="card-top-row">
            <div className="card-item-title-group">
              <h4 className="card-item-name">{currentVariant.modelName}</h4>
              <span className="card-item-origin">Japan style</span>
            </div>
            <span className="card-item-price">{currentVariant.price}</span>
          </div>

          <div className="card-divider-line"></div>

          <div className="card-color-picker-row">
            <span className="color-label">Color</span>
            <div className="color-dots-group">
              {Object.keys(colorVariants).map((key) => {
                const c = colorVariants[key];
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`color-dot-btn ${selectedColor === c.id ? 'active' : ''}`}
                    style={{ backgroundColor: c.hex }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleColorChange(c.id);
                    }}
                    title={c.name}
                    aria-label={c.name}
                  >
                    {selectedColor === c.id && <Check size={10} color="#1D1D1F" strokeWidth={3} />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Hotspot Pins on Sofa */}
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

        {/* Dynamic Centerpiece Sofa Image with Smooth Crossfade */}
        <div className="okaso-sofa-image-container">
          <img
            key={selectedColor}
            src={currentVariant.image}
            alt={`eCrafts BD ${currentVariant.name} Minimalist Sofa`}
            className="okaso-main-sofa-img sofa-transition-fade"
          />
        </div>

      </div>

    </section>
  );
};
