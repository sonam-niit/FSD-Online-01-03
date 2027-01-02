import { withAuth } from "@/lib/api";
import { ok } from "@/lib/respond";
import { ROLES } from "@/lib/roles";

export const GET = withAuth(ROLES, async (_req, user) => ok(user));
