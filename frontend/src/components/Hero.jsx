import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-background">
        <div className="gradient-overlay"></div>
        <div className="pattern-overlay"></div>
      </div>
      <div className="hero-content container">
        <h1 className="hero-title fade-in-up">
          Писна ли ти бизнесът да зависи от теб?
        </h1>
        <h2 className="hero-subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
          БИЗНЕС РЕСТАРТ
        </h2>
        <p className="hero-description fade-in-up" style={{ animationDelay: '0.4s' }}>
          Един ден, в който спираш хаоса и започваш да управляваш, а не да гасиш пожари
        </p>
        <div className="hero-divider fade-in" style={{ animationDelay: '0.6s' }}></div>
        <div className="hero-problem fade-in-up" style={{ animationDelay: '0.8s' }}>
          <h3>Не си начинаещ.</h3>
          <h3>Вече знаеш как се прави бизнес.</h3>
          <h3 className="highlight">Но защо още не се получава както искаш?</h3>
        </div>
        <div className="hero-pain-points fade-in-up" style={{ animationDelay: '1s' }}>
          <div className="pain-point">
            <span className="bullet">•</span>
            <p>Работиш повече от всички в твоята компания</p>
          </div>
          <div className="pain-point">
            <span className="bullet">•</span>
            <p>Бизнесът зависи изцяло от теб</p>
          </div>
          <div className="pain-point">
            <span className="bullet">•</span>
            <p>Напрежението нараства с всяка година</p>
          </div>
          <div className="pain-point">
            <span className="bullet">•</span>
            <p>Даваш всичко от себе си, но резултатът не те устройва</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
