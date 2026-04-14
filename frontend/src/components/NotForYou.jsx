import React from 'react';
import { X } from 'lucide-react';
import './NotForYou.css';

const NotForYou = () => {
  return (
    <section className="not-for-you section-padding">
      <div className="container">
        <h2 className="section-title fade-in-up">
          ТОВА СЪБИТИЕ НЕ Е ЗА ТЕБ, АКО…
        </h2>
        <div className="not-checkpoints">
          <div className="not-checkpoint fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="x-icon">
              <X size={28} />
            </div>
            <p>Все още мислиш дали изобщо да започнеш бизнес</p>
          </div>
          <div className="not-checkpoint fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="x-icon">
              <X size={28} />
            </div>
            <p>
              Търсиш бързо решение без реално усилие<br />
              <span className="sub-text">(такова няма — и тук няма да ти обещаем обратното)</span>
            </p>
          </div>
          <div className="not-checkpoint fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="x-icon">
              <X size={28} />
            </div>
            <p>
              Не си готов да промениш начина, по който работиш<br />
              <span className="sub-text">и очакваш различен резултат със същите действия</span>
            </p>
          </div>
          <div className="not-checkpoint fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="x-icon">
              <X size={28} />
            </div>
            <p>
              Смяташ, че проблемът е в хората, пазара или обстоятелствата<br />
              <span className="sub-text">вместо да погледнеш какво зависи от теб</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotForYou;
