"use client";

import type { AuthStrategy } from "@/types/auth";
import { useState } from "react";

export default function Home() {
  const [authMethod, setAuthMethod]= useState<AuthStrategy>("google");
  return (
    <div className="min-h-screen flex flex-col item-center justify-center">
        <h1 className="text-3xl font-bold mb-6">Authentication Demo</h1>

        <p className="mb-4">Current Auth Method: {authMethod}</p>

        <button onClick={()=>setAuthMethod("credentials")}
          className="bg-blue-500 text-white px-4 py-2 rounded">
            Credentials
        </button>
        <button onClick={()=>setAuthMethod("google")}
          className="bg-blue-500 text-white px-4 py-2 rounded">
            Google
        </button>
        <button onClick={()=>setAuthMethod("passkey")}
          className="bg-blue-500 text-white px-4 py-2 rounded">
            PassKey
        </button>
    </div>
  );
}
