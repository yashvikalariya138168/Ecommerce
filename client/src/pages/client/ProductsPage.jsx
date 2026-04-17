import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";

export function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/products");
        setProducts(res.data.products);
      } catch (e) {
        setError(e?.response?.data?.error || "Failed to load products");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="stack gap-lg">
      <div className="row between">
        <h2 className="h2">Products</h2>
        <Link className="btn btn-ghost" to="/cart">
          View cart
        </Link>
      </div>

      {loading ? <div className="card">Loading…</div> : null}
      {error ? <div className="card error">{error}</div> : null}

      <div className="grid-3">
        {products.map((p) => (
          <Link key={p._id} to={`/products/${p._id}`} className="card card-link">
            <div className="card-title">{p.title}</div>
            <div className="muted clamp-2">{p.description || "No description"}</div>
            <div className="row between">
              <div className="price">₹{p.price}</div>
              <div className="badge">{p.stock} in stock</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

