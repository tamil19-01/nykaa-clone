import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./css/CheckoutPage.css";

export default function CheckoutPage() {
  // ✅ Hooks ONLY here
  const navigate = useNavigate();
  const cart = useSelector((s) => s.cart.items || []);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const proceedToPayment = () => {
    navigate("/payment");
  };

  return (
    <div className="checkout-page container">
      <h2>Checkout</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="checkout-layout">
          {/* LEFT */}
          <div className="checkout-left">
            <h3>Delivery Address</h3>
            <input placeholder="Full Name" />
            <input placeholder="Phone Number" />
            <input placeholder="Address" />
            <input placeholder="City, State, Pincode" />
          </div>

          {/* RIGHT */}
          <div className="checkout-summary">
            <h3>Order Summary</h3>

            {cart.map((item) => (
              <div key={item.id} className="checkout-item">
                <span>{item.title}</span>
                <span>
                  {item.qty} × ₹{item.price}
                </span>
              </div>
            ))}

            <div className="checkout-total">
              <b>Total: ₹{subtotal}</b>
            </div>

            <button
              className="checkout-btn"
              onClick={proceedToPayment}
              type="button"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
