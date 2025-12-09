import React from "react";
import "./css/Topbar.css";

/*
  Left: vertical marquee (unchanged)
  Right: list of actions with icons and separators.
  Replace the /src/assets/*.png with your actual icons or SVGs.
*/

const RIGHT_ITEMS = [
  { key: "app", icon: "/src/assets/icon-app.png", label: "Get App" },
  { key: "store", icon: "/src/assets/icon-store.png", label: "Store & Events" },
  { key: "gift", icon: "/src/assets/icon-gift.png", label: "Gift Card" },
  { key: "help", icon: "/src/assets/icon-help.png", label: "Help" }
];

export default function TopBanner() {
  return (
    <div className="top-banner">
      {/* LEFT: marquee (vertical, left-aligned) */}
      <div className="marquee-wrap">
        <div className="vertical-marquee" aria-hidden="false">
          <span className="marquee-item">BEAUTY BONANZA Get Your Amazing Deals!</span>
        </div>
      </div>

      {/* RIGHT: action items — icons + labels separated by vertical bars */}
      <div className="topbar-actions" aria-label="Top actions">
        {RIGHT_ITEMS.map((it, idx) => (
          <div key={it.key} className="action-item" role="button" tabIndex={0}>
            <img src={it.icon} alt="" className="action-icon" aria-hidden="true" />
            <span className="action-label">{it.label}</span>
            {/* separator except after last */}
            {idx < RIGHT_ITEMS.length - 1 && <span className="action-sep" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </div>
  );
}
