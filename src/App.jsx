import React from "react";
import { Routes, Route } from "react-router";
import Topbar from "./components/Topbar";
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import HeroCarousel from "./components/HeroCarousel";
import Footer from "./components/Footer";

/* Placeholder pages */
function Home() {
  return (
    <>
      <HeroCarousel />
      <main style={{ padding: "32px 20px 80px" }}>
        <h2 style={{ marginBottom: 16 }}>Shop sections (placeholder)</h2>
        <p>Add product grids, categories and components below this hero.</p>
      </main>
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
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      <Footer />
    </div>
  );
}
