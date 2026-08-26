import React from 'react';
import { useFurniture } from '../context/FurnitureContext';

export const CategoryShowcase = () => {
  const { setActiveCategory } = useFurniture();

  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="category-showcase-section" id="categories">
      <div className="category-showcase-container">
        
        {/* Card 1: Tall Chairs Card (Left) */}
        <div 
          className="cat-card cat-card-tall" 
          onClick={() => handleSelectCategory('chairs')}
        >
          <div className="cat-card-info">
            <span className="cat-count-badge">1500+ Items</span>
            <h3 className="cat-title">Chairs</h3>
            <p className="cat-desc">
              Ergonomic dining chairs, lounge chairs, and modern bar stools designed for architectural aesthetics.
            </p>
            <ul className="cat-sub-list">
              <li>Dining Chair</li>
              <li>Lounge Chair</li>
              <li>Folding Chair</li>
              <li>Office Chair</li>
              <li>Armchair</li>
              <li>Bar Stool</li>
              <li>Club Chair</li>
            </ul>
          </div>
          <div className="cat-card-visual">
            <img 
              src="/assets/modern_chair.jpg" 
              alt="Luxury Chairs" 
              className="cat-img"
              onError={(e) => { e.target.src = '/assets/outdoor_lounge.jpg'; }}
            />
          </div>
        </div>

        {/* Right Stack: Sofa & Lighting */}
        <div className="cat-right-stack">
          
          {/* Card 2: Sofa */}
          <div 
            className="cat-card cat-card-wide" 
            onClick={() => handleSelectCategory('couches')}
          >
            <div className="cat-card-info">
              <span className="cat-count-badge">750+ Items</span>
              <h3 className="cat-title">Sofa</h3>
              <p className="cat-desc">Reception Sofa, Sectional Sofa, Armless Sofa, Curved Sofa.</p>
            </div>
            <div className="cat-card-visual">
              <img 
                src="/assets/modern_couch.jpg" 
                alt="Luxury Sofas" 
                className="cat-img"
              />
            </div>
          </div>

          {/* Card 3: Lighting */}
          <div 
            className="cat-card cat-card-wide" 
            onClick={() => handleSelectCategory('lighting')}
          >
            <div className="cat-card-info">
              <span className="cat-count-badge">450+ Items</span>
              <h3 className="cat-title">Lighting</h3>
              <p className="cat-desc">Table Lights, Floor Lights, Ceiling Lights, Wall Lights.</p>
            </div>
            <div className="cat-card-visual">
              <img 
                src="/assets/hanging_light.png" 
                alt="Designer Lighting" 
                className="cat-img"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
