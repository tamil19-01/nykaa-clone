import React from "react";
import "./css/Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>© {new Date().getFullYear()} Nykaa Clone — Demo</div>
        <div>Privacy • Terms • Contact</div>
      </div>
    </footer>
  );
}
