// src/pages/Home.jsx
import React from "react";
import HeroCarousel from "../components/HeroCarousel";
import PromoBanner from "../components/PromoBanner";
import SpotlightSection from "../components/SpotlightSection";
import LuxeGrid from "../components/LuxeGrid";
import PopularSeason from "../components/PopularSeason";

/* inside Home or appropriate component, place below SpotlightSection */

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <PromoBanner />
      <SpotlightSection />
      <LuxeGrid />
      <PopularSeason />

    </>
  );
}
