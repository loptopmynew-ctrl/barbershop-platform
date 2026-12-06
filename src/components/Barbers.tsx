
import {
  ArrowUpRight,
  Scissors,
  Star
} from "lucide-react";

import "./Barbers.css";

const barbers = [
  {
    id: "01",
    name: "Александр",
    surname: "Мельник",
    role: "TOP BARBER",
    experience: "8 лет опыта",
    specialty: "Классические стрижки и точные фейды",
    rating: "4.9",
    reviews: 124,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "02",
    name: "Максим",
    surname: "Коваленко",
    role: "SENIOR BARBER",
    experience: "6 лет опыта",
    specialty: "Современные стрижки и оформление бороды",
    rating: "5.0",
    reviews: 98,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "03",
    name: "Дмитрий",
    surname: "Шевченко",
    role: "BARBER",
    experience: "4 года опыта",
    specialty: "Текстурные стрижки и индивидуальный стиль",
    rating: "4.9",
    reviews: 76,
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85"
  }
];

export default function Barbers() {
  return (
    <section className="barbers section" id="barbers">
      <div className="container">
        <div className="barbers-heading">
          <div className="section-label">MEET THE TEAM</div>

          <h2 className="section-title">
            ЛЮДИ, КОТОРЫЕ
            <br />
            <span className="accent">СОЗДАЮТ СТИЛЬ.</span>
          </h2>

          <p className="section-description">
            За каждым идеальным образом стоит мастер,
            который знает своё дело. Познакомься с нашей командой.
          </p>
        </div>

        <div className="barbers-grid">
          {barbers.map((barber) => (
            <article className="barber-card" key={barber.id}>
              <div className="barber-image-wrapper">
                <img
                  src={barber.image}
                  alt={`Портрет мастера ${barber.name} ${barber.surname}`}
                  className="barber-image"
                  loading="lazy"
                  decoding="async"
                />

                <div
                  className="barber-image-overlay"
                  aria-hidden="true"
                />

                <span className="barber-number">
                  {barber.id}
                </span>

                <span className="barber-role">
                  {barber.role}
                </span>

                <a
                  href="#booking"
                  className="barber-image-action"
                  aria-label={`Записаться к мастеру ${barber.name} ${barber.surname}`}
                >
                  <ArrowUpRight size={22} aria-hidden="true" />
                </a>
              </div>

              <div className="barber-info">
                <div className="barber-name-row">
                  <div>
                    <h3 className="barber-name">
                      {barber.name}
                    </h3>

                    <p className="barber-surname">
                      {barber.surname}
                    </p>
                  </div>

                  <div
                    className="barber-rating"
                    aria-label={`Рейтинг ${barber.rating} из 5`}
                  >
                    <Star
                      size={14}
                      fill="currentColor"
                      aria-hidden="true"
                    />
                    <span>{barber.rating}</span>
                  </div>
                </div>

                <div className="barber-experience">
                  <Scissors size={14} aria-hidden="true" />

                  <span>{barber.experience}</span>

                  <span className="barber-reviews">
                    {barber.reviews} отзывов
                  </span>
                </div>

                <p className="barber-specialty">
                  {barber.specialty}
                </p>

                <a
                  href="#booking"
                  className="barber-booking"
                  aria-label={`Выбрать мастера ${barber.name} ${barber.surname}`}
                >
                  ВЫБРАТЬ МАСТЕРА
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="barbers-footer">
          <div className="barbers-footer-text">
            <span className="barbers-footer-label">
              YOUR STYLE. OUR CRAFT.
            </span>

            <p>
              Твой образ начинается с правильного мастера.
            </p>
          </div>

          <a
            href="#booking"
            className="button button-outline barbers-all-button"
          >
            Выбрать мастера
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
