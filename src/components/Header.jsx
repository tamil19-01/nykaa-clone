// src/components/Header.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // <- react-router-dom-dom
import { useSelector } from "react-redux";
import "./css/Header.css";

export default function Header() {
  const navigate = useNavigate();

  // cart items from redux
  const items = useSelector((s) => (s.cart && s.cart.items) || []);
  const count = items.reduce((acc, i) => acc + (i.qty || 0), 0);

  // animate when count increases
  const [pop, setPop] = useState(false);
  const prevCount = useRef(count);

  useEffect(() => {
    // if count grew, trigger pop animation
    if (count > prevCount.current) {
      setPop(true);
      const t = setTimeout(() => setPop(false), 420);
      return () => clearTimeout(t);
    }
    prevCount.current = count;
  }, [count]);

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
          <Link to="/products" className="nav-item">Categories</Link>
          <Link to="/brands" className="nav-item">Brands</Link>
          <Link to="/luxe" className="nav-item">Luxe</Link>
          <Link to="/fashion" className="nav-item">Nykaa Fashion</Link>
          <Link to="/advice" className="nav-item">Beauty Advice</Link>
        </nav>

        <form
          className="search-wrap"
          onSubmit={(e) => {
            e.preventDefault();
            // keep previous behaviour; navigate to products page with query if needed
            const q = e.target.querySelector(".search-input")?.value || "";
            navigate(`/products?q=${encodeURIComponent(q)}`);
          }}
          role="search"
          aria-label="Site search"
        >
          <div className="search-box">
            <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M10.5 3a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15zm8.5 17-4.2-4.2" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <input className="search-input" name="q" placeholder="Search on Nykaa" aria-label="Search products" />
          </div>
          <button type="submit" className="search-btn" aria-label="Search">Search</button>
        </form>

        <div className="header-actions">
          <Link to="/auth" className="signin-btn">Sign in</Link>

          {/* Cart button with counter & pop animation */}
          <button
            type="button"
            className={`cart-btn ${pop ? "pop" : ""}`}
            onClick={() => navigate("/cart")}
            aria-label="Cart"
            title="Cart"
          >
            {/* keep your image if you prefer; using inline svg fallback if image not present */}
            <img src="/src/assets/icon-cart.png" alt="" className="cart-icon" onError={(e)=>{e.currentTarget.style.display='none';}} />
            <svg className="cart-icon-fallback" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style={{display: 'none'}}>
              <path d="M7 4h-2l-1 2h2l1-2zm0 0h10l3 9H6L7 4zm0 0" />
              <path d="M6 20a2 2 0 100 4 2 2 0 000-4zm10 0a2 2 0 100 4 2 2 0 000-4z" />
            </svg>

            <span className="cart-count" aria-live="polite">{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
