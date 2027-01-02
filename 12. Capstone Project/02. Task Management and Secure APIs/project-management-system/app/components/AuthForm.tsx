"use client";

import { useState } from "react";
import { api } from "@/lib/client";
import { homeFor } from "@/lib/roles";
import type { SafeUser } from "@/types";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setError("");
    try {
      const body = Object.fromEntries(new FormData(form));
      const user = await api<SafeUser>(`/api/auth/${mode}`, "POST", body);
      window.location.href = homeFor[user.role]; // each role has its own page
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="card mx-auto max-w-sm space-y-3">
      <h1 className="text-2xl font-bold capitalize">{mode}</h1>
      {mode === "register" && <input name="name" placeholder="Name" required className="input" />}
      <input name="email" type="email" placeholder="Email" required className="input" />
      <input name="password" type="password" placeholder="Password" minLength={8} required className="input" />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button disabled={busy} className="btn w-full">{busy ? "Please wait..." : mode}</button>
    </form>
  );
}
