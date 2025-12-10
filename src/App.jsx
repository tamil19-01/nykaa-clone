import React from "react";
import { Routes, Route } from "react-router";

import Topbar from "./components/Topbar";
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import HeroCarousel from "./components/HeroCarousel";
import PromoBanner from "./components/PromoBanner";
import SpotlightSection from "./components/SpotlightSection"; // <-- this must match the file name exactly
import LuxeGrid from "./components/LuxeGrid";
import PopularSeason from "./components/PopularSeason";
import CategoryTiles from "./components/CategoryTiles";
import CartPage from "./pages/CartPage";
import ProductDetail from "./pages/ProductDetails";
import ProductListing from "./pages/ProductListing";
import Footer from "./components/Footer";

/* Home Page */
function Home() {
  return (
    <>
      <HeroCarousel />

      {/* PROMO BANNER HERE */}
      <PromoBanner />

      {/* SPOTLIGHT SECTION HERE */}
      <SpotlightSection />

      {/* LUXE GRID HERE */}
      <LuxeGrid />

      <PopularSeason />

      <CategoryTiles />
    </>
  );
}

function Products() { return <div style={{padding:20}}>Products page placeholder</div>; }
function Cart() { return <div style={{padding:20}}>Cart page placeholder</div>; }

export default function App() {
  return (
    <div className="app-root">
      <Topbar />
      <Header />
      <CategoryNav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductListing />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>

      <Footer />
    </div>
  );
}
