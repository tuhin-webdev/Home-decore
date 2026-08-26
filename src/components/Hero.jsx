import React from 'react';
import { ArrowDown, CheckCircle2 } from 'lucide-react';

export const Hero = () => {
  const scrollToCollections = (e) => {
    e.preventDefault();
    const target = document.getElementById('collections');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="editorial-hero-section" id="hero">
      
      {/* Background Architectural Giant Wordmark */}
      <div className="giant-backdrop-text-wrapper" aria-hidden="true">
        <span className="giant-backdrop-word">ecrafts</span>
      </div>

      {/* Hero Center Furniture Piece */}
      <div className="editorial-furniture-stage">
        <img
          src="/assets/hero_ecrafts_studio.png"
          alt="eCrafts BD Handcrafted Furniture"
          className="editorial-stage-image"
          onError={(e) => {
            e.target.src = '/assets/hero_couch.jpg';
          }}
        />
      </div>

      {/* Floating Bottom Bar Elements matching Screenshot 2 */}
      <div className="editorial-bottom-container">
        
        {/* Left: Floating Frosted Badge */}
        <div className="floating-stat-badge">
          <div className="badge-line">
            <CheckCircle2 size={14} className="badge-icon" />
            <span>500+ Happy Clients</span>
          </div>
          <div className="badge-line">
            <CheckCircle2 size={14} className="badge-icon" />
            <span>Artisanal Handcrafted</span>
          </div>
          <div className="badge-line">
            <CheckCircle2 size={14} className="badge-icon" />
            <span>100% Eco-Friendly Wood & Jute</span>
          </div>
        </div>

        {/* Center: Editorial Tagline */}
        <div className="editorial-center-tagline">
          <p>
            A CALM, THOUGHTFUL SPACE CRAFTED WITH TIMELESS WOODWORK, NATURAL JUTE, AND ARTISANAL HOME DECOR. ONLINE & BESPOKE CUSTOM ORDERS.
          </p>
        </div>

        {/* Right: Smooth Scroll Link */}
        <div className="floating-explore-link">
          <a href="#collections" onClick={scrollToCollections} className="btn-explore-anchor">
            <span>MORE</span>
            <div className="arrow-down-circle">
              <ArrowDown size={14} />
            </div>
          </a>
        </div>

      </div>

    </section>
  );
};
