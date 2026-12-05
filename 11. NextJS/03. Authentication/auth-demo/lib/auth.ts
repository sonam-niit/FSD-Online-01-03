import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import Database from "better-sqlite3";
// import clientPromise from "./mongodb";

// const client = await clientPromise;
// const db= client.db("auth_demo")

export const auth = betterAuth({
  database: new Database("./sqlite.db"),

  // database: mongodbAdapter(db),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    autoSignIn: true,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
});