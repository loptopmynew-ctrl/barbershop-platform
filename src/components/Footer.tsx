
import {
  ArrowUpRight,
  Instagram,
  MessageCircle,
  Scissors,
  MapPin,
  Phone,
  Clock3
} from "lucide-react";
import "./Footer.css";

const footerNavigation = [
  { label: "Главная", href: "#home" },
  { label: "Услуги", href: "#services" },
  { label: "Мастера", href: "#barbers" },
  { label: "Галерея", href: "#gallery" },
  { label: "О нас", href: "#about" },
  { label: "Контакты", href: "#contacts" }
];

const footerContacts = {
  address: "Адрес барбершопа",
  phone: "+380 XX XXX XX XX",
  phoneLink: "",
  workingHours: "Ежедневно, по расписанию",
  instagram: "",
  telegram: ""
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const hasInstagram = Boolean(footerContacts.instagram);
  const hasTelegram = Boolean(footerContacts.telegram);
  const hasPhone = Boolean(footerContacts.phoneLink);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a href="#home" className="footer-brand" aria-label="CUTLINE — на главную">
              <span className="footer-brand-icon">
                <Scissors size={23} aria-hidden="true" />
              </span>

              <span className="footer-brand-name">
                CUT<span>LINE</span>.
              </span>
            </a>

            <p className="footer-description">
              Пространство мужского стиля, уверенности
              и внимания к деталям. Твой образ — наше мастерство.
            </p>

            <div className="footer-socials">
              {hasInstagram && (
                <a
                  href={footerContacts.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram CUTLINE"
                >
                  <Instagram size={19} aria-hidden="true" />
                </a>
              )}

              {hasTelegram && (
                <a
                  href={footerContacts.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram CUTLINE"
                >
                  <MessageCircle size={19} aria-hidden="true" />
                </a>
              )}

              {!hasInstagram && !hasTelegram && (
                <span className="footer-social-placeholder">
                  Социальные сети скоро появятся
                </span>
              )}
            </div>
          </div>

          <div className="footer-navigation-column">
            <h3 className="footer-column-title">НАВИГАЦИЯ</h3>

            <nav className="footer-navigation" aria-label="Навигация в подвале сайта">
              {footerNavigation.map((item) => (
                <a href={item.href} key={item.href}>
                  {item.label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-contacts-column">
            <h3 className="footer-column-title">КОНТАКТЫ</h3>

            <div className="footer-contact-item">
              <MapPin size={17} aria-hidden="true" />
              <span>{footerContacts.address}</span>
            </div>

            <div className="footer-contact-item">
              <Phone size={17} aria-hidden="true" />

              {hasPhone ? (
                <a href={`tel:${footerContacts.phoneLink}`}>
                  {footerContacts.phone}
                </a>
              ) : (
                <span>{footerContacts.phone}</span>
              )}
            </div>

            <div className="footer-contact-item">
              <Clock3 size={17} aria-hidden="true" />
              <span>{footerContacts.workingHours}</span>
            </div>

            <a href="#contacts" className="footer-contact-link">
              Подробнее о контактах
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-booking">
          <div>
            <span className="footer-booking-label">
              READY FOR A NEW LOOK?
            </span>

            <h3>Твой стиль начинается здесь.</h3>
          </div>

          <a href="#booking" className="button footer-booking-button">
            Записаться онлайн
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} CUTLINE. Все права защищены.</p>

          <span className="footer-bottom-center">
            CRAFTED FOR MEN
          </span>

          <a href="#home" className="footer-back-top">
            НАВЕРХ
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
