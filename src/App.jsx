// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Layout from "./components/Layout";
// import Dashboard from "./pages/Dashboard";
// import CreateUser from "./pages/CreateUser";
// import SelfKeys from "./pages/SelfKeys";
// import AddKeys from "./pages/AddKeys";
// import ViewKeys from "./pages/ViewKeys";
// import Reviews from "./pages/Reviews";
// import CouponCodes from "./pages/CouponCodes";
// import AddProduct from "./pages/AddProduct";
// import ListProduct from "./pages/ListProduct";
// import Category from "./pages/Category";
// import RegisterUser from "./pages/RegisterUser";
// import Brands from "./pages/Brands";
// import BuyingList from "./pages/BuyingList";
// import NewArrival from "./pages/NewArrival";
// import Login from './pages/Login';

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Layout />}>
//           <Route index element={<Dashboard />} />
//           <Route path="dashboard" element={<Dashboard />} />
//           <Route path="create-user" element={<CreateUser />} />
//           <Route path="self-keys" element={<SelfKeys />} />
//           <Route path="add-keys" element={<AddKeys />} />
//           <Route path="view-keys" element={<ViewKeys />} />
//           <Route path="reviews" element={<Reviews />} />
//           <Route path="coupon-codes" element={<CouponCodes />} />
//           <Route path="add-product" element={<AddProduct />} />
//           <Route path="list-product" element={<ListProduct />} />
//           <Route path="category" element={<Category />} />
//           <Route path="register-user" element={<RegisterUser />} />
//           <Route path="brands" element={<Brands />} />
//           <Route path="buying-list" element={<BuyingList />} />
//           <Route path="new-arrival" element={<NewArrival />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// };

// export default App;





// -----------------------------------------------------------------------------------------------



// src/App.js
import React, { useState, createContext, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import CreateUser from "./pages/CreateUser";
import SelfKeys from "./pages/SelfKeys";
import AddKeys from "./pages/AddKeys";
import ViewKeys from "./pages/ViewKeys";
import Reviews from "./pages/Reviews";
import CouponCodes from "./pages/CouponCodes";
import AddProduct from "./pages/AddProduct";
import ListProduct from "./pages/ListProduct";
import Category from "./pages/Category";
import RegisterUser from "./pages/RegisterUser";
import Brands from "./pages/Brands";
import BuyingList from "./pages/BuyingList";
import NewArrival from "./pages/NewArrival";
import Login from './pages/Login';

// Create Auth Context
const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // Simple authentication without backend
    // You can expand this with proper validation
    if ((email === "admin@example.com" && password === "admin123") || 
        (email === "user@example.com" && password === "user123") ||
        (email && password)) { // Allow any non-empty credentials for demo
      setIsAuthenticated(true);
      setUser({ email, role: email === "admin@example.com" ? "admin" : "user" });
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  // Protected Route component
  const ProtectedRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={
              isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
            } 
          />
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="create-user" element={<CreateUser />} />
            <Route path="self-keys" element={<SelfKeys />} />
            <Route path="add-keys" element={<AddKeys />} />
            <Route path="view-keys" element={<ViewKeys />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="coupon-codes" element={<CouponCodes />} />
            <Route path="add-product" element={<AddProduct />} />
            <Route path="list-product" element={<ListProduct />} />
            <Route path="category" element={<Category />} />
            <Route path="register-user" element={<RegisterUser />} />
            <Route path="brands" element={<Brands />} />
            <Route path="buying-list" element={<BuyingList />} />
            <Route path="new-arrival" element={<NewArrival />} />
          </Route>
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
};

export default App;