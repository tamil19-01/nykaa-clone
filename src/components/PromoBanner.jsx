// src/components/PromoBanner.jsx
import React, { useEffect } from "react";
import promoImg from "../assets/promo-banner.jpg";
import "./css/PromoBanner.css";

export default function PromoBanner() {
  useEffect(() => console.log("PromoBanner mounted, src:", promoImg), []);
  return (
    <div className="promo-banner container" data-test="promo-banner">
      <img src={promoImg} alt="Get Extra 20% Off" className="promo-img" />
    </div>
  );
}
