import { requireProject, requireTask, readBody, withAuth } from "@/lib/api";
import { ApiError } from "@/lib/errors";
import { ok } from "@/lib/respond";
import { ROLES, rolesThatCan } from "@/lib/roles";
import { parseTask } from "@/lib/validation";

type Ctx = { params: Promise<{ id: string }> };

// READ one
export const GET = withAuth<Ctx>(ROLES, async (_req, user, { params }) => {
  const task = await requireTask((await params).id, user);
  return ok(await task.populate("assignee createdBy", "name email"));
});

// UPDATE
export const PATCH = withAuth<Ctx>(rolesThatCan("update"), async (req, user, { params }) => {
  const task = await requireTask((await params).id, user);
  const body = await readBody(req);
  const data = parseTask(body, "update");

  if (user.role === "member") {
    if (task.assignee?.toString() !== user.id) throw new ApiError("FORBIDDEN", "This is not your task");
    if (Object.keys(data).some((k) => k !== "status")) {
      throw new ApiError("FORBIDDEN", "Members can change only the status");
    }
  }

  if (data.assignee) {
    const project = await requireProject(task.project.toString(), user);
    if (![project.owner, ...project.members].map(String).includes(data.assignee)) {
      throw new ApiError("VALIDATION_ERROR", "Invalid input", { assignee: "Assignee is not in this project" });
    }
  }

  task.set(data);
  await task.save();
  return ok(task);
});

// DELETE
export const DELETE = withAuth<Ctx>(rolesThatCan("delete"), async (_req, user, { params }) => {
  const task = await requireTask((await params).id, user);
  await task.deleteOne();
  return ok({ id: task._id });
});
