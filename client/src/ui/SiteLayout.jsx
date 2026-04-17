import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../state/AuthProvider.jsx";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}
      end
    >
      {children}
    </NavLink>
  );
}

export function SiteLayout() {
  const { user, logout, loading } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-row">
          <Link to="/" className="brand">
            MERN Shop
          </Link>
          <nav className="nav">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/products">Products</NavItem>
            <NavItem to="/cart">Cart</NavItem>
            {user?.role === "admin" ? <NavItem to="/admin/dashboard">Admin</NavItem> : null}
          </nav>
          <div className="auth-box">
            {loading ? (
              <span className="muted">Loading…</span>
            ) : user ? (
              <>
                <span className="muted">Hi, {user.name}</span>
                <button className="btn btn-ghost" onClick={logout}>
                  Logout
                </button>
              </>
            ) : (
              <Link className="btn btn-primary" to="/auth">
                Sign in
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="container main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-row">
          <span className="muted">Demo e-commerce built with MERN</span>
        </div>
      </footer>
    </div>
  );
}

