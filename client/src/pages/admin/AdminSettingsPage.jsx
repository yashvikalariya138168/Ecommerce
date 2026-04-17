import React, { useState } from "react";
import { api } from "../../lib/api";

export function AdminSettingsPage() {
  const [seedError, setSeedError] = useState("");
  const [seedOk, setSeedOk] = useState("");

  async function seedProducts() {
    try {
      setSeedError("");
      setSeedOk("");
      await api.post("/admin/seed-products");
      setSeedOk("Seeded products.");
    } catch (e) {
      setSeedError(e?.response?.data?.error || "Failed to seed");
    }
  }

  return (
    <div className="stack gap-lg">
      <h2 className="h2">Settings</h2>
      <div className="card stack gap-sm">
        <div className="card-title">Demo tools</div>
        <div className="muted">These endpoints are for development/demo convenience.</div>
        <button className="btn btn-primary" onClick={seedProducts}>
          Seed sample products
        </button>
        {seedOk ? <div className="muted">{seedOk}</div> : null}
        {seedError ? <div className="error">{seedError}</div> : null}
      </div>
    </div>
  );
}

