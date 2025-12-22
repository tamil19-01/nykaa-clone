import React from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

export default function RequireAuth({ children, requireAdmin = false }) {
  const user = useSelector((s) => s.auth && s.auth.user);
  const location = useLocation();

  if (!user) {
    // redirect to login with state so it can go back
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  if (requireAdmin && !user.isAdmin) {
    return <div className="container" style={{ padding: 20 }}>Access denied: admin only.</div>;
  }
  return children;
}
