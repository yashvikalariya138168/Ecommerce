import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../lib/api";
import { addToCart } from "../../state/cartStore";

export function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const maxQty = useMemo(() => Math.max(1, Math.min(10, product?.stock ?? 1)), [product]);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const res = await api.get(`/products/${id}`);
        setProduct(res.data.product);
      } catch (e) {
        setError(e?.response?.data?.error || "Failed to load product");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  function onAdd() {
    if (!product) return;
    addToCart(product, qty);
    alert("Added to cart");
  }

  if (loading) return <div className="card">Loading…</div>;
  if (error) return <div className="card error">{error}</div>;
  if (!product) return <div className="card">Not found</div>;

  return (
    <div className="stack gap-lg">
      <div className="row between">
        <Link className="btn btn-ghost" to="/products">
          ← Back
        </Link>
        <Link className="btn btn-ghost" to="/cart">
          Cart
        </Link>
      </div>

      <div className="card">
        <div className="row between">
          <div className="stack gap-xs">
            <div className="card-title">{product.title}</div>
            <div className="muted">{product.description || "No description"}</div>
            <div className="price">₹{product.price}</div>
          </div>
          <div className="stack gap-sm right">
            <div className="badge">{product.stock} in stock</div>
            <div className="row gap-sm">
              <input
                className="input"
                type="number"
                min={1}
                max={maxQty}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Math.min(maxQty, Number(e.target.value) || 1)))}
                style={{ width: 90 }}
              />
              <button className="btn btn-primary" onClick={onAdd}>
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

