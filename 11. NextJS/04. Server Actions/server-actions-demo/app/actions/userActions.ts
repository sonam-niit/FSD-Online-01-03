"use server";

import { revalidatePath } from "next/cache";

export async function createUser(formData:FormData) {
    const name = formData.get("name");
    const email = formData.get("email");

    console.log("User Name: ",name);
    console.log("User Email: ",email);

}

let users = [{ id:1, name: "Rahul"}];

export async function createNewUser(formData:FormData) {
    users.push({
        id: Date.now(),
        name: formData.get("name") as string
    })
    console.log("User added Successfully",users);
    revalidatePath("/")
}

export async function deleteUser(id:number,formData:FormData) {
    users = users.filter(user => user.id !== id);
    console.log("User Deleted Successfully",users);
    revalidatePath("/")
}