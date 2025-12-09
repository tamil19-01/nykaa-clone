import React from "react";
import ".//css/CategoryNav.css";

export default function CategoryNav() {
  const categories = [
    "Makeup","Skin","Hair","Appliances","Bath & Body","Natural",
    "Mom & Baby","Health & Wellness","Men","Fragrance","Lingerie & Accessories","OFFERS"
  ];

  return (
    <div className="category-nav" role="navigation" aria-label="Categories">
      <div className="category-inner">
        {categories.map((c) => (
          <button key={c} className={`cat-item ${c === "OFFERS" ? "offers" : ""}`}>{c}</button>
        ))}
      </div>
    </div>
  );
}
