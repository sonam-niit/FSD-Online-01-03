import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySession } from "./lib/session";

export async function proxy(req: NextRequest) {
    const session = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
    if(!session) return NextResponse.redirect(new URL("/login", req.url));

    if(req.nextUrl.pathname.startsWith("/admin") && session.role!=="admin"){
        return NextResponse.redirect(new URL("/unauthorized",req.url))
    }
    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*","/projects/:path*","/admin/:path*"]
}