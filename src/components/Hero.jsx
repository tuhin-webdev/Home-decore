import React from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { Search, X, ArrowUpRight } from 'lucide-react';

export const Hero = () => {
  const { searchQuery, setSearchQuery } = useFurniture();

  return (
    <section className="hero-section" id="hero">
      {/* Hanging Ceiling Lamp */}
      <div className="hero-hanging-lamp">
        <div className="lamp-wire"></div>
        <div className="lamp-shade"></div>
        <div className="lamp-glow"></div>
      </div>

      {/* Organic Curved Background Shapes */}
      <div className="hero-bg-shapes">
        <div className="orange-curve-top-right"></div>
        <div className="orange-curve-bottom-left"></div>
      </div>

      <div className="hero-container">
        {/* Left: Main Luxury Image Showcase */}
        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img 
              src="/assets/hero_couch.jpg" 
              alt="Luxury Modern Sectional Couch" 
              className="hero-main-img" 
            />
            <div className="hero-img-badge">
              <span className="badge-dot"></span>
              <span>New Luxury Arrival</span>
            </div>
          </div>
        </div>

        {/* Right: Typography & CTA */}
        <div className="hero-content">
          <h1 className="hero-title">Make you feel luxury</h1>
          <p className="hero-description">
            Experience timeless craftsmanship and unmatched comfort designed for modern living. 
            Every piece is curated with high-density foam, sustainable hardwood frames, and premium upholstery tailored to your lifestyle.
          </p>
          <div className="hero-cta-group">
            <a href="#collections" className="btn btn-primary btn-large hero-shop-btn">
              <span>Shop now</span>
              <ArrowUpRight size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Search & Stats */}
      <div className="hero-bottom-bar">
        <div className="bottom-bar-container">
          
          {/* Search Box */}
          <div className="hero-search-wrapper">
            <div className="search-input-box">
              <Search className="search-icon" size={18} />
              <input 
                type="text" 
                placeholder="What are you looking for ?" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoComplete="off"
              />
              {searchQuery && (
                <button 
                  type="button" 
                  className="search-clear-btn" 
                  onClick={() => setSearchQuery('')}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="stats-divider"></div>

          {/* Stat 1: Customer Reviews */}
          <div className="stat-item stat-reviews">
            <div className="avatar-stack">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80" alt="Customer" className="avatar-img" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80" alt="Customer" className="avatar-img" />
              <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&auto=format&fit=crop&q=80" alt="Customer" className="avatar-img" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80" alt="Customer" className="avatar-img" />
            </div>
            <div className="stat-text">
              <strong className="stat-number">1.3 M+</strong>
              <span className="stat-label">Customer reviews</span>
            </div>
          </div>

          <div className="stats-divider"></div>

          {/* Stat 2: Active Members */}
          <div className="stat-item">
            <div className="stat-text">
              <strong className="stat-number">4.7 M+</strong>
              <span className="stat-label">Active members</span>
            </div>
          </div>

          <div className="stats-divider"></div>

          {/* Stat 3: Delivery Time */}
          <div className="stat-item">
            <div className="stat-text">
              <strong className="stat-number">3 day</strong>
              <span className="stat-label">Delivery time</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

