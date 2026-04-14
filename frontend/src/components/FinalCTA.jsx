import React from 'react';
import './FinalCTA.css';

const FinalCTA = () => {
  const scrollToTickets = () => {
    const ticketsSection = document.getElementById('tickets');
    if (ticketsSection) {
      ticketsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="final-cta section-padding">
      <div className="cta-background">
        <div className="gradient-overlay"></div>
      </div>
      <div className="container">
        <div className="cta-content fade-in-up">
          <h2 className="cta-title">
            Готов ли си да освободиш времето и да създадеш живота за, който мечтаеш?
          </h2>
          <p className="cta-description">
            Единственият начин да излезеш от капана е да вземеш решение, когато е неудобно.<br />
            <span className="emphasis">Точно защото е неудобно.</span>
          </p>
          <button className="final-cta-button" onClick={scrollToTickets}>
            РЕЗЕРВИРАЙ
          </button>
          <div className="guarantee">
            <p>Пълна гаранция за удовлетворение | Без риск | Без скрити такси</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
