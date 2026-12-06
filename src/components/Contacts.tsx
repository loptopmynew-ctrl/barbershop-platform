
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Phone,
  Instagram,
  MessageCircle,
  Navigation,
  CalendarDays
} from "lucide-react";
import "./Contacts.css";

const workingHours = [
  { day: "Понедельник — Пятница", time: "10:00 — 21:00" },
  { day: "Суббота", time: "10:00 — 20:00" },
  { day: "Воскресенье", time: "11:00 — 18:00" }
];

export default function Contacts() {
  return (
    <section className="contacts section" id="contacts">
      <div className="container">
        <div className="contacts-heading">
          <div className="section-label">FIND YOUR WAY</div>

          <h2 className="section-title">
            МЫ ЖДЁМ
            <br />
            <span className="accent">ТЕБЯ.</span>
          </h2>

          <p className="section-description">
            Выбирай удобное время, приезжай и наслаждайся
            атмосферой настоящего барбершопа.
          </p>
        </div>

        <div className="contacts-layout">
          <div className="contacts-information">
            <article className="contact-card">
              <div className="contact-card-icon">
                <MapPin size={22} />
              </div>

              <div className="contact-card-content">
                <span className="contact-card-label">НАШ АДРЕС</span>
                <h3>Укажем адрес барбершопа</h3>
                <p>Город, улица и номер здания</p>
              </div>

              <Navigation size={18} className="contact-card-arrow" />
            </article>

            <article className="contact-card">
              <div className="contact-card-icon">
                <Phone size={22} />
              </div>

              <div className="contact-card-content">
                <span className="contact-card-label">ТЕЛЕФОН</span>
                <h3>+380 XX XXX XX XX</h3>
                <p>Номер для связи и консультаций</p>
              </div>

              <ArrowUpRight size={18} className="contact-card-arrow" />
            </article>

            <article className="contact-card">
              <div className="contact-card-icon">
                <Clock3 size={22} />
              </div>

              <div className="contact-card-content">
                <span className="contact-card-label">ГРАФИК РАБОТЫ</span>

                <div className="contacts-hours">
                  {workingHours.map((item) => (
                    <div className="contacts-hours-row" key={item.day}>
                      <span>{item.day}</span>
                      <strong>{item.time}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <div className="contacts-social">
              <span>МЫ В СОЦСЕТЯХ</span>

              <div className="contacts-social-links">
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <Instagram size={19} />
                </a>

                <a href="https://t.me/" target="_blank" rel="noreferrer" aria-label="Telegram">
                  <MessageCircle size={19} />
                </a>
              </div>
            </div>
          </div>

          <div className="contacts-map-wrapper">
            <div className="contacts-map-placeholder">
              <div className="contacts-map-grid" />

              <div className="contacts-map-content">
                <div className="contacts-map-pin">
                  <MapPin size={27} />
                </div>

                <span className="contacts-map-brand">CUTLINE</span>
                <h3>Твоя точка стиля.</h3>
                <p>Здесь появится карта с реальным адресом барбершопа.</p>

                <a href="#booking" className="button contacts-map-button">
                  Проложить маршрут
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            <div className="contacts-map-caption">
              <span>VISIT CUTLINE</span>
              <span>EST. 2026</span>
            </div>
          </div>
        </div>

        <div className="contacts-booking-banner">
          <div className="contacts-booking-icon">
            <CalendarDays size={25} />
          </div>

          <div className="contacts-booking-text">
            <span>YOUR NEXT APPOINTMENT</span>
            <h3>Время обновить свой стиль.</h3>
          </div>

          <a href="#booking" className="button contacts-booking-button">
            Записаться онлайн
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
