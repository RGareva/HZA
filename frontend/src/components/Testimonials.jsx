import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const videos = [
    "https://www.youtube.com/embed/Xb7Ewm17p_c",
    "https://www.youtube.com/embed/yvALfrMRexo",
    "https://www.youtube.com/embed/vuQ68y2cxd4",
    "https://www.youtube.com/embed/s2CpjcySYzI",
    "https://www.youtube.com/embed/-cUiFFdQvd8"
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % videos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + videos.length) % videos.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="testimonials section-padding">
      <div className="container">
        <h2 className="section-title fade-in-up">
          Ето мнения на участници след Business ReStart
        </h2>
        
        <div className="carousel-container fade-in-up" style={{ animationDelay: '0.2s' }}>
          <button className="carousel-button prev" onClick={prevSlide} aria-label="Previous video">
            <ChevronLeft size={32} />
          </button>

          <div className="carousel-wrapper">
            <div className="carousel-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {videos.map((video, index) => (
                <div key={index} className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}>
                  <div className="video-wrapper">
                    <iframe
                      src={video}
                      title={`Testimonial ${index + 1}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="carousel-button next" onClick={nextSlide} aria-label="Next video">
            <ChevronRight size={32} />
          </button>
        </div>

        <div className="carousel-dots">
          {videos.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to video ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
