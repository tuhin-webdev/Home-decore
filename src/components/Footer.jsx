import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin, ChevronDown } from 'lucide-react';
import { useFurniture } from '../context/FurnitureContext';

export const Footer = () => {
  const { navigateToHome } = useFurniture();

  return (
    <footer className="okaso-luxury-footer" id="footer">
      
      {/* Top Main Footer */}
      <div className="footer-main-container">
        <div className="footer-cols-grid">
          
          {/* Col 1: Brand & Mission */}
          <div className="footer-brand-column">
            <div className="footer-brand-logo" onClick={navigateToHome} style={{ cursor: 'pointer' }}>
              <div className="brand-badge-circle">
                <span>E</span>
              </div>
              <span className="footer-brand-title">eCrafts BD.</span>
            </div>

            <p className="footer-mission-text">
              Handcrafting sustainable luxury furniture, organic jute area rugs, and architectural home decor tailored for sophisticated living.
            </p>

            <div className="footer-social-icons-row">
              <a href="#footer" className="social-circle-link" aria-label="Facebook"><Facebook size={16} /></a>
              <a href="#footer" className="social-circle-link" aria-label="Twitter"><Twitter size={16} /></a>
              <a href="#footer" className="social-circle-link" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="#footer" className="social-circle-link" aria-label="YouTube"><Youtube size={16} /></a>
            </div>
          </div>

          {/* Col 2: Company */}
          <div className="footer-nav-col">
            <h4 className="footer-col-heading">Company</h4>
            <ul className="footer-links-list">
              <li><a href="#hero">About Us</a></li>
              <li><a href="#blogs">Blog</a></li>
              <li><a href="#faqs">Contact Us</a></li>
              <li><a href="#hero">Career</a></li>
            </ul>
          </div>

          {/* Col 3: Customer Services */}
          <div className="footer-nav-col">
            <h4 className="footer-col-heading">Customer Services</h4>
            <ul className="footer-links-list">
              <li><a href="#collections">My account</a></li>
              <li><a href="#collections">Track Your Order</a></li>
              <li><a href="#faqs">Return</a></li>
              <li><a href="#faqs">FAQ</a></li>
            </ul>
          </div>

          {/* Col 4: Our Information */}
          <div className="footer-nav-col">
            <h4 className="footer-col-heading">Our Information</h4>
            <ul className="footer-links-list">
              <li><a href="#faqs">Privacy</a></li>
              <li><a href="#faqs">User Terms & Condition</a></li>
              <li><a href="#faqs">Return Policy</a></li>
            </ul>
          </div>

          {/* Col 5: Contact Info */}
          <div className="footer-nav-col footer-contact-col">
            <h4 className="footer-col-heading">Contact Info</h4>
            <ul className="footer-contact-details">
              <li>
                <Phone size={14} />
                <span>+0123-456-789</span>
              </li>
              <li>
                <Mail size={14} />
                <span>ecraftsbd.official@gmail.com</span>
              </li>
              <li>
                <MapPin size={14} />
                <span>8502 Preston Rd. Inglewood, Maine 98380</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Golden/Amber Bar matching Image 5 */}
      <div className="footer-bottom-amber-bar">
        <div className="footer-amber-container">
          <p className="copyright-text">
            Copyright © 2026 eCrafts BD. All Rights Reserved.
          </p>
          <div className="footer-selectors">
            <span className="selector-item">English <ChevronDown size={12} /></span>
            <span className="selector-divider">|</span>
            <span className="selector-item">USD <ChevronDown size={12} /></span>
          </div>
        </div>
      </div>

    </footer>
  );
};
