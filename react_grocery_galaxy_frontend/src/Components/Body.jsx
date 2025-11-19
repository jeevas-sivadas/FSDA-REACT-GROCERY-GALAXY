import React, { useState, useEffect, useCallback } from "react";
import ProductList from "./ProductList";
import CategoryCarousel from "./CategoryCarousal";
import axios from "axios";

const API_URL = "http://localhost:5000/api/products";

function Body() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [priceFilter, setPriceFilter] = useState(false);

  // Fetch products with useCallback to prevent unnecessary re-fetches
  const fetchProducts = useCallback(async (category = "") => {
    setLoading(true);
    setError("");

    try {
      let url = `${API_URL}?limit=20`;
      if (category) url += `&category=${category}`;

      console.log("📡 Fetching from:", url);
      const { data } = await axios.get(url);
      console.log("✅ API Response:", data);

      if (Array.isArray(data.products)) {
        setProducts(data.products);
      } else {
        console.warn("⚠️ Unexpected API response format", data);
        setProducts([]);
      }
    } catch (err) {
      console.error("❌ Fetch Error:", err);
      setError(err?.response?.data?.message || "Error fetching products.");
      setProducts([]); // Ensure UI handles error correctly
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch products on mount & when selectedCategory changes
  useEffect(() => {
    fetchProducts(selectedCategory);
  }, [selectedCategory, fetchProducts]);

  // Filter products based on search and price conditions
  const filteredData = products.filter((product) => {
    const matchesSearch = !searchTerm || product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = !priceFilter || (product.price !== undefined && product.price !== null && product.price > 10);
    return matchesSearch && matchesPrice;
  });

  console.log("📦 Rendered Products:", filteredData.length, filteredData);

  return (
    <>
      {/* Search & Filter Section */}
      <div className="flex justify-center items-center my-5 p-3 bg-white rounded-lg shadow-md">
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-64 p-2 text-lg border border-yellow-400 rounded-md focus:ring-yellow-300 transition"
        />
        <button
          className="ml-2 px-4 py-2 text-lg bg-yellow-400 text-black rounded-md hover:bg-yellow-500 transition"
          onClick={() => setPriceFilter(!priceFilter)}
        >
          {priceFilter ? "Show All" : "Filter (Price > 10)"}
        </button>
      </div>

      {/* Error Message */}
      {error && <div className="text-red-500 text-center text-sm mt-2">{error}</div>}

      {/* Category Selection */}
      <CategoryCarousel onSelectCategory={setSelectedCategory} />

      {/* Product List */}
      <div className="productList">
        {loading ? (
          <div className="text-center">Loading...</div>
        ) : filteredData.length > 0 ? (
          filteredData.map((product) => <ProductList key={product._id} data={product} />)
        ) : (
          <div className="text-center">No products available</div>
        )}
      </div>
    </>
  );
}

export default Body;
