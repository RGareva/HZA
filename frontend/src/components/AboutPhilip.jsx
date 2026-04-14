import React from "react";
import "./AboutPhilip.css";

const AboutPhilip = () => {
  return (
    <section className="about-philip section-padding">
      <div className="container">
        <h2 className="section-title fade-in-up">
          Кой съм аз и защо да ми вярваш?
        </h2>
        <div className="about-content">
          {/* <div className="wrapper"> */}
          <div
            className="philip-image-large fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <img
              src="https://customer-assets.emergentagent.com/job_biznes-sobstvenici/artifacts/nir6wfop_b3748e66-493e-4060-988d-b4a8acc8bf44.png"
              alt="Филип Хайвазиан"
              className="philip-photo-large"
            />
          </div>

          <div className=" fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="greeting">
              <h3>Здравей, аз съм Филип Хайвазиан!</h3>
              <p className="subtitle">Експерт по Систематизации на Бизнеси</p>
            </div>
            <p className="description">
              Бизнес консултант с повече от 30 години опит в реалния бизнес,
              благодарение на който, имам отговорите за това как да премахнете
              през всякакви трудности и да стигнете там, където желаете!
            </p>
            <div className="achievements">
              <p className="achievement-title">
                Визионер на няколко бизнеса и начинания, най-важните от които
                са:
              </p>
              <div className="achievement-list">
                <div className="achievement-item">
                  <span className="check-mark">✔</span>
                  <span>ВОП (виртуални отдели за продажби)</span>
                </div>
                <div className="achievement-item">
                  <span className="check-mark">✔</span>
                  <span>
                    Създател и Ръководител на Българския офис-клуб на „Бизнес
                    Бустер" – международна обучаваща и консултант компания с
                    централен офис в Ню Йорк
                  </span>
                </div>
              </div>
            </div>
            <div className="mission">
              <p>
                С мисия да променя света към по-добро, помагайки на предприемачи
                и бизнеси да внедряват инструментите за управление на бизнеса,
                за да са по-хармонични, организирани, ефективни и рентабилни.
              </p>
            </div>
          </div>
        </div>
        {/* </div> */}
      </div>
    </section>
  );
};

export default AboutPhilip;
