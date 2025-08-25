import { useState } from "react";

export default function Reviews() {
  const [reviews, setReviews] = useState([
    { id: 635, name: "Product Name", status: "Active" },
    { id: 640, name: "Quick Heal Total Security 1 pc 1 Year", status: "Active" },
    { id: 641, name: "Kaspersky Antivirus 1 PC 1 Year", status: "Active" },
    { id: 664, name: "McAfee Total Protection 1 User 1 Year", status: "Active" },
    { id: 716, name: "Quick Heal Total Security 2 User 3 Years", status: "Active" },
  ]);

  const [form, setForm] = useState({
    productName: "",
    selectedProduct: "",
    name: "",
    mobile: "",
    email: "",
    review: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.productName || !form.name) return alert("Fill required fields!");
    const newReview = {
      id: Date.now(),
      name: form.productName,
      status: form.status,
    };
    setReviews([...reviews, newReview]);
    setForm({
      productName: "",
      selectedProduct: "",
      name: "",
      mobile: "",
      email: "",
      review: "",
      status: "Active",
    });
  };

  const handleDelete = (id) => {
    setReviews(reviews.filter((r) => r.id !== id));
  };

  return (
    <div className="p-4">
      {/* Breadcrumb */}
      <div className="text-sm mb-4">
        <span className="text-gray-500">Home</span> / <span>Reviews</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT FORM */}
        <div className="bg-white shadow rounded-2xl p-4">
          <h2 className="text-lg font-semibold mb-4">Add Reviews</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="productName"
              value={form.productName}
              onChange={handleChange}
              placeholder="Product Name"
              className="w-full border rounded-lg p-2"
            />
            <select
              name="selectedProduct"
              value={form.selectedProduct}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            >
              <option value="">Select Product</option>
              {reviews.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full border rounded-lg p-2"
            />
            <input
              type="text"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              placeholder="Mobile"
              className="w-full border rounded-lg p-2"
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full border rounded-lg p-2"
            />
            <textarea
              name="review"
              value={form.review}
              onChange={handleChange}
              placeholder="Review"
              className="w-full border rounded-lg p-2"
              rows="3"
            ></textarea>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
              Submit
            </button>
          </form>
        </div>

        {/* RIGHT TABLE */}
        <div className="bg-white shadow rounded-2xl p-4">
          <h2 className="text-lg font-semibold mb-4">Reviews List</h2>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-2">ID</th>
                <th className="p-2">PRODUCT NAME</th>
                <th className="p-2">STATUS</th>
                <th className="p-2">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="p-2">{r.id}</td>
                  <td className="p-2">{r.name}</td>
                  <td className="p-2">
                    <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
                      {r.status}
                    </span>
                  </td>
                  <td className="p-2 relative">
                    <div className="group inline-block">
                      <button className="bg-gray-200 px-2 py-1 rounded text-xs">
                        Info ▼
                      </button>
                      <div className="absolute hidden group-hover:block bg-white border rounded shadow mt-1">
                        <button
                          onClick={() => alert("Modify " + r.name)}
                          className="block px-4 py-2 text-sm hover:bg-gray-100 w-full text-left"
                        >
                          Modify
                        </button>
                        <button
                          onClick={() => handleDelete(r.id)}
                          className="block px-4 py-2 text-sm hover:bg-red-100 text-red-600 w-full text-left"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
