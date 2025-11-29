import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const MyCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    const cartItemsFromLocalStorage = JSON.parse(
      localStorage.getItem("cartItems") || "[]"
    );
    setCartItems(cartItemsFromLocalStorage);
  }, []);

  const updateCartItemCount = (id, quantity) => {
    if (quantity < 1) return; // Prevent negative quantity
    const newCartItems = cartItems.map((item) =>
      item.id === id ? { ...item, quantity } : item
    );
    setCartItems(newCartItems);
    localStorage.setItem("cartItems", JSON.stringify(newCartItems));
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const checkout = () => {
    if (!user) {
      alert("Please log in to proceed to checkout.");
      navigate("/login");
    } else {
      navigate("/checkout");
    }
  };

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8 text-center">My Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          Your cart is empty. Add some products!
        </p>
      ) : (
        <div className="rounded-lg shadow-lg bg-white p-6">
          <table className="min-w-full">
            <thead>
              <tr className="border-b bg-gray-100 text-left">
                <th className="py-3 px-4 text-sm font-semibold">Product</th>
                <th className="py-3 px-4 text-sm font-semibold text-center">
                  Quantity
                </th>
                <th className="py-3 px-4 text-sm font-semibold text-center">
                  Remove
                </th>
                <th className="py-3 px-4 text-sm font-semibold text-right">
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50 transition duration-200"
                >
                  <td className="py-4 px-4">
                    <div className="font-medium">{item.name}</div>
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center space-x-3">
                      <button
                        className="px-3 py-1 rounded-full border hover:bg-gray-200"
                        onClick={() =>
                          updateCartItemCount(item.id, item.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span className="font-semibold">{item.quantity}</span>
                      <button
                        className="px-3 py-1 rounded-full border hover:bg-gray-200"
                        onClick={() =>
                          updateCartItemCount(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </td>

                  <td className="py-4 px-4 text-center">
                    <button
                      className="text-red-600 hover:text-red-800 font-semibold"
                      onClick={() => removeItem(item.id)}
                    >
                      ✕
                    </button>
                  </td>

                  <td className="py-4 px-4 text-right font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Total Section */}
          <div className="flex justify-between mt-6 text-lg px-4">
            <span className="font-bold">Total:</span>
            <span className="font-bold">${totalPrice.toFixed(2)}</span>
          </div>

          {/* Checkout Button */}
          <div className="flex justify-end mt-6">
            <button
              onClick={checkout}
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-semibold shadow-md hover:scale-105 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCart;
