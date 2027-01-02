import { memberIds, projectFilter, readBody, withAuth } from "@/lib/api";
import { ok } from "@/lib/respond";
import { ROLES, rolesThatCan } from "@/lib/roles";
import { parseProject } from "@/lib/validation";
import Project from "@/models/Project";


export const GET = withAuth(ROLES, async (_req, user) => {
  const projects = await Project.find(projectFilter(user))
    .populate("owner members", "name email")
    .sort({ createdAt: -1 });
  return ok(projects);
});

export const POST = withAuth(rolesThatCan("create"), async (req, user) => {
  const { memberEmails, ...data } = parseProject(await readBody(req), "create");
  const project = await Project.create({
    ...data,
    owner: user.id,
    members: await memberIds(memberEmails ?? []),
  });
  return ok(project, 201);
});
