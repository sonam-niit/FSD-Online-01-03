import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();

//  now we can access

// authClient.signUp.email()
// authClient.signIn.email()
// authClient.signIn.social()
// authClient.signOut()
// authClient.useSession()