import bcrypt from "bcryptjs";
import { readBody } from "@/lib/api";
import { createSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ApiError } from "@/lib/errors";
import { errorResponse, ok } from "@/lib/respond";
import { parseCredentials } from "@/lib/validation";import User from "@/models/User";
;

export async function POST(req: Request) {
  try {
    const { email, password } = parseCredentials(await readBody(req), "login");

    await connectDB();
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new ApiError("UNAUTHORIZED", "Wrong email or password");
    }

    await createSession(user._id.toString(), user.role);
    return ok({ id: user._id, name: user.name, email: user.email, role: user.role });
  } catch (error) {
    return errorResponse(error);
  }
}
