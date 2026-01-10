// src/pages/AdminPanel.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addLocal, removeLocal } from "../features/products/productsSlice";
import "./css/AdminPanel.css";

/*
  Admin Panel
  - Local product add/delete (client-side)
  - API integration can be added later
*/

export default function AdminPanel() {
  const products = useSelector((s) => s.products?.list || []);
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return alert("Enter product title");

    const product = {
      id: "local-" + Math.random().toString(36).slice(2, 8),
      title: title.trim(),
      price: Number(price) || 99,
      image: "/src/assets/prod-placeholder.jpg",
      description: "Created locally",
    };

    dispatch(addLocal(product));
    dispatch(removeLocal(id));
    setTitle("");
    setPrice("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this product?")) {
      dispatch(removeLocal(id));
    }
  };

  return (
    <div className="admin container">
      <h2>Admin Panel</h2>

      {/* ADD PRODUCT */}
      <section className="admin-actions">
        <div className="admin-add">
          <input
            placeholder="Product title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <button onClick={handleAdd}>Add Product</button>
        </div>
      </section>

      {/* PRODUCT LIST */}
      <section className="admin-products">
        <h3>Products ({products.length})</h3>

        <div className="ap-grid">
          {products.map((p) => (
            <div className="ap-card" key={p.id}>
              <img src={p.image || p.img} alt={p.title} />

              <div className="ap-body">
                <div className="ap-title">{p.title}</div>
                <div className="ap-price">₹{Math.round(p.price)}</div>

                <div className="ap-actions">
                  <button
                    className="danger"
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {products.length === 0 && (
            <p className="admin-empty">No products available.</p>
          )}
        </div>
      </section>
    </div>
  );
}
