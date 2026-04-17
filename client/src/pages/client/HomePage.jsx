import React from "react";
import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <div className="stack gap-lg">
      <section className="hero-card">
        <div className="stack gap-sm">
          <h1 className="h1">Modern MERN E‑commerce</h1>
          <p className="muted">
            Client pages, admin pages, authentication, and MongoDB-backed API — ready to extend.
          </p>
          <div className="row gap-sm">
            <Link className="btn btn-primary" to="/products">
              Browse products
            </Link>
            <Link className="btn btn-ghost" to="/auth">
              Login / Register
            </Link>
          </div>
        </div>
      </section>

      <section className="grid-3">
        <div className="card">
          <div className="card-title">Client</div>
          <div className="muted">Home, Products, Product Details, Cart, Checkout</div>
        </div>
        <div className="card">
          <div className="card-title">Admin</div>
          <div className="muted">Dashboard, Products, Orders, Users, Settings</div>
        </div>
        <div className="card">
          <div className="card-title">Auth</div>
          <div className="muted">JWT cookies + role-based access</div>
        </div>
      </section>
    </div>
  );
}

