import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">جارِ التحميل...</p>
      </div>
    );
  
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-800 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">List of users</h1>

          <input
            type="text"
            placeholder="Search by name or username..."
            className="w-full mb-6 p-3 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="grid gap-4">
            {filteredUsers.map((user) => (
              <Link
                to={`/user/${user.id}`}
                key={user.id}
                className="block bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-gray-800 mb-1">{user.name}</h2>
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <strong className="w-20 text-gray-600 text-sm">Username:</strong>
                        <span className="text-gray-800">@{user.username}</span>
                      </div>
                      <div className="flex items-center">
                        <strong className="w-20 text-gray-600 text-sm">Email:</strong>
                        <span className="text-gray-800">{user.email}</span>
                      </div>
                      <div className="flex items-center">
                        <strong className="w-20 text-gray-600 text-sm">Phone:</strong>
                        <span className="text-gray-800">{user.phone}</span>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 flex items-center">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No users found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserList;