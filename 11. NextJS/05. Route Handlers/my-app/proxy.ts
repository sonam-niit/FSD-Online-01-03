import { NextRequest, NextResponse } from "next/server";

export function proxy(request:NextRequest){
    console.log("Middleware executed");
    console.log("Requested URL: ",request.nextUrl.pathname);

    return NextResponse.next();
}