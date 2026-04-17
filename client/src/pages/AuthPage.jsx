import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthProvider.jsx";

export function AuthPage() {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  async function onSubmit(e) {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      if (mode === "login") {
        await login({ email: form.email, password: form.password });
      } else {
        await register({ name: form.name, email: form.email, password: form.password });
      }
      navigate("/");
    } catch (e2) {
      setError(e2?.response?.data?.error || "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="card auth-card stack gap-md">
        <div className="row between">
          <h2 className="h2">{mode === "login" ? "Sign in" : "Create account"}</h2>
          <button className="btn btn-ghost" onClick={() => setMode(mode === "login" ? "register" : "login")}>
            {mode === "login" ? "Register" : "Login"}
          </button>
        </div>

        {error ? <div className="card error">{error}</div> : null}

        <form className="stack gap-sm" onSubmit={onSubmit}>
          {mode === "register" ? (
            <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          ) : null}
          <input className="input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input
            className="input"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button className="btn btn-primary" disabled={loading}>
            {loading ? "Please wait…" : mode === "login" ? "Login" : "Register"}
          </button>
        </form>

        <div className="muted">
          Tip: create an admin user via the API route <code>/api/admin/create-admin</code> (requires an existing admin),
          or change a user’s role directly in MongoDB for demos.
        </div>
      </div>
    </div>
  );
}

