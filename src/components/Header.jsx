import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import "./css/Header.css";

export default function Header() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function onSubmit(e) {
    e.preventDefault();
    navigate(`/products?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="site-header">
      <div className="site-header-inner container">
        <div className="branding">
          <Link to="/" className="logo-link">
            <img
              src="https://cdn.brandfetch.io/id4jmFAu-B/theme/dark/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1748300704933"
              alt="Nykaa Logo"
              className="logo-img"
            />
          </Link>
        </div>

        <nav className="primary-nav" aria-label="Primary navigation">
          <Link to="/products" className="nav-item">
            Categories
          </Link>
          <Link to="/brands" className="nav-item">
            Brands
          </Link>
          <Link to="/luxe" className="nav-item">
            Luxe
          </Link>
          <Link to="/fashion" className="nav-item">
            Nykaa Fashion
          </Link>
          <Link to="/advice" className="nav-item">
            Beauty Advice
          </Link>
        </nav>

        <form
          className="search-wrap"
          onSubmit={onSubmit}
          role="search"
          aria-label="Site search"
        >
          <div className="search-box">
            <svg
              className="search-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M10.5 3a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15zm8.5 17-4.2-4.2"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <input
              className="search-input"
              placeholder="Search on Nykaa"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search products"
            />
          </div>
          <button type="submit" className="search-btn" aria-label="Search">
            Search
          </button>
        </form>

        <div className="header-actions">
          <Link to="/auth" className="signin-btn">
            Sign in
          </Link>
          <Link to="/cart" className="cart-btn" aria-label="Cart">
            <img src="/src/assets/icon-cart.png" alt="" className="cart-icon" />
            <span className="cart-count">0</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
