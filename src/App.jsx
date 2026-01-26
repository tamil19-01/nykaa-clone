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

function Layout({ children }) {
  return (
    <>
      <Topbar />
      <Header />
      <CategoryNav />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route
        path="/home"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/products"
        element={
          <Layout>
            <ProductListing />
          </Layout>
        }
      />
      <Route
        path="/products/:category"
        element={
          <Layout>
            <ProductListing />
          </Layout>
        }
      />
      <Route
        path="/products/:category/:subcategory"
        element={
          <Layout>
            <ProductListing />
          </Layout>
        }
      />
      <Route
        path="/product/:id"
        element={
          <Layout>
            <ProductDetail />
          </Layout>
        }
      />
      <Route
        path="/luxe"
        element={
          <Layout>
            <LuxePage />
          </Layout>
        }
      />
      <Route
        path="/wishlist"
        element={
          <Layout>
            <WishlistPage />
          </Layout>
        }
      />
      <Route
        path="/cart"
        element={
          <Layout>
            <CartPage />
          </Layout>
        }
      />
      <Route
        path="/checkout"
        element={
          <Layout>
            <RequireAuth>
              <CheckoutPage />
            </RequireAuth>
          </Layout>
        }
      />
      <Route
        path="/payment"
        element={
          <Layout>
            <PaymentPage />
          </Layout>
        }
      />
      <Route
        path="/order-success"
        element={
          <Layout>
            <OrderSuccess />
          </Layout>
        }
      />
      <Route
        path="/admin"
        element={
          <Layout>
            <RequireAuth role="admin">
              <AdminPanel />
            </RequireAuth>
          </Layout>
        }
      />
    </Routes>
  );
}
