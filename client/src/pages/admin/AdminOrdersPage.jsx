import React, { useEffect, useState } from "react";
import { api } from "../../lib/api";

export function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/orders");
        setOrders(res.data.orders);
      } catch (e) {
        setError(e?.response?.data?.error || "Failed to load orders");
      }
    })();
  }, []);

  return (
    <div className="stack gap-lg">
      <h2 className="h2">Orders</h2>
      {error ? <div className="card error">{error}</div> : null}
      <div className="card stack gap-sm">
        {orders.length === 0 ? (
          <div className="muted">No orders yet.</div>
        ) : (
          orders.map((o) => (
            <div key={o._id} className="row between">
              <div className="stack gap-xs">
                <div className="card-title">Order #{String(o._id).slice(-6)}</div>
                <div className="muted">
                  {o.items.length} items • {o.status}
                </div>
              </div>
              <div className="price">₹{o.total}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

