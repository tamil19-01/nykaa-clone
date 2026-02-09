import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { updateQty, remove } from "../features/cart/cartSlice";
import "./css/CartPage.css";

export default function CartPage() {
  const cart = useSelector((s) => s.cart.items || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleQtyChange = (id, qty) => {
    if (qty < 1) return;
    dispatch(updateQty({ id, qty }));
  };

  const handleRemove = (id) => {
    dispatch(remove(id));
  };

  const handleIncrement = (id, currentQty) => {
    handleQtyChange(id, currentQty + 1);
  };

  const handleDecrement = (id, currentQty) => {
    if (currentQty > 1) {
      handleQtyChange(id, currentQty - 1);
    }
  };

  const handleContinueShopping = () => {
    navigate("/products");
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      cart.forEach(item => dispatch(remove(item.id)));
    }
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = subtotal > 500 ? 0 : 50; // Free shipping over ₹500
  const tax = Math.round(subtotal * 0.18); // 18% GST
  const total = subtotal + shipping + tax;
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const savings = cart.reduce((acc, item) => {
    const originalPrice = item.originalPrice || item.price;
    return acc + (originalPrice - item.price) * item.qty;
  }, 0);

  return (
    <div className="cart-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/home" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Shopping Cart</span>
        </nav>

        {/* Header Section */}
        <div className="cart-header">
          <div className="header-content">
            <h1 className="cart-title">Shopping Cart</h1>
            <div className="cart-stats">
              <span className="items-count">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </span>
              {savings > 0 && (
                <span className="savings-badge">
                  You save ₹{savings}
                </span>
              )}
            </div>
          </div>

          {cart.length > 0 && (
            <div className="header-actions">
              <button
                className="continue-shopping-btn"
                onClick={handleContinueShopping}
                title="Continue shopping for more products"
                aria-label="Continue shopping"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Continue Shopping
              </button>
              <button
                className="clear-cart-btn"
                onClick={handleClearCart}
                title="Remove all items from cart"
                aria-label="Clear entire cart"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Clear Cart
              </button>
            </div>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-content">
              <div className="empty-cart-icon">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                  <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z" stroke="#fc2779" strokeWidth="2"/>
                  <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z" stroke="#fc2779" strokeWidth="2"/>
                  <path d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6" stroke="#fc2779" strokeWidth="2"/>
                </svg>
              </div>
              <h2 className="empty-cart-title">Your cart is empty</h2>
              <p className="empty-cart-description">
                Looks like you haven't added anything to your cart yet.
                Start shopping to fill it with amazing products!
              </p>
              <button
                className="start-shopping-btn"
                onClick={handleContinueShopping}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Start Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Cart Items */}
            <div className="cart-items-section">
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <div className="item-image">
                      <Link to={`/product/${item.id}`}>
                        <img
                          src={item.image || item.img}
                          alt={item.title || item.name}
                          className="cart-thumb"
                        />
                      </Link>
                    </div>

                    <div className="item-details">
                      <div className="item-info">
                        <Link to={`/product/${item.id}`} className="item-title">
                          {item.title || item.name}
                        </Link>
                        <div className="item-price-section">
                          <span className="current-price">₹{item.price}</span>
                          {item.originalPrice && item.originalPrice > item.price && (
                            <span className="original-price">₹{item.originalPrice}</span>
                          )}
                        </div>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <span className="discount-badge">
                            {Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}% off
                          </span>
                        )}
                      </div>

                      <div className="item-actions">
                        <div className="quantity-controls">
                          <button
                            className="qty-btn"
                            onClick={() => handleDecrement(item.id, item.qty)}
                            disabled={item.qty <= 1}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                              <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                          </button>
                          <span className="qty-value">{item.qty}</span>
                          <button
                            className="qty-btn"
                            onClick={() => handleIncrement(item.id, item.qty)}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                          </button>
                        </div>

                        <div className="item-total">
                          <span className="total-price">₹{item.price * item.qty}</span>
                        </div>

                        <button
                          className="remove-item-btn"
                          onClick={() => handleRemove(item.id)}
                          title="Remove this item from cart"
                          aria-label={`Remove ${item.title || item.name} from cart`}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="cart-summary">
              <div className="summary-header">
                <h3 className="summary-title">Order Summary</h3>
                <div className="order-info">
                  <span className="total-items">{totalItems} items</span>
                </div>
              </div>

              <div className="summary-breakdown">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>

                <div className="summary-row">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "free-shipping" : ""}>
                    {shipping === 0 ? "Free" : `₹${shipping}`}
                  </span>
                </div>

                <div className="summary-row">
                  <span>Tax (GST 18%)</span>
                  <span>₹{tax.toLocaleString()}</span>
                </div>

                {savings > 0 && (
                  <div className="summary-row savings">
                    <span>You Save</span>
                    <span>-₹{savings.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="summary-total">
                <div className="total-row">
                  <span className="total-label">Total</span>
                  <span className="total-amount">₹{total.toLocaleString()}</span>
                </div>
              </div>

              {subtotal < 500 && (
                <div className="free-shipping-notice">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Add ₹{(500 - subtotal).toLocaleString()} more for free shipping
                </div>
              )}

              <div className="summary-actions">
                <button
                  className="checkout-btn"
                  onClick={() => navigate("/checkout")}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12l2 2 4-4M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Proceed to Checkout
                </button>

                <Link to="/wishlist" className="view-wishlist-link">
                  View Wishlist
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
