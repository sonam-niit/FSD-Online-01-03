import bcrypt from "bcryptjs";
import { readBody } from "@/lib/api";
import { createSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ApiError } from "@/lib/errors";
import { errorResponse, ok } from "@/lib/respond";
import { parseCredentials } from "@/lib/validation";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    const { name, email, password } = parseCredentials(await readBody(req), "register");

    await connectDB();
    if (await User.exists({ email })) throw new ApiError("CONFLICT", "Email already registered");

    // The very first account becomes admin; everyone after is a member
    const role = (await User.countDocuments()) === 0 ? "admin" : "member";
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), role });

    await createSession(user._id.toString(), user.role);
    return ok({ id: user._id, name, email, role }, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
