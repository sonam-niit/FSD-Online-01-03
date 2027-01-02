import { getCurrentUser } from "@/lib/auth";

import type { Role, SafeUser } from "@/types";
import { ApiError } from "./errors";
import { errorResponse } from "./respond";
import { isObjectId } from "./validation";
import Project from "@/models/Project";
import Task from "@/models/Task";
import User from "@/models/User";
import { NextResponse } from "next/server";

// Wraps a route handler: login check, role check, error handling
export function withAuth<C>(
  roles: Role[],
  handler: (req: Request, user: SafeUser, ctx: C) => Promise<Response>
) {
  return async (req: Request, ctx: C) => {
    try {
      const user = await getCurrentUser();
      if (!user) throw new ApiError("UNAUTHORIZED", "Please log in");
      if (!roles.includes(user.role)) throw new ApiError("FORBIDDEN", "Your role cannot do this");
      return await handler(req, user, ctx);
    } catch (error) {
      return errorResponse(error);
    }
  };
}

export async function readBody(req: Request): Promise<Record<string, unknown>> {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new ApiError("BAD_REQUEST", "Body must be a JSON object");
  }
  return body;
}

// Which projects may this user see?
export function projectFilter(user: SafeUser) {
  return user.role === "admin" ? {} : { $or: [{ owner: user.id }, { members: user.id }] };
}

export async function findProject(id: unknown, user: SafeUser) {
  if (!isObjectId(id)) return null;
  return Project.findOne({ _id: id, ...projectFilter(user) });
}

// Same as findProject, but answers 404 when missing or hidden
export async function requireProject(id: unknown, user: SafeUser) {
  const project = await findProject(id, user);
  if (!project) throw new ApiError("NOT_FOUND", "Project not found");
  return project;
}

// A task is reachable only through a project the user can see
export async function requireTask(id: string, user: SafeUser) {
  const task = isObjectId(id) ? await Task.findById(id) : null;
  if (!task || !(await findProject(task.project.toString(), user))) {
    throw new ApiError("NOT_FOUND", "Task not found");
  }
  return task;
}

export async function memberIds(emails: string[]) {
  const users = await User.find({ email: { $in: emails } }).select("email");
  const found = new Set(users.map((u) => u.email));
  const missing = emails.filter((e) => !found.has(e));
  if (missing.length) {
    throw new ApiError("VALIDATION_ERROR", "Invalid input", { memberEmails: `Not registered: ${missing.join(", ")}` });
  }
  return users.map((u) => u._id);
}


export const fail = (message: string, status: number) =>
  NextResponse.json({ error: message }, { status });

// Wraps a route handler: checks login and turns errors into JSON responses
export function withUser<C>(handler: (req: Request, user: SafeUser, ctx: C) => Promise<Response>) {
  return async (req: Request, ctx: C) => {
    try {
      const user = await getCurrentUser();
      if (!user) return fail("Not logged in", 401);
      return await handler(req, user, ctx);
    } catch (error) {
      if (error instanceof Error && (error.name === "ValidationError" || error.name === "CastError")) {
        return fail(error.message, 400);
      }
      console.error(error);
      return fail("Server error", 500);
    }
  };
}
export const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
