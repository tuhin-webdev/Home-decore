import React from 'react';
import { ChevronsRight } from 'lucide-react';

export const AboutUs = () => {
  const handleExplore = () => {
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="about-section" id="about">
      <div className="section-container">
        
        <h2 className="section-title text-center">About Us</h2>

        <div className="about-grid">
          
          {/* About Text */}
          <div className="about-content">
            <p className="about-paragraph">
              Lorem ipsum dolor sit amet consectetur. Sit lacus sed nisi tortor sed elit rutrum viverra luctus. Ultricies egestas est aliquet urna. Vulputate congue lobortis nisl mattis. Iaculis viverra mauris mattis mattis et luctus. Ultricies egestas est aliquet urna. Vulputate congue lobortis nisl.
            </p>
            <p className="about-paragraph-sub">
              Our master artisans blend ergonomic precision with sculptural aesthetics. Each piece undergoes rigorous testing to guarantee heirloom quality for generations to come.
            </p>
            <div className="about-cta-wrapper">
              <button 
                type="button" 
                className="btn btn-primary btn-large explore-btn" 
                onClick={handleExplore}
              >
                <span>Explore more</span>
                <ChevronsRight size={18} />
              </button>
            </div>
          </div>

          {/* About Arch Frame Visual */}
          <div className="about-visual">
            <div className="about-arch-frame">
              <img 
                src="/assets/about_us_room.png" 
                alt="About Luxury Interior Showcase" 
                className="about-img" 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

