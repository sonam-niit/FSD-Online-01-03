import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Link from "next/link";
import { deleteUser1 } from "../actions/userActionsCRUD";

export default async function UsersPage() {

  await connectDB(); // DB Connection

  const users = await User.find().sort({
    createdAt: -1
  }).lean();

  return (
    <div className="max-w-4xl mx-auto mt-10">

      <h1 className="text-3xl font-bold mb-5">
        User Management
      </h1>

      <Link
        href="/registration"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add User
      </Link>

      <table className="w-full mt-8 border">

        <thead>
          <tr className="bg-gray-200">
            <th className="p-3">Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user: any) => (

            <tr key={user._id.toString()} className="border-t">

              <td className="p-3">{user.name}</td>

              <td>{user.email}</td>

              <td>{user.age}</td>

              <td className="p-3 flex gap-3">

                <Link
                  href={`/users/edit/${user._id}`}
                  className="text-blue-600"
                >
                  Edit
                </Link>

                <form action={deleteUser1}>
                  <input
                    type="hidden"
                    name="id"
                    value={user._id.toString()}
                  />

                  <button className="text-red-600">
                    Delete
                  </button>
                </form>

              </td>

            </tr>

          ))}

          {users.length === 0 && (
            <tr>
              <td colSpan={4} className="text-center p-5">
                No users found
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}