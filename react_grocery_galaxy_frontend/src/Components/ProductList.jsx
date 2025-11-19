import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

function ProductList({ data }) {
  console.log("Product Data:", data); // Debugging

  return (
    <Link 
      to={data._id ? `/ProductDetails/${data._id}` : "#"} 
      style={{ textDecoration: 'none', color: 'inherit' }}
      onClick={(e) => {
        if (!data._id) {
          e.preventDefault(); // Prevent navigation if ID is missing
          console.error("Product ID is missing:", data);
        }
      }}
    >
      <div className="card">
        <div className="img-container">
          <img 
            src={data.thumbnail || 'https://via.placeholder.com/150'} 
            alt={data.title || "No title available"} 
            style={{ width: '100%', height: '150px', objectFit: 'cover' }} 
          />
        </div>
        <div className="card-content">
          <h3>{data.title || 'No title available'}</h3>
          <h4>{data.category || 'Uncategorized'}</h4>
          <h5>{data.price ? `$${data.price.toFixed(2)}` : 'Price unavailable'}</h5>
        </div>
      </div>
    </Link>
  );
}

ProductList.propTypes = {
  data: PropTypes.shape({
    _id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired, // Changed id to _id
    thumbnail: PropTypes.string,
    title: PropTypes.string,
    category: PropTypes.string,
    price: PropTypes.number,
  }).isRequired,
};

export default ProductList;
