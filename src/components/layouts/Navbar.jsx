import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuth();

  const getAvatar = () => {
    if (user?.photoURL) return user.photoURL;
    if (user?.displayName) {
      return `https://via.placeholder.com/40/60AEA0/FFFFFF?text=${user.displayName
        .slice(0, 2)
        .toUpperCase()}`;
    }
    return `https://via.placeholder.com/40/60AEA0/FFFFFF?text=US`;
  };

  useEffect(() => {
    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);
    return () => window.removeEventListener("cartUpdated", updateCartCount);
  }, []);

  const updateCartCount = () => {
    const cartItems = JSON.parse(localStorage.getItem("cartItems") || "[]");
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    setCartCount(totalItems);
  };

  return (
    <header className="flex justify-between items-center bg-gray-900 text-white px-6 py-3 shadow-md">
      <Link to="/">
        <h1 className="text-3xl font-bold">ShopEase</h1>
      </Link>

      <div className="flex space-x-5 items-center">
        {/* Cart Button */}
        <Link
          to="/my-cart"
          className="bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded-lg"
        >
          Cart ({cartCount})
        </Link>

        {/* If User Logged In */}
        {user ? (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center space-x-2 bg-gray-800 px-3 py-2 rounded-lg"
            >
              <img
                src={getAvatar()}
                alt="Avatar"
                className="w-8 h-8 rounded-full border-2 border-yellow-400"
              />
              <span>{user.displayName?.split(" ")[0] || "User"}</span>
              <span>▼</span>
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white text-gray-700 rounded-lg shadow-lg z-50">
                <Link
                  to="/"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setDropdownOpen(false)}
                >
                  Home
                </Link>
                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            className="bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded-lg"
          >
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
