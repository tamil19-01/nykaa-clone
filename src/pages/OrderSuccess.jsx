import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <h2>Order Successful 🎉</h2>
      <p>Your order has been placed successfully.</p>
      <Link to="/">Continue Shopping</Link>
    </div>
  );
}
