import React from "react";
import { useParams, Link } from "react-router-dom";
import { fetchUserById } from "../api.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import ErrorAlert from "../components/ErrorAlert.jsx";

export default function Detail() {
  const { id } = useParams();
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    const loadUser = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetchUserById(id);
        setUser(res.data);
      } catch (err) {
        setError("Failed to load user details.");
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [id]);

  return (
    <div className="card">
      <ErrorAlert message={error} />

      {loading && <LoadingSpinner label="Loading user details..." />}

      {!loading && user && (
        <>
          <h2 className="text-xl font-semibold text-white">User Details</h2>
          <p className="text-sm text-gray-400 mt-1">Information for User {user.id}</p>

          <div className="mt-5 space-y-4">

            <div className="detail-item">
              <strong className="text-blue-400">Name:</strong> {user.name}
            </div>

            <div className="detail-item">
              <strong className="text-blue-400">Email:</strong> {user.email}
            </div>

            <div className="detail-item">
              <strong className="text-blue-400">Phone:</strong> {user.phone}
            </div>

            <div className="detail-item">
              <strong className="text-blue-400">Website:</strong> {user.website}
            </div>

            {user.address && (
              <div className="detail-item">
                <strong className="text-blue-400">Address:</strong>{" "}
                {user.address.suite}, {user.address.street}, {user.address.city}
              </div>
            )}

            {user.company && (
              <div className="detail-item">
                <strong className="text-blue-400">Company:</strong>{" "}
                {user.company.name}
              </div>
            )}
          </div>
          <br></br>

          <Link 
            to="/users" 
            className="inline-block m-6 px-4 py-2 text-sm rounded-md border border-gray-500 text-gray-300 hover:bg-gray-700 transition btn btn-ghost"
          >
            ← Back to Users
          </Link>
        </>
      )}
    </div>
  );
}
