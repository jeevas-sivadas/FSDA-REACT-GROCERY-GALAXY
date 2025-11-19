import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increaseQuantity, decreaseQuantity, removeCartItem } from '../Components/Slice'; // Adjust path if needed
import { selectTotalQuantity } from '../Components/Slice'; // Use selector for total quantity

const CartPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items); // Get cart items from Redux
  const totalQuantity = useSelector(selectTotalQuantity); // Get total quantity using selector

  const handleIncreaseQuantity = (id) => {
    dispatch(increaseQuantity(id));
  };

  const handleDecreaseQuantity = (id, quantity) => {
    if (quantity > 1) {
      dispatch(decreaseQuantity(id));
    } else {
      dispatch(removeCartItem(id)); // Remove item if only 1 remains
    }
  };

  const handleRemoveItem = (id) => {
    dispatch(removeCartItem(id));
  };

  // Calculate total price
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="cart-page p-4 max-w-4xl mx-auto bg-black min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-yellow-400">🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-white">Your cart is empty!</p>
      ) : (
        <div className="cart-items space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item flex items-center justify-between bg-gray-800 shadow-md p-4 rounded-lg">
              
              {/* Product Image */}
              <img src={item.thumbnail} alt={item.title} className="w-24 h-24 object-cover rounded" />

              {/* Product Details */}
              <div className="cart-item-details flex-1 ml-4">
                <h2 className="text-lg font-semibold text-yellow-400">{item.title}</h2>
                <p className="text-white">💰 Price: ${item.price}</p>

                {/* Quantity Controls */}
                <div className="quantity-controls flex items-center space-x-3 mt-2">
                  <button 
                    onClick={() => handleDecreaseQuantity(item.id, item.quantity)} 
                    className="bg-yellow-400 text-black px-3 py-1 rounded font-bold hover:bg-yellow-500"
                  >
                    -
                  </button>
                  <span className="text-lg text-white">{item.quantity}</span>
                  <button 
                    onClick={() => handleIncreaseQuantity(item.id)} 
                    className="bg-yellow-400 text-black px-3 py-1 rounded font-bold hover:bg-yellow-500"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Remove Button */}
              <button 
                onClick={() => handleRemoveItem(item.id)} 
                className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-bold hover:bg-yellow-500"
              >
                ❌ Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Total Quantity Section */}
      {cartItems.length > 0 && (
        <div className="mt-6 text-lg font-semibold text-white">
          📦 Total Items in Cart: <span className="text-yellow-400">{totalQuantity}</span>
        </div>
      )}

      {/* Total Price Section */}
      {cartItems.length > 0 && (
        <div className="mt-4 text-lg font-semibold text-white">
          💵 Total Price: <span className="text-yellow-400">${totalPrice.toFixed(2)}</span>
        </div>
      )}
    </div>
  );
};

export default CartPage;
