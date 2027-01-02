import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import UserRoles from "@/app/components/UserRoles";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/unauthorized");
  return <UserRoles myId={user.id} />;
}
