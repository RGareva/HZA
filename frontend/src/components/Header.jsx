import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTickets = () => {
    const ticketsSection = document.getElementById('tickets');
    if (ticketsSection) {
      ticketsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo-section">
          <img 
            src="https://customer-assets.emergentagent.com/job_biznes-sobstvenici/artifacts/j1r8bwun_Asset%208%40400x.png" 
            alt="Haivazian Academy Logo" 
            className="logo"
          />
          <span className="company-name">HAIVAZIAN ACADEMY</span>
        </div>
        <button className="cta-button" onClick={scrollToTickets}>
          Регистрирай Място
        </button>
      </div>
    </header>
  );
};

export default Header;
