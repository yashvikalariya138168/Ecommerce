import React, { useEffect, useState } from "react";
import { api } from "../../lib/api";

export function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ title: "", price: 0, stock: 0, description: "" });
  const [creating, setCreating] = useState(false);

  async function load() {
    const res = await api.get("/products");
    setProducts(res.data.products);
  }

  useEffect(() => {
    (async () => {
      try {
        await load();
      } catch (e) {
        setError(e?.response?.data?.error || "Failed to load products");
      }
    })();
  }, []);

  async function createProduct(e) {
    e.preventDefault();
    try {
      setCreating(true);
      setError("");
      await api.post("/products", {
        title: form.title,
        description: form.description,
        price: Number(form.price),
        stock: Number(form.stock),
        imageUrl: "",
        active: true,
      });
      setForm({ title: "", price: 0, stock: 0, description: "" });
      await load();
    } catch (e2) {
      setError(e2?.response?.data?.error || "Failed to create product");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="stack gap-lg">
      <h2 className="h2">Products</h2>
      {error ? <div className="card error">{error}</div> : null}

      <div className="card stack gap-sm">
        <div className="card-title">Create product</div>
        <form className="grid-2" onSubmit={createProduct}>
          <input className="input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="input" type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input className="input" type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          <input className="input" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button className="btn btn-primary" disabled={creating} style={{ gridColumn: "1 / -1" }}>
            {creating ? "Creating…" : "Create"}
          </button>
        </form>
      </div>

      <div className="card stack gap-sm">
        <div className="card-title">Active products</div>
        <div className="stack gap-xs">
          {products.map((p) => (
            <div key={p._id} className="row between">
              <div>
                <strong>{p.title}</strong> <span className="muted">₹{p.price}</span>
              </div>
              <span className="badge">{p.stock} stock</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

