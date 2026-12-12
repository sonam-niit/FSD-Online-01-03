import { NextRequest, NextResponse } from "next/server"
import { users } from "@/app/lib/users";


// REtrival
export async function GET() {
    return NextResponse.json({
        success: true,
        data: users
    })
}

// CREATE
export async function POST(request: NextRequest) {
    const body = await request.json();
    const newUser = {
        id: Date.now(),
        name: body.name,
        email: body.email
    }
    users.push(newUser);
    return NextResponse.json({
        success: true,
        message: "User Created Successfully",
        data: newUser
    }, { status: 201 })
}

