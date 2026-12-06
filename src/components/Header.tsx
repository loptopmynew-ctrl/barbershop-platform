
import { useState } from "react";
import { Menu, X, Scissors } from "lucide-react";
import "./Header.css";

const navigation = [
  { label: "Главная", href: "#home" },
  { label: "Услуги", href: "#services" },
  { label: "Мастера", href: "#barbers" },
  { label: "Галерея", href: "#gallery" },
  { label: "О нас", href: "#about" },
  { label: "Контакты", href: "#contacts" }
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Scissors size={22} />
          </span>

          <span className="brand-name">
            CUT<span>LINE</span>
          </span>
        </a>

        <nav
          id="main-navigation"
          className={`navigation ${menuOpen ? "navigation-open" : ""}`}
          aria-label="Основная навигация"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="navigation-link"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#booking"
          className="header-booking"
          onClick={closeMenu}
        >
          Записаться
        </a>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
