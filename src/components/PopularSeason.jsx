// src/components/PopularSeason.jsx
import React, { useRef, useEffect, useState } from "react";
import "./css/PopularSeason.css";

/* replace these imports with your real images */
import p1 from "../assets/pop1.jpg";
import p2 from "../assets/pop2.jpg";
import p3 from "../assets/pop3.jpg";
import p4 from "../assets/pop4.jpg";
import p5 from "../assets/pop5.jpg";
import p6 from "../assets/pop6.jpg";
import p7 from "../assets/pop7.jpg";
import p8 from "../assets/pop8.jpg";

export default function PopularSeason() {
  const scrollRef = useRef(null);
  const firstCardRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [step, setStep] = useState(320);

  // initial items list — swap images/titles to match your assets
  const allItems = [
    { id: 1, img: p1, tag: "Bestsellers", title: "Free Gifts", subtitle: "On 4000!" },
    { id: 2, img: p2, tag: "HoliRoots™", title: "Free Minis", subtitle: "On All Orders" },
    { id: 3, img: p3, tag: "Nourish & Prime", title: "On ₹3000", subtitle: "Get a Mini Lip Gloss" },
    { id: 4, img: p4, tag: "Back In Stock", title: "Up To 15% Off", subtitle: "On Entire Brand!" },
    { id: 5, img: p5, tag: "New Sets!", title: "New Sets!", subtitle: "Mini On 2500" },
    { id: 6, img: p6, tag: "Lip Stains", title: "Flat 20% Off", subtitle: "On Entire Range" }, 
    { id: 7, img: p7, tag: "Popular", title: "Limited Offer", subtitle: "Save Now" },
    { id: 8, img: p8, tag: "Trend", title: "Hot Picks", subtitle: "Shop Today" },
  ];

  // how many to show initially
  const INITIAL_VISIBLE = 6;
  const [visibleCount, setVisibleCount] = useState(Math.min(INITIAL_VISIBLE, allItems.length));
  // track whether we already revealed the extras
  const [revealed, setRevealed] = useState(false);

  // measure step (card width + gap) and update arrow visibility
  useEffect(() => {
    const sc = scrollRef.current;
    if (!sc) return;

    const measure = () => {
      const style = getComputedStyle(sc);
      const gap = parseFloat(style.gap || style.columnGap) || 20;
      if (firstCardRef.current) {
        const w = Math.round(firstCardRef.current.getBoundingClientRect().width);
        setStep(w + gap);
      }
      updateButtons();
    };

    const updateButtons = () => {
      const maxLeft = sc.scrollWidth - sc.clientWidth;
      setCanLeft(sc.scrollLeft > 5);
      setCanRight(sc.scrollLeft < maxLeft - 5);
    };

    // initial measure + listeners
    measure();
    sc.addEventListener("scroll", updateButtons);
    window.addEventListener("resize", measure);

    return () => {
      sc.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", measure);
    };
  }, [visibleCount, revealed]);

  // left/right scroll handlers
  const scrollLeft = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: -step, behavior: "smooth" });
  };

  // right arrow special: if extras not revealed, reveal them and then scroll to show them
  const scrollRight = async () => {
    const sc = scrollRef.current;
    if (!sc) return;

    // if extras not revealed, reveal first then scroll to the next area
    if (!revealed && visibleCount < allItems.length) {
      // reveal all items
      setVisibleCount(allItems.length);
      setRevealed(true);

      // allow DOM to render newly added items so scrollWidth updates
      // then scroll smoothly to show newly added content
      // small timeout ensures layout finished; 50ms is usually enough
      await new Promise((res) => setTimeout(res, 60));

      // scroll by one page (clientWidth) so user moves forward seamlessly
      sc.scrollBy({ left: sc.clientWidth, behavior: "smooth" });
      return;
    }

    // otherwise behave normally (page-by-page)
    sc.scrollBy({ left: step, behavior: "smooth" });
  };

  return (
    <section className="popular-section">
      <div className="popular-inner container">
        <h2 className="popular-title">Popular This Season</h2>

        <div className="popular-row-wrap">
          <div className="popular-scroll" ref={scrollRef} role="list">
            {allItems.slice(0, visibleCount).map((it, idx) => (
              <article
                className={`popular-card ${revealed ? "revealed" : "initial"}`}
                key={it.id}
                role="listitem"
                ref={idx === 0 ? firstCardRef : undefined}
              >
                <div className="card-media">
                  <img src={it.img} alt={it.title} className="card-img" loading="lazy" />
                  <span className="card-tag">{it.tag}</span>
                </div>

                <div className="card-caption">
                  <div className="card-title">{it.title}</div>
                  <div className="card-sub">{it.subtitle}</div>
                </div>
              </article>
            ))}
          </div>

          <button
            className={`popular-arrow left ${canLeft ? "visible" : "hidden"}`}
            onClick={scrollLeft}
            aria-hidden={!canLeft}
            aria-label="Scroll left"
            type="button"
          >
            ‹
          </button>

          <button
            className={`popular-arrow right ${canRight || (!revealed && visibleCount < allItems.length) ? "visible" : "hidden"}`}
            onClick={scrollRight}
            aria-hidden={!(canRight || (!revealed && visibleCount < allItems.length))}
            aria-label="Scroll right"
            type="button"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
