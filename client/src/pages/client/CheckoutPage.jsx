import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../lib/api";
import { clearCart, getCart } from "../../state/cartStore";

export function CheckoutPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const items = useMemo(() => getCart(), []);
  const total = useMemo(() => items.reduce((sum, x) => sum + x.price * x.quantity, 0), [items]);

  const [form, setForm] = useState({
    line1: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  async function placeOrder() {
    try {
      setSubmitting(true);
      setError("");
      const payload = {
        items: items.map((x) => ({ productId: x.productId, quantity: x.quantity })),
        shippingAddress: form,
      };
      await api.post("/orders", payload);
      clearCart();
      alert("Order placed!");
      navigate("/");
    } catch (e) {
      setError(e?.response?.data?.error || "Failed to place order");
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) return <div className="card">Cart is empty.</div>;

  return (
    <div className="stack gap-lg">
      <h2 className="h2">Checkout</h2>

      {error ? <div className="card error">{error}</div> : null}

      <div className="card stack gap-sm">
        <div className="card-title">Shipping address</div>
        <div className="grid-2">
          <input className="input" placeholder="Address line" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} />
          <input className="input" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          <input className="input" placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
          <input className="input" placeholder="Postal code" value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} />
          <input className="input" placeholder="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
        </div>
      </div>

      <div className="card row between">
        <div className="card-title">Total</div>
        <div className="price">₹{total}</div>
      </div>

      <button className="btn btn-primary" disabled={submitting} onClick={placeOrder}>
        {submitting ? "Placing…" : "Place order"}
      </button>
    </div>
  );
}

