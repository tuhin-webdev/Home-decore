import React from 'react';
import { Instagram } from 'lucide-react';
import { useFurniture } from '../context/FurnitureContext';

export const InstagramGallery = () => {
  const { showToast } = useFurniture();

  const instaPhotos = [
    { id: 1, img: '/assets/about_us_room.png' },
    { id: 2, img: '/assets/hero_couch.jpg' },
    { id: 3, img: '/assets/modern_couch.jpg' },
    { id: 4, img: '/assets/modern_chair.jpg' },
    { id: 5, img: '/assets/outdoor_lounge.jpg' }
  ];

  return (
    <section className="insta-gallery-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header">
          <span className="sub-tag-green">— Follow Us</span>
          <h2 className="section-title">
            Follow Us On <span className="highlight-green">Instagram</span>
          </h2>
        </div>

        {/* 5 Photos Grid */}
        <div className="insta-photos-grid">
          {instaPhotos.map((photo, index) => (
            <div 
              key={photo.id} 
              className="insta-photo-card"
              onClick={() => showToast('Opening @ecraftsbd on Instagram!', 'info')}
            >
              <img src={photo.img} alt={`eCrafts BD Interior ${index + 1}`} className="insta-img" />
              <div className="insta-overlay-hover">
                <Instagram size={28} />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
