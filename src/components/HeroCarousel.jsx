import React, { useRef } from "react";
import "./css/HeroCarousel.css";

const SLIDES = [
  { id: 1, image: "/src/assets/hero-1.jpg", },
  { id: 2, image: "/src/assets/hero-2.jpg", },
  { id: 3, image: "/src/assets/hero-3.jpg", },
  { id: 4, image: "/src/assets/hero-4.jpg", },
  { id: 5, image: "/src/assets/hero-5.jpg", },
  { id: 6, image: "/src/assets/hero-6.jpg",  }
];

export default function HeroCarousel() {
  const scrollerRef = useRef(null);

  // Scroll by one visible card width (we show 3 cards in desktop)
  const scrollByCard = (dir = 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const slide = scroller.querySelector(".hero-slide");
    const gap = parseInt(getComputedStyle(scroller).getPropertyValue("gap")) || 16;
    const step = Math.round(slide.getBoundingClientRect().width + gap);
    scroller.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="hero-section">
      <button className="scroll-btn left" aria-label="Scroll left" onClick={() => scrollByCard(-1)}>‹</button>

      <div className="hero-inner">
        <div className="hero-scroll" ref={scrollerRef}>
          {SLIDES.map((s) => (
            <div key={s.id} className="hero-slide" style={{ backgroundImage: `url(${s.image})` }}>
              <div className="slide-overlay">
                <h3 className="slide-title">{s.title}</h3>
                <p className="slide-sub">{s.subtitle}</p>
                <button className="hero-cta">{s.cta}</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="scroll-btn right" aria-label="Scroll right" onClick={() => scrollByCard(1)}>›</button>
    </section>
  );
}
