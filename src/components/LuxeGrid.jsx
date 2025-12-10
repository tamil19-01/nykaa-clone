import React from "react";
import "./css/LuxeGrid.css";

/* Header banner image placed at top of the section */
import luxeHeader from "../assets/luxe-header.jpg";

/* Grid images */
import l1 from "../assets/luxe1.jpg";
import l2 from "../assets/luxe2.jpg";
import l3 from "../assets/luxe3.jpg";
import l4 from "../assets/luxe4.jpg";
import l5 from "../assets/luxe5.jpg";
import l6 from "../assets/luxe6.jpg";
import l7 from "../assets/luxe7.jpg";
import l8 from "../assets/luxe8.jpg";
import l9 from "../assets/luxe9.jpg";
import l10 from "../assets/luxe10.jpg";

export default function LuxeGrid() {
  const items = [
    { id: 1, img: l1, title: "Bridal Must-Haves" },
    { id: 2, img: l2, title: "On ₹6000: 3 Free Minis" },
    { id: 3, img: l3, title: "Discover Dior Elixir" },
    { id: 4, img: l4, title: "Bestsellers Starting at ₹750" },
    { id: 5, img: l5, title: "New Launch! Gift on orders" },
    { id: 6, img: l6, title: "Skincare Edit" },
    { id: 7, img: l7, title: "Fragrance Picks" },
    { id: 8, img: l8, title: "Gifts & Sets" },
    { id: 9, img: l9, title: "Makeup Must-Haves" },
    { id: 10, img: l10, title: "Haircare Heroes" },
  ];

  return (
    <section className="luxe-section">

      {/* FULL-WIDTH HEADER IMAGE */}
      <div className="luxe-header-wrapper">
        <img src={luxeHeader} alt="Nykaa Luxe Header" className="luxe-header-img" />
      </div>

      <div className="luxe-inner container">

        {/* TITLE */}
        <div className="luxe-hero">
          <h2 className="luxe-title">NYKAA LUXE</h2>
          <p className="luxe-sub">THE BEST OF LUXURY</p>
        </div>

        {/* GRID */}
        <div className="luxe-grid">
          {items.map((it) => (
            <figure className="luxe-card" key={it.id}>
              <img src={it.img} alt={it.title} className="luxe-img" />
              <figcaption className="luxe-caption">{it.title}</figcaption>
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}
