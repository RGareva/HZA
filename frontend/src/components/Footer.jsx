import React from 'react';
import { Facebook, Instagram } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-branding">
            <img 
              src="https://customer-assets.emergentagent.com/job_biznes-sobstvenici/artifacts/j1r8bwun_Asset%208%40400x.png" 
              alt="Haivazian Academy Logo" 
              className="footer-logo"
            />
            <h3 className="footer-title">HAIVAZIAN ACADEMY RESTART</h3>
            <p className="footer-subtitle">Специално Живо Събитие за Бизнес Собственици</p>
          </div>
          
          <div className="footer-socials">
            <a 
              href="https://www.facebook.com/haivazianacademy/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Facebook"
            >
              <Facebook size={28} />
            </a>
            <a 
              href="https://www.instagram.com/haivazianacademy/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Instagram"
            >
              <Instagram size={28} />
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Haivazian Academy. Всички права запазени.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
