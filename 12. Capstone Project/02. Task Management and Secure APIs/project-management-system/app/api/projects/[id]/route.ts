import { NextResponse } from "next/server";
import { fail, findProject, readBody, text, withUser } from "@/lib/api";
import Task from "@/models/Task";
import User from "@/models/User";
import { hasPermission } from "@/lib/roles";


type Ctx = { params: Promise<{ id: string }> };

export const GET = withUser<Ctx>(async (_req, user, { params }) => {
  const project = await findProject((await params).id, user);
  if (!project) return fail("Project not found", 404);
  return NextResponse.json(await project.populate("owner members", "name email"));
});

// UPDATE
export const PATCH = withUser<Ctx>(async (req, user, { params }) => {
  const project = await findProject((await params).id, user);
  if (!project) return fail("Project not found", 404);
  const allowed = user.role === "admin" || (user.role === "manager" && project.owner.toString() === user.id);
  if (!allowed) return fail("Not allowed", 403);

  const body = await readBody(req);
  if ("name" in body) project.name = text(body.name);
  if ("description" in body) project.description = text(body.description);
  if ("status" in body) project.set("status", text(body.status));
  if ("memberEmails" in body) {
    const emails = text(body.memberEmails).toLowerCase().split(",").map((e) => e.trim()).filter(Boolean);
    const members = await User.find({ email: { $in: emails } }).select("_id");
    project.members = members.map((m) => m._id);
  }
  await project.save();
  return NextResponse.json(project);
});

// DELETE
export const DELETE = withUser<Ctx>(async (_req, user, { params }) => {
  if (!hasPermission(user.role, "delete")) return fail("Only an admin can delete", 403);
  const project = await findProject((await params).id, user);
  if (!project) return fail("Project not found", 404);

  await Task.deleteMany({ project: project._id });
  await project.deleteOne();
  return NextResponse.json({ ok: true });
});
