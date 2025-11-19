import React, { useState } from "react";
import PropTypes from 'prop-types';

const categories = [
  { name: "Beauty", image: "/Images/Category1.jpg" },
  { name: "Fragrance", image: "/Images/Category2.jpg" },
  { name: "Grocery", image: "/Images/Category3.jpg" },
  { name: "Furniture", image: "/Images/Category4.jpg" },
  { name: "Kitchen Accessories", image: "/Images/Category5.jpg" },
];

const CategoryCarousel = ({ onSelectCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category.name);
    onSelectCategory(category.name);
  };

  return (
    <div className="relative w-full p-4">
      {/* Scrollable Carousel */}
      <div className="flex justify-center items-center overflow-x-auto space-x-4 p-2 scrollbar-none snap-x snap-mandatory">
        {categories.map((category) => (
          <button
            key={category.name}
            className={`flex flex-col items-center min-w-[100px] md:min-w-[120px] snap-center transition ${
              selectedCategory === category.name
                ? "scale-105 border-2 border-yellow-400 shadow-lg"
                : "hover:scale-105"
            }`}
            onClick={() => handleCategoryClick(category)}
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-24 h-24 object-cover rounded-full border-2 border-gray-300"
            />
            <span
              className={`mt-2 text-sm font-medium ${
                selectedCategory === category.name ? "text-yellow-500" : "text-white"
              }`}
            >
              {category.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

CategoryCarousel.propTypes = {
  onSelectCategory: PropTypes.func.isRequired,
};

export default CategoryCarousel;
