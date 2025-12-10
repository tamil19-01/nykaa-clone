import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import "./css/AdminPanel.css";

/*
  This admin UI performs simple, client-side product operations.
  For persistence you can extend to call an API and refresh products slice.
*/

export default function AdminPanel() {
  const products = useSelector((s) => s.products?.list || []);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const dispatch = useDispatch();

  const addLocal = () => {
    const p = {
      id: "local-" + Math.random().toString(36).slice(2, 8),
      title: title || "New product",
      price: Number(price) || 99,
      image: "/src/assets/prod-placeholder.jpg",
      description: "Created locally",
    };
    // simple local dispatch to products.byId and list (not using thunk)
    dispatch({ type: "products/addLocal", payload: p });
    setTitle(""); setPrice("");
  };

  const delLocal = (id) => {
    dispatch({ type: "products/removeLocal", payload: id });
  };

  return (
    <div className="admin container">
      <h2>Admin Panel</h2>

      <div className="admin-actions">
        <div className="admin-add">
          <input placeholder="Product title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
          <button onClick={addLocal}>Add product</button>
        </div>
      </div>

      <div className="admin-products">
        <h3>Products ({products.length})</h3>
        <div className="ap-grid">
          {products.map((p) => (
            <div className="ap-card" key={p.id}>
              <img src={p.image || p.img} alt={p.title} />
              <div className="ap-body">
                <div className="ap-title">{p.title}</div>
                <div className="ap-price">₹{Math.round(p.price)}</div>
                <div className="ap-actions">
                  <button onClick={() => delLocal(p.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
