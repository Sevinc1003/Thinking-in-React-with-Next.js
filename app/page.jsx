
"use client";

import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductTable from "../components/ProductTable";
import AddProductForm from "../components/AddProductForm"; // Bonus 1 üçün import

const INITIAL_PRODUCTS = [
  { id: 1, name: "Apple", category: "Fruits", price: 1.0, inStock: true },
  { id: 2, name: "Dragonfruit", category: "Fruits", price: 3.5, inStock: true },
  { id: 3, name: "Passionfruit", category: "Fruits", price: 2.75, inStock: false },
  { id: 4, name: "Spinach", category: "Vegetables", price: 1.5, inStock: true },
  { id: 5, name: "Pumpkin", category: "Vegetables", price: 4.0, inStock: false },
  { id: 6, name: "Peas", category: "Vegetables", price: 0.99, inStock: true },
];

export default function Home() {

    const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);


  const [sortByPrice, setSortByPrice] = useState("default");


  const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };


  let sortedProducts = [...products];
  if (sortByPrice === "asc") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortByPrice === "desc") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }


  const filteredProductsCount = sortedProducts.filter((product) => {
    if (!product.name.toLowerCase().includes(filterText.toLowerCase())) return false;
    if (inStockOnly && !product.inStock) return false;
    return true;
  }).length;


  const getSortButtonText = () => {
    if (sortByPrice === "default") return "Sort by price: Default ↕️";
    if (sortByPrice === "asc") return "Sort by price: Low to High 🔼";
    return "Sort by price: High to Low 🔽";
  };


  const toggleSort = () => {
    if (sortByPrice === "default") setSortByPrice("asc");
    else if (sortByPrice === "asc") setSortByPrice("desc");
    else setSortByPrice("default");
  };

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Product Table</h1>
      
      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly}
      />

      {}
      <button onClick={toggleSort} style={{ marginBottom: "1rem", padding: "0.5rem 1rem", cursor: "pointer" }}>
        {getSortButtonText()}
      </button>
      
      {}
      <ProductTable
        products={sortedProducts}
        filterText={filterText}
        inStockOnly={inStockOnly}
      />

      {}
      <p style={{ marginTop: "1rem", fontStyle: "italic", color: "#555" }}>
        Showing {filteredProductsCount} of {products.length} products
      </p>

      <hr style={{ margin: "2rem 0", borderColor: "#eee" }} />

      {}
      <AddProductForm onAddProduct={handleAddProduct} />
    </main>
  );
}