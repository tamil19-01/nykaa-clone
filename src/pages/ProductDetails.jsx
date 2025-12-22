// src/pages/ProductDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../features/products/productsSlice";
import { add as cartAdd } from "../features/cart/cartSlice";
import { toggle as wishlistToggle } from "../features/wishlist/wishlistSlice";
import "./css/ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { byId, status } = useSelector((s) => s.products || {});
  const wishlistIds = useSelector((s) => s.wishlist?.ids || []);
  const product = byId[id];

  const [selectedImg, setSelectedImg] = useState(null);
  const [qty, setQty] = useState(1);
  const [descExpanded, setDescExpanded] = useState(false);

  useEffect(() => {
    if (!product) dispatch(fetchProductById(id));
  }, [dispatch, id, product]);

  useEffect(() => {
    if (product) {
      setSelectedImg(product.image || product.img || null);
    }
  }, [product]);

  // Loading / error states
  if (status === "loading" && !product) {
    return <div className="container pd-loading">Loading product…</div>;
  }
  if (!product && status !== "loading") {
    return <div className="container pd-notfound">Product not found.</div>;
  }

  // helpers
  const price = Math.round(product.price);
  const mrp = Math.round(price * 1.25); // mock MRP 25% higher
  const rating = product.rating?.rate || 0;
  const ratingCount = product.rating?.count || 0;
  const inWishlist = wishlistIds.includes(product.id);

  const changeQty = (delta) => {
    setQty((q) => {
      const next = q + delta;
      if (next < 1) return 1;
      if (next > 99) return 99;
      return next;
    });
  };

  const onAddToCart = () => {
    dispatch(
      cartAdd({
        id: product.id,
        title: product.title,
        price,
        img: product.image || product.img,
        qty,
      })
    );
  };

  const onBuyNow = () => {
    onAddToCart();
    navigate("/cart");
  };

  const onToggleWishlist = () => {
    dispatch(wishlistToggle(product.id));
  };

  // Build an images array (Fake Store typically has only product.image)
  // If product.images exists (some datasets), use that; otherwise duplicate main image for gallery.
  const images =
    (product.images && product.images.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : product.img
      ? [product.img]
      : []
    ).map((u) => u);

  return (
    <div className="product-detail container pd-root">
      {/* Left column: gallery */}
      <div className="pd-left">
        <div className="pd-gallery">
          <div className="pd-main-img-wrapper">
            {selectedImg ? (
              <img src={selectedImg} alt={product.title} className="pd-main-img" loading="lazy" />
            ) : (
              <div className="pd-image-placeholder">No image</div>
            )}
          </div>

          {images.length > 1 && (
            <div className="pd-thumbs" role="tablist" aria-label="Product images">
              {images.map((u, i) => (
                <button
                  key={i}
                  className={`pd-thumb ${selectedImg === u ? "active" : ""}`}
                  onClick={() => setSelectedImg(u)}
                  aria-pressed={selectedImg === u}
                >
                  <img src={u} alt={`${product.title} ${i + 1}`} loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right column: product details */}
      <div className="pd-right">
        <div className="pd-top">
          <h1 className="pd-title">{product.title}</h1>
          <div className="pd-meta">
            <span className="pd-category">{product.category}</span>
            <span className="pd-rating" aria-label={`Rated ${rating} out of 5`}>
              <span className="pd-stars" data-rate={rating}>
                {renderStars(rating)}
              </span>
              <span className="pd-count">({ratingCount})</span>
            </span>
          </div>
        </div>

        <div className="pd-price-row">
          <div className="pd-price-wrap">
            <div className="pd-price">₹{price}</div>
            <div className="pd-mrp">MRP <span className="strike">₹{mrp}</span></div>
            <div className="pd-save">You save <b>₹{mrp - price}</b></div>
          </div>

          <div className="pd-badges">
            <span className="pd-badge">30 day returns</span>
            <span className="pd-badge">Free delivery</span>
          </div>
        </div>

        {/* quantity + actions */}
        <div className="pd-qty-actions">
          <div className="pd-qty">
            <button className="qty-btn" onClick={() => changeQty(-1)} aria-label="Decrease quantity">−</button>
            <input
              className="qty-input"
              value={qty}
              onChange={(e) => {
                const v = Number(e.target.value) || 1;
                setQty(Math.max(1, Math.min(99, v)));
              }}
              inputMode="numeric"
              aria-label="Quantity"
            />
            <button className="qty-btn" onClick={() => changeQty(1)} aria-label="Increase quantity">+</button>
          </div>

          <div className="pd-actions">
            <button className="btn primary" onClick={onAddToCart}>Add to cart</button>
            <button className="btn outline" onClick={onBuyNow}>Buy now</button>
            <button
              className={`btn wishlist ${inWishlist ? "active" : ""}`}
              onClick={onToggleWishlist}
              aria-pressed={inWishlist}
            >
              {inWishlist ? "Remove wishlist" : "Add to wishlist"}
            </button>
          </div>
        </div>

        {/* description */}
        <div className="pd-desc">
          <h3>Description</h3>
          <p className={`pd-desc-text ${descExpanded ? "expanded" : ""}`}>
            {product.description}
          </p>
          {product.description && product.description.length > 220 && (
            <button className="pd-desc-toggle" onClick={() => setDescExpanded((s) => !s)}>
              {descExpanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>

        {/* Details / specs area */}
        <div className="pd-specs">
          <h4>Details</h4>
          <ul>
            <li><b>Category:</b> {product.category}</li>
            <li><b>Brand:</b> {product.brand || "—"}</li>
            <li><b>SKU:</b> {product.id}</li>
            <li><b>Ships from:</b> India</li>
          </ul>
        </div>

        {/* Reviews placeholder */}
        <div className="pd-reviews">
          <h4>Customer Reviews</h4>
          <div className="pd-review-list">
            <div className="pd-review empty">No reviews available. Be the first to review this product.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* small helper to render stars (returns simple inline SVGs) */
function renderStars(rate) {
  const full = Math.floor(rate);
  const half = rate - full >= 0.5;
  const out = [];
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      out.push(<svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#ffb400" xmlns="http://www.w3.org/2000/svg"><path d="M12 .587l3.668 7.431L24 9.588l-6 5.857L19.335 24 12 19.897 4.665 24 6 15.445 0 9.588l8.332-1.57z"/></svg>);
    } else if (i === full && half) {
      out.push(<svg key={i} width="14" height="14" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id={`g${i}`} x1="0%" x2="100%"><stop offset="50%" stopColor="#ffb400"/><stop offset="50%" stopColor="#e0e0e0"/></linearGradient></defs><path fill={`url(#g${i})`} d="M12 .587l3.668 7.431L24 9.588l-6 5.857L19.335 24 12 19.897 4.665 24 6 15.445 0 9.588l8.332-1.57z"/></svg>);
    } else {
      out.push(<svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#e0e0e0" xmlns="http://www.w3.org/2000/svg"><path d="M12 .587l3.668 7.431L24 9.588l-6 5.857L19.335 24 12 19.897 4.665 24 6 15.445 0 9.588l8.332-1.57z"/></svg>);
    }
  }
  return out;
}
