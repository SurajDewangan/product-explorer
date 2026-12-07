import { createSlice, createSelector } from "@reduxjs/toolkit";

const STORAGE_KEY = "product-explorer-cart";

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored)
      ? stored.filter(
          (item) =>
            item?.product?.id &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0,
        )
      : [];
  } catch (error) {
    console.error("Could not restore the saved cart.", error);
    return [];
  }
}

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: readCart(),
    isCartOpen: false,
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find(
        (item) => item.product.id === product.id,
      );

      if (existing) {
        existing.quantity = Math.min(
          existing.quantity + 1,
          product.stock ?? Infinity,
        );
        existing.product = product;
        return;
      }

      state.items.push({ product, quantity: 1 });
    },
    updateQuantity(state, action) {
      const { productId, quantity } = action.payload;

      if (quantity <= 0) {
        state.items = state.items.filter(
          (item) => item.product.id !== productId,
        );
        return;
      }

      const item = state.items.find(
        (cartItem) => cartItem.product.id === productId,
      );
      if (item) {
        item.quantity = Math.min(quantity, item.product.stock ?? Infinity);
      }
    },
    removeFromCart(state, action) {
      const productId = action.payload;
      state.items = state.items.filter(
        (item) => item.product.id !== productId,
      );
    },
    setIsCartOpen(state, action) {
      state.isCartOpen = action.payload;
    },
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  setIsCartOpen,
} = cartSlice.actions;

export const selectCart = (state) => state.cart;
export const selectCartItems = (state) => state.cart.items;
export const selectIsCartOpen = (state) => state.cart.isCartOpen;

export const selectCartItemCount = createSelector(
  [selectCartItems],
  (items) => items.reduce((total, item) => total + item.quantity, 0),
);

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    ),
);

export { STORAGE_KEY };
export default cartSlice.reducer;
