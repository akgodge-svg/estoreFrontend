import React from "react";
import { Search, DollarSign, TrendingUp, BarChart } from "lucide-react";

const Dashboard = () => {
  const stats = [
    { title: "Today's Sale", value: "₹ 0", icon: <DollarSign className="w-5 h-5 text-blue-500" /> },
    { title: "Yesterday's Sale", value: "₹ 0", icon: <TrendingUp className="w-5 h-5 text-green-500" /> },
    { title: "Monthly Sale", value: "₹ 397.07 Lac", subText: "Total Sale", icon: <BarChart className="w-5 h-5 text-purple-500" /> },
    { title: "Performance", value: "₹ 0", icon: <TrendingUp className="w-5 h-5 text-orange-500" /> },
  ];

  const inventory = [
    { id: 179, name: "Quick Heal Total Security 1 pc 1 Year", price: "₹699", stock: 0, sold: 6353 },
    { id: 162, name: "Quick Heal Total Security 1 PC 3 Years", price: "₹1399", stock: 0, sold: 6361 },
    { id: 204, name: "Quick Heal Internet Security 1 User 1 Year", price: "₹549", stock: 1, sold: 636 },
    { id: 220, name: "Upgrade Quick Heal Antivirus Pro 1 User 1 Year", price: "₹349", stock: 0, sold: 281 },
    { id: 271, name: "Upgrade Quick Heal Total Security 1 User 1 Year", price: "₹749", stock: 1, sold: 790 },
    { id: 167, name: "Upgrade Quick Heal Total Security 1 User 3 Years", price: "₹1439", stock: 0, sold: 793 },
    { id: 223, name: "Quick Heal Antivirus Pro 1 User 3 Years", price: "₹909", stock: 0, sold: 143 },
    { id: 214, name: "Upgrade Quick Heal Antivirus Pro 1 User 3 Years", price: "₹749", stock: 3, sold: 160 },
    { id: 208, name: "Quick Heal Antivirus Pro 1 User 1 Year", price: "₹1499", stock: 1, sold: 132 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Search Bar */}
      <div className="flex justify-end">
        <div className="relative w-64">
          <input
            type="text"
            placeholder="Search..."
            className="w-full rounded-lg border border-gray-300 pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="p-4 bg-white border rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{stat.title}</p>
              <h3 className="text-xl font-bold">{stat.value}</h3>
              {stat.subText && <p className="text-xs text-green-600">{stat.subText}</p>}
            </div>
            <div className="bg-gray-100 p-2 rounded-full">{stat.icon}</div>
          </div>
        ))}
      </div>

      {/* Stock Inventory Table */}
      <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
        <h2 className="text-lg font-semibold p-4 border-b">Stock Inventory</h2>
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="px-4 py-2">QUICK HEAL</th>
              <th className="px-4 py-2">PRODUCT NAME</th>
              <th className="px-4 py-2">PRICE</th>
              <th className="px-4 py-2">STOCK</th>
              <th className="px-4 py-2">SOLD</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{item.id}</td>
                <td className="px-4 py-2">{item.name}</td>
                <td className="px-4 py-2 font-semibold">{item.price}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                    }`}
                  >
                    {item.stock}
                  </span>
                </td>
                <td className="px-4 py-2">{item.sold}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
