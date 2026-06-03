
"use client";
import { useState } from "react";

function AddProductForm({ onAddProduct }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Fruits");
  const [price, setPrice] = useState("");
  const [inStock, setInStock] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price) return alert("Zəhmət olmasa ad və qiyməti doldurun!");


    const newProduct = {
      id: Date.now(), 
      name,
      category,
      price: parseFloat(price),
      inStock,
    };

    onAddProduct(newProduct);


    setName("");
    setPrice("");
    setInStock(true);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "2rem", padding: "1rem", border: "1px dashed #ccc", maxWidth: "400px" }}>
      <h3>Add New Product</h3>
      <div style={{ marginBottom: "0.5rem" }}>
        <input 
          type="text" 
          placeholder="Product Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "0.5rem", width: "94%" }}
        />
      </div>
      <div style={{ marginBottom: "0.5rem" }}>
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: "0.5rem", width: "100%" }}>
          <option value="Fruits">Fruits</option>
          <option value="Vegetables">Vegetables</option>
        </select>
      </div>
      <div style={{ marginBottom: "0.5rem" }}>
        <input 
          type="number" 
          step="0.01" 
          placeholder="Price" 
          value={price} 
          onChange={(e) => setPrice(e.target.value)}
          style={{ padding: "0.5rem", width: "94%" }}
        />
      </div>
      <div style={{ marginBottom: "0.5rem" }}>
        <label>
          <input 
            type="checkbox" 
            checked={inStock} 
            onChange={(e) => setInStock(e.target.checked)}
          /> In Stock
        </label>
      </div>
      <button type="submit" style={{ padding: "0.5rem 1rem", backgroundColor: "#0070f3", color: "white", border: "none", cursor: "pointer" }}>
        Add Product
      </button>
    </form>
  );
}

export default AddProductForm;