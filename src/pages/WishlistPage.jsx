import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggle as removeFromWishlist } from "../features/wishlist/wishlistSlice";
import { add as addToCart } from "../features/cart/cartSlice";
import ProductCard from "../components/ProductCard";
import "./css/WishlistPage.css";

export default function WishlistPage() {
  const wishlistIds = useSelector((state) => state.wishlist.ids);
  const products = useSelector((state) => state.products.list);
  const wishlistItems = products.filter(product => wishlistIds.includes(product.id));
  const dispatch = useDispatch();

  const handleRemoveFromWishlist = (productId) => {
    dispatch(removeFromWishlist(productId));
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    dispatch(removeFromWishlist(product.id));
  };

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1>My Wishlist</h1>
          <p>{wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}</p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="empty-wishlist">
            <div className="empty-wishlist-content">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="#fc2779" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h2>Your wishlist is empty</h2>
              <p>Add items you love to your wishlist and review them anytime.</p>
              <a href="/products" className="shop-now-btn">Start Shopping</a>
            </div>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlistItems.map((product) => (
              <div key={product.id} className="wishlist-item">
                <ProductCard product={product} />
                <div className="wishlist-actions">
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemoveFromWishlist(product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
