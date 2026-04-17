import React, { useEffect, useState } from "react";
import { api } from "../../lib/api";

export function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/admin/users");
        setUsers(res.data.users);
      } catch (e) {
        setError(e?.response?.data?.error || "Failed to load users");
      }
    })();
  }, []);

  return (
    <div className="stack gap-lg">
      <h2 className="h2">Users</h2>
      {error ? <div className="card error">{error}</div> : null}
      <div className="card stack gap-sm">
        {users.map((u) => (
          <div key={u.id} className="row between">
            <div className="stack gap-xs">
              <div className="card-title">{u.name}</div>
              <div className="muted">{u.email}</div>
            </div>
            <span className="badge">{u.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

