import React, { useState } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { Heart, ShoppingBag, Menu, X, Sparkles } from 'lucide-react';

export const Header = () => {
  const { totalItemsCount, openCart, navigateToHome, currentView } = useFurniture();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="site-header okaso-glass-header">
      <div className="header-container">
        
        {/* Brand Logo */}
        <div className="brand-logo" onClick={navigateToHome} style={{ cursor: 'pointer' }}>
          <span className="logo-text-bold">eCrafts BD</span>
        </div>

        {/* Main Navigation (Image 1 reference) */}
        <nav className={`main-nav ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
          <ul className="nav-links">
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
                Furniture
              </a>
            </li>
            <li>
              <a 
                href="#categories" 
                className="nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Shop
              </a>
            </li>
            <li>
              <a 
                href="#deals" 
                className="nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About Us
              </a>
            </li>
            <li>
              <a 
                href="#blogs" 
                className="nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Page
              </a>
            </li>
            <li>
              <a 
                href="#faqs" 
                className="nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* Header Actions: Wishlist + Cart */}
        <div className="header-actions">
          
          <button
            type="button"
            className="header-icon-btn"
            onClick={() => {
              document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Wishlist"
          >
            <Heart size={20} />
          </button>

          {/* Cart Trigger */}
          <button 
            type="button" 
            className="header-icon-btn cart-btn-pill" 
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
