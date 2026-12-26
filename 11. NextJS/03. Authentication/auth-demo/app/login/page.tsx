"use client";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {

  const handleGoogleLogin = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });
  };

  return (
    <div>
      <h1>Login</h1>

      <button onClick={handleGoogleLogin}>
        Continue with Google
      </button>
    </div>
  );
}


// With Shard CD
// "use client";

// import { authClient } from "@/lib/auth-client";

// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// export default function LoginPage() {

//   const handleGoogleLogin = async () => {
//     await authClient.signIn.social({
//       provider: "google",
//       callbackURL: "/dashboard",
//     });
//   };

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gray-100">

//       <Card className="w-full max-w-md">

//         <CardHeader>
//           <CardTitle>Welcome Back</CardTitle>
//           <CardDescription>
//             Login to your account
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-4">

//           <div className="space-y-2">
//             <Label>Email</Label>
//             <Input type="email" placeholder="Enter email" />
//           </div>

//           <div className="space-y-2">
//             <Label>Password</Label>
//             <Input type="password" placeholder="Enter password" />
//           </div>

//           <Button className="w-full">
//             Login
//           </Button>

//           <Button
//             variant="outline"
//             className="w-full"
//             onClick={handleGoogleLogin}
//           >
//             Continue with Google
//           </Button>

//         </CardContent>
//       </Card>

//     </div>
//   );
// }