import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    uniqueProductCount: 0,
    totalQuantity: 0,
  },
  reducers: {
    addCart: (state, action) => {
      console.log("🔄 Adding Product:", action.payload);

      // Fix: Ensure `id` exists by using `_id` if available
      const product = {
        ...action.payload,
        id: action.payload.id || action.payload._id, // Use _id if id is missing
      };

      if (!product.id) {
        console.error("❌ Invalid product data (Missing ID):", JSON.stringify(product, null, 2));
        return;
      }

      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
        state.uniqueProductCount += 1;
      }

      state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
      console.log("✅ Updated Cart:", JSON.stringify(state.items, null, 2));
    },

    removeCartItem: (state, action) => {
      console.log("🗑️ Removing Item ID:", action.payload);
      state.items = state.items.filter((item) => item.id !== action.payload);
      state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
      state.uniqueProductCount = state.items.length;
    },

    increaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        item.quantity += 1;
        state.totalQuantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
          state.totalQuantity -= 1;
        } else {
          state.items = state.items.filter((item) => item.id !== action.payload);
          state.totalQuantity = Math.max(0, state.totalQuantity - 1);
          state.uniqueProductCount = state.items.length;
        }
      }
    },

    clearCart: (state) => {
      console.log("🛑 Clearing Cart...");
      state.items = [];
      state.uniqueProductCount = 0;
      state.totalQuantity = 0;
    },
  },
});

// Export Actions
export const { addCart, removeCartItem, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;

// Selectors
export const selectUniqueProductCount = (state) => state.cart.uniqueProductCount;
export const selectTotalQuantity = (state) => state.cart.totalQuantity;
export const selectCartItems = (state) => state.cart.items;

export default cartSlice.reducer;
