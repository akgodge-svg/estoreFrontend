import React, { useState } from "react";

const mockUsers = [
  {
    no: 54,
    name: "test",
    mobile: "9623268235",
    email: "test1230@gmail.com",
    state: "Assam",
    date: "2019-02-12 05:41:15",
  },
  {
    no: 56,
    name: "Admin",
    mobile: "9807674543",
    email: "admin1230@gmail.com",
    state: "",
    date: "2019-02-19 04:23:46",
  },
  {
    no: 61,
    name: "Asrara",
    mobile: "8585635254",
    email: "gahaha@gaibid.com",
    state: "",
    date: "2019-02-28 05:35:35",
  },
  {
    no: 64,
    name: "Your",
    mobile: "8625025980",
    email: "yourbiba@gmail.com",
    state: "Maharashtra",
    date: "2019-03-05 02:56:59",
  },
  {
    no: 81,
    name: "Rehan Shaikh",
    mobile: "8668218860",
    email: "rehanrafique50@gmail.com",
    state: "",
    date: "2019-09-07 06:17:45",
  },
];

export default function RegisterUser() {
  const [search, setSearch] = useState("");

  const filteredUsers = mockUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.mobile.includes(search)
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Register User</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span>Home</span>
          <span>{">"}</span>
          <span className="text-blue-500">Register User</span>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-lg shadow p-4">
        {/* Controls */}
        <div className="flex items-center justify-between mb-3">
          <div>
            Show{" "}
            <select className="border rounded px-2 py-1 text-sm">
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>{" "}
            Entries
          </div>
          <div>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded px-3 py-1 text-sm"
            />
          </div>
        </div>

        {/* Table */}
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-left">
              <th className="p-2 border">No</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Mobile</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">State</th>
              <th className="p-2 border">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.no} className="hover:bg-gray-50">
                  <td className="p-2 border">{user.no}</td>
                  <td className="p-2 border">{user.name}</td>
                  <td className="p-2 border">{user.mobile}</td>
                  <td className="p-2 border">{user.email}</td>
                  <td className="p-2 border">{user.state}</td>
                  <td className="p-2 border">{user.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-3 text-gray-500">
                  No matching users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}