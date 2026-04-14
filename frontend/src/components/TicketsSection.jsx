import React from 'react';
import { Crown } from 'lucide-react';
import './TicketsSection.css';

const TicketsSection = () => {
  return (
    <section id="tickets" className="tickets-section section-padding">
      <div className="container">
        <div className="tickets-header fade-in-up">
          <h2 className="section-title">
            Сега трябва да вземеш решение.
          </h2>
          <p className="tickets-intro">
            Ще трансформираш ли бизнеса си напълно или ще продължиш по същия начин?
          </p>
          <p className="tickets-subtitle">
            Ако избираш първото има 3 начина по които да го направиш.
          </p>
          <h3 className="tickets-offer">
            Ето опциите с които може да се включиш на събитието "HAIVAZIAN ACADEMY RESTART"
          </h3>
        </div>

        <div className="tickets-grid">
          {/* Online Access */}
          <div className="ticket-card fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="ticket-header">
              <h3 className="ticket-title">ОНЛАЙН ДОСТЪП</h3>
              <p className="ticket-subtitle">За хората, които не могат да присъстват на живо</p>
            </div>
            <div className="ticket-price">
              <span className="old-price">47€</span>
              <span className="current-price">27€</span>
              <span className="price-note">цената важи до 30.04</span>
            </div>
            <div className="ticket-features">
              <p className="features-title">Включва:</p>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>Излъчване НА ЖИВО на цялото събитие</span>
              </div>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>Пълен запис</span>
              </div>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>Дигитална тетрадка ДНЕВНИК</span>
              </div>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>Достъп до Въпроси и Отговори сесията</span>
              </div>
            </div>
            <button className="ticket-button secondary">
              Резервирай Онлайн
            </button>
          </div>

          {/* Standard Ticket */}
          <div className="ticket-card featured fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="ticket-header">
              <h3 className="ticket-title">СТАНДАРТЕН БИЛЕТ</h3>
              <p className="ticket-subtitle">Пълното преживяване в залата</p>
            </div>
            <div className="ticket-price">
              <span className="old-price">147€</span>
              <span className="current-price">80€</span>
              <span className="price-note">цената важи до 30.04</span>
            </div>
            <div className="ticket-features">
              <p className="features-title">Всичко, което ти трябва:</p>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>Пълен достъп на живо</span>
              </div>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>Физическа тетрадка ДНЕВНИК</span>
              </div>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>Обяд</span>
              </div>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>2 кафе паузи</span>
              </div>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>Пълен запис</span>
              </div>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>2 нетуркинг сесии с други бизнес собственици</span>
              </div>
            </div>
            <button className="ticket-button primary">
              Резервирай сега
            </button>
          </div>

          {/* VIP Package */}
          <div className="ticket-card vip fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="vip-badge">
              <Crown size={20} />
              <span>VIP</span>
            </div>
            <div className="ticket-header">
              <h3 className="ticket-title">ВИП ПАКЕТ</h3>
              <p className="ticket-subtitle">Пълна трансформация с индивидуално внимание</p>
            </div>
            <div className="ticket-price">
              <span className="old-price">247€</span>
              <span className="current-price">147€</span>
              <span className="price-note">цената важи до 30.04</span>
            </div>
            <div className="ticket-features">
              <p className="features-title">ЕКСКЛУЗИВНИ БОНУСИ:</p>
              <div className="feature-item">
                <span className="check">✔</span>
                <span>Всичко от Стандартния пакет</span>
              </div>
              <div className="feature-item exclusive">
                <span className="check">✔</span>
                <span>ВИП места на първи ред (ексклузивно)</span>
              </div>
              <div className="feature-item exclusive">
                <span className="check">✔</span>
                <span>Обяд и вечеря с лектора (ексклузивно)</span>
              </div>
              <div className="feature-item exclusive">
                <span className="check">✔</span>
                <span>Възможност да бъдеш един от избраните за разбор сесия (40 - 60 мин)</span>
              </div>
              <div className="feature-item exclusive">
                <span className="check">✔</span>
                <span>Индивидуална онлайн 1:1 сесия - диагностика от 60 минути след събитието</span>
              </div>
            </div>
            <button className="ticket-button vip-button">
              <Crown size={20} />
              РЕЗЕРВИРАЙ ВИП БИЛЕТ
            </button>
            <div className="limited-spots">
              ⚠ САМО 10 МЕСТА НАЛИЧНИ
            </div>
          </div>
        </div>

        {/* Philip info repeat */}
        <div className="philip-info-repeat fade-in-up" style={{ animationDelay: '0.6s' }}>
          <h3>Здравей, аз съм Филип Хайвазян!</h3>
          <p className="subtitle">Експерт по Систематизации на Бизнеси</p>
          <p className="description">
            Бизнес консултант с повече от 30 години опит в реалния бизнес, благодарение на който, 
            имам отговорите за това как да преминете през всякакви трудности и да стигнете там, където желаете!
          </p>
          <div className="achievements-list">
            <p>Визионер на няколко бизнеса и начинания, най-важните от които са:</p>
            <div className="achievement">
              <span className="check">✔</span>
              <span>BOP (виртуални отдели за продажби)</span>
            </div>
            <div className="achievement">
              <span className="check">✔</span>
              <span>Съучредител и Ръководител на Българския офис-клуб на „Бизнес Бустер" – международна обучаваща и консалтинг компания с централен офис в Ню Йорк</span>
            </div>
          </div>
          <p className="mission">
            С мисия да променя света към по-добро, помагайки на предприемачи и бизнеси, да внедряват инструментите за управление на бизнеса, 
            за да са по-хармонични, организирани, ефективни и рентабилни.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TicketsSection;
