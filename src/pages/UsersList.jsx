import React from "react";
import { Link } from "react-router-dom";
import { fetchUsers, createUser, updateUser, deleteUser } from "../api.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import ErrorAlert from "../components/ErrorAlert.jsx";
import Form from "./Form.jsx";

export default function UsersList() {
  const [users, setUsers] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState(null);

  React.useEffect(() => {
    const loadUsers = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetchUsers();
        setUsers(res.data);
      } catch {
        setError("Failed to load users.");
      }
      setLoading(false);
    };
    loadUsers();
  }, []);

  const handleCreate = async (data) => {
    setSubmitting(true);
    setError("");
    try {
      const res = await createUser(data);
      setUsers((prev) => [res.data, ...prev]);
    } catch {
      setError("Failed to create user.");
    }
    setSubmitting(false);
  };

  const handleUpdate = async (data) => {
    if (!editingUser) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await updateUser(editingUser.id, data);
      setUsers((prev) => prev.map((u) => (u.id === editingUser.id ? res.data : u)));
      setEditingUser(null);
    } catch {
      setError("Failed to update user.");
    }
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    setError("");
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch {
      setError("Failed to delete user.");
    }
  };

  return (
    <>
      <ErrorAlert message={error} />
      <Form
        initialValues={editingUser}
        onSubmit={editingUser ? handleUpdate : handleCreate}
        submitting={submitting}
      />

      <div className="card">
        <h2 className="text-xl font-semibold text-white">Users</h2>
        <p className="text-gray-400 text-sm mt-1">Fetched from JSONPlaceholder API</p>

        {loading ? (
          <LoadingSpinner label="Fetching users..." />
        ) : (
          <div className="table-wrapper mt-4">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-gray-400 py-3">
                      No users found
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td className="font-medium">{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.phone}</td>
                      <td>
                        <div className="flex gap-2 flex-wrap">
                          <button className="btn btn-ghost" onClick={() => setEditingUser(user)}>
                            Edit
                          </button>
                          <button className="btn btn-danger" onClick={() => handleDelete(user.id)}>
                            Delete
                          </button>
                          <Link to={`/users/${user.id}`} className="btn btn-primary">
                            View
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
