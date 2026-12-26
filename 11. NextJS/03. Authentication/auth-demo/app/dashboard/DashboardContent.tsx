import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export default async function DashboardContent() {

  await connection();

  //Session Management
  // Protected Route
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div>
      <h1>Dashboard</h1>

      <h2>Welcome, {session.user.name}</h2>

      <p>Email: {session.user.email}</p>
    </div>
  );
}