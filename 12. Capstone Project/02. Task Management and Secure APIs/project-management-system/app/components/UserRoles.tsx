"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client";
import type { Person, Role } from "@/types";

type Row = Person & { role: Role };

export default function UserRoles({ myId }: { myId: string }) {
  const [users, setUsers] = useState<Row[]>([]);

  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setUsers(await api<Row[]>("/api/users"));
    } catch (err) {
      setError((err as Error).message);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function change(id: string, role: string) {
    try {
      await api(`/api/users/${id}`, "PATCH", { role });
      await load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">User roles</h1>
      {error && <p className="text-red-600">{error}</p>}
      {users.map((u) => (
        <div key={u._id} className="card flex justify-between gap-3">
          <span>{u.name} <span className="text-gray-500">{u.email}</span></span>
          <select value={u.role} disabled={u._id === myId} onChange={(e) => change(u._id, e.target.value)}>
            <option>admin</option>
            <option>manager</option>
            <option>member</option>
          </select>
        </div>
      ))}
    </div>
  );
}
