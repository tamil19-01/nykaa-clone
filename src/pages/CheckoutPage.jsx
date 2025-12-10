import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
// inside CheckoutPage component
import { useNavigate } from "react-router";
const navigate = useNavigate();

const goToPayment = () => {
  // you may validate shipping fields here
  navigate("/payment");
};

// ... in JSX
<button className="pay-now" onClick={goToPayment}>Proceed to Payment</button>


export default function CheckoutPage() {
  const items = useSelector(s => s.cart.items || []);
  const total = items.reduce((t,i)=>t + (i.price||0)*(i.qty||1), 0);
  const dispatch = useDispatch();

  const placeOrder = () => {
    // demo: clear cart and show simple confirmation
    dispatch(clearCart());
    alert("Order placed (demo).");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Checkout</h2>
      <p>Order total: ₹{total}</p>
      <div>
        <label>
          Name <input type="text" placeholder="Full name" />
        </label>
      </div>
      <div>
        <label>
          Address <textarea placeholder="Shipping address"></textarea>
        </label>
      </div>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}
