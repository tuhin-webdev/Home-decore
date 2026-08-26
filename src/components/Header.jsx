import React, { useState } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { ShoppingBag, Menu, X, Sparkles } from 'lucide-react';

export const Header = () => {
  const { totalItemsCount, openCart, navigateToHome, currentView } = useFurniture();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="site-header apple-glass-header">
      <div className="header-container">
        
        {/* Brand Logo: ecrafts bd */}
        <div className="brand-logo" onClick={navigateToHome} style={{ cursor: 'pointer' }}>
          <div className="logo-icon-minimal">
            <Sparkles size={20} />
          </div>
          <span className="logo-text-brand">ecrafts bd</span>
        </div>

        {/* Main Navigation */}
        <nav className={`main-nav ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
          <ul className="nav-links">
            <li>
              <a 
                href="#hero" 
                className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
                onClick={(e) => {
                  if (currentView !== 'home') {
                    e.preventDefault();
                    navigateToHome();
                  }
                  setIsMobileMenuOpen(false);
                }}
              >
                About
              </a>
            </li>
            <li>
              <a 
                href="#collections" 
                className="nav-link"
                onClick={(e) => {
                  if (currentView !== 'home') {
                    e.preventDefault();
                    navigateToHome();
                    setTimeout(() => {
                      document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }
                  setIsMobileMenuOpen(false);
                }}
              >
                Collections
              </a>
            </li>
            <li>
              <a 
                href="#services" 
                className="nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Consultations
              </a>
            </li>
            <li>
              <a 
                href="#footer" 
                className="nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">
          
          <a
            href="#collections"
            className="btn btn-book-pill"
            onClick={(e) => {
              if (currentView !== 'home') {
                e.preventDefault();
                navigateToHome();
                setTimeout(() => {
                  document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
          >
            Order Now
          </a>

          {/* Cart Trigger */}
          <button 
            type="button" 
            className="cart-trigger-btn" 
            onClick={openCart} 
            aria-label="View shopping bag"
          >
            <ShoppingBag size={20} />
            {totalItemsCount > 0 && (
              <span className="cart-badge">{totalItemsCount}</span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            type="button" 
            className="mobile-toggle-btn" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>
    </header>
  );
};
