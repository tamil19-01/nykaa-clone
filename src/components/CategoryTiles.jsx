import React, { useRef, useEffect } from "react";
import "./css/CategoryTiles.css";

/* Replace these imports with your real assets in src/assets/ */
import c1 from "../assets/cat1.jpg";
import c2 from "../assets/cat2.jpg";
import c3 from "../assets/cat3.jpg";
import c4 from "../assets/cat4.jpg";
import c5 from "../assets/cat5.png";
import c6 from "../assets/cat6.jpg";
import c7 from "../assets/cat7.jpg";
import c8 from "../assets/cat8.jpg";
import c9 from "../assets/cat9.jpg";

export default function CategoryTiles() {
  const scrollRef = useRef(null);

  const tiles = [
    { id: 1, img: c1, label: "Lips", href: "/category/lips" },
    { id: 2, img: c2, label: "Lip Balm", href: "/category/lip-balm" },
    { id: 3, img: c3, label: "Shampoo", href: "/category/shampoo" },
    { id: 4, img: c4, label: "Face Wash", href: "/category/face-wash" },
    { id: 5, img: c5, label: "Kajal", href: "/category/kajal" },
    { id: 6, img: c6, label: "Serums & Essence", href: "/category/serums" },
    { id: 7, img: c7, label: "Face Moisturizer", href: "/category/moisturizer" },
    { id: 8, img: c8, label: "Shower Gels & Body Wash", href: "/category/shower-gel" },
    { id: 9, img: c9, label: "Suncare", href: "/category/suncare" }
  ];

  // optional: ensure first/last snap visible on resize
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onResize = () => { el.scrollIntoView({ block: "nearest" }); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section className="category-tiles-section">
      <div className="container category-tiles-inner">
        <h3 className="category-tiles-title">Need Help Choosing? Start Here!</h3>

        <div className="tiles-row-wrap">
          <div className="tiles-scroll" ref={scrollRef} role="list" aria-label="category tiles">
            {tiles.map((t) => (
              <a
                key={t.id}
                className="tiles-card"
                href={t.href}
                role="listitem"
                aria-label={t.label}
                tabIndex="0"
              >
                <div className="tiles-media">
                  <img src={t.img} alt={t.label} className="tiles-img" loading="lazy" />

                </div>
                <div className="tiles-label">{t.label}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
