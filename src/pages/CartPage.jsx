import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateQty, remove } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom"; // <- FIXED: react-router-dom-dom
import "./css/CartPage.css";

export default function CartPage() {
  const cart = useSelector((s) => s.cart.items || []);
  const dispatch = useDispatch();
  const navigate = useNavigate(); // create navigate here

  // Use the imported action creators
  const handleQtyChange = (id, qty) => {
    dispatch(updateQty({ id, qty }));
  };

  const handleRemove = (id) => {
    dispatch(remove(id));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="cart-page container">
      <h2 className="cart-title">My Cart</h2>

      {cart.length === 0 ? (
        <div className="cart-empty">Your cart is empty.</div>
      ) : (
        <div className="cart-layout">
          {/* LEFT */}
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.img} alt={item.title} className="cart-thumb" />

                <div className="cart-info">
                  <p className="cart-name">{item.title}</p>
                  <p className="cart-price">₹{item.price}</p>

                  <div className="cart-actions">
                    <select
                      value={item.qty}
                      onChange={(e) =>
                        handleQtyChange(item.id, Number(e.target.value))
                      }
                    >
                      {[1, 2, 3, 4, 5].map((q) => (
                        <option key={q} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>

                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT */}
          <div className="cart-summary">
            <h3>Summary</h3>

            <p className="summary-row">
              <span>Subtotal:</span> <b>₹{subtotal}</b>
            </p>

            <p className="summary-row">
              <span>Shipping:</span> <b>Free</b>
            </p>

            <p className="summary-total">
              <span>Total:</span> <b>₹{subtotal}</b>
            </p>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
              type="button"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
