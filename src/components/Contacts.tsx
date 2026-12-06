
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

const contacts = {
  address: "Укажем адрес барбершопа",
  city: "Город, улица и номер здания",
  phone: "+380 XX XXX XX XX",
  phoneLink: "",
  instagram: "",
  telegram: "",
  mapUrl: ""
};

export default function Contacts() {
  const hasPhone = Boolean(contacts.phoneLink);
  const hasInstagram = Boolean(contacts.instagram);
  const hasTelegram = Boolean(contacts.telegram);
  const hasMap = Boolean(contacts.mapUrl);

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
                <MapPin size={22} aria-hidden="true" />
              </div>

              <div className="contact-card-content">
                <span className="contact-card-label">НАШ АДРЕС</span>
                <h3>{contacts.address}</h3>
                <p>{contacts.city}</p>
              </div>

              <Navigation
                size={18}
                className="contact-card-arrow"
                aria-hidden="true"
              />
            </article>

            <article className="contact-card">
              <div className="contact-card-icon">
                <Phone size={22} aria-hidden="true" />
              </div>

              <div className="contact-card-content">
                <span className="contact-card-label">ТЕЛЕФОН</span>

                <h3>
                  {hasPhone ? (
                    <a href={`tel:${contacts.phoneLink}`}>
                      {contacts.phone}
                    </a>
                  ) : (
                    contacts.phone
                  )}
                </h3>

                <p>Номер для связи и консультаций</p>
              </div>

              <ArrowUpRight
                size={18}
                className="contact-card-arrow"
                aria-hidden="true"
              />
            </article>

            <article className="contact-card">
              <div className="contact-card-icon">
                <Clock3 size={22} aria-hidden="true" />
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
                {hasInstagram && (
                  <a
                    href={contacts.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram CUTLINE"
                  >
                    <Instagram size={19} aria-hidden="true" />
                  </a>
                )}

                {hasTelegram && (
                  <a
                    href={contacts.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Telegram CUTLINE"
                  >
                    <MessageCircle size={19} aria-hidden="true" />
                  </a>
                )}

                {!hasInstagram && !hasTelegram && (
                  <span className="contacts-social-placeholder">
                    Ссылки появятся после настройки аккаунтов
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="contacts-map-wrapper">
            <div className="contacts-map-placeholder">
              <div className="contacts-map-grid" />

              <div className="contacts-map-content">
                <div className="contacts-map-pin">
                  <MapPin size={27} aria-hidden="true" />
                </div>

                <span className="contacts-map-brand">CUTLINE</span>
                <h3>Твоя точка стиля.</h3>
                <p>
                  Здесь появится карта с реальным адресом барбершопа.
                </p>

                {hasMap ? (
                  <a
                    href={contacts.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button contacts-map-button"
                  >
                    Проложить маршрут
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="contacts-map-unavailable">
                    Карта появится после добавления адреса
                  </span>
                )}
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
            <CalendarDays size={25} aria-hidden="true" />
          </div>

          <div className="contacts-booking-text">
            <span>YOUR NEXT APPOINTMENT</span>
            <h3>Время обновить свой стиль.</h3>
          </div>

          <a href="#booking" className="button contacts-booking-button">
            Записаться онлайн
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
