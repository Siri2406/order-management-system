import React, { useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>();
  const [stock, setStock] = useState<number>();
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/products/addProducts", {
        name,
        price,
        stock,
      });
      setMessage("Product added successfully!");
      setName("");
      setPrice(0);
      setStock(0);
    } catch (error: any) {
      setMessage(error.response?.data?.detail || "Error adding product");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-45 shadow-2xl p-4 border rounded border-gray-100">
      <h2 className="text-xl font-bold mb-8">Add Product</h2>
      {message && <p className="mb-4 text-red-500">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-9">
        <div>
          
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border-0 px-2 py-1 border-b border-gray-300 "
            placeholder="Produt Name"
          />
        </div>
        <div>
          
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(parseInt(e.target.value))}
            required
            className="w-full border-0 px-2 py-1 border-b border-gray-300 "
            placeholder="Price"
          />
        </div>
        <div>
         
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(parseInt(e.target.value))}
            required
            className="w-full border-0 px-2 py-1 border-b border-gray-300 "
            placeholder="Stock"
          />
        </div>
        <button
          type="submit"
          className="bg-yellow-600 text-white px-4 py-2 rounded"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
