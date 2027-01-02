"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/validation";
import type { ProjectDTO, SafeUser, TaskDTO } from "@/types";

export default function TaskManager({ project, user }: { project: ProjectDTO; user: SafeUser }) {
  const [tasks, setTasks] = useState<TaskDTO[]>([]);
  const [editing, setEditing] = useState<TaskDTO | null>(null);
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [error, setError] = useState("");
  const team = [project.owner, ...project.members.filter((m) => m._id !== project.owner._id)];

  const load = useCallback(async () => {
    const query = new URLSearchParams({ project: project._id });
    if (status) query.set("status", status);
    if (priority) query.set("priority", priority);
    try {
      setTasks(await api<TaskDTO[]>(`/api/tasks?${query}`));
    } catch (err) {
      setError((err as Error).message);
    }
  }, [project._id, status, priority]);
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
    const fields = Object.fromEntries(new FormData(form));
    const saved = editing
      ? await send(`/api/tasks/${editing._id}`, "PATCH", fields)
      : await send("/api/tasks", "POST", { ...fields, project: project._id });
    if (saved) {
      form.reset();
      setEditing(null);
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <p className="text-gray-600">{project.description}</p>
      {error && <p className="text-red-600">{error}</p>}

      {user.role !== "member" && (
        <form key={editing?._id ?? "new"} onSubmit={submit} className="card space-y-2">
          <input name="title" placeholder="Task title" defaultValue={editing?.title} maxLength={120} required className="input" />
          <input name="description" placeholder="Description" defaultValue={editing?.description} className="input" />
          <select name="priority" defaultValue={editing?.priority ?? "Medium"} className="input">
            {TASK_PRIORITIES.map((p) => <option key={p}>{p}</option>)}
          </select>
          <select name="assignee" defaultValue={editing?.assignee?._id ?? ""} className="input">
            <option value="">Unassigned</option>
            {team.map((m) => <option key={m._id} value={m._id}>{m.name}</option>)}
          </select>
          <input name="dueDate" type="date" defaultValue={editing?.dueDate?.slice(0, 10)} className="input" />
          <button className="btn">{editing ? "Update task" : "Add task"}</button>
          {editing && <button type="button" onClick={() => setEditing(null)} className="ml-3">Cancel</button>}
        </form>
      )}

      <div className="flex gap-3">
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded border px-2 py-1">
          <option value="">All statuses</option>
          {TASK_STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} className="rounded border px-2 py-1">
          <option value="">All priorities</option>
          {TASK_PRIORITIES.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>

      {tasks.map((t) => (
        <div key={t._id} className="card flex flex-wrap items-center gap-3">
          <div className="mr-auto">
            <p className="font-semibold">{t.title} <span className="text-sm font-normal">[{t.priority}]</span></p>
            <p className="text-sm text-gray-600">
              {t.assignee?.name ?? "Unassigned"}
              {t.dueDate && ` · due ${t.dueDate.slice(0, 10)}`}
            </p>
          </div>
          <select value={t.status} className="rounded border px-2 py-1"
            disabled={user.role === "member" && t.assignee?._id !== user.id}
            onChange={(e) => send(`/api/tasks/${t._id}`, "PATCH", { status: e.target.value })}>
            {TASK_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          {user.role !== "member" && (
            <button className="text-sm text-indigo-700" onClick={() => setEditing(t)}>Edit</button>
          )}
          {user.role === "admin" && (
            <button className="text-sm text-red-600"
              onClick={() => confirm("Delete this task?") && send(`/api/tasks/${t._id}`, "DELETE")}>
              Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
