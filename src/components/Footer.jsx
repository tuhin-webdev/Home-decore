import React from 'react';
import { MapPin, Mail, Phone, Linkedin, Facebook, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-container">
        <div className="footer-top">
          
          {/* Brand & Social Column */}
          <div className="footer-col brand-col">
            <div className="brand-logo footer-logo">
              <div className="logo-icon">
                <svg viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 14C6 11.7909 7.79086 10 10 10H38C40.2091 10 42 11.7909 42 14V24H6V14Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
                  <path d="M2 18C2 16.8954 2.89543 16 4 16H6V26H4C2.89543 26 2 25.1046 2 24V18Z" stroke="currentColor" strokeWidth="2.5"/>
                  <path d="M42 16H44C45.1046 16 46 16.8954 46 18V24C46 25.1046 45.1046 26 44 26H42V16Z" stroke="currentColor" strokeWidth="2.5"/>
                  <path d="M8 26V31M40 26V31" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="logo-text">Furniture</span>
            </div>
            <p className="footer-desc">
              Lorem ipsum dolor sit amet consectetur. Ornare semper quis magna duis egestas sit. Ut enim quem dui tincidunt quam viverra adipiscing morbi turpis sed sagittis etiam tellus.
            </p>
            <div className="footer-social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X Twitter">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="footer-col">
            <ul className="footer-nav">
              <li><a href="#about">About us</a></li>
              <li><a href="#collections">Products</a></li>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Policy Links Column */}
          <div className="footer-col">
            <ul className="footer-nav">
              <li><a href="#privacy">Privacy policy</a></li>
              <li><a href="#terms">Terms of use</a></li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="footer-col contact-col">
            <ul className="footer-contact-list">
              <li>
                <MapPin size={18} />
                <span>800 Winward Drive, Suite A, Covington, LA 70433</span>
              </li>
              <li>
                <Mail size={18} />
                <a href="mailto:info@tempestutilityconsulting.com">info@tempestutilityconsulting.com</a>
              </li>
              <li>
                <Phone size={18} />
                <a href="tel:3182286768">(318) 228-6768</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Furniture Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

