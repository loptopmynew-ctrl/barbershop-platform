
import {
  ArrowUpRight,
  Award,
  Clock3,
  Scissors,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import "./About.css";

const advantages = [
  {
    icon: Award,
    number: "01",
    title: "Опытные мастера",
    description:
      "Профессионалы, которые постоянно развивают навыки и следят за современными тенденциями."
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Высокие стандарты",
    description:
      "Внимание к чистоте, инструментам, качеству обслуживания и каждой детали."
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Индивидуальный стиль",
    description:
      "Подбираем форму стрижки и образ с учётом твоих пожеланий и особенностей."
  },
  {
    icon: Clock3,
    number: "04",
    title: "Твоё время важно",
    description:
      "Удобная онлайн-запись помогает выбрать мастера и подходящее время заранее."
  }
];

const statistics = [
  { value: "5+", label: "ЛЕТ ОПЫТА" },
  { value: "3", label: "ПРОФЕССИОНАЛЬНЫХ МАСТЕРА" },
  { value: "1K+", label: "ДОВОЛЬНЫХ КЛИЕНТОВ" }
];

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-intro">
          <div className="about-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1400&q=85"
              alt="Интерьер барбершопа CUTLINE"
              className="about-image"
              loading="lazy"
              decoding="async"
            />

            <div className="about-image-overlay" />

            <div className="about-image-caption">
              <span>THE ART OF GROOMING</span>
              <span className="about-caption-line" />
              <span>CUTLINE · EST. 2026</span>
            </div>

            <div className="about-image-badge">
              <Scissors size={19} strokeWidth={1.6} />
              <span>CRAFTED FOR MEN</span>
            </div>
          </div>

          <div className="about-content">
            <div className="section-label">ABOUT CUTLINE</div>

            <h2 className="section-title">
              БОЛЬШЕ,
              <br />
              ЧЕМ ПРОСТО
              <br />
              <span className="accent">СТРИЖКА.</span>
            </h2>

            <p className="about-lead">
              CUTLINE — пространство мужского стиля,
              уверенности и внимания к деталям.
            </p>

            <p className="about-description">
              Мы верим, что хороший внешний вид начинается
              с правильного отношения к себе. Поэтому для нас
              каждая стрижка — это не просто услуга, а работа
              над образом, в котором ты чувствуешь себя уверенно.
            </p>

            <p className="about-description">
              Профессиональные мастера, качественные инструменты
              и комфортная атмосфера делают каждый визит
              особенным.
            </p>

            <a href="#booking" className="button about-button">
              Записаться к мастеру
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="about-statistics">
          {statistics.map((item) => (
            <div className="about-statistic" key={item.label}>
              <span className="about-statistic-value">{item.value}</span>
              <span className="about-statistic-label">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="about-advantages">
          <div className="about-advantages-heading">
            <div>
              <div className="section-label">WHY CUTLINE</div>
              <h3 className="about-advantages-title">
                НАШИ ПРИНЦИПЫ.
              </h3>
            </div>

            <p>
              Качество складывается из мелочей.
              И мы не собираемся ими пренебрегать.
            </p>
          </div>

          <div className="about-advantages-grid">
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <article className="about-advantage" key={item.number}>
                  <div className="about-advantage-top">
                    <span>{item.number}</span>
                    <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
