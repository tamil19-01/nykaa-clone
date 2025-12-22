import React from "react";
import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="container" style={{ padding: 40, textAlign: "center" }}>
      <h2>Order Placed Successfully 🎉</h2>
      <p>Your payment was successful. Thank you for shopping with us.</p>

      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: 20,
          padding: "12px 20px",
          background: "#ff2b8c",
          color: "#fff",
          borderRadius: 8,
          textDecoration: "none",
          fontWeight: 700,
        }}
      >
        Continue Shopping
      </Link>
    </div>
  );
}
