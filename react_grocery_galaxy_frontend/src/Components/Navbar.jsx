import React from 'react';
import { useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import logo from '../Assets/Logo.png';
import { selectUniqueProductCount } from '../Components/Slice'; // Correct selector import

const Navbar = ({ isLoggedIn, onLogin, onLogout }) => {
  const cartCount = useSelector(selectUniqueProductCount); // Use correct selector

  return (
    <nav className="flex items-center justify-between bg-black bg-blend-darken bg-cover sticky p-[10px_20px]">
      <div>
        <Link to="/">
          <img
            src={logo}
            alt="MyLogo"
            className="w-[120px] h-auto transition-transform duration-300 hover:scale-110"
          />
        </Link>
      </div>

      <ul className="flex items-center space-x-6">
        <li className="text-[#FFDC00] text-[22px] no-underline transition-colors duration-300 hover:text-[#FFF9C4]">
          <Link to="/">Home</Link>
        </li>
        <li className="text-[#FFDC00] text-[22px] no-underline transition-colors duration-300 hover:text-[#FFF9C4]">
          <Link to="/about">About Us</Link>
        </li>
        <li className="text-[#FFDC00] text-[22px] no-underline transition-colors duration-300 hover:text-[#FFF9C4]">
          <Link to="#productList">Product List</Link>
        </li>
      </ul>

      <div className="auth-button">
        <button
          className="bg-[#FFDC00] text-black border-none px-5 py-2 cursor-pointer text-[16px] rounded transition-all duration-300 hover:bg-[#FFF9C4] hover:scale-105"
          onClick={isLoggedIn ? onLogout : onLogin}
        >
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
      </div>

      {/* Shopping Cart */}
      <div className="relative">
        <Link to="/cart" className="text-[#FFDC00] text-[24px] no-underline transition-colors duration-300 hover:text-[#FFF9C4]">
          <FontAwesomeIcon icon={faShoppingCart} />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-black text-white rounded-full px-2 py-1 text-[14px] font-bold transition-transform duration-300 hover:scale-110">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
