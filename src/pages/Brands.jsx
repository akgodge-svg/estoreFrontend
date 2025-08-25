import React, { useState } from "react";

const Brands = () => {
  const [brandName, setBrandName] = useState("");
  const [status, setStatus] = useState("");
  const [file, setFile] = useState(null);

  // Mock data (replace later with API)
  const [brands] = useState([
    { id: 9, name: "Quick Heal", image: "/brands/quickheal.png", status: "Active" },
    { id: 10, name: "Kaspersky", image: "/brands/kaspersky.png", status: "Active" },
    { id: 11, name: "Net Protector", image: "/brands/netprotector.png", status: "Active" },
    { id: 12, name: "K7", image: "/brands/k7.png", status: "Active" },
    { id: 13, name: "Mcafee", image: "/brands/mcafee.png", status: "Active" },
    { id: 14, name: "Guardian", image: "/brands/guardian.png", status: "Active" },
    { id: 27, name: "Max Secure", image: "/brands/maxsecure.png", status: "Active" },
    { id: 28, name: "Eset", image: "/brands/eset.png", status: "Active" },
    { id: 29, name: "EScan", image: "/brands/escan.png", status: "Active" },
    { id: 32, name: "Bitdefender", image: "/brands/bitdefender.png", status: "Active" },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", { brandName, status, file });
    // TODO: API call for saving brand
  };

  return (
    <div className="flex gap-6 p-6">
      {/* Left Form */}
      <div className="w-1/3 bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Add Brands</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Brand Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Brand Name</label>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Enter brand name"
              className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-300 outline-none"
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Product Image (Size must be 800 × 700px)
            </label>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full border rounded-lg px-3 py-2 cursor-pointer"
            />
          </div>

          {/* Status Dropdown */}
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="">Select Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Submit
          </button>
        </form>
      </div>

      {/* Right Table */}
      <div className="flex-1 bg-white p-6 rounded-xl shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Brands</h2>
          <input
            type="text"
            placeholder="Search..."
            className="border px-3 py-2 rounded-lg"
          />
        </div>

        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b">
              <th className="p-3">ID</th>
              <th className="p-3">Image</th>
              <th className="p-3">Brand</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {brands.map((brand) => (
              <tr key={brand.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{brand.id}</td>
                <td className="p-3">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="w-10 h-10 object-contain"
                  />
                </td>
                <td className="p-3">{brand.name}</td>
                <td className="p-3">{brand.status}</td>
                <td className="p-3">
                  <button className="bg-green-100 text-green-700 px-3 py-1 rounded-lg hover:bg-green-200">
                    Info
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

export default Brands;