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
              src="https://images.unsplash.com/photo-1503602642458-232111445657?w=800&auto=format&fit=crop&q=85" 
              alt="Luxury Modern Chairs" 
              className="cat-img"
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
                src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&auto=format&fit=crop&q=85" 
                alt="Luxury Modern Sofas" 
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
                src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=85" 
                alt="Designer Ceiling & Table Lighting" 
                className="cat-img"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
