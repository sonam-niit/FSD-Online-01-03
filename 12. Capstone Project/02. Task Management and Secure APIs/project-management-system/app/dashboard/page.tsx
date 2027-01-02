import { redirect } from "next/navigation";
import { projectFilter } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import Task from "@/models/Task";
import Project from "@/models/Project";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const projects = await Project.find(projectFilter(user)).select("_id");
  const ids = projects.map((p) => p._id);
  const [tasks, done, mine] = await Promise.all([
    Task.countDocuments({ project: { $in: ids } }),
    Task.countDocuments({ project: { $in: ids }, status: "Done" }),
    Task.countDocuments({ assignee: user.id, status: { $ne: "Done" } }),
  ]);
  const stats = [["Projects", ids.length], ["Tasks", tasks], ["Completed", done], ["My open tasks", mine]];

  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="text-gray-600">Welcome to Project Manager, {user.name}</p>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="card">
            <p className="text-3xl font-bold">{value}</p>
            <p className="text-sm text-gray-600">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
