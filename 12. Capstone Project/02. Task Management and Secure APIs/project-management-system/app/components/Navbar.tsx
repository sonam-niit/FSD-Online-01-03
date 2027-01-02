import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import LogoutButton from "./LogoutButton";

export default async function Navbar() {
  const user = await getCurrentUser();

  return (
    <nav className="flex flex-wrap items-center gap-4 border-b bg-white px-6 py-3">
      <Link href="/" className="font-bold">Project Manager</Link>
      {user ? (
        <>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/projects">Projects</Link>
          {user.role === "admin" && <Link href="/admin">Admin</Link>}
          <span className="ml-auto text-sm text-gray-600">{user.name} ({user.role})</span>
          <LogoutButton />
        </>
      ) : (
        <>
          <Link href="/login" className="ml-auto">Login</Link>
          <Link href="/register">Register</Link>
        </>
      )}
    </nav>
  );
}
