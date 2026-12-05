import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);

//  this ,single route provides below endpoints

// /api/auth/sign-up/email
// /api/auth/sign-in/email
// /api/auth/sign-in/social
// /api/auth/sign-out
// /api/auth/get-session