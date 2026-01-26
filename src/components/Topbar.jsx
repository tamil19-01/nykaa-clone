import React from "react";
import "./css/Topbar.css";

/*
  Left: vertical marquee (unchanged)
  Right: list of actions with icons and separators.
  Replace the /src/assets/*.png with your actual icons or SVGs.
*/

const RIGHT_ITEMS = [
  { key: "app", icon: "phone_iphone", label: "Get App" },
  { key: "store", icon: "store", label: "Store & Events" },
  { key: "gift", icon: "card_giftcard", label: "Gift Card" },
  { key: "help", icon: "help_outline", label: "Help" }
];

export default function TopBanner() {
  return (
    <div className="top-banner">
      {/* LEFT: marquee (vertical, left-aligned) */}
      <div className="marquee-wrap">
        <div className="vertical-marquee" aria-hidden="false">
          <span className="marquee-item">BEAUTY BONANZA Get Your Amazing Deals!</span>
          <span className="marquee-item">FREE SHIPPING on Orders Above ₹499</span>
          <span className="marquee-item">UP TO 50% OFF on Beauty Products</span>
          <span className="marquee-item">NEW ARRIVALS - Check Out Latest Trends</span>
        </div>
      </div>

      {/* RIGHT: action items — icons + labels separated by vertical bars */}
      <div className="topbar-actions" aria-label="Top actions">
        {RIGHT_ITEMS.map((it, idx) => (
          <React.Fragment key={it.key}>
            <div className="action-item" role="button" tabIndex={0}>
              <span className="material-icons action-icon" aria-hidden="true">{it.icon}</span>
              <span className="action-label">{it.label}</span>
            </div>
            {/* separator except after last */}
            {idx < RIGHT_ITEMS.length - 1 && <span className="action-sep" aria-hidden="true" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
