import React from 'react';
import { Check } from 'lucide-react';
import './ForYou.css';

const ForYou = () => {
  return (
    <section className="for-you section-padding">
      <div className="container">
        <h2 className="section-title fade-in-up">
          ТОВА СЪБИТИЕ Е ЗА ТЕБ, АКО…
        </h2>
        <div className="intro-text fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p>
            Ти си собственик на бизнес от поне 5 до 10 години. Не стартираш от нулата.
            Имаш клиенти, имаш екип, имаш приходи. Бизнесът ти функционира, но функционира само ако ти си наоколо. 
            Работиш всеки ден без почивка и всички задачи трябва да минават през теб…
          </p>
        </div>
        <div className="checkpoints">
          <div className="checkpoint fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="check-icon">
              <Check size={28} />
            </div>
            <p>Телефонът ти звъни дори когато си на вечеря със семейството си</p>
          </div>
          <div className="checkpoint fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="check-icon">
              <Check size={28} />
            </div>
            <p>Взимаш решения от болнично легло, от плаж или от рождения ден на детето си</p>
          </div>
          <div className="checkpoint fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="check-icon">
              <Check size={28} />
            </div>
            <p>Имаш екип, но накрая ти свършваш 95% от работата, защото просто е „по-бързо да го направиш сам"</p>
          </div>
          <div className="checkpoint fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="check-icon">
              <Check size={28} />
            </div>
            <p>Бизнесът расте, но с него расте и изтощението, а не свободата, която той трябваше да ти даде</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForYou;
