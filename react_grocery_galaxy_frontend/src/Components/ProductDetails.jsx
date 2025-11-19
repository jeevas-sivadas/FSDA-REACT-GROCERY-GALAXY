import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { addCart } from "./Slice";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id || id === "undefined") {
      console.error("❌ Invalid product ID");
      setError(true);
      setLoading(false);
      return;
    }

    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        setError(false);
        console.log(`🔍 Fetching product details for ID: ${id}`);
        const response = await axios.get(`http://localhost:5000/api/products/${id}`);

        if (response.data && response.data.title && response.data.price) {
          setDetails(response.data);
        } else {
          throw new Error("Invalid product data received.");
        }
      } catch (err) {
        console.error("❌ Error fetching product details:", err.message);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  const handleAddToCart = () => {
    if (details) {
      dispatch(addCart(details));
      alert(`${details.title} has been added to your cart!`);
      navigate("/cart");
    }
  };

  if (loading) {
    return <div className="text-center py-5">Loading product details...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-5">
        <p>Error loading product details. Please try again later.</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-yellow-400 text-black rounded-md hover:bg-yellow-300 transition"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6 p-6 bg-black justify-center items-center relative">
      <div className="w-full flex justify-start">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-yellow-400 text-black rounded-md hover:bg-yellow-300 transition"
        >
          Back to Products
        </button>
      </div>
      <img
        className="max-w-xs h-auto border border-yellow-400 rounded-lg"
        src={details.thumbnail}
        alt={details.title}
      />
      <div className="max-w-xl text-left">
        <h1 className="mb-3 text-3xl text-yellow-400">{details.title}</h1>
        <p className="mb-3 leading-relaxed text-white">{details.description}</p>
        <p className="mb-2 font-semibold text-yellow-400">Price: ${details.price}</p>
        <p className="mb-4 text-white">Category: {details.category}</p>
        <button
          onClick={handleAddToCart}
          className="px-5 py-3 bg-yellow-400 text-black text-lg rounded-md hover:bg-yellow-300 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
