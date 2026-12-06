
import { useState } from "react";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import "./Gallery.css";

const galleryImages = [
  {
    id: "01",
    category: "HAIRCUT",
    title: "Современная классика",
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "02",
    category: "FADE",
    title: "Идеальный фейд",
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "03",
    category: "BEARD",
    title: "Точность в деталях",
    image:
      "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "04",
    category: "STYLE",
    title: "Индивидуальный стиль",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "05",
    category: "DETAILS",
    title: "Работа мастера",
    image:
      "https://images.unsplash.com/photo-1593702275687-f8b402bf1c74?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "06",
    category: "EXPERIENCE",
    title: "Атмосфера CUTLINE",
    image:
      "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1200&q=85"
  }
];

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<number | null>(null);

  const closeGallery = () => setActiveImage(null);

  const showPrevious = () => {
    setActiveImage((current) =>
      current === null
        ? null
        : (current - 1 + galleryImages.length) % galleryImages.length
    );
  };

  const showNext = () => {
    setActiveImage((current) =>
      current === null
        ? null
        : (current + 1) % galleryImages.length
    );
  };

  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <div className="gallery-heading">
          <div className="section-label">OUR PORTFOLIO</div>

          <h2 className="section-title">
            ИСКУССТВО
            <br />
            <span className="accent">В КАЖДОЙ ДЕТАЛИ.</span>
          </h2>

          <p className="section-description">
            Каждый образ — результат мастерства, внимания
            к деталям и индивидуального подхода.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((item, index) => (
            <button
              type="button"
              className={`gallery-item gallery-item-${index + 1}`}
              key={item.id}
              onClick={() => setActiveImage(index)}
              aria-label={`Открыть фотографию: ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="gallery-image"
                loading="lazy"
              />

              <span className="gallery-item-overlay" />

              <span className="gallery-item-number">{item.id}</span>

              <span className="gallery-item-content">
                <span className="gallery-category">{item.category}</span>
                <span className="gallery-item-title">{item.title}</span>
              </span>

              <span className="gallery-item-action">
                <ArrowUpRight size={21} />
              </span>
            </button>
          ))}
        </div>

        <div className="gallery-footer">
          <p>CRAFTED WITH PRECISION. CREATED WITH PASSION.</p>
          <span>01 — 06</span>
        </div>
      </div>

      {activeImage !== null && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фотографии"
          onClick={closeGallery}
        >
          <button
            type="button"
            className="gallery-close"
            onClick={closeGallery}
            aria-label="Закрыть"
          >
            <X size={25} />
          </button>

          <button
            type="button"
            className="gallery-navigation gallery-previous"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Предыдущая фотография"
          >
            <ChevronLeft size={28} />
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={galleryImages[activeImage].image}
              alt={galleryImages[activeImage].title}
            />
            <div className="gallery-lightbox-caption">
              <span>{galleryImages[activeImage].category}</span>
              <p>{galleryImages[activeImage].title}</p>
            </div>
          </div>

          <button
            type="button"
            className="gallery-navigation gallery-next"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Следующая фотография"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}
