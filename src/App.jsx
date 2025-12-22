// src/App.jsx
import React from "react";
import { Routes, Route, Link, useNavigate, useParams, Navigate } from "react-router-dom";

import Topbar from "./components/Topbar";
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import HeroCarousel from "./components/HeroCarousel";
import PromoBanner from "./components/PromoBanner";
import SpotlightSection from "./components/SpotlightSection";
import LuxeGrid from "./components/LuxeGrid";
import PopularSeason from "./components/PopularSeason";
import CategoryTiles from "./components/CategoryTiles";
import CartPage from "./pages/CartPage";
import ProductDetail from "./pages/ProductDetails";         // <- corrected path/name
import ProductListing from "./pages/ProductListing";
import CheckoutPage from "./pages/CheckoutPage";          // <- import added
import PaymentPage from "./pages/PaymentPage";
import OrderSuccess from "./pages/OrderSuccess";
import LoginPage from "./pages/LoginPage";
import AdminPanel from "./pages/AdminPanel";
import RequireAuth from "./components/RequireAuth";         // <- optional: enable if implemented
import Footer from "./components/Footer";

/* Home Page */
function Home() {
  return (
    <>
      <HeroCarousel />
      <PromoBanner />
      <SpotlightSection />
      <LuxeGrid />
      <PopularSeason />
      <CategoryTiles />
    </>
  );
}

export default function App() {
  return (
    <div className="app-root">
      <Topbar />
      <Header />
      <CategoryNav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/admin"
          element={
            <RequireAuth requireAdmin={true}>
              <AdminPanel />
            </RequireAuth>
          }
        />

        <Route path="/products" element={<ProductListing />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/payment" element={<PaymentPage />} />

        {/* optional order success page */}
        <Route path="/order-success" element={<OrderSuccess />} />
      </Routes>

      <Footer />
    </div>
  );
}
