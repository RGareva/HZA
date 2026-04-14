import React from 'react';
import './SystemSection.css';

const SystemSection = () => {
  const scrollToTickets = () => {
    const ticketsSection = document.getElementById('tickets');
    if (ticketsSection) {
      ticketsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="system-section section-padding">
      <div className="system-background">
        <img 
          src="https://customer-assets.emergentagent.com/job_biznes-sobstvenici/artifacts/gv5xhu1z_image.png" 
          alt="System Background" 
          className="background-image"
        />
        <div className="overlay"></div>
      </div>
      <div className="container">
        <h2 className="section-title fade-in-up">
          Представям Ти Системата за Оперативна Автономност
        </h2>
        <p className="section-subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
          Структуриран метод за трансформиране на бизнес, изграден около собственика, в бизнес, изграден около процеси.
        </p>
        
        <div className="system-cards">
          <div className="system-card fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="card-number">01</div>
            <h3>Ще разбереш какви инструменти за управление на бизнеса съществуват</h3>
            <p>
              Ще преминем през конкретните системи, методи и инструменти, които превръщат хаотичния оперативен бизнес в предвидима машина. 
              Не теория а реални инструменти, които собственици като теб прилагат и вече не са единствената точка, без която нищо не се случва.
            </p>
            <div className="benefit">
              <span className="benefit-label">Полза:</span> За пръв път виждаш цялата картина на това, което е възможно. Знаеш какво съществува, 
              как се казва и как изглежда приложено на практика.
            </div>
          </div>

          <div className="system-card fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="card-number">02</div>
            <h3>Ще разбереш къде и защо е забуксувал бизнесът ти</h3>
            <p>
              Чрез конкретни въпроси и диагностика ще идентифицираш точните места, в които бизнесът ти губи скорост, пари и твоето лично внимание. 
              Не усещания, а ясни показатели, кой процес липсва, кое решение никой освен теб не може да вземе и откъде изтича ресурсът.
            </p>
            <div className="benefit">
              <span className="benefit-label">Полза:</span> Спираш да гасиш пожари на тъмно. Имаш точна диагноза и тя е по-ценна от всяко решение, 
              взето без нея.
            </div>
          </div>

          <div className="system-card fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="card-number">03</div>
            <h3>Ще си тръгнеш с конкретен план за действие в следващите 28 дни</h3>
            <p>
              В края на деня не затваряш тетрадката с добри намерения. Изграждаш 28-дневен план с точно определени стъпки, приоритети и измерими резултати. 
              Знаеш с какво започваш утре сутринта и какво трябва да се случи до края на следващия месец, не "някой ден".
            </p>
            <div className="benefit">
              <span className="benefit-label">Полза:</span> Излизаш от деня не се с губа. Напускаш с конкретен 
              ангажимент към себе си и структура, която да те държи след като вратата се затвори.
            </div>
          </div>
        </div>

        <button className="primary-cta-button fade-in-up" style={{ animationDelay: '0.6s' }} onClick={scrollToTickets}>
          РЕЗЕРВИРАЙ
        </button>
      </div>
    </section>
  );
};

export default SystemSection;
