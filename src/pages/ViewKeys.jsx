import React, { useState, useEffect } from "react";

export default function ViewKeys() {
  const [keys, setKeys] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Dummy data (Replace this with API call)
    setKeys([
      { id: 2442, product: "Max Secure 1 Smartphone 1 Year Mobile Security", distributor: "Mumbai", key: "***E4M39D58L", invoice: "21/12/2019", date: "2019-12-21 07:44:52" },
      { id: 2443, product: "Max Secure 1 Smartphone 1 Year Mobile Security", distributor: "Mumbai", key: "***E8H0U7S07", invoice: "21/12/2019", date: "2019-12-21 07:44:52" },
      { id: 2444, product: "Max Secure 1 Smartphone 1 Year Mobile Security", distributor: "Mumbai", key: "***AM2SSAU", invoice: "21/12/2019", date: "2019-12-21 07:44:52" },
      { id: 6727, product: "Brave Quick Heal Total Security 4 GP 3 Years", distributor: "Mumbai", key: "***keep on support", invoice: "28/02/2020", date: "2020-02-28 03:24:37" },
    ]);
  }, []);

  const filteredKeys = keys.filter((k) =>
    k.product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">View Keys</h1>
        <input
          type="text"
          placeholder="Search..."
          className="border p-2 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">No</th>
              <th className="p-3 border">Products</th>
              <th className="p-3 border">Distributor</th>
              <th className="p-3 border">Keys</th>
              <th className="p-3 border">Invoice</th>
              <th className="p-3 border">Date</th>
              <th className="p-3 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredKeys.map((k) => (
              <tr key={k.id} className="hover:bg-gray-50">
                <td className="p-3 border">{k.id}</td>
                <td className="p-3 border">{k.product}</td>
                <td className="p-3 border">{k.distributor}</td>
                <td className="p-3 border">{k.key}</td>
                <td className="p-3 border">{k.invoice}</td>
                <td className="p-3 border">{k.date}</td>
                <td className="p-3 border space-x-2">
                  <button className="bg-green-500 text-white px-3 py-1 rounded">Info</button>
                  <button className="bg-blue-500 text-white px-3 py-1 rounded">Modify</button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
