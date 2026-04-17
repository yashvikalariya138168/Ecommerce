import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../state/AuthProvider.jsx";

export function RequireAdmin({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="card">Loading…</div>;
  if (!user) return <Navigate to="/auth" replace />;
  if (user.role !== "admin") return <Navigate to="/" replace />;
  return children;
}

