import React, { useState, useEffect } from "react";
import { Plus, Upload } from "lucide-react";

export default function NewArrivals() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    product: "",
    image: null,
    mrp: "",
    offerPrice: "",
    status: "Active",
  });

  // Fetch existing products (backend integration point)
  useEffect(() => {
    fetch("/api/new-arrivals") // replace with your backend API
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // Submit new product
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    Object.entries(formData).forEach(([key, val]) => form.append(key, val));

    try {
      const res = await fetch("/api/new-arrivals", {
        method: "POST",
        body: form,
      });
      const newProduct = await res.json();
      setProducts((prev) => [...prev, newProduct]);
      setFormData({ product: "", image: null, mrp: "", offerPrice: "", status: "Active" });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">New Arrivals</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow rounded-2xl p-6 flex flex-col gap-4 lg:col-span-1"
        >
          <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
            <Plus className="w-5 h-5 text-blue-500" /> Add Product
          </h2>

          <select
            name="product"
            value={formData.product}
            onChange={handleChange}
            className="border rounded-lg p-2 focus:ring focus:ring-blue-300"
            required
          >
            <option value="">Select Product</option>
            {/* dynamically map products list */}
            <option value="Quick Heal Total Security 1 PC 1 Year">
              Quick Heal Total Security 1 PC 1 Year
            </option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
            <Upload className="w-4 h-4 text-gray-500" />
            Product Image (800×700)
            <input
              type="file"
              name="image"
              onChange={handleChange}
              className="hidden"
              accept="image/*"
              required
            />
          </label>

          <input
            type="number"
            name="mrp"
            value={formData.mrp}
            onChange={handleChange}
            placeholder="MRP"
            className="border rounded-lg p-2"
            required
          />

          <input
            type="number"
            name="offerPrice"
            value={formData.offerPrice}
            onChange={handleChange}
            placeholder="Offer Price"
            className="border rounded-lg p-2"
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border rounded-lg p-2"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg shadow"
          >
            Submit
          </button>
        </form>

        {/* Right Table */}
        <div className="bg-white shadow rounded-2xl p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Product List</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">PID</th>
                  <th className="p-3 text-left">Image</th>
                  <th className="p-3 text-left">Offer Price</th>
                  <th className="p-3 text-left">MRP</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod,) => (
                  <tr key={prod.id} className="border-t hover:bg-gray-50">
                    <td className="p-3">{prod.id}</td>
                    <td className="p-3">{prod.pid}</td>
                    <td className="p-3">
                      <img
                        src={prod.image}
                        alt={prod.product}
                        className="w-10 h-10 rounded object-contain"
                      />
                    </td>
                    <td className="p-3">₹{prod.offerPrice}</td>
                    <td className="p-3">₹{prod.mrp}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          prod.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {prod.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <button className="px-3 py-1 bg-blue-500 text-white rounded-lg text-xs hover:bg-blue-600">
                        Info
                      </button>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center py-4 text-gray-500">
                      No products found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}