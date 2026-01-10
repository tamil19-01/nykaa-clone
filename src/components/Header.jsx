// src/components/Header.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import "./css/Header.css";

export default function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // auth
  const user = useSelector((s) => s.auth?.user);

  // cart items from redux
  const items = useSelector((s) => (s.cart && s.cart.items) || []);
  const count = items.reduce((acc, i) => acc + (i.qty || 0), 0);

  // animate when count increases
  const [pop, setPop] = useState(false);
  const prevCount = useRef(count);

  useEffect(() => {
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
        {/* LOGO */}
        <div className="branding">
          <Link to="/" className="logo-link">
            <img
              src="https://cdn.brandfetch.io/id4jmFAu-B/theme/dark/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1748300704933"
              alt="Nykaa Logo"
              className="logo-img"
            />
          </Link>
        </div>

        {/* NAVIGATION (NO CART HERE) */}
        <nav className="primary-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            <li><Link to="/" className="nav-item">Home</Link></li>
            <li><Link to="/products" className="nav-item">Products</Link></li>
            <li><Link to="/brands" className="nav-item">Brands</Link></li>
            <li><Link to="/luxe" className="nav-item">Luxe</Link></li>
            <li><Link to="/fashion" className="nav-item">Nykaa Fashion</Link></li>
            <li><Link to="/advice" className="nav-item">Beauty Advice</Link></li>

            {user?.role === "admin" && (
              <li>
                <Link to="/admin" className="nav-item">Admin</Link>
              </li>
            )}
          </ul>
        </nav>

        {/* SEARCH */}
        <form
          className="search-wrap"
          onSubmit={(e) => {
            e.preventDefault();
            const q = e.target.querySelector(".search-input")?.value || "";
            navigate(`/products?q=${encodeURIComponent(q)}`);
          }}
          role="search"
        >
          <div className="search-box">
            <input
              className="search-input"
              name="q"
              placeholder="Search on Nykaa"
            />
          </div>
          <button type="submit" className="search-btn">Search</button>
        </form>

        {/* RIGHT ACTIONS (LOGIN + CART ONLY) */}
        <div className="header-actions">
          {user ? (
            <button
              className="signin-btn"
              onClick={() => dispatch(logout())}
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="signin-btn">Sign in</Link>
          )}

          {/* CART ICON (GOOGLE ICON READY) */}
          <button
            type="button"
            className={`cart-btn ${pop ? "pop" : ""}`}
            onClick={() => navigate("/cart")}
            aria-label="Cart"
          >
            {/* Google Material Icon (you will add font link) */}
            <span className="material-icons cart-icon">
              shopping_bag
            </span>

            <span className="cart-count">{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
