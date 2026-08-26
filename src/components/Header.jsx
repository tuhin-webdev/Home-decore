import React, { useState } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { ShoppingBag, Plus, Menu, X } from 'lucide-react';

export const Header = () => {
  const { totalItemsCount, toggleCart, openAddProductModal, openAuthModal } = useFurniture();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Brand Logo */}
        <a href="#hero" className="brand-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 14C6 11.7909 7.79086 10 10 10H38C40.2091 10 42 11.7909 42 14V24H6V14Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
              <path d="M2 18C2 16.8954 2.89543 16 4 16H6V26H4C2.89543 26 2 25.1046 2 24V18Z" stroke="currentColor" strokeWidth="2.5"/>
              <path d="M42 16H44C45.1046 16 46 16.8954 46 18V24C46 25.1046 45.1046 26 44 26H42V16Z" stroke="currentColor" strokeWidth="2.5"/>
              <path d="M8 26V31M40 26V31" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M18 10V24M30 10V24" stroke="currentColor" strokeWidth="2" strokeDasharray="2 2"/>
            </svg>
          </div>
          <span className="logo-text">Furniture</span>
        </a>

        {/* Navigation Menu */}
        <nav className={`main-nav ${mobileMenuOpen ? 'mobile-active' : ''}`}>
          <ul className="nav-links">
            <li><a href="#hero" className="nav-link active" onClick={() => setMobileMenuOpen(false)}>Home Page</a></li>
            <li><a href="#collections" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Products</a></li>
            <li><a href="#services" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Services</a></li>
            <li><a href="#contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
            <li><a href="#about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About us</a></li>
          </ul>
        </nav>

        {/* Action Buttons */}
        <div className="header-actions">
          {/* Add Product CTA */}
          <button 
            type="button" 
            className="btn btn-secondary-outline add-product-btn" 
            onClick={openAddProductModal}
          >
            <Plus size={16} />
            <span>Add Product</span>
          </button>

          {/* Auth Actions */}
          <button 
            type="button" 
            className="btn btn-outline" 
            onClick={() => openAuthModal('login')}
          >
            Log in
          </button>
          <button 
            type="button" 
            className="btn btn-primary" 
            onClick={() => openAuthModal('signup')}
          >
            Sign up
          </button>

          {/* Cart Trigger */}
          <button 
            type="button" 
            className="cart-trigger-btn" 
            onClick={toggleCart} 
            aria-label="Shopping Cart"
          >
            <ShoppingBag size={20} />
            <span className="cart-badge">{totalItemsCount}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            type="button" 
            className="mobile-toggle-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

