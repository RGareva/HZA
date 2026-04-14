import React from "react";
import "./WhatIsEvent.css";

const WhatIsEvent = () => {
  return (
    <section className="what-is-event section-padding">
      <div className="container">
        <h2 className="section-title fade-in-up">Какво е това събитие?</h2>
        <div
          className="event-explanation fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <p className="big-text">Това не е лекция. Не е семинар.</p>
          <p className="big-text emphasis">
            И със сигурност не е мотивационен тренинг.
          </p>
          <p className="big-text highlight">
            Това е жива работа върху реални бизнеси.
          </p>
          <p className="description-event">
            Бизнес-разбори. Реални проблеми. Реални решения.
          </p>
          <p className="description emphasis">
            И възможност да видиш своя бизнес отстрани.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhatIsEvent;
