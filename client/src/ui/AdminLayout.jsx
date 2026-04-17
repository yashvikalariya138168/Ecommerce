import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function SideItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => (isActive ? "side-link side-link-active" : "side-link")}
    >
      {children}
    </NavLink>
  );
}

export function AdminLayout() {
  return (
    <div className="admin-grid">
      <aside className="admin-side">
        <div className="admin-side-title">Admin</div>
        <SideItem to="/admin/dashboard">Dashboard</SideItem>
        <SideItem to="/admin/products">Products</SideItem>
        <SideItem to="/admin/orders">Orders</SideItem>
        <SideItem to="/admin/users">Users</SideItem>
        <SideItem to="/admin/settings">Settings</SideItem>
      </aside>
      <section className="admin-content">
        <Outlet />
      </section>
    </div>
  );
}

