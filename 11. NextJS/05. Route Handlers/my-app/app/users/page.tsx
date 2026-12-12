"use client";
import { useEffect, useState } from "react";

interface User {
    id: number;
    name: string;
    email: string;
}
export default function Users() {
    const [users, setUsers] = useState<User[]>([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const url = editId
                ? `/api/users/${editId}`
                : "/api/users";

            const method = editId ? "PUT" : "POST";

            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email }),
            });

            if (!response.ok) {
                throw new Error("Operation failed");
            }

            setName("");
            setEmail("");
            setEditId(null);

            await fetchUsers();
        } catch (error) {
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    // Edit User
    const handleEdit = (user: User) => {
        setEditId(user.id);
        setName(user.name);
        setEmail(user.email);
    };

    // DELETE - Remove User
    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete?")) {
            return;
        }

        const response = await fetch(`/api/users/${id}`, {
            method: "DELETE",
        });

        if (response.ok) {
            await fetchUsers();
        }
    };


    const fetchUsers = async () => {
        const response = await fetch("/api/users");
        const result = await response.json();
        setUsers(result.data);
    }

    useEffect(() => {
        fetchUsers();
    }, [])

    return (
        <div>
            <h1>User's Management</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading
                        ? "Please wait..."
                        : editId
                            ? "Update User"
                            : "Add User"}
                </button>

                {editId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditId(null);
                            setName("");
                            setEmail("");
                        }}
                    >
                        Cancel
                    </button>
                )}
            </form>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    <button onClick={()=>handleEdit(user)}>Edit</button>
                                    <button onClick={()=>handleDelete(user.id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}
