// src/pages/ProductListing.jsx
import React from "react";
import products from "../data/products";
import { Link } from "react-router"; // matches your project import pattern
import "./css/ProductListing.css";

export default function ProductListing() {
  return (
    <div className="product-list container">
      <h2 className="pl-title">Products</h2>
      <div className="pl-grid">
        {products.map((p) => (
          <div className="pl-card" key={p.id}>
            <Link to={`/product/${p.id}`}>
              <img src={p.img} alt={p.title} className="pl-img" />
            </Link>
            <div className="pl-body">
              <Link to={`/product/${p.id}`} className="pl-title-link">{p.title}</Link>
              <div className="pl-price">₹{p.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
