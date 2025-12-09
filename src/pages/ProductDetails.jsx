import React from "react";
import { useParams } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const product = useSelector(s => s.products.items.find(p => String(p.id) === String(id)));
  const dispatch = useDispatch();

  if (!product) return <div style={{ padding: 20 }}>Product not found</div>;

  return (
    <div style={{ padding: 20, display: "flex", gap: 24 }}>
      <img src={product.image} alt={product.name} style={{ width: 360, height: 360, objectFit: "cover" }} />
      <div>
        <h1>{product.name}</h1>
        <p>₹{product.price}</p>
        <p>{product.description}</p>
        <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
      </div>
    </div>
  );
}
