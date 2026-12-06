"use client";

import { useActionState } from "react";
import Link from "next/link";
import { createUser1 } from "../actions/userActionsCRUD";

const initialState = {
  success: false,
  message: ""
};

export default function Registration() {

  const [state, formAction, pending] =
    useActionState(createUser1, initialState);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg">

      <h1 className="text-2xl font-bold mb-5">
        Register User
      </h1>

      <form action={formAction} className="space-y-4">

        <input
          name="name"
          placeholder="Enter Name"
          required
          className="border p-2 w-full rounded"
        />

        <input
          name="email"
          type="email"
          placeholder="Enter Email"
          required
          className="border p-2 w-full rounded"
        />

        <input
          name="age"
          type="number"
          placeholder="Enter Age"
          required
          min="1"
          className="border p-2 w-full rounded"
        />

        <button
          disabled={pending}
          className="bg-blue-600 text-white p-2 rounded w-full"
        >
          {pending ? "Saving..." : "Register"}
        </button>

      </form>

      {state.message && (
        <p className="mt-3">
          {state.message}
        </p>
      )}

      <Link
        href="/users"
        className="block mt-5 text-blue-600"
      >
        View All Users
      </Link>

    </div>
  );
}