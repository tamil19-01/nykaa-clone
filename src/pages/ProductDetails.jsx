// src/pages/ProductDetail.jsx
import React from "react";
import { useParams, useNavigate } from "react-router";
import products from "../data/products";
import { useDispatch, useSelector } from "react-redux";
import { add as cartAdd } from "../features/cart/cartSlice";
import { toggle as wishlistToggle } from "../features/wishlist/wishlistSlice";
import "./css/ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const wishlistIds = useSelector((s) => s.wishlist.ids || []);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <div className="product-detail container">Product not found.</div>;
  }

  const onAddToCart = () => {
    dispatch(cartAdd({ id: product.id, title: product.title, price: product.price, img: product.img, qty: 1 }));
  };

  const onBuyNow = () => {
    // Add to cart and navigate to checkout/cart
    dispatch(cartAdd({ id: product.id, title: product.title, price: product.price, img: product.img, qty: 1 }));
    navigate("/cart");
  };

  const onToggleWishlist = () => {
    dispatch(wishlistToggle(product.id));
  };

  const inWishlist = wishlistIds.includes(product.id);

  return (
    <div className="product-detail container">
      <div className="detail-left">
        <img src={product.img} alt={product.title} className="detail-img" />
      </div>

      <div className="detail-right">
        <h2 className="detail-title">{product.title}</h2>
        <p className="detail-price">₹{product.price}</p>

        <div style={{ display: "flex", gap: 12 }}>
          <button className="add-cart-btn" onClick={onAddToCart}>Add to Cart</button>
          <button className="buy-now-btn" onClick={onBuyNow}>Buy Now</button>
          <button
            className={`wishlist-btn ${inWishlist ? "active" : ""}`}
            onClick={onToggleWishlist}
            aria-pressed={inWishlist}
          >
            {inWishlist ? "Remove Wishlist" : "Add to Wishlist"}
          </button>
        </div>

        <p className="detail-desc">{product.description}</p>
      </div>
    </div>
  );
}
