import { createNewUser, deleteUser } from "../actions/userActions";

export default function Users() {
  return (
    <div>
        <h1>User Registration</h1>
        <form action={createNewUser}>
            <input name="name"
            placeholder="Enter Name" />

            <button type="submit">Add User</button>
        </form>

        <form action={deleteUser.bind(null,1)}>
            <button type="submit">Delete User</button>
        </form>
    </div>
  );
}

