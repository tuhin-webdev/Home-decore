import React from 'react';
import { Instagram } from 'lucide-react';
import { useFurniture } from '../context/FurnitureContext';

export const InstagramGallery = () => {
  const { showToast } = useFurniture();

  const instaPhotos = [
    { id: 1, img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&auto=format&fit=crop&q=85' },
    { id: 2, img: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=600&auto=format&fit=crop&q=85' },
    { id: 3, img: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=600&auto=format&fit=crop&q=85' },
    { id: 4, img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&auto=format&fit=crop&q=85' },
    { id: 5, img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&auto=format&fit=crop&q=85' }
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

        {/* 5 Unique Photos Grid */}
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
