import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: 'Leslie Alexander',
      role: 'Architecture Lead',
      rating: 5.0,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      text: 'The architectural precision and natural jute textures from eCrafts BD transformed our entire penthouse project. The tactile finishes and packaging were beyond flawless.'
    },
    {
      id: 2,
      name: 'Jenny Wilson',
      role: 'Interior Designer',
      rating: 5.0,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      text: 'Working with eCrafts BD for custom hardwood seating has been seamless. The craftsmanship quality, timber treatment, and delivery timelines are the best in the industry.'
    }
  ];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header">
          <span className="sub-tag-green">— Testimonial</span>
          <h2 className="section-title">
            What <span className="highlight-green">Our Clients Say</span>
          </h2>
        </div>

        {/* 2 Big Review Cards */}
        <div className="testimonials-cards-grid">
          {reviews.map((rev) => (
            <div key={rev.id} className="testimonial-client-card">
              
              <div className="testimonial-header-row">
                <div className="testimonial-avatar-wrapper">
                  <img src={rev.avatar} alt={rev.name} className="testimonial-avatar-img" />
                </div>
                
                <div className="testimonial-author-info">
                  <h4 className="author-name">{rev.name}</h4>
                  <span className="author-role">{rev.role}</span>
                  <div className="author-stars">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} size={14} fill="#FFA41C" color="#FFA41C" />
                    ))}
                    <span className="author-score">{rev.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="quote-icon-bubble">
                  <Quote size={24} />
                </div>
              </div>

              <p className="testimonial-quote-body">
                "{rev.text}"
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

