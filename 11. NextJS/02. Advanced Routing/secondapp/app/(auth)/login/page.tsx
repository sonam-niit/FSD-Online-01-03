"use client";
// client side redirect
import { useRouter } from "next/navigation";

export default function Login() {
    const router = useRouter();
    const hadnleLogin=()=>{
        router.push("/dashboard");
    }
  return (
    <div>
      <button onClick={hadnleLogin}>
        Login
      </button>
    </div>
  );
}
