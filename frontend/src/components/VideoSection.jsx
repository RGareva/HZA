import React from 'react';
import './VideoSection.css';

const VideoSection = () => {
  const scrollToTickets = () => {
    const ticketsSection = document.getElementById('tickets');
    if (ticketsSection) {
      ticketsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="video-section section-padding">
      <div className="container">
        <h2 className="section-title fade-in-up">
          Каня те лично на живото събитие за бизнес собственици<br />
          <span className="highlight">BUSINESS RESTART</span>
        </h2>
        <div className="event-details fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="detail-item">
            <span className="detail-icon">📅</span>
            <span className="detail-text">16 май | гр. Банкя</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">📍</span>
            <span className="detail-text">бул. „Варна" 70, 1320 Банкя</span>
          </div>
        </div>
        <p className="video-intro fade-in-up" style={{ animationDelay: '0.4s' }}>
          Там ще разбереш:
        </p>
        <div className="video-container fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="wistia-embed">
            <script src="https://fast.wistia.com/player.js" async></script>
            <script src="https://fast.wistia.com/embed/lnr5vod4op.js" async type="module"></script>
            <wistia-player media-id="lnr5vod4op" aspect="1.8285714285714285"></wistia-player>
          </div>
        </div>
        <button className="primary-cta-button fade-in-up" style={{ animationDelay: '0.8s' }} onClick={scrollToTickets}>
          РЕЗЕРВИРАЙ
        </button>
      </div>
    </section>
  );
};

export default VideoSection;
