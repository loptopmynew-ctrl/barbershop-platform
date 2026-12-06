
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Scissors,
  Star
} from "lucide-react";

import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <img
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2400&q=90"
          alt=""
          aria-hidden="true"
          className="hero-image"
          fetchPriority="high"
          loading="eager"
        />
      </div>

      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            <span>PREMIUM BARBER EXPERIENCE</span>
          </div>

          <h1 className="hero-title">
            СТИЛЬ —
            <br />
            ЭТО <span>ХАРАКТЕР.</span>
          </h1>

          <p className="hero-description">
            Искусство мужского стиля начинается с деталей.
            Профессиональные мастера, индивидуальный подход
            и безупречный результат.
          </p>

          <div className="hero-actions">
            <a href="#booking" className="button hero-primary-button">
              Записаться онлайн
              <ArrowUpRight size={18} />
            </a>

            <a href="#services" className="hero-secondary-button">
              Наши услуги
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-bottom">
            <div className="hero-features">
              <div className="hero-feature">
                <Scissors size={19} />
                <span>Профессиональные мастера</span>
              </div>

              <div className="hero-feature">
                <Star size={17} />
                <span>Премиальный сервис</span>
              </div>
            </div>

            <div className="hero-counter">
              <span className="hero-counter-number">01</span>
              <span className="hero-counter-divider" />
              <span className="hero-counter-total">01</span>
            </div>
          </div>
        </div>

        <div className="hero-side-label">
          <span>CRAFTED FOR MEN</span>
          <span className="hero-side-line" />
          <span>EST. 2026</span>
        </div>

        <a href="#services" className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
      </div>

      <div className="hero-bottom-gradient" aria-hidden="true" />
    </section>
  );
}
