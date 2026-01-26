// src/pages/Home.jsx
import React from "react";
import HeroCarousel from "../components/HeroCarousel";
import PromoBanner from "../components/PromoBanner";
import SpotlightSection from "../components/SpotlightSection";
import CategoryTiles from "../components/CategoryTiles";
import LuxeGrid from "../components/LuxeGrid";
import PopularSeason from "../components/PopularSeason";

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <PromoBanner />
      <SpotlightSection />
      <CategoryTiles />
      <LuxeGrid />
      <PopularSeason />
    </>
  );
}
