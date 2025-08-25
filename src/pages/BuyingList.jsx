import React, { useState } from "react";

const mockData = [
  {
    id: "27750819",
    txnid: "29072563869",
    product: "Quick Heal Antivirus Pro 1 User 3 Years",
    amount: "900",
    name: "Pravin Jadhav",
    email: "pravinJdh946@gmail.com",
    mobile: "8669045380",
    city: "Nagpur",
    date: "2025-07-29 00:18:52",
  },
  {
    id: "27750816",
    txnid: "27072536872",
    product: "Quick Heal Total Security 5 User 3 Years",
    amount: "6449",
    name: "sudhir nishad",
    email: "sudhirnishad43@gmail.com",
    mobile: "9560157405",
    city: "delhi",
    date: "2025-07-27 03:47:29",
  },
  {
    id: "27750814",
    txnid: "26072565031",
    product: "Upgrade Quick Heal Antivirus Pro 1 User 1 Year",
    amount: "349",
    name: "JAYPALSINH GOHIL",
    email: "jaymaharaj.serviceses@gmail.com",
    mobile: "9722900463",
    city: "Vadodara",
    date: "2025-07-26 04:23:14",
  },
];

const BuyingList = () => {
  const [search, setSearch] = useState("");

  const filteredData = mockData.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.city.toLowerCase().includes(search.toLowerCase()) ||
      item.product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Buying Customers</h2>
        <div className="text-sm text-gray-500">Home &gt; Buying Customers</div>
      </div>

      {/* Top Controls */}
      <div className="flex justify-between items-center bg-white p-4 shadow rounded-t-xl border-b">
        <div className="flex items-center space-x-2">
          <span>Show</span>
          <select className="border rounded px-2 py-1">
            <option>10</option>
            <option selected>20</option>
            <option>50</option>
            <option>100</option>
          </select>
          <span>Entries</span>
        </div>

        <div>
          <span className="mr-2">Search:</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded px-2 py-1"
            placeholder="Search..."
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white shadow rounded-b-xl">
          <thead>
            <tr className="bg-gray-50 text-left text-sm font-semibold text-gray-600">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Txnid</th>
              <th className="p-3 border">Products</th>
              <th className="p-3 border">Amount</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Mobile</th>
              <th className="p-3 border">City</th>
              <th className="p-3 border">Date</th>
              <th className="p-3 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, idx) => (
              <tr
                key={row.id}
                className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="p-3 border text-blue-600 font-semibold">
                  {row.id}
                </td>
                <td className="p-3 border">{row.txnid}</td>
                <td className="p-3 border">{row.product}</td>
                <td className="p-3 border">{row.amount}</td>
                <td className="p-3 border">{row.name}</td>
                <td className="p-3 border">{row.email}</td>
                <td className="p-3 border">{row.mobile}</td>
                <td className="p-3 border">{row.city}</td>
                <td className="p-3 border">{row.date}</td>
                <td className="p-3 border">
                  <button className="px-3 py-1 border rounded-full flex items-center space-x-1 text-green-600 border-green-500 hover:bg-green-50">
                    <span>Info</span>
                    <span>▼</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BuyingList;