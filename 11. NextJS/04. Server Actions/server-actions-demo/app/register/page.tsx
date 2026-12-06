import { createUser } from "../actions/userActions";

export default function Register() {
  return (
    <div>
        <h1>User Registration</h1>
        <form action={createUser}>
            <input name="name"
            placeholder="Enter Name" />
            <input name="email"
            placeholder="Enter Email" />
            <button type="submit">Submit</button>
        </form>
    </div>
  );
}
// localhost:3000/register
// submit form and see data in terminal
