import React from 'react';
import { Truck, Armchair, ShieldCheck, Headphones } from 'lucide-react';

export const Services = () => {
  return (
    <section className="services-section" id="services">
      <div className="section-container">
        <div className="services-grid">
          
          <div className="service-box">
            <div className="service-icon">
              <Truck size={24} />
            </div>
            <h4>Express 3-Day Delivery</h4>
            <p>Guaranteed white-glove setup and prompt doorstep transit worldwide.</p>
          </div>

          <div className="service-box">
            <div className="service-icon">
              <Armchair size={24} />
            </div>
            <h4>Custom Dimensions</h4>
            <p>Tailor upholstery fabrics, wood stains, and sizes to your floorplan.</p>
          </div>

          <div className="service-box">
            <div className="service-icon">
              <ShieldCheck size={24} />
            </div>
            <h4>10-Year Warranty</h4>
            <p>Built with solid kiln-dried hardwoods and stress-tested joinery.</p>
          </div>

          <div className="service-box">
            <div className="service-icon">
              <Headphones size={24} />
            </div>
            <h4>Interior Consultation</h4>
            <p>Complimentary 3D room styling session with certified designers.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

