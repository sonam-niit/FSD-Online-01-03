import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { SESSION_COOKIE, SESSION_SECONDS, signSession, verifySession } from "@/lib/session";
import type { Role, SafeUser } from "@/types";
import User from "@/models/User";

export async function createSession(userId: string, role: Role) {
  const store = await cookies();
  store.set(SESSION_COOKIE, await signSession({ userId, role }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

// Reads the role from the database, so role changes apply at once
export async function getCurrentUser(): Promise<SafeUser | null> {
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) return null;

  await connectDB();
  const user = await User.findById(session.userId);
  if (!user) return null;
  return { id: user._id.toString(), name: user.name, email: user.email, role: user.role };
}
