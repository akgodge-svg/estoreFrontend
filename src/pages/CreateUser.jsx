import { useState } from "react";

export default function CreateUser() {
  const [formData, setFormData] = useState({
    username: "",
    role: "",
    email: "",
    password: "",
    status: "",
  });

  const [users, setUsers] = useState([]); // For user table

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.password) {
      alert("Please fill all required fields!");
      return;
    }

    const newUser = {
      id: users.length + 1,
      ...formData,
    };

    setUsers([...users, newUser]);

    setFormData({
      username: "",
      role: "",
      email: "",
      password: "",
      status: "",
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Create User</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Form */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium mb-4">Add User</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:outline-blue-500"
                placeholder="admin@example.com"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">User Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:outline-blue-500"
              >
                <option value="">Select Role</option>
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="User">User</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:outline-blue-500"
                placeholder="Enter email"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:outline-blue-500"
                placeholder="Enter password"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:outline-blue-500"
              >
                <option value="">Select Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Right Table */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium mb-4">Users List</h2>
          <table className="w-full text-left border">
            <thead>
              <tr className="bg-gray-100 text-sm">
                <th className="p-2 border">No.</th>
                <th className="p-2 border">Username</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user, index) => (
                  <tr key={user.id} className="text-sm">
                    <td className="p-2 border">{index + 1}</td>
                    <td className="p-2 border">{user.username}</td>
                    <td className="p-2 border">{user.email}</td>
                    <td className="p-2 border">{user.status}</td>
                    <td className="p-2 border">
                      <button className="text-blue-600 hover:underline">Edit</button>
                      {" | "}
                      <button className="text-red-600 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="p-2 border text-center" colSpan="5">
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
