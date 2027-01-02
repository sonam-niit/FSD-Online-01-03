"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client";
import type { ProjectDTO, SafeUser } from "@/types";

const STATUSES = ["Pending", "In Progress", "Completed"];

export default function ProjectManager({ user }: { user: SafeUser }) {
  const [projects, setProjects] = useState<ProjectDTO[]>([]);
  const [editing, setEditing] = useState<ProjectDTO | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setProjects(await api<ProjectDTO[]>("/api/projects"));
    } catch (err) {
      setError((err as Error).message);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function send(url: string, method: string, body?: object) {
    setError("");
    try {
      await api(url, method, body);
      await load();
      return true;
    } catch (err) {
      setError((err as Error).message);
      return false;
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    const ok = editing
      ? await send(`/api/projects/${editing._id}`, "PATCH", body)
      : await send("/api/projects", "POST", body);
    if (ok) {
      form.reset();
      setEditing(null);
    }
  }

  const canEdit = (p: ProjectDTO) =>
    user.role === "admin" || (user.role === "manager" && p.owner?._id === user.id);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Projects</h1>
      {error && <p className="text-red-600">{error}</p>}

      {user.role !== "member" && (
        <form key={editing?._id ?? "new"} onSubmit={submit} className="card space-y-2">
          <input name="name" placeholder="Project name" defaultValue={editing?.name} required className="input" />
          <textarea name="description" placeholder="Description" defaultValue={editing?.description} className="input" />
          <input name="memberEmails" placeholder="Member emails, comma separated (they must be registered)"
            defaultValue={editing?.members.map((m) => m.email).join(", ")} className="input" />
          <select name="status" defaultValue={editing?.status ?? "Pending"} className="input">
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <button className="btn">{editing ? "Update project" : "Create project"}</button>
          {editing && <button type="button" onClick={() => setEditing(null)} className="ml-3">Cancel</button>}
        </form>
      )}

      {projects.length === 0 && <p className="text-gray-600">No projects yet.</p>}
      {projects.map((p) => (
        <div key={p._id} className="card">
          <div className="flex justify-between gap-2">
            <Link href={`/projects/${p._id}`} className="font-semibold text-indigo-700">{p.name}</Link>
            <span className="text-sm">{p.status}</span>
          </div>
          <p className="text-gray-600">{p.description}</p>
          <div className="mt-2 flex gap-4 text-sm">
            {canEdit(p) && <button onClick={() => setEditing(p)} className="text-indigo-700">Edit</button>}
            {user.role === "admin" && (
              <button className="text-red-600"
                onClick={() => confirm("Delete this project and its tasks?") && send(`/api/projects/${p._id}`, "DELETE")}>
                Delete
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
