import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  ChevronDown, 
  ChevronRight, 
  LayoutDashboard, 
  UserPlus, 
  Key, 
  Star, 
  Ticket, 
  Package, 
  Grid, 
  Users, 
  Tag, 
  ShoppingCart, 
  Calendar 
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation();
  const [keysOpen, setKeysOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const menuItems = [
    { 
      path: "/dashboard", 
      label: "Dashboard", 
      icon: <LayoutDashboard className="w-5 h-5" />
    },
    { 
      label: "Keys", 
      icon: <Key className="w-5 h-5" />,
      children: [
        { path: "/self-keys", label: "Self Keys" },
        { path: "/add-keys", label: "Add Keys" },
        { path: "/view-keys", label: "View Keys" },
      ]
    },
    { 
      path: "/create-user", 
      label: "Create User", 
      icon: <UserPlus className="w-5 h-5" />
    },
    { 
      path: "/reviews", 
      label: "Reviews", 
      icon: <Star className="w-5 h-5" />
    },
    { 
      path: "/coupon-codes", 
      label: "Coupon Codes", 
      icon: <Ticket className="w-5 h-5" />
    },
    { 
      label: "Products", 
      icon: <Package className="w-5 h-5" />,
      children: [
        { path: "/add-product", label: "Add Product" },
        { path: "/list-product", label: "List Product" },
      ]
    },
    { 
      path: "/category", 
      label: "Category", 
      icon: <Grid className="w-5 h-5" />
    },
    { 
      path: "/register-user", 
      label: "Register User", 
      icon: <Users className="w-5 h-5" />
    },
    { 
      path: "/brands", 
      label: "Brands", 
      icon: <Tag className="w-5 h-5" />
    },
    { 
      path: "/buying-list", 
      label: "Buying List", 
      icon: <ShoppingCart className="w-5 h-5" />
    },
    { 
      path: "/new-arrival", 
      label: "New Arrival", 
      icon: <Calendar className="w-5 h-5" />
    },
  ];

  // Check if current path is a keys sub-item
  const isKeysPath = location.pathname === "/self-keys" || 
                     location.pathname === "/add-keys" || 
                     location.pathname === "/view-keys";

  // Check if current path is a products sub-item
  const isProductsPath = location.pathname === "/add-product" || 
                         location.pathname === "/list-product";

  // Auto-expand sections if on their pages
  React.useEffect(() => {
    if (isKeysPath) {
      setKeysOpen(true);
    }
    if (isProductsPath) {
      setProductsOpen(true);
    }
  }, [isKeysPath, isProductsPath]);

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen">
      <div className="p-4 font-bold text-lg flex items-center">
        <div className="bg-blue-500 w-8 h-8 rounded-md flex items-center justify-center mr-2">
          <span className="font-bold">E</span>
        </div>
        E-Score
      </div>
      <ul>
        {menuItems.map((item) => (
          <li key={item.path || item.label}>
            {item.children ? (
              <>
                <button
                  onClick={() => {
                    if (item.label === "Keys") {
                      setKeysOpen(!keysOpen);
                    } else if (item.label === "Products") {
                      setProductsOpen(!productsOpen);
                    }
                  }}
                  className={`w-full flex items-center p-4 hover:bg-gray-700 ${
                    (item.label === "Keys" && isKeysPath) || 
                    (item.label === "Products" && isProductsPath) 
                      ? "bg-blue-600 border-r-4 border-blue-400" : ""
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {(item.label === "Keys" && keysOpen) || 
                   (item.label === "Products" && productsOpen) ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {((item.label === "Keys" && keysOpen) || 
                  (item.label === "Products" && productsOpen)) && (
                  <ul className="bg-gray-800">
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <Link
                          to={child.path}
                          className={`flex items-center pl-12 pr-4 py-3 hover:bg-gray-700 text-sm ${
                            location.pathname === child.path 
                              ? "bg-blue-600 text-white border-r-4 border-blue-400" 
                              : ""
                          }`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <Link
                to={item.path}
                className={`flex items-center p-4 hover:bg-gray-700 ${
                  location.pathname === item.path 
                    ? "bg-blue-600 text-white border-r-4 border-blue-400" 
                    : ""
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;