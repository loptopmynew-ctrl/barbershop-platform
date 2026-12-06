
import {
  ArrowUpRight,
  Scissors,
  Sparkles,
  UserRound,
  Crown,
  Clock3
} from "lucide-react";

import "./Services.css";

const services = [
  {
    number: "01",
    icon: Scissors,
    name: "Мужская стрижка",
    description:
      "Индивидуальный подбор формы, точная работа с деталями и укладка.",
    price: "600 ₴",
    duration: "45 мин",
    popular: true
  },
  {
    number: "02",
    icon: UserRound,
    name: "Стрижка машинкой",
    description:
      "Аккуратная стрижка с использованием профессиональной машинки.",
    price: "400 ₴",
    duration: "30 мин",
    popular: false
  },
  {
    number: "03",
    icon: Sparkles,
    name: "Оформление бороды",
    description:
      "Моделирование формы, контуры и уход за бородой.",
    price: "350 ₴",
    duration: "30 мин",
    popular: false
  },
  {
    number: "04",
    icon: Crown,
    name: "Комплексный уход",
    description:
      "Мужская стрижка, оформление бороды и профессиональная укладка.",
    price: "850 ₴",
    duration: "75 мин",
    popular: false
  }
];

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="services-heading">
          <div className="section-label">OUR SERVICES</div>

          <h2 className="section-title">
            УХОД, КОТОРЫЙ
            <br />
            <span className="accent">ГОВОРИТ ЗА ТЕБЯ.</span>
          </h2>

          <p className="section-description">
            Никаких компромиссов. Только качественный сервис,
            профессиональные инструменты и внимание к деталям.
          </p>
        </div>

        <div className="services-grid" role="list">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                className="service-card"
                key={service.number}
                role="listitem"
              >
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  {service.popular && (
                    <span className="service-popular">
                      ПОПУЛЯРНОЕ
                    </span>
                  )}
                </div>

                <div className="service-icon" aria-hidden="true">
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <h3 className="service-name">
                  {service.name}
                </h3>

                <p className="service-description">
                  {service.description}
                </p>

                <div className="service-card-bottom">
                  <div className="service-price">
                    {service.price}
                  </div>

                  <div
                    className="service-duration"
                    aria-label={`Продолжительность: ${service.duration}`}
                  >
                    <Clock3 size={14} aria-hidden="true" />
                    <span>{service.duration}</span>
                  </div>
                </div>

                <a
                  href="#booking"
                  className="service-booking"
                  aria-label={`Записаться на услугу: ${service.name}`}
                >
                  ЗАПИСАТЬСЯ
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        <p className="services-note">
          * Стоимость и продолжительность услуг указаны для демонстрации.
        </p>
      </div>
    </section>
  );
}
