import React, { useEffect, useState } from "react";
import { api } from "../../lib/api";

export function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/admin/stats");
        setStats(res.data);
      } catch (e) {
        setError(e?.response?.data?.error || "Failed to load admin stats");
      }
    })();
  }, []);

  return (
    <div className="stack gap-lg">
      <h2 className="h2">Dashboard</h2>
      {error ? <div className="card error">{error}</div> : null}
      {stats ? (
        <div className="grid-3">
          <div className="card">
            <div className="card-title">Users</div>
            <div className="big">{stats.users}</div>
          </div>
          <div className="card">
            <div className="card-title">Products</div>
            <div className="big">{stats.products}</div>
          </div>
          <div className="card">
            <div className="card-title">Orders</div>
            <div className="big">{stats.orders}</div>
          </div>
        </div>
      ) : (
        <div className="card">Loading…</div>
      )}
    </div>
  );
}

