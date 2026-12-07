import { configureStore } from "@reduxjs/toolkit";
import cartReducer, { STORAGE_KEY } from "./cartSlice.js";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

store.subscribe(() => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(store.getState().cart.items),
    );
  } catch (error) {
    console.error("Could not save the cart on this device.", error);
  }
});
