import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { SiteLayout } from "./ui/SiteLayout.jsx";
import { AdminLayout } from "./ui/AdminLayout.jsx";
import { RequireAuth } from "./ui/RequireAuth.jsx";
import { RequireAdmin } from "./ui/RequireAdmin.jsx";

import { HomePage } from "./pages/client/HomePage.jsx";
import { ProductsPage } from "./pages/client/ProductsPage.jsx";
import { ProductDetailsPage } from "./pages/client/ProductDetailsPage.jsx";
import { CartPage } from "./pages/client/CartPage.jsx";
import { CheckoutPage } from "./pages/client/CheckoutPage.jsx";
import { AuthPage } from "./pages/AuthPage.jsx";

import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage.jsx";
import { AdminProductsPage } from "./pages/admin/AdminProductsPage.jsx";
import { AdminOrdersPage } from "./pages/admin/AdminOrdersPage.jsx";
import { AdminUsersPage } from "./pages/admin/AdminUsersPage.jsx";
import { AdminSettingsPage } from "./pages/admin/AdminSettingsPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route
          path="/checkout"
          element={
            <RequireAuth>
              <CheckoutPage />
            </RequireAuth>
          }
        />
        <Route path="/auth" element={<AuthPage />} />
      </Route>

      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <AdminLayout />
          </RequireAdmin>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
