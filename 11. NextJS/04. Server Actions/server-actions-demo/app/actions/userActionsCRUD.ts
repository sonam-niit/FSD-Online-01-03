"use server";

import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connection } from "next/server";

// CREATE USER
export async function createUser1(
  prevState: { success: boolean; message: string },
  formData: FormData
) {
  try {

    await connectDB(); // connect with DB

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const age = Number(formData.get("age"));

    if (!name || !email || !Number.isInteger(age) || age <= 0) {
      return {
        success: false,
        message: "Please enter valid user details"
      };
    }

    await User.create({ name, email, age });

    revalidatePath("/users");

    return {
      success: true,
      message: "User created successfully"
    };

  } catch (error: any) {
    return {
      success: false,
      message: error.code === 11000
        ? "Email already exists"
        : "Unable to create user"
    };
  }
}


// UPDATE USER
export async function updateUser1(formData: FormData) {
  await connectDB();

  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const age = Number(formData.get("age"));

  if (
    !/^[a-f\d]{24}$/i.test(id) ||
    !name ||
    !email ||
    !Number.isInteger(age) ||
    age <= 0
  ) {
    throw new Error("Invalid user details");
  }

  const user = await User.findByIdAndUpdate(
    id,
    { name, email, age },
    { new: true, runValidators: true }
  );

  if (!user) {
    throw new Error("User not found");
  }

  revalidatePath("/users");

  redirect("/users");
}


// DELETE USER
export async function deleteUser1(formData: FormData): Promise<void> {
  await connectDB();

  const id = String(formData.get("id") || "");

  if (!/^[a-f\d]{24}$/i.test(id)) {
    throw new Error("Invalid user ID");
  }

  await User.findByIdAndDelete(id);

  revalidatePath("/users");
}