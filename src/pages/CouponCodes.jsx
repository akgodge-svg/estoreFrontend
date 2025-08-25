import { useState, useEffect } from "react";

export default function Coupons() {
  const [coupons, setCoupons] = useState([]);
  const [formData, setFormData] = useState({
    productName: "",
    product: "",
    code: "",
    amount: "",
    status: "Active",
  });
  const [editingId, setEditingId] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(null);

  // Fetch initial coupon list (mock data for now)
  useEffect(() => {
    setCoupons([
      { id: 1, product: "Quick Heal Total Security 1pc 1 Year", code: "TB123", amount: 25, status: "Active" },
      { id: 2, product: "Net Protector Total Security 1 User 1 Year", code: "NP281", amount: 20, status: "Active" },
    ]);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setCoupons(coupons.map(c => (c.id === editingId ? { ...c, ...formData } : c)));
      setEditingId(null);
    } else {
      setCoupons([...coupons, { id: Date.now(), ...formData }]);
    }

    setFormData({ productName: "", product: "", code: "", amount: "", status: "Active" });
  };

  const handleEdit = (coupon) => {
    setFormData(coupon);
    setEditingId(coupon.id);
    setDropdownOpen(null);
  };

  const handleDelete = (id) => {
    setCoupons(coupons.filter(c => c.id !== id));
    setDropdownOpen(null);
  };

  return (
    <div className="flex p-6 gap-6">
      {/* LEFT FORM */}
      <div className="w-1/3 bg-white shadow rounded p-5">
        <h2 className="text-lg font-bold mb-4">Add Coupons</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Product Name"
            value={formData.productName}
            onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
            className="border w-full p-2 rounded"
          />
          <select
            value={formData.product}
            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
            className="border w-full p-2 rounded"
          >
            <option>Select Product</option>
            <option>Quick Heal Total Security</option>
            <option>Net Protector Total Security</option>
          </select>
          <input
            type="text"
            placeholder="Coupon Code"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            className="border w-full p-2 rounded"
          />
          <input
            type="number"
            placeholder="Discount Amount"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            className="border w-full p-2 rounded"
          />
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            className="border w-full p-2 rounded"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded w-full">
            {editingId ? "Update" : "Submit"}
          </button>
        </form>
      </div>

      {/* RIGHT TABLE */}
      <div className="flex-1 bg-white shadow rounded p-5">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th className="p-2">ID</th>
              <th className="p-2">Product</th>
              <th className="p-2">Coupon</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Status</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c.id} className="border-b text-center">
                <td className="p-2">{c.id}</td>
                <td className="p-2">{c.product}</td>
                <td className="p-2">{c.code}</td>
                <td className="p-2">{c.amount}</td>
                <td className="p-2">
                  <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                    {c.status}
                  </span>
                </td>
                <td className="relative p-2">
                  <button
                    onClick={() => setDropdownOpen(dropdownOpen === c.id ? null : c.id)}
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    Info
                  </button>
                  {dropdownOpen === c.id && (
                    <div className="absolute right-0 mt-1 bg-white shadow-lg border rounded w-28 text-left">
                      <button
                        onClick={() => handleEdit(c)}
                        className="block px-3 py-2 hover:bg-gray-100 w-full text-blue-500"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="block px-3 py-2 hover:bg-gray-100 w-full text-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
