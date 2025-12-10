// SpotlightSection.jsx
import React, { useRef } from "react";
import s1 from "../assets/spotlight1.jpg";
import s2 from "../assets/spotlight2.jpg";
import s3 from "../assets/spotlight3.jpg";
import s4 from "../assets/spotlight4.jpg";
import s5 from "../assets/spotlight5.jpg";
import "./css/SpotlightSection.css";

export default function SpotlightSection() {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: -scrollRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: scrollRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  const items = [s1, s2, s3, s4, s5];

  return (
    <section className="spotlight-section">
      <div className="spotlight-inner">
        <h2 className="spotlight-title">In The Spotlight</h2>
        <div className="spotlight-underline" />

        <div className="spotlight-scroll" ref={scrollRef}>
          {items.map((img, i) => (
            <div className="spotlight-card" key={i}>
              <img src={img} className="spotlight-img" />
            </div>
          ))}
        </div>

        <button className="spotlight-btn left" onClick={scrollLeft}>‹</button>
        <button className="spotlight-btn right" onClick={scrollRight}>›</button>
      </div>
    </section>
  );
}
