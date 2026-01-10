import React, { useRef } from "react";
import "./css/HeroCarousel.css";
import hero1 from "../assets/hero-1.jpg";
import hero2 from "../assets/hero-2.jpg";
import hero3 from "../assets/hero-3.jpg";
import hero4 from "../assets/hero-4.jpg";
import hero5 from "../assets/hero-5.jpg";
import hero6 from "../assets/hero-6.jpg";

const SLIDES = [
  { id: 1, image: hero1, },
  { id: 2, image: hero2, },
  { id: 3, image: hero3, },
  { id: 4, image: hero4, },
  { id: 5, image: hero5, },
  { id: 6, image: hero6,  }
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
