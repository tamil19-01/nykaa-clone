import React from "react";
import { Routes, Route } from "react-router-dom";
import Topbar from "./components/Topbar";
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductListing from "./pages/ProductListing";
import ProductDetail from "./pages/ProductDetails";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from "./pages/PaymentPage";
import OrderSuccess from "./pages/OrderSuccess";
import LoginPage from "./pages/LoginPage";
import AdminPanel from "./pages/AdminPanel";
import LuxePage from "./pages/LuxePage";
import WishlistPage from "./pages/WishlistPage";

import RequireAuth from "./components/RequireAuth";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<LoginPage />}
      />

      <Route
        path="/home"
        element={
          <>
            <Topbar />
            <Header />
            <CategoryNav />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<ProductListing />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/luxe" element={<LuxePage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/cart" element={<CartPage />} />

              <Route
                path="/checkout"
                element={
                  <RequireAuth>
                    <CheckoutPage />
                  </RequireAuth>
                }
              />

              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/order-success" element={<OrderSuccess />} />

              <Route
                path="/admin"
                element={
                  <RequireAuth role="admin">
                    <AdminPanel />
                  </RequireAuth>
                }
              />
            </Routes>

            <Footer />
          </>
        }
      />

      <Route
        path="/*"
        element={
          <>
            <Topbar />
            <Header />
            <CategoryNav />

            <Routes>
              <Route path="/products" element={<ProductListing />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/luxe" element={<LuxePage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/cart" element={<CartPage />} />

              <Route
                path="/checkout"
                element={
                  <RequireAuth>
                    <CheckoutPage />
                  </RequireAuth>
                }
              />

              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/order-success" element={<OrderSuccess />} />

              <Route
                path="/admin"
                element={
                  <RequireAuth role="admin">
                    <AdminPanel />
                  </RequireAuth>
                }
              />
            </Routes>

            <Footer />
          </>
        }
      />
    </Routes>
  );
}
