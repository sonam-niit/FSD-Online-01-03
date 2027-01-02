import { requireProject, projectFilter, readBody, withAuth } from "@/lib/api";
import { ApiError } from "@/lib/errors";
import { ok } from "@/lib/respond";
import { ROLES, rolesThatCan } from "@/lib/roles";
import { TASK_PRIORITIES, TASK_STATUSES, isObjectId, parseTask } from "@/lib/validation";
import Project from "@/models/Project";
import Task from "@/models/Task";

// READ: /api/tasks?project=&status=&priority=&assignee=me
export const GET = withAuth(ROLES, async (req, user) => {
  const query = new URL(req.url).searchParams;
  const filter: Record<string, unknown> = {};

  const projectId = query.get("project");
  if (projectId) {
    filter.project = (await requireProject(projectId, user))._id;
  } else {
    filter.project = { $in: await Project.find(projectFilter(user)).distinct("_id") };
  }

  for (const [key, allowed] of [["status", TASK_STATUSES], ["priority", TASK_PRIORITIES]] as const) {
    const value = query.get(key);
    if (!value) continue;
    if (!(allowed as readonly string[]).includes(value)) {
      throw new ApiError("VALIDATION_ERROR", "Invalid filter", { [key]: `Use: ${allowed.join(", ")}` });
    }
    filter[key] = value;
  }

  const assignee = query.get("assignee");
  if (assignee) {
    if (assignee !== "me" && !isObjectId(assignee)) throw new ApiError("BAD_REQUEST", "Invalid assignee");
    filter.assignee = assignee === "me" ? user.id : assignee;
  }

  const tasks = await Task.find(filter)
    .populate("assignee createdBy", "name email")
    .populate("project", "name")
    .sort({ createdAt: -1 });
  return ok(tasks);
});

// CREATE
export const POST = withAuth(rolesThatCan("create"), async (req, user) => {
  const body = await readBody(req);
  const data = parseTask(body, "create");
  const project = await requireProject(body.project, user);

  const team = [project.owner, ...project.members].map(String);
  if (data.assignee && !team.includes(data.assignee)) {
    throw new ApiError("VALIDATION_ERROR", "Invalid input", { assignee: "Assignee is not in this project" });
  }

  const task = await Task.create({ ...data, project: project._id, createdBy: user.id });
  return ok(task, 201);
});
