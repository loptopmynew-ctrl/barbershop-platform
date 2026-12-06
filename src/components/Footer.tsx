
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

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a href="#home" className="footer-brand">
              <span className="footer-brand-icon">
                <Scissors size={23} />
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
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={19} />
              </a>

              <a
                href="https://t.me/"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
              >
                <MessageCircle size={19} />
              </a>
            </div>
          </div>

          <div className="footer-navigation-column">
            <h3 className="footer-column-title">НАВИГАЦИЯ</h3>

            <nav className="footer-navigation">
              {footerNavigation.map((item) => (
                <a href={item.href} key={item.href}>
                  {item.label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-contacts-column">
            <h3 className="footer-column-title">КОНТАКТЫ</h3>

            <div className="footer-contact-item">
              <MapPin size={17} />
              <span>Адрес барбершопа</span>
            </div>

            <div className="footer-contact-item">
              <Phone size={17} />
              <span>+380 XX XXX XX XX</span>
            </div>

            <div className="footer-contact-item">
              <Clock3 size={17} />
              <span>Ежедневно, по расписанию</span>
            </div>

            <a href="#contacts" className="footer-contact-link">
              Подробнее о контактах
              <ArrowUpRight size={15} />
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
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} CUTLINE. Все права защищены.</p>

          <span className="footer-bottom-center">
            CRAFTED FOR MEN
          </span>

          <a href="#home" className="footer-back-top">
            НАВЕРХ
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
