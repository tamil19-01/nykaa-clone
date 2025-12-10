// src/pages/ProductDetail.jsx
import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../features/products/productsSlice";
import { add as cartAdd } from "../features/cart/cartSlice";
import { toggle as wishlistToggle } from "../features/wishlist/wishlistSlice";
import "./css/ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { byId, list } = useSelector((s) => s.products);
  const wishlistIds = useSelector((s) => s.wishlist.ids || []);
  const product = byId[id] || list.find((p) => String(p.id) === String(id));

  useEffect(() => {
    if (!product) {
      dispatch(fetchProductById(id));
    }
  }, [dispatch, id, product]);

  if (!product) return <div className="container">Loading product…</div>;

  const onAddToCart = () => {
    dispatch(cartAdd({ id: product.id, title: product.title, price: Math.round(product.price), img: product.image || product.img, qty: 1 }));
  };

  const onBuyNow = () => {
    onAddToCart();
    navigate("/cart");
  };

  const onToggleWishlist = () => {
    dispatch(wishlistToggle(product.id));
  };

  const inWishlist = wishlistIds.includes(product.id);

  return (
    <div className="product-detail container">
      <div className="detail-left">
        <img src={product.image || product.img} alt={product.title} className="detail-img" />
      </div>

      <div className="detail-right">
        <h2 className="detail-title">{product.title}</h2>
        <p className="detail-price">₹{Math.round(product.price)}</p>

        <div style={{ display: "flex", gap: 12 }}>
          <button className="add-cart-btn" onClick={onAddToCart}>Add to Cart</button>
          <button className="buy-now-btn" onClick={onBuyNow}>Buy Now</button>
          <button className={`wishlist-btn ${inWishlist ? "active" : ""}`} onClick={onToggleWishlist}>
            {inWishlist ? "Remove Wishlist" : "Add to Wishlist"}
          </button>
        </div>

        <p className="detail-desc">{product.description}</p>
      </div>
    </div>
  );
}
