import { users } from "@/app/lib/users";
import { NextRequest, NextResponse } from "next/server";

//Update
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const body = await request.json();
    const index = users.findIndex(u => u.id === Number(id));

    if (index === -1) {
        return NextResponse.json(
            { message: "User not found" },
            { status: 404 }
        );
    }

    users[index] = {
        ...users[index],
        name: body.name,
        email: body.email
    };

    return NextResponse.json({
        success: true,
        message: "User updated successfully",
        data: users[index]
    });
}


//DELETE
export async function DELETE(request: NextRequest,
    { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const index = users.findIndex(u => u.id === Number(id));

    if (index === -1) {
        return NextResponse.json(
            { message: "User not found" },
            { status: 404 }
        );
    }
    const deletedUser = users.splice(index, 1)[0];

    return NextResponse.json({
        success: true,
        message: "User deleted successfully",
        data: deletedUser
    });
}