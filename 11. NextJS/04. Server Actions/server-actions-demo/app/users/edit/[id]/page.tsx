import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { notFound } from "next/navigation";
import { updateUser1 } from "@/app/actions/userActionsCRUD";

export default async function EditUser({
  params
}: {
  params: Promise<{ id: string }>
}) {

  const { id } = await params;

  if (!/^[a-f\d]{24}$/i.test(id)) {
    notFound();
  }

  await connectDB();

  const user = await User.findById(id).lean();

  if (!user) {
    notFound();
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded">

      <h1 className="text-2xl font-bold mb-5">
        Edit User
      </h1>

      <form action={updateUser1} className="space-y-4">

        <input
          type="hidden"
          name="id"
          value={user._id.toString()}
        />

        <input
          name="name"
          defaultValue={user.name}
          required
          className="border p-2 w-full"
        />

        <input
          name="email"
          type="email"
          defaultValue={user.email}
          required
          className="border p-2 w-full"
        />

        <input
          name="age"
          type="number"
          defaultValue={user.age}
          required
          min="1"
          className="border p-2 w-full"
        />

        <button className="bg-green-600 text-white p-2 rounded w-full">
          Update User
        </button>

      </form>

    </div>
  );
}