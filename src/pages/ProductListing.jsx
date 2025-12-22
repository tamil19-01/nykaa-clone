// src/pages/ProductListing.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import { Link } from "react-router-dom";
import "./css/ProductListing.css";

export default function ProductListing() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((s) => s.products);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  if (status === "loading") return <div className="container">Loading products…</div>;
  if (status === "failed") return <div className="container">Error: {error}</div>;

  return (
    <div className="product-list container">
      <h2 className="pl-title">Products</h2>
      <div className="pl-grid">
        {list.map((p) => (
          <div className="pl-card" key={p.id}>
            <Link to={`/product/${p.id}`}>
              <img src={p.image || p.img} alt={p.title} className="pl-img" />
            </Link>
            <div className="pl-body">
              <Link to={`/product/${p.id}`} className="pl-title-link">{p.title}</Link>
              <div className="pl-price">₹{Math.round(p.price)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
