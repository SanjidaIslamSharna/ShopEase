import React from "react";
import { useLocation } from "react-router-dom";

const Invoice = () => {
  const { state } = useLocation();

  if (!state) {
    return <p>No invoice data found.</p>;
  }

  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold text-center mb-8">Invoice</h1>

      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Customer Details</h2>
        <p><strong>Name:</strong> {state.customer.name}</p>
        <p><strong>Email:</strong> {state.customer.email}</p>
        <p><strong>Address:</strong> {state.customer.address}</p>

        <h2 className="text-xl font-bold mt-6 mb-4">Order Items</h2>
        <ul>
          {state.items.map((item) => (
            <li key={item.id}>
              {item.name} — {item.quantity} × ${item.price}
            </li>
          ))}
        </ul>

        <h2 className="text-right font-bold mt-6">
          Total: ${state.total.toFixed(2)}
        </h2>
      </div>
    </div>
  );
};

export default Invoice;
