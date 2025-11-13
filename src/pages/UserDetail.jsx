import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Loading data</p>
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-800">
      <div className="max-w-lg w-full bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">User details</h1>
        <div className="space-y-3">
          <div className="flex items-center">
            <strong className="w-32 text-gray-600">name:</strong>
            <span className="text-gray-800">{user.name}</span>
          </div>
          <div className="flex items-center">
            <strong className="w-32 text-gray-600">user name:</strong>
            <span className="text-gray-800">{user.username}</span>
          </div>
          <div className="flex items-center">
            <strong className="w-32 text-gray-600">Email:</strong>
            <span className="text-gray-800">{user.email}</span>
          </div>
          <div className="flex items-center">
            <strong className="w-32 text-gray-600">phone number:</strong>
            <span className="text-gray-800">{user.phone}</span>
          </div>
          <div className="flex items-center">
            <strong className="w-32 text-gray-600">Location:</strong>
            <span className="text-gray-800">{user.website}</span>
          </div>
          <div className="flex items-center">
            <strong className="w-32 text-gray-600">Company:</strong>
            <span className="text-gray-800">{user.company.name}</span>
          </div>
          <div className="flex items-center">
            <strong className="w-32 text-gray-600">Address:</strong>
            <span className="text-gray-800">{user.address.city}, {user.address.street}</span>
          </div>
        </div>

        <Link 
          to="/" 
          className="block mt-8 text-center bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Back to list
        </Link>
      </div>
    </div>
  );
}

export default UserDetail;