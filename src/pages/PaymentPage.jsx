import React, { useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clear } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import "./css/PaymentPage.css";

export default function PaymentPage() {
  const items = useSelector((s) => s.cart.items || []);
  const subtotal = useMemo(() => items.reduce((a, it) => a + it.price * it.qty, 0), [items]);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onPay = async (method = "card") => {
    if (items.length === 0) {
      alert("Cart is empty.");
      return;
    }
    setProcessing(true);

    // Simulate payment processing delay
    await new Promise((r) => setTimeout(r, 1200));

    // In real app: call backend to capture payment, create order, etc.
    dispatch(clear()); // clear cart on success
    setProcessing(false);

    // navigate to success page
    navigate("/order-success", { replace: true });
  };

  return (
    <div className="payment container">
      <h2>Payment</h2>

      <div className="payment-grid">
        <div className="payment-left">
          <div className="payment-methods">
            <h3>Payment method</h3>

            <div className="pm-row">
              <button className="pm-card" onClick={() => onPay("card")} disabled={processing}>
                Pay with Card
              </button>

              <button className="pm-upi" onClick={() => onPay("upi")} disabled={processing}>
                Pay with UPI
              </button>

              <button className="pm-cod" onClick={() => onPay("cod")} disabled={processing}>
                Cash on delivery
              </button>
            </div>
          </div>
        </div>

        <aside className="payment-right">
          <h3>Order summary</h3>
          <div className="order-items">
            {items.map((it) => (
              <div className="oi" key={it.id}>
                <img src={it.img} alt={it.title} />
                <div className="oi-info">
                  <div className="oi-title">{it.title}</div>
                  <div className="oi-meta">Qty {it.qty} • ₹{it.price}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="order-totals">
            <div className="row"><span>Subtotal</span><b>₹{subtotal}</b></div>
            <div className="row"><span>Shipping</span><b>Free</b></div>
            <div className="row total"><span>Total</span><b>₹{subtotal}</b></div>
          </div>

          <button className="pay-btn" onClick={() => onPay("card")} disabled={processing}>
            {processing ? "Processing…" : "Pay Now"}
          </button>
        </aside>
      </div>
    </div>
  );
}
