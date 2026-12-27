import { NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";
import { getCurrentUser } from "@/lib/auth";
import type { SafeUser } from "@/types";
import Project from "@/models/Project";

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

export async function readBody(req: Request): Promise<Record<string, unknown>> {
  const body = await req.json().catch(() => null);
  return body && typeof body === "object" ? body : {};
}

export const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

// Which projects may this user see?
export function projectFilter(user: SafeUser) {
  return user.role === "admin" ? {} : { $or: [{ owner: user.id }, { members: user.id }] };
}

export async function findProject(id: unknown, user: SafeUser) {
  if (typeof id !== "string" || !isValidObjectId(id)) return null;
  return Project.findOne({ _id: id, ...projectFilter(user) });
}
