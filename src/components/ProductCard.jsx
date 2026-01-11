import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { add as addToCart } from "../features/cart/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <div style={{ border: "1px solid #eee", padding: 12, borderRadius: 6 }}>
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: 180, objectFit: "cover" }} />
        <h4 style={{ margin: "8px 0" }}>{product.name}</h4>
      </Link>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>₹{product.price}</div>
        <button onClick={() => dispatch(addToCart(product))}>Add</button>
      </div>
    </div>
  );
}
