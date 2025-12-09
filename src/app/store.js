// minimal Redux store ready to expand for cart/products
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    // add slices here, e.g. cart: cartReducer
  },
  devTools: true,
});

export default store;
