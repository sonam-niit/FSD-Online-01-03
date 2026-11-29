import { redirect } from "next/navigation";

export default async function Dashboard() {

  //server side redirect
  // const isLoggedIn = false;
  // if(!isLoggedIn){
  //   redirect("/login")
  // }
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="text-xl font-bold text-blue-700">
        Welcome to Admin Dashboard
      </h2>
      <p className="mt-2 text-gray-600">Here is Your dashboard Overview</p>
    </div>
  );
}
