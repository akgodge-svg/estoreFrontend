import { useState } from "react";

export default function AddKeys() {
  const [product, setProduct] = useState("");
  const [distributor, setDistributor] = useState("");
  const [invoiceNo, setInvoiceNo] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [keys, setKeys] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ product, distributor, invoiceNo, purchasePrice, keys });
    // API call here
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Breadcrumb */}
      <div className="flex items-center text-gray-500 text-sm mb-6">
        <span>Home</span> <span className="mx-2">/</span> 
        <span>Keys</span> <span className="mx-2">/</span>
        <span className="font-semibold text-gray-700">Add Keys</span>
      </div>

      {/* Card */}
      <div className="max-w-4xl mx-auto bg-white shadow rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Add Keys</h2>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">View All</button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Product */}
          <div>
            <label className="block text-sm font-medium mb-1">Product</label>
            <select
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
            >
              <option value="">Select Product</option>
              <option value="Quick Heal Total Security">Quick Heal Total Security</option>
              <option value="Quick Heal Internet Security">Quick Heal Internet Security</option>
            </select>
          </div>

          {/* Distributor */}
          <div>
            <label className="block text-sm font-medium mb-1">Distributor</label>
            <input
              type="text"
              placeholder="Enter distributor name"
              value={distributor}
              onChange={(e) => setDistributor(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
            />
          </div>

          {/* Invoice No */}
          <div>
            <label className="block text-sm font-medium mb-1">Invoice No</label>
            <input
              type="text"
              placeholder="required"
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
            />
          </div>

          {/* Purchase Price */}
          <div>
            <label className="block text-sm font-medium mb-1">Purchase Price</label>
            <input
              type="text"
              placeholder="Enter purchase price"
              value={purchasePrice}
              onChange={(e) => setPurchasePrice(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
            />
          </div>

          {/* Keys */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Keys</label>
            <textarea
              placeholder="Enter product keys (one per line)"
              value={keys}
              onChange={(e) => setKeys(e.target.value)}
              className="w-full border rounded px-3 py-2 h-32 focus:outline-none focus:ring focus:border-blue-300"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 flex justify-start">
            <button
              type="submit"
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      <footer className="text-center text-gray-400 text-sm mt-8">
        Copyright © 2018 Admin Dashboard. All Rights Reserved.
      </footer>
    </div>
  );
}
