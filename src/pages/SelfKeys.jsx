import React, { useState } from 'react';

const SelfKeys = () => {
  const [entriesToShow, setEntriesToShow] = useState(20);
  const [searchTerm, setSearchTerm] = useState('');
  const [openDropdown, setOpenDropdown] = useState(null);

  // Sample data based on the provided content
  const soldKeysData = [
    {
      id: 1,
      orderId: 'SQID-001',
      products: 'Quick Heal Security 1 PC 3 Years',
      amount: 1399,
      customer: 'Naveen Kumar',
      keys: '87DRA-2NC10-25B37-1052A',
      invoice: '19/03/2024 unnati',
      date: '25-03-2024',
    },
    {
      id: 2,
      orderId: 'SQID-002',
      products: 'Quick Heal Security 1 PC 3 Years',
      amount: 1399,
      customer: 'Tarkeshwar mahro',
      keys: '0J161-2WC39-B6017-92R8B',
      invoice: '19/03/2024 unnati',
      date: '26-03-2024',
    },
    {
      id: 3,
      orderId: 'SQID-003',
      products: 'Quick Heal Security 1 PC 3 Years',
      amount: 1379,
      customer: 'Rameshwar Baliram Ranbhare',
      keys: 'FJ819-3BF29-C720C-43E10',
      invoice: '19/03/2024 unnati',
      date: '26-03-2024',
    },
    {
      id: 4,
      orderId: 'SQID-004',
      products: 'Quick Heal Antivirus Pro 2 User 1 Year',
      amount: 699,
      customer: 'prabhieen singh',
      keys: '96888-95C2F-97004-13210',
      invoice: '09-02-2024 habza',
      date: '26-03-2024',
    },
  ];

  const filteredData = soldKeysData.filter(item =>
    item.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.keys.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.orderId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleWhatsAppClick = (customer, keys) => {
    const message = `Hello ${customer}! Your product key is: ${keys}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleActionClick = (itemId) => {
    setOpenDropdown(openDropdown === itemId ? null : itemId);
  };

  const handleEdit = (item) => {
    console.log('Edit item:', item);
    alert(`Edit ${item.customer}`);
    setOpenDropdown(null);
  };

  const handleDelete = (item) => {
    console.log('Delete item:', item);
    if (confirm(`Are you sure you want to delete ${item.customer}?`)) {
      alert(`Deleted ${item.customer}`);
    }
    setOpenDropdown(null);
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => setOpenDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const WhatsAppIcon = () => (
    <svg 
      width="20" 
      height="20" 
      viewBox="0 0 24 24" 
      fill="#25D366"
      className="inline-block"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
    </svg>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Soldkeys</h1>
      
      
      
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
        <div className="flex items-center">
          <span className="mr-2 text-gray-600">Show</span>
          <select 
            className="border rounded px-3 py-1"
            value={entriesToShow}
            onChange={(e) => setEntriesToShow(parseInt(e.target.value))}
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <span className="ml-2 text-gray-600">Entries</span>
        </div>
        
        <div className="flex items-center">
          <input
            type="text"
            placeholder="Search..."
            className="border rounded px-3 py-1 w-full md:w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order Id</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Products</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer Details</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Keys</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Invoice</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">WhatsApp</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredData.slice(0, entriesToShow).map((item, index) => (
              <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{item.id}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{item.orderId}</td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <div className="whitespace-pre-line">{item.products}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">₹{item.amount}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{item.customer}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm font-mono text-blue-600">{item.keys}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{item.invoice}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{item.date}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm">
                  <button 
                    onClick={() => handleWhatsAppClick(item.customer, item.keys)}
                    className="hover:scale-110 transition-transform cursor-pointer"
                    title="Send WhatsApp message"
                  >
                    <WhatsAppIcon />
                  </button>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm relative">
                  <div className="relative">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleActionClick(item.id);
                      }}
                      className="flex items-center text-green-700 hover:text-green-800 px-3 py-1 rounded bg-green-50 hover:bg-green-100 border border-green-200"
                    >
                      <span>Info</span>
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {openDropdown === item.id && (
                      <div className="absolute right-0 top-full mt-1 w-32 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                        <button
                          onClick={() => handleEdit(item)}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                        >
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item)}
                          className="w-full text-left px-4 py-2 text-sm text-red-700 hover:bg-red-50 flex items-center"
                        >
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Showing 1 to {Math.min(entriesToShow, filteredData.length)} of {filteredData.length} entries
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border rounded bg-gray-100 text-gray-700 hover:bg-gray-200">
            Previous
          </button>
          <button className="px-3 py-1 border rounded bg-blue-500 text-white hover:bg-blue-600">
            1
          </button>
          <button className="px-3 py-1 border rounded bg-gray-100 text-gray-700 hover:bg-gray-200">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelfKeys;